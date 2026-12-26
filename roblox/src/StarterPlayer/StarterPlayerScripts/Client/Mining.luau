--!strict
-- Everything you do with the world while walking around: mining rocks with a laser,
-- picking up stars and tapping machines, the Core and the rocket.

local RunService = game:GetService("RunService")
local TweenService = game:GetService("TweenService")
local UserInputService = game:GetService("UserInputService")
local Workspace = game:GetService("Workspace")

local Cosmetics = require("@game/ReplicatedStorage/Shared/Cosmetics")
local Grid = require("@game/ReplicatedStorage/Shared/Grid")
local Items = require("@game/ReplicatedStorage/Shared/Items")
local Places = require("@game/ReplicatedStorage/Shared/Places")
local Audio = require("./Audio")
local Build = require("./Build")
local Net = require("./Net")
local Scene = require("./Scene")
local State = require("./State")
local Dock = require("./World/Dock")
local Drops = require("./World/Drops")
local Fx = require("./World/Fx")
local ItemModels = require("./World/ItemModels")
local Parts = require("./World/Parts")
local World = require("./World/World")

local rgb = Parts.rgb
local EVERY = 0.23 -- seconds between two hits; the server allows one every 0.2
local AHEAD = 10 -- cells; how far a controller finds rocks by itself

type Rock = { x: number, z: number, ore: string }

local Mining = {}

-- set by the interface: "core", "rocket" or the id of a building
Mining.onOpen = nil :: ((any) -> ())?

local target: Rock? = nil -- the rock being mined
local lastHit = 0
local hover: Part? = nil

local effects = Instance.new("Folder")
effects.Name = "Mining"
effects.Parent = Workspace

function Mining.laserColor(): Color3
	local laser = Cosmetics.byId[State.me.equipped.laser] or Cosmetics.byId.laser_red
	if laser.rainbow then
		return Color3.fromHSV(os.clock() * 0.6 % 1, 0.75, 1)
	end
	return rgb(laser.color)
end

local function hand(): Vector3?
	local character = State.player.Character
	if not character then
		return nil
	end
	local part = character:FindFirstChild("RightHand") or character:FindFirstChild("Right Arm") or character.PrimaryPart
	return if part and part:IsA("BasePart") then part.Position else nil
end

local function rockSpot(x: number, z: number): Vector3
	local cx, _, cz = Grid.cellCenter(x, 0, z)
	return (Places.plot(State.plot) * CFrame.new(cx, 1, cz)).Position
end

-- A mined chunk flies to the Core.
function Mining.fly(item: string, from: Vector3)
	local part = ItemModels.belt(item)
	part.Parent = effects
	local goal = (Places.plot(State.plot) * CFrame.new(0, 30, 0)).Position
	local value = Instance.new("NumberValue")
	value.Changed:Connect(function(t: number)
		local spot = from:Lerp(goal, t) + Vector3.new(0, math.sin(t * math.pi) * 16, 0)
		part.CFrame = CFrame.new(spot) * CFrame.Angles(t * 9, t * 7, 0)
	end)
	part.CFrame = CFrame.new(from)
	local tween = TweenService:Create(value, TweenInfo.new(0.7, Enum.EasingStyle.Quad, Enum.EasingDirection.In), { Value = 1 })
	tween.Completed:Once(function()
		part:Destroy()
		value:Destroy()
		local island = World.mine()
		if island then
			island.core:beat(0.35)
		end
	end)
	tween:Play()
end

local function hit()
	local rock = target
	local island = World.mine()
	if not rock or not island then
		return
	end
	lastHit = os.clock()
	local spot = rockSpot(rock.x, rock.z)
	local from = hand()
	local color = Mining.laserColor()
	if from then
		Fx.line(from, spot, color, 0.45, 0.2)
		Fx.line(from, spot, Color3.new(1, 1, 1), 0.16, 0.16)
	end
	local item = Items.byId[rock.ore]
	island:hitRock(rock.x, rock.z)
	Fx.burst(spot, rgb(item.accent or item.color), 9, 20, 0.8)
	Audio.play(`mine{math.random(3)}`)
	Fx.rumble("click")
	Net.send("mine", { rock.x, rock.z }, function(result)
		Mining.fly(result.ore, spot + Vector3.new(0, 1, 0))
		if result.crit then
			Fx.popup(spot + Vector3.new(0, 3, 0), `CRIT! +{result.n}`, rgb(0xFFE27A), 34)
			Fx.shockwave(spot, rgb(0xFFE27A), 16, 0.4)
			Fx.shake(0.25)
			Fx.rumble("bump")
			Audio.play("crit")
		else
			Fx.popup(spot + Vector3.new(math.random(-2, 2), 3, 0), `+{result.n}`, rgb(item.accent or item.color), 24)
		end
	end)
