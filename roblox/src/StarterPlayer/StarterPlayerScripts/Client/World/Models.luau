--!strict
-- What every building looks like. Models are put together from simple parts, so the game
-- needs no uploaded meshes or textures.
--
-- Each function describes one building around its own middle: x points out of the front,
-- y is up from the floor, sizes are in studs. b.mk is the glow colour of its Mk.
-- Parts made after b.fine() are small details that far away islands leave out.

local Buildings = require("@game/ReplicatedStorage/Shared/Buildings")
local Parts = require("./Parts")
local Particles = require("./Particles")

export type Anim = { part: number, kind: string, speed: number, amount: number, axis: Vector3, pivot: Vector3, phase: number }
export type Template = { model: Model, anims: { Anim }, emitters: { number }, lights: { number }, named: { [string]: { number } }, height: number }

local rgb = Parts.rgb

local DARK = 0x1C2440 -- feet and frames
local STEEL = 0x55648A
local GREY = 0x9FB0CF
local WHITE = 0xEDF2FF
local BLACK = 0x0B0E1A

local X, Y, Z = Vector3.xAxis, Vector3.yAxis, Vector3.zAxis

local Builder = {}
Builder.__index = Builder

local function newBuilder(model: Model, mk: number, accent: number, lite: boolean)
	return setmetatable({
		model = model,
		mk = mk,
		accent = accent,
		lite = lite,
		skip = false,
		anims = {} :: { Anim },
		emitters = {} :: { number },
		lights = {} :: { number },
		named = {} :: { [string]: { number } },
		count = 0,
		height = 0,
	}, Builder)
end
type Builder = typeof(newBuilder(nil :: any, 1, 1, false))
type Look = string? -- "neon", "glass", "metal", "field", "soft" (see-through neon)

local LOOKS: { [string]: Parts.Options } = {
	neon = { material = "Neon" },
	soft = { material = "Neon", transparency = 0.55 },
	glass = { material = "Glass", transparency = 0.45 },
	metal = { material = "Metal" },
	field = { material = "ForceField", transparency = 0 },
	plain = { material = "SmoothPlastic" },
}

local function add(b: Builder, shape: string, size: Vector3, cf: CFrame, color: number, look: Look): number
	if b.skip then
		return 0
	end
	local part = Parts.make(b.model, shape, size, cf, rgb(color), LOOKS[look or "plain"])
	b.count += 1
	b.height = math.max(b.height, cf.Position.Y + size.Y / 2)
	part.Name = tostring(b.count)
	return b.count
end

-- everything after this is only drawn up close
function Builder.fine(b: Builder)
	b.skip = b.lite
end
function Builder.box(b: Builder, w: number, h: number, d: number, x: number, y: number, z: number, color: number, look: Look, turn: CFrame?): number
	local cf = CFrame.new(x, y, z)
	return add(b, "Block", Vector3.new(w, h, d), if turn then cf * turn else cf, color, look)
end
-- upright cylinder
function Builder.cyl(b: Builder, width: number, h: number, x: number, y: number, z: number, color: number, look: Look): number
	local n = add(b, "Cylinder", Vector3.new(h, width, width), CFrame.new(x, y, z) * Parts.UP, color, look)
	b.height = math.max(b.height, y + h / 2)
	return n
end
-- lying cylinder: turn = 0 along x, 1 along z
function Builder.tube(b: Builder, width: number, long: number, x: number, y: number, z: number, color: number, look: Look, turn: number?): number
	return add(b, "Cylinder", Vector3.new(long, width, width), CFrame.new(x, y, z) * CFrame.Angles(0, (turn or 0) * math.pi / 2, 0), color, look)
end
function Builder.ball(b: Builder, width: number, x: number, y: number, z: number, color: number, look: Look): number
	return add(b, "Ball", Vector3.new(width, width, width), CFrame.new(x, y, z), color, look)
end
function Builder.wedge(b: Builder, w: number, h: number, d: number, x: number, y: number, z: number, color: number, look: Look, turn: CFrame?): number
	return add(b, "Wedge", Vector3.new(w, h, d), CFrame.new(x, y, z) * (turn or CFrame.identity), color, look)
end

-- movement: spin (around itself), orbit (around the middle), swing (orbit back and forth),
-- bob (up and down), slide (back and forth along axis), rock (tilt around pivot), rise (loops upwards)
function Builder.anim(b: Builder, part: number, kind: string, speed: number, amount: number?, axis: Vector3?, pivot: Vector3?, phase: number?)
	if part > 0 and not b.lite then
		table.insert(b.anims, {
			part = part, kind = kind, speed = speed, amount = amount or 1, axis = axis or Y, pivot = pivot or Vector3.zero, phase = phase or 0,
		})
	end
end
function Builder.name(b: Builder, part: number, name: string)
	if part > 0 then
		b.named[name] = b.named[name] or {}
		table.insert(b.named[name], part)
	end
end
function Builder.emit(b: Builder, part: number, name: string, changes: { [string]: any }?)
	if part > 0 and not b.lite then
		local emitter = Particles.emitter(b.model:GetChildren()[part], name, changes)
		emitter.Enabled = false
		table.insert(b.emitters, part)
	end
end
function Builder.light(b: Builder, part: number, color: number, range: number, brightness: number?)
	if part > 0 and not b.lite then
		local light = Instance.new("PointLight")
		light.Color = rgb(color)
		light.Range = range
		light.Brightness = brightness or 1
		light.Shadows = false
		light.Enabled = false
		light.Parent = b.model:GetChildren()[part]
		table.insert(b.lights, part)
	end
end

-- shared pieces ------------------------------------------------------------------

-- a dark foot with a glowing rim in the Mk colour
local function base(b: Builder, s: number)
	b:box(s - 0.6, 0.7, s - 0.6, 0, 0.65, 0, DARK)
	b:box(s - 0.25, 0.25, s - 0.25, 0, 0.42, 0, b.mk, "neon")
end
-- arrow on the floor showing where things come out
local function arrow(b: Builder, x: number, y: number, size: number?)
	local s = size or 1
	b:box(1.5 * s, 0.16, 0.42 * s, x, y, 0.42 * s, b.mk, "neon", CFrame.Angles(0, math.rad(45), 0))
	b:box(1.5 * s, 0.16, 0.42 * s, x, y, -0.42 * s, b.mk, "neon", CFrame.Angles(0, math.rad(-45), 0))
