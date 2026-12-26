--!nocheck
-- Plays the game in the stand-in engine and writes what the player sees to files that
-- tests/preview/shoot.mjs turns into pictures.
-- lune run tests/preview.luau <folder> <scene,scene,...> [planet] [touch|pad|padphone]
local Engine = require("./engine/engine")
local Dump = require("./engine/dump")
local process = require("@lune/process")
Engine.quiet = true

local folder, wanted = process.args[1], string.split(process.args[2] or "start", ",")
local planet = tonumber(process.args[3] or "1")
local touch = process.args[4] == "touch"
local CLIENT = "src/StarterPlayer/StarterPlayerScripts/Client/"
local CF, V3 = Engine.CFrame, Engine.Vector3

local cloud = Engine.cloud()
local server = Engine.server(cloud, { studio = true })
server:start("src/ServerScriptService/Server/Main.server.luau")
local small = touch or process.args[4] == "padphone"
local client = server:join({ id = 1, name = "Ada", width = if small then 844 else 1280, height = if small then 390 else 720, touch = touch, pad = string.sub(process.args[4] or "", 1, 3) == "pad" })
Engine.run(4, 1 / 30)
local Places = client.require("src/ReplicatedStorage/Shared/Places.luau")
local Net = client.require(CLIENT .. "Net.luau")
local Windows = client.require(CLIENT .. "UI/Windows.luau")
local Build = client.require(CLIENT .. "Build.luau")
local base = Places.plot(1)

local function ask(...)
	local args, out = table.pack(...), nil
	Engine.task.spawn(function()
		out = table.pack(Net.ask(table.unpack(args, 1, args.n)))
	end)
	for _ = 1, 200 do
		if out then
			break
		end
		Engine.step(1 / 30)
	end
	return out[1], out[2]
end
if planet > 1 then
	ask("cheat", "planet", planet)
	Engine.run(6, 1 / 30)
end

-- other planets need another factory: tools/demo.luau writes them to files
if process.args[5] then
	local text = require("@lune/fs").readFile(process.args[5])
	local Demo = server.require("src/ReplicatedStorage/Shared/Demo.luau")
	Demo.layout = string.match(text, 'layout = "(.-)"')
	Demo.land = tonumber(string.match(text, "land = (%d+)"))
end

-- looks from one place on the island to another
local function view(fx, fy, fz, tx, ty, tz, fov)
	return { CF.lookAt((base * CF.new(fx, fy, fz)).Position, (base * CF.new(tx, ty, tz)).Position), fov or 70 }
end
-- behind the character, like Roblox's own camera
local function follow(back, up)
	local spot = client.localPlayer.Character:GetPivot().Position
	return { CF.lookAt(spot + base:VectorToWorldSpace(V3.new(0, up, back)), spot + base:VectorToWorldSpace(V3.new(0, 2, -12))), 70 }
end
local function shoot(name, camera, options)
	options = options or {}
	if camera then
		client.camera.CFrame, client.camera.FieldOfView = camera[1], camera[2]
		Engine.run(0.3, 1 / 30)
	end
	Dump.write(client, `{folder}/{name}.json`, options)
end

local suffix = if planet > 1 then tostring(planet) else ""
local scenes = {}
function scenes.start()
	shoot("start" .. suffix, follow(22, 9))
end
function scenes.island()
	shoot("island" .. suffix, view(-120, 95, 150, 0, 10, -30), { gui = false })
end
function scenes.back()
	shoot("back" .. suffix, view(95, 40, -90, 0, 24, -186), { gui = false })
end
function scenes.plaza()
	shoot("plaza" .. suffix, view(60, 60, 420, 0, 10, 520), { gui = false })
end
function scenes.space()
	shoot("space" .. suffix, view(0, 12, -100, 0, 60, -400), { gui = false })
end
function scenes.factory()
	ask("cheat", "demo")
	Engine.run(25, 1 / 30)
	shoot("factory" .. suffix, view(-66, 52, 76, -2, 4, -6), { gui = false })
	shoot("factory_ui" .. suffix, view(40, 30, 58, -4, 6, -2))
end
function scenes.windows()
	for _, name in { "shop", "rewards", "research", "contracts", "core", "rocket", "galaxy", "stats", "codex", "blueprints", "players", "settings", "help", "more", "today", "explore" } do
		Windows.open(name)
		Engine.run(0.8, 1 / 30)
		shoot("w_" .. name .. suffix, nil, { seconds = 0.1 })
	end
	Windows.close()
