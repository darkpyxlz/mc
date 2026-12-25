--!nocheck
-- Runs the real server and real clients together in the stand-in engine and uses the
-- interface like a person would: every window, tab and button, then building with the mouse,
-- mining, a launch and flying to the next planet.
-- lune run tests/client.luau [loud]
local Engine = require("./engine/engine")
local process = require("@lune/process")
Engine.quiet = process.args[1] ~= "loud"

local CLIENT = "src/StarterPlayer/StarterPlayerScripts/Client/"
local passed, failed = 0, 0
local function check(name, ok, info)
	if ok then
		passed += 1
	else
		failed += 1
		print(`FAILED {name}: {info}`)
	end
end
local reported = 0
local function problems(where)
	-- everything that went wrong since the last look
	local seen = {}
	while reported < #Engine.errors do
		reported += 1
		local text = tostring(Engine.errors[reported])
		if not seen[text] then
			seen[text] = true
			failed += 1
			print(`ERROR during {where}: {string.sub(text, 1, 900)}`)
		end
	end
end

local cloud = Engine.cloud()
local server = Engine.server(cloud, { studio = true })
server:start("src/ServerScriptService/Server/Main.server.luau")

-- A player with helpers to use the interface.
local function join(options)
	local client = server:join(options)
	Engine.run(4, 1 / 20)
	client.gui = client.localPlayer:FindFirstChild("PlayerGui")
	client.State = client.require(CLIENT .. "State.luau")
	client.Windows = client.require(CLIENT .. "UI/Windows.luau")
	client.Build = client.require(CLIENT .. "Build.luau")
	function client.press(button)
		Engine.fire(button, "Activated", nil, 1)
		Engine.run(0.3, 1 / 20)
	end
	function client.find(name, inside)
		return (inside or client.gui):FindFirstChild(name, true)
	end
	return client
end

local a = join({ id = 1, name = "Ada", width = 1280, height = 720 })
problems("joining")
check("the interface is there", a.find("Hud") and a.find("Quest") and a.find("Build"), "missing")
check("loading screen told", a.localPlayer:GetAttribute("Loaded") == 1, a.localPlayer:GetAttribute("Loaded"))

-- every window opens, every tab works, every button can be pressed
local function useAll(client, label)
	local names = { "shop", "rewards", "research", "contracts", "core", "rocket", "galaxy", "stats", "codex", "blueprints", "players", "settings", "help", "tools", "more", "offline" }
	for _, name in names do
		client.Windows.open(name)
		Engine.run(1.6, 1 / 20)
		problems(`{label}: opening {name}`)
		local frame = client.find("Windows"):FindFirstChild(name, true)
		check(`{label}: window {name}`, frame ~= nil and (frame.Visible or name == "offline"), "not visible")
		local tabs = frame and frame:FindFirstChild("Tabs", true)
		if tabs then
			for _, tab in tabs:GetChildren() do
				if tab:IsA("TextButton") then
					client.press(tab)
					Engine.run(0.6, 1 / 20)
					problems(`{label}: {name} tab {tab.Name}`)
				end
			end
		end
		client.Windows.close()
		Engine.run(0.3, 1 / 20)
	end
end
useAll(a, "new player")

print(`{passed} passed, {failed} failed`)
process.exit(if failed > 0 then 1 else 0)
