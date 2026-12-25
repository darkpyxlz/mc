--!strict
-- The wild parts of an island: rocky underside, trees, crystals, waterfalls and floating rocks.
-- Plants stand on land that has not been bought yet and disappear when the factory grows.

local Grid = require("@game/ReplicatedStorage/Shared/Grid")
local Places = require("@game/ReplicatedStorage/Shared/Places")
local Planets = require("@game/ReplicatedStorage/Shared/Planets")
local Particles = require("./Particles")
local Parts = require("./Parts")

local Scenery = {}

local rgb = Parts.rgb
local HALF = Places.ISLAND_HALF

type Rng = { next: (number, number) -> number }
local function rng(seed: number): Rng
	local s = seed * 7919 % 2147483647 + 11
	return {
		next = function(a: number, b: number): number
			s = s * 48271 % 2147483647
			return a + (b - a) * s / 2147483647
		end,
	}
end

-- The cone of rock under the island, and pieces floating around it.
function Scenery.underside(parent: Instance, cf: CFrame, planet: number, seed: number, detail: number)
	local look = Planets.list[planet].look
	local r = rng(seed)
	local cliff = Parts.material(look.cliffMaterial)
	local y = -8
	local width = HALF * 2
	local layers = 5
	for i = 1, layers do
		local tall = 12 + i * 7
		width *= ({ 0.94, 0.8, 0.72, 0.62, 0.5 })[i]
		for turn = 0, 1 do
			local size = Vector3.new(width * (if turn == 0 then 1 else 0.86), tall, width * (if turn == 0 then 0.9 else 1))
			local rock = Parts.make(
				parent,
				"Block",
				size,
				cf * CFrame.new(r.next(-6, 6), y - tall / 2, r.next(-6, 6)) * CFrame.Angles(0, turn * 0.7 + i * 0.35, r.next(-0.04, 0.04)),
				rgb(look.cliff):Lerp(rgb(0x05060C), i * 0.09 + turn * 0.05)
			)
			rock.Material = cliff
		end
		y -= tall * 0.82
	end
	-- glowing veins
	for i = 1, 6 * detail do
		local a = i / (6 * detail) * math.pi * 2 + r.next(0, 0.5)
		local far = HALF * r.next(0.62, 0.8)
		Parts.make(
			parent,
			"Block",
			Vector3.new(r.next(3, 7), r.next(14, 34), r.next(3, 7)),
			cf * CFrame.new(math.cos(a) * far, r.next(-46, -22), math.sin(a) * far) * CFrame.Angles(r.next(-0.5, 0.5), a, r.next(-0.5, 0.5)),
			rgb(look.crystal),
			{ material = "Neon", transparency = 0.15 }
		)
	end
	-- the rim
	local rim = rgb(look.accent)
	for side = 0, 3 do
		Parts.make(
			parent,
			"Block",
			Vector3.new(HALF * 2 + 1.6, 1, 1),
			cf * CFrame.Angles(0, side * math.pi / 2, 0) * CFrame.new(0, -0.4, HALF + 0.3),
			rim,
			{ material = "Neon" }
		)
	end
end

