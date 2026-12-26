--!nocheck
-- Plays the first minutes like a person: with the mouse on a PC, with fingers on a phone or
-- with a controller. Then builds a rocket (with a cheat), launches it and flies to the next planet.
-- lune run tests/play.luau [pc|phone|pad] [loud|steps|times]
local Engine = require("./engine/engine")
local Hand = require("./hand")
local process = require("@lune/process")
local touch, pad = process.args[1] == "phone", process.args[1] == "pad"
Engine.quiet = process.args[2] ~= "loud" -- "times" shows which parts are slow

local CLIENT = "src/StarterPlayer/StarterPlayerScripts/Client/"
local passed, failed, reported = 0, 0, 0
local hand
local shown = {}
local slow = os.clock()
local function check(name, ok, info)
	if process.args[2] == "steps" then
		print(`{if ok then "ok    " else "FAILED"} {name}`)
	end
	if ok then
		passed += 1
	else
		failed += 1
		print(`FAILED {name}: {info}`)
	end
	if process.args[2] == "times" and os.clock() - slow > 1 then
		print(`{string.format("%.1f", os.clock() - slow)} s until "{name}" at {math.floor(Engine.now)}`)
	end
	slow = os.clock()
	while reported < #Engine.errors do
		reported += 1
		local text = string.sub(tostring(Engine.errors[reported]), 1, 700)
		if not shown[text] then
			shown[text] = true
			failed += 1
			print(`ERROR before "{name}": {text}`)
		end
	end
	for _, text in hand and hand.problems or {} do
		failed += 1
		print(`PROBLEM before "{name}": {text}`)
	end
	if hand then
		hand.problems = {}
	end
end

local cloud = Engine.cloud()
local server = Engine.server(cloud, { studio = true })
server:start("src/ServerScriptService/Server/Main.server.luau")
local client = server:join(if touch then { id = 1, name = "Ada", touch = true, width = 844, height = 390 } else { id = 1, name = "Ada", pad = pad, width = 1280, height = 720 })
Engine.run(6, 1 / 30)
client.gui = client.localPlayer:FindFirstChild("PlayerGui")
local function get(path)
	return client.require(CLIENT .. path .. ".luau")
end
local State, Windows, Build, Hud, BuildBar = get("State"), get("UI/Windows"), get("Build"), get("UI/Hud"), get("UI/BuildBar")
hand = Hand(client, touch)
if pad then
	require("./pad")(client, hand)
end
-- the first object with this name that can be seen
local function find(name, inside)
	for _, inst in (inside or client.gui):GetDescendants() do
		if inst.Name == name and (not Engine.data(inst).class.isA.GuiObject or Engine.rect(inst)) then
			return inst
		end
	end
	return nil
end
local function buttonWith(text, inside)
	for _, inst in (inside or client.gui):GetDescendants() do
		if inst:IsA("TextLabel") and string.find(inst.Text, text, 1, true) and Engine.rect(inst) then
			local up = inst
			while up and not up:IsA("TextButton") do
				up = up.Parent
			end
			if up then
				return up
			end
		end
	end
	return nil
end
local function factory()
	return State.plots[State.plot].factory
end
local function count(t)
	local n = 0
	for _, entity in factory().list do
		n += if entity.t == t then 1 else 0
	end
	return n
end
-- asks the server for something only Studio allows
local function cheat(...)
	local args = table.pack(...)
	Engine.task.spawn(function()
		get("Net").ask("cheat", table.unpack(args, 1, args.n))
	end)
	hand.wait(0.6)
end
local function quest()
	local q = State.quest()
	return if q then q.id else "none"
end

-- closing what opened by itself
if Windows.current then
	hand.press(find("Close", find("Windows")), "close")
end
check("nothing is open", Windows.current == nil, Windows.current)
check("the first quest", quest() == "v1", quest())
local function menu()
	local names = {}
	for _, inst in Hud.menu:GetChildren() do
		if inst:IsA("TextButton") and inst.Visible then
			table.insert(names, inst.Name)
		end
	end
	table.sort(names)
	return table.concat(names, " ")
