--!strict
-- Keeps the picture of the world in step with the server: which islands exist, what stands
-- on them, and what is happening right now.

local RunService = game:GetService("RunService")
local Workspace = game:GetService("Workspace")

local Buildings = require("@game/ReplicatedStorage/Shared/Buildings")
local Factory = require("@game/ReplicatedStorage/Shared/Factory")
local Grid = require("@game/ReplicatedStorage/Shared/Grid")
local Places = require("@game/ReplicatedStorage/Shared/Places")
local Rules = require("@game/ReplicatedStorage/Shared/Rules")
local Audio = require("../Audio")
local Net = require("../Net")
local State = require("../State")
local Drops = require("./Drops")
local Fx = require("./Fx")
local Island = require("./Island")
local Look = require("./Look")
local Models = require("./Models")
local Parts = require("./Parts")
local Plaza = require("./Plaza")

local World = {}

local folder = Instance.new("Folder")
folder.Name = "World"

local islands: { [number]: Island.Island } = {}

function World.island(index: number): Island.Island?
	return islands[index]
end

function World.mine(): Island.Island?
	return islands[State.plot]
end

local function build(index: number)
	local plot = State.plots[index]
	local old = islands[index]
	if old then
		islands[index] = nil
		old:destroy()
	end
	if plot then
		islands[index] = Island.new(folder, plot, index == State.plot)
	end
end

-- Finding what a ray points at -----------------------------------------------------------------

export type Hit = { entity: Factory.Entity?, x: number, y: number, z: number, position: Vector3 }

-- where a ray crosses a building level of my island: cell and exact point on the island
function World.cell(ray: Ray, level: number): (number?, number?, Vector3?)
	local cf = Places.plot(State.plot)
	local from = cf:PointToObjectSpace(ray.Origin)
	local dir = cf:VectorToObjectSpace(ray.Direction)
	local height = level * Grid.LEVEL + 0.6
	if math.abs(dir.Y) < 1e-4 then
		return nil, nil, nil
	end
	local along = (height - from.Y) / dir.Y
	if along < 0 then
		return nil, nil, nil
	end
	local spot = from + dir * along
	local x, z = Grid.toCell(spot.X, spot.Z)
	return x, z, spot
end

-- the first building of my island that a ray hits, up to a level
function World.pick(ray: Ray, top: number): Factory.Entity?
	local plot = State.mine()
	if not plot then
		return nil
	end
	local cf = Places.plot(State.plot)
	local from = cf:PointToObjectSpace(ray.Origin)
	local dir = cf:VectorToObjectSpace(ray.Direction).Unit
	local best: Factory.Entity?, bestAt = nil, math.huge
	for _, entity in plot.factory.list do
		if entity.y <= top then
			local def = entity.def
			local w, d = Grid.dims(def.size, entity.r)
			local x0, x1 = entity.x * Grid.CELL, (entity.x + w) * Grid.CELL
			local z0, z1 = entity.z * Grid.CELL, (entity.z + d) * Grid.CELL
			local y0 = entity.y * Grid.LEVEL
			local tall = if def.kind == "belt" then 1 elseif def.kind == "pipe" then 3 else Models.template(entity.t, 1, 0x39C6FF, true).height
			-- where the ray enters and leaves the box around the building
			local enter, leave = 0, math.huge
			for axis = 1, 3 do
				local o, v, low, high
				if axis == 1 then
					o, v, low, high = from.X, dir.X, x0, x1
				elseif axis == 2 then
					o, v, low, high = from.Y, dir.Y, y0, y0 + tall
				else
					o, v, low, high = from.Z, dir.Z, z0, z1
				end
				if math.abs(v) < 1e-6 then
					if o < low or o > high then
						leave = -1
					end
				else
					local a, b = (low - o) / v, (high - o) / v
					enter = math.max(enter, math.min(a, b))
					leave = math.min(leave, math.max(a, b))
				end
			end
			if enter <= leave and enter < bestAt then
				best, bestAt = entity, enter
			end
		end
	end
	return best
end

