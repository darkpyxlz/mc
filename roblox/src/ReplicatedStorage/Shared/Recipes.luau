--!strict
-- Every recipe. time is in seconds on a Mk1 machine.
-- After the table, item prices are calculated so that every step adds value and
-- longer production chains are always worth more per piece of ore.

local Items = require("./Items")

export type Recipe = {
	id: string,
	machine: string,
	time: number,
	input: { [string]: number },
	output: { [string]: number },
	main: string, -- the output used for the icon and name
	tier: number,
	order: number,
}

-- { id, machine, seconds, inputs, outputs, value added (1 = none) }
local list: { any } = {
	-- Verdant
	{ "iron_ingot", "smelter", 0.5, { iron_ore = 1 }, { iron_ingot = 1 }, 3 },
	{ "copper_ingot", "smelter", 0.5, { copper_ore = 1 }, { copper_ingot = 1 }, 2.7 },
	{ "glass", "smelter", 1, { quartz = 2 }, { glass = 1 }, 2.4 },
	{ "iron_plate", "press", 1, { iron_ingot = 2 }, { iron_plate = 1 }, 1.7 },
	{ "gear", "press", 1, { iron_ingot = 2 }, { gear = 1 }, 1.8 },
	{ "copper_wire", "press", 1, { copper_ingot = 1 }, { copper_wire = 2 }, 2 },
	{ "steel", "foundry", 2, { iron_ingot = 3, coal = 1 }, { steel = 2 }, 2.2 },
	{ "steel_beam", "press", 1.5, { steel = 2 }, { steel_beam = 1 }, 1.6 },
	{ "silicon", "foundry", 2, { quartz = 2, coal = 1 }, { silicon = 1 }, 2.6 },
	{ "circuit", "assembler", 1.5, { copper_wire = 3, iron_plate = 1 }, { circuit = 1 }, 1.9 },
	{ "motor", "assembler", 2.5, { gear = 2, copper_wire = 4, steel = 1 }, { motor = 1 }, 1.9 },
	{ "plastic", "refinery", 2, { crude_oil = 10, coal = 1 }, { plastic = 2 }, 4 },
	{ "rocket_fuel", "refinery", 2, { crude_oil = 20 }, { rocket_fuel = 10 }, 3 },
	{ "chip", "assembler", 3, { circuit = 2, silicon = 1, plastic = 1 }, { chip = 1 }, 1.9 },
	{ "hull_panel", "assembler", 3, { steel_beam = 2, iron_plate = 2, glass = 1 }, { hull_panel = 1 }, 1.8 },
	{ "thruster", "assembler", 4, { motor = 2, steel_beam = 2 }, { thruster = 1 }, 1.9 },
	{ "guidance", "assembler", 4, { chip = 2, motor = 1, glass = 2 }, { guidance = 1 }, 1.9 },

	-- Cinder
	{ "titanium", "foundry", 2.5, { titanium_ore = 2, coal = 1 }, { titanium = 1 }, 2.4 },
	{ "titanium_plate", "press", 1.5, { titanium = 2 }, { titanium_plate = 1 }, 1.6 },
	{ "acid", "chem_plant", 1.5, { sulfur = 2, water = 10 }, { acid = 10 }, 2.4 },
	{ "battery", "chem_plant", 2.5, { copper_wire = 4, titanium = 1, acid = 10 }, { battery = 1 }, 1.9 },
	{ "ceramic", "foundry", 2, { quartz = 3, titanium_ore = 1 }, { ceramic = 2 }, 2.6 },
	{ "heat_tile", "assembler", 3, { ceramic = 2, titanium_plate = 1 }, { heat_tile = 1 }, 1.8 },
	{ "servo", "assembler", 3, { motor = 1, circuit = 1, titanium_plate = 1 }, { servo = 1 }, 1.8 },
	{ "power_core", "assembler", 5, { battery = 4, chip = 1, titanium_plate = 2 }, { power_core = 1 }, 1.8 },
	{ "vector_engine", "assembler", 6, { thruster = 1, servo = 2, titanium_plate = 2 }, { vector_engine = 1 }, 1.8 },

	-- Glacia
	{ "lithium", "smelter", 1, { lithium_ore = 2 }, { lithium = 1 }, 2.4 },
	{ "coolant", "chem_plant", 1.5, { cryonite = 1, water = 20 }, { coolant = 20 }, 2.4 },
	{ "hydrogen", "refinery", 2, { water = 20 }, { hydrogen = 10 }, 6 },
	{ "ion_cell", "chem_plant", 2.5, { lithium = 2, plastic = 1, acid = 5 }, { ion_cell = 1 }, 1.9 },
	{ "superconductor", "cryo_lab", 2.5, { copper_wire = 4, cryonite = 1, coolant = 10 }, { superconductor = 2 }, 2.2 },
	{ "mag_coil", "assembler", 3.5, { superconductor = 3, titanium_plate = 1 }, { mag_coil = 1 }, 1.8 },
	{ "cryo_cpu", "cryo_lab", 4, { chip = 1, superconductor = 2, coolant = 10 }, { cryo_cpu = 1 }, 1.8 },
	{ "ion_drive", "assembler", 7, { mag_coil = 2, ion_cell = 4, servo = 1 }, { ion_drive = 1 }, 1.8 },

	-- Auric
	{ "gold_ingot", "smelter", 0.5, { gold_ore = 1 }, { gold_ingot = 1 }, 2.2 },
	{ "gold_wire", "press", 1, { gold_ingot = 1 }, { gold_wire = 3 }, 1.8 },
	{ "lens", "foundry", 2.5, { glass = 2, gold_ingot = 1 }, { lens = 1 }, 1.9 },
	{ "processor", "assembler", 4, { chip = 1, gold_wire = 4, silicon = 2 }, { processor = 1 }, 1.9 },
	{ "fuel_rod", "foundry", 3, { thorium_ore = 2, steel = 1 }, { fuel_rod = 1 }, 2.2 },
	{ "plasma", "particle_forge", 2.5, { fuel_rod = 1, hydrogen = 10 }, { plasma = 20 }, 2 },
	{ "laser_core", "particle_forge", 4.5, { lens = 2, processor = 1, plasma = 10 }, { laser_core = 1 }, 1.8 },
	{ "plasma_drive", "particle_forge", 8, { laser_core = 1, mag_coil = 1, fuel_rod = 2, plasma = 20 }, { plasma_drive = 1 }, 1.8 },

	-- Nyx
	{ "void_glass", "foundry", 2.5, { void_shard = 2, glass = 1 }, { void_glass = 1 }, 2.2 },
	{ "dark_core", "star_forge", 4.5, { void_shard = 3, fuel_rod = 1, coolant = 20 }, { dark_core = 1 }, 1.9 },
	{ "antimatter", "star_forge", 3, { stardust = 2, plasma = 10 }, { antimatter = 10 }, 2 },
	{ "warp_coil", "star_forge", 5, { void_glass = 2, superconductor = 4, gold_wire = 6 }, { warp_coil = 1 }, 1.9 },
	{ "star_mind", "star_forge", 7, { processor = 2, dark_core = 1, stardust = 4 }, { star_mind = 1 }, 1.8 },
	{ "star_engine", "star_forge", 10, { warp_coil = 2, dark_core = 1, antimatter = 30 }, { star_engine = 1 }, 1.8 },
}

