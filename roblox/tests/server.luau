--!nocheck
-- Runs the real server script in the stand-in engine: joining, building, saving, locks,
-- purchases, events and bad requests.
-- lune run tests/server.luau
local Engine = require("./engine/engine")
local fs = require("@lune/fs")
local process = require("@lune/process")

Engine.quiet = process.args[1] ~= "loud"
local passed, failed = 0, 0
local function check(name, ok, info)
	if ok then
		passed += 1
	else
		failed += 1
		print(`FAILED {name}: {info}`)
	end
end

local MAIN = "src/ServerScriptService/Server/Main.server.luau"
local cloud = Engine.cloud()
local server = Engine.server(cloud)
-- products with made-up ids, so the shop can be tested
local Config = server.require("src/ReplicatedStorage/Shared/Config.luau")
local n = 100
for _, list in { Config.passes, Config.products, Config.badges } do
	local keys = {}
	for key in list do
		table.insert(keys, key)
	end
	table.sort(keys)
	for _, key in keys do
		n += 1
		list[key].id = n
	end
end
Config.GROUP_ID = 5
server:start(MAIN)

-- a client without scripts: the test talks to the server itself
local function join(where, id, name)
	local client = where:join({ id = id, name = name, client = false })
	client.pushed = {}
	client.remotes = client.service("ReplicatedStorage").Remotes
	client.remotes.Push.OnClientEvent:Connect(function(messages)
		for _, message in messages do
			table.insert(client.pushed, message)
		end
	end)
	function client.ask(...)
		local args = table.pack(...)
		local out
		Engine.task.spawn(function()
			out = table.pack(client.remotes.Request:InvokeServer(table.unpack(args, 1, args.n)))
		end)
		local waited = 0
		while not out and waited < 60 do
			Engine.step(1 / 30)
			waited += 1 / 30
		end
		assert(out, "no answer")
		return out[1], out[2]
	end
	function client.got(kind, sub)
		for _, message in client.pushed do
			if message[1] == kind and (sub == nil or message[2] == sub) then
				return message
			end
		end
		return nil
	end
	return client
end

