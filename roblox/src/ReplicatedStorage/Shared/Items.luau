--!strict
-- Every item in the game. Prices are worked out from the recipes in Recipes.luau,
-- so to rebalance an item change its recipe (or the raw price here), not a price table.
--
-- shape  = how the item looks on belts and in icons (see client/World/ItemModels.luau)
-- color  = main colour, accent = glowing detail colour
-- fluid  = travels through pipes instead of belts
-- tier   = the planet it first appears on

export type Item = {
	id: string,
	name: string,
	shape: string,
	color: number,
	accent: number?,
	fluid: boolean?,
	raw: number?, -- price of raw materials
	tier: number,
	order: number,
	price: number,
}

local list: { any } = {
	-- Verdant ---------------------------------------------------------------
	{ "iron_ore", "Iron Ore", "ore", 0xB98A72, 0xFFC7A3, 1, raw = 1 },
	{ "copper_ore", "Copper Ore", "ore", 0xE07B39, 0xFFB65C, 1, raw = 1.5 },
	{ "coal", "Coal", "ore", 0x33363F, 0x8AA0FF, 1, raw = 2 },
	{ "quartz", "Quartz", "crystal", 0xE9E4FF, 0xC9B8FF, 1, raw = 2.5 },
	{ "water", "Water", "fluid", 0x35A7FF, 0x9ADBFF, 1, raw = 0.1, fluid = true },
	{ "crude_oil", "Crude Oil", "fluid", 0x2B1D3A, 0xA66BFF, 1, raw = 0.4, fluid = true },

	{ "iron_ingot", "Iron Ingot", "ingot", 0xC9D3DF, 0xFFFFFF, 1 },
	{ "copper_ingot", "Copper Ingot", "ingot", 0xFF8A4C, 0xFFD0A8, 1 },
	{ "glass", "Glass", "pane", 0xA8F0FF, 0xE6FCFF, 1 },
	{ "iron_plate", "Iron Plate", "plate", 0xAEBBCB, 0xF1F6FF, 1 },
	{ "gear", "Gear", "gear", 0x8FA0B5, 0xFFD36B, 1 },
	{ "copper_wire", "Copper Wire", "coil", 0xFF9A55, 0xFFE0B8, 1 },
	{ "steel", "Steel", "ingot", 0x6F7F96, 0x9FD4FF, 1 },
	{ "steel_beam", "Steel Beam", "beam", 0x5F7089, 0x7FC4FF, 1 },
	{ "silicon", "Silicon", "crystal", 0x6C6FA8, 0xAFB4FF, 1 },
	{ "circuit", "Circuit", "board", 0x1FA45B, 0x7CFFB2, 1 },
	{ "motor", "Motor", "motor", 0x3F6BD8, 0xFFC94A, 1 },
	{ "plastic", "Plastic", "pellet", 0xFF6FB5, 0xFFD1E8, 1 },
	{ "chip", "Microchip", "chip", 0x24304A, 0x55F0FF, 1 },
	{ "hull_panel", "Hull Panel", "panel", 0xE8EEF7, 0xFF8A3D, 1 },
	{ "thruster", "Thruster", "engine", 0x9AA6B8, 0xFF7A2F, 1 },
	{ "guidance", "Guidance Unit", "device", 0x2D3E66, 0x57FFA8, 1 },
	{ "rocket_fuel", "Rocket Fuel", "fluid", 0xFF7A1F, 0xFFD27A, 1, fluid = true },

	-- Cinder ----------------------------------------------------------------
	{ "titanium_ore", "Titanium Ore", "ore", 0x7C6B8F, 0xE3C8FF, 2, raw = 6 },
	{ "sulfur", "Sulfur", "crystal", 0xFFE14A, 0xFFF6A8, 2, raw = 5 },
	{ "titanium", "Titanium", "ingot", 0xB9B4D8, 0xEDE8FF, 2 },
	{ "titanium_plate", "Titanium Plate", "plate", 0xC7C2E6, 0xFFFFFF, 2 },
	{ "acid", "Acid", "fluid", 0xB6FF3C, 0xEBFFB0, 2, fluid = true },
	{ "battery", "Battery", "cell", 0x2E7D4F, 0xA8FF5A, 2 },
	{ "ceramic", "Ceramic", "tile", 0xF3E3D0, 0xFFB38A, 2 },
	{ "heat_tile", "Heat Shield", "panel", 0x2B2B33, 0xFF5A36, 2 },
	{ "servo", "Servo", "motor", 0xD8512E, 0xFFE08A, 2 },
	{ "power_core", "Power Core", "core", 0x3A2A52, 0xFFB52E, 2 },
	{ "vector_engine", "Vector Engine", "engine", 0x5B4A6E, 0xFF4A2F, 2 },

	-- Glacia ----------------------------------------------------------------
	{ "lithium_ore", "Lithium Ore", "ore", 0xCFC9DC, 0xFF9AD5, 3, raw = 14 },
	{ "cryonite", "Cryonite", "crystal", 0x7FE7FF, 0xE2FBFF, 3, raw = 18 },
	{ "lithium", "Lithium", "ingot", 0xEFE8FF, 0xFFB8E6, 3 },
	{ "coolant", "Coolant", "fluid", 0x4FE3E0, 0xC8FFFB, 3, fluid = true },
	{ "hydrogen", "Hydrogen", "fluid", 0xD8ECFF, 0xFFFFFF, 3, fluid = true },
	{ "ion_cell", "Ion Cell", "cell", 0x355BA8, 0x7FD1FF, 3 },
	{ "superconductor", "Superconductor", "coil", 0x4AD5FF, 0xE8FDFF, 3 },
	{ "mag_coil", "Magnet Coil", "ring", 0x3E5C8C, 0x66E8FF, 3 },
	{ "cryo_cpu", "Cryo Processor", "chip", 0x133B5C, 0xA6F6FF, 3 },
	{ "ion_drive", "Ion Drive", "engine", 0x34567E, 0x5CE1FF, 3 },

	-- Auric -----------------------------------------------------------------
	{ "gold_ore", "Gold Ore", "ore", 0xC89B3C, 0xFFE97A, 4, raw = 40 },
	{ "thorium_ore", "Thorium Ore", "ore", 0x3F5B4A, 0x7DFF9A, 4, raw = 50 },
	{ "gold_ingot", "Gold Ingot", "ingot", 0xFFC83D, 0xFFF3B0, 4 },
	{ "gold_wire", "Gold Wire", "coil", 0xFFD75E, 0xFFF6CC, 4 },
	{ "lens", "Focus Lens", "lens", 0xBFF4FF, 0xFFE27A, 4 },
	{ "processor", "Processor", "chip", 0x4A3512, 0xFFD84A, 4 },
	{ "fuel_rod", "Thorium Rod", "rod", 0x2F4A3B, 0x6BFF8F, 4 },
	{ "plasma", "Plasma", "fluid", 0xFF4FD8, 0xFFD0F5, 4, fluid = true },
	{ "laser_core", "Laser Core", "core", 0x5A3A12, 0xFF3D6E, 4 },
	{ "plasma_drive", "Plasma Drive", "engine", 0x6B4A1E, 0xFF5CE0, 4 },

	-- Nyx -------------------------------------------------------------------
	{ "void_shard", "Void Shard", "crystal", 0x3A1766, 0xC46BFF, 5, raw = 140 },
	{ "stardust", "Stardust", "powder", 0xFFF3C9, 0xFFFFFF, 5, raw = 160 },
	{ "void_glass", "Void Glass", "pane", 0x5A2BA0, 0xE0B0FF, 5 },
	{ "dark_core", "Dark Core", "core", 0x12081F, 0xA24BFF, 5 },
	{ "antimatter", "Antimatter", "fluid", 0xFF2F7E, 0xFFFFFF, 5, fluid = true },
	{ "warp_coil", "Warp Coil", "ring", 0x2A1450, 0xFF7AF2, 5 },
	{ "star_mind", "Star Mind", "device", 0x1B0F33, 0xFFF27A, 5 },
	{ "star_engine", "Star Engine", "engine", 0x241040, 0xE9B8FF, 5 },
}

local Items = {}
Items.byId = {} :: { [string]: Item }
Items.list = {} :: { Item }

for order, row in list do
	local item: Item = {
		id = row[1],
		name = row[2],
		shape = row[3],
		color = row[4],
		accent = row[5],
		tier = row[6],
		raw = row.raw,
		fluid = row.fluid,
		order = order,
		price = row.raw or 0,
	}
	Items.byId[item.id] = item
	table.insert(Items.list, item)
end

function Items.get(id: string): Item
	return Items.byId[id]
end

function Items.name(id: string): string
	local item = Items.byId[id]
	return if item then item.name else id
end

return Items