local Recipes = {}
Recipes.byId = {} :: { [string]: Recipe }
Recipes.list = {} :: { Recipe }
Recipes.byMachine = {} :: { [string]: { Recipe } }
Recipes.makes = {} :: { [string]: { Recipe } } -- item -> recipes that produce it
Recipes.uses = {} :: { [string]: { Recipe } } -- item -> recipes that need it

-- Rounds to a friendly number: 3 digits at most.
local function nice(n: number): number
	if n < 10 then
		return math.floor(n * 10 + 0.5) / 10
	end
	local digits = math.floor(math.log10(n)) - 1
	local step = 10 ^ digits
	return math.floor(n / step + 0.5) * step
end

for order, row in list do
	local input: { [string]: number }, output: { [string]: number } = row[4], row[5]
	local main = row[1]
	local tier = Items.byId[main].tier
	local recipe: Recipe = {
		id = row[1],
		machine = row[2],
		time = row[3],
		input = input,
		output = output,
		main = main,
		tier = tier,
		order = order,
	}
	-- price the output from what went in
	local cost = 0
	for id, n in input do
		assert(Items.byId[id].price > 0, `{row[1]}: list the recipe for {id} first`)
		cost += Items.byId[id].price * n
	end
	local item = Items.byId[main]
	item.price = math.max(0.1, nice(cost * row[6] / output[main]))

	Recipes.byId[recipe.id] = recipe
	table.insert(Recipes.list, recipe)
	Recipes.byMachine[recipe.machine] = Recipes.byMachine[recipe.machine] or {}
	table.insert(Recipes.byMachine[recipe.machine], recipe)
	for id in output do
		Recipes.makes[id] = Recipes.makes[id] or {}
		table.insert(Recipes.makes[id], recipe)
	end
	for id in input do
		Recipes.uses[id] = Recipes.uses[id] or {}
		table.insert(Recipes.uses[id], recipe)
	end
end

function Recipes.get(id: string): Recipe
	return Recipes.byId[id]
end

return Recipes