-- Water, lava, ice or light falling off the edge of the island.
function Scenery.falls(parent: Instance, cf: CFrame, planet: number, seed: number)
	local r = rng(seed + 5)
	local tint = ({ 0x5CC8FF, 0xFF5A1F, 0xBFF4FF, 0xFFD27A, 0xC46BFF })[planet]
	for i, side in { 1, 3 } do
		local along = r.next(-70, 70)
		local spot = cf * CFrame.Angles(0, side * math.pi / 2, 0) * CFrame.new(along, 0, 0)
		local width = r.next(12, 18)
		-- the river on top
		local river = Parts.make(parent, "Block", Vector3.new(width, 0.3, 11), spot * CFrame.new(0, 0.1, HALF - 5), rgb(tint), {
			material = "Neon", transparency = 0.15,
		})
		local top = Parts.attachment(river, Vector3.new(0, 0, 5.6))
		local bottom = Parts.attachment(river, Vector3.new(0, -120, 12))
		for layer = 1, 2 do
			local beam = Instance.new("Beam")
			beam.Attachment0 = top
			beam.Attachment1 = bottom
			beam.Width0 = width * (if layer == 1 then 1 else 0.8)
			beam.Width1 = width * 1.5
			beam.Segments = 12
			beam.CurveSize0 = 8
			beam.CurveSize1 = 40
			beam.LightEmission = 0.7
			beam.LightInfluence = 0
			beam.Color = Particles.colors(rgb(tint):Lerp(Color3.new(1, 1, 1), if layer == 1 then 0.2 else 0.7), rgb(tint))
			beam.Transparency = Particles.numbers(0.15, 0.4, 1)
			beam.Texture = if layer == 1 then "" else Particles.SMOKE
			beam.TextureLength = 26
			beam.TextureSpeed = 1.6
			beam.Parent = river
		end
		Particles.emitter(river, "steam", {
			EmissionDirection = Enum.NormalId.Back, Color = Particles.colors(rgb(tint):Lerp(Color3.new(1, 1, 1), 0.6)),
			Rate = 10, Acceleration = Vector3.new(0, -16, 0), Size = Particles.numbers(3, 9), Name = if i == 1 then "Mist" else "Mist2",
		})
	end
end

-- Plants and rocks -----------------------------------------------------------------------

type Maker = (Instance, CFrame, any, Rng) -> ()

local function leafTree(parent: Instance, cf: CFrame, look: any, r: Rng)
	local h = r.next(5, 9)
	local big = r.next(5.5, 8)
	Parts.disc(parent, 1.5, h, cf * CFrame.new(0, h / 2, 0), rgb(0x7A5238), { solid = true, shadow = true })
	local color = rgb(look.plant):Lerp(rgb(look.plant2), r.next(0, 0.7))
	Parts.make(parent, "Ball", Vector3.one * big, cf * CFrame.new(0, h + big * 0.28, 0), color, { shadow = true })
	for i = 1, 3 do
		local w = big * r.next(0.5, 0.75)
		local a = i * 2.1 + r.next(-0.4, 0.4)
		Parts.make(
			parent, "Ball", Vector3.one * w,
			cf * CFrame.new(math.cos(a) * big * 0.42, h + big * r.next(0.05, 0.62), math.sin(a) * big * 0.42),
			color:Lerp(rgb(look.plant2), 0.15 + i * 0.12)
		)
	end
	-- glowing fruit
	if r.next(0, 1) < 0.4 then
		for i = 1, 3 do
			local a = i * 2.1
			Parts.make(parent, "Ball", Vector3.one * 0.8, cf * CFrame.new(math.cos(a) * big * 0.56, h + big * 0.1, math.sin(a) * big * 0.56), rgb(0xFFD24A), { material = "Neon" })
		end
	end
end

local function pine(parent: Instance, cf: CFrame, look: any, r: Rng)
	local h = r.next(10, 17)
	Parts.disc(parent, 1.4, 3, cf * CFrame.new(0, 1.5, 0), rgb(0x5A6B8A), { solid = true })
	for i = 0, 4 do
		local w = (7.6 - i * 1.6) * h / 13
		Parts.disc(
			parent, math.max(0.8, w), h * 0.17, cf * CFrame.new(0, 3 + (i + 0.5) * h * 0.17, 0),
			rgb(look.plant):Lerp(rgb(look.plant2), i % 2 * 0.75 + 0.1), { shadow = i == 0 }
		)
	end
	Parts.make(parent, "Ball", Vector3.one * 0.9, cf * CFrame.new(0, 3.4 + h * 0.85, 0), rgb(look.accent2), { material = "Neon" })
end

