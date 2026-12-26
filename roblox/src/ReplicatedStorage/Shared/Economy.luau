--!strict
-- Every price and multiplier in one place, used by the server (to charge) and the client
-- (to show). The server always decides; the client only displays.

local Buildings = require("./Buildings")
local Items = require("./Items")
local Perks = require("./Perks")
local Planets = require("./Planets")
local Research = require("./Research")

local Economy = {}

Economy.GALAXY_PRICE = 30000
Economy.GALAXY_COST = 24000
Economy.GALAXY_MAX = 55 -- prices stop growing here, before numbers get too big for a computer
Economy.UPLINK_STEP = 0.08
Economy.UPLINK_MAX = 50
Economy.LAND_COST = { 0, 2000, 18000, 150000, 1200000, 6000000 } -- to reach that level

type Owned = { [string]: number }

function Economy.planetPrice(planet: number, galaxy: number): number
	return Planets.list[planet].price * Economy.GALAXY_PRICE ^ math.min(galaxy, Economy.GALAXY_MAX)
end

function Economy.planetCost(planet: number, galaxy: number): number
	return Planets.list[planet].cost * Economy.GALAXY_COST ^ math.min(galaxy, Economy.GALAXY_MAX)
end

-- what one item sells for before bonuses
function Economy.itemPrice(item: string, planet: number, galaxy: number): number
	return Items.byId[item].price * Economy.planetPrice(planet, galaxy)
end

local function round(n: number): number
	if n < 100 then
		return math.max(1, math.floor(n + 0.5))
	end
	local step = 10 ^ (math.floor(math.log10(n)) - 2)
	return math.floor(n / step + 0.5) * step
end
Economy.round = round

function Economy.buildCost(id: string, mk: number, planet: number, galaxy: number, perks: Owned): number
	local def = Buildings.byId[id]
	if def.cost == 0 then
		return 0
	end
	local cut = 1 - Perks.value(perks, "builder") / 100
	return round(Buildings.totalCost(def, mk) * Economy.planetCost(planet, galaxy) * cut)
end

function Economy.upgradeCost(id: string, toMk: number, planet: number, galaxy: number, perks: Owned): number
	return Economy.buildCost(id, toMk, planet, galaxy, perks) - Economy.buildCost(id, toMk - 1, planet, galaxy, perks)
end

function Economy.landCost(toLevel: number, planet: number, galaxy: number): number
	return round((Economy.LAND_COST[toLevel] or math.huge) * Economy.planetCost(planet, galaxy))
end

function Economy.uplinkCost(level: number, planet: number, galaxy: number): number
	return round(400 * 1.6 ^ level * Economy.planetCost(planet, galaxy))
end

function Economy.researchCost(node: Research.Node, galaxy: number, perks: Owned): number
	local cut = 1 - Perks.value(perks, "scholar") / 100
	return round(node.cost * Economy.planetCost(node.tier, galaxy) * cut)
end

function Economy.researchItems(node: Research.Node, perks: Owned): { [string]: number }
	local cut = 1 - Perks.value(perks, "scholar") / 100
	local out = {}
	for id, n in node.items do
		out[id] = math.max(1, math.ceil(n * cut))
	end
	return out
end

-- Rocket parts for each stage. Every launch from the same planet needs 30% more.
-- parts = what the flight plan multiplies them by
function Economy.rocketNeeds(planet: number, launches: number, galaxy: number, perks: Owned, parts: number?): { { [string]: number } }
	local scale = (1 + 0.3 * launches) * (1 + 0.5 * galaxy) * (1 - Perks.value(perks, "rocketeer") / 100) * (parts or 1)
	local out = {}
	for i, stage in Planets.list[planet].rocket.stages do
		local needs = {}
		for id, n in stage.items do
			needs[id] = math.max(1, math.ceil(n * scale - 1e-6))
		end
		out[i] = needs
	end
	return out
end

-- Star Cores for launching from this planet
function Economy.coreReward(planet: number, launches: number, galaxy: number, perks: Owned): number
	local base = Planets.list[planet].cores * (1 + 0.25 * launches) * (1 + galaxy)
	return math.floor(base * (1 + Perks.value(perks, "cores") / 100) + 0.5)
end

function Economy.startCredits(planet: number, galaxy: number, perks: Owned): number
	return round(
		Planets.list[planet].start
			* Economy.GALAXY_COST ^ math.min(galaxy, Economy.GALAXY_MAX)
			* (1 + Perks.value(perks, "headstart") / 100)
	)
end

-- What so many minutes of income are worth. Somebody without an income yet gets a little anyway.
function Economy.minutes(n: number, rate: number, planet: number, galaxy: number): number
	local least = Economy.startCredits(planet, galaxy, {}) / 5
	return Economy.round(math.max(rate * 60, least) * n)
end

return Economy
