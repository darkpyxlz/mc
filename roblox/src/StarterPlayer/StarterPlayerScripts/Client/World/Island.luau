--!strict
-- One island: ground, ore, plants, Core, rocket and factory.
-- detail 2 = my own island, 1 = somebody else's that is close, 0 = far away.

local TweenService = game:GetService("TweenService")
local Workspace = game:GetService("Workspace")

local Cosmetics = require("@game/ReplicatedStorage/Shared/Cosmetics")
local Grid = require("@game/ReplicatedStorage/Shared/Grid")
local Items = require("@game/ReplicatedStorage/Shared/Items")
local Places = require("@game/ReplicatedStorage/Shared/Places")
local Planets = require("@game/ReplicatedStorage/Shared/Planets")
local State = require("../State")
local Aura = require("./Aura")
local Core = require("./Core")
local Dock = require("./Dock")
local FactoryView = require("./FactoryView")
local Flow = require("./Flow")
local Fx = require("./Fx")
local Gate = require("./Gate")
local Museum = require("./Museum")
local Particles = require("./Particles")
local Parts = require("./Parts")
local Rocket = require("./Rocket")
local Scenery = require("./Scenery")

local rgb = Parts.rgb
local CELL = Grid.CELL
local HALF = Places.ISLAND_HALF

local Island = {}
Island.__index = Island

type Rock = { part: Part, cf: CFrame, size: Vector3, key: number, hit: number }

function Island.new(parent: Instance, plot: State.Plot, mine: boolean)
	local folder = Instance.new("Folder")
	folder.Name = `Island{plot.index}`
	local info = plot.info
	local cf = Places.plot(plot.index)
	local look = Planets.list[info.planet].look
	local belt = Cosmetics.byId[info.look.belt] or Cosmetics.byId.belt_sky
	local detail = if mine then 2 else 0
	local self = setmetatable({
		index = plot.index,
		mine = mine,
		folder = folder,
		info = info,
		factory = plot.factory,
		cf = cf,
		look = look,
		detail = detail,
		wild = {} :: { Scenery.Wild },
		floaters = {} :: { Scenery.Floater },
		deck = nil :: Folder?,
		ores = nil :: Folder?,
		rocks = {} :: { [number]: { Rock } }, -- by cell
		aura = nil :: Aura.Aura?,
		core = Core.new(folder, cf, look.accent, look.accent2, if mine then 1 else 0),
		rocket = Rocket.new(folder, cf, info.planet, info.done, info.launched, if mine then 1 else 0),
		dock = Dock.new(folder, cf, info.fleet, look.accent, mine),
		gate = Gate.new(folder, cf, info.name, info.loved, look.accent),
		museum = Museum.new(folder, cf, info.museum, mine),
		view = FactoryView.new(folder, cf, plot.factory, belt.color, belt.color2 or belt.color, look.accent, detail, mine),
		flow = Flow.new(folder, cf, plot.factory),
		surgeEnds = 0,
		simClock = 0,
		feedClock = 0,
		coverRev = -1,
	}, Island)
	self.view.rainbow = belt.rainbow == true
	self:paintGround()
	self:scenery()
	self:drawLand()
	self:setAura()
	self.view:reload()
	folder.Parent = parent
	return self
end

export type Island = typeof(Island.new(nil :: any, nil :: any, false))

function Island.destroy(self: Island)
	self.flow:destroy()
	self.folder:Destroy()
end

-- the solid ground comes from the server; its colour depends on the planet
function Island.paintGround(self: Island)
	local islands = Workspace:WaitForChild("Islands", 10)
	local model = islands and islands:WaitForChild(tostring(self.index), 10)
	if not model then
		return
	end
	local look = self.look
	for _, part in model:GetChildren() do
		if part:IsA("BasePart") then
			if part.Name == "Ground" then
				part.Color = rgb(look.ground)
				part.Material = Parts.material(look.groundMaterial)
			elseif part.Name ~= "Spawn" then
				part.Color = rgb(0x2A3558)
				part.Material = Enum.Material.SmoothPlastic
			end
		end
	end
end

local function rail(parent: Instance, from: CFrame, long: number, color: Color3)
	for side = -1, 1, 2 do
		Parts.make(parent, "Block", Vector3.new(0.7, 0.7, long), from * CFrame.new(side * Places.BRIDGE_HALF, 0.35, 0), color, { material = "Neon" })
	end
end