end
local function status(b: Builder, x: number, y: number, z: number)
	b:name(b:ball(0.8, x, y, z, 0x6BFF9E, "neon"), "Status")
end
local function corners(f: (number, number) -> ())
	f(1, 1)
	f(1, -1)
	f(-1, 1)
	f(-1, -1)
end
-- a ring of boxes lying flat
local function ring(b: Builder, radius: number, n: number, y: number, w: number, h: number, color: number, look: Look, speed: number?, offset: number?)
	local long = 2 * radius * math.tan(math.pi / n) + 0.1
	for i = 1, n do
		local a = (i + (offset or 0)) / n * math.pi * 2
		local part = b:box(w, h, long, math.cos(a) * radius, y, math.sin(a) * radius, color, look, CFrame.Angles(0, -a, 0))
		if speed then
			b:anim(part, "orbit", speed)
		end
	end
end

-- buildings -------------------------------------------------------------------------

local make: { [string]: (Builder) -> () } = {}

function make.drill(b)
	b:box(7.4, 0.8, 1.1, 0, 0.7, 3.1, DARK)
	b:box(7.4, 0.8, 1.1, 0, 0.7, -3.1, DARK)
	b:box(4.8, 2.2, 4.8, 0, 5.7, 0, 0xFFB52E)
	b:box(5.1, 0.35, 5.1, 0, 4.75, 0, b.mk, "neon")
	corners(function(x, z)
		b:box(0.7, 5, 0.7, x * 2.5, 3, z * 2.7, STEEL, nil, CFrame.Angles(z * 0.13, 0, x * -0.13))
	end)
	b:cyl(3, 0.8, 0, 7.1, 0, DARK)
	b:fine()
	local shaft = b:cyl(1, 4.6, 0, 2.7, 0, GREY, "metal")
	b:anim(shaft, "spin", 5, 1, X)
	for i, w in { 3.4, 2.7, 1.9 } do
		b:anim(b:box(w, 0.4, w, 0, 4.7 - i * 1.15, 0, GREY, "metal", CFrame.Angles(0, i * 0.6, 0)), "spin", 5)
	end
	b:box(1.8, 1, 2, 3, 1, 0, DARK)
	arrow(b, 3.4, 1.56, 0.8)
	b:box(7.2, 0.16, 0.3, 0, 1.15, 3.1, b.mk, "neon")
	b:box(7.2, 0.16, 0.3, 0, 1.15, -3.1, b.mk, "neon")
	local dust = b:box(1, 0.2, 1, 0, 0.4, 0, DARK)
	b:emit(dust, "smoke", { Rate = 4, Size = Particles.numbers(0.6, 2), Speed = NumberRange.new(2, 4), SpreadAngle = Vector2.new(60, 60) })
	status(b, -2, 7.3, 2)
end

function make.smelter(b)
	base(b, 8)
	b:box(6.2, 4.3, 6.2, 0, 3.1, 0, WHITE)
	b:cyl(5.2, 1, 0, 5.7, 0, DARK)
	b:cyl(4, 0.3, 0, 6.2, 0, 0xFF7A1F, "neon")
	corners(function(x, z)
		b:box(1, 4.9, 1, x * 2.9, 3.3, z * 2.9, 0xFF7A3D)
	end)
	b:box(0.3, 2.9, 3.8, 3.15, 2.6, 0, DARK)
	b:fine()
	local fire = b:box(0.35, 2.1, 2.9, 3.25, 2.5, 0, 0xFF9A2F, "neon")
	b:light(fire, 0xFF8A2F, 14, 1.4)
	b:emit(fire, "ember", { EmissionDirection = Enum.NormalId.Right, Rate = 5 })
	for i = -1, 1 do
		b:box(0.25, 2.3, 0.2, 3.4, 2.5, i * 0.8, DARK)
	end
	local chimney = b:cyl(1.4, 1.9, -1.7, 6.6, -1.7, STEEL)
	b:emit(b:cyl(1.7, 0.4, -1.7, 7.4, -1.7, DARK), "smoke")
	b:name(chimney, "Chimney")
	b:box(3.4, 0.25, 0.2, 0, 3.2, 3.15, 0xFF9A2F, "neon")
	b:box(3.4, 0.25, 0.2, 0, 3.2, -3.15, 0xFF9A2F, "neon")
	b:box(3.4, 0.25, 0.2, 0, 2.4, 3.15, 0xFF9A2F, "neon")
	b:box(3.4, 0.25, 0.2, 0, 2.4, -3.15, 0xFF9A2F, "neon")
	arrow(b, 3.35, 1.1, 0.5)
	status(b, 1.8, 6.5, 1.8)
end

function make.press(b)
	base(b, 8)
	b:box(4.8, 1.3, 4.8, 0, 1.6, 0, STEEL)
	b:box(6.6, 1.6, 6.6, 0, 6.6, 0, 0x3F7BFF)
	b:box(6.8, 0.3, 6.8, 0, 5.85, 0, b.mk, "neon")
	corners(function(x, z)
		b:cyl(0.8, 5.2, x * 2.7, 3.5, z * 2.7, WHITE)
	end)
	local head = b:box(4, 1.2, 4, 0, 3.4, 0, GREY, "metal")
	b:anim(head, "slide", 7, 1.7, Y)
	b:fine()
	local plate = b:box(4.1, 0.25, 4.1, 0, 2.85, 0, 0xFFD24A, "neon")
	b:anim(plate, "slide", 7, 1.7, Y)
	b:box(3.4, 0.2, 3.4, 0, 2.3, 0, b.mk, "neon")
	b:cyl(1.6, 1.4, 0, 5.4, 0, DARK)
	b:box(3, 0.7, 0.2, 0, 6.6, 3.35, DARK)
	b:box(2.6, 0.35, 0.2, 0, 6.6, 3.42, 0xFFD24A, "neon")
	b:box(3, 0.7, 0.2, 0, 6.6, -3.35, DARK)
	b:box(2.6, 0.35, 0.2, 0, 6.6, -3.42, 0xFFD24A, "neon")
	arrow(b, 3.2, 1.1, 0.6)
	status(b, 2.2, 7.7, 2.2)
end

