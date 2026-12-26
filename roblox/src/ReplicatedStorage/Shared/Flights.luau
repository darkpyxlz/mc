--!strict
-- Flight plans: a way to play, picked before flying to a planet. Each one makes something
-- easier and something harder until the next launch. Launching with a plan for the first
-- time on a planet earns a medal, so every planet can be played in many different ways.
--
-- Everything is a multiplier (1 = no change):
--   sell, parts (rocket), speed (machines), power, contract, cores (Star Cores)
--   surge = how fast Surge charges and how long it lasts    stars = falling stars
--   land = the highest land level that can be bought

export type Flight = {
	id: string,
	name: string,
	icon: string,
	color: number,
	good: string,
	bad: string,
	launches: number, -- rockets to launch before it can be picked
	record: boolean?, -- needs a time to beat
	sell: number?,
	parts: number?,
	speed: number?,
	power: number?,
	contract: number?,
	cores: number?,
	surge: number?,
	stars: number?,
	land: number?,
	order: number,
}

local list: { any } = {
	{
		id = "classic", name = "Straight Ahead", icon = "🧭", color = 0x5CC8FF, launches = 0,
		good = "The normal way to play.", bad = "No surprises.",
	},
	{
		id = "trade", name = "Trade Route", icon = "💰", color = 0xFFC83D, launches = 1,
		good = "Everything sells for 50% more.", bad = "The rocket needs 50% more parts.",
		sell = 1.5, parts = 1.5, cores = 1.1,
	},
	{
		id = "paper", name = "Paper Rocket", icon = "✈️", color = 0xE8EEF7, launches = 1,
		good = "The rocket needs 40% fewer parts.", bad = "Everything sells for 25% less.",
		sell = 0.75, parts = 0.6,
	},
	{
		id = "storm", name = "Storm Season", icon = "🌩️", color = 0x9AB8FF, launches = 2,
		good = "Surge charges twice as fast and lasts twice as long.", bad = "Machines run 15% slower.",
		surge = 2, speed = 0.85, cores = 1.2,
	},
	{
		id = "stars", name = "Falling Sky", icon = "🌠", color = 0xFF9A5C, launches = 2,
		good = "Twice as many falling stars, worth twice as much.", bad = "Everything sells for 20% less.",
		stars = 2, sell = 0.8, cores = 1.2,
	},
	{
		id = "deals", name = "Handshake", icon = "🤝", color = 0x7CFFB2, launches = 3,
		good = "Contracts pay 2.5 times as much.", bad = "Everything else sells for 35% less.",
		contract = 2.5, sell = 0.65, cores = 1.25,
	},
	{
		id = "dark", name = "Lights Out", icon = "🌑", color = 0x8F7BFF, launches = 4,
		good = "35% more Star Cores.", bad = "Generators make half as much power.",
		power = 0.5, cores = 1.35,
	},
	{
		id = "tiny", name = "Tiny Island", icon = "🏝️", color = 0x57C84D, launches = 5,
		good = "50% more Star Cores.", bad = "Your island stops growing at land level 3.",
		land = 3, cores = 1.5,
	},
	{
		id = "race", name = "Against the Clock", icon = "⏱️", color = 0xFF5C5C, launches = 3, record = true,
		good = "Beat your best time here for 75% more Star Cores.", bad = "Too slow? Then it is a normal launch.",
		cores = 1.75,
	},
}

local Flights = {}
Flights.list = {} :: { Flight }
Flights.byId = {} :: { [string]: Flight }
for order, raw in list do
	raw.order = order
	table.insert(Flights.list, raw)
	Flights.byId[raw.id] = raw
end

Flights.MEDAL_FLUX = 15

-- the plan of the current run. p = profile on the server, or the client's copy of it
function Flights.of(p: any): Flight
	return Flights.byId[p.flight] or Flights.byId.classic
end

-- Why a plan cannot be picked for this planet yet, or nil when it can.
function Flights.locked(p: any, flight: Flight, planet: number): string?
	if p.stats.launches < flight.launches then
		return `Launch {flight.launches} rockets to unlock`
	elseif flight.record and (p.records[planet] or 0) <= 0 then
		return "Set a time on this planet first"
	end
	return nil
end

-- What the Star Cores of a launch are multiplied by. seconds = played on this planet so far.
function Flights.cores(p: any, seconds: number): number
	local flight = Flights.of(p)
	if flight.record and seconds >= (p.records[p.planet] or 0) then
		return 1
	end
	return flight.cores or 1
end

function Flights.medal(flight: string, planet: number): string
	return `{flight}_{planet}`
end

function Flights.medals(p: any): number
	local n = 0
	for _ in p.medals do
		n += 1
	end
	return n
end

return Flights
