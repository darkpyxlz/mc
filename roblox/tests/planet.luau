--!nocheck
-- Plays one planet with the bot, starting with everything a player would have by then.
-- lune run tests/planet.luau [planet] [seconds per action] [minutes] [plans]
local process = require("@lune/process")
local Session = require("@game/ServerScriptService/Server/Session")
local Research = require("@game/ReplicatedStorage/Shared/Research")
local Economy = require("@game/ReplicatedStorage/Shared/Economy")
local Planets = require("@game/ReplicatedStorage/Shared/Planets")
local Format = require("@game/ReplicatedStorage/Shared/Format")
local Bot = require("./bot")
local planet = tonumber(process.args[1]) or 1
local pace = tonumber(process.args[2]) or 3
local minutes = tonumber(process.args[3]) or 120
local clock = 1.7e9
math.randomseed(tonumber(process.args[6]) or planet)
local env = { now = function() return clock end, random = math.random, notify = function() end }
local profile = Session.newProfile(clock)
for _, node in Research.list do if node.tier < planet then profile.research[node.id] = true end end
profile.planet, profile.best, profile.level = planet, planet, 1 + planet * 8
for i = 1, planet - 1 do profile.cores += Planets.list[i].cores end
local s = Session.new(profile, env)
local bot = Bot.new(s, { pace = pace, stopAfter = 1 })
bot:spendCores()
s.profile.credits = if planet == 1 then Planets.list[1].start else Economy.startCredits(planet, 0, profile.perks)
local unit = Economy.planetCost(planet, 0)
if process.args[4] == "plans" then
	local commit = bot.commit
	bot.commit = function(self, plan, why)
		local text = {}
		for _, st in plan.steps do table.insert(text, st[1] .. ":" .. tostring(st[2])) end
		self:say(`plan [{why}] cost {Format.short(plan.cost / unit)} bank {Format.short(profile.credits / unit)} income {Format.short(self.income / unit)}: {table.concat(text, " ")}`)
		return commit(self, plan, why)
	end
end
local start = os.clock()
while not bot.finished and bot.time < minutes * 60 and os.clock() - start < 45 do
	for _ = 1, 4 do s:tick(0.25) end
	clock += 1
	bot:second()
	if bot.time % 300 == 0 then
		-- money in units of the first planet, so planets can be compared
		bot:say(`-- bank {Format.short(profile.credits / unit)} income {Format.short(s.income / unit)}/s land {profile.land} uplink {profile.uplink} buildings {#s.factory.list} research {profile.stats.research} stages {s:stagesDone()} idle {bot.idle or 0} quest {profile.quests[planet]}`)
	end
end
for _, line in bot.log do print(line) end
if not bot.finished then
	print("NOT FINISHED")
	if profile.project then for k, v in Economy.researchItems(Research.byId[profile.project.id], profile.perks) do print("  research", profile.project.id, k, profile.project.got[k] or 0, "/", v, "making", math.floor((s.itemRate[k] or 0) * 100) / 100) end end
	if s:rocketOpen() then for i, stage in s:rocketNeeds() do for k, v in stage do print("  stage", i, k, profile.rocket.got[i] and profile.rocket.got[i][k] or 0, "/", v, "making", math.floor((s.itemRate[k] or 0) * 1000) / 1000) end end end
end
print(string.format("planet %d pace %g: ran in %.0f s, fails %d", planet, pace, os.clock() - start, bot.fails or 0))
if process.args[5] and process.args[5] ~= "-" then
	local model = bot:model()
	local plan = bot:newPlan(model)
	plan.allowSwitch = true
	local depth = 0
	for _, name in { "planItem", "planRaw", "planPower", "planPipes", "planLoop", "planLand", "room", "findSlot" } do
		local old = bot[name]
		bot[name] = function(self, p, a, b, c)
			depth += 1
			local got = old(self, p, a, b, c)
			print(string.rep("  ", depth), name, if type(p) == "table" then "" else p, a, b, "->", got)
			depth -= 1
			return got
		end
	end
	print(bot:planItem(plan, process.args[5], 0.5), bot:planPower(plan), plan.cost)
	for _, st in plan.steps do print("   step", st[1], st[2], st[3]) end
end
