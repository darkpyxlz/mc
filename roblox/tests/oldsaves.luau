--!nocheck
-- Progress must survive every update. tests/saves/version1.json holds the saves of seven
-- players, made by really playing the first version of the game. They come back two days later
-- to this version, look at every window, play on, leave and join again.
-- lune run tests/oldsaves.luau [loud]
local Engine = require("./engine/engine")
local fs = require("@lune/fs")
local process = require("@lune/process")
local serde = require("@lune/serde")
Engine.quiet = process.args[1] ~= "loud"

local CLIENT = "src/StarterPlayer/StarterPlayerScripts/Client/"
local passed, failed, reported = 0, 0, 0
local function check(name, ok, info)
	if ok then
		passed += 1
	else
		failed += 1
		print(`FAILED {name}: {info}`)
	end
	while reported < #Engine.errors do
		reported += 1
		failed += 1
		print(`ERROR before "{name}": {string.sub(tostring(Engine.errors[reported]), 1, 700)}`)
	end
end

local cloud = Engine.cloud()
for name, store in serde.decode("json", fs.readFile("tests/saves/version1.json")).stores do
	cloud.stores[name] = store
end
local saves = cloud.stores.StarliftFactory_v1
local function saved(id)
	return serde.decode("json", saves[`player_{id}`]).profile
end

-- numbers that only go up while somebody plays
local GROWS = {
	credits = true, flux = true, xp = true, level = true, lastSeen = true, contractId = true, stats = true, run = true, seen = true,
	quests = true, surge = true, got = true, stock = true,
}
-- things that change by themselves: today's presents, timers, the income at this moment. The
-- factory is compared by counting its buildings.
local CHANGES = { offers = true, offline = true, layout = true, plan = true, rate = true, offerTimer = true, gifts = true, boost = true }

-- everything of the old save that is not in the new one, as a list of texts
local function lost(old, new, path, grows, out)
	for key, value in old do
		local where, other = `{path}{key}`, new[key]
		local up = grows or GROWS[key]
		if CHANGES[key] then
			continue
		elseif type(value) == "table" then
			if type(other) ~= "table" then
				table.insert(out, `{where} is gone`)
			else
				lost(value, other, `{where}.`, up, out)
			end
		elseif value ~= other and not (up and type(value) == "number" and type(other) == "number" and other >= value - 1e-6) then
			table.insert(out, `{where}: {value} -> {other}`)
		end
	end
	return out
end

local WINDOWS = {
	"shop", "rewards", "research", "contracts", "core", "rocket", "galaxy", "stats", "codex", "blueprints", "players", "settings", "help",
	"more", "today", "explore",
}
local before = {}
for id = 1, 7 do
	before[id] = saved(id)
end
local server = Engine.server(cloud, { studio = true })
server.offset = 2 * 86400
server:start("src/ServerScriptService/Server/Main.server.luau")
local Factory = server.require("src/ReplicatedStorage/Shared/Factory.luau")

local function tasksOf(profile)
	return if profile.level >= 3 then 3 else 0 -- they open at level 3
end

local NAMES = { "Newcomer", "Builder", "Pilot", "Veteran", "Traveller", "Drones", "Scientist" }
for id, name in NAMES do
	local old = before[id]
	local client = server:join({ id = id, name = name, width = 1280, height = 720 })
	client.offset = server.offset
	Engine.run(4, 1 / 15)
	local State = client.require(CLIENT .. "State.luau")
	local Windows = client.require(CLIENT .. "UI/Windows.luau")
	local me = State.me
	check(`{name} is back`, me ~= nil and me.planet == old.planet and me.galaxy == old.galaxy and me.level >= old.level, me and me.planet)
	check(`{name} still has the money`, me.credits >= old.credits - 1 and me.flux >= old.flux and me.cores == old.cores, `{old.credits} -> {me.credits}, {old.flux} -> {me.flux}`)
	local shown = #State.mine().factory.list
	check(`the factory of {name} stands`, shown >= #Factory.decode(old.layout), `{#Factory.decode(old.layout)} -> {shown}`)
	local opened = 0
	for _, key in WINDOWS do
		Windows.close()
		Windows.open(key)
		Engine.run(0.25, 1 / 10)
		if Windows.current == key then
			opened += 1
		end
	end
	Windows.close()
	check(`{name} looks at every window`, opened == #WINDOWS, `{opened} of {#WINDOWS}`)
	server:leave(client.player)
	Engine.run(3, 1 / 10)
	local new = saved(id)
	local gone = lost(old, new, "", false, {})
	check(`nothing of {name} is lost`, #gone == 0, table.concat(gone, " | "))
	check(`{name} got the new parts of the game`, #new.tasks.list == tasksOf(new) and new.flight == "classic" and new.voyage.ly >= 0, #new.tasks.list)
end

-- the next day they play on, now without the interface
server.offset += 86400
for id, name in NAMES do
	local old = before[id]
	local client = server:join({ id = id, name = name, client = false })
	local remotes = client.service("ReplicatedStorage").Remotes
	remotes.Push.OnClientEvent:Connect(function() end)
	local function ask(...)
		local args = table.pack(...)
		local out
		Engine.task.spawn(function()
			out = table.pack(remotes.Request:InvokeServer(table.unpack(args, 1, args.n)))
		end)
		Engine.run(1, 1 / 10)
		assert(out, "no answer")
		return out[1], out[2]
	end
	local ok, hello = ask("hello")
	check(`{name} comes a second time`, ok and hello.me.planet == old.planet and #hello.me.tasks.list == tasksOf(hello.me), ok)
	local gone = lost(old, saved(id), "", false, {})
	check(`still nothing of {name} is lost`, #gone == 0, table.concat(gone, " | "))
	if name == "Pilot" then
		local why
		ok, why = ask("travel", 2, "trade")
		check("a rocket that was already launched takes the pilot on, with a flight plan", ok, why)
	elseif name == "Drones" then
		ask("cheat", "pass", "builder_drones")
		ask("cheat", "credits")
		Engine.run(10, 1 / 10)
	elseif name == "Builder" then
		ask("cheat", "parts")
		ok = ask("launch")
		for _ = 1, 12 do
			if not ok then
				ask("cheat", "parts")
				ok = ask("launch")
			end
		end
		check("the builder can finish the rocket and launch it", ok, "no")
	end
	server:leave(client.player)
	Engine.run(3, 1 / 10)
	local new = saved(id)
	if name == "Pilot" then
		check("on the second planet", new.planet == 2 and new.flight == "trade", new.planet)
	elseif name == "Drones" then
		local had, has = #Factory.decode(old.layout), #Factory.decode(new.layout)
		check("the drones go on building", has > had + 20, `{had} -> {has}`)
	end
end
print(`{passed} passed, {failed} failed`)
if failed > 0 then
	process.exit(1)
end
