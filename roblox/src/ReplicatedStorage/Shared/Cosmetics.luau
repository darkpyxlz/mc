--!strict
-- Looks you can buy with Flux or earn. Kinds:
--   belt   = colour of belt lights          (color, color2; rainbow = cycles)
--   aura   = effect around your island      (style)
--   laser  = your mining laser and drone    (color)
--   flame  = rocket flame and trail         (color, color2)
-- flux = price. How else to get it: pass, product, launches, level or voyage (a theme in Voyage.luau).

export type Cosmetic = {
	id: string, kind: string, name: string, color: number, color2: number?, style: string?, rainbow: boolean?,
	flux: number?, pass: string?, product: string?, launches: number?, level: number?, voyage: string?, order: number,
}

local function c(id, kind, name, color, color2: number?, how: any): Cosmetic
	return {
		id = id, kind = kind, name = name, color = color, color2 = color2, style = how.style, rainbow = how.rainbow,
		flux = how.flux, pass = how.pass, product = how.product, launches = how.launches, level = how.level,
		voyage = how.voyage, order = 0,
	}
end

local list: { Cosmetic } = {
	c("belt_sky", "belt", "Sky", 0x39C6FF, 0x9BEBFF, {}),
	c("belt_lime", "belt", "Lime", 0x7CFF5A, 0xD8FFB0, { flux = 60 }),
	c("belt_sunset", "belt", "Sunset", 0xFF7A3D, 0xFF4FA0, { flux = 60 }),
	c("belt_candy", "belt", "Candy", 0xFF6BD6, 0xFFC1F0, { flux = 120 }),
	c("belt_gold", "belt", "Molten Gold", 0xFFC83D, 0xFFF0A8, { launches = 1 }),
	c("belt_plasma", "belt", "Plasma", 0xA24BFF, 0xFF5CE0, { flux = 250 }),
	c("belt_royal", "belt", "Royal", 0xFFD75E, 0xB45CFF, { pass = "vip" }),
	c("belt_nova", "belt", "Nova", 0xFFFFFF, 0x5CE1FF, { product = "starter" }),
	c("belt_rainbow", "belt", "Rainbow", 0xFF5C5C, 0x5C9BFF, { flux = 600, rainbow = true }),
	c("belt_comet", "belt", "Comet", 0x6FE3FF, 0xFFFFFF, { voyage = "comet" }),
	c("belt_ember", "belt", "Ember", 0xFF5A1F, 0xFFD84A, { voyage = "ember" }),
	c("belt_tide", "belt", "Crystal", 0x4FFFD2, 0xB79BFF, { voyage = "tide" }),
	c("belt_bloom", "belt", "Blossom", 0xFF8FD0, 0xB6FF7A, { voyage = "bloom" }),

	c("aura_none", "aura", "None", 0x7F8CA8, nil, { style = "none" }),
	c("aura_fireflies", "aura", "Fireflies", 0xE8FF7A, nil, { style = "fireflies", flux = 100 }),
	c("aura_rings", "aura", "Orbit Rings", 0x5CE1FF, 0xA24BFF, { style = "rings", flux = 300 }),
	c("aura_storm", "aura", "Lightning Storm", 0x9AB8FF, 0xFFFFFF, { style = "storm", flux = 450 }),
	c("aura_aurora", "aura", "Aurora", 0x57FFB0, 0x8F7BFF, { style = "aurora", launches = 3 }),
	c("aura_blackhole", "aura", "Black Hole", 0x3A1766, 0xFF7A3D, { style = "blackhole", flux = 900 }),
	c("aura_comet", "aura", "Comet Chase", 0x6FE3FF, 0xFFFFFF, { style = "comets", voyage = "comet" }),
	c("aura_ember", "aura", "Ember Rain", 0xFF6A2B, 0xFFD84A, { style = "embers", voyage = "ember" }),
	c("aura_tide", "aura", "Floating Crystals", 0x4FFFD2, 0xB79BFF, { style = "crystals", voyage = "tide" }),
	c("aura_bloom", "aura", "Petal Storm", 0xFF8FD0, 0xB6FF7A, { style = "petals", voyage = "bloom" }),

	c("laser_red", "laser", "Red", 0xFF4A4A, nil, {}),
	c("laser_green", "laser", "Green", 0x5CFF7A, nil, { flux = 40 }),
	c("laser_blue", "laser", "Blue", 0x4A9BFF, nil, { flux = 40 }),
	c("laser_violet", "laser", "Violet", 0xB45CFF, nil, { level = 10 }),
	c("laser_gold", "laser", "Gold", 0xFFD24A, nil, { level = 25 }),
	c("laser_rainbow", "laser", "Rainbow", 0xFF5C5C, nil, { flux = 350, rainbow = true }),
	c("laser_comet", "laser", "Comet", 0xA8F2FF, nil, { voyage = "comet" }),
	c("laser_ember", "laser", "Ember", 0xFF7A1F, nil, { voyage = "ember" }),
	c("laser_tide", "laser", "Crystal", 0x4FFFD2, nil, { voyage = "tide" }),
	c("laser_bloom", "laser", "Blossom", 0xFF8FD0, nil, { voyage = "bloom" }),

	c("flame_classic", "flame", "Classic", 0xFF9A3D, 0xFFE27A, {}),
	c("flame_emerald", "flame", "Emerald", 0x3DFF8A, 0xD8FFE8, { flux = 120 }),
	c("flame_ice", "flame", "Ice", 0x5CE1FF, 0xFFFFFF, { flux = 120 }),
	c("flame_void", "flame", "Void", 0x8A2BFF, 0xFF4FD8, { launches = 5 }),
	c("flame_rainbow", "flame", "Rainbow", 0xFF5C5C, 0x5C9BFF, { flux = 500, rainbow = true }),
	c("flame_comet", "flame", "Comet", 0x9BEBFF, 0xFFFFFF, { voyage = "comet" }),
	c("flame_ember", "flame", "Ember", 0xFF3D1F, 0xFFB52E, { voyage = "ember" }),
	c("flame_tide", "flame", "Crystal", 0x4FFFD2, 0xB79BFF, { voyage = "tide" }),
	c("flame_bloom", "flame", "Blossom", 0xFF8FD0, 0xFFF0A8, { voyage = "bloom" }),
}

local Cosmetics = {}
Cosmetics.list = list
Cosmetics.byId = {} :: { [string]: Cosmetic }
Cosmetics.kinds = { "belt", "aura", "laser", "flame" }
Cosmetics.kindNames = { belt = "Belt Glow", aura = "Island Aura", laser = "Mining Laser", flame = "Rocket Flame" }
Cosmetics.default = { belt = "belt_sky", aura = "aura_none", laser = "laser_red", flame = "flame_classic" }
for order, item in list do
	item.order = order
	Cosmetics.byId[item.id] = item
end

-- free ones everybody has
function Cosmetics.isFree(item: Cosmetic): boolean
	return not (item.flux or item.pass or item.product or item.launches or item.level or item.voyage)
end

return Cosmetics
