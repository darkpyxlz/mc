--!strict
-- Draws the buildings of one island and keeps them moving.
--
-- detail 2 = everything, 1 = without the small parts, 0 = two parts per machine (far away).
-- Straight belts are merged into long pieces, so a big factory stays light.

local Buildings = require("@game/ReplicatedStorage/Shared/Buildings")
local Factory = require("@game/ReplicatedStorage/Shared/Factory")
local Grid = require("@game/ReplicatedStorage/Shared/Grid")
local Items = require("@game/ReplicatedStorage/Shared/Items")
local Fx = require("./Fx")
local Models = require("./Models")
local Particles = require("./Particles")
local Parts = require("./Parts")

local rgb = Parts.rgb
local DX, DZ = Grid.DX, Grid.DZ

local FactoryView = {}
FactoryView.__index = FactoryView

type Thing = {
	id: number,
	entity: Factory.Entity,
	built: Models.Built?,
	folder: Instance,
	cf: CFrame,
	state: number,
	since: number, -- when the state last changed
	near: boolean,
	born: number,
	warning: BillboardGui?,
}
type Run = { folder: Folder, level: number }

FactoryView.CHANNELS = { 0x5CC8FF, 0xFF6BD6, 0xFFD24A, 0x6BFF9E, 0xFF7A3D, 0xB57BFF, 0xFF5C5C, 0xFFFFFF }

local STATE_COLORS = {
	[Factory.WAITING] = 0xFFC83D,
	[Factory.WORKING] = 0x5CFF8A,
	[Factory.FULL] = 0x5CC8FF,
	[Factory.NO_POWER] = 0xFF4A4A,
	[Factory.NO_RECIPE] = 0xFF4FD8,
	[Factory.NO_FUEL] = 0xFF4A4A,
	[Factory.LOW_POWER] = 0xFF9A3D,
}
local WARNINGS = {
	[Factory.NO_POWER] = "⚡",
	[Factory.NO_RECIPE] = "❓",
	[Factory.NO_FUEL] = "⛽",
}

-- far away machines: main colour, glow colour, height
local SIMPLE: { [string]: { number } } = {
	drill = { 0xFFB52E, 0, 7 }, pump = { 0xFF8A3D, 0, 6 }, smelter = { 0xEDF2FF, 0xFF7A1F, 6 }, press = { 0x3F7BFF, 0, 7 },
	assembler = { 0xEDF2FF, 0x4DFFB0, 7 }, foundry = { 0x5A3A44, 0xFF6A1F, 6 }, refinery = { 0xEDF2FF, 0xB45CFF, 6 },
	chem_plant = { 0xEDF2FF, 0xB6FF3C, 6 }, cryo_lab = { 0xBFF4FF, 0x5CF0FF, 6 }, particle_forge = { 0x55648A, 0xFF4FD8, 7 },
	star_forge = { 0x2A1450, 0xFFB54A, 7 }, coal_gen = { 0xC4583A, 0xFF9A2F, 5 }, pylon = { 0xEDF2FF, 0xFFE27A, 7 },
	solar = { 0x173A9E, 0x7FD1FF, 4 }, battery = { 0x2B3560, 0x6BFF9E, 6 }, magma_turbine = { 0x1C2440, 0xFF5A1F, 5 },
	thorium_reactor = { 0x9FB0CF, 0x7DFF9A, 7 }, star_reactor = { 0x1B0F33, 0xA24BFF, 7 }, tank = { 0xEDF2FF, 0x35A7FF, 7 },
	beacon = { 0xEDF2FF, 0xFFE27A, 6 },
}

function FactoryView.new(parent: Instance, cf: CFrame, factory: Factory.Factory, belt: number, belt2: number, accent: number, detail: number, mine: boolean)
	local folder = Instance.new("Folder")
	folder.Name = "Factory"
	local levels = {}
	for y = 0, Grid.LEVELS - 1 do
		local level = Instance.new("Folder")
		level.Name = `Level{y}`
		level.Parent = folder
		levels[y] = level
	end
	folder.Parent = parent
	return setmetatable({
		folder = folder,
		levels = levels :: { [number]: Folder },
		cf = cf,
		factory = factory,
		belt = belt,
		belt2 = belt2,
		accent = accent,
		detail = detail,
		mine = mine,
		rainbow = false, -- every belt has its own colour
		things = {} :: { [number]: Thing },
		runs = {} :: { [string]: Run },
		queue = {} :: { number },
		fresh = {} :: { [number]: boolean }, -- just built: drop in with an effect
		beltsDirty = true,
		pipesDirty = true,
		linksDirty = true,
		links = nil :: Folder?,
		active = {} :: { Thing },
		clock = 0,
		top = Grid.LEVELS - 1,
		loaded = false,
	}, FactoryView)