function Island.scenery(self: Island)
	local old = self.folder:FindFirstChild("Scenery")
	if old then
		old:Destroy()
	end
	local folder = Instance.new("Folder")
	folder.Name = "Scenery"
	local planet = self.info.planet
	local seed = self.index * 13 + 7
	local much = if self.mine then 1 else 0.4
	Scenery.underside(folder, self.cf, planet, seed, much)
	Scenery.falls(folder, self.cf, planet, seed)
	self.wild = Scenery.wild(folder, self.cf, planet, self.info.land, seed, much)
	self.floaters = Scenery.floaters(folder, self.cf, planet, seed, if self.mine then 14 else 5)
	for _, floater in Scenery.landmarks(folder, self.cf, planet, seed, self.mine) do
		table.insert(self.floaters, floater)
	end

	-- glowing rails along the bridges
	local accent = rgb(self.look.accent)
	local gapEnd = -Places.PAD_Z - Places.PAD_HALF
	rail(folder, self.cf * CFrame.new(0, 0, -(HALF + gapEnd) / 2), gapEnd - HALF + 6, accent)
	if Places.radius(self.index) < 500 then
		local long = Places.radius(self.index) - HALF - Places.PLAZA_RADIUS
		rail(folder, self.cf * CFrame.new(0, 0, HALF + long / 2), long, accent)
		if self.mine then
			for i = 1, 5 do
				Parts.make(folder, "Block", Vector3.new(3.4, 0.2, 1), self.cf * CFrame.new(0, 0.08, HALF + long * i / 6), accent, { material = "Neon", transparency = 0.4 })
			end
		end
	end
	folder.Parent = self.folder
end

-- Land and ore ----------------------------------------------------------------------------

local function geyser(folder: Instance, cf: CFrame, patch: Planets.Patch, detail: number)
	local wide = patch.w * CELL
	local middle = cf * CFrame.new((patch.x + patch.w / 2) * CELL, 0, (patch.z + patch.d / 2) * CELL)
	local item = Items.byId[patch.ore]
	local color = if patch.ore == "vent" then rgb(0xFF5A1F) else rgb(item.color)
	local glow = if patch.ore == "vent" then rgb(0xFFC13D) elseif item.accent then rgb(item.accent) else color
	Parts.disc(folder, wide - 0.4, 0.5, middle * CFrame.new(0, 0.2, 0), rgb(0x2A2F45))
	local pool = Parts.disc(folder, wide - 2, 0.6, middle * CFrame.new(0, 0.25, 0), color, { material = if patch.ore == "crude_oil" then "Glass" else "Neon" })
	Parts.disc(folder, wide * 0.4, 0.7, middle * CFrame.new(0, 0.25, 0), glow, { material = "Neon", transparency = 0.2 })
	if detail > 0 then
		for i = 1, 7 do
			local a = i / 7 * math.pi * 2
			Parts.make(
				folder, "Block", Vector3.new(1.4, 1.1 + i % 3 * 0.5, 1.4),
				middle * CFrame.Angles(0, a, 0) * CFrame.new(wide / 2 - 0.8, 0.5, 0) * CFrame.Angles(0.3, i, 0.2), rgb(0x4A5272)
			)
		end
		if patch.ore == "vent" then
			Particles.emitter(pool, "ember", { EmissionDirection = Enum.NormalId.Right, Rate = 12, Speed = NumberRange.new(6, 12) })
			Particles.emitter(pool, "smoke", { EmissionDirection = Enum.NormalId.Right, Rate = 4, Size = Particles.numbers(2, 7) })
		else
			Particles.emitter(pool, "bubble", { EmissionDirection = Enum.NormalId.Right, Rate = 6, Color = Particles.colors(glow), Size = Particles.numbers(0.3, 1.1) })
		end
	end
end