function make.assembler(b)
	base(b, 12)
	b:cyl(8.4, 0.8, 0, 1.3, 0, GREY)
	b:cyl(8.9, 0.3, 0, 1.15, 0, 0x4DFFB0, "neon")
	corners(function(x, z)
		b:box(2, 5.8, 2, x * 4.5, 3.8, z * 4.5, WHITE)
		b:box(2.2, 0.4, 2.2, x * 4.5, 5.6, z * 4.5, 0x1FC98A)
	end)
	b:box(11, 0.7, 1, 0, 6.9, 4.5, DARK)
	b:box(11, 0.7, 1, 0, 6.9, -4.5, DARK)
	b:cyl(2.4, 2.8, 0, 2.9, 0, DARK)
	b:fine()
	b:cyl(2.7, 0.35, 0, 3.6, 0, b.mk, "neon")
	for side = -1, 1, 2 do
		local pivot = Vector3.zero
		b:anim(b:box(4, 0.8, 0.9, side * 1.9, 4.6, 0, 0xFFB52E), "swing", 2.4, 1, Y, pivot)
		b:anim(b:cyl(1.3, 1, side * 3.7, 4.6, 0, DARK), "swing", 2.4, 1, Y, pivot)
		b:anim(b:box(0.6, 2, 0.6, side * 3.7, 3.3, 0, GREY), "swing", 2.4, 1, Y, pivot)
		local tip = b:ball(0.8, side * 3.7, 2.2, 0, 0x4DFFB0, "neon")
		b:anim(tip, "swing", 2.4, 1, Y, pivot)
		b:emit(tip, "spark", { Color = Particles.colors(rgb(0xB8FFE0)) })
	end
	b:anim(b:box(0.25, 0.25, 9, 0, 6.6, 0, 0x4DFFB0, "neon"), "slide", 1.6, 7, X)
	corners(function(x, z)
		b:box(0.5, 3.4, 0.5, x * 5.4, 3.2, z * 5.4, b.mk, "neon")
	end)
	b:box(1.6, 0.8, 2.6, 5, 1.2, 0, DARK)
	arrow(b, 5.2, 1.7, 0.9)
	status(b, 4.5, 7.4, 4.5)
end

function make.foundry(b)
	base(b, 12)
	b:cyl(7.6, 3.6, 0, 2.7, 0, 0x5A3A44)
	b:cyl(8.2, 0.7, 0, 4.3, 0, DARK)
	b:cyl(6.6, 0.4, 0, 4.6, 0, 0xFF6A1F, "neon")
	for side = -1, 1, 2 do
		b:box(1.6, 6.8, 1.6, 0, 4, side * 4.9, 0xD8452E)
		b:cyl(2.4, 4, -4.4, 2.9, side * 4.3, GREY)
	end
	b:box(1.6, 1, 11.4, 0, 7.1, 0, DARK)
	b:fine()
	local pool = b:cyl(3, 0.3, 0, 4.75, 0, 0xFFD24A, "neon")
	b:light(pool, 0xFF7A2F, 20, 2)
	b:emit(pool, "ember", { Rate = 14, EmissionDirection = Enum.NormalId.Right })
	b:anim(b:cyl(2, 1.4, 0, 5.8, 0, STEEL, "metal"), "slide", 1.1, 5, Z)
	b:anim(b:cyl(2.2, 0.3, 0, 5.4, 0, b.mk, "neon"), "slide", 1.1, 5, Z)
	for i = 0, 5 do
		local a = i / 6 * math.pi * 2
		b:box(0.5, 2.6, 1, math.cos(a) * 3.8, 2.6, math.sin(a) * 3.8, 0xFF8A3D, "neon", CFrame.Angles(0, -a, 0))
	end
	b:box(3, 0.5, 1.4, 4.4, 2.2, 0, 0xFF8A2F, "neon", CFrame.Angles(0, 0, -0.25))
	b:box(3, 0.8, 2.2, 4.4, 1.8, 0, DARK, nil, CFrame.Angles(0, 0, -0.25))
	for side = -1, 1, 2 do
		b:cyl(2.6, 0.3, -4.4, 4.2, side * 4.3, b.mk, "neon")
	end
	arrow(b, 5.2, 1.1, 0.7)
	status(b, 4.6, 1.5, 4.6)
end

function make.refinery(b)
	base(b, 12)
	b:cyl(3.4, 6.4, -3.2, 4.2, -3.2, WHITE)
	b:cyl(2.8, 5, -3.2, 3.5, 2.4, WHITE)
	b:ball(5, 2.4, 3.6, 2.2, GREY)
	b:cyl(3.7, 0.4, -3.2, 5.8, -3.2, 0xB45CFF, "neon")
	b:cyl(3.1, 0.4, -3.2, 4.6, 2.4, 0xB45CFF, "neon")
	b:cyl(5.3, 0.4, 2.4, 3.6, 2.2, b.mk, "neon")
	b:fine()
	b:cyl(3.7, 0.4, -3.2, 3.4, -3.2, 0xB45CFF, "neon")
	b:tube(0.8, 5.4, -0.4, 6.2, -3.2, STEEL)
	b:tube(0.8, 5.4, -3.2, 2.2, -0.4, STEEL, nil, 1)
	b:tube(0.8, 4.4, -0.4, 4.6, 2.4, STEEL)
	b:cyl(0.9, 5.4, 3.6, 3.6, -3.4, STEEL)
	b:emit(b:cyl(1.3, 0.5, 3.6, 6.5, -3.4, DARK), "flame", { Rate = 18, EmissionDirection = Enum.NormalId.Right })
	corners(function(x, z)
		b:cyl(0.4, 2, 2.4 + x * 1.6, 1.6, 2.2 + z * 1.6, DARK)
	end)
	b:box(2.4, 1.8, 2, 3.4, 1.9, -0.8, DARK)
	b:box(0.2, 1, 1.4, 4.65, 2.1, -0.8, 0x55F0FF, "neon")
	arrow(b, 5.2, 1.1, 0.7)
	status(b, 4.8, 1.5, -4.8)
end