local function cactus(parent: Instance, cf: CFrame, look: any, r: Rng)
	local h = r.next(6, 10)
	local color = rgb(look.plant):Lerp(rgb(look.plant2), r.next(0, 0.3))
	Parts.disc(parent, 2, h, cf * CFrame.new(0, h / 2, 0), color, { solid = true, shadow = true })
	for side = -1, 1, 2 do
		local y = r.next(0.35, 0.65) * h
		Parts.make(parent, "Block", Vector3.new(2, 1.1, 1.1), cf * CFrame.new(side * 1.7, y, 0), color)
		Parts.disc(parent, 1.2, 2.6, cf * CFrame.new(side * 2.5, y + 1.2, 0), color)
	end
	Parts.make(parent, "Ball", Vector3.one * 1.1, cf * CFrame.new(0, h + 0.3, 0), rgb(0xFF6BD6), { material = "Neon" })
end

local function crystals(parent: Instance, cf: CFrame, look: any, r: Rng)
	for i = 1, 4 do
		local h = r.next(4, 12) / math.sqrt(i)
		Parts.make(
			parent,
			"Block",
			Vector3.new(h * 0.24, h, h * 0.24),
			cf * CFrame.new(r.next(-2, 2), h * 0.4, r.next(-2, 2)) * CFrame.Angles(r.next(-0.4, 0.4), r.next(0, 3), r.next(-0.4, 0.4)),
			rgb(look.crystal):Lerp(rgb(look.accent2), r.next(0, 0.6)),
			{ material = "Neon", transparency = 0.1, solid = i == 1 }
		)
	end
end

local function rocks(parent: Instance, cf: CFrame, look: any, r: Rng)
	for i = 1, 3 do
		local w = r.next(2, 6) / i ^ 0.6
		local rock = Parts.make(
			parent,
			"Block",
			Vector3.new(w, w * r.next(0.6, 1.1), w * r.next(0.7, 1.2)),
			cf * CFrame.new(r.next(-3, 3), w * 0.25, r.next(-3, 3)) * CFrame.Angles(r.next(-0.5, 0.5), r.next(0, 3), r.next(-0.5, 0.5)),
			rgb(look.cliff):Lerp(Color3.new(1, 1, 1), r.next(0, 0.2)),
			{ solid = i == 1, shadow = i == 1 }
		)
		rock.Material = Parts.material(look.cliffMaterial)
	end
end

local function deadTree(parent: Instance, cf: CFrame, look: any, r: Rng)
	local h = r.next(7, 12)
	Parts.make(parent, "Block", Vector3.new(1.3, h, 1.3), cf * CFrame.new(0, h / 2, 0) * CFrame.Angles(0, 0, r.next(-0.12, 0.12)), rgb(0x2A1B1E), { solid = true, shadow = true })
	for i = 1, 3 do
		local a = r.next(0, 6.28)
		Parts.make(
			parent,
			"Block",
			Vector3.new(0.6, h * 0.4, 0.6),
			cf * CFrame.new(0, h * (0.55 + i * 0.13), 0) * CFrame.Angles(0, a, 0) * CFrame.Angles(0, 0, 0.9) * CFrame.new(0, h * 0.18, 0),
			rgb(0x2A1B1E)
		)
	end
	Parts.make(parent, "Ball", Vector3.one * 1.6, cf * CFrame.new(0, h + 0.4, 0), rgb(look.accent), { material = "Neon" })
end

local function mushroom(parent: Instance, cf: CFrame, look: any, r: Rng)
	local h = r.next(5, 11)
	Parts.disc(parent, 1.3, h, cf * CFrame.new(0, h / 2, 0), rgb(0xD8C8FF), { solid = true })
	local w = r.next(5, 9)
	Parts.disc(parent, w, 1.3, cf * CFrame.new(0, h, 0), rgb(look.plant):Lerp(rgb(look.plant2), r.next(0, 1)), { material = "Neon", transparency = 0.1 })
	Parts.disc(parent, w * 0.66, 1.1, cf * CFrame.new(0, h + 1.1, 0), rgb(look.plant2), { material = "Neon", transparency = 0.1 })
