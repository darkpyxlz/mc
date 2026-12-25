--!strict
-- Everything you can place on an island.
--
-- kind decides how it behaves in Factory.luau:
--   belt, splitter, sorter, crossing, lift, warp_in, warp_out, unloader : move items
--   drill, pump     : dig up raw materials
--   machine         : runs recipes from Recipes.luau
--   generator, solar, battery, pylon : electricity
--   pipe, tank      : fluids
--   beacon          : speeds up machines around it
--   decor           : looks good
--
-- size = { width, depth } in cells, before rotation. Machines push items out of their front.
-- power = kW used at Mk1. cost = credits on the first planet (other planets multiply it).
-- unlock = research id from Research.luau, nil means available from the start.

export type Building = {
	id: string,
	name: string,
	kind: string,
	category: string,
	size: { number },
	cost: number,
	desc: string,
	icon: string,
	unlock: string?,
	power: number?,
	supply: number?,
	storage: number?,
	range: number?,
	reach: number?,
	rate: number?,
	fuel: { [string]: number }?,
	node: string?,
	maxMk: number?,
	layers: number?,
	free: boolean?,
	boost: number?,
	flux: number?,
	groundOnly: boolean?,
	order: number,
}

local list: { any } = {
	-- Mining -------------------------------------------------------------------
	{
		id = "drill", name = "Drill", kind = "drill", category = "Mining", size = { 2, 2 }, cost = 60,
		rate = 1, power = 0, maxMk = 5, groundOnly = true, icon = "⛏️",
		desc = "Digs up ore forever. Cover all 4 ore tiles for full speed.",
	},
	{
		id = "pump", name = "Pump", kind = "pump", category = "Mining", size = { 2, 2 }, cost = 5000,
		rate = 20, power = 10, maxMk = 5, groundOnly = true, unlock = "fluids", icon = "🛢️",
		desc = "Sits on a geyser and pumps water or oil into pipes.",
	},

	-- Machines -----------------------------------------------------------------
	{
		id = "smelter", name = "Smelter", kind = "machine", category = "Machines", size = { 2, 2 }, cost = 90,
		power = 0, maxMk = 5, icon = "🔥",
		desc = "Melts ore into ingots and quartz into glass.",
	},
	{
		id = "press", name = "Press", kind = "machine", category = "Machines", size = { 2, 2 }, cost = 350,
		power = 0, maxMk = 5, unlock = "pressing", icon = "🔨",
		desc = "Stamps ingots into plates, gears, wire and beams.",
	},
	{
		id = "assembler", name = "Assembler", kind = "machine", category = "Machines", size = { 3, 3 }, cost = 1800,
		power = 10, maxMk = 5, unlock = "assembly", icon = "🦾",
		desc = "Robot arms put parts together. Makes the most valuable goods.",
	},
	{
		id = "foundry", name = "Foundry", kind = "machine", category = "Machines", size = { 3, 3 }, cost = 3000,
		power = 15, maxMk = 5, unlock = "steelworks", icon = "🌋",
		desc = "Mixes metals at high heat. Makes steel, silicon and alloys.",
	},
	{
		id = "refinery", name = "Refinery", kind = "machine", category = "Machines", size = { 3, 3 }, cost = 12000,
		power = 20, maxMk = 5, unlock = "refining", icon = "⚗️",
		desc = "Splits fluids into plastic, rocket fuel and hydrogen.",
	},
	{
		id = "chem_plant", name = "Chem Plant", kind = "machine", category = "Machines", size = { 3, 3 }, cost = 25000,
		power = 25, maxMk = 5, unlock = "chemistry", icon = "🧪",
		desc = "Mixes fluids and solids. Makes acid, batteries and coolant.",
	},
	{
		id = "cryo_lab", name = "Cryo Lab", kind = "machine", category = "Machines", size = { 3, 3 }, cost = 60000,
		power = 40, maxMk = 5, unlock = "cryogenics", icon = "❄️",
		desc = "Freezes parts to near absolute zero.",
	},
	{
		id = "particle_forge", name = "Particle Forge", kind = "machine", category = "Machines", size = { 4, 4 }, cost = 150000,
		power = 80, maxMk = 5, unlock = "plasma_physics", icon = "⚛️",
		desc = "Smashes matter into plasma and builds with it.",
	},
	{
		id = "star_forge", name = "Star Forge", kind = "machine", category = "Machines", size = { 4, 4 }, cost = 400000,
		power = 150, maxMk = 5, unlock = "void_science", icon = "🌟",
		desc = "Bends space to forge parts that should not exist.",
	},

	-- Logistics ----------------------------------------------------------------
	{
		id = "belt", name = "Belt", kind = "belt", category = "Belts", size = { 1, 1 }, cost = 1, icon = "➡️",
		desc = "Carries any amount instantly. Drag to draw a line.",
	},
	{
		id = "splitter", name = "Splitter", kind = "splitter", category = "Belts", size = { 1, 1 }, cost = 10,
		unlock = "logistics", icon = "🔀",
		desc = "Shares items between every belt and machine it touches. Hungry machines are served first.",
	},
	{
		id = "sorter", name = "Sorter", kind = "sorter", category = "Belts", size = { 1, 1 }, cost = 60,
		unlock = "sorting", icon = "🎯",
		desc = "The item you choose goes straight on. Everything else goes left and right.",
	},
	{
		id = "crossing", name = "Crossing", kind = "crossing", category = "Belts", size = { 1, 1 }, cost = 15,
		unlock = "logistics", icon = "✖️",
		desc = "Lets two belts cross without mixing.",
	},
	{
		id = "lift_up", name = "Lift Up", kind = "lift", category = "Belts", size = { 1, 1 }, cost = 60, layers = 2,
		unlock = "elevation", icon = "⏫",
		desc = "Carries items up to the next level.",
	},
	{
		id = "lift_down", name = "Lift Down", kind = "lift", category = "Belts", size = { 1, 1 }, cost = 60, layers = 2,
		unlock = "elevation", icon = "⏬",
		desc = "Carries items down to the level below.",
	},
	{
		id = "unloader", name = "Unloader", kind = "unloader", category = "Belts", size = { 1, 1 }, cost = 600,
		rate = 8, unlock = "sorting", icon = "📤",
		desc = "Touching the Core, it takes a chosen item out of storage.",
	},
	{
		id = "warp_in", name = "Warp Sender", kind = "warp_in", category = "Belts", size = { 1, 1 }, cost = 60000,
		unlock = "warp_links", icon = "🌀",
		desc = "Teleports items to every Warp Receiver with the same colour.",
	},
	{
		id = "warp_out", name = "Warp Receiver", kind = "warp_out", category = "Belts", size = { 1, 1 }, cost = 60000,
		unlock = "warp_links", icon = "💫",
		desc = "Items sent to its colour come out of the front.",
	},

	-- Power --------------------------------------------------------------------
	{
		id = "coal_gen", name = "Coal Generator", kind = "generator", category = "Power", size = { 2, 2 }, cost = 600,
		supply = 60, fuel = { coal = 5 }, maxMk = 5, unlock = "electricity", icon = "🏭",
		desc = "Burns coal to make 60 kW. Uses less when less is needed.",
	},
	{
		id = "pylon", name = "Pylon", kind = "pylon", category = "Power", size = { 1, 1 }, cost = 25,
		range = 6, reach = 14, unlock = "electricity", icon = "🗼",
		desc = "Powers everything within 6 cells, on every level. Links to other pylons by itself.",
	},
	{
		id = "solar", name = "Solar Panel", kind = "solar", category = "Power", size = { 3, 3 }, cost = 3000,
		supply = 25, maxMk = 5, unlock = "solar_power", icon = "☀️",
		desc = "Makes 25 kW for free, forever.",
	},
	{
		id = "battery", name = "Battery Bank", kind = "battery", category = "Power", size = { 2, 2 }, cost = 4000,
		storage = 4000, maxMk = 5, unlock = "solar_power", icon = "🔋",
		desc = "Stores spare power and releases it when you run short.",
	},
	{
		id = "magma_turbine", name = "Magma Turbine", kind = "solar", category = "Power", size = { 3, 3 }, cost = 25000,
		supply = 250, node = "vent", maxMk = 5, groundOnly = true, unlock = "geothermal", icon = "♨️",
		desc = "Sits on a magma vent and makes 250 kW for free.",
	},
	{
		id = "thorium_reactor", name = "Thorium Reactor", kind = "generator", category = "Power", size = { 4, 4 }, cost = 200000,
		supply = 1500, fuel = { fuel_rod = 60 }, maxMk = 5, unlock = "nuclear", icon = "☢️",
		desc = "One Thorium Rod keeps 1,500 kW running for a minute.",
	},
	{
		id = "star_reactor", name = "Dark Star Reactor", kind = "generator", category = "Power", size = { 4, 4 }, cost = 900000,
		supply = 8000, fuel = { dark_core = 90 }, maxMk = 5, unlock = "dark_energy", icon = "🌑",
		desc = "A tiny black hole. 8,000 kW from a single Dark Core.",
	},

	-- Fluids -------------------------------------------------------------------
	{
		id = "pipe", name = "Pipe", kind = "pipe", category = "Fluids", size = { 1, 1 }, cost = 8, storage = 50,
		unlock = "fluids", icon = "🚰",
		desc = "Carries every fluid at once. Joins neighbours in all directions, even up and down.",
	},
	{
		id = "tank", name = "Tank", kind = "tank", category = "Fluids", size = { 2, 2 }, cost = 2500, storage = 2500,
		unlock = "fluids", icon = "🥫",
		desc = "Holds 2,500 of each fluid. Works like a big pipe.",
	},

	-- Boost --------------------------------------------------------------------
	{
		id = "beacon", name = "Overclock Beacon", kind = "beacon", category = "Boost", size = { 2, 2 }, cost = 30000,
		power = 30, range = 5, boost = 0.25, maxMk = 5, unlock = "overclocking", icon = "🔆",
		desc = "Machines within 5 cells run 25% faster. Up to 4 beacons stack.",
	},

	-- Decoration ---------------------------------------------------------------
	{
		id = "lamp", name = "Neon Lamp", kind = "decor", category = "Decor", size = { 1, 1 }, cost = 50, icon = "💡",
		desc = "A soft glow in your island's colour.",
	},
	{
		id = "hologlobe", name = "Holo Globe", kind = "decor", category = "Decor", size = { 2, 2 }, cost = 2000, icon = "🌐",
		desc = "A spinning hologram of the planet you are on.",
	},
	{
		id = "crystal_tree", name = "Crystal Tree", kind = "decor", category = "Decor", size = { 1, 1 }, cost = 500, icon = "🌳",
		desc = "Grows light instead of leaves.",
	},
	{
		id = "fountain", name = "Star Fountain", kind = "decor", category = "Decor", size = { 3, 3 }, cost = 10000, icon = "⛲",
		desc = "Sprays stardust into the air.",
	},
	{
		id = "statue", name = "Golden Rocket", kind = "decor", category = "Decor", size = { 2, 2 }, cost = 0, flux = 400, icon = "🚀",
		desc = "A golden rocket statue for proud engineers. Bought with Flux.",
	},
}

