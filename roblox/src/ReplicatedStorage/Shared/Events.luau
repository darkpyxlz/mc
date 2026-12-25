--!strict
-- Things that happen to the whole server every few minutes.
-- seconds = how long, sell / power = multipliers while it runs

export type Event = {
	id: string,
	name: string,
	icon: string,
	text: string,
	color: number,
	seconds: number,
	sell: number?,
	power: number?,
	drops: number?,
}

local Events = {}

Events.list = {
	{
		id = "meteors", name = "Meteor Shower", icon = "☄️", color = 0xFF8A4C, seconds = 60, drops = 8,
		text = "Space rocks are raining down! Grab them for credits and Flux.",
	},
	{
		id = "rush", name = "Gold Rush", icon = "🤑", color = 0xFFC83D, seconds = 90, sell = 2,
		text = "Traders are paying double for everything!",
	},
	{
		id = "flare", name = "Solar Flare", icon = "🌞", color = 0xFF6A2B, seconds = 90, power = 2, sell = 1.25,
		text = "Twice the power from every generator, and everything sells for 25% more.",
	},
	{
		id = "aurora", name = "Flux Aurora", icon = "🌌", color = 0x8F7BFF, seconds = 60, drops = 6,
		text = "Flux crystals are drifting down from the sky. Catch them!",
	},
} :: { Event }

Events.byId = {} :: { [string]: Event }
for _, event in Events.list do
	Events.byId[event.id] = event
end

return Events
