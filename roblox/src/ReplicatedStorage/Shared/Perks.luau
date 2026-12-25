--!strict
-- Star Perks: bought with Star Cores from rocket launches, kept forever.
-- The price of a level is base + step * (levels already owned).

export type Perk = {
	id: string,
	name: string,
	icon: string,
	max: number,
	base: number,
	step: number,
	each: number,
	text: string, -- %s is replaced with the bonus at that level
	unit: string,
}

local list: { Perk } = {
	{ id = "profit", name = "Star Trader", icon = "💰", max = 20, base = 1, step = 0.5, each = 25, unit = "%", text = "+%s sell value" },
	{ id = "speed", name = "Hyperspeed", icon = "⚡", max = 15, base = 1, step = 0.7, each = 8, unit = "%", text = "+%s machine speed" },
	{ id = "drill", name = "Planet Cracker", icon = "⛏️", max = 10, base = 1, step = 0.6, each = 15, unit = "%", text = "+%s drill output" },
	{ id = "builder", name = "Master Builder", icon = "🏗️", max = 10, base = 1, step = 0.6, each = 4, unit = "%", text = "-%s building costs" },
	{ id = "headstart", name = "Head Start", icon = "🏁", max = 5, base = 2, step = 2, each = 150, unit = "%", text = "+%s starting credits on every planet" },
	{ id = "scholar", name = "Scholar", icon = "📚", max = 6, base = 1, step = 1, each = 8, unit = "%", text = "-%s research cost and parts" },
	{ id = "rocketeer", name = "Rocketeer", icon = "🚀", max = 6, base = 2, step = 1, each = 6, unit = "%", text = "-%s rocket parts needed" },
	{ id = "power", name = "Fusion Mind", icon = "🔌", max = 8, base = 1, step = 0.6, each = 15, unit = "%", text = "+%s power output" },
	{ id = "contracts", name = "Smooth Talker", icon = "📜", max = 5, base = 1, step = 1, each = 25, unit = "%", text = "+%s contract rewards" },
	{ id = "slots", name = "Multitasker", icon = "🗂️", max = 2, base = 4, step = 6, each = 1, unit = "", text = "+%s contract at a time" },
	{ id = "surge", name = "Storm Heart", icon = "🌩️", max = 5, base = 1, step = 1, each = 5, unit = " s", text = "Surge lasts %s longer" },
	{ id = "night", name = "Night Owl", icon = "🌙", max = 6, base = 1, step = 1, each = 10, unit = "%", text = "+%s offline earnings, and 1 more hour per level" },
	{ id = "flux", name = "Flux Magnet", icon = "💎", max = 5, base = 2, step = 2, each = 10, unit = "%", text = "+%s Flux from everything you earn" },
	{ id = "cores", name = "Star Catcher", icon = "⭐", max = 10, base = 3, step = 2, each = 10, unit = "%", text = "+%s Star Cores from launches" },
	{ id = "agility", name = "Light Feet", icon = "👟", max = 5, base = 1, step = 0.5, each = 8, unit = "%", text = "+%s walking speed" },
}

local Perks = {}
Perks.list = list
Perks.byId = {} :: { [string]: Perk }
for _, perk in list do
	Perks.byId[perk.id] = perk
end

function Perks.price(perk: Perk, owned: number): number
	return math.floor(perk.base + perk.step * owned)
end

-- total bonus of a perk, for example 75 for "+75%"
function Perks.value(owned: { [string]: number }, id: string): number
	return (owned[id] or 0) * Perks.byId[id].each
end

function Perks.describe(perk: Perk, level: number): string
	return (string.gsub(perk.text, "%%s", (string.gsub(`{perk.each * level}{perk.unit}`, "%%", "%%%%"))))
end

return Perks