end

export type FactoryView = typeof(FactoryView.new(nil :: any, CFrame.identity, nil :: any, 0, 0, 0, 0, false))

function FactoryView.destroy(self: FactoryView)
	self.folder:Destroy()
end

-- where a building stands
function FactoryView.place(self: FactoryView, t: string, x: number, y: number, z: number, r: number): CFrame
	local cx, cy, cz = Grid.center(Buildings.byId[t].size, x, y, z, r)
	return self.cf * CFrame.new(cx, cy, cz) * CFrame.Angles(0, -r * math.pi / 2, 0)
end

-- Belts -----------------------------------------------------------------------------------

local function arrow(parent: Instance, cf: CFrame, color: Color3)
	Parts.make(parent, "Block", Vector3.new(1.25, 0.12, 0.38), cf * CFrame.new(0, 0, 0.38) * CFrame.Angles(0, math.pi / 4, 0), color, { material = "Neon" })
	Parts.make(parent, "Block", Vector3.new(1.25, 0.12, 0.38), cf * CFrame.new(0, 0, -0.38) * CFrame.Angles(0, -math.pi / 4, 0), color, { material = "Neon" })
end

local function buildRun(self: FactoryView, x: number, y: number, z: number, r: number, n: number): Folder
	local folder = Instance.new("Folder")
	folder.Name = "Belt"
	local long = n * Grid.CELL
	local px, py, pz = Grid.cellCenter(x + DX[r] * (n - 1) / 2, y, z + DZ[r] * (n - 1) / 2)
	local cf = self.cf * CFrame.new(px, py, pz) * CFrame.Angles(0, -r * math.pi / 2, 0)
	local glow, soft = rgb(self.belt), rgb(self.belt2)
	if self.rainbow then
		local hue = (x + z * 1.7 + r * 5) / 26 % 1
		glow, soft = Color3.fromHSV(hue, 0.7, 1), Color3.fromHSV(hue, 0.35, 1)
	end
	local body = Parts.make(folder, "Block", Vector3.new(long, 0.5, 3.5), cf * CFrame.new(0, 0.45, 0), rgb(0x202A4A), { solid = self.detail > 0 })
	if self.detail == 0 then
		Parts.make(folder, "Block", Vector3.new(long, 0.54, 0.9), cf * CFrame.new(0, 0.45, 0), glow, { material = "Neon" })
		return folder
	end
	Parts.make(folder, "Block", Vector3.new(long, 0.62, 0.28), cf * CFrame.new(0, 0.45, 1.76), glow, { material = "Neon" })
	Parts.make(folder, "Block", Vector3.new(long, 0.62, 0.28), cf * CFrame.new(0, 0.45, -1.76), glow, { material = "Neon" })
	for i = 1, n, if n > 8 then 3 else 2 do
		arrow(folder, cf * CFrame.new(-long / 2 + (i - 0.5) * Grid.CELL + 0.4, 0.72, 0), soft)
	end
	if y > 0 then
		-- belts in the air float on little jets
		for _, side in if n > 1 then { -1, 1 } else { 0 } do
			Parts.disc(folder, 1.6, 0.4, cf * CFrame.new(side * (long / 2 - 2), 0.05, 0), soft, { material = "Neon", transparency = 0.2 })
		end
	end
	if self.detail > 1 then
		-- light running along the belt
		local beam = Instance.new("Beam")
		local from, to = Parts.attachment(body, Vector3.new(-long / 2, 0.36, 0)), Parts.attachment(body, Vector3.new(long / 2, 0.36, 0))
		beam.Attachment0, beam.Attachment1 = from, to
		beam.FaceCamera = true
		beam.ZOffset = 0.7 -- a little closer to the camera, so it is never inside the belt
		beam.Segments = 1
		beam.Width0, beam.Width1 = 1.8, 1.8
		beam.Texture = Particles.DOT
		beam.TextureMode = Enum.TextureMode.Static
		beam.TextureLength = 12
		beam.TextureSpeed = 1.8
		beam.LightEmission = 1
		beam.LightInfluence = 0
		beam.Color = ColorSequence.new(soft)
		beam.Transparency = NumberSequence.new(0.35)
		beam.Parent = body
	end
	return folder