end
function scenes.build()
	ask("cheat", "research")
	Build.start()
	Engine.run(1.5, 1 / 30)
	shoot("build" .. suffix)
	-- placing a machine: the pointer is over the ground
	Build.choose("smelter")
	client.mouse = if touch then Engine.Vector2.new(560, 150) else Engine.Vector2.new(780, 430)
	Engine.run(0.6, 1 / 30)
	shoot("build_place" .. suffix)
	Build.setTool("pick")
	Build.toggleView()
	Engine.run(1.5, 1 / 30)
	shoot("build_top" .. suffix)
end
function scenes.phone()
	shoot("p_hud", follow(18, 8))
	for _, name in { "shop", "research", "rocket", "galaxy", "codex", "rewards" } do
		Windows.open(name)
		Engine.run(0.8, 1 / 30)
		shoot("p_" .. name, nil, { seconds = 0.1 })
	end
	Windows.close()
end
local function press(name, inside)
	for _, inst in (inside or client.localPlayer.PlayerGui):GetDescendants() do
		if inst.Name == name and Engine.data(inst).class.isA.GuiButton and Engine.rect(inst) then
			Engine.fire(inst, "Activated", nil, 1)
			Engine.run(0.8, 1 / 30)
			return
		end
	end
	error(`no button {name}`)
end
-- somebody who plays for a while already
local function veteran()
	ask("cheat", "level")
	ask("cheat", "level")
	for _ = 1, 26 do
		ask("cheat", "relic")
	end
	for _ = 1, 2 do
		ask("cheat", "voyage")
	end
	Engine.run(45, 1 / 10) -- the messages
	for _, name in { "shop", "rewards", "research", "contracts", "core", "rocket", "galaxy", "today", "explore" } do
		Windows.open(name) -- no signs that say "new"
		Engine.run(0.1, 1 / 20)
	end
	Windows.close()
	Engine.run(0.5, 1 / 20)
end
-- the first minute: few buttons, and a tip for somebody who waits
function scenes.first()
	local small = if small then "p_" else ""
	Engine.run(27, 1 / 10)
	shoot(`{small}first`, follow(18, 8))
end
function scenes.daily()
	local mark = if small then "p_" else "w_"
	veteran()
	Windows.open("today")
	Engine.run(0.8, 1 / 30)
	press("tasks", client.localPlayer.PlayerGui.Windows)
	shoot(`{mark}today{suffix}`, nil, { seconds = 0.1 })
	press("voyage", client.localPlayer.PlayerGui.Windows)
	shoot(`{mark}voyage{suffix}`, nil, { seconds = 0.1 })
	Windows.open("explore")
	Engine.run(0.8, 1 / 30)
	shoot(`{mark}scouts{suffix}`, nil, { seconds = 0.1 })
	press("museum", client.localPlayer.PlayerGui.Windows)
	shoot(`{mark}museum{suffix}`, nil, { seconds = 0.1 })
	Windows.close()
	Engine.run(1, 1 / 30)
	shoot(`{mark}hud_all{suffix}`, follow(18, 8))
end
-- choosing a flight plan, and what waits after a few days away
function scenes.plans()
	local mark = if small then "p_" else "w_"
	ask("cheat", "planet", 3)
	Engine.run(6, 1 / 30)
	ask("cheat", "research")
	for _ = 1, 5 do
		ask("cheat", "parts")
	end
	client.require(CLIENT .. "UI/RocketPanel.luau").onLaunch()
	Engine.run(21, 1 / 30)
	shoot(`{mark}result`, nil, { seconds = 0.4 })
	for _, inst in client.localPlayer.PlayerGui:GetDescendants() do
		if inst:IsA("TextLabel") and inst.Text == "Continue" and Engine.rect(inst) then
			Engine.fire(inst:FindFirstAncestorOfClass("TextButton"), "Activated", nil, 1)
			break
		end
	end
	Engine.run(16, 1 / 10) -- the messages
	Windows.open("galaxy")
	Engine.run(1, 1 / 30)
	shoot(`{mark}galaxy_open`, nil, { seconds = 0.1 })
	local card = client.localPlayer.PlayerGui.Windows:FindFirstChild("glacia", true)
	for _, inst in card:GetDescendants() do
		if Engine.data(inst).class.isA.GuiButton then
			Engine.fire(inst, "Activated", nil, 1)
		end
	end
	Engine.run(0.6, 1 / 30)
	shoot(`{mark}plans`, nil, { seconds = 0.1 })
	Windows.close()