function make.chem_plant(b)
	base(b, 12)
	local liquids = { { -3.1, -3.1, 0xB6FF3C }, { -3.1, 3.1, 0xFF5CC8 }, { 3.1, -3.1, 0x5CE1FF } }
	for _, row in liquids do
		b:cyl(3.4, 3.4, row[1], 3.1, row[2], row[3], "neon")
		b:cyl(4, 0.7, row[1], 5.7, row[2], DARK)
		b:cyl(4, 0.7, row[1], 1.3, row[2], DARK)
	end
	b:box(4, 3, 4, 2.9, 2.5, 2.9, WHITE)
	b:fine()
	for i, row in liquids do
		local glass = b:cyl(3.9, 4.2, row[1], 3.5, row[2], 0xDFF8FF, "glass")
		b:emit(glass, "bubble", { Color = Particles.colors(rgb(row[3])), Rate = 7 })
		b:cyl(0.8, 0.9, row[1], 6.4, row[2], if i == 2 then b.mk else STEEL, if i == 2 then "neon" else nil)
	end
	b:tube(0.7, 6.2, 0, 6.5, -3.1, STEEL)
	b:tube(0.7, 6.2, -3.1, 6.5, 0, STEEL, nil, 1)
	b:box(3, 0.3, 3, 2.9, 4.1, 2.9, b.mk, "neon")
	b:box(0.2, 1.4, 2.6, 4.95, 2.8, 2.9, 0xB6FF3C, "neon")
	b:anim(b:box(2.6, 0.3, 0.6, 2.9, 4.6, 2.9, GREY), "spin", 3)
	arrow(b, 5.2, 1.1, 0.7)
	status(b, 4.8, 4.5, 4.8)
end

function make.cryo_lab(b)
	base(b, 12)
	b:cyl(9.6, 1.6, 0, 1.7, 0, WHITE)
	b:cyl(9.9, 0.35, 0, 2, 0, 0x5CF0FF, "neon")
	b:ball(8, 0, 3.2, 0, 0xBFF4FF, "glass")
	corners(function(x, z)
		b:cyl(1.8, 4.4, x * 4.6, 3, z * 4.6, 0x6FA8E0)
		b:ball(1.9, x * 4.6, 5.3, z * 4.6, WHITE)
	end)
	b:fine()
	for i = 1, 3 do
		local crystal = b:box(1.7, 1.7, 1.7, 0, 3.8, 0, if i == 2 then b.mk else 0x7FE7FF, "neon", CFrame.Angles(i * 0.6, i * 1.05, 0.78))
		b:anim(crystal, "orbit", 1.2)
	end
	local mist = b:cyl(5, 0.2, 0, 2.6, 0, 0xDFFBFF, "soft")
	b:emit(mist, "frost", { EmissionDirection = Enum.NormalId.Right })
	b:light(mist, 0x7FE7FF, 16, 1.4)
	corners(function(x, z)
		b:box(2.6, 0.5, 0.5, x * 3.5, 4.6, z * 3.5, STEEL, nil, CFrame.Angles(0, -math.atan2(z, x), 0))
	end)
	ring(b, 4.4, 8, 6.4, 0.3, 0.3, 0x5CF0FF, "neon", -0.8)
	arrow(b, 5.2, 1.1, 0.7)
	status(b, 0, 7.4, 0)
end

function make.particle_forge(b)
	base(b, 16)
	ring(b, 6.2, 12, 3.4, 1.9, 1.9, STEEL)
	ring(b, 6.2, 12, 3.4, 0.7, 2.2, 0xFF4FD8, "neon")
	b:ball(4.4, 0, 3.8, 0, 0xFF6BE8, "neon")
	corners(function(x, z)
		b:box(1.8, 6, 1.8, x * 6.6, 4, z * 6.6, WHITE)
		b:box(2, 0.5, 2, x * 6.6, 6.3, z * 6.6, b.mk, "neon")
	end)
	b:fine()
	local shell = b:ball(6.4, 0, 3.8, 0, 0xFF9AF2, "field")
	b:emit(shell, "orbit", { Color = Particles.colors(rgb(0xFFC1F6), rgb(0xFF4FD8)), Rate = 26 })
	b:light(shell, 0xFF4FD8, 22, 2.2)
	ring(b, 6.2, 6, 4.6, 1, 0.4, 0xFFFFFF, "neon", 3.4)
	corners(function(x, z)
		b:box(3.6, 0.6, 0.6, x * 4.6, 5.4, z * 4.6, DARK, nil, CFrame.Angles(0, -math.atan2(z, x), 0))
		b:ball(1, x * 3.4, 5.4, z * 3.4, b.mk, "neon")
	end)
	b:cyl(4.6, 1.6, 0, 1.6, 0, DARK)
	arrow(b, 7.2, 1.1, 0.8)
	status(b, 6.6, 7.4, 6.6)
end

function make.star_forge(b)
	base(b, 16)
	b:ball(4.2, 0, 4.4, 0, BLACK)
	b:cyl(9, 0.22, 0, 4.4, 0, 0xFFB54A, "soft")
	b:cyl(6.6, 0.3, 0, 4.4, 0, 0xFFF0B8, "neon")
	corners(function(x, z)
		b:box(1.7, 7, 1.7, x * 5.7, 4.2, z * 5.7, 0x2A1450, nil, CFrame.Angles(z * -0.18, 0, x * 0.18))
		b:box(0.5, 6, 0.5, x * 6.3, 4.4, z * 6.3, 0xC46BFF, "neon", CFrame.Angles(z * -0.18, 0, x * 0.18))
	end)
	b:fine()
	local halo = b:ball(5.6, 0, 4.4, 0, 0xC46BFF, "field")
	b:emit(halo, "orbit", { Color = Particles.colors(rgb(0xFFF0B8), rgb(0xC46BFF)), Rate = 34, Size = Particles.numbers(0.2, 1, 0) })
	b:light(halo, 0xFFB54A, 26, 2.6)
	ring(b, 5.6, 9, 4.4, 0.45, 0.3, 0xFFFFFF, "neon", 2)
	ring(b, 7, 6, 2.2, 0.5, 0.3, 0xFF5CC8, "neon", -1.2)
	for i = 0, 2 do
		local a = i / 3 * math.pi * 2
		b:anim(b:ball(0.9, math.cos(a) * 4, 5.8, math.sin(a) * 4, 0xFFF6C8, "neon"), "orbit", 3)
	end
	b:cyl(5, 1.4, 0, 1.5, 0, 0x2A1450)
	b:cyl(5.4, 0.3, 0, 1.9, 0, b.mk, "neon")
	arrow(b, 7.2, 1.1, 0.8)
	status(b, 5.4, 7.8, 5.4)
end

-- moving things

