--!strict
-- The voyage: a free road of rewards that starts again every four weeks. Light-years come
-- from daily and weekly tasks, launches and helping others. There is nothing to buy here,
-- light-years count double in the last week, and stops that were reached but not collected
-- are paid out at the end. Each theme comes back later, so no look is gone for ever.

local Calendar = require("./Calendar")

export type Theme = { id: string, name: string, icon: string, color: number, color2: number, text: string }

local Voyage = {}

Voyage.STEP = 250 -- light-years between two stops
Voyage.DOUBLE_DAYS = 7 -- at the end of a voyage

Voyage.themes = {
	{ id = "comet", name = "Comet Trail", icon = "☄️", color = 0x6FE3FF, color2 = 0xFFFFFF, text = "Follow the ice comets home." },
	{ id = "ember", name = "Ember Road", icon = "🔥", color = 0xFF6A2B, color2 = 0xFFD84A, text = "Past the stars that never cool down." },
	{ id = "tide", name = "Crystal Tide", icon = "🔮", color = 0x4FFFD2, color2 = 0xB79BFF, text = "Where the moons are made of glass." },
	{ id = "bloom", name = "Star Garden", icon = "🌸", color = 0xFF8FD0, color2 = 0xB6FF7A, text = "Somebody planted flowers out here." },
} :: { Theme }

-- What waits at each stop. look = a kind of cosmetic in the theme of this voyage.
Voyage.stops = {
	{ flux = 15 },
	{ minutes = 10 },
	{ boost = 15 },
	{ relic = "choir" },
	{ look = "laser" },
	{ flux = 20 },
	{ minutes = 15 },
	{ relic = "choir" },
	{ boost = 20 },
	{ look = "belt" },
	{ flux = 25 },
	{ relic = "choir" },
	{ minutes = 20 },
	{ boost = 30 },
	{ look = "flame" },
	{ flux = 40 },
	{ relic = "choir" },
	{ minutes = 30 },
	{ boost = 45 },
	{ look = "aura", flux = 75 },
} :: { any }

function Voyage.theme(number: number): Theme
	return Voyage.themes[number % #Voyage.themes + 1]
end

-- 2 in the last week, so that everybody can catch up
function Voyage.mult(day: number): number
	return if Calendar.voyageDay(day) >= Calendar.VOYAGE_DAYS - Voyage.DOUBLE_DAYS then 2 else 1
end

-- how many stops these light-years have reached
function Voyage.reached(ly: number): number
	return math.min(#Voyage.stops, ly // Voyage.STEP)
end

-- The reward of a stop, with the look filled in: "belt_comet" and so on.
-- Somebody who already has the look gets Flux instead.
function Voyage.reward(number: number, stop: number, owned: { [string]: boolean }): any
	local reward = table.clone(Voyage.stops[stop])
	if reward.look then
		local id = `{reward.look}_{Voyage.theme(number).id}`
		reward.look = nil
		if owned[id] then
			reward.flux = (reward.flux or 0) + 50
		else
			reward.cosmetic = id
		end
	end
	return reward
end

return Voyage