local Buildings = {}
Buildings.byId = {} :: { [string]: Building }
Buildings.list = {} :: { Building }
Buildings.categories = { "Mining", "Machines", "Belts", "Power", "Fluids", "Boost", "Decor" }

for order, def in list do
	def.order = order
	Buildings.byId[def.id] = def
	table.insert(Buildings.list, def)
end

-- Mk upgrades -----------------------------------------------------------------
-- speed also multiplies generator output, battery size and beacon strength.
Buildings.mk = {
	{ speed = 1, cost = 0, power = 1, color = 0x5CC8FF, name = "Mk1" },
	{ speed = 2, cost = 4, power = 2, color = 0x6BFF9E, name = "Mk2", unlock = "mk2" },
	{ speed = 4, cost = 14, power = 4, color = 0xFFD24A, name = "Mk3", unlock = "mk3" },
	{ speed = 8, cost = 50, power = 8, color = 0xFF6BD6, name = "Mk4", unlock = "mk4" },
	{ speed = 16, cost = 180, power = 16, color = 0xB57BFF, name = "Mk5", unlock = "mk5" },
}

-- Drills, smelters and presses are free to run at Mk1 and need power from Mk2 on.
Buildings.mkBasePower = { drill = 4, smelter = 4, press = 5 } :: { [string]: number }

function Buildings.get(id: string): Building
	return Buildings.byId[id]
end

-- kW a building uses while it is working
function Buildings.powerUse(def: Building, mk: number): number
	if mk > 1 and Buildings.mkBasePower[def.id] then
		return Buildings.mkBasePower[def.id] * (Buildings.mk[mk].power - 1)
	end
	return (def.power or 0) * Buildings.mk[mk].power
end

-- Total credits spent on a building of this Mk (before planet and perk multipliers)
function Buildings.totalCost(def: Building, mk: number): number
	local total = def.cost
	for level = 2, mk do
		total += def.cost * Buildings.mk[level].cost
	end
	return total
end

return Buildings