end

local function drawBelts(self: FactoryView)
	local cells = self.factory.cells
	local wanted: { [string]: { number } } = {}
	for _, entity in self.factory.list do
		if entity.def.kind == "belt" then
			local x, y, z, r = entity.x, entity.y, entity.z, entity.r
			local before = cells[Grid.key(x - DX[r], y, z - DZ[r])]
			if not (before and before.def.kind == "belt" and before.r == r) then
				local n = 1
				while true do
					local after = cells[Grid.key(x + DX[r] * n, y, z + DZ[r] * n)]
					if not after or after.def.kind ~= "belt" or after.r ~= r then
						break
					end
					n += 1
				end
				wanted[`{x},{y},{z},{r},{n}`] = { x, y, z, r, n }
			end
		end
	end
	for key, run in self.runs do
		if not wanted[key] then
			run.folder:Destroy()
			self.runs[key] = nil
		end
	end
	for key, w in wanted do
		if not self.runs[key] then
			local folder = buildRun(self, w[1], w[2], w[3], w[4], w[5])
			folder.Parent = self.levels[w[2]]
			self.runs[key] = { folder = folder, level = w[2] }
		end
	end
end

-- Pipes ------------------------------------------------------------------------------------

local function drawPipe(self: FactoryView, thing: Thing)
	local entity = thing.entity
	local built = thing.built
	if built then
		built.model:Destroy()
	end
	local model = Instance.new("Model")
	model.Name = "pipe"
	local cells = self.factory.cells
	local open: { [number]: boolean } = {}
	local count = 0
	local function joins(x: number, y: number, z: number): boolean
		if math.abs(x + 0.5) > 32 or math.abs(z + 0.5) > 32 or y < 0 or y >= Grid.LEVELS then
			return false
		end
		if Grid.isCore(x, z) then
			return true
		end
		local other = cells[Grid.key(x, y, z)]
		if not other then
			return false
		end
		local kind = other.def.kind
		return kind == "pipe" or kind == "tank" or kind == "pump" or kind == "machine"
	end
	for dir = 0, 3 do
		if joins(entity.x + DX[dir], entity.y, entity.z + DZ[dir]) then
			open[dir] = true
			count += 1
		end
	end
	for side = 4, 5 do
		local y = entity.y + (if side == 4 then 1 else -1)
		local other = if y >= 0 and y < Grid.LEVELS then cells[Grid.key(entity.x, y, entity.z)] else nil
		if other and (other.def.kind == "pipe" or other.def.kind == "tank") then
			open[side] = true
			count += 1
		end
	end
	local cf = thing.cf * CFrame.new(0, 1.6, 0)
	local grey = rgb(0x9FB0CF)
	local straight = count == 2 and ((open[0] and open[2]) or (open[1] and open[3]))
	local ring: Part
	if straight then
		local turn = if open[0] then CFrame.identity else CFrame.Angles(0, math.pi / 2, 0)
		Parts.make(model, "Cylinder", Vector3.new(4, 1.5, 1.5), cf * turn, grey, { solid = self.detail > 0 })
		ring = Parts.make(model, "Cylinder", Vector3.new(0.6, 1.8, 1.8), cf * turn, rgb(0x5CC8FF), { material = "Neon" })
	else
		Parts.make(model, "Ball", Vector3.one * 2.1, cf, grey, { solid = self.detail > 0 })
		for dir = 0, 3 do
			if open[dir] then
				Parts.make(model, "Cylinder", Vector3.new(2, 1.5, 1.5), cf * CFrame.new(DX[dir], 0, DZ[dir]) * CFrame.Angles(0, -dir * math.pi / 2, 0), grey)
			end
		end
		if open[4] then
			Parts.disc(model, 1.5, 6.4, cf * CFrame.new(0, 3.2, 0), grey)
		end
		if open[5] then
			Parts.disc(model, 1.5, 1.7, cf * CFrame.new(0, -0.8, 0), grey)
		end
		ring = Parts.disc(model, 2.3, 0.5, cf, rgb(0x5CC8FF), { material = "Neon" })
	end
	ring.Name = "Fluid"
	model.Parent = thing.folder
	thing.built = { model = model, parts = model:GetChildren() :: any, offsets = {}, anims = {}, emitters = {}, lights = {}, template = nil :: any }
