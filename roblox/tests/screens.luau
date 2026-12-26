--!nocheck
-- Opens every window on a PC, a phone and a tablet, and looks for text that does not fit,
-- things outside the screen and buttons that cover each other.
-- lune run tests/screens.luau
local Engine = require("./engine/engine")
local process = require("@lune/process")
Engine.quiet = true

local CLIENT = "src/StarterPlayer/StarterPlayerScripts/Client/"
local data = Engine.data
local problems, seen = 0, {}

local function path(inst)
	local words = {}
	while inst and not data(inst).class.isA.LayerCollector do
		table.insert(words, 1, inst.Name)
		inst = inst.Parent
	end
	return table.concat(words, ".")
end

local function report(where, kind, inst, info)
	local key = kind .. path(inst) .. info
	if seen[key] then
		return
	end
	seen[key] = true
	problems += 1
	print(`{where}: {kind}: {path(inst)} {info}`)
end

-- looks at everything that can be seen
local function look(client, where)
	local size = client.camera.ViewportSize
	for _, gui in client.gui:GetChildren() do
		if not data(gui).class.isA.LayerCollector or not gui.Enabled then
			continue
		end
		Engine.rect(gui)
		local function walk(inst, clip, hidden)
			for _, child in data(inst).children do
				local d = data(child)
				if not d.class.isA.GuiObject or not child.Visible then
					continue
				end
				local r = d.rect
				local x0, y0, x1, y1 = math.max(clip[1], r.x), math.max(clip[2], r.y), math.min(clip[3], r.x + r.w), math.min(clip[4], r.y + r.h)
				if r.text and child.Text ~= "" and child.TextTransparency < 1 then
					local t = r.text
					if t.w > t.rw + 2 or t.h > t.rh * 1.16 + 3 then
						report(where, "text too big", child, `"{child.Text}" needs {math.floor(t.w / r.s)}x{math.floor(t.h / r.s)}, has {math.floor(t.rw / r.s)}x{math.floor(t.rh / r.s)}`)
					end
				end
				if d.class.isA.GuiButton and not hidden and (r.x < -3 or r.y < -3 or r.x + r.w > size.X + 3 or r.y + r.h > size.Y + 3) then
					report(where, "outside the screen", child, `{math.floor(r.x)},{math.floor(r.y)} {math.floor(r.w)}x{math.floor(r.h)}`)
				end
				-- a button should be what you hit in its middle
				-- (an open window covers everything behind it, and that is fine)
				local behind = client.Windows.current and gui.Name ~= "Windows"
				if d.class.isA.GuiButton and not hidden and not behind and child.Name ~= "Shade" and x1 - x0 > r.w * 0.9 and y1 - y0 > r.h * 0.9 then
					local hit = Engine.guiAt(client, r.x + r.w / 2, r.y + r.h / 2)
					if hit and hit ~= child and not child:IsDescendantOf(hit) and not hit:IsDescendantOf(child) then
						report(where, "covered", child, `by {path(hit)}`)
					end
				end
				local scrolls = d.class.name == "ScrollingFrame"
				walk(child, if child.ClipsDescendants or scrolls then { x0, y0, x1, y1 } else clip, hidden or scrolls)
			end
		end
		walk(gui, { -9999, -9999, 9999, 9999 }, false)
	end
end

local cloud = Engine.cloud()
local server = Engine.server(cloud, { studio = true })
server:start("src/ServerScriptService/Server/Main.server.luau")