end
check("one button in the menu at the start", menu() == "more", menu())
check("no tip yet", find("Tip") == nil, "there is one")
Engine.run(26, 1 / 10)
check("a tip for somebody who waits", find("Tip") and #find("Tip").Words.Text > 20, "none")

-- mining by hand: hold on the iron in front
hand.walkView()
local x, y, free = hand.see(hand.cell(-7, 5, 0, 0.5))
check("the iron can be seen from where I arrive", free, `{x},{y}`)
local finger = if pad then hand.padDown("ButtonR2") else hand.down(x, y)
hand.wait(2.6)
if pad then
	hand.padUp(finger)
else
	hand.up(finger)
end
hand.wait(2.5)
check("rocks were mined", State.me.stats.mined >= 6, State.me.stats.mined)
check("the first quest is done", quest() == "v2", quest())
check("the tip is gone", find("Tip") == nil, "still there")
check("credits for ore", State.me.credits > 200, State.me.credits)

-- a drill
hand.press(Hud.buttons.build, "build")
check("build mode opens", Build.open, "closed")
hand.wait(0.6)
hand.press(BuildBar.cards.drill, "drill card")
check("the drill is in my hand", Build.tool == "place" and Build.what.t == "drill", Build.tool)
hand.tapCell(-7, 4)
check("the drill stands on the iron", count("drill") == 1, count("drill"))
local drill = factory().list[1]
check("where I clicked", drill and math.abs(drill.x + 7) <= 1 and math.abs(drill.z - 4) <= 1, drill and `{drill.x},{drill.z}`)
hand.wait(1)
check("second quest done", quest() == "v3", quest())

-- a belt to the Core, drawn in one stroke
hand.press(BuildBar.tabs.Belts.root, "belts tab")
hand.press(BuildBar.cards.belt, "belt card")
local r = drill.r
local fx = drill.x + 2
check("the drill faces right", r == 0, r)
hand.dragCells(fx, drill.z, -1, drill.z)
hand.dragCells(-1, drill.z, -1, 2)
check("belts are there", count("belt") >= 6, count("belt"))
local before = State.me.credits
hand.wait(12)
check("ore is sold", State.me.credits > before, `{before} -> {State.me.credits}`)
check("third quest done", quest() == "v4", quest())

-- a smelter in the middle of the belt
hand.press(find("delete", find("Tools")), "delete tool")
check("delete tool", Build.tool == "delete", Build.tool)
local belts = count("belt")
hand.dragCells(fx + 1, drill.z, fx + 2, drill.z)
check("two belts removed", count("belt") == belts - 2, `{belts} -> {count("belt")}`)
hand.press(find("undo", find("Tools")), "undo")
hand.wait(0.3)
check("undo puts them back", count("belt") == belts, count("belt"))
hand.dragCells(fx + 1, drill.z, fx + 2, drill.z)
check("removed again", count("belt") == belts - 2, count("belt"))
hand.press(BuildBar.tabs.Machines.root, "machines tab")
hand.press(BuildBar.cards.smelter, "smelter card")
hand.tapCell(fx + 1, drill.z)
check("the smelter stands", count("smelter") == 1, `{count("smelter")}, {State.me.credits} credits, {Build.info.why}`)
hand.wait(14)
local smelter
for _, entity in factory().list do
	if entity.t == "smelter" then smelter = entity end
end
check("ingots arrive", State.me.stats.made > 0, `made {State.me.stats.made}, smelter at {smelter and smelter.x},{smelter and smelter.z} r{smelter and smelter.r} state {smelter and smelter.state}`)
hand.wait(12)
check("fourth quest done", quest() == "v5", `{quest()} {State.me.questValue}, made {State.me.stats.made}, smelter state {smelter.state}`)
if quest() ~= "v5" then
	for _, e in factory().list do
		print(e.t, e.x, e.y, e.z, "r" .. e.r, e.state)
	end
end

-- looking at a machine
hand.press(find("done", find("Tools")), "done")
check("build mode closes", not Build.open, "open")

-- the first quiet moment after the third quest: a flight to the rocket, which a tap ends
local Scene = get("Scene")
for _ = 1, 20 do
	if Scene.playing then
		break
	end
	hand.wait(0.5)
end
check("the flight to the rocket begins", Scene.playing and not Hud.visible(), "it never did")
hand.wait(2.6)
local pad3 = (client.require("src/ReplicatedStorage/Shared/Places.luau").plot(State.plot) * Engine.CFrame.new(0, 20, -186)).Position
local toRocket = pad3 - client.camera.CFrame.Position
check("the camera looks at the rocket", toRocket.Magnitude < 130 and toRocket.Unit:Dot(client.camera.CFrame.LookVector) > 0.95, toRocket.Magnitude)
if pad then
	hand.pad("ButtonA")
else
	hand.tap(400, 200)
end
hand.wait(0.4)
check("a tap ends the flight", not Scene.playing and Hud.visible() and Windows.current == nil, Windows.current)
check("and I am where I was", client.camera.CameraType == Engine.Enum.CameraType.Custom, client.camera.CameraType)
hand.walkView()

hand.press(Hud.buttons.build, "build")
hand.wait(0.6)
hand.tapCell(smelter.x, smelter.z)
hand.wait(0.8)
check("tapping a machine shows it", Windows.current == "inspect", Windows.current)
hand.press(find("Close", find("Windows")), "close")

-- the flat view, and the height buttons
hand.press(buttonWith("2D", find("Levels")), "2D")
hand.wait(1)
check("the camera looks straight down", client.camera.CFrame.LookVector.Y < -0.99, client.camera.CFrame.LookVector.Y)
hand.press(buttonWith("3D", find("Levels")), "3D")
hand.wait(1)
check("and tilted again", client.camera.CFrame.LookVector.Y > -0.95, client.camera.CFrame.LookVector.Y)

-- select, copy and paste
cheat("credits", 1e6)
hand.press(find("area", find("Tools")), "select tool")
hand.dragCells(drill.x, drill.z, drill.x + 1, drill.z + 1)
check("one building picked", next(Build.selected) ~= nil, "none")
hand.press(buttonWith("Copy", find("Selection")), "copy")
check("copying", Build.tool == "paste", Build.tool)
hand.tapCell(6, 5)
check("a second drill on the copper", count("drill") == 2, count("drill"))
if pad then
	-- buttons: rotate, undo, copy, level, delete, close
	hand.pad("ButtonB")
	check("B puts the tool away", Build.tool == "pick" and Build.open, Build.tool)
	hand.aim(hand.cell(drill.x, drill.z))
	hand.pad("ButtonX")
	hand.wait(0.3)
	check("X turns the drill", factory().byId[drill.id].r == 1, factory().byId[drill.id].r)
	hand.pad("DPadLeft")
	hand.wait(0.3)
	check("left undoes it", factory().byId[drill.id].r == 0, factory().byId[drill.id].r)
	hand.pad("DPadRight")
	check("right copies it", Build.tool == "place" and Build.what.t == "drill", Build.tool)
	hand.pad("ButtonB")
	hand.aim(hand.cell(6, 5))
	hand.pad("ButtonY")
	hand.pad("ButtonA")
	hand.wait(0.3)
	check("Y and A delete", count("drill") == 1, count("drill"))
	hand.pad("ButtonB")
	hand.pad("ButtonB")
	check("B closes build mode", not Build.open, "open")
elseif not touch then
	-- keys: rotate, delete, undo, pick, close
	hand.key("Escape")
	check("escape puts the tool away", Build.tool == "pick", Build.tool)
	local spot = hand.cell(drill.x, drill.z)
	hand.reveal({ spot })
	local mx, my = hand.see(spot)
	client.mouse = Engine.Vector2.new(mx, my)
	hand.wait(0.1)
	hand.key("R")
	hand.wait(0.3)
	check("R turns the drill", factory().byId[drill.id].r == 1, factory().byId[drill.id].r)
	hand.key("Z")
	hand.wait(0.3)
	check("Z undoes it", factory().byId[drill.id].r == 0, factory().byId[drill.id].r)
	hand.key("One")
	check("number keys choose", Build.tool == "place", Build.tool)
	hand.key("Escape")
	hand.key("B")
	check("B closes build mode", not Build.open, "open")
else
	hand.press(find("done", find("Tools")), "done")
	check("done closes build mode", not Build.open, "open")
end

-- the other buttons of the menu come in while the player gets on
check("the first relic opened Explore", State.me.stats.relics == 1 and Hud.buttons.explore.Visible, `{State.me.stats.mined} rocks, {State.me.stats.relics} relics`)
check("some buttons are still missing", not Hud.buttons.contracts.Visible and not Hud.buttons.galaxy.Visible, menu())
cheat("level")
cheat("level")
hand.wait(16) -- the big messages
check("new buttons come in", Hud.buttons.core.Visible and Hud.buttons.contracts.Visible, `{menu()} at level {State.me.level}`)
check("with a sign", find("New", Hud.buttons.contracts) ~= nil, "none")
Windows.open("contracts") -- as a quest or a building does it
hand.wait(0.5)
check("the sign goes away however the window is opened", find("New", Hud.buttons.contracts) == nil, "still a sign")
Windows.close()
hand.wait(0.3)

-- research through the window
hand.walkView()
hand.press(Hud.buttons.research, "research")
hand.wait(0.5)
check("research opens", Windows.current == "research", Windows.current)
hand.press(buttonWith("Start", find("Windows")), "start research")
hand.wait(0.4)
check("research started", State.me.project and State.me.project.id == "logistics", State.me.project and State.me.project.id)
hand.press(find("Close", find("Windows")), "close")

-- all windows by their buttons
for _, name in { "today", "explore", "shop", "rewards", "contracts", "core", "rocket", "more" } do
	hand.press(Hud.buttons[name], name)
	hand.wait(0.5)
	check(`{name} opens`, Windows.current == name, Windows.current)
	check(`{name} is not new any more`, find("New", Hud.buttons[name]) == nil, "still a sign")
	hand.press(find("Close", find("Windows")), `close {name}`)
	check(`{name} closes`, Windows.current == nil, Windows.current)
end

-- the rocket, with cheats for the research and the parts
cheat("research")
for _ = 1, 4 do
	cheat("parts")
end
hand.wait(1)
hand.press(Hud.buttons.rocket, "rocket")
hand.wait(0.6)
local launch = buttonWith("LAUNCH", find("Windows"))
check("launch button", launch ~= nil, "missing")
local coresBefore = State.me.cores
hand.press(launch, "launch")
hand.wait(1.5)
check("the interface makes room", not Hud.visible(), "still there")
local eye = client.camera.CFrame.Position
hand.wait(3)
check("the camera films the rocket", (client.camera.CFrame.Position - eye).Magnitude > 1 and client.camera.CameraType == Engine.Enum.CameraType.Scriptable, client.camera.CameraType)
hand.wait(18)
check("launched", State.me.rocket.launched and State.me.cores > coresBefore, `{State.me.rocket.launched}, {State.me.cores} cores`)
local go = buttonWith("Continue")
check("the result is shown", go ~= nil, "missing")
hand.press(buttonWith("Share"), "share")
hand.wait(0.5)
local sent = client.prompts[#client.prompts]
check("a picture of the launch can go to friends", sent and sent[1] == "share" and sent[2] == "launch", sent and sent[1])
hand.press(go, "continue")
hand.wait(1.5)
check("the galaxy map opens", Windows.current == "galaxy", Windows.current)
check("and has a button now", Hud.buttons.galaxy.Visible, menu())
check("with a sign on it, because the map opened by itself", find("New", Hud.buttons.galaxy) ~= nil, "none")
check("the interface is back", Hud.visible(), "hidden")
check("the camera is mine again", client.camera.CameraType == Engine.Enum.CameraType.Custom, client.camera.CameraType)
hand.press(buttonWith("FLY!", find("Windows")), "fly")
hand.wait(0.6)
-- a flight plan for the next planet
local plans = find("Plans", find("Windows"))
check("flight plans to choose from", plans ~= nil and find("trade", plans) ~= nil and find("race", plans) ~= nil, "none")
hand.press(find("trade", plans), "a flight plan")
hand.press(find("Fly", plans), "fly with it")
hand.wait(6)
check("on the second planet", State.me.planet == 2, State.me.planet)
check("with the flight plan", State.me.flight == "trade", State.me.flight)
check("the island is empty", #factory().list == 0, #factory().list)
check("a new quest line", string.sub(quest(), 1, 1) == "c", quest())
check("a new sky", client.service("Lighting").ClockTime ~= 14.2, client.service("Lighting").ClockTime)
check("nothing covers the screen", Windows.current == nil and buttonWith("Continue") == nil, Windows.current)

-- star cores buy something for ever
hand.press(Hud.buttons.galaxy, "galaxy")
hand.wait(0.5)
hand.press(find("perks", find("Windows")) or buttonWith("Perks", find("Windows")), "perks tab")
hand.wait(0.5)
local cores = State.me.cores
for _, inst in find("Windows"):GetDescendants() do
	if inst:IsA("TextLabel") and string.find(inst.Text, "⭐", 1, true) and Engine.rect(inst) and inst:FindFirstAncestorOfClass("TextButton") and inst:FindFirstAncestorOfClass("TextButton").Name ~= "Close" then
		hand.press(inst:FindFirstAncestorOfClass("TextButton"), "a perk")
		hand.wait(0.6)
		if State.me.cores < cores then
			break
		end
	end
end
check("a perk is bought", State.me.cores < cores, State.me.cores)
if Windows.current then
	hand.press(find("Close", find("Windows")), "close")
end

-- building works on the new planet too
hand.walkView()
hand.press(Hud.buttons.build, "build")
hand.wait(0.6)
hand.press(BuildBar.tabs.Mining.root, "mining tab")
hand.press(BuildBar.cards.drill, "drill card")
hand.tapCell(-7, 4)
check("a drill on the new planet", count("drill") == 1, count("drill"))
if pad then
	hand.pad("DPadUp")
	check("up goes up a level", Build.level == 1, Build.level)
	hand.pad("DPadDown")
	check("down goes down again", Build.level == 0, Build.level)
	check("the controller shook", client.rumbles > 20, client.rumbles)
end

-- and saved
server:close()
check("no errors at the end", true)
print(`{process.args[1] or "pc"}: {passed} passed, {failed} failed, {math.floor(Engine.now)} seconds played`)
process.exit(if failed > 0 then 1 else 0)