end

-- Machines ------------------------------------------------------------------------------------

local function drawSimple(self: FactoryView, thing: Thing): Models.Built
	local def = thing.entity.def
	local model = Instance.new("Model")
	model.Name = def.id
	local s = def.size[1] * Grid.CELL
	local row = SIMPLE[def.id] or { 0x55648A, 0, if def.layers == 2 then 14 else 3 }
	local mk = Buildings.mk[thing.entity.mk].color
	local h = row[3]
	Parts.make(model, "Block", Vector3.new(s - 1.4, h, s - 1.4), thing.cf * CFrame.new(0, h / 2 + 0.3, 0), rgb(row[1]))
	Parts.make(model, "Block", Vector3.new(s - 0.4, 0.8, s - 0.4), thing.cf * CFrame.new(0, 0.5, 0), rgb(mk), { material = "Neon" })
	if row[2] ~= 0 then
		Parts.make(model, "Block", Vector3.new(s * 0.5, 0.6, s * 0.5), thing.cf * CFrame.new(0, h + 0.5, 0), rgb(row[2]), { material = "Neon" })
	end
	return { model = model, parts = model:GetChildren() :: any, offsets = {}, anims = {}, emitters = {}, lights = {}, template = nil :: any }
end

local function named(built: Models.Built, name: string): { BasePart }
	local out = {}
	if built.template then
		for _, i in built.template.named[name] or {} do
			table.insert(out, built.parts[i])
		end
	else
		local found = built.model:FindFirstChild(name)
		if found then
			table.insert(out, found :: any)
		end
	end
	return out
end

-- Colours that depend on settings: the item of a sorter, the channel of a warp gate.
local function dress(thing: Thing)
	local built = thing.built
	if not built then
		return
	end
	local entity = thing.entity
	for _, part in named(built, "Item") do
		local item = if entity.item then Items.byId[entity.item] else nil
		part.Color = rgb(if item then item.color else 0x7F8CA8)
	end
	for _, part in named(built, "Channel") do
		part.Color = rgb(FactoryView.CHANNELS[entity.ch] or 0xFFFFFF)
	end
end

local function drawThing(self: FactoryView, thing: Thing)
	local entity = thing.entity
	if thing.built then
		thing.built.model:Destroy()
		thing.built = nil
	end
	if entity.def.kind == "pipe" then
		drawPipe(self, thing)
		return
	end
	if self.detail == 0 then
		thing.built = drawSimple(self, thing)
	else
		local accent = if entity.def.category == "Belts" then self.belt else self.accent
		thing.built = Models.build(entity.t, entity.mk, accent, self.detail == 1, thing.cf, true)
	end
	thing.state = -1
	dress(thing)
	;(thing.built :: Models.Built).model.Parent = thing.folder
end

local function forget(self: FactoryView, id: number)
	local thing = self.things[id]
	if thing then
		if thing.built then
			thing.built.model:Destroy()
		end
		if thing.warning then
			thing.warning:Destroy()
		end
		self.things[id] = nil
	end
end

local function dirty(self: FactoryView, kind: string)
	if kind == "belt" then
		self.beltsDirty = true
	elseif kind == "pylon" then
		self.linksDirty = true
	end
	if kind == "pipe" or kind == "tank" or kind == "pump" or kind == "machine" then
		self.pipesDirty = true
	end
end

