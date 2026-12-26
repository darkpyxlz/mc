--!nocheck
-- Two people in one server, one on a PC and one on a phone. Everything one of them does must
-- look the same for the other, and nothing may break when somebody leaves in the middle of it.
-- lune run tests/together.luau [loud]
local Engine = require("./engine/engine")
local process = require("@lune/process")
Engine.quiet = process.args[1] ~= "loud"
math.randomseed(11)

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
cloud.friends["1_2"] = true
local server = Engine.server(cloud, { studio = true })
server:start("src/ServerScriptService/Server/Main.server.luau")
local STEP = 1 / 20

local function join(options)
	local client = server:join(options)
	Engine.run(5, STEP)
	client.gui = client.localPlayer:FindFirstChild("PlayerGui")
	client.State = client.require(CLIENT .. "State.luau")
	client.World = client.require(CLIENT .. "World/World.luau")
	client.Hud = client.require(CLIENT .. "UI/Hud.luau")
	local Net = client.require(CLIENT .. "Net.luau")
	-- asks the server like the game does, and waits for the answer
	function client.ask(...)
		local args, out = table.pack(...), nil
		Engine.task.spawn(function()
			out = table.pack(Net.ask(table.unpack(args, 1, args.n)))
		end)
		for _ = 1, 100 do
			if out then
				break
			end
			Engine.step(STEP)
		end
		assert(out, "no answer")
		return out[1], out[2]
	end
	function client.sees(index)
		local plot = client.State.plots[index]
		return if plot then plot.factory:encode() else nil
	end
	function client.reads(text)
		for _, inst in client.gui:GetDescendants() do
			if inst:IsA("TextLabel") and string.find(inst.Text, text, 1, true) and Engine.rect(inst) then
				return true
			end
		end
		return false
	end
	return client
end