end

local function lavaPool(parent: Instance, cf: CFrame, look: any, r: Rng)
	local w = r.next(9, 17)
	Parts.disc(parent, w + 2.4, 0.5, cf * CFrame.new(0, 0.05, 0), rgb(0x1A1216))
	local pool = Parts.disc(parent, w, 0.6, cf * CFrame.new(0, 0.1, 0), rgb(look.accent), { material = "Neon" })
	Particles.emitter(pool, "ember", { EmissionDirection = Enum.NormalId.Right, Rate = 5 })
end

-- Small things on the ground, one to three parts each
local FLOWERS = { 0xFF6BD6, 0xFFD84A, 0xFFFFFF, 0xFF7A5C, 0x9BD8FF }
local function tuft(parent: Instance, cf: CFrame, planet: number, look: any, r: Rng)
	local kind = r.next(0, 1)
	if planet == 1 then
		if kind < 0.55 then
			for i = -1, 1 do
				Parts.make(
					parent, "Block", Vector3.new(0.3, r.next(1.2, 2.3), 0.5),
					cf * CFrame.new(i * 0.5, 0.7, r.next(-0.3, 0.3)) * CFrame.Angles(0, r.next(0, 3), i * -0.35), rgb(look.plant):Lerp(rgb(look.plant2), r.next(0.1, 0.8))
				)
			end
		else
			local h = r.next(1.2, 2.2)
			Parts.make(parent, "Block", Vector3.new(0.2, h, 0.2), cf * CFrame.new(0, h / 2, 0), rgb(look.plant))
			Parts.make(parent, "Ball", Vector3.one * r.next(0.8, 1.3), cf * CFrame.new(0, h, 0), rgb(FLOWERS[math.floor(r.next(1, 5.999))]), { material = "Neon" })
		end
	elseif planet == 2 then
		local w = r.next(0.9, 2.2)
		Parts.make(parent, "Block", Vector3.new(w, w * 0.7, w), cf * CFrame.new(0, w * 0.2, 0) * CFrame.Angles(0.3, 0, 0.2), rgb(look.cliff):Lerp(rgb(0x140C10), 0.4))
		if kind < 0.6 then
			Parts.make(parent, "Block", Vector3.new(w * 0.5, w * 0.8, w * 0.5), cf * CFrame.new(0, w * 0.3, 0) * CFrame.Angles(0.3, 0.7, 0.2), rgb(look.accent), { material = "Neon" })
		end
	elseif planet == 3 then
		if kind < 0.5 then
			Parts.disc(parent, r.next(2.5, 6), 0.6, cf * CFrame.new(0, 0.1, 0), rgb(0xFFFFFF))
		else
			for i = 1, 2 do
				local h = r.next(1.2, 3)
				Parts.make(parent, "Block", Vector3.new(0.5, h, 0.5), cf * CFrame.new(i * 0.7, h * 0.35, 0) * CFrame.Angles(0.2, i, i * 0.5 - 0.7), rgb(look.crystal), { material = "Neon", transparency = 0.2 })
			end
		end
	elseif planet == 4 then
		if kind < 0.6 then
			for i = -1, 1 do
				Parts.make(parent, "Block", Vector3.new(0.25, r.next(1.4, 2.6), 0.25), cf * CFrame.new(i * 0.4, 0.8, 0) * CFrame.Angles(0, i, i * -0.4), rgb(0xE8C46A):Lerp(rgb(look.plant), r.next(0, 0.6)))
			end
		else
			local w = r.next(0.6, 1.3)
			Parts.make(parent, "Block", Vector3.one * w, cf * CFrame.new(0, w * 0.3, 0) * CFrame.Angles(0.5, 0.3, 0.6), rgb(look.accent), { material = "Neon" })
		end
	else
		local h = r.next(0.8, 2.4)
		Parts.disc(parent, 0.35, h, cf * CFrame.new(0, h / 2, 0), rgb(0xD8C8FF))
		Parts.disc(parent, h * 0.9, 0.4, cf * CFrame.new(0, h, 0), rgb(if kind < 0.5 then look.accent2 else look.crystal), { material = "Neon" })
	end