function Island.drawLand(self: Island)
	if self.deck then
		self.deck:Destroy()
	end
	if self.ores then
		self.ores:Destroy()
	end
	local land = self.info.land
	local half = Grid.LAND[land] * CELL
	local deck = Instance.new("Folder")
	deck.Name = "Deck"
	Parts.make(deck, "Block", Vector3.new(half * 2, 0.3, half * 2), self.cf, rgb(self.look.path))
	local accent = rgb(self.look.accent)
	for side = 0, 3 do
		local turn = self.cf * CFrame.Angles(0, side * math.pi / 2, 0)
		Parts.make(deck, "Block", Vector3.new(half * 2 + 1, 0.55, 0.6), turn * CFrame.new(0, 0.1, half + 0.2), accent, { material = "Neon" })
		if self.detail > 0 then
			-- lamp posts on the corners
			Parts.make(deck, "Block", Vector3.new(1.4, 5, 1.4), turn * CFrame.new(half + 0.6, 2.5, half + 0.6), rgb(0x1C2440), { solid = true })
			local lamp = Parts.make(deck, "Ball", Vector3.one * 2, turn * CFrame.new(half + 0.6, 5.8, half + 0.6), accent, { material = "Neon" })
			if self.mine then
				local light = Instance.new("PointLight")
				light.Color = accent
				light.Range = 26
				light.Brightness = 1.4
				light.Parent = lamp
			end
		end
	end
	deck.Parent = self.folder
	self.deck = deck

	local ores = Instance.new("Folder")
	ores.Name = "Ore"
	self.rocks = {}
	for i, patch in Planets.list[self.info.planet].patches do
		if patch.land > land + 1 and self.detail == 0 then
			continue
		end
		if patch.node then
			geyser(ores, self.cf, patch, self.detail)
			continue
		end
		local item = Items.byId[patch.ore]
		local color, glow = rgb(item.color), rgb(item.accent or item.color)
		local open = patch.land <= land
		local cx, cz = (patch.x + patch.w / 2) * CELL, (patch.z + patch.d / 2) * CELL
		Parts.make(ores, "Block", Vector3.new(patch.w * CELL - 0.3, 0.4, patch.d * CELL - 0.3), self.cf * CFrame.new(cx, 0.1, cz), color:Lerp(rgb(0x10142A), 0.55))
		local random = Random.new(i * 97 + self.index)
		for dz = 0, patch.d - 1 do
			for dx = 0, patch.w - 1 do
				local step = if self.detail == 0 then 3 elseif open then 1 else 2
				if (dx + dz * patch.w) % step == 0 then
					local x, z = patch.x + dx, patch.z + dz
					local key = Grid.key(x, 0, z)
					local list: { Rock } = {}
					for piece = 1, if self.detail == 2 and open then 2 else 1 do
						local shiny = piece == 2 or (dx + dz) % 3 == 0
						local w = if piece == 2 then random:NextNumber(0.6, 1) else random:NextNumber(1.7, 2.7)
						local size = Vector3.new(w, w * random:NextNumber(0.7, 1.1), w * random:NextNumber(0.8, 1.1))
						local spot = self.cf
							* CFrame.new((x + 0.5) * CELL + random:NextNumber(-0.8, 0.8), 0.3 + size.Y * 0.3, (z + 0.5) * CELL + random:NextNumber(-0.8, 0.8))
							* CFrame.Angles(random:NextNumber(-0.4, 0.4), random:NextNumber(0, 6), random:NextNumber(-0.4, 0.4))
						if piece == 2 then
							spot *= CFrame.new(random:NextNumber(-1, 1), 0.3, random:NextNumber(-1, 1))
						end
						local part = Parts.make(ores, "Block", size, spot, if shiny then glow else color:Lerp(rgb(0x10142A), 0.12), { material = if shiny then "Neon" else "Slate" })
						table.insert(list, { part = part, cf = spot, size = size, key = key, hit = 0 })
					end
					self.rocks[key] = list
				end
			end
		end
	end
	ores.Parent = self.folder
	self.ores = ores
	self.coverRev = -1
end

-- hides the rocks that have a building on top
function Island.coverOre(self: Island)
	if self.coverRev == self.factory.rev then
		return
	end
	self.coverRev = self.factory.rev
	local cells = self.factory.cells
	for key, list in self.rocks do
		local covered = cells[key] ~= nil
		for _, rock in list do
			rock.part.Parent = if covered then nil else self.ores
		end
	end
end

-- A rock is hit by the mining laser.
function Island.hitRock(self: Island, x: number, z: number)
	local list = self.rocks[Grid.key(x, 0, z)]
	for _, rock in list or {} do
		local part = rock.part
		part.Size = rock.size * 0.55
		part.CFrame = rock.cf * CFrame.new(0, -0.3, 0) * CFrame.Angles(0, math.random() * 2, 0)
		TweenService:Create(part, TweenInfo.new(0.35, Enum.EasingStyle.Back, Enum.EasingDirection.Out), { Size = rock.size, CFrame = rock.cf }):Play()
	end
