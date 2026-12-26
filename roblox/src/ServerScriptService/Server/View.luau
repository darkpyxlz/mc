--!strict
-- What a player's own device needs to know about their progress. The profile is split into
-- parts, and only parts that changed are sent. false stands for "nothing" (nil is lost in sending).

local Factory = require("@game/ReplicatedStorage/Shared/Factory")
local Explore = require("@game/ServerScriptService/Server/Explore")
local Session = require("@game/ServerScriptService/Server/Session")

type Session = Session.Session

local View = {}

local parts: { [string]: (Session) -> { [string]: any } } = {
	credits = function(s)
		return { credits = s.profile.credits, income = s.income, rate = s.profile.rate }
	end,
	flux = function(s)
		return { flux = s.profile.flux }
	end,
	cores = function(s)
		return { cores = s.profile.cores, coresEver = s.profile.coresEver }
	end,
	level = function(s)
		return { level = s.profile.level, xp = s.profile.xp }
	end,
	boost = function(s)
		return { boost = s.profile.boost }
	end,
	stock = function(s)
		return { stock = s.profile.stock, keep = s.profile.keep }
	end,
	land = function(s)
		return { land = s.profile.land, uplink = s.profile.uplink }
	end,
	research = function(s)
		return { research = s.profile.research, project = s.profile.project or false }
	end,
	rocket = function(s)
		return { rocket = s.profile.rocket }
	end,
	contracts = function(s)
		return {
			contracts = s.profile.contracts,
			offers = s.profile.offers,
			offerTimer = s.profile.offerTimer,
			contractSlots = s:contractSlots(),
			contractsOpen = s:contractsOpen(),
		}
	end,
	stats = function(s)
		return {
			stats = s.profile.stats,
			achievements = s.profile.achievements,
			runSeconds = s.profile.run.seconds,
			runEarned = s.profile.run.earned,
		}
	end,
	quest = function(s)
		local quest = s:quest()
		return { quests = s.profile.quests, questValue = if quest then s:questProgress(quest) else 0 }
	end,
	travel = function(s)
		return {
			planet = s.profile.planet,
			galaxy = s.profile.galaxy,
			best = s.profile.best,
			launches = s.profile.launches,
			flight = s.profile.flight,
			medals = s.profile.medals,
			records = s.profile.records,
		}
	end,
	blueprints = function(s)
		return {
			blueprints = s.profile.blueprints,
			blueprintSlots = s:blueprintSlots(),
			canRebuild = s.profile.last[tostring(s.profile.planet)] ~= nil,
		}
	end,
	cosmetics = function(s)
		return { owned = s.profile.owned, equipped = s.profile.equipped }
	end,
	perks = function(s)
		return { perks = s.profile.perks }
	end,
	surge = function(s)
		return { surge = s.profile.surge, surgeLeft = s.surgeLeft }
	end,
	hot = function(s)
		return { hot = if s.hot then { item = s.hot.item, left = s.hot.left } else false }
	end,
	rewards = function(s)
		return {
			daily = s.profile.daily,
			dailyReady = s:dailyReady(),
			gifts = s.profile.gifts,
		}
	end,
	offline = function(s)
		return { offline = s:offlineOffer() or false, back = s.profile.back }
	end,
	tasks = function(s)
		return { tasks = s.profile.tasks, weekly = s.profile.weekly }
	end,
	voyage = function(s)
		return { voyage = s.profile.voyage }
	end,
	relics = function(s)
		return { relics = s.profile.relics, dig = s.profile.dig }
	end,
	scouts = function(s)
		return { scouts = s.profile.scouts, scoutOffers = Explore.offers(s :: any) }
	end,
	hearts = function(s)
		return { given = s.profile.given }
	end,
	shop = function(s)
		return { passes = s.passes, bought = s.profile.bought }
	end,
	plan = function(s)
		return { planLeft = if s.profile.plan then #Factory.decode(s.profile.plan) else 0 }
	end,
	seen = function(s)
		return { seen = s.profile.seen }
	end,
	settings = function(s)
		return { settings = s.profile.settings }
	end,
}

-- seconds between two sends of the same part
local EVERY: { [string]: number } = {
	credits = 0.2, stats = 2, seen = 2, stock = 1, level = 0.5, surge = 0.5, plan = 1, tasks = 0.7,
}

function View.all(session: Session): { [string]: any }
	local out = {}
	for _, make in parts do
		for key, value in make(session) do
			out[key] = value
		end
	end
	return out
end

-- Collects the parts that changed, or nil when there is nothing to send yet.
-- atOnce = the player pressed a button and wants to see what it did, so do not wait
function View.changed(session: Session, sentAt: { [string]: number }, now: number, atOnce: boolean?): { [string]: any }?
	local out: { [string]: any }? = nil
	for key in table.clone(session.dirty) do
		local make = parts[key]
		if not make then
			session.dirty[key] = nil
		elseif atOnce or now - (sentAt[key] or 0) >= (EVERY[key] or 0.4) then
			sentAt[key] = now
			session.dirty[key] = nil
			local into: { [string]: any } = out or {}
			for name, value in make(session) do
				into[name] = value
			end
			out = into
		end
	end
	return out
end

return View