function make.belt(b)
	b:box(4, 0.5, 3.5, 0, 0.45, 0, 0x202A4A)
	b:box(4, 0.62, 0.3, 0, 0.45, 1.75, b.accent, "neon")
	b:box(4, 0.62, 0.3, 0, 0.45, -1.75, b.accent, "neon")
	arrow(b, 0.5, 0.74, 0.8)
end

function make.splitter(b)
	b:box(3.8, 1, 3.8, 0, 0.7, 0, DARK)
	b:box(4, 0.25, 4, 0, 0.6, 0, b.accent, "neon")
	b:box(3.4, 0.2, 0.6, 0, 1.25, 0, 0xFFFFFF, "neon")
	b:box(0.6, 0.2, 3.4, 0, 1.25, 0, 0xFFFFFF, "neon")
	b:fine()
	b:anim(b:cyl(2, 0.5, 0, 1.45, 0, 0xFFB52E), "spin", 3, 1, X)
	b:anim(b:box(1.7, 0.16, 0.4, 0, 1.75, 0, DARK), "spin", 3)
	b:anim(b:box(0.4, 0.16, 1.7, 0, 1.75, 0, DARK), "spin", 3)
end

function make.sorter(b)
	b:box(3.8, 1, 3.8, 0, 0.7, 0, DARK)
	b:box(4, 0.25, 4, 0, 0.6, 0, b.accent, "neon")
	b:name(b:box(1.8, 1.6, 1.8, -0.3, 2, 0, 0x7F8CA8, "neon"), "Item")
	b:fine()
	b:box(2.3, 2.1, 2.3, -0.3, 2.1, 0, 0xDFF8FF, "glass")
	b:box(2.5, 0.3, 2.5, -0.3, 3.2, 0, 0xFF6BD6)
	arrow(b, 1.4, 1.3, 0.6)
end

function make.crossing(b)
	b:box(4, 0.5, 3.4, 0, 0.45, 0, 0x202A4A)
	b:box(3.4, 0.5, 4, 0, 0.46, 0, 0x202A4A)
	b:box(4, 0.2, 0.4, 0, 0.78, 0, b.accent, "neon")
	b:box(0.4, 0.2, 4, 0, 0.8, 0, b.accent, "neon")
	b:fine()
	corners(function(x, z)
		b:cyl(0.8, 1.2, x * 1.6, 0.8, z * 1.6, 0xFFB52E)
	end)
end

local function lift(b: Builder, up: boolean)
	b:box(3.8, 0.8, 3.8, 0, 0.6, 0, DARK)
	corners(function(x, z)
		b:box(0.45, 15, 0.45, x * 1.6, 8.1, z * 1.6, STEEL)
	end)
	b:cyl(2.7, 14.6, 0, 8.3, 0, b.accent, "soft")
	b:box(3.8, 0.5, 3.8, 0, 15.7, 0, DARK)
	b:fine()
	b:box(3.9, 0.5, 3.9, 0, 8.2, 0, DARK)
	for i = 0, 3 do
		local r = b:cyl(3, 0.35, 0, 1.2, 0, 0xFFFFFF, "neon")
		b:anim(r, "rise", if up then 7 else -7, 14, Y, Vector3.zero, i / 4)
	end
	local y = if up then 9 else 1.3
	arrow(b, 1.2, y, 0.7)
end
function make.lift_up(b)
	lift(b, true)
end
function make.lift_down(b)
	lift(b, false)
end

function make.unloader(b)
	base(b, 4)
	b:box(3, 2.6, 3, -0.2, 2.2, 0, 0x3F7BFF)
	b:name(b:box(0.3, 1.4, 1.8, 1.4, 2.3, 0, 0x7F8CA8, "neon"), "Item")
	b:fine()
	b:box(3.2, 0.3, 3.2, -0.2, 3.6, 0, WHITE)
	b:anim(b:box(1.4, 0.3, 0.5, -0.2, 4, 0, b.mk, "neon"), "bob", 4, 0.25)
	arrow(b, 1.5, 1.1, 0.5)
end

local function gate(b: Builder, out: boolean)
	b:box(3.8, 0.8, 3.8, 0, 0.6, 0, DARK)
	b:name(b:tube(3.4, 0.3, 0, 2.9, 0, 0x5CC8FF, "neon"), "Channel")
	b:box(1, 4.6, 0.6, 0, 2.8, 1.9, WHITE)
	b:box(1, 4.6, 0.6, 0, 2.8, -1.9, WHITE)
	b:box(1, 0.6, 4.4, 0, 5.2, 0, WHITE)
	b:fine()
	b:anim(b:tube(2.4, 0.5, 0, 2.9, 0, 0xFFFFFF, "soft"), "bob", 5, 0.12)
	b:emit(b:box(0.4, 2.6, 2.6, 0, 2.9, 0, 0xFFFFFF, "soft"), if out then "spark" else "orbit")
	arrow(b, if out then 1.4 else -1.3, 1.1, 0.6)
end
function make.warp_in(b)
	gate(b, false)
end
function make.warp_out(b)
	gate(b, true)
end

-- power

function make.coal_gen(b)
	base(b, 8)
	b:tube(4.2, 5.6, 0.2, 3.1, -0.6, 0xC4583A)
	b:box(6, 1.2, 4.6, 0.1, 1.5, -0.6, DARK)
	b:cyl(1.6, 3.4, -1.7, 5.6, -0.6, STEEL)
	b:fine()
	local fire = b:tube(3, 0.3, 3, 3.1, -0.6, 0xFF9A2F, "neon")
	b:light(fire, 0xFF8A2F, 12, 1.2)
	b:emit(b:cyl(2, 0.5, -1.7, 7.4, -0.6, DARK), "smoke", { Rate = 8, EmissionDirection = Enum.NormalId.Right })
	b:tube(4.5, 0.4, -1, 3.1, -0.6, 0xFFB52E)
	b:tube(4.5, 0.4, 1.6, 3.1, -0.6, 0xFFB52E)
	local wheel = b:tube(4, 0.6, 0.6, 3.1, 3, DARK, nil, 1)
	b:anim(wheel, "spin", 6, 1, X)
	for i = 0, 1 do
		b:anim(b:box(3.4, 0.5, 0.7, 0.6, 3.1, 3.05, b.mk, "neon", CFrame.Angles(0, 0, i * math.pi / 2)), "spin", 6, 1, Z)
	end
	status(b, 2.8, 1.9, -3.2)