-- Draws everything again, a few buildings per frame.
function FactoryView.reload(self: FactoryView)
	for id in self.things do
		forget(self, id)
	end
	for key, run in self.runs do
		run.folder:Destroy()
		self.runs[key] = nil
	end
	self.queue = {}
	self.fresh = {}
	self.active = {}
	self.loaded = false
	for _, entity in self.factory.list do
		if entity.def.kind ~= "belt" then
			table.insert(self.queue, entity.id)
		end
	end
	-- the middle of the island first
	table.sort(self.queue, function(a: number, b: number): boolean
		local p, q = self.factory.byId[a], self.factory.byId[b]
		return p.x * p.x + p.z * p.z > q.x * q.x + q.z * q.z
	end)
	self.beltsDirty, self.pipesDirty, self.linksDirty = true, true, true
end

-- Buildings that changed: id -> "add", "del" or "set"
function FactoryView.touch(self: FactoryView, changes: { [number]: string }, effects: boolean)
	local bursts = 0
	for id, what in changes do
		local entity = self.factory.byId[id]
		if what == "del" and not entity then
			local thing = self.things[id]
			if thing then
				dirty(self, thing.entity.def.kind)
				if effects and bursts < 12 then
					bursts += 1
					Fx.burst(thing.cf.Position + Vector3.new(0, 2, 0), rgb(0xBFD0F0), 8, 16, 0.9)
				end
				forget(self, id)
			else
				self.beltsDirty = true
			end
		elseif entity then
			dirty(self, entity.def.kind)
			if entity.def.kind ~= "belt" then
				if what == "add" then
					forget(self, id)
					if effects then
						self.fresh[id] = true
					end
				end
				if what == "set" then
					local thing = self.things[id]
					if thing then
						thing.entity = entity
						drawThing(self, thing)
						if effects and bursts < 12 then
							bursts += 1
							Fx.burst(thing.cf.Position + Vector3.new(0, 4, 0), rgb(Buildings.mk[entity.mk].color), 14, 20)
						end
					end
				else
					table.insert(self.queue, id)
				end
			elseif effects and bursts < 12 then
				bursts += 1
				local x, y, z = Grid.cellCenter(entity.x, entity.y, entity.z)
				Fx.burst((self.cf * CFrame.new(x, y + 1, z)).Position, rgb(self.belt), 5, 10, 0.7)
			end
		end
	end
end

-- Hides every level above this one, to build below it.
function FactoryView.setTop(self: FactoryView, top: number)
	self.top = top
	for y, folder in self.levels do
		folder.Parent = if y <= top then self.folder else nil
	end
	if self.links then
		self.links.Parent = if top >= Grid.LEVELS - 1 then self.folder else nil
	end
end

function FactoryView.setBelt(self: FactoryView, belt: number, belt2: number)
	if self.belt ~= belt or self.belt2 ~= belt2 then
		self.belt, self.belt2 = belt, belt2
		self:reload()
	end
end

function FactoryView.setDetail(self: FactoryView, detail: number)
	if self.detail ~= detail then
		self.detail = detail
		self:reload()
	end
end

-- Power lines ---------------------------------------------------------------------------------

local function drawLinks(self: FactoryView)
	if self.links then
		self.links:Destroy()
	end
	local folder = Instance.new("Folder")
	folder.Name = "Power"
	self.links = folder
	if self.detail > 0 then
		local function orb(entity: Factory.Entity): Vector3
			return (self:place("pylon", entity.x, entity.y, entity.z, 0) * CFrame.new(0, 7, 0)).Position
		end
		for _, pair in self.factory:powerLinks() do
			local a, b = orb(pair[1]), orb(pair[2])
			local wire = Parts.make(folder, "Block", Vector3.new(0.22, 0.22, (b - a).Magnitude), CFrame.lookAt((a + b) / 2, b), rgb(0xFFE27A), {
				material = "Neon", transparency = 0.35,
			})
			local half = (b - a).Magnitude / 2
			local beam = Instance.new("Beam")
			beam.Attachment0 = Parts.attachment(wire, Vector3.new(0, 0, half))
			beam.Attachment1 = Parts.attachment(wire, Vector3.new(0, 0, -half))
			beam.Width0, beam.Width1 = 1.6, 1.6
			beam.Segments = 1
			beam.FaceCamera = true
			beam.Texture = Particles.DOT
			beam.TextureMode = Enum.TextureMode.Static
			beam.TextureLength = 9
			beam.TextureSpeed = 2.4
			beam.LightEmission = 1
			beam.LightInfluence = 0
			beam.Color = ColorSequence.new(rgb(0xFFF3B0))
			beam.Transparency = NumberSequence.new(0.1)
			beam.Parent = wire
		end
	end
	folder.Parent = if self.top >= Grid.LEVELS - 1 then self.folder else nil
