--!nocheck
-- The real server script and the things that bring people back or together: invites, hearts,
-- the Nova, tasks, the voyage, scouts and their notifications, flight plans, welcome back.
-- lune run tests/friends.luau [loud]
local Engine = require("./engine/engine")
local process = require("@lune/process")
local serde = require("@lune/serde")
Engine.quiet = process.args[1] ~= "loud"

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

local MAIN = "src/ServerScriptService/Server/Main.server.luau"
local cloud = Engine.cloud()
cloud.secrets.API_KEY = "secret key"
-- what Roblox's notification service would answer
local planned = {}
cloud.web = function(request)
	if string.find(request.Url, "/notifications%?filter=") then
		return 200, { notifications = planned }
	elseif string.find(request.Url, ":cancel$") then
		planned = {}
		return 200, {}
	end
	table.insert(planned, { id = `note{#planned + 1}` })
	return 200, { path = "cloud/v2/users/1/notifications/x", id = planned[#planned].id }
end
local server = Engine.server(cloud, { gameId = 77 })
local Config = server.require("src/ReplicatedStorage/Shared/Config.luau")
Config.NOTIFY_SCOUT = "message-id"
for i, key in { "nova", "voyager", "curator" } do
	Config.badges[key].id = 900 + i
end
local Session = server.require("src/ServerScriptService/Server/Session.luau")
local Relics = server.require("src/ReplicatedStorage/Shared/Relics.luau")
local Rewards = server.require("src/ReplicatedStorage/Shared/Rewards.luau")
local Voyage = server.require("src/ReplicatedStorage/Shared/Voyage.luau")
local function now()
	return server.env.os.time()
end

-- a save in the cloud, changed by the function
local function saved(id)
	return serde.decode("json", cloud.stores[Config.DATA_STORE][`player_{id}`]).profile
end
local function prepare(id, change)
	local stores = cloud.stores
	stores[Config.DATA_STORE] = stores[Config.DATA_STORE] or {}
	local text = stores[Config.DATA_STORE][`player_{id}`]
	local profile = if text then serde.decode("json", text).profile else Session.newProfile(now())
	change(profile)
	stores[Config.DATA_STORE][`player_{id}`] = serde.encode("json", { profile = profile })
end
local function join(where, id, name, invitedBy)
	local client = where:join({ id = id, name = name, client = false, invitedBy = invitedBy })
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
		for _ = 1, 900 do
			if out then
				break
			end
			Engine.step(1 / 30)
		end
		assert(out, "no answer")
		return out[1], out[2]
	end
	-- the last message of this kind; note = the kind of note
	function client.got(kind, note)
		for i = #client.pushed, 1, -1 do
			local message = client.pushed[i]
			if message[1] == kind and (note == nil or message[2] == note) then
				return message
			end
		end
		return nil
	end
	local ok, hello = client.ask("hello")
	assert(ok, hello)
	client.hello = hello
	Engine.run(2, 1 / 20)
	return client
end
server:start(MAIN)

-- Invites -------------------------------------------------------------------------------------
prepare(1, function(p)
	p.level = 10
	p.stats.launches = 3
end)
local ada = join(server, 1, "Ada")
check("nobody invited Ada", ada.got("note", "invited") == nil)
local bo = join(server, 2, "Bo", 1)
local note = bo.got("note", "invited")
check("Bo gets a present for coming", note and note[3].reward.flux >= Rewards.invited.flux and note[3].friend == "Ada", note and note[3].friend)
note = ada.got("note", "inviter")
check("Ada gets one for the invite", note and note[3].count == 1 and note[3].reward.flux >= Rewards.inviter.flux)
-- the same person again is not a new player
server:leave(bo.player)
Engine.run(4, 0.1)
ada.pushed = {}
bo = join(server, 2, "Bo", 1)
check("an invite counts once", bo.got("note", "invited") == nil and ada.got("note", "inviter") == nil)
-- the friend is not here: the present waits
local cy = join(server, 3, "Cy", 4)
check("Cy gets a present too", cy.got("note", "invited") ~= nil)
local dee = join(server, 5, "Dee", 4)
server:leave(cy.player)
server:leave(dee.player)
Engine.run(4, 0.1)
prepare(4, function(p)
	p.stats.invites = Rewards.INVITES - 1
end)
local eve = join(server, 4, "Eve")
note = eve.got("note", "inviter")
check("presents wait, but only up to the limit", note and note[3].count == 1, note and note[3].count)
server:leave(eve.player)
Engine.run(4, 0.1)
eve = join(server, 4, "Eve")
check("and are paid once", eve.got("note", "inviter") == nil)
local alone = join(server, 6, "Fay", 6)
check("nobody can invite themselves", alone.got("note", "invited") == nil and alone.got("note", "inviter") == nil)
server:leave(alone.player)
server:leave(eve.player)
Engine.run(3, 0.1)

-- Hearts ----------------------------------------------------------------------------------------
local ok, answer = bo.ask("heart", ada.hello.plot)
check("a heart needs a visit", not ok and answer == "Visit the island first", answer)
bo.ask("go", ada.hello.plot)
Engine.run(1, 1 / 20)
ada.pushed = {}
ok, answer = bo.ask("heart", ada.hello.plot)
check("a heart for Ada", ok and answer.flux >= 1, answer)
Engine.run(0.5, 1 / 20)
check("Ada hears about it", ada.got("note", "loved") ~= nil and ada.got("note", "loved")[3].from == "Bo")
check("and everybody sees the number", ada.got("changes") and ada.got("changes")[3][1][1] == "loved" and ada.got("changes")[3][1][2] == 1)
ok, answer = bo.ask("heart", ada.hello.plot)
check("one heart a day for each factory", not ok, answer)
check("none for the own factory", not bo.ask("heart", bo.hello.plot))
check("none for an empty island", not bo.ask("heart", 7))

-- The Nova: sparks come from playing -------------------------------------------------------------
local charge = ada.got("nova") and ada.got("nova")[2].charge or 0
local Planets = server.require("src/ReplicatedStorage/Shared/Planets.luau")
local patch = Planets.list[1].patches[1]
for _ = 1, 30 do
	ada.ask("mine", patch.x, patch.z)
	Engine.run(0.25, 1 / 20)
end
Engine.run(2, 1 / 20)
note = ada.got("nova")
check("mining charges the Nova", note and note[2].charge > charge, note and note[2].charge)
check("a goal for two players", note and note[2].goal == 130, note and note[2].goal)

-- Tasks and the voyage -----------------------------------------------------------------------------
Engine.run(2, 1 / 20)
server:leave(ada.player)
Engine.run(4, 0.1)
check("three tasks for the day and the week", #saved(1).tasks.list == 3 and #saved(1).weekly.list == 3, #saved(1).tasks.list)
prepare(1, function(p)
	for _, state in { p.tasks, p.weekly } do
		for _, task in state.list do
			task.got = task.goal
		end
	end
	p.voyage.ly = Voyage.STEP * #Voyage.stops - 1
	p.voyage.claimed = #Voyage.stops - 2
end)
ada = join(server, 1, "Ada")
check("not all three yet", not ada.ask("task", false, 0))
for i = 1, 3 do
	ok, answer = ada.ask("task", false, i)
	check(`daily task {i} pays`, ok and answer.flux > 0 and answer.ly > 0, answer)
	local state = ada.got("state")
	check(`and the screen knows at once`, state and state[2].tasks and state[2].tasks.list[i].claimed == true)
	check(`daily task {i} pays once`, not ada.ask("task", false, i))
	ok, answer = ada.ask("task", true, i)
	check(`weekly task {i} pays`, ok and answer.flux > 0, answer)
end
ok, answer = ada.ask("task", false, 0)
check("the bonus for all three", ok and answer.boost, answer)
ok, answer = ada.ask("task", true, 0)
check("a relic for the whole week", ok and answer.relic and Relics.byId[answer.relic.id], answer)
check("the voyage ends", ada.got("note", "stop") and ada.got("note", "stop")[3].stop == #Voyage.stops)
ok = ada.ask("stop")
check("a stop is collected", ok)
ok, answer = ada.ask("stop")
check("the last one is a look", ok and answer.cosmetic ~= nil, answer)
check("nothing more", not ada.ask("stop"))
Engine.run(1, 1 / 20)
check("the Voyager badge", cloud.badges["1_902"] == true)

-- Scouts, and a message when one is back ---------------------------------------------------------------
Config.badges.curator.id = 903
check("a scout gets ready", ada.ask("scout", 1, "belt"))
check("a busy ship cannot leave twice", not ada.ask("scout", 1, "station"))
check("it can be called back", ada.ask("recall", 1))
check("only once", not ada.ask("recall", 1))
server:leave(ada.player)
Engine.run(4, 0.1)
check("no message without a trip", #cloud.requests == 0, #cloud.requests)
local Scouts = server.require("src/ReplicatedStorage/Shared/Scouts.luau")
local found = {}
for _, relic in Relics.list do
	found[relic.id] = 1
end
found.brave_flag = nil -- the last one, a scout will bring it
prepare(1, function(p)
	p.scouts[1] = { to = Scouts.trips[2].id, item = "iron_ingot", n = 5, got = 5, left = now(), back = now() + 1800, told = false }
	p.relics = found
	p.stats.relics = #Relics.list - 1
end)
ada = join(server, 1, "Ada")
server:leave(ada.player)
Engine.run(6, 0.1)
local request = cloud.requests[1]
check("a message is planned", request and request.Method == "POST" and string.find(request.Url, "users/1/notifications", 1, true) ~= nil, request and request.Url)
if request then
	local body = serde.decode("json", request.Body)
	check("with the text from Config", body.payload.messageId == "message-id" and body.source.universe == "universes/77")
	check("for the right moment", string.match(body.payload.scheduleTime, "^%d+%-%d+%-%d+T%d+:%d+:%d+Z$") ~= nil, body.payload.scheduleTime)
	check("the key stays secret", type(request.Headers["x-api-key"]) == "table", request.Headers["x-api-key"])
	check("nothing about the player but the number", not string.find(request.Body, "Ada"))
end
ada = join(server, 1, "Ada")
Engine.run(3, 0.1)
check("called off when Ada comes back early", #planned == 0 and string.find(cloud.requests[#cloud.requests].Url, ":cancel$") ~= nil, cloud.requests[#cloud.requests].Url)
local asked = #cloud.requests
check("not back yet", not ada.ask("unload", 1))
server:leave(ada.player)
Engine.run(6, 0.1)
Engine.run(1900, 1)
ada = join(server, 1, "Ada")
ok, answer = ada.ask("unload", 1)
check("the ship is back with something", ok and answer.trip == Scouts.trips[2].id and answer.reward.flux and #answer.report > 5, answer)
check("the first trip brings the last relic", ok and answer.reward.relic and answer.reward.relic.id == "brave_flag", answer)
Engine.run(1, 1 / 20)
check("the museum is complete", ada.got("note", "museum") ~= nil and cloud.badges["1_903"] == true)
check("unloaded once", not ada.ask("unload", 1))
check("one message, one call to take it back, no more", #cloud.requests <= asked + 4, `{asked} -> {#cloud.requests}`)
-- somebody who leaves without a ship on its way costs no requests
asked = #cloud.requests
server:leave(ada.player)
Engine.run(5, 0.1)
check("quiet without a ship", #cloud.requests == asked, `{asked} -> {#cloud.requests}`)

-- Flight plans -------------------------------------------------------------------------------------------
prepare(1, function(p)
	p.rocket.launched = true
	p.best = 2
	p.stats.launches = 3
end)
ada = join(server, 1, "Ada")
check("off to Cinder with a plan", ada.ask("travel", 2, "trade"))
Engine.run(3, 0.1)
check("the plan is saved", saved(1).flight == "trade" and saved(1).planet == 2, saved(1).flight)
server:leave(ada.player)
Engine.run(4, 0.1)
prepare(1, function(p)
	p.rocket.launched = true
end)
ada = join(server, 1, "Ada")
check("a plan that is still locked", ada.ask("travel", 1, "tiny"))
Engine.run(3, 0.1)
check("becomes the normal one", saved(1).flight == "classic", saved(1).flight)

-- Back after a few days ------------------------------------------------------------------------------------
server:leave(ada.player)
Engine.run(4, 0.1)
prepare(1, function(p)
	p.lastSeen = now() - 5 * 86400
	p.rate = 10
end)
ada = join(server, 1, "Ada")
check("Ada was away for five days", ada.hello.me.back == 5, ada.hello.me.back)
check("the factory went on", ada.hello.me.offline and ada.hello.me.offline.credits > 0)
ok, answer = ada.ask("comeback")
check("a present", ok and answer.flux >= Rewards.comeback.flux, answer)
check("only one", not ada.ask("comeback"))
check("the offline money", ada.ask("offline"))

-- nonsense must never break the server
for _, args in {
	{ "task" }, { "task", 5, {} }, { "task", true, 0.5 }, { "task", false, -1 }, { "task", false, 99 }, { "swap" }, { "swap", "x" }, { "swap", 9 }, { "stop", {} },
	{ "scout" }, { "scout", 1, 1 }, { "scout", 0, "belt" }, { "scout", 99, "belt" }, { "scout", 0 / 0, "belt" }, { "scout", 1.5, "belt" }, { "scout", {}, {} },
	{ "recall" }, { "recall", 0 / 0 }, { "recall", 77 }, { "recall", "1" }, { "unload" }, { "unload", {} }, { "unload", -1 }, { "unload", 1.5 },
	{ "heart" }, { "heart", {} }, { "heart", 0 / 0 }, { "heart", "1" }, { "travel", 1, {} }, { "travel", 0 / 0, "trade" }, { "travel", 1, "nothing" }, { "comeback", 1 },
} do
	local good, why = pcall(ada.ask, table.unpack(args, 1, 3))
	check(`bad request {args[1]} {tostring(args[2])} {tostring(args[3])}`, good, why)
	Engine.run(0.1, 1 / 20)
end

-- the web service is down: nobody notices
cloud.web = function()
	return 500, {}
end
server:leave(ada.player)
Engine.run(4, 0.1)
prepare(1, function(p)
	p.scouts[1] = { to = Scouts.trips[3].id, item = "iron_ingot", n = 5, got = 5, left = now(), back = now() + 7200, told = false }
end)
ada = join(server, 1, "Ada")
server:leave(ada.player)
Engine.run(6, 0.1)
ada = join(server, 1, "Ada")
check("still playing without the web service", ada.hello.me.scouts[1].to == Scouts.trips[3].id)

server:close()
check("no errors at the end", true)
print(`{passed} passed, {failed} failed`)
process.exit(if failed > 0 then 1 else 0)
