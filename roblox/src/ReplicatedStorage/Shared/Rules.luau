--!strict
-- Questions about a player's progress that the server (to decide) and the client (to show)
-- both ask. p is the player's profile on the server, or the copy of it on the client.

local Buildings = require("./Buildings")
local Economy = require("./Economy")
local Planets = require("./Planets")
local Research = require("./Research")

local Rules = {}

Rules.SURGE_SECONDS = 20 -- the Storm Heart perk adds to this

function Rules.rocketNeeds(p: any): { { [string]: number } }
	return Economy.rocketNeeds(p.planet, p.launches[p.planet], p.galaxy, p.perks)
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

-- everything contracts, research and the rocket are waiting for: { [item] = count }
function Rules.wants(p: any): { [string]: number }
	local out: { [string]: number } = {}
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