end
function scenes.welcome()
	local mark = if small then "p_" else "w_"
	ask("cheat", "demo")
	veteran()
	Engine.run(12, 1 / 10)
	ask("cheat", "offline")
	Engine.run(0.5, 1 / 30)
	ask("cheat", "back")
	Engine.run(0.5, 1 / 30)
	Windows.open("back")
	Engine.run(0.8, 1 / 30)
	shoot(`{mark}back`, nil, { seconds = 0.1 })
	Windows.close()
end
-- the island of somebody with a full museum, ships at the dock and hearts at the gate
function scenes.sights()
	ask("cheat", "demo")
	veteran()
	for _ = 1, 60 do
		ask("cheat", "relic")
	end
	Engine.run(30, 1 / 10)
	local gone = { gui = false }
	shoot("museum" .. suffix, view(0, 14, 128, 0, 6, 190), gone)
	shoot("museum_side" .. suffix, view(48, 26, 212, 0, 4, 176), gone)
	shoot("dock" .. suffix, view(74, 34, 100, 77, 2, 152), gone)
	shoot("gate" .. suffix, view(0, 9, 172, 0, 9, 134), gone)
	shoot("overview" .. suffix, view(-10, 90, 260, 0, 0, 90), gone)
end
function scenes.nova()
	local gone = { gui = false }
	local eye = view(0, 20, 380, 0, 22, 440)
	shoot("nova_empty", eye, gone)
	ask("cheat", "nova", 0.6)
	Engine.run(3, 1 / 30)
	shoot("nova_more", eye, gone)
	ask("cheat", "nova", 1)
	for _ = 1, 90 do
		Engine.step(1 / 30)
		if client.require(CLIENT .. "State.luau").novaFull() < 0.5 then
			break
		end
	end
	Engine.run(0.35, 1 / 30)
	shoot("nova_burst", view(-20, 40, 120, 0, 60, 440), { seconds = 0.3 })
end
function scenes.photo()
	local mark = if small then "p_" else ""
	ask("cheat", "demo")
	Engine.run(12, 1 / 15)
	client.require(CLIENT .. "Photo.luau").start()
	Engine.run(1.5, 1 / 30)
	shoot(`{mark}photo`, nil, { seconds = 0.6 })
	press("Take")
	Engine.run(1, 1 / 30)
	shoot(`{mark}photo_taken`, nil, { seconds = 0.6 })
end
-- windows of a running factory, and one of its machines
function scenes.busy()
	local mark = if small then "p_" else "w_"
	ask("cheat", "demo")
	Engine.run(25, 1 / 15)
	for _, name in { "core", "stats", "rocket", "contracts" } do
		Windows.open(name)
		Engine.run(0.8, 1 / 30)
		shoot(`{mark}busy_{name}{suffix}`, nil, { seconds = 0.1 })
	end
	local State = client.require(CLIENT .. "State.luau")
	for _, entity in State.plots[State.plot].factory.list do
		if entity.t == "assembler" then
			Windows.open("inspect", entity.id)
			Engine.run(0.8, 1 / 30)
			shoot(`{mark}busy_inspect{suffix}`, nil, { seconds = 0.1 })
			break
		end
	end
	Windows.close()
end
-- the short flight to the rocket
function scenes.tour()
	client.camera.CFrame = follow(18, 8)[1] -- where the camera of a player would be
	client.require(CLIENT .. "Tour.luau").rocket()
	Engine.run(1.3, 1 / 30)
	for i = 1, 3 do
		shoot(`tour{i}{suffix}`, nil, { seconds = 0.1 })
		Engine.run(1.4, 1 / 30)
	end
	Engine.run(3, 1 / 30)
end
-- the launch, from the countdown to the prize
function scenes.launch()
	if process.args[5] then
		ask("cheat", "demo")
	else
		ask("cheat", "research")
	end
	for _ = 1, 4 do
		ask("cheat", "parts")
	end
	Engine.run(if process.args[5] then 20 else 2, 1 / 30)
	client.require(CLIENT .. "UI/RocketPanel.luau").onLaunch()
	local at = 0
	for i, t in { 1.4, 4.2, 5.6, 7.4, 10.5, 17 } do
		Engine.run(t - at, 1 / 30)
		at = t
		shoot(`launch{i}{suffix}`, nil, { seconds = 0.4 })
	end
