--!nocheck
-- Lets the test bot play the first planet and writes its factory to Shared/Demo.luau, for
-- the "Demo factory" cheat and for pictures.
-- lune run tools/demo.luau [planet] [part of the rocket that should be done, 0 to 5] [file]
local fs = require("@lune/fs")
local process = require("@lune/process")
local Session = require("@game/ServerScriptService/Server/Session")
local Research = require("@game/ReplicatedStorage/Shared/Research")
local Economy = require("@game/ReplicatedStorage/Shared/Economy")
local Planets = require("@game/ReplicatedStorage/Shared/Planets")
local Bot = require("../tests/bot")
local planet, stages = tonumber(process.args[1] or "1"), tonumber(process.args[2] or "4")
local file = process.args[3] or "src/ReplicatedStorage/Shared/Demo.luau"
local clock = 1.7e9
math.randomseed(planet)
local env = { now = function() return clock end, random = math.random, notify = function() end }
local profile = Session.newProfile(clock)
for _, node in Research.list do
	if node.tier < planet then
		profile.research[node.id] = true
	end
end
profile.planet, profile.best, profile.level = planet, planet, 1 + planet * 8
for i = 1, planet - 1 do
	profile.cores += Planets.list[i].cores
end
local s = Session.new(profile, env)
local bot = Bot.new(s, { pace = 3, stopAfter = 1 })
bot:spendCores()
s.profile.credits = if planet == 1 then Planets.list[1].start else Economy.startCredits(planet, 0, profile.perks)
local start, best, most = os.clock(), nil, 0
while not bot.finished and os.clock() - start < 50 and s:stagesDone() < stages do
	for _ = 1, 4 do
		s:tick(0.25)
	end
	clock += 1
	bot:second()
	if #s.factory.list > most then
		most = #s.factory.list
		best = s.factory:encode()
	end
end
local layout = if #s.factory.list > most * 0.9 then s.factory:encode() else best
fs.writeFile(file, `--!strict\n-- A finished factory, made by the test bot (tools/demo.luau). Used by the "Demo factory" cheat.\nreturn \{ planet = {planet}, land = {profile.land}, layout = "{layout}" }\n`)
print(`{#s.factory.list} buildings, land {profile.land}, {s:stagesDone()} stages, minute {math.floor(bot.time / 60)}, {#layout} characters`)