end

function make.pylon(b)
	b:box(2.8, 0.9, 2.8, 0, 0.65, 0, DARK)
	b:box(0.8, 5.4, 0.8, 0, 3.6, 0, WHITE)
	b:name(b:ball(1.7, 0, 7, 0, 0xFFE27A, "neon"), "Orb")
	b:fine()
	b:box(3, 0.4, 0.4, 0, 5.6, 0, STEEL)
	b:box(0.4, 0.4, 3, 0, 5.6, 0, STEEL)
	b:box(3, 0.25, 3, 0, 0.5, 0, 0xFFE27A, "neon")
	b:cyl(1.3, 0.3, 0, 4.2, 0, 0xFFE27A, "neon")
	b:cyl(1.3, 0.3, 0, 3.2, 0, 0xFFE27A, "neon")
end

function make.solar(b)
	b:box(11, 0.7, 11, 0, 0.55, 0, DARK)
	b:box(11.3, 0.25, 11.3, 0, 0.4, 0, b.mk, "neon")
	b:cyl(1.6, 3, 0, 2.2, 0, STEEL)
	local tilt = CFrame.Angles(0, 0, 0.22)
	b:box(11, 0.5, 11, 0, 4.4, 0, WHITE, nil, tilt)
	b:box(10.4, 0.5, 10.4, -0.03, 4.5, 0, 0x1B4FD8, "glass", tilt)
	b:box(10.3, 0.3, 10.3, -0.02, 4.55, 0, 0x173A9E, nil, tilt)
	b:fine()
	for i = -1, 1 do
		b:box(0.18, 0.62, 10.4, i * 2.6, 4.52 + i * 2.6 * 0.22, 0, 0x7FD1FF, "neon", tilt)
		b:box(10.4, 0.62, 0.18, 0, 4.52, i * 2.6, 0x7FD1FF, "neon", tilt)
	end
	status(b, 5, 1.2, 5)
end

function make.battery(b)
	base(b, 8)
	corners(function(x, z)
		b:cyl(2.9, 4.6, x * 1.75, 3.3, z * 1.75, 0x2B3560)
	end)
	b:box(6.6, 0.8, 6.6, 0, 5.9, 0, WHITE)
	b:name(b:box(1.4, 4, 1.4, 0, 3.2, 0, 0x6BFF9E, "neon"), "Level")
	b:fine()
	corners(function(x, z)
		b:name(b:cyl(3.1, 0.5, x * 1.75, 2.4, z * 1.75, 0x6BFF9E, "neon"), "Charge")
		b:name(b:cyl(3.1, 0.5, x * 1.75, 3.5, z * 1.75, 0x6BFF9E, "neon"), "Charge")
		b:name(b:cyl(3.1, 0.5, x * 1.75, 4.6, z * 1.75, 0x6BFF9E, "neon"), "Charge")
	end)
	b:box(2.4, 0.3, 0.7, 0, 6.4, 0, 0xFFD24A, "neon")
	b:box(0.7, 0.3, 2.4, 0, 6.4, 0, 0xFFD24A, "neon")
	status(b, 2.7, 6.6, 2.7)
end

function make.magma_turbine(b)
	b:cyl(10.6, 0.5, 0, 0.5, 0, 0xFF5A1F, "neon")
	ring(b, 5.2, 8, 1.4, 1.3, 2.2, DARK)
	ring(b, 5.2, 8, 2.6, 1.6, 0.3, b.mk, "neon")
	b:cyl(2.6, 1.6, 0, 5, 0, WHITE)
	corners(function(x, z)
		b:box(0.8, 4.6, 0.8, x * 3.6, 3.6, z * 3.6, STEEL, nil, CFrame.Angles(z * -0.35, 0, x * 0.35))
	end)
	b:fine()
	local lava = b:cyl(6, 0.3, 0, 0.8, 0, 0xFFC13D, "neon")
	b:light(lava, 0xFF6A1F, 20, 2)
	b:emit(lava, "ember", { Rate = 14, EmissionDirection = Enum.NormalId.Right })
	for i = 0, 3 do
		b:anim(b:box(8.4, 0.3, 1.3, 0, 4.2, 0, GREY, "metal", CFrame.Angles(0, i * math.pi / 4, 0) * CFrame.Angles(0.35, 0, 0)), "orbit", 5)
	end
	b:cyl(1.6, 0.6, 0, 6.1, 0, 0xFF8A3D, "neon")
	status(b, 4.8, 3.1, 0)
end

function make.thorium_reactor(b)
	base(b, 16)
	for i, w in { 9.6, 8.2, 7.4, 7.8 } do
		b:cyl(w, 1.65, -2.4, 0.2 + i * 1.6, -2.4, if i % 2 == 0 then WHITE else GREY)
	end
	b:cyl(6.6, 0.3, -2.4, 7.4, -2.4, 0x7DFF9A, "neon")
	b:ball(6, 4, 2.8, 4, 0x3F5B4A)
	b:cyl(6.4, 0.5, 4, 2.8, 4, 0x7DFF9A, "neon")
	b:fine()
	local top = b:cyl(5, 0.2, -2.4, 7.5, -2.4, 0xD8FFE2, "soft")
	b:emit(top, "steam", { EmissionDirection = Enum.NormalId.Right, Size = Particles.numbers(3, 8), Rate = 7 })
	b:light(top, 0x7DFF9A, 18, 1.6)
	for i = 0, 2 do
		local rod = b:cyl(1, 3.4, 4 + (i - 1) * 2.4, 2.4, -4.8, 0x7DFF9A, "neon")
		b:anim(rod, "slide", 1.5 + i * 0.4, 1.2, Y)
		b:cyl(1.6, 1.2, 4 + (i - 1) * 2.4, 1.5, -4.8, DARK)
	end
	b:box(3, 2, 3, -5, 1.9, 5, WHITE)
	b:box(2.2, 0.3, 2.2, -5, 3, 5, 0xFFD24A, "neon")
	b:cyl(10, 0.4, -2.4, 1.2, -2.4, b.mk, "neon")
	status(b, 6.8, 1.6, -6.8)
end

