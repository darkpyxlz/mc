--!strict
-- Scout ships: they fly off with supplies from the factory and come back with cargo, also
-- while the player is away. A ship that is back waits for as long as it takes, and what it
-- brings is shown before it leaves.

local Relics = require("./Relics")

export type Trip = {
	id: string,
	name: string,
	icon: string,
	color: number,
	seconds: number,
	load: number, -- supplies, in seconds of production
	reward: any, -- like every reward: minutes (of income), flux, relic
	xp: number,
	text: string,
	reports: { string }, -- what the crew says when it is back
}

export type Ship = { name: string, launches: number } -- rockets to launch before it joins

local Scouts = {}

Scouts.LEVEL = 6

Scouts.ships = {
	{ name = "Wren", launches = 0 },
	{ name = "Swift", launches = 1 },
	{ name = "Magpie", launches = 8 },
} :: { Ship }

Scouts.trips = {
	{
		id = "belt", name = "Asteroid Belt", icon = "☄️", color = 0xFFB07A, seconds = 5 * 60, load = 15, xp = 20,
		reward = { minutes = 1 },
		text = "A quick hop around the block.",
		reports = {
			"Dodged 214 rocks. Hit one. It was a small one.",
			"We raced a comet. The comet won.",
			"Found a rock shaped like a potato. We kept it.",
			"Nothing scary out there today. Just very pretty.",
		},
	},
	{
		id = "station", name = "Silent Station", icon = "🛰️", color = 0x7FC4FF, seconds = 30 * 60, load = 30, xp = 40,
		reward = { minutes = 4, flux = 2 },
		text = "An old space station. The lights are still on.",
		reports = {
			"The coffee machine still works. The coffee does not.",
			"Somebody left a chess game. We made one move.",
			"The station said hello. Politely, too.",
			"We fixed a door and it said thank you.",
		},
	},
	{
		id = "nebula", name = "Candy Nebula", icon = "🌌", color = 0xFF8FD0, seconds = 2 * 3600, load = 45, xp = 80,
		reward = { minutes = 12, flux = 5 },
		text = "Pink clouds as far as you can see.",
		reports = {
			"It does not taste like candy. Do not ask how we know.",
			"The whole ship is pink now. We like it.",
			"A star was born. We sang happy birthday.",
			"We got lost for an hour. Best hour of the trip.",
		},
	},
	{
		id = "edge", name = "Edge of the Map", icon = "🔭", color = 0xB79BFF, seconds = 8 * 3600, load = 60, xp = 150,
		reward = { minutes = 30, flux = 10, relic = "scout" },
		text = "Nobody has drawn this part yet. Good for a long night.",
		reports = {
			"The map ends here. We drew a little more of it.",
			"We found an old ship. Its crew left us a note: good luck!",
			"There is another edge behind the edge.",
			"So quiet that we could hear the stars.",
		},
	},
} :: { Trip }

Scouts.byId = {} :: { [string]: Trip }
for _, trip in Scouts.trips do
	Scouts.byId[trip.id] = trip
end

-- how long a trip takes with the relics of the Lost Fleet
function Scouts.seconds(trip: Trip, relics: any): number
	return math.floor(trip.seconds * (1 - Relics.bonus(relics, "scout") / 100))
end

-- What a ship is doing: "free", "loading", "away" or "home" (waiting to be unloaded).
function Scouts.state(ship: any, now: number): string
	if ship.to == "" then
		return "free"
	elseif ship.back == 0 then
		return "loading"
	end
	return if ship.back > now then "away" else "home"
end

-- how many ships somebody with this many launches has
function Scouts.count(launches: number): number
	local n = 0
	for _, ship in Scouts.ships do
		if launches >= ship.launches then
			n += 1
		end
	end
	return n
end

return Scouts