end

local MAKERS: { { { any } } } = {
	{ { leafTree, 7 }, { rocks, 2 }, { crystals, 1 } },
	{ { deadTree, 3 }, { rocks, 3 }, { lavaPool, 3 }, { crystals, 2 } },
	{ { pine, 6 }, { crystals, 3 }, { rocks, 2 } },
	{ { cactus, 5 }, { rocks, 4 }, { crystals, 1 } },
	{ { mushroom, 5 }, { crystals, 4 }, { rocks, 2 } },
}

export type Wild = { ring: number, model: Folder }

-- Fills the land outside the factory. Returns one folder per land level: folder n is in the
-- way of land level n and has to go when that level is bought.
function Scenery.wild(parent: Instance, cf: CFrame, planet: number, land: number, seed: number, detail: number): { Wild }
	local look = Planets.list[planet].look
	local out: { Wild } = {}
	local r = rng(seed + planet * 31)
	local makers = MAKERS[planet]
	local total = 0
	for _, row in makers do
		total += row[2]
	end
	local function pick(): Maker
		local n = r.next(0, total)
		for _, row in makers do
			n -= row[2]
			if n <= 0 then
				return row[1]
			end
		end
		return makers[1][1]
	end
	-- ore that waits under the wild land must stay visible
	local function onOre(x: number, z: number): boolean
		for _, patch in Planets.list[planet].patches do
			local px, pz = patch.x * Grid.CELL, patch.z * Grid.CELL
			local w, d = patch.w * Grid.CELL, patch.d * Grid.CELL
			if x > px - 4 and x < px + w + 4 and z > pz - 4 and z < pz + d + 4 then
				return true
			end
		end
		return false
	end
	for ring = 2, 7 do
		local inner = Grid.LAND[ring - 1] * Grid.CELL
		local outer = if ring == 7 then HALF else Grid.LAND[ring] * Grid.CELL
		if ring <= land then
			continue
		end
		local folder = Instance.new("Folder")
		folder.Name = `Wild{ring}`
		-- a random spot between the inner and the outer square
		local function spot(margin: number): (number, number)
			local a, b = r.next(inner + margin, outer - margin), r.next(-outer + margin, outer - margin)
			local side = math.floor(r.next(0, 3.999))
			if side == 0 then
				return a, b
			elseif side == 1 then
				return -a, b
			elseif side == 2 then
				return b, a
			end
			return b, -a
		end
		-- keep the way to the bridges and the rocket free
		local function free(x: number, z: number): boolean
			return math.abs(x) > 11 and not onOre(x, z)
		end
		local area = outer * outer - inner * inner
		for _ = 1, math.floor(area / 360 * detail) do
			local x, z = spot(3)
			local maker, turn = pick(), r.next(0, 6.28)
			if free(x, z) then
				maker(folder, cf * CFrame.new(x, 0, z) * CFrame.Angles(0, turn, 0), look, r)
			end
		end
		if detail >= 1 then
			for i = 1, math.floor(area / 1100) do
				-- patches of another shade
				local x, z = spot(6)
				local w = r.next(7, 15)
				if math.abs(x) + w / 2 < outer and math.abs(z) + w / 2 < outer and math.max(math.abs(x), math.abs(z)) - w / 2 > inner and free(x, z) then
					Parts.disc(folder, w, 0.1, cf * CFrame.new(x, 0.02 + i * 0.004, z), rgb(look.ground):Lerp(rgb(if i % 2 == 0 then look.plant else look.plant2), 0.22))
				end
			end
			for _ = 1, math.floor(area / 170) do
				local x, z = spot(1)
				if free(x, z) then
					tuft(folder, cf * CFrame.new(x, 0, z) * CFrame.Angles(0, r.next(0, 6.28), 0), planet, look, r)
				end
			end
		end
		folder.Parent = parent
		table.insert(out, { ring = ring, model = folder })
	end
	return out
