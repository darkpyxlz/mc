--!strict
-- The research tree. Research is kept forever, even after a launch.
--
-- tier  = planet it belongs to. cost is multiplied by that planet's cost multiplier.
-- items = delivered to the Core while the project is running.
-- recipes / buildings (the unlock field in Buildings.luau) open up when it is done.
-- bonus = permanent bonus: drill, sell or power, as a fraction.
-- col,row = position in the tree on screen.

export type Node = {
	id: string,
	name: string,
	icon: string,
	desc: string,
	tier: number,
	cost: number,
	items: { [string]: number },
	needs: { string },
	recipes: { string },
	bonus: { [string]: number },
	col: number,
	row: number,
	order: number,
}

local function n(id, name, icon, tier, col, row, cost, needs, items, desc, extra: any?)
	extra = extra or {}
	return {
		id = id, name = name, icon = icon, tier = tier, col = col, row = row, cost = cost, needs = needs,
		items = items, desc = desc, recipes = extra.recipes or {}, bonus = extra.bonus or {}, order = 0,
	}
end

local list: { Node } = {
	-- Verdant ------------------------------------------------------------------
	n("logistics", "Splitters", "🔀", 1, 1, 2, 150, {}, { iron_ingot = 15 },
		"Splitters share items between belts and machines. Crossings let belts pass."),
	n("pressing", "Metal Pressing", "🔨", 1, 2, 2, 500, { "logistics" }, { iron_ingot = 30, copper_ingot = 15 },
		"The Press turns ingots into plates, gears and wire.", { recipes = { "iron_plate", "gear", "copper_wire" } }),
	n("deep_drilling_1", "Diamond Drill Bits", "💎", 1, 2, 1, 3000, { "logistics" }, { iron_ingot = 60, copper_ingot = 40 },
		"All drills dig 25% faster.", { bonus = { drill = 0.25 } }),
	n("electricity", "Electricity", "⚡", 1, 3, 2, 1500, { "pressing" }, { copper_wire = 40, gear = 10 },
		"Coal Generators make power. Pylons share it with everything nearby."),
	n("elevation", "Sky Decks", "⏫", 1, 3, 1, 2500, { "pressing" }, { iron_plate = 30, gear = 20 },
		"Build on two more levels. Lifts carry items between them."),
	n("glassmaking", "Glassmaking", "🖼️", 1, 3, 3, 2500, { "pressing" }, { iron_plate = 25, copper_ingot = 40 },
		"Smelters can melt quartz into glass.", { recipes = { "glass" } }),
	n("assembly", "Assembly Line", "🦾", 1, 4, 2, 4000, { "electricity" }, { iron_plate = 40, copper_wire = 60 },
		"The Assembler builds circuits, and much more later.", { recipes = { "circuit" } }),
	n("trade_1", "Trade Deal", "🤝", 1, 5, 1, 12000, { "assembly" }, { circuit = 20, iron_plate = 60 },
		"Everything sells for 15% more.", { bonus = { sell = 0.15 } }),
	n("sorting", "Smart Sorting", "🎯", 1, 4, 1, 5000, { "elevation" }, { circuit = 12, gear = 20 },
		"Sorters pick one item out of a mixed belt. Unloaders bring items back out of the Core."),
	n("steelworks", "Steelworks", "🌋", 1, 5, 2, 9000, { "assembly" }, { circuit = 15, gear = 30, coal = 40 },
		"The Foundry mixes iron and coal into steel.", { recipes = { "steel", "steel_beam" } }),
	n("mk2", "Mk2 Upgrades", "🟢", 1, 6, 1, 20000, { "steelworks" }, { steel = 40, circuit = 30 },
		"Upgrade any machine to run at double speed."),
	n("mechanics", "Mechanics", "⚙️", 1, 6, 2, 20000, { "steelworks" }, { steel = 50, circuit = 20 },
		"Assemblers can build motors.", { recipes = { "motor" } }),
	n("silicon_age", "Silicon Age", "🔮", 1, 6, 3, 20000, { "steelworks", "glassmaking" }, { glass = 30, steel = 30 },
		"Foundries can purify silicon.", { recipes = { "silicon" } }),
	n("fluids", "Fluids", "🛢️", 1, 7, 2, 35000, { "mechanics" }, { motor = 6, steel_beam = 15 },
		"Pumps, pipes and tanks move water and oil."),
	n("solar_power", "Solar Power", "☀️", 1, 7, 3, 35000, { "silicon_age" }, { silicon = 30, glass = 40 },
		"Solar Panels need no fuel. Battery Banks store the spare power."),
	n("refining", "Refining", "⚗️", 1, 8, 2, 50000, { "fluids" }, { motor = 12, circuit = 40 },
		"The Refinery turns crude oil into plastic and rocket fuel.", { recipes = { "plastic", "rocket_fuel" } }),
	n("microchips", "Microchips", "💠", 1, 9, 2, 80000, { "refining", "silicon_age" }, { silicon = 40, plastic = 40 },
		"Assemblers can build microchips.", { recipes = { "chip" } }),
	n("overclocking", "Overclocking", "🔆", 1, 10, 1, 200000, { "microchips" }, { chip = 20, motor = 20 },
		"Beacons speed up every machine around them."),
	n("rocketry", "Rocketry", "🚀", 1, 10, 2, 140000, { "microchips" }, { chip = 10, steel_beam = 50 },
		"Build rocket parts and send them to the launch pad.", { recipes = { "hull_panel", "thruster", "guidance" } }),

	-- Cinder -------------------------------------------------------------------
	n("titanium_works", "Titanium Works", "🔩", 2, 1, 2, 30000, { "rocketry" }, { titanium_ore = 80, steel = 40 },
		"Foundries smelt titanium, Presses shape it.", { recipes = { "titanium", "titanium_plate" } }),
	n("geothermal", "Geothermal Power", "♨️", 2, 2, 1, 50000, { "titanium_works" }, { titanium = 30, gear = 60 },
		"Magma Turbines make 250 kW from a magma vent, for free."),
	n("chemistry", "Chemistry", "🧪", 2, 2, 2, 80000, { "titanium_works" }, { titanium_plate = 20, sulfur = 60 },
		"The Chem Plant brews acid and builds batteries.", { recipes = { "acid", "battery" } }),
	n("ceramics", "Ceramics", "🧱", 2, 2, 3, 90000, { "titanium_works" }, { titanium_plate = 15, glass = 60 },
		"Heatproof ceramic and heat shields.", { recipes = { "ceramic", "heat_tile" } }),
	n("deep_drilling_2", "Plasma Drill Bits", "💎", 2, 3, 1, 120000, { "geothermal" }, { titanium_plate = 40, motor = 20 },
		"All drills dig 25% faster.", { bonus = { drill = 0.25 } }),
	n("robotics", "Robotics", "🤖", 2, 3, 2, 150000, { "chemistry" }, { motor = 30, titanium_plate = 30 },
		"Assemblers can build servos.", { recipes = { "servo" } }),
	n("trade_2", "Planetary Trade", "🤝", 2, 4, 1, 250000, { "robotics" }, { heat_tile = 30, battery = 30 },
		"Everything sells for 15% more.", { bonus = { sell = 0.15 } }),
	n("mk3", "Mk3 Upgrades", "🟡", 2, 4, 2, 300000, { "robotics" }, { servo = 25, battery = 40 },
		"Machines can run at 4x speed."),
	n("energy_cells", "Power Cores", "🔋", 2, 4, 3, 350000, { "robotics", "ceramics" }, { battery = 60, chip = 20 },
		"Assemblers can build power cores.", { recipes = { "power_core" } }),
	n("vector_flight", "Vector Flight", "🚀", 2, 5, 2, 600000, { "energy_cells", "mk3" }, { servo = 40, thruster = 8 },
		"Engines that can steer. The last piece of the Kestrel.", { recipes = { "vector_engine" } }),

	-- Glacia -------------------------------------------------------------------
	n("lithium_works", "Lithium Works", "🔌", 3, 1, 2, 200000, { "vector_flight" }, { lithium_ore = 100, plastic = 30 },
		"Smelt lithium and build ion cells.", { recipes = { "lithium", "ion_cell" } }),
	n("cryogenics", "Cryogenics", "❄️", 3, 2, 2, 400000, { "lithium_works" }, { cryonite = 80, titanium_plate = 30 },
		"The Cryo Lab makes superconductors.", { recipes = { "coolant", "superconductor" } }),
	n("electrolysis", "Electrolysis", "💧", 3, 2, 3, 400000, { "lithium_works" }, { ion_cell = 20, steel_beam = 40 },
		"Refineries can split water into hydrogen.", { recipes = { "hydrogen" } }),
	n("deep_drilling_3", "Sonic Drill Bits", "💎", 3, 2, 1, 600000, { "lithium_works" }, { ion_cell = 30, servo = 15 },
		"All drills dig 25% faster.", { bonus = { drill = 0.25 } }),
	n("magnetics", "Magnetics", "🧲", 3, 3, 2, 900000, { "cryogenics" }, { superconductor = 60, titanium_plate = 30 },
		"Assemblers can wind magnet coils.", { recipes = { "mag_coil" } }),
	n("cryo_computing", "Cryo Computing", "🧊", 3, 3, 3, 1200000, { "cryogenics" }, { superconductor = 60, chip = 40 },
		"Processors that never overheat.", { recipes = { "cryo_cpu" } }),
	n("trade_3", "Star Markets", "🤝", 3, 4, 1, 1500000, { "magnetics" }, { mag_coil = 25, cryo_cpu = 15 },
		"Everything sells for 15% more.", { bonus = { sell = 0.15 } }),
	n("mk4", "Mk4 Upgrades", "🟣", 3, 4, 2, 2000000, { "magnetics", "cryo_computing" }, { mag_coil = 30, cryo_cpu = 20 },
		"Machines can run at 8x speed."),
	n("ion_propulsion", "Ion Propulsion", "🚀", 3, 5, 2, 3000000, { "mk4", "electrolysis" }, { ion_cell = 80, mag_coil = 20 },
		"Drives that glide on light. The heart of the Heron.", { recipes = { "ion_drive" } }),

	-- Auric --------------------------------------------------------------------
	n("goldworks", "Goldworks", "🥇", 4, 1, 2, 800000, { "ion_propulsion" }, { gold_ore = 100, copper_wire = 200 },
		"Smelt gold and draw it into wire.", { recipes = { "gold_ingot", "gold_wire" } }),
	n("optics", "Optics", "🔍", 4, 2, 1, 1500000, { "goldworks" }, { gold_ingot = 60, glass = 80 },
		"Foundries can cast focus lenses.", { recipes = { "lens" } }),
	n("processing", "Processors", "🧠", 4, 2, 2, 2000000, { "goldworks" }, { gold_wire = 120, chip = 40 },
		"The best computers this side of the galaxy.", { recipes = { "processor" } }),
	n("nuclear", "Nuclear Power", "☢️", 4, 2, 3, 2000000, { "goldworks" }, { thorium_ore = 100, steel = 80 },
		"Thorium Rods, and a reactor that runs on them.", { recipes = { "fuel_rod" } }),
	n("warp_links", "Warp Links", "🌀", 4, 3, 1, 4000000, { "processing" }, { processor = 25, lens = 25 },
		"Teleport items across your island."),
	n("plasma_physics", "Plasma Physics", "⚛️", 4, 3, 2, 4000000, { "processing", "nuclear" }, { fuel_rod = 40, mag_coil = 20 },
		"The Particle Forge makes plasma.", { recipes = { "plasma" } }),
	n("deep_drilling_4", "Laser Drill Bits", "💎", 4, 3, 3, 5000000, { "nuclear" }, { fuel_rod = 30, lens = 40 },
		"All drills dig 25% faster.", { bonus = { drill = 0.25 } }),
	n("laser_tech", "Laser Cores", "🔴", 4, 4, 2, 8000000, { "plasma_physics", "optics" }, { lens = 60, processor = 30 },
		"Particle Forges can build laser cores.", { recipes = { "laser_core" } }),
	n("trade_4", "Galactic Trade", "🤝", 4, 4, 3, 10000000, { "plasma_physics" }, { processor = 40, fuel_rod = 40 },
		"Everything sells for 15% more.", { bonus = { sell = 0.15 } }),
	n("plasma_propulsion", "Plasma Drives", "🚀", 4, 5, 2, 16000000, { "laser_tech" }, { laser_core = 12, mag_coil = 30 },
		"A star's fire in a bottle. Powers the Condor.", { recipes = { "plasma_drive" } }),

	-- Nyx ----------------------------------------------------------------------
	n("void_science", "Void Science", "🌌", 5, 1, 2, 6000000, { "plasma_propulsion" }, { void_shard = 120, glass = 100 },
		"The Star Forge, and glass that light cannot leave.", { recipes = { "void_glass" } }),
	n("dark_energy", "Dark Energy", "🌑", 5, 2, 2, 30000000, { "void_science" }, { void_glass = 40, fuel_rod = 40 },
		"Dark Cores, and the reactor that eats them.", { recipes = { "dark_core" } }),
	n("deep_drilling_5", "Void Drill Bits", "💎", 5, 2, 1, 50000000, { "void_science" }, { void_glass = 60, processor = 20 },
		"All drills dig 50% faster.", { bonus = { drill = 0.5 } }),
	n("mk5", "Mk5 Upgrades", "🔵", 5, 3, 1, 90000000, { "dark_energy" }, { dark_core = 20, processor = 40 },
		"The final upgrade. 16x speed."),
	n("antimatter_lab", "Antimatter", "💥", 5, 3, 3, 90000000, { "dark_energy" }, { stardust = 200, dark_core = 15 },
		"The strongest fuel there is.", { recipes = { "antimatter" } }),
	n("warp_physics", "Warp Physics", "🪐", 5, 3, 2, 90000000, { "dark_energy" }, { void_glass = 80, superconductor = 120 },
		"Coils that fold space.", { recipes = { "warp_coil" } }),
	n("star_mind", "Star Mind", "👁️", 5, 4, 2, 150000000, { "warp_physics" }, { processor = 80, dark_core = 25 },
		"A computer that dreams.", { recipes = { "star_mind" } }),
	n("trade_5", "Universal Trade", "🤝", 5, 4, 1, 200000000, { "mk5" }, { warp_coil = 20, dark_core = 30 },
		"Everything sells for 30% more.", { bonus = { sell = 0.3 } }),
	n("stellar_forging", "Stellar Forging", "🌟", 5, 5, 2, 300000000, { "star_mind", "antimatter_lab" }, { warp_coil = 25, dark_core = 25 },
		"Build the engine of a star. The Starlifter is waiting.", { recipes = { "star_engine" } }),
}

local Research = {}
Research.list = list
Research.byId = {} :: { [string]: Node }
Research.forRecipe = {} :: { [string]: string } -- recipe id -> research id

for order, node in list do
	node.order = order
	Research.byId[node.id] = node
	for _, recipe in node.recipes do
		Research.forRecipe[recipe] = node.id
	end
end

function Research.recipeOpen(done: { [string]: boolean }, recipe: string): boolean
	local need = Research.forRecipe[recipe]
	return need == nil or done[need] == true
end

-- Adds up one kind of bonus ("drill", "sell") from finished research.
function Research.bonus(done: { [string]: boolean }, kind: string): number
	local total = 0
	for _, node in list do
		if done[node.id] and node.bonus[kind] then
			total += node.bonus[kind]
		end
	end
	return total
end

return Research