local only = process.args[1]
for i, screen in {
	{ name = "pc", width = 1280, height = 720 },
	{ name = "big", width = 1920, height = 1080 },
	{ name = "phone", width = 844, height = 390, touch = true },
	{ name = "tablet", width = 1024, height = 768, touch = true },
} do
	if only and only ~= screen.name then
		continue
	end
	local client = server:join({ id = i, name = "Player" .. i, width = screen.width, height = screen.height, touch = screen.touch })
	Engine.run(5, 1 / 15)
	client.gui = client.localPlayer:FindFirstChild("PlayerGui")
	local Windows = client.require(CLIENT .. "UI/Windows.luau")
	client.Windows = Windows
	local Build = client.require(CLIENT .. "Build.luau")
	local Hud = client.require(CLIENT .. "UI/Hud.luau")
	local Net = client.require(CLIENT .. "Net.luau")
	local function cheat(...)
		local args = table.pack(...)
		Engine.task.spawn(function()
			Net.ask("cheat", table.unpack(args, 1, args.n))
		end)
		Engine.run(0.3, 1 / 15)
	end

	local function everything(who)
		look(client, `{who} hud`)
		for _, name in { "shop", "rewards", "research", "contracts", "core", "rocket", "galaxy", "stats", "codex", "blueprints", "players", "settings", "help", "tools", "more", "today", "explore", "back" } do
			Windows.open(name)
			Engine.run(1.2, 1 / 15)
			look(client, `{who} {name}`)
			local frame = client.gui:FindFirstChild("Windows"):FindFirstChild(name, true)
			local tabs = frame and frame:FindFirstChild("Tabs", true)
			if tabs then
				for _, tab in tabs:GetChildren() do
					if tab:IsA("TextButton") then
						Engine.fire(tab, "Activated", nil, 1)
						Engine.run(0.8, 1 / 15)
						look(client, `{who} {name}/{tab.Name}`)
					end
				end
			end
		end
		Windows.close()
		Engine.run(0.5, 1 / 15)
		Build.start()
		Engine.run(1, 1 / 15)
		look(client, `{who} build mode`)
		-- the badges at the right and the level switch need room next to each other
		local switch, chips = client.gui:FindFirstChild("Levels", true), client.gui:FindFirstChild("Hud"):FindFirstChild("Chips", true)
		local r = Engine.rect(switch)
		for _, chip in chips:GetChildren() do
			local c = if chip:IsA("GuiObject") and chips.Visible then Engine.rect(chip) else nil
			if c and c.x < r.x + r.w and r.x < c.x + c.w and c.y < r.y + r.h and r.y < c.y + c.h then
				report(`{who} build mode`, "overlap", chip, "with the level switch")
			end
		end
		Build.stop()
		Engine.run(0.5, 1 / 15)
	end

	everything(screen.name)

	-- somebody far into the game, on the last planet, with everything going on at once
	for _ = 1, 4 do
		cheat("level")
	end
	cheat("planet", 5)
	Engine.run(4, 1 / 15)
	cheat("research")
	cheat("demo")
	for _ = 1, 4 do
		cheat("credits")
		cheat("flux")
		cheat("cores")
		cheat("voyage")
	end
	for _ = 1, 25 do
		cheat("relic")
	end
	for _, name in { "surge", "tasks", "day", "offline", "back" } do
		cheat(name)
	end
	cheat("event", "rush")
	cheat("product", "server_boost")
	cheat("product", "boost_60")
	Engine.run(50, 1 / 6) -- the messages
	Hud.tip("Drag belts from the arrow of a machine to the next one, or to the Core.")
	everything(`{screen.name} late`)
	Hud.tip(nil)
	-- the window of one machine of each kind
	local State = client.require(CLIENT .. "State.luau")
	local kinds = {}
	for _, entity in State.plots[State.plot].factory.list do
		if not kinds[entity.t] then
			kinds[entity.t] = true
			Windows.open("inspect", entity.id)
			Engine.run(1.2, 1 / 15)
			look(client, `{screen.name} {entity.t}`)
		end
	end
	Windows.close()
	server:leave(client.player)
	Engine.run(1, 1 / 15)
end
for _, text in Engine.errors do
	problems += 1
	print("ERROR", string.sub(tostring(text), 1, 500))
end
print(`{problems} problems`)
process.exit(if problems > 0 then 1 else 0)