-- the middle of a building in the world
function World.spot(entity: Factory.Entity): Vector3
	local x, y, z = Grid.center(entity.def.size, entity.x, entity.y, entity.z, entity.r)
	return (Places.plot(State.plot) * CFrame.new(x, y, z)).Position
end

-- If something was built where the character stands, lift the character on top of it.
local function freeCharacter()
	local character = State.player.Character
	local root = if character then character.PrimaryPart else nil
	local plot = State.mine()
	if not character or not root or not plot then
		return
	end
	local spot = Places.plot(State.plot):PointToObjectSpace(root.Position)
	local x, z = Grid.toCell(spot.X, spot.Z)
	if math.abs(x + 0.5) > 32 or math.abs(z + 0.5) > 32 or spot.Y < 0 then
		return
	end
	local level = math.clamp(math.floor(spot.Y / Grid.LEVEL), 0, Grid.LEVELS - 1)
	local entity = plot.factory.cells[Grid.key(x, level, z)]
	if entity and entity.def.kind ~= "belt" then
		local tall = Models.template(entity.t, 1, 0x39C6FF, true).height
		local top = entity.y * Grid.LEVEL + tall
		if spot.Y - 3 < top - 0.5 then
			character:PivotTo(character:GetPivot() + Vector3.new(0, top + 3.2 - spot.Y, 0))
		end
	end
end

-- Messages ---------------------------------------------------------------------------------------

World.onLaunch = nil :: ((number, any) -> ())? -- set by Launch.luau

function World.start()
	folder.Parent = Workspace
	Plaza.start()
	Drops.start()
	Look.start()
	Fx.start()

	local mine = State.mine()
	Look.apply(if mine then mine.info.planet else 1, 0)
	build(State.plot)
	-- other islands one after the other, so joining stays smooth
	task.spawn(function()
		for index in table.clone(State.plots) do
			if index ~= State.plot and not islands[index] then
				task.wait(0.15)
				build(index)
			end
		end
	end)

	Net.on("plot", function(index: number, info: any)
		State.setPlot(index, info)
		build(index)
		if index == State.plot and info then
			Drops.clear()
			Look.apply(info.planet, 2.5)
		end
	end)

	Net.on("changes", function(index: number, changes: { any })
		local touched = State.applyChanges(index, changes)
		local island = islands[index]
		if not island then
			return
		end
		for _, change in changes do
			local kind = change[1]
			if kind == "land" then
				island:grow()
				if island.mine then
					Audio.play("unlock")
				end
			elseif kind == "look" then
				island:setLook()
			elseif kind == "rocket" then
				island.rocket:setDone(change[2], true)
				if island.mine then
					Audio.play("stage")
				end
			elseif kind == "surge" then
				island:surge(change[2])
			end
		end
		if next(touched) then
			island.view:touch(touched, island.detail > 0)
			if index == State.plot then
				freeCharacter()
				State.changed({ "layout" }, touched)
			end
		end
	end)

	Net.on("launch", function(index: number, info: any)
		if World.onLaunch then
			World.onLaunch(index, info)
		end
	end)

	-- money pouring into the Core
	Net.on("sold", function(items: { [string]: { number } })
		local island = World.mine()
		if not island then
			return
		end
		local total = 0
		for _, row in items do
			total += row[2]
		end
		if total > 0 then
			island.core:beat(0.8)
		end
	end)

	local wantsAt = 0
	RunService.Heartbeat:Connect(function(dt: number)
		local now = os.clock()
		local camera = Workspace.CurrentCamera
		local eye = if camera then camera.CFrame.Position else Vector3.zero
		local own = islands[State.plot]
		if own and now - wantsAt > 1 then
			wantsAt = now
			own.factory.wants = Rules.wants(State.me)
		end
		for _, island in islands do
			island:step(dt, now, eye)
		end
		Plaza.step(now)
		Drops.step(now)
	end)
end

-- Highest level that is drawn on my island (for building below it).
function World.setTop(top: number)
	local island = islands[State.plot]
	if island then
		island.view:setTop(top)
		island.flow.top = top
	end
end

-- a hint of what a building is: used by the build window
World.models = Models
World.buildings = Buildings
World.parts = Parts

return World
