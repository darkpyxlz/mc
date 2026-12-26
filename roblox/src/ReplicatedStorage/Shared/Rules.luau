--!strict
-- Questions about a player's progress that the server (to decide) and the client (to show)
-- both ask. p is the player's profile on the server, or the copy of it on the client.

local Buildings = require("./Buildings")
local Economy = require("./Economy")
local Flights = require("./Flights")
local Grid = require("./Grid")
local Perks = require("./Perks")
local Planets = require("./Planets")
local Relics = require("./Relics")
local Research = require("./Research")
local Scouts = require("./Scouts")
local Tasks = require("./Tasks")
local Voyage = require("./Voyage")

local Rules = {}

Rules.CONTRACT_LEVEL = 5 -- the contract board opens at this level
local SURGE_SECONDS = 20

-- how long a Surge lasts
function Rules.surgeSeconds(p: any): number
	local seconds = SURGE_SECONDS + Perks.value(p.perks, "surge") + Relics.bonus(p.relics, "surge")
	return seconds * (Flights.of(p).surge or 1)
end

-- The next land level that can be bought, or nil and why not.
function Rules.nextLand(p: any, megaIsland: boolean): (number?, string?)
	local nextLevel = p.land + 1
	if nextLevel > #Grid.LAND then
		return nil, "Your island is as big as it gets"
	elseif nextLevel > (Flights.of(p).land or #Grid.LAND) then
		return nil, `Your flight plan is {Flights.of(p).name}`
	elseif nextLevel == #Grid.LAND and not megaIsland then
		return nil, "Needs the Mega Island pass"
	end
	return nextLevel, nil
end

-- Gives a factory the bonuses of its owner: perks, research, relics and the flight plan.
-- eventPower = what the event that is running multiplies power by
function Rules.tune(factory: any, p: any, eventPower: number)
	local flight = Flights.of(p)
	local function plus(kind: string): number
		return (1 + Perks.value(p.perks, kind) / 100) * (1 + Relics.bonus(p.relics, kind) / 100)
	end
	factory.speedMult = plus("speed") * (flight.speed or 1)
	factory.drillMult = plus("drill") * (1 + Research.bonus(p.research, "drill"))
	factory.powerMult = plus("power") * (flight.power or 1) * eventPower
	factory:refresh()
end

function Rules.rocketNeeds(p: any): { { [string]: number } }
	return Economy.rocketNeeds(p.planet, p.launches[p.planet], p.galaxy, p.perks, Flights.of(p).parts)
end

-- Star Cores for launching now. seconds = played on this planet so far.
function Rules.coreReward(p: any, seconds: number): number
	local cores = Economy.coreReward(p.planet, p.launches[p.planet], p.galaxy, p.perks)
	return math.floor(cores * Flights.cores(p, seconds) + 0.5)
end

-- How many finished tasks, bonuses and stops of the voyage wait to be collected.
function Rules.waiting(p: any): number
	local n = Voyage.reached(p.voyage.ly) - p.voyage.claimed
	for _, state in { p.tasks, p.weekly } do
		local open = 0
		for _, task in state.list do
			if not task.claimed then
				open += 1
				if task.got >= task.goal then
					n += 1
				end
			end
		end
		if #state.list > 0 and open == 0 and not state.bonus then
			n += 1
		end
	end
	return n
end

-- Which buttons of the menu somebody has already met. New players start with only a few, and
-- each one comes in when it starts to matter.
function Rules.menu(p: any): { [string]: boolean }
	local quest = p.quests[1]
	local known = p.stats.launches > 0 or p.galaxy > 0 or p.planet > 1 or p.level >= 9
	return {
		more = true,
		rewards = known or p.level >= 2,
		rocket = known or quest >= 4,
		research = known or quest >= 6 or p.project ~= nil and p.project ~= false or next(p.research) ~= nil,
		today = p.level >= Tasks.LEVEL,
		shop = known or p.level >= Tasks.LEVEL,
		core = known or p.level >= 4 or quest >= 18,
		contracts = known or p.level >= Rules.CONTRACT_LEVEL or quest >= 17,
		explore = p.stats.relics > 0 or p.level >= Scouts.LEVEL,
		galaxy = known or p.rocket.launched,
	}
end

function Rules.rocketOpen(p: any): boolean
	return p.research.rocketry == true and not p.rocket.launched
end

function Rules.stagesDone(p: any): number
	local n = 0
	for _, done in p.rocket.done do
		if done then
			n += 1
		end
	end
	return n
end

function Rules.canLaunch(p: any): boolean
	return Rules.rocketOpen(p) and Rules.stagesDone(p) >= #Planets.list[p.planet].rocket.stages
end

-- everything scouts, contracts, research and the rocket are waiting for: { [item] = count }
function Rules.wants(p: any): { [string]: number }
	local out: { [string]: number } = {}
	for _, ship in p.scouts do
		if ship.to ~= "" and ship.got < ship.n then
			out[ship.item] = (out[ship.item] or 0) + ship.n - ship.got
		end
	end
	for _, contract in p.contracts do
		out[contract.item] = (out[contract.item] or 0) + contract.n - contract.got
	end
	if p.project then
		for item, n in Economy.researchItems(Research.byId[p.project.id], p.perks) do
			out[item] = (out[item] or 0) + math.max(0, n - (p.project.got[item] or 0))
		end
	end
	if Rules.rocketOpen(p) then
		for i, needs in Rules.rocketNeeds(p) do
			if not p.rocket.done[i] then
				local got = p.rocket.got[i] or {}
				for item, n in needs do
					out[item] = (out[item] or 0) + math.max(0, n - (got[item] or 0))
				end
			end
		end
	end
	return out
end

function Rules.unlocked(p: any, t: string): boolean
	local def = Buildings.byId[t]
	return def ~= nil and (def.unlock == nil or p.research[def.unlock] == true)
end

function Rules.mkOpen(p: any, mk: number): boolean
	local unlock = (Buildings.mk[mk] :: any).unlock
	return unlock == nil or p.research[unlock] == true
end

function Rules.costOf(p: any, t: string, mk: number): number
	return Economy.buildCost(t, mk, p.planet, p.galaxy, p.perks)
end

-- "done", "active", "ready", "locked" (needs other research) or "planet" (fly there first)
function Rules.researchState(p: any, id: string): string
	local node = Research.byId[id]
	if p.research[id] then
		return "done"
	elseif p.project and p.project.id == id then
		return "active"
	elseif node.tier > p.planet and p.galaxy == 0 then
		return "planet"
	end
	for _, need in node.needs do
		if not p.research[need] then
			return "locked"
		end
	end
	return "ready"
end

return Rules