function make.star_reactor(b)
	base(b, 16)
	b:cyl(11, 1.4, 0, 1.6, 0, 0x2A1450)
	b:ball(6, 0, 4.6, 0, BLACK)
	b:cyl(11.6, 0.25, 0, 4.6, 0, 0xA24BFF, "soft")
	b:cyl(8.2, 0.35, 0, 4.6, 0, 0xFF8AF2, "neon")
	corners(function(x, z)
		b:box(2.4, 5.4, 2.4, x * 5.8, 3.4, z * 5.8, 0x1B0F33)
		b:box(2.6, 0.5, 2.6, x * 5.8, 5.9, z * 5.8, b.mk, "neon")
	end)
	b:fine()
	local halo = b:ball(7.4, 0, 4.6, 0, 0xFF5CC8, "field")
	b:emit(halo, "orbit", { Rate = 40, Color = Particles.colors(rgb(0xFFC1F6), rgb(0xA24BFF)), Size = Particles.numbers(0.2, 1.2, 0) })
	b:light(halo, 0xA24BFF, 28, 3)
	ring(b, 6.6, 8, 4.6, 0.5, 0.35, 0xFFFFFF, "neon", 2.6)
	ring(b, 5.6, 7, 2.6, 0.5, 0.35, 0xFF5CC8, "neon", -2)
	status(b, 5.8, 6.8, 5.8)
end

-- fluids

function make.pipe(b)
	b:ball(2, 0, 1.6, 0, GREY)
	b:name(b:cyl(2.2, 0.4, 0, 1.6, 0, 0x5CC8FF, "neon"), "Fluid")
end

function make.tank(b)
	base(b, 8)
	b:name(b:cyl(6, 4.6, 0, 3.4, 0, 0x35A7FF, "neon"), "Fluid")
	b:cyl(6.9, 0.8, 0, 6.5, 0, WHITE)
	b:cyl(6.9, 0.6, 0, 1.2, 0, WHITE)
	b:fine()
	b:cyl(6.5, 5, 0, 3.8, 0, 0xDFF8FF, "glass")
	corners(function(x, z)
		b:box(0.5, 5.2, 0.5, x * 2.4, 3.8, z * 2.4, STEEL)
	end)
	b:cyl(2, 0.8, 0, 7.1, 0, DARK)
end

function make.pump(b)
	b:box(7.4, 0.8, 3.4, 0, 0.6, 0, DARK)
	b:box(7.6, 0.25, 3.7, 0, 0.45, 0, b.mk, "neon")
	b:box(0.8, 5.4, 0.8, -0.6, 3.2, 1, 0xFF8A3D, nil, CFrame.Angles(-0.2, 0, 0))
	b:box(0.8, 5.4, 0.8, -0.6, 3.2, -1, 0xFF8A3D, nil, CFrame.Angles(0.2, 0, 0))
	local pivot = Vector3.new(-0.6, 5.8, 0)
	b:anim(b:box(7, 0.9, 0.9, -0.4, 5.9, 0, 0xFFB52E), "rock", 3, 0.28, Z, pivot)
	b:anim(b:box(1.2, 2.2, 1.2, 3, 5.6, 0, DARK), "rock", 3, 0.28, Z, pivot)
	b:cyl(1.6, 2.4, 3, 1.6, 0, STEEL)
	b:fine()
	b:anim(b:box(1.6, 1.8, 1.6, -3.6, 5.6, 0, STEEL), "rock", 3, 0.28, Z, pivot)
	b:anim(b:box(0.3, 3, 0.3, 3, 3.4, 0, GREY), "rock", 3, 0.28, Z, pivot)
	b:name(b:cyl(1.9, 0.4, 3, 2.2, 0, 0x5CC8FF, "neon"), "Fluid")
	b:box(2.2, 2, 2.6, -2.6, 1.9, 0, WHITE)
	b:box(0.2, 0.9, 1.6, -3.75, 2.1, 0, b.mk, "neon")
	status(b, -2.6, 3.2, 0)
end

-- boost and decoration

function make.beacon(b)
	base(b, 8)
	b:box(5, 1, 5, 0, 1.4, 0, WHITE)
	b:box(3.4, 1, 3.4, 0, 2.3, 0, GREY)
	b:box(5.2, 0.3, 5.2, 0, 1.95, 0, 0xFFE27A, "neon")
	local gem = CFrame.Angles(math.rad(45), 0, math.rad(35.26))
	b:anim(b:box(2, 2, 2, 0, 5.4, 0, 0xFFF0A8, "neon", gem), "orbit", 1.6)
	b:fine()
	local shell = b:ball(3.9, 0, 5.4, 0, 0xFFE27A, "field")
	b:light(shell, 0xFFE27A, 20, 1.8)
	b:emit(shell, "spark", { Color = Particles.colors(rgb(0xFFF0A8)) })
	ring(b, 2.6, 6, 5.4, 0.3, 0.3, b.mk, "neon", -2.4)
	corners(function(x, z)
		b:box(0.6, 3.4, 0.6, x * 2.7, 2.6, z * 2.7, DARK, nil, CFrame.Angles(z * 0.2, 0, x * -0.2))
	end)
	status(b, 3, 1.5, 3)
end

function make.lamp(b)
	b:cyl(2, 0.6, 0, 0.5, 0, DARK)
	b:box(0.5, 4.4, 0.5, 0, 2.8, 0, STEEL)
	local bulb = b:ball(2, 0, 5.8, 0, b.accent, "neon")
	b:fine()
	b:light(bulb, b.accent, 22, 1.6)
	b:cyl(1.3, 0.3, 0, 4.8, 0, DARK)
	b:cyl(2.2, 0.2, 0, 0.75, 0, b.accent, "neon")
end

function make.hologlobe(b)
	b:cyl(6, 0.8, 0, 0.7, 0, DARK)
	b:cyl(6.3, 0.3, 0, 0.6, 0, b.accent, "neon")
	b:anim(b:ball(4.4, 0, 4.4, 0, b.accent, "soft"), "bob", 1.4, 0.3)
	b:fine()
	b:anim(b:ball(5, 0, 4.4, 0, 0xFFFFFF, "field"), "bob", 1.4, 0.3)
	ring(b, 3.6, 10, 4.4, 0.25, 0.2, 0xFFFFFF, "neon", 1.2)
	b:light(b:cyl(2.4, 0.3, 0, 1.2, 0, 0xFFFFFF, "neon"), b.accent, 18, 1.4)
end

