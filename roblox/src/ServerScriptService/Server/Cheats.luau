--!strict
-- Test tools. The server only listens to these inside Roblox Studio, never in the real game.

local Config = require("@game/ReplicatedStorage/Shared/Config")
local Demo = require("@game/ReplicatedStorage/Shared/Demo")
local Economy = require("@game/ReplicatedStorage/Shared/Economy")
local Planets = require("@game/ReplicatedStorage/Shared/Planets")
local Research = require("@game/ReplicatedStorage/Shared/Research")
local Rules = require("@game/ReplicatedStorage/Shared/Rules")
local Session = require("@game/ServerScriptService/Server/Session")

local Cheats = {}

function Cheats.run(s: Session.Session, name: any, value: any): (boolean, any)
	local profile = s.profile
	if name == "credits" then
		s:addCredits(1e6 * Economy.planetCost(profile.planet, profile.galaxy))
	elseif name == "flux" then
		s:give({ flux = 1000 }, true)
	elseif name == "cores" then
		profile.cores += 50
		s.dirty.cores = true
	elseif name == "level" then
		s:addXp(5000)
	elseif name == "surge" then
		s:charge(100)
	elseif name == "research" then
		-- finishes everything up to this planet
		for _, node in Research.list do
			if node.tier <= profile.planet then
				profile.research[node.id] = true
			end
		end
		profile.project = nil
		s.dirty.research = true
		s:applyBonuses()
	elseif name == "parts" then
		-- delivers everything the Core is waiting for
		for item, n in Rules.wants(profile) do
			if n > 0 then
				s:receive(item, n)
			end
		end
	elseif name == "planet" then
		profile.best = #Planets.list
		profile.rocket.launched = true
		s:travel(value)
		return true, "plot"
	elseif name == "skip" then
		-- ten minutes in a blink
		for _ = 1, 10 * 60 do
			s:tick(1)
		end
	elseif name == "demo" then
		-- a finished factory, to test how the game runs when it is busy
		Cheats.run(s, "research")
		profile.land = math.max(profile.land, Demo.land)
		profile.layout = Demo.layout
		s.factory:setLand(profile.land)
		for _, entity in table.clone(s.factory.list) do
			s.factory:remove(entity.id)
		end
		s.factory:load(Demo.layout)
		s:applyBonuses()
		s.undo, s.changes = {}, {}
		s.dirty.land = true
		return true, "plot"
	elseif name == "pass" then
		if Config.passes[value] then
			s:setPass(value, not s.passes[value])
		end
	elseif name == "product" then
		if Config.products[value] then
			local _, reward = s:grantProduct(value)
			s:tell("bought", { product = value, reward = reward })
		end
	elseif name == "day" then
		profile.daily.day = 0
		s.dirty.rewards = true
	elseif name == "gifts" then
		profile.gifts.seconds += 30 * 60
		s.dirty.rewards = true
	elseif name == "offline" then
		profile.away = 3 * 3600
		s.dirty.offline = true
	else
		return false, "Unknown test tool"
	end
	return true, nil
end

return Cheats
