--!strict
-- The five planets. Each has its own look, ores, prices and rocket.
-- price / cost multiply every sale and every purchase made on that planet.
--
-- ground[1] is the starting land: one 4x4 ore patch in each corner.
-- ground[2..6] are the land upgrades: 8 slots clockwise (two per side, starting at the
-- north-west). Outer rings are richer: rings 4, 5 and 6 dig 2x, 3x and 4x as fast.
-- "" leaves the slot empty. water, crude_oil and vent are 2x2 or 3x3 nodes, not ore.

local Grid = require("./Grid")

export type Stage = { name: string, items: { [string]: number } }
export type Patch = { ore: string, x: number, z: number, w: number, d: number, land: number, rich: number, node: boolean }
export type Planet = {
	id: string,
	index: number,
	name: string,
	tagline: string,
	price: number,
	cost: number,
	start: number,
	cores: number,
	rocket: { name: string, color: number, trim: number, flame: number, height: number, stages: { Stage } },
	ground: { { string } },
	patches: { Patch },
	look: any,
}

local list: { any } = {
	{
		id = "verdant",
		name = "Verdant",
		tagline = "Green hills, easy ore. Everyone starts here.",
		price = 1,
		cost = 1,
		start = 200,
		cores = 3,
		ground = {
			{ "iron_ore", "copper_ore", "iron_ore", "coal" },
			{ "quartz", "copper_ore", "iron_ore", "", "", "coal", "", "iron_ore" },
			{ "crude_oil", "quartz", "copper_ore", "iron_ore", "coal", "", "iron_ore", "crude_oil" },
			{ "iron_ore", "copper_ore", "quartz", "coal", "crude_oil", "iron_ore", "copper_ore", "quartz" },
			{ "iron_ore", "copper_ore", "quartz", "crude_oil", "coal", "iron_ore", "copper_ore", "quartz" },
			{ "iron_ore", "copper_ore", "iron_ore", "quartz", "crude_oil", "coal", "copper_ore", "iron_ore" },
		},
		rocket = {
			name = "Sparrow",
			color = 0xF4F7FF,
			trim = 0xFF7A3D,
			flame = 0xFF9A3D,
			height = 46,
			stages = {
				{ name = "Hull", items = { hull_panel = 30, steel_beam = 40 } },
				{ name = "Engines", items = { thruster = 10 } },
				{ name = "Guidance", items = { guidance = 6 } },
				{ name = "Fuel", items = { rocket_fuel = 1500 } },
			},
		},
		look = {
			ground = 0x57C84D, groundMaterial = "Grass", cliff = 0x8A6B52, cliffMaterial = "Slate", path = 0x3B4A63,
			accent = 0x57FFB0, accent2 = 0x39C6FF, plant = 0x2FAE5A, plant2 = 0x9BF25B, crystal = 0x7CFFD0,
			ambient = 0x7A93B5, outdoor = 0x9FB6D6, brightness = 2.6, clock = 14.2, fogColor = 0xBFE4FF, decay = 0x6FA8DC,
			density = 0.24, haze = 1.0, glare = 0.3, tint = 0xFFFDF5, contrast = 0.08, saturation = 0.18, bloom = 0.7,
			particles = "pollen", stars = 1500, orbColor = 0xFFE9A8,
		},
	},
	{
		id = "cinder",
		name = "Cinder",
		tagline = "Lava rivers and titanium. Free heat, dangerous beauty.",
		price = 8,
		cost = 7,
		start = 12000,
		cores = 8,
		ground = {
			{ "iron_ore", "copper_ore", "titanium_ore", "coal" },
			{ "sulfur", "water", "quartz", "vent", "titanium_ore", "coal", "crude_oil", "iron_ore" },
			{ "copper_ore", "quartz", "iron_ore", "crude_oil", "vent", "sulfur", "water", "titanium_ore" },
			{ "titanium_ore", "iron_ore", "copper_ore", "quartz", "coal", "vent", "iron_ore", "crude_oil" },
			{ "titanium_ore", "iron_ore", "copper_ore", "sulfur", "quartz", "coal", "vent", "titanium_ore" },
			{ "titanium_ore", "copper_ore", "iron_ore", "titanium_ore", "vent", "quartz", "coal", "iron_ore" },
		},
		rocket = {
			name = "Kestrel",
			color = 0x2C2633,
			trim = 0xFF4A2F,
			flame = 0xFF4A2F,
			height = 54,
			stages = {
				{ name = "Hull", items = { titanium_plate = 60, hull_panel = 20 } },
				{ name = "Heat Shield", items = { heat_tile = 40 } },
				{ name = "Power", items = { power_core = 10 } },
				{ name = "Engines", items = { vector_engine = 8 } },
				{ name = "Fuel", items = { rocket_fuel = 4000 } },
			},
		},
		look = {
			ground = 0x6B4C48, groundMaterial = "Basalt", cliff = 0x46302F, cliffMaterial = "Basalt", path = 0x59383A,
			accent = 0xFF6A2B, accent2 = 0xFFC13D, plant = 0x7A2E22, plant2 = 0xFF7A3D, crystal = 0xFF5A2B,
			ambient = 0x8A5A50, outdoor = 0xA8705C, brightness = 2.3, clock = 17.6, fogColor = 0xFF8A5A, decay = 0x7A2A1A,
			density = 0.36, haze = 2.2, glare = 0.6, tint = 0xFFF0E2, contrast = 0.12, saturation = 0.12, bloom = 0.95,
			particles = "ember", stars = 2500, orbColor = 0xFF8A4A,
		},
	},
	{
		id = "glacia",
		name = "Glacia",
		tagline = "An ocean of ice under a green sky. Cold enough for superconductors.",
		price = 64,
		cost = 50,
		start = 120000,
		cores = 20,
		ground = {
			{ "iron_ore", "copper_ore", "lithium_ore", "coal" },
			{ "cryonite", "water", "quartz", "sulfur", "crude_oil", "titanium_ore", "copper_ore", "iron_ore" },
			{ "lithium_ore", "cryonite", "titanium_ore", "water", "coal", "quartz", "copper_ore", "crude_oil" },
			{ "lithium_ore", "copper_ore", "iron_ore", "cryonite", "titanium_ore", "quartz", "sulfur", "water" },
			{ "lithium_ore", "copper_ore", "cryonite", "iron_ore", "titanium_ore", "coal", "quartz", "crude_oil" },
			{ "lithium_ore", "cryonite", "copper_ore", "titanium_ore", "iron_ore", "coal", "water", "quartz" },
		},
		rocket = {
			name = "Heron",
			color = 0xEAF8FF,
			trim = 0x3FC9FF,
			flame = 0x6BE3FF,
			height = 62,
			stages = {
				{ name = "Hull", items = { titanium_plate = 80, mag_coil = 20 } },
				{ name = "Avionics", items = { cryo_cpu = 24 } },
				{ name = "Engines", items = { ion_drive = 8 } },
				{ name = "Fuel", items = { hydrogen = 8000 } },
			},
		},
		look = {
			ground = 0xEAF6FF, groundMaterial = "Snow", cliff = 0x8FC4E8, cliffMaterial = "Glacier", path = 0x5C86AD,
			accent = 0x5CF0FF, accent2 = 0xA88BFF, plant = 0x8FD8F0, plant2 = 0xD8F6FF, crystal = 0x7FE7FF,
			ambient = 0x7E9CC4, outdoor = 0xA8C4E8, brightness = 2.2, clock = 8.1, fogColor = 0xCFEFFF, decay = 0x6FA0D8,
			density = 0.34, haze = 1.6, glare = 0.2, tint = 0xF2FAFF, contrast = 0.1, saturation = 0.1, bloom = 0.8,
			particles = "snow", stars = 3500, orbColor = 0xBFE8FF,
		},
	},
	{
		id = "auric",
		name = "Auric",
		tagline = "Golden dunes and glowing thorium. Fortune favours the bold.",
		price = 520,
		cost = 380,
		start = 1200000,
		cores = 50,
		ground = {
			{ "iron_ore", "copper_ore", "gold_ore", "coal" },
			{ "thorium_ore", "quartz", "water", "crude_oil", "cryonite", "titanium_ore", "copper_ore", "iron_ore" },
			{ "gold_ore", "quartz", "thorium_ore", "iron_ore", "coal", "water", "copper_ore", "cryonite" },
			{ "gold_ore", "copper_ore", "quartz", "iron_ore", "thorium_ore", "crude_oil", "titanium_ore", "coal" },
			{ "gold_ore", "copper_ore", "quartz", "thorium_ore", "iron_ore", "cryonite", "coal", "water" },
			{ "gold_ore", "thorium_ore", "copper_ore", "quartz", "iron_ore", "titanium_ore", "coal", "gold_ore" },
		},
		rocket = {
			name = "Condor",
			color = 0xFFD75E,
			trim = 0x6B3FA0,
			flame = 0xFF6BF0,
			height = 70,
			stages = {
				{ name = "Hull", items = { titanium_plate = 100, hull_panel = 80 } },
				{ name = "Avionics", items = { processor = 50 } },
				{ name = "Lasers", items = { laser_core = 20 } },
				{ name = "Engines", items = { plasma_drive = 10 } },
				{ name = "Fuel", items = { plasma = 5000 } },
			},
		},
		look = {
			ground = 0xE9B95C, groundMaterial = "Sand", cliff = 0xB06B35, cliffMaterial = "Sandstone", path = 0x7A4A2A,
			accent = 0xFFD84A, accent2 = 0xFF6BD6, plant = 0x6FAF4F, plant2 = 0xD8E05A, crystal = 0xFFE27A,
			ambient = 0x9A7A5A, outdoor = 0xC8A070, brightness = 2.8, clock = 16.4, fogColor = 0xFFD9A0, decay = 0xC86A3A,
			density = 0.32, haze = 2.0, glare = 0.9, tint = 0xFFF6E0, contrast = 0.1, saturation = 0.22, bloom = 0.85,
			particles = "sand", stars = 2000, orbColor = 0xFFD27A,
		},
	},
	{
		id = "nyx",
		name = "Nyx",
		tagline = "The edge of everything. Forge a star and go home.",
		price = 4200,
		cost = 3000,
		start = 12000000,
		cores = 120,
		ground = {
			{ "iron_ore", "copper_ore", "void_shard", "coal" },
			{ "stardust", "quartz", "water", "crude_oil", "thorium_ore", "gold_ore", "cryonite", "iron_ore" },
			{ "void_shard", "copper_ore", "stardust", "quartz", "water", "coal", "thorium_ore", "gold_ore" },
			{ "void_shard", "stardust", "iron_ore", "copper_ore", "cryonite", "quartz", "thorium_ore", "crude_oil" },
			{ "void_shard", "stardust", "gold_ore", "copper_ore", "iron_ore", "coal", "quartz", "water" },
			{ "void_shard", "stardust", "copper_ore", "iron_ore", "thorium_ore", "gold_ore", "cryonite", "void_shard" },
		},
		rocket = {
			name = "Starlifter",
			color = 0x1C1030,
			trim = 0xC46BFF,
			flame = 0xFF4FD8,
			height = 82,
			stages = {
				{ name = "Hull", items = { void_glass = 120, steel_beam = 400 } },
				{ name = "Warp Rings", items = { warp_coil = 40 } },
				{ name = "Star Mind", items = { star_mind = 14 } },
				{ name = "Engines", items = { star_engine = 10 } },
				{ name = "Fuel", items = { antimatter = 6000 } },
			},
		},
		look = {
			ground = 0x4B3585, groundMaterial = "Slate", cliff = 0x2C1C52, cliffMaterial = "Basalt", path = 0x46307E,
			accent = 0xC46BFF, accent2 = 0xFF5CC8, plant = 0x6B3FD0, plant2 = 0xFF8AF2, crystal = 0xB45CFF,
			ambient = 0x7A62B0, outdoor = 0x8A74C0, brightness = 1.9, clock = 0.4, fogColor = 0x5A3A9A, decay = 0x2A1458,
			density = 0.3, haze = 1.4, glare = 0.4, tint = 0xF6EEFF, contrast = 0.14, saturation = 0.2, bloom = 1.1,
			particles = "void", stars = 6000, orbColor = 0xD8A8FF,
		},
	},
}