end

-- Every frame --------------------------------------------------------------------------------------

local function warn(self: FactoryView, thing: Thing, icon: string?)
	local gui = thing.warning
	if not icon then
		if gui then
			gui:Destroy()
			thing.warning = nil
		end
		return
	end
	if not gui then
		local new = Instance.new("BillboardGui")
		new.Name = "Warning"
		new.Size = UDim2.fromScale(4, 4)
		new.StudsOffset = Vector3.new(0, 9, 0)
		new.MaxDistance = 170
		new.AlwaysOnTop = true
		new.LightInfluence = 0
		new.Adornee = (thing.built :: Models.Built).parts[1]
		local back = Instance.new("Frame")
		back.Size = UDim2.fromScale(1, 1)
		back.BackgroundColor3 = rgb(0x3A0F22)
		back.BackgroundTransparency = 0.15
		back.Parent = new
		local corner = Instance.new("UICorner")
		corner.CornerRadius = UDim.new(1, 0)
		corner.Parent = back
		local stroke = Instance.new("UIStroke")
		stroke.Color = rgb(0xFF4A6E)
		stroke.Thickness = 2
		stroke.Parent = back
		local label = Instance.new("TextLabel")
		label.Name = "Icon"
		label.BackgroundTransparency = 1
		label.Size = UDim2.fromScale(0.7, 0.7)
		label.Position = UDim2.fromScale(0.15, 0.15)
		label.TextScaled = true
		label.Font = Enum.Font.GothamBold
		label.TextColor3 = Color3.new(1, 1, 1)
		label.Parent = back
		new.Parent = thing.folder
		thing.warning = new
		gui = new
	end
	((gui :: any).Frame.Icon :: TextLabel).Text = icon
end

-- the fluid there is most of in a pipe or tank, and how full it is
local function mostly(entity: Factory.Entity): (string?, number)
	local net = entity.fluids[1]
	local best: string?, most = nil, 0
	if net then
		for id, amount in net.amt do
			if amount > most then
				best, most = id, amount
			end
		end
	end
	return best, if net and net.cap > 0 then math.clamp(most / net.cap, 0, 1) else 0
end

-- lights, colours and which machines move; four times a second
local function refresh(self: FactoryView, eye: Vector3, now: number)
	local active: { Thing } = {}
	local lit: { Thing } = {}
	local function closer(a: Thing, b: Thing): boolean
		return (a.cf.Position - eye).Magnitude < (b.cf.Position - eye).Magnitude
	end
	for _, thing in self.things do
		local built, entity = thing.built, thing.entity
		if built and self.detail > 0 then
			local near = entity.y <= self.top and (thing.cf.Position - eye).Magnitude < (if self.detail == 2 then 150 else 70)
			local state = entity.state
			if state ~= thing.state or near ~= thing.near then
				if state ~= thing.state then
					thing.state = state
					thing.since = now
					for _, part in named(built, "Status") do
						part.Color = rgb(STATE_COLORS[state] or 0xFFFFFF)
					end
				end
				thing.near = near
				local works = near and (state == Factory.WORKING or state == Factory.LOW_POWER or entity.def.kind == "decor" or entity.def.category == "Belts")
				for _, emitter in built.emitters do
					emitter.Enabled = works
				end
			end
			local moving = state == Factory.WORKING or state == Factory.LOW_POWER or entity.def.kind == "decor" or entity.def.category == "Belts"
			if near and moving and #built.anims > 0 then
				table.insert(active, thing)
			end
			if #built.lights > 0 then
				table.insert(lit, thing)
			end
			if self.mine then
				local icon = WARNINGS[state]
				if icon and now - thing.since > 3 and entity.y <= self.top then
					warn(self, thing, icon)
				elseif thing.warning then
					warn(self, thing, nil)
				end
			end
			if entity.def.kind == "pipe" or entity.def.kind == "tank" or entity.def.kind == "pump" then
				local fluid, full = mostly(entity)
				for _, part in named(built, "Fluid") do
					part.Color = rgb(if fluid then Items.byId[fluid].color else 0x3A4668)
					if entity.def.kind == "tank" then
						local h = math.max(0.2, 4.8 * full)
						part.Size = Vector3.new(h, 6, 6)
						part.CFrame = thing.cf * CFrame.new(0, 1.4 + h / 2, 0) * Parts.UP
					end
				end
			elseif entity.def.kind == "battery" then
				local full = entity.charge / ((entity.def.storage :: number) * Buildings.mk[entity.mk].speed)
				for i, part in named(built, "Charge") do
					part.Color = rgb(if full > ((i - 1) % 3) / 3 + 0.05 then 0x6BFF9E else 0x2B3560)
				end
			end
		end
	end
	-- closest machines move first when there are too many
	table.sort(active, closer)
	self.active = active
	-- and only the closest ones light up the ground
	table.sort(lit, closer)
	local left = FactoryView.lights
	for _, thing in lit do
		for _, light in (thing.built :: Models.Built).lights do
			local on = left > 0 and thing.near
			left -= if on then 1 else 0
			if light.Enabled ~= on then
				light.Enabled = on
			end
		end
	end