cloud.friends["1_2"] = true
local a = join(server, 1, "Ada")
local ok, hello = a.ask("hello")
check("hello works", ok and hello.me.credits == 200 and hello.plot == 1 and #hello.plots == 1, tostring(hello))
check("character spawned", a.player.Character ~= nil)
Engine.run(1)
local character = a.player.Character
local Places = server.require("src/ReplicatedStorage/Shared/Places.luau")
local function onIsland(client, index)
	local spot = client.player.Character and client.player.Character:GetPivot().Position
	return spot ~= nil and (spot - Places.plot(index).Position).Magnitude < Places.ISLAND_HALF
end
check("character on the island", character and onIsland(a, 1))

-- the owner restarts the server for an update
local function said(words)
	for _, message in a.pushed do
		if message[1] == "say" and string.find(message[2], words, 1, true) then
			return true
		end
	end
	return false
end
Engine.fire(server.game, "ServerRestartScheduled", { UnixTimestamp = 1.75e9 + Engine.now + 180 }, Engine.Enum.CloseReason.DeveloperUpdate, {})
Engine.run(1)
check("players hear about a restart", said("restarts in 3 minutes") and not said("in a minute"), #a.pushed)
Engine.run(125, 0.1)
check("and once more just before", said("restarts in a minute"), #a.pushed)

local Planets = server.require("src/ReplicatedStorage/Shared/Planets.luau")
local patch = Planets.list[1].patches[1]
local before = hello.me.credits
for _ = 1, 8 do
	a.ask("mine", patch.x, patch.z)
	Engine.run(0.25)
end
Engine.run(1)
local state = nil
for _, message in a.pushed do
	if message[1] == "state" and message[2].credits then
		state = message[2]
	end
end
check("mining pays", state and state.credits > before, state and state.credits)
check("quest finished", a.got("note", "quest") ~= nil)

ok = a.ask("place", { { t = "drill", x = patch.x, y = 0, z = patch.z, r = 0 } })
check("drill placed", ok)
Engine.run(0.5)
check("everybody hears about it", a.got("changes") ~= nil)
local why
ok, why = a.ask("place", { { t = "drill", x = patch.x, y = 0, z = patch.z, r = 0 } })
check("not on top of another", not ok and why == "Something is in the way", why)

-- nonsense must never break the server
for _, args in {
	{ "place" }, { "place", 5 }, { "place", { 1, 2 } }, { "place", { { t = "drill", x = "a", y = {}, z = 0, r = 0 } } },
	{ "place", { { t = "drill", x = 0 / 0, y = 0, z = 0, r = 0 } } }, { "place", { { t = "belt", x = 1e9, y = 0, z = 0, r = 0.5 } } },
	{ "remove", "x" }, { "remove", { {} } }, { "move", { { id = 1 } } }, { "set", 1, 5 }, { "set", nil, nil }, { "keep", "iron_ore", 0 / 0 },
	{ "keep", {}, 5 }, { "travel", 9 }, { "launch" }, { "perk", {} }, { "gift", 1.5 }, { "gift", 99 }, { "code", ("x"):rep(500) },
	{ "saveBlueprint", 1, "junk|;;;" }, { "settings", { music = "loud", evil = 5 } }, { "go", 99 }, { "go", {} }, { "nothing" }, { "cheat", "credits" },
	{ "mine", 0 / 0, 1 }, { "research", "mk5" }, { "accept", {} }, { "catch", 5 }, { "equip", "belt_rainbow" }, { "upgrade", { 1, 1, 1 } }, { "inspect", {} },
} do
	local good, answer = pcall(a.ask, table.unpack(args, 1, 4))
	check(`bad request {args[1]}`, good, answer)
end
Engine.run(0.5)
check("cheats are off outside Studio", select(1, a.ask("cheat", "credits")) == false)
check("no server errors so far", #Engine.errors == 0, Engine.errors[1])

-- asking too fast
local refused = 0
for _ = 1, 120 do
	Engine.task.spawn(function()
		local fine, text = a.remotes.Request:InvokeServer("rates")
		if not fine and text == "Too fast!" then
			refused += 1
		end
	end)
end
Engine.run(1)
check("too many requests are refused", refused > 30 and refused < 100, refused)
Engine.run(3)

-- a second player sees the first one's island
local b = join(server, 2, "Bo")
ok, hello = b.ask("hello")
check("second player", ok and #hello.plots == 2 and hello.plot == 2, hello and #hello.plots)
Engine.run(2)
check("friends are counted", b.got("state") ~= nil)
local mults
for _, message in b.pushed do
	if message[1] == "state" and message[2].mults then
		mults = message[2].mults
	end
end
local names = {}
for _, row in mults or {} do
	names[row[1]] = row[2]
end
check("friend bonus", names["Friends here"] == 1.1, names["Friends here"])
check("group bonus", names["Group member"] == 1.05, names["Group member"])
check("visit another island", (b.ask("go", 1)) and onIsland(b, 1))
check("back home", (b.ask("go", "home")) and onIsland(b, 2))

-- buying things
local market = server.service("MarketplaceService")
local function receipt(id, product)
	return { PlayerId = 1, ProductId = product, PurchaseId = id, CurrencySpent = 1 }
end
local function process_(r)
	local out
	Engine.task.spawn(function()
		out = market.ProcessReceipt(r)
	end)
	for _ = 1, 15 do
		if not out then
			Engine.run(1)
		end
	end
	return out
end
local GRANTED, LATER = Engine.Enum.ProductPurchaseDecision.PurchaseGranted, Engine.Enum.ProductPurchaseDecision.NotProcessedYet
local function flux(client)
	local v
	for _, message in client.pushed do
		if message[1] == "state" and message[2].flux then
			v = message[2].flux
		end
	end
	return v
end
Engine.run(1)
local had = flux(a)
check("flux product granted", process_(receipt("r1", Config.products.flux_1.id)) == GRANTED)
check("flux arrived", flux(a) == had + 100, flux(a))
check("same receipt again gives nothing more", process_(receipt("r1", Config.products.flux_1.id)) == GRANTED and flux(a) == had + 100, flux(a))
check("unknown product waits", process_(receipt("r2", 9999)) == LATER)
check("absent player waits", process_({ PlayerId = 77, ProductId = Config.products.flux_1.id, PurchaseId = "r3" }) == LATER)
cloud.down = true
check("not granted while saving is down", process_(receipt("r4", Config.products.flux_2.id)) == LATER)
cloud.down = false
check("granted once saving works again", process_(receipt("r4", Config.products.flux_2.id)) == GRANTED)
check("and only one time", flux(a) == had + 580, flux(a))
process_(receipt("r5", Config.products.server_boost.id))
check("party for everyone", b.got("party") ~= nil and b.got("say") ~= nil)
Engine.fire(market, "PromptGamePassPurchaseFinished", a.player, Config.passes.vip.id, true)
Engine.run(2)
check("pass works at once", a.got("note", "bought") ~= nil and a.player:GetAttribute("Vip") == true)

-- events and falling stars
Engine.run(260, 0.05)
check("an event happened", a.got("event") ~= nil)
local drop
for _, message in a.pushed do
	if message[1] == "drop" then
		drop = message[2]
	end
end
check("something fell", drop ~= nil)
if drop then
	local waited = 0
	local caught
	-- catch the next one while it is there
	a.pushed = {}
	while waited < 200 and not caught do
		Engine.run(1, 0.05)
		waited += 1
		local message = a.got("drop")
		if message then
			Engine.run(3, 0.05)
			caught = { a.ask("catch", message[2].id) }
			check("caught it", caught[1], caught[2])
			check("only once", select(1, a.ask("catch", message[2].id)) == false)
		end
	end
end

-- leaving saves, coming back loads
Engine.run(100, 0.1)
server:leave(a.player)
Engine.run(3)
local saved = cloud.stores[Config.DATA_STORE].player_1
check("saved on leaving", saved ~= nil and string.find(saved, "drill") ~= nil)
check("lock released", saved and string.find(saved, '"lock"') == nil, "still locked")
check("island is free", b.got("plot") ~= nil)
local a2 = join(server, 1, "Ada")
ok, hello = a2.ask("hello")
check("comes back to the same factory", ok and string.find(hello.plots[1].info.layout, "drill") or string.find(hello.plots[2].info.layout, "drill"))
check("receipts are remembered", process_(receipt("r1", Config.products.flux_1.id)) == GRANTED and hello.me.flux >= had + 580)

-- a second server: the save moves over cleanly even if the player is still in the first one
local server2 = Engine.server(cloud)
local Config2 = server2.require("src/ReplicatedStorage/Shared/Config.luau")
server2:start(MAIN)
Engine.run(2)
a2.ask("place", { { t = "belt", x = -5, y = 0, z = -5, r = 0 } })
local a3 = join(server2, 1, "Ada")
ok, hello = a3.ask("hello")
check("other server gets the save", ok, hello)
check("with the newest changes", ok and string.find(hello.plots[1].info.layout, "belt") ~= nil)
check("first server let the player go", #server.kicked == 1, #server.kicked)

-- a server that crashed: the lock is taken over after a while
table.remove(Engine.realms, table.find(Engine.realms, server2)) -- frozen: no saving, no answers
cloud.topics = {}
local server3 = Engine.server(cloud)
server3:start(MAIN)
local a4 = join(server3, 1, "Ada")
Engine.run(40, 0.1)
ok, hello = a4.ask("hello")
check("a crashed server does not lock players out", ok, hello)

-- shutting down saves everybody
a4.ask("place", { { t = "belt", x = -6, y = 0, z = -6, r = 0 } })
server3:close()
saved = cloud.stores[Config.DATA_STORE].player_1
check("shutdown saved", saved and string.find(saved, "-6,0,-6", 1, true) ~= nil)
check("shutdown released the lock", saved and string.find(saved, '"lock"') == nil)

-- Studio without saving still lets you play
local studio = Engine.server(Engine.cloud(), { studio = true, placeId = 0 })
studio:start(MAIN)
local s = join(studio, 9, "Tester")
ok, hello = s.ask("hello")
check("plays in Studio without saving", ok and hello.saving == false and hello.studio == true)
for _, cheat in { { "credits" }, { "flux" }, { "cores" }, { "level" }, { "research" }, { "parts" }, { "surge" }, { "skip" }, { "pass", "vip" }, { "product", "starter" }, { "event", "rush" }, { "drop" }, { "offline" }, { "planet", 3 }, { "demo" },
	{ "tasks" }, { "voyage" }, { "relic" }, { "scouts" }, { "back" }, { "day" }, { "gifts" }, { "nova", 0.5 }, { "nova" }, { "party" } } do
	ok, why = s.ask("cheat", cheat[1], cheat[2])
	check(`test tool {cheat[1]}`, ok, why)
end
Engine.run(2)

-- random junk for every command there is: the server may say no, but never breaks
local source = fs.readFile("src/ServerScriptService/Server/Main.server.luau")
local names = { "hello", "cheat" }
local list = string.match(source, "\nlocal commands: [^\n]*\n(.-)\n}\n") or ""
for name in string.gmatch("\n" .. list, "\n\t(%w+) = function") do
	table.insert(names, name)
end
check("found the commands", #names > 40, #names)
local JUNK = {
	0, 1, 2, -1, 0.5, 99, 1e300, -1e300, 0 / 0, 1 / 0, "", "x", "belt", "classic", "vip", ("long "):rep(400), "1|2;3,4", "\0\255", true, false,
	{}, { 1 }, { 0 / 0, "x" }, { { t = "belt", x = 0, y = 0, z = 0 } }, { { t = {}, x = "1", y = true, z = 0 / 0, r = {}, mk = "9" } }, { a = { b = { c = {} } } },
}
local seed = 7
local function dice(from, to)
	seed = seed * 48271 % 2147483647
	return from + seed % (to - from + 1)
end
for _, name in names do
	for _ = 1, 14 do
		local args = {}
		for i = 1, dice(0, 4) do
			args[i] = JUNK[dice(1, #JUNK)]
		end
		local count = #Engine.errors
		local good, answer = pcall(s.ask, name, table.unpack(args, 1, 4))
		if not good or #Engine.errors > count then
			check(`junk for {name}`, false, if good then Engine.errors[#Engine.errors] else answer)
			break
		end
		Engine.run(0.05)
	end
end
Engine.run(3)
ok, hello = s.ask("hello")
check("still playing after all that junk", ok and type(hello.me.credits) == "number" and hello.me.credits == hello.me.credits, hello)

check("no errors", #Engine.errors == 0, Engine.errors[1])
for _, text in Engine.warnings do
	if not string.find(text, "%[Store%]") and not string.find(text, "%[Shop%]") then
		print("warning:", text)
	end
end
print(`{passed} passed, {failed} failed ({server.bytes // 1024} KB sent by the first server, biggest save {cloud.biggest // 1024} KB)`)