function make.crystal_tree(b)
	b:cyl(2.4, 0.5, 0, 0.45, 0, DARK)
	b:box(0.7, 3.4, 0.7, 0, 2.2, 0, 0x6B4A8F)
	b:box(2.2, 2.2, 2.2, 0, 5, 0, b.accent, "neon", CFrame.Angles(0.8, 0.4, 0.6))
	b:fine()
	b:box(1.3, 1.3, 1.3, 1.1, 3.9, 0.4, 0xFF8AF2, "neon", CFrame.Angles(0.4, 0.9, 0.7))
	b:box(1.2, 1.2, 1.2, -0.9, 4.1, -0.6, 0x7FE7FF, "neon", CFrame.Angles(0.9, 0.2, 0.3))
	b:box(1, 1, 1, 0.1, 6.5, 0.2, 0xFFFFFF, "neon", CFrame.Angles(0.5, 0.5, 0.9))
	b:light(b:ball(0.5, 0, 5, 0, b.accent, "soft"), b.accent, 14, 1.2)
end

function make.fountain(b)
	b:cyl(11, 1, 0, 0.8, 0, WHITE)
	b:cyl(9.8, 0.4, 0, 1.3, 0, b.accent, "neon")
	b:cyl(4.6, 1.4, 0, 2, 0, WHITE)
	b:cyl(3.8, 0.4, 0, 2.7, 0, 0xFFFFFF, "neon")
	b:fine()
	local top = b:cyl(1.6, 2.4, 0, 3.4, 0, GREY)
	b:emit(b:cyl(1.2, 0.3, 0, 4.8, 0, 0xFFFFFF, "neon"), "fountain", { EmissionDirection = Enum.NormalId.Right })
	b:light(top, b.accent, 24, 2)
	corners(function(x, z)
		b:ball(1.1, x * 3.4, 1.9, z * 3.4, 0xFF8AF2, "neon")
	end)
end

function make.statue(b)
	b:box(6.4, 1, 6.4, 0, 0.8, 0, DARK)
	b:box(6.7, 0.3, 6.7, 0, 0.6, 0, 0xFFD24A, "neon")
	b:cyl(2.4, 3.6, 0, 4, 0, 0xFFC83D, "metal")
	b:cyl(1.7, 1, 0, 6.2, 0, 0xFFC83D, "metal")
	b:cyl(0.9, 0.8, 0, 7, 0, 0xFFE27A, "metal")
	for i = 0, 3 do
		local a = i * math.pi / 2
		b:box(1.7, 1.7, 0.4, math.cos(a) * 1.6, 2.7, math.sin(a) * 1.6, 0xFFE27A, "metal", CFrame.Angles(0, -a, 0) * CFrame.Angles(0, 0, 0.5))
	end
	b:fine()
	b:ball(1, 1.1, 4.6, 0, 0x5CE1FF, "neon")
	local glow = b:cyl(2, 0.8, 0, 1.8, 0, 0xFFF0A8, "neon")
	b:emit(glow, "spark", { Color = Particles.colors(rgb(0xFFE27A)), Rate = 9 })
	b:light(glow, 0xFFC83D, 16, 1.5)
end

-- making them -----------------------------------------------------------------------------

local Models = {}

local templates: { [string]: Template } = {}

-- The master copy of a building. accent = colour of belts and decorations.
function Models.template(t: string, mk: number, accent: number, lite: boolean): Template
	local key = `{t}/{mk}/{accent}/{lite}`
	local template = templates[key]
	if not template then
		local model = Instance.new("Model")
		model.Name = t
		local b = newBuilder(model, Buildings.mk[mk].color, accent, lite)
		make[t](b)
		template = { model = model, anims = b.anims, emitters = b.emitters, lights = b.lights, named = b.named, height = b.height }
		templates[key] = template
	end
	return template
end

export type Built = {
	model: Model,
	parts: { BasePart },
	offsets: { CFrame }, -- of every part, from the middle of the building
	anims: { Anim },
	emitters: { ParticleEmitter },
	lights: { PointLight },
	template: Template,
}

-- A copy of a building standing at cf. solid = the player cannot walk through it.
function Models.build(t: string, mk: number, accent: number, lite: boolean, cf: CFrame, solid: boolean): Built
	local template = Models.template(t, mk, accent, lite)
	local model = template.model:Clone()
	local parts = model:GetChildren() :: { any }
	local offsets = table.create(#parts) :: { CFrame }
	for i, part in parts do
		local offset = part.CFrame
		offsets[i] = offset
		part.CFrame = cf * offset
		if solid and part.Transparency < 0.3 and part.Size.X * part.Size.Y * part.Size.Z > 6 then
			part.CanCollide = true
			part.CastShadow = true
		end
	end
	local emitters = {}
	for _, i in template.emitters do
		for _, child in parts[i]:GetChildren() do
			if child:IsA("ParticleEmitter") then
				Particles.scale(child)
				table.insert(emitters, child)
			end
		end
	end
	local lights = {}
	for _, i in template.lights do
		local light = parts[i]:FindFirstChildWhichIsA("PointLight")
		if light then
			table.insert(lights, light)
		end
	end
	return { model = model, parts = parts, offsets = offsets, anims = template.anims, emitters = emitters, lights = lights, template = template }
end

-- Where an animated part is at time t.
function Models.pose(anim: Anim, offset: CFrame, t: number): CFrame
	local kind = anim.kind
	if kind == "spin" then
		local a = anim.axis * (t * anim.speed)
		return offset * CFrame.Angles(a.X, a.Y, a.Z)
	elseif kind == "orbit" then
		return CFrame.Angles(0, t * anim.speed, 0) * offset
	elseif kind == "swing" then
		return CFrame.Angles(0, math.sin(t * anim.speed) * anim.amount, 0) * offset
	elseif kind == "bob" then
		return CFrame.new(0, math.sin(t * anim.speed) * anim.amount, 0) * offset
	elseif kind == "slide" then
		return CFrame.new(anim.axis * (math.sin(t * anim.speed) * anim.amount / 2)) * offset
	elseif kind == "rock" then
		local pivot = anim.pivot
		return CFrame.new(pivot) * CFrame.Angles(0, 0, math.sin(t * anim.speed) * anim.amount) * CFrame.new(-pivot) * offset
	elseif kind == "rise" then
		return CFrame.new(0, (t * anim.speed / anim.amount + anim.phase) % 1 * anim.amount, 0) * offset
	end
	return offset
end

return Models