end

FactoryView.moving = 260 -- how many parts may move at once
FactoryView.perFrame = 14 -- how many buildings are made per frame
FactoryView.lights = 24 -- how many machines light up what is around them

function FactoryView.step(self: FactoryView, _dt: number, now: number)
	-- build what is waiting
	local made = 0
	while #self.queue > 0 and made < FactoryView.perFrame do
		local id = table.remove(self.queue) :: number
		local entity = self.factory.byId[id]
		if entity and not self.things[id] and entity.def.kind ~= "belt" then
			local thing: Thing = {
				id = id,
				entity = entity,
				built = nil,
				folder = self.levels[entity.y],
				cf = self:place(entity.t, entity.x, entity.y, entity.z, entity.r),
				state = -1,
				since = now,
				near = false,
				born = 0,
				warning = nil,
			}
			self.things[id] = thing
			drawThing(self, thing)
			if self.fresh[id] then
				self.fresh[id] = nil
				thing.born = now
				Fx.shockwave(thing.cf.Position + Vector3.new(0, 0.6, 0), rgb(Buildings.mk[entity.mk].color), entity.def.size[1] * 9, 0.45)
			end
			made += 1
		end
	end
	if #self.queue == 0 then
		self.loaded = true
	end
	if self.beltsDirty then
		self.beltsDirty = false
		drawBelts(self)
	end
	if self.pipesDirty and self.loaded then
		self.pipesDirty = false
		for _, thing in self.things do
			if thing.entity.def.kind == "pipe" then
				drawPipe(self, thing)
			end
		end
	end
	if self.linksDirty then
		self.linksDirty = false
		drawLinks(self)
	end

	local camera = workspace.CurrentCamera
	local eye = if camera then camera.CFrame.Position else Vector3.zero
	if now - self.clock > 0.25 then
		self.clock = now
		refresh(self, eye, now)
	end

	-- move the moving parts
	local parts: { BasePart }, cfs: { CFrame } = {}, {}
	for _, thing in self.active do
		local built = thing.built
		if built then
			for _, anim in built.anims do
				table.insert(parts, built.parts[anim.part])
				table.insert(cfs, thing.cf * Models.pose(anim, built.offsets[anim.part], now + thing.id * 0.37))
			end
		end
		if #parts > FactoryView.moving then
			break
		end
	end
	-- new buildings drop into place
	for _, thing in self.things do
		if thing.born > 0 and thing.built then
			local age = (now - thing.born) / 0.3
			local height = if age >= 1 then 0 else (1 - age) ^ 2 * 7
			if age >= 1 then
				thing.born = 0
			end
			for i, part in thing.built.parts do
				if thing.built.offsets[i] then
					table.insert(parts, part)
					table.insert(cfs, thing.cf * CFrame.new(0, height, 0) * thing.built.offsets[i])
				end
			end
		end
	end
	if #parts > 0 then
		workspace:BulkMoveTo(parts, cfs, Enum.BulkMoveMode.FireCFrameChanged)
	end
end

return FactoryView
