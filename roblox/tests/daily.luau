--!nocheck
-- Somebody who has played for a while uses everything that waits for a returning player, by
-- pressing the real buttons: tasks, the voyage, scouts, the museum, welcome back, photo mode.
-- lune run tests/daily.luau [loud|times]
local Engine = require("./engine/engine")
local process = require("@lune/process")
Engine.quiet = process.args[1] ~= "loud"

local CLIENT = "src/StarterPlayer/StarterPlayerScripts/Client/"
local passed, failed, reported = 0, 0, 0
local slow = os.clock()
local function check(name, ok, info)
	if process.args[1] == "times" and os.clock() - slow > 0.4 then
		print(`{string.format("%.1f", os.clock() - slow)} s until "{name}"`)
	end
	slow = os.clock()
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
local server = Engine.server(cloud, { studio = true })
server:start("src/ServerScriptService/Server/Main.server.luau")
local a = server:join({ id = 1, name = "Ada", width = 1280, height = 720 })
Engine.run(4, 1 / 20)
a.gui = a.localPlayer:FindFirstChild("PlayerGui")
a.State = a.require(CLIENT .. "State.luau")
a.Windows = a.require(CLIENT .. "UI/Windows.luau")
a.Build = a.require(CLIENT .. "Build.luau")
local Net = a.require(CLIENT .. "Net.luau")
local layer = a.gui:FindFirstChild("Windows"):FindFirstChildOfClass("Frame")

-- what is on the screen now: the open window, or everything
local function here()
	return if a.Windows.current then layer:FindFirstChild(a.Windows.current) else a.gui
end
local function part(name, inside)
	return (inside or here()):FindFirstChild(name, true)
end
local function cheat(...)
	local args = table.pack(...)
	Engine.task.spawn(function()
		local ok, why = Net.ask("cheat", table.unpack(args, 1, args.n))
		check(`test tool {args[1]}`, ok, why)
	end)
	Engine.run(0.5, 1 / 20)
end
-- a button that can be seen, by its name or by a word on it
local function button(name, inside)
	for _, inst in (inside or here()):GetDescendants() do
		local visible = Engine.data(inst).class.isA.GuiObject and Engine.rect(inst) ~= nil
		if visible and inst:IsA("TextButton") and inst.Name == name then
			return inst
		elseif visible and inst:IsA("TextLabel") and inst.Text == name and inst:FindFirstAncestorOfClass("TextButton") then
			return inst:FindFirstAncestorOfClass("TextButton")
		end
	end
	return nil
end
local function press(name, inside)
	local found = button(name, inside)
	check(`there is a button {name}`, found ~= nil, "no")
	if found then
		Engine.fire(found, "Activated", nil, 1)
		Engine.run(0.6, 1 / 20)
	end
	return found
end
local function reads(text, inside)
	for _, inst in (inside or here()):GetDescendants() do
		if inst:IsA("TextLabel") and string.find(inst.Text, text, 1, true) and Engine.rect(inst) then
			return true
		end
	end
	return false
end
cheat("level")
cheat("level")
Engine.run(30, 1 / 10)
check("levelling up went well", true)

-- today: go, swap, collect, the bonus
a.Windows.open("today")
Engine.run(0.6, 1 / 20)
local first = a.State.me.tasks.list[1].kind
press("Swap", part("Day"))
check("another task", a.State.me.tasks.list[1].kind ~= first and a.State.me.tasks.swapped == true, a.State.me.tasks.list[1].kind)
check("one swap a day", button("Swap", part("Day")) == nil, "still there")
local lead = button("Go")
if lead then
	Engine.fire(lead, "Activated", nil, 1)
	Engine.run(0.6, 1 / 20)
	check("Go leads somewhere", a.Windows.current ~= "today", a.Windows.current)
	a.Build.stop()
end
cheat("tasks")
a.Windows.open("today")
Engine.run(0.6, 1 / 20)
local flux = a.State.me.flux
for _, column in { "Day", "Week" } do
	for i = 1, 3 do
		press("Collect", part(`Task{i}`, part(column)))
	end
	press("Collect", part("Bonus", part(column)))
	Engine.run(1, 1 / 20)
end
check("tasks pay Flux", a.State.me.flux > flux + 100, `{flux} -> {a.State.me.flux}`)
check("all is collected", a.State.me.tasks.bonus and a.State.me.weekly.bonus)
Engine.run(12, 1 / 10)
check("the tasks of the day went well", true)