local NODE_SIZE: { [string]: number } = { water = 2, crude_oil = 2, vent = 3 }

local Planets = {}
Planets.list = {} :: { Planet }
Planets.byId = {} :: { [string]: Planet }
Planets.NODES = NODE_SIZE

-- top-left corner of each slot in a land ring
local function slot(half: number, i: number): (number, number)
	local a, b = -half // 2 - 2, half // 2 - 2
	if i == 1 then
		return a, -half
	elseif i == 2 then
		return b, -half
	elseif i == 3 then
		return half - 4, a
	elseif i == 4 then
		return half - 4, b
	elseif i == 5 then
		return b, half - 4
	elseif i == 6 then
		return a, half - 4
	elseif i == 7 then
		return -half, b
	end
	return -half, a
end

for index, planet in list do
	planet.index = index
	planet.patches = {}
	-- the first two are in front of the place where players arrive
	local corners = { { -9, 4 }, { 5, 4 }, { 5, -8 }, { -9, -8 } }
	for land, slots in planet.ground do
		for i, ore in slots do
			if ore ~= "" then
				local x: number, z: number
				if land == 1 then
					x, z = corners[i][1], corners[i][2]
				else
					x, z = slot(Grid.LAND[land], i)
				end
				local size = NODE_SIZE[ore]
				if size == 2 then
					x += 1
					z += 1
				end
				table.insert(planet.patches, {
					ore = ore,
					x = x,
					z = z,
					w = size or 4,
					d = size or 4,
					land = land,
					rich = math.max(1, land - 2),
					node = size ~= nil,
				})
			end
		end
	end
	table.insert(Planets.list, planet)
	Planets.byId[planet.id] = planet
end

-- { [cell key] = patch } for the ore that is uncovered at this land level
function Planets.oreMap(index: number, land: number): { [number]: Patch }
	local map: { [number]: Patch } = {}
	for _, patch in Planets.list[index].patches do
		if patch.land <= land then
			for dz = 0, patch.d - 1 do
				for dx = 0, patch.w - 1 do
					map[Grid.key(patch.x + dx, 0, patch.z + dz)] = patch
				end
			end
		end
	end
	return map
end

return Planets
