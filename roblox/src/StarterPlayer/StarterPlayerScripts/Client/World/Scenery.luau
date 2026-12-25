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
	local h = r.next(6, 11)
	Parts.make(parent, "Block", Vector3.new(1.4, h, 1.4), cf * CFrame.new(0, h / 2, 0), rgb(0x7A5238), { solid = true, shadow = true })
	local color = rgb(look.plant):Lerp(rgb(look.plant2), r.next(0, 0.8))
	for i = 1, 3 do
		local w = r.next(5, 7.5) * (1.25 - i * 0.22)
		Parts.make(
			parent,
			"Block",
			Vector3.new(w, w * 0.62, w),
			cf * CFrame.new(r.next(-1, 1), h + i * 2.1 - 2, r.next(-1, 1)) * CFrame.Angles(0, r.next(0, 1.5), 0),
			color:Lerp(Color3.new(1, 1, 1), i * 0.06),
			{ shadow = i == 1 }
		)
	end
end

local function pine(parent: Instance, cf: CFrame, look: any, r: Rng)
	local h = r.next(9, 15)
	Parts.make(parent, "Block", Vector3.new(1.2, 3, 1.2), cf * CFrame.new(0, 1.5, 0), rgb(0x5A6B8A), { solid = true })
	for i = 0, 2 do
		local w = (6.6 - i * 1.8) * h / 12
		Parts.make(
			parent,
			"Block",
			Vector3.new(w, h * 0.27, w),
			cf * CFrame.new(0, 3 + i * h * 0.24, 0) * CFrame.Angles(0, i * 0.5, 0),
			rgb(look.plant):Lerp(rgb(look.plant2), 0.3 + i * 0.3),
			{ shadow = i == 0 }
		)
	end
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
		local folder = Instance.new("Folder")
		folder.Name = `Wild{ring}`
		local count = math.floor((outer * outer - inner * inner) / 620 * detail * (if ring == 7 then 1.3 else 1))
		for _ = 1, count do
			-- a random spot between the inner and the outer square
			local a, b = r.next(inner + 3, outer - 3), r.next(-outer + 3, outer - 3)
			local side = math.floor(r.next(0, 3.999))
			local x, z = a, b
			if side == 1 then
				x, z = -a, b
			elseif side == 2 then
				x, z = b, a
			elseif side == 3 then
				x, z = b, -a
			end
			local maker = pick()
			local turn = r.next(0, 6.28)
			-- keep the way to the bridges and the rocket free
			if math.abs(x) > 11 and not onOre(x, z) and ring > land then
				maker(folder, cf * CFrame.new(x, 0, z) * CFrame.Angles(0, turn, 0), look, r)
			end
		end
		if ring > land then
			folder.Parent = parent
			table.insert(out, { ring = ring, model = folder })
		else
			folder:Destroy()
		end
	end
	return out
end

-- Rocks floating next to the island. Returns them so they can bob up and down.
function Scenery.floaters(parent: Instance, cf: CFrame, planet: number, seed: number, count: number): { { part: BasePart, cf: CFrame, phase: number } }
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