end

-- the rock a ray points at
local function rockAt(ray: Ray): Rock?
	local plot = State.mine()
	if not plot then
		return nil
	end
	local x, z = World.cell(ray, 0)
	if not x or not z or math.abs(x + 0.5) > 32 or math.abs(z + 0.5) > 32 then
		return nil
	end
	local key = Grid.key(x, 0, z)
	local patch = plot.factory.ore[key]
	if patch and not patch.node and not plot.factory.cells[key] then
		return { x = x, z = z, ore = patch.ore }
	end
	return nil
end

-- does a ray point at the Core, the rocket or a scout ship?
local function landmark(ray: Ray): string?
	local cf = Places.plot(State.plot)
	local from = cf:PointToObjectSpace(ray.Origin)
	local dir = cf:VectorToObjectSpace(ray.Direction).Unit
	local function near(x: number, z: number, radius: number, height: number): boolean
		-- distance between the ray and an upright line
		local flat = Vector3.new(dir.X, 0, dir.Z)
		if flat.Magnitude < 0.01 then
			return false
		end
		local along = (Vector3.new(x, 0, z) - Vector3.new(from.X, 0, from.Z)):Dot(flat) / flat:Dot(flat)
		if along < 0 then
			return false
		end
		local spot = from + dir * along
		return Vector3.new(spot.X - x, 0, spot.Z - z).Magnitude < radius and spot.Y > -1 and spot.Y < height
	end
	if near(0, 0, 9.5, 42) then
		return "core"
	elseif near(0, Places.PAD_Z, 16, State.planet().rocket.height + 10) then
		return "rocket"
	end
	for _, x in Dock.PADS do
		if near(x, Dock.Z, 8, 9) then
			return "explore"
		end
	end
	return nil
end

-- where the player points: the mouse, or the middle of the screen with a controller
local function aim(): Ray
	local camera = Workspace.CurrentCamera
	local at = if State.gamepad then camera.ViewportSize / 2 else UserInputService:GetMouseLocation()
	return camera:ViewportPointToRay(at.X, at.Y)
end

-- With a controller it is hard to point at the ground, so a rock close to you counts too:
-- the nearest one, and better one that you look at.
local aheadAt = 0
local ahead: Rock? = nil
local function rockAhead(ray: Ray): Rock?
	if os.clock() - aheadAt < 0.1 then
		return ahead
	end
	aheadAt = os.clock()
	ahead = nil
	local plot = State.mine()
	local character = State.player.Character
	local root = if character then character.PrimaryPart else nil
	if not plot or not root then
		return nil
	end
	local island = Places.plot(State.plot)
	local at = island:PointToObjectSpace(root.Position)
	local look = island:VectorToObjectSpace(ray.Direction) * Vector3.new(1, 0, 1)
	look = if look.Magnitude > 0.05 then look.Unit else Vector3.zero
	local cx, cz = Grid.toCell(at.X, at.Z)
	local least = math.huge
	for x = math.max(-32, cx - AHEAD), math.min(31, cx + AHEAD) do
		for z = math.max(-32, cz - AHEAD), math.min(31, cz + AHEAD) do
			local key = Grid.key(x, 0, z)
			local patch = plot.factory.ore[key]
			if patch and not patch.node and not plot.factory.cells[key] then
				local rx, _, rz = Grid.cellCenter(x, 0, z)
				local way = Vector3.new(rx - at.X, 0, rz - at.Z)
				-- one behind you counts as three times as far away
				local far = 2 * way.Magnitude - way:Dot(look)
				if far < least and way.Magnitude < AHEAD * Grid.CELL then
					ahead, least = { x = x, z = z, ore = patch.ore }, far
				end
			end
		end
	end
	return ahead
end

local function find(ray: Ray): Rock?
	return rockAt(ray) or (if State.gamepad and not landmark(ray) then rockAhead(ray) else nil)
end

-- pressing the button or a finger: start mining if there is a rock
local function begin(ray: Ray): boolean
	if Drops.click(ray) then
		return true
	end
	local entity = World.pick(ray, Grid.LEVELS - 1)
	if entity then
		return false
	end
	target = find(ray)
	if target then
		if os.clock() - lastHit > EVERY then
			hit()
		end
		return true
	end
	return false
end

