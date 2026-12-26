--!strict
-- The museum: things left behind by whoever built factories here long ago.
--
-- Relics are found by breaking rocks by hand (a fixed number of rocks, see DIG), by scouts,
-- and on the voyage. They are never sold, for Credits, Flux or Robux, so finding one can
-- never cost money. A set gives a small bonus for ever once all five relics are in it, and
-- finding them again polishes them: up to three stars, for up to three times the bonus.

export type Relic = { id: string, name: string, icon: string, text: string, set: string, order: number }
export type Set = {
	id: string,
	name: string,
	icon: string,
	color: number,
	source: string, -- "dig" (on that planet), "scout" or "choir" (voyage and weekly tasks)
	planet: number?,
	bonus: string,
	each: number, -- for every star the whole set has
	unit: string,
	text: string,
	relics: { Relic },
}

local Relics = {}

Relics.STARS = 3
-- Rocks to break by hand on one day for the first, second and third relic of that day.
Relics.DIG = { 25, 100, 250 }
Relics.FIRST_DIG = 9 -- for the very first relic of a new player
Relics.SPARE_FLUX = 15 -- instead of a relic when the museum is complete

local list: { any } = {
	{
		id = "workshop", name = "The First Workshop", icon = "🧰", color = 0x57FFB0, source = "dig", planet = 1,
		bonus = "profit", each = 4, unit = "%", text = "+%s credits from everything you sell",
		relics = {
			{ "stone_gear", "Stone Gear", "⚙️", "Heavy, and it still turns." },
			{ "clay_lamp", "Clay Lamp", "🪔", "Lights up when you hum." },
			{ "bent_compass", "Bent Compass", "🧭", "Always points at lunch." },
			{ "seed_jar", "Seed Jar", "🏺", "Something in there is growing." },
			{ "tiny_toolbox", "Tiny Toolbox", "🧰", "For very small repairs." },
		},
	},
	{
		id = "firewalkers", name = "The Fire Walkers", icon = "🔥", color = 0xFF6A2B, source = "dig", planet = 2,
		bonus = "power", each = 5, unit = "%", text = "+%s power from every generator",
		relics = {
			{ "ash_drum", "Ash Drum", "🥁", "Sounds like distant thunder." },
			{ "lava_boots", "Lava Boots", "🥾", "One size too small." },
			{ "smoke_mask", "Smoke Mask", "🎭", "It seems to smile back." },
			{ "cold_candle", "Cold Candle", "🕯️", "Burns, but never melts." },
			{ "fire_kite", "Fire Kite", "🪁", "Flies best in a volcano." },
		},
	},
	{
		id = "frozen", name = "The Frozen Crew", icon = "❄️", color = 0x5CF0FF, source = "dig", planet = 3,
		bonus = "speed", each = 4, unit = "%", text = "+%s machine speed",
		relics = {
			{ "captain_mitten", "Captain's Mitten", "🧤", "The left one. Always the left one." },
			{ "frozen_clock", "Frozen Clock", "⏰", "Right twice a day." },
			{ "ice_skates", "Ice Skates", "⛸️", "Sharpened with starlight." },
			{ "warm_soup", "Endless Soup", "🍲", "Still warm. Nobody knows why." },
			{ "snow_globe", "Snow Globe", "🔮", "There is a tiny factory inside." },
		},
	},
	{
		id = "court", name = "The Golden Court", icon = "👑", color = 0xFFD84A, source = "dig", planet = 4,
		bonus = "flux", each = 5, unit = "%", text = "+%s Flux from everything you earn",
		relics = {
			{ "paper_crown", "Paper Crown", "👑", "The king ran out of gold. Imagine that." },
			{ "golden_duck", "Golden Duck", "🦆", "Quacks at midnight." },
			{ "royal_spoon", "Royal Spoon", "🥄", "For the royal pudding." },
			{ "opera_ticket", "Opera Ticket", "🎟️", "Row one, seat one." },
			{ "judge_bell", "Judge's Bell", "🔔", "Ring it and everyone tells the truth." },
		},
	},
	{
		id = "library", name = "The Night Library", icon = "📚", color = 0xC46BFF, source = "dig", planet = 5,
		bonus = "night", each = 5, unit = "%", text = "+%s earnings while you are away",
		relics = {
			{ "endless_book", "Endless Book", "📕", "You are on page nine billion." },
			{ "moon_jar", "Jar of Moonlight", "🌙", "Do not open during the day." },
			{ "star_pen", "Star Pen", "🖋️", "Writes only wishes." },
			{ "wise_glasses", "Wise Glasses", "👓", "Everything looks obvious now." },
			{ "nowhere_key", "Key to Nowhere", "🗝️", "Fits every door that is not there." },
		},
	},
	{
		id = "fleet", name = "The Lost Fleet", icon = "⛵", color = 0x5C9BFF, source = "scout",
		bonus = "scout", each = 5, unit = "%", text = "Scouts fly %s faster",
		relics = {
			{ "lucky_helmet", "Lucky Helmet", "⛑️", "Forty dents. Forty times lucky." },
			{ "humming_radio", "Humming Radio", "📻", "Only plays one song. It is a good one." },
			{ "star_map", "Star Map", "🗺️", "Half of it is a drawing of a cat." },
			{ "space_anchor", "Space Anchor", "⚓", "Nobody told them." },
			{ "brave_flag", "Brave Flag", "🚩", "It waves without wind." },
		},
	},
	{
		id = "garden", name = "The Sky Garden", icon = "🌿", color = 0x9BF25B, source = "scout",
		bonus = "drill", each = 5, unit = "%", text = "+%s drill output",
		relics = {
			{ "glass_tulip", "Glass Tulip", "🌷", "Water it with sunlight." },
			{ "cloud_seed", "Cloud Seed", "🌱", "Plant it and stand back." },
			{ "moon_mushroom", "Moon Mushroom", "🍄", "Grows an inch when you are not looking." },
			{ "singing_leaf", "Singing Leaf", "🍃", "A bit out of tune." },
			{ "calm_cactus", "Calm Cactus", "🌵", "Likes hugs. Hates balloons." },
		},
	},
	{
		id = "choir", name = "The Star Choir", icon = "🎵", color = 0xFF8FD0, source = "choir",
		bonus = "surge", each = 2, unit = " s", text = "Surge lasts %s longer",
		relics = {
			{ "wind_violin", "Wind Violin", "🎻", "The wind practises every night." },
			{ "comet_trumpet", "Comet Trumpet", "🎺", "Heard on three planets." },
			{ "echo_shell", "Echo Shell", "🐚", "Repeats what you said last week." },
			{ "last_microphone", "Last Microphone", "🎤", "Is this thing on?" },
			{ "gravity_piano", "Gravity Piano", "🎹", "The low notes are really heavy." },
		},
	},
}