end

export type Floater = { part: BasePart, cf: CFrame, phase: number }

-- Two small islands behind the big one, left and right of the rocket, each with something to look at.
function Scenery.landmarks(parent: Instance, cf: CFrame, planet: number, seed: number, mine: boolean): { Floater }
	local look = Planets.list[planet].look
	local r = rng(seed + 404)
	local out: { Floater } = {}
	local white = Color3.new(1, 1, 1)
	for side = -1, if mine then 1 else -1, 2 do
		local folder = Instance.new("Folder")
		folder.Name = "Landmark"
		local top = cf * CFrame.new(side * 96, 8 + (side + 1) * 4, -186)
		local function box(w: number, h: number, d: number, x: number, y: number, z: number, color: Color3, options: Parts.Options?, turn: CFrame?): Part
			return Parts.make(folder, "Block", Vector3.new(w, h, d), top * CFrame.new(x, y, z) * (turn or CFrame.identity), color, options)
		end
		local function disc(w: number, h: number, x: number, y: number, z: number, color: Color3, options: Parts.Options?): Part
			return Parts.disc(folder, w, h, top * CFrame.new(x, y, z), color, options)
		end
		local function ball(w: number, x: number, y: number, z: number, color: Color3, options: Parts.Options?): Part
			return Parts.make(folder, "Ball", Vector3.one * w, top * CFrame.new(x, y, z), color, options)
		end
		local function float(part: BasePart)
			table.insert(out, { part = part, cf = part.CFrame, phase = r.next(0, 6) })
		end
		-- the rock it stands on
		disc(46, 3, 0, -1.5, 0, rgb(look.ground))
		disc(47, 0.8, 0, -2, 0, rgb(look.accent), { material = "Neon" })
		for i = 1, 4 do
			local w = ({ 40, 31, 21, 10 })[i]
			local rock = box(w, 11, w * 0.9, 0, 1 - i * 8, 0, rgb(look.cliff):Lerp(rgb(0x05060C), i * 0.08), nil, CFrame.Angles(0, i * 0.7, 0))
			rock.Material = Parts.material(look.cliffMaterial)
		end

		if planet == 1 then
			if side < 0 then
				-- the great tree
				disc(6, 26, 0, 13, 0, rgb(0x7A5238))
				for i = 0, 4 do
					box(8, 3, 2, 0, 1.2, 0, rgb(0x6A4630), nil, CFrame.Angles(0, i * 1.26, 0) * CFrame.new(3.6, 0, 0) * CFrame.Angles(0, 0, -0.35))
				end
				ball(22, 0, 34, 0, rgb(look.plant))
				for i = 0, 5 do
					local a = i * 1.05
					ball(14 + i % 2 * 3, math.cos(a) * 11, 28 + i % 3 * 4, math.sin(a) * 11, rgb(look.plant):Lerp(rgb(look.plant2), 0.25 + i % 3 * 0.25))
				end
				for i = 0, 8 do
					local a = i * 0.7
					ball(1.8, math.cos(a) * 16.5, 21 + i % 3 * 5, math.sin(a) * 16.5, rgb(if i % 2 == 0 then 0xFFD84A else 0xFF8AE0), { material = "Neon" })
				end
			else
				-- giant flowers
				for i = 0, 2 do
					local a = i * 2.1 + 0.4
					local x, z, h = math.cos(a) * 10, math.sin(a) * 10, 16 + i * 7
					disc(1.6, h, x, h / 2, z, rgb(look.plant))
					local color = rgb(({ 0xFF6BD6, 0xFFB52E, 0x7FD1FF })[i + 1])
					for petal = 0, 5 do
						box(6.4, 0.7, 3.4, x, h, z, color, { material = "Neon", transparency = 0.1 }, CFrame.Angles(0, petal * math.pi / 3, 0) * CFrame.new(4.2, 0.6, 0) * CFrame.Angles(0, 0, 0.35))
					end
					ball(4.4, x, h + 0.6, z, rgb(0xFFF0A8), { material = "Neon" })
				end
			end
		elseif planet == 2 then
			-- a volcano, and a smaller one
			local size = if side < 0 then 1 else 0.7
			for i = 0, 6 do
				disc((40 - i * 4.6) * size, 5 * size, 0, (i * 4.6 + 2) * size, 0, rgb(look.cliff):Lerp(rgb(0x140C10), 0.25 + i % 2 * 0.2)).Material = Parts.material(look.cliffMaterial)
			end
			local lava = disc(10.5 * size, 0.8, 0, 34.8 * size, 0, rgb(0xFFB52E), { material = "Neon" })
			for i = 0, 3 do
				local a = i * 1.57 + 0.5
				box(26 * size, 1.4, 2.6 * size, 0, 0, 0, rgb(look.accent), { material = "Neon" }, CFrame.Angles(0, a, 0) * CFrame.new(13.4 * size, 18.4 * size, 0) * CFrame.Angles(0, 0, -1.02))
			end
			local up = Enum.NormalId.Right
			Particles.emitter(lava, "smoke", { EmissionDirection = up, Rate = 7, Speed = NumberRange.new(9, 14), Lifetime = NumberRange.new(4, 6), Size = Particles.numbers(6, 22), Color = Particles.colors(rgb(0x5A3A38), rgb(0x2A1A1E)) })
			Particles.emitter(lava, "ember", { EmissionDirection = up, Rate = 24, Speed = NumberRange.new(16, 30), Lifetime = NumberRange.new(1.5, 2.6), Size = Particles.numbers(1.5, 0.3), Acceleration = Vector3.new(0, -14, 0) })
		elseif planet == 3 then
			-- a palace of ice
			for i = 0, 7 do
				local a = i * 0.785
				local far = if i % 2 == 0 then 9 else 14
				local h = if i % 2 == 0 then r.next(26, 40) else r.next(12, 20)
				box(5, h, 5, 0, 0, 0, rgb(look.crystal):Lerp(white, i % 3 * 0.3), { material = if i % 2 == 0 then "Glass" else "Neon", transparency = 0.25 },
					CFrame.Angles(0, a, 0) * CFrame.new(far, h * 0.42, 0) * CFrame.Angles(0, 0.6, -0.16))
			end
			box(7, 52, 7, 0, 25, 0, rgb(look.accent2):Lerp(white, 0.35), { material = "Neon", transparency = 0.1 }, CFrame.Angles(0, 0.78, 0))
			local star = ball(6, 0, 57, 0, white, { material = "Neon" })
			float(star)
			Particles.emitter(star, "frost", { Rate = 8, Size = Particles.numbers(4, 14), Lifetime = NumberRange.new(3, 5) })
		elseif planet == 4 then
			if side < 0 then
				-- the golden pyramid with its floating tip
				for i = 0, 5 do
					box(36 - i * 5.4, 4.4, 36 - i * 5.4, 0, 2.2 + i * 4.4, 0, rgb(look.ground):Lerp(rgb(0xFFF0C0), i % 2 * 0.25)).Material = Enum.Material.Sandstone
					box(36.2 - i * 5.4, 0.5, 36.2 - i * 5.4, 0, 4.2 + i * 4.4, 0, rgb(look.accent), { material = "Neon" })
				end
				float(box(7, 7, 7, 0, 36, 0, rgb(0xFFE27A), { material = "Neon" }, CFrame.Angles(0.615, 0, 0.785)))
				disc(1.4, 200, 0, 140, 0, rgb(0xFFE27A), { material = "Neon", transparency = 0.55 })
			else
				-- the sun gate
				for x = -1, 1, 2 do
					box(6, 34, 6, x * 14, 17, 0, rgb(look.cliff)).Material = Enum.Material.Sandstone
					box(6.4, 1, 6.4, x * 14, 30, 0, rgb(look.accent), { material = "Neon" })
					box(4, 6, 4, x * 14, 37, 0, rgb(0xFFE27A), { material = "Neon" }, CFrame.Angles(0, 0.78, 0))
				end
				float(ball(15, 0, 24, 0, rgb(0xFFB52E), { material = "Neon" }))
				for i = 0, 11 do
					box(1.2, 5, 1.2, 0, 24, 0, rgb(0xFFE27A), { material = "Neon" }, CFrame.Angles(0, 0, i * math.pi / 6) * CFrame.new(0, 12, 0))
				end
			end
		else
			if side < 0 then
				-- a broken gate to somewhere else
				for i = 0, 15 do
					if i ~= 4 and i ~= 5 then
						box(5, 7, 5, 0, 24, 0, rgb(look.cliff):Lerp(white, 0.12), nil, CFrame.Angles(0, 0, i * math.pi / 8) * CFrame.new(0, 20, 0) * CFrame.Angles(0, i, 0))
						box(1.4, 7.4, 5.6, 0, 24, 0, rgb(look.accent), { material = "Neon" }, CFrame.Angles(0, 0, i * math.pi / 8 + 0.19) * CFrame.new(0, 19, 0) * CFrame.Angles(0, 0, 1.57))
					end
				end
				local portal = Parts.make(folder, "Cylinder", Vector3.new(0.6, 33, 33), top * CFrame.new(0, 24, 0) * CFrame.Angles(0, math.pi / 2, 0), rgb(look.accent2), { material = "Neon", transparency = 0.45 })
				Particles.emitter(portal, "orbit", { Rate = 30, Size = Particles.numbers(0.4, 3, 0), Speed = NumberRange.new(-14, -7), Lifetime = NumberRange.new(1, 2), Color = Particles.colors(white, rgb(look.accent2)) })
			else
				-- a small black hole
				ball(15, 0, 26, 0, rgb(0x05030C))
				for i = 0, 19 do
					local a = i * math.pi / 10
					box(1.2, 0.7, 5.6, 0, 26, 0, rgb(if i % 2 == 0 then 0xFFB54A else look.accent2), { material = "Neon" }, CFrame.Angles(0.35, a, 0.2) * CFrame.new(16, 0, 0))
				end
				for i = 0, 5 do
					float(box(3 + i % 3, 5, 3, 0, 26, 0, rgb(look.crystal), { material = "Neon", transparency = 0.1 }, CFrame.Angles(0.35, i * 1.05, 0.2) * CFrame.new(23, i % 3 * 3 - 3, 0) * CFrame.Angles(i, i, 0)))
				end
			end
		end
		folder.Parent = parent
	end
	return out
end

-- Rocks floating next to the island. Returns them so they can bob up and down.
function Scenery.floaters(parent: Instance, cf: CFrame, planet: number, seed: number, count: number): { Floater }
	local look = Planets.list[planet].look
	local r = rng(seed + 99)
	local out = {}
	for i = 1, count do
		local a = r.next(0, 6.28)
		local far = r.next(HALF * 1.45, HALF * 1.8)
		local w = r.next(5, 15)
		local spot = cf * CFrame.new(math.cos(a) * far, r.next(-40, 45), math.sin(a) * far) * CFrame.Angles(r.next(-0.4, 0.4), r.next(0, 6), r.next(-0.4, 0.4))
		local glow = i % 3 == 0
		local rock = Parts.make(parent, "Block", Vector3.new(w, w * 0.7, w * 0.9), spot, if glow then rgb(look.crystal) else rgb(look.cliff), {
			material = if glow then "Neon" else look.cliffMaterial,
		})
		table.insert(out, { part = rock, cf = spot, phase = r.next(0, 6.28) })
	end
	return out
end

return Scenery