-- letting go without having moved: a click
local function click(ray: Ray)
	if not Mining.onOpen then
		return
	end
	local entity = World.pick(ray, Grid.LEVELS - 1)
	if entity and entity.def.kind ~= "belt" and entity.def.kind ~= "pipe" and entity.def.kind ~= "decor" then
		Mining.onOpen(entity.id)
		return
	end
	local what = landmark(ray)
	if what then
		Mining.onOpen(what)
	end
end

-- a white outline around what the mouse points at
local function showHover(ray: Ray?)
	local cf: CFrame? = nil
	local size = Vector3.one
	local color = Color3.new(1, 1, 1)
	if ray then
		local entity = World.pick(ray, Grid.LEVELS - 1)
		local rock = if entity then nil else find(ray)
		if entity and entity.def.kind ~= "belt" and entity.def.kind ~= "pipe" and entity.def.kind ~= "decor" then
			local w, d = Grid.dims(entity.def.size, entity.r)
			local x, y, z = Grid.center(entity.def.size, entity.x, entity.y, entity.z, entity.r)
			size = Vector3.new(w * Grid.CELL, 0.4, d * Grid.CELL)
			cf = Places.plot(State.plot) * CFrame.new(x, y + 0.5, z)
		elseif rock then
			local x, _, z = Grid.cellCenter(rock.x, 0, rock.z)
			size = Vector3.new(Grid.CELL, 0.4, Grid.CELL)
			cf = Places.plot(State.plot) * CFrame.new(x, 0.5, z)
			color = Mining.laserColor()
		end
	end
	if not cf then
		if hover then
			hover.Parent = nil
		end
		return
	end
	if not hover then
		hover = Parts.make(nil, "Block", Vector3.one, CFrame.identity, color, { material = "Neon", transparency = 0.6, name = "Hover" })
	end
	local part = hover :: Part
	part.Size = size
	part.CFrame = cf
	part.Color = color
	part.Parent = effects
end

function Mining.start()
	local downAt = 0
	local downPos = Vector3.zero
	local finger: InputObject? = nil

	UserInputService.InputBegan:Connect(function(input: InputObject, taken: boolean)
		if taken or Build.open or Scene.playing then
			return
		end
		local kind = input.UserInputType
		if kind == Enum.UserInputType.MouseButton1 or input.KeyCode == Enum.KeyCode.ButtonR2 then
			downAt, downPos = os.clock(), input.Position
			if begin(aim()) then
				downAt = 0
			end
		elseif kind == Enum.UserInputType.Touch and not finger then
			finger = input
			downAt, downPos = os.clock(), input.Position
		end
	end)
	UserInputService.InputChanged:Connect(function(input: InputObject)
		if input == finger and (input.Position - downPos).Magnitude > 16 then
			-- the finger turns the camera, it does not mine
			downAt = 0
			target = nil
		end
	end)
	UserInputService.InputEnded:Connect(function(input: InputObject)
		local kind = input.UserInputType
		local quick = downAt > 0 and os.clock() - downAt < 0.35 and (input.Position - downPos).Magnitude < 16
		if kind == Enum.UserInputType.MouseButton1 or input.KeyCode == Enum.KeyCode.ButtonR2 then
			target = nil
			if quick and not Build.open then
				click(aim())
			end
			downAt = 0
		elseif input == finger then
			finger = nil
			local mining = target ~= nil
			target = nil
			if quick and not mining and not Build.open then
				local ray = Workspace.CurrentCamera:ScreenPointToRay(input.Position.X, input.Position.Y)
				if begin(ray) then
					target = nil
				else
					click(ray)
				end
			end
			downAt = 0
		end
	end)

	RunService.RenderStepped:Connect(function()
		if Build.open or Scene.playing then
			target = nil
			showHover(nil)
			return
		end
		-- a finger that rests on a rock for a moment starts mining
		if finger and downAt > 0 and not target and os.clock() - downAt > 0.22 then
			begin(Workspace.CurrentCamera:ScreenPointToRay(finger.Position.X, finger.Position.Y))
			downAt = 0
		end
		-- with a controller a quick press opens the Core or a machine, holding it mines next to it
		if State.gamepad and downAt > 0 and not target and os.clock() - downAt > 0.25 then
			target = rockAhead(aim())
			downAt = 0
		end
		if target and os.clock() - lastHit >= EVERY then
			if not State.touch then
				-- follow the mouse from rock to rock
				local rock = rockAt(aim()) or (if State.gamepad then rockAhead(aim()) else nil)
				if rock then
					target = rock
				end
			end
			hit()
		end
		if not State.touch then
			showHover(aim())
		end
	end)
end

return Mining