local ada = join({ id = 1, name = "Ada", width = 1280, height = 720 })
ada.ask("cheat", "research")
ada.ask("cheat", "credits")
ada.ask("place", { { t = "drill", x = -9, y = 0, z = 4, r = 1 }, { t = "belt", x = -7, y = 0, z = 4, r = 0 }, { t = "assembler", x = 3, y = 1, z = 4, r = 2, mk = 2 } })
Engine.run(1, STEP)
check("Ada is alone", #ada.State.plots == 1 and ada.State.plot == 1, #ada.State.plots)

-- somebody joins later and sees everything that was built before
local bo = join({ id = 2, name = "Bo", touch = true, width = 844, height = 390 })
check("Bo has an island too", bo.State.plot == 2 and bo.World.mine() ~= nil, bo.State.plot)
check("Bo sees Ada's island", bo.World.island(1) ~= nil and #bo.State.plots[1].factory.list == 3, bo.State.plots[1] and #bo.State.plots[1].factory.list)
check("Ada sees Bo's island", ada.World.island(2) ~= nil and ada.State.plots[2] ~= nil)
check("the same factory", bo.sees(1) == ada.sees(1) and #ada.sees(1) > 0, bo.sees(1))

-- both build at the same time, at random; afterwards everybody must see the same thing
bo.ask("cheat", "research")
bo.ask("cheat", "credits")
local KINDS = { "belt", "belt", "belt", "splitter", "sorter", "drill", "smelter", "press", "assembler", "generator", "pylon", "lift_up" }
local Buildings = server.require("src/ReplicatedStorage/Shared/Buildings.luau")
local usable = {}
for _, id in KINDS do
	if Buildings.byId[id] then
		table.insert(usable, id)
	end
end
local function something(client)
	local list = client.State.mine().factory.list
	local some = list[math.random(1, math.max(1, #list))]
	local roll = math.random(1, 100)
	if roll <= 50 or not some then
		local rows = {}
		for _ = 1, math.random(1, 5) do
			table.insert(rows, { t = usable[math.random(1, #usable)], x = math.random(-12, 11), y = math.random(0, 1), z = math.random(-12, 11), r = math.random(0, 3) })
		end
		client.ask("place", rows)
	elseif roll <= 62 then
		client.ask("remove", { some.id })
	elseif roll <= 74 then
		client.ask("upgrade", { some.id })
	elseif roll <= 84 then
		client.ask("move", { { id = some.id, x = math.random(-12, 11), y = 0, z = math.random(-12, 11), r = math.random(0, 3) } })
	elseif roll <= 92 then
		client.ask("rotate", some.id)
	else
		client.ask("undo")
	end
end
local same = true
for round = 1, 60 do
	something(ada)
	something(bo)
	if round % 15 == 0 then
		Engine.run(0.6, STEP)
		for index = 1, 2 do
			if ada.sees(index) ~= bo.sees(index) then
				same = false
				check(`after {round} rounds both see the same island {index}`, false, `\n{ada.sees(index)}\n{bo.sees(index)}`)
			end
		end
		if not same then
			break
		end
	end
end
check("building together stays in step", same)
check("and there is something to see", #ada.State.plots[1].factory.list > 20 and #ada.State.plots[2].factory.list > 20, `{#ada.State.plots[1].factory.list} and {#ada.State.plots[2].factory.list}`)

-- the server agrees: whoever joins now gets exactly this
local cy = join({ id = 3, name = "Cy", width = 1024, height = 768 })
check("the server has the same islands", cy.sees(1) == ada.sees(1) and cy.sees(2) == ada.sees(2), cy.sees(1))

-- visiting
local Places = server.require("src/ReplicatedStorage/Shared/Places.luau")
local function distance(client, index)
	return (client.localPlayer.Character:GetPivot().Position - Places.plot(index).Position).Magnitude
end
check("Bo visits Ada", (bo.ask("go", 1)) and distance(bo, 1) < Places.ISLAND_HALF, distance(bo, 1))

-- the heart button comes up on somebody else's island, and goes away after use
Engine.run(1.5, STEP)
local function shown(client, name)
	for _, inst in client.gui:GetDescendants() do
		if inst.Name == name and inst:IsA("TextButton") and Engine.rect(inst) then
			return inst
		end
	end
	return nil
end
local heart = shown(bo, "Heart")
check("Bo can give a heart", heart ~= nil)
if heart then
	Engine.fire(heart, "Activated", nil, 1)
	Engine.run(1.5, STEP)
end
check("Ada's factory is loved", ada.State.me.stats.loved == 1 and bo.State.plots[1].info.loved == 1, bo.State.plots[1].info.loved)
check("once a day", shown(bo, "Heart") == nil)
check("Ada has no such button", shown(ada, "Heart") == nil)

-- relics and scout ships of others can be seen on their islands
for _ = 1, 3 do
	ada.ask("cheat", "relic")
end
ada.ask("cheat", "level")
Engine.run(2, STEP)
local function relicsOf(index)
	local n = 0
	for _, stars in bo.World.island(index).museum.found do
		n += if stars > 0 then 1 else 0
	end
	return n
end
check("Ada's relics stand in the museum Bo sees", relicsOf(1) == 3, relicsOf(1))
check("Bo's own museum is still empty", relicsOf(2) == 0, relicsOf(2))
check("a scout goes loading", (ada.ask("scout", 1, "belt")))
ada.ask("cheat", "scouts")
Engine.run(8, STEP)
check("Bo sees that it is gone", bo.State.plots[1].info.fleet[1] ~= nil and ada.State.me.scouts[1].back > 0, ada.State.me.scouts[1].back)

-- the Nova is charged and bursts for everybody
local Nova = ada.require("src/ReplicatedStorage/Shared/Nova.luau")
local before = { ada.State.me.flux, bo.State.me.flux }
check("all see the same goal", ada.State.nova.goal == bo.State.nova.goal and ada.State.nova.goal == Nova.goal(3), ada.State.nova.goal)
ada.ask("cheat", "nova")
Engine.run(6, STEP)
check("the Nova burst for all", ada.State.me.flux >= before[1] + Nova.FLUX and bo.State.me.flux >= before[2] + Nova.FLUX, `{ada.State.me.flux} {bo.State.me.flux}`)
check("everybody earns double now", ada.State.me.boost > 60 and bo.State.me.boost > 60, `{ada.State.me.boost} {bo.State.me.boost}`)
check("and it starts again", ada.State.nova.charge < 20, ada.State.nova.charge)
Engine.run(14, STEP)
check("and goes home", (bo.ask("go", "home")) and distance(bo, 2) < Places.ISLAND_HALF, distance(bo, 2))

-- a party is for everybody
ada.ask("cheat", "product", "server_boost")
Engine.run(1, STEP)
check("Bo hears who gave the party", bo.State.party.by == "Ada" and bo.State.party.ends > 0, bo.State.party.by)
local doubled = false
for _, row in bo.State.me.mults do
	doubled = doubled or row[1] == "Server Party"
end
check("and earns double", doubled)
ada.ask("cheat", "event", "rush")
Engine.run(1, STEP)
check("events are for everybody", ada.State.event and bo.State.event and ada.State.event.id == "rush" and bo.State.event.id == "rush", bo.State.event)

-- Ada launches: Bo watches the rocket, but keeps playing
for _ = 1, 4 do
	ada.ask("cheat", "parts")
end
Engine.run(1, STEP)
check("everybody sees the rocket grow", #bo.State.plots[1].info.done == #ada.State.plots[1].info.done and bo.State.plots[1].info.done[1] == true)
local rocket = ada.require(CLIENT .. "UI/RocketPanel.luau")
rocket.onLaunch()
Engine.run(2.5, STEP)
check("Ada watches the launch", not ada.Hud.visible())
check("Bo can go on playing", bo.Hud.visible() and bo.camera.CameraType ~= Engine.Enum.CameraType.Scriptable, bo.camera.CameraType)
-- and Bo leaves the server while the rocket is in the air
Engine.run(4, STEP)
server:leave(bo.player)
table.remove(Engine.realms, table.find(Engine.realms, bo))
Engine.run(14, STEP)
check("Bo's island is gone", ada.World.island(2) == nil and ada.State.plots[2] == nil and cy.World.island(2) == nil)
check("Ada got the prize", ada.State.me.cores > 0 and ada.State.me.rocket.launched)
check("Ada travels", (ada.ask("travel", 2)))
Engine.run(3, STEP)
check("Cy sees a new planet there", cy.State.plots[1].info.planet == 2 and #cy.State.plots[1].factory.list == 0, cy.State.plots[1].info.planet)

-- the free place is used again
local dee = join({ id = 4, name = "Dee", width = 1280, height = 720 })
check("Dee gets Bo's place", dee.State.plot == 2 and #dee.State.mine().factory.list == 0, dee.State.plot)
check("with the right names", ada.State.plots[2].info.name == "Dee", ada.State.plots[2] and ada.State.plots[2].info.name)

-- a full server
for i = 5, 9 do
	join({ id = i, name = `P{i}`, width = 800, height = 600, client = false })
end
Engine.run(1, STEP)

print(`{passed} passed, {failed} failed`)
process.exit(if failed > 0 then 1 else 0)