Relics.sets = {} :: { Set }
Relics.setById = {} :: { [string]: Set }
Relics.list = {} :: { Relic }
Relics.byId = {} :: { [string]: Relic }

for _, raw in list do
	local set: Set = raw
	local relics = {}
	for _, row in raw.relics do
		local relic: Relic = { id = row[1], name = row[2], icon = row[3], text = row[4], set = set.id, order = #Relics.list + 1 }
		table.insert(relics, relic)
		table.insert(Relics.list, relic)
		Relics.byId[relic.id] = relic
	end
	set.relics = relics
	table.insert(Relics.sets, set)
	Relics.setById[set.id] = set
end

type Found = { [string]: number } -- relic id -> stars

-- stars every relic of the set has
function Relics.stars(found: Found, set: Set): number
	local low = Relics.STARS
	for _, relic in set.relics do
		low = math.min(low, found[relic.id] or 0)
	end
	return low
end

-- how many different relics of a set (or of all) were found
function Relics.count(found: Found, set: Set?): number
	local n = 0
	for _, relic in if set then set.relics else Relics.list do
		if (found[relic.id] or 0) > 0 then
			n += 1
		end
	end
	return n
end

-- total bonus of one kind, for example 8 for "+8%"
function Relics.bonus(found: Found, kind: string): number
	local total = 0
	for _, set in Relics.sets do
		if set.bonus == kind then
			total += set.each * Relics.stars(found, set)
		end
	end
	return total
end

function Relics.describe(set: Set, stars: number): string
	return (string.gsub(set.text, "%%s", (string.gsub(`{set.each * stars}{set.unit}`, "%%", "%%%%"))))
end

-- The whole collection as one short text: a digit for each relic. Other players get this.
function Relics.pack(found: Found): string
	local out = table.create(#Relics.list)
	for i, relic in Relics.list do
		out[i] = tostring(found[relic.id] or 0)
	end
	return table.concat(out)
end

function Relics.unpack(text: string): Found
	local found: Found = {}
	for i, relic in Relics.list do
		local stars = tonumber(string.sub(text, i, i))
		if stars and stars > 0 then
			found[relic.id] = stars
		end
	end
	return found
end

-- Rocks to break today for the next relic, or nil when that was all for today.
function Relics.digGoal(dug: number, foundAny: boolean): number?
	if not foundAny then
		return Relics.FIRST_DIG
	end
	return Relics.DIG[dug + 1]
end

return Relics
