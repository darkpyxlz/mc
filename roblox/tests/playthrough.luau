--!nocheck
-- Plays the whole game with the bot and prints how long every planet takes.
-- lune run tests/playthrough.luau [seconds per action] [launches] [seed] [print]
local process = require("@lune/process")
local Session = require("@game/ServerScriptService/Server/Session")
local Format = require("@game/ReplicatedStorage/Shared/Format")
local Planets = require("@game/ReplicatedStorage/Shared/Planets")
local Bot = require("./bot")

local pace = tonumber(process.args[1]) or 3
local launches = tonumber(process.args[2]) or 5
local seed = tonumber(process.args[3]) or 1
local clock = 1.7e9
local rng = Random and Random.new(seed)
math.randomseed(seed)
local events = {}
local env = {
	now = function() return clock end,
	random = function() return math.random() end,
	notify = function(kind, data) table.insert(events, { clock, kind, data }) end,
}
local session = Session.new(Session.newProfile(clock), env)
local bot = Bot.new(session, { pace = pace, stopAfter = launches, print = process.args[4] == "print", verbose = process.args[4] == "print" })
local start = os.clock()
local next_ = 0
local limit = (tonumber(process.args[5]) or 1800) * 60
while not bot.finished and bot.time < limit do
	for _ = 1, 4 do
		session:tick(0.25)
	end
	clock += 1
	bot:second()
	if bot.time >= next_ then
		next_ += if process.args[4] == "print" then 300 else 1800
		local q = session:quest()
		bot:say(string.format("-- %s  bank %s  income %s/s (model %s)  land %d uplink %d  buildings %d  quest %s  lvl %d", Planets.list[session.profile.planet].name,
			Format.credits(session.profile.credits), Format.credits(session.income), Format.credits(bot.income or 0), session.profile.land, session.profile.uplink, #session.factory.list, q and q.id or "-", session.profile.level))
	end
	if os.clock() - start > (tonumber(process.args[6]) or 50) then
		print("stopped: out of time")
		break
	end
end
if process.args[4] ~= "print" then
	for _, line in bot.log do
		if string.find(line, "LAUNCH") then print(line) end
	end
end
print(string.format("pace %g seed %d: %d launches in %s of play, level %d, flux %d, fails %d, ran in %.0f s", pace, seed, #bot.marks, Format.time(bot.time), session.profile.level, session.profile.flux, bot.fails or 0, os.clock() - start))