end

-- The factory got more land.
function Island.grow(self: Island)
	local land = self.info.land
	local color = rgb(self.look.accent)
	for i = #self.wild, 1, -1 do
		local wild = self.wild[i]
		if wild.ring <= land then
			table.remove(self.wild, i)
			if self.mine then
				-- everything sinks into the ground
				for _, part in wild.model:GetDescendants() do
					if part:IsA("BasePart") then
						TweenService:Create(part, TweenInfo.new(0.5 + math.random() * 0.4, Enum.EasingStyle.Quad, Enum.EasingDirection.In), {
							CFrame = part.CFrame * CFrame.new(0, 0, 0) + Vector3.new(0, -18, 0),
						}):Play()
					end
				end
			end
			task.delay(1, function()
				wild.model:Destroy()
			end)
		end
	end
	self:drawLand()
	local half = Grid.LAND[land] * CELL
	Fx.shockwave((self.cf * CFrame.new(0, 1, 0)).Position, color, half * 2.9, 1.2)
	for x = -1, 1, 2 do
		for z = -1, 1, 2 do
			Fx.pillar((self.cf * CFrame.new(x * half, 0, z * half)).Position, color, 6, 90, 1.3)
		end
	end
end

-- Cosmetics -------------------------------------------------------------------------------

function Island.setAura(self: Island)
	if self.aura then
		self.aura.folder:Destroy()
		self.aura = nil
	end
	local item = Cosmetics.byId[self.info.look.aura]
	if item and item.style then
		self.aura = Aura.new(self.folder, self.cf, item.style, item.color, item.color2 or item.color)
	end
end

function Island.setLook(self: Island)
	local belt = Cosmetics.byId[self.info.look.belt] or Cosmetics.byId.belt_sky
	self.view.rainbow = belt.rainbow == true
	self.view:setBelt(belt.color, belt.color2 or belt.color)
	self:setAura()
end

function Island.surge(self: Island, seconds: number)
	self.surgeEnds = os.clock() + seconds
	self.factory.surge = 2
	local middle = (self.cf * CFrame.new(0, 2, 0)).Position
	Fx.shockwave(middle, rgb(self.look.accent2), 260, 1)
	Fx.shockwave(middle, Color3.new(1, 1, 1), 170, 0.7)
	Fx.pillar(middle, rgb(self.look.accent2), 30, 260, 1.4)
end

-- Every frame -------------------------------------------------------------------------------

function Island.setDetail(self: Island, detail: number)
	if self.detail ~= detail then
		self.detail = detail
		self.view:setDetail(detail)
		self:drawLand()
	end
end

-- Runs the local copy of the factory, so its machines and items can be shown moving.
function Island.simulate(self: Island, dt: number, now: number)
	local factory = self.factory
	local period = if self.mine then 0.25 else 0.5
	self.simClock += dt
	if self.simClock < period then
		return
	end
	self.simClock = math.min(self.simClock - period, period)
	factory.trackFlow = true
	if self.surgeEnds > 0 and os.clock() > self.surgeEnds then
		self.surgeEnds = 0
		factory.surge = 1
	end
	factory:step(period)
	self.feedClock += period
	if self.feedClock >= 1 then
		self.flow:feed(self.feedClock, now)
		self.feedClock = 0
		factory.coreIn = {}
		factory.made = {}
	end
end

function Island.step(self: Island, dt: number, now: number, eye: Vector3)
	local away = (self.cf.Position - eye).Magnitude
	if not self.mine then
		-- islands get their details when somebody comes close
		if self.detail == 0 and away < 230 then
			self:setDetail(1)
		elseif self.detail == 1 and away > 300 then
			self:setDetail(0)
		end
	end
	local close = away < 330
	if self.mine or self.detail > 0 then
		self:simulate(dt, now)
	end
	self.view:step(dt, now)
	self.flow:step(dt, close and self.detail > 0)
	self:coverOre()
	self.rocket:step(now)
	self.dock:step(State.now())
	if close then
		self.core:step(dt, now)
		self.museum:step(now)
	end
	if self.aura and away < 900 then
		self.aura.step(dt, now)
	end
	if self.mine then
		for _, rock in self.floaters do
			rock.part.CFrame = rock.cf + Vector3.new(0, math.sin(now * 0.5 + rock.phase) * 2.5, 0)
		end
	end
end

return Island