end
-- pictures for the store page
local STORE = { gui = false, signs = false, seconds = 0.8 }
local function hideGuide()
	client.require(CLIENT .. "UI/Hud.luau").setVisible(false) -- the arrow goes with it
end
function scenes.liftoff()
	ask("cheat", "demo")
	for _ = 1, 4 do
		ask("cheat", "parts")
	end
	hideGuide()
	Engine.run(20, 1 / 30)
	client.require(CLIENT .. "UI/RocketPanel.luau").onLaunch()
	Engine.run(7.3, 1 / 30)
	for name, eye in {
		a = view(38, 18, -262, 4, 46, -170, 62), b = view(-36, 12, -256, 2, 48, -172, 66), c = view(24, 9, -250, 0, 52, -180, 74), d = view(-60, 40, -262, 6, 40, -150, 60),
	} do
		Dump.write(client, `{folder}/liftoff{suffix}_{name}.json`, { seconds = 0.03, gui = false, signs = false, camera = eye })
	end
end
-- the working factory from a few sides
function scenes.store()
	ask("cheat", "demo")
	hideGuide()
	Engine.run(25, 1 / 30)
	for name, eye in {
		front = view(0, 40, 70, 0, 14, -50, 62), side = view(58, 30, -24, 2, 9, -4, 58), corner = view(-84, 44, 62, -14, 2, -8, 56), low = view(-34, 17, 40, 4, 12, -10, 62),
	} do
		shoot(`store{suffix}_{name}`, eye, STORE)
	end
end
-- the loading screen while it moves
function scenes.loading()
	local late = server:join({ id = 9, name = "Eve", width = 1280, height = 720, client = "src/ReplicatedFirst/Loading.client.luau" })
	Engine.run(1.2, 1 / 30)
	late.localPlayer:SetAttribute("Loaded", 0.45)
	Engine.run(0.6, 1 / 30)
	Dump.write(late, `{folder}/loading.json`, {})
end
-- every building next to each other, with its name
function scenes.models()
	local Models = client.require(CLIENT .. "World/Models.luau")
	local Buildings = client.require("src/ReplicatedStorage/Shared/Buildings.luau")
	local Parts = client.require(CLIENT .. "World/Parts.luau")
	local world = client.service("Workspace")
	for _, child in world:GetChildren() do
		if child.ClassName == "Folder" or child.ClassName == "Model" then
			child:Destroy()
		end
	end
	client.gui = client.localPlayer:FindFirstChild("PlayerGui")
	local columns, row, at = 9, 0, 0
	local floor = Parts.make(world, "Block", V3.new(400, 1, 300), CF.new(0, 599.5, 0), Parts.rgb(0x46557A), {})
	floor.Name = "Floor"
	local list = {}
	for _, def in Buildings.list do
		table.insert(list, def)
	end
	for i, def in list do
		local c, r = (i - 1) % columns, (i - 1) // columns
		local built = Models.build(def.id, math.min(def.maxMk or 1, tonumber(process.args[6] or "1")), 0x39C6FF, false, CF.new((c - (columns - 1) / 2) * 20, 600, (r - 1.5) * 24), true)
		for _, emitter in built.emitters do
			emitter.Enabled = true
		end
		built.model.Parent = world
		local sign = Parts.make(world, "Block", V3.new(0.1, 0.1, 0.1), CF.new((c - (columns - 1) / 2) * 20, 600.5, (r - 1.5) * 24 + 10), Parts.rgb(0), { transparency = 1 })
		local gui = Engine.make("BillboardGui", client)
		gui.Size = Engine.UDim2.fromOffset(150, 20)
		gui.AlwaysOnTop = true
		gui.MaxDistance = 1000
		local text = Engine.make("TextLabel", client)
		text.Size = Engine.UDim2.fromScale(1, 1)
		text.Text = def.id
		text.TextSize = 15
		text.BackgroundTransparency = 1
		text.TextColor3 = Parts.rgb(0xFFFFFF)
		text.Font = Engine.Enum.Font.GothamBold
		text.Parent = gui
		gui.Parent = sign
	end
	for i, z in { -36, -12, 12, 36 } do
		for j, x in { -40, 40 } do
			shoot(`models_{i}{j}`, { CF.lookAt(V3.new(x, 632, z + 48), V3.new(x, 604, z)), 58 }, { gui = false, seconds = 1.2 })
		end
	end
end
for _, name in wanted do
	scenes[name]()
end
for _, text in Engine.errors do
	print("ERROR", string.sub(tostring(text), 1, 700))
end