-- the voyage
for _ = 1, 10 do
	cheat("voyage")
end
Engine.run(20, 1 / 10)
a.Windows.open("today", "voyage")
Engine.run(0.6, 1 / 20)
for i = 1, 20 do
	press("Collect", part("Head"))
	check(`stop {i} is collected`, a.State.me.voyage.claimed == i, a.State.me.voyage.claimed)
end
check("nothing is left", reads("All collected!"))
Engine.run(30, 1 / 10)
check("the voyage went well", true)

-- a scout: send, call back, send, wait, unload
a.Windows.open("explore", "scouts")
Engine.run(0.6, 1 / 20)
press("Send Wren", part("belt"))
check("Wren is loading", a.State.me.scouts[1].to == "belt", a.State.me.scouts[1].to)
press("Cancel")
check("called back", a.State.me.scouts[1].to == "", a.State.me.scouts[1].to)
press("Send Wren", part("station"))
cheat("scouts")
Engine.run(1, 1 / 20)
check("Wren is away", a.State.me.scouts[1].back > 0 and reads("Back in"))
cheat("scouts")
Engine.run(6, 1 / 20)
press("Unload")
check("unloaded", a.State.me.scouts[1].to == "" and a.State.me.stats.scouts == 1, a.State.me.scouts[1].to)
Engine.run(12, 1 / 10)
check("a scout went well", true)

-- the whole museum
for _ = 1, 150 do
	Net.send("cheat", { "relic" })
	Engine.run(0.1, 1 / 20)
end
Engine.run(40, 1 / 10)
local Relics = a.require("src/ReplicatedStorage/Shared/Relics.luau")
check("every relic with every star", Relics.count(a.State.me.relics) == 40 and Relics.stars(a.State.me.relics, Relics.sets[1]) == 3, Relics.count(a.State.me.relics))
a.Windows.open("explore", "museum")
Engine.run(0.8, 1 / 20)
check("the museum says so", reads("40 of 40 relics"))
press("snow_globe")
check("a relic tells its story", reads("There is a tiny factory inside."))
check("the museum went well", true)

-- after some days away
cheat("credits")
cheat("offline")
cheat("back")
cheat("day")
a.Windows.open("back")
Engine.run(0.8, 1 / 20)
press("Collect everything")
Engine.run(3, 1 / 20)
check("everything is collected", a.State.me.back == 0 and not a.State.me.offline and not a.State.me.dailyReady, `{a.State.me.back} {a.State.me.offline} {a.State.me.dailyReady}`)
Engine.run(12, 1 / 10)
check("coming back went well", true)

-- the contract board on a new planet
a.Windows.open("contracts")
Engine.run(0.6, 1 / 20)
check("why there are no contracts yet", reads("Sell something first."), "another text")

-- photo mode: fly, take a picture, and everything is as before
a.Windows.close()
local Photo = a.require(CLIENT .. "Photo.luau")
local Scene = a.require(CLIENT .. "Scene.luau")
local usual = a.camera.CameraType
Photo.start()
Engine.run(1, 1 / 20)
check("photo mode clears the screen", Scene.playing and not button("shop"))
Engine.fire(a.service("UserInputService"), "InputBegan", { KeyCode = Engine.Enum.KeyCode.B, UserInputType = Engine.Enum.UserInputType.Keyboard }, false)
Engine.run(0.5, 1 / 20)
check("the B key does not build in there", not a.Build.open)
press("Fly around")
local eye = a.camera.CFrame.Position
Engine.run(1, 1 / 20)
check("the camera flies", (a.camera.CFrame.Position - eye).Magnitude > 0.5)
check("nothing to share yet", button("Share") == nil)
press("Photo")
Engine.run(1.5, 1 / 20)
check("a picture is offered to the gallery", a.prompts[#a.prompts] and a.prompts[#a.prompts][1] == "gallery")
press("Share")
check("and can go to friends", a.prompts[#a.prompts][1] == "share" and a.prompts[#a.prompts][3] == "rbxtemp://1", a.prompts[#a.prompts][1])
press("Done")
Engine.run(1, 1 / 20)
check("why sharing is nice", reads("bring a present for both"))
check("back to the game", not Scene.playing and button("shop") ~= nil and a.camera.CameraType == usual, a.camera.CameraType)
check("photo mode went well", true)


server:close()
check("no errors at the end", true)
print(`{passed} passed, {failed} failed`)
process.exit(if failed > 0 then 1 else 0)
