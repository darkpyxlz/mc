--!strict
-- The smaller windows: the menu behind "More", settings, blueprints, players, welcome back
-- and the test tools for Roblox Studio.

local Players = game:GetService("Players")
local SocialService = game:GetService("SocialService")

local Config = require("@game/ReplicatedStorage/Shared/Config")
local Factory = require("@game/ReplicatedStorage/Shared/Factory")
local Format = require("@game/ReplicatedStorage/Shared/Format")
local Planets = require("@game/ReplicatedStorage/Shared/Planets")
local Build = require("../Build")
local Net = require("../Net")
local State = require("../State")
local Kit = require("./Kit")
local Toasts = require("./Toasts")
local Windows = require("./Windows")

local C = Kit.colors
local new = Kit.new
local LEFT = Enum.TextXAlignment.Left

local Menus = {}

-- More ----------------------------------------------------------------------------------------

local function more(body: any): (any?) -> ()
	local grid = new("Frame", { Name = "Grid", BackgroundTransparency = 1, Size = UDim2.fromScale(1, 1), _grid = { 142, 112, 12, "center" }, Parent = body })
	local order = 0
	local function tile(icon: string, text: string, color: number, on: () -> ())
		order += 1
		local button = Kit.button({ Name = text, color = color, corner = 18, LayoutOrder = order, Parent = grid, on = on })
		new("TextLabel", { Text = icon, TextSize = 44, Size = UDim2.new(1, 0, 0, 64), Position = UDim2.fromOffset(0, 8), Parent = button.face, ZIndex = 3 })
		Kit.title(text, 17, { Size = UDim2.new(1, 0, 0, 22), Position = UDim2.new(0, 0, 1, -34), Parent = button.face, ZIndex = 3 })
	end
	local function window(name: string): () -> ()
		return function()
			Windows.open(name)
		end
	end
	tile("📈", "Production", C.green, window("stats"))
	tile("📖", "Codex", C.blue, window("codex"))
	tile("📘", "Blueprints", C.violet, window("blueprints"))
	tile("👥", "Players", C.orange, window("players"))
	tile("🏛️", "Plaza", C.cyan, function()
		Windows.close()
		Net.send("go", { "plaza" })
	end)
	tile("🏠", "My Island", C.green, function()
		Windows.close()
		Net.send("go", { "home" })
	end)
	tile("⚙️", "Settings", C.grey, window("settings"))
	tile("❓", "How to play", C.pink, window("help"))
	if State.studio then
		tile("🧪", "Test tools", C.red, window("tools"))
	end
	return function() end
end

-- Settings -------------------------------------------------------------------------------------------

local function change(name: string, value: any)
	State.me.settings[name] = value
	State.changed({ "settings" })
	Net.send("settings", { { [name] = value } })
end

local function settings(body: any): (any?) -> ()
	local list = Kit.scroll({ Name = "List", Size = UDim2.fromScale(1, 1), _list = { "y", 8, "left", "top" }, _pad = { 3, 3, 10, 6 }, Parent = body })
	local order = 0
	local function row(icon: string, title: string, text: string): any
		order += 1
		local card = Kit.card({ Name = title, Size = UDim2.new(1, 0, 0, 62), LayoutOrder = order, Parent = list })
		new("TextLabel", { Text = icon, TextSize = 28, Size = UDim2.fromOffset(52, 62), Position = UDim2.fromOffset(4, 0), Parent = card })
		Kit.title(title, 17, { Size = UDim2.new(1, -330, 0, 22), Position = UDim2.fromOffset(58, 9), TextXAlignment = LEFT, Parent = card })
		Kit.text(text, 13, { Size = UDim2.new(1, -330, 0, 18), Position = UDim2.fromOffset(58, 33), TextXAlignment = LEFT, Parent = card })
		return card
	end
	local function volume(icon: string, title: string, text: string, name: string, default: number)
		local card = row(icon, title, text)
		Kit.slider({ AnchorPoint = Vector2.new(1, 0.5), Position = UDim2.new(1, -12, 0.5, 0), Size = UDim2.fromOffset(240, 40), Parent = card }, State.setting(name, default), function(value: number, finished: boolean)
			State.me.settings[name] = value
			State.changed({ "settings" })
			if finished then
				Net.send("settings", { { [name] = value } })
			end
		end)
	end
	local sets: { () -> () } = {}
	local function switch(icon: string, title: string, text: string, name: string, default: boolean)
		local card = row(icon, title, text)
		local set = Kit.switch({ AnchorPoint = Vector2.new(1, 0.5), Position = UDim2.new(1, -14, 0.5, 0), Parent = card }, State.setting(name, default), function(value: boolean)
			change(name, value)
		end)
		table.insert(sets, function()
			set(State.setting(name, default))
		end)
	end
	volume("🎵", "Music", "How loud the music is", "music", 0.6)
	volume("🔊", "Sounds", "Clicks, machines and rockets", "sound", 1)
	local card = row("✨", "Graphics", "Lower it if the game stutters")
	local buttons = new("Frame", { BackgroundTransparency = 1, AnchorPoint = Vector2.new(1, 0.5), Position = UDim2.new(1, -10, 0.5, 0), Size = UDim2.fromOffset(300, 42), _list = { "x", 6, "right", "center" }, Parent = card })
	local choices = {}
	for i, choice in { { 3, "Auto" }, { 0, "Low" }, { 1, "Medium" }, { 2, "High" } } do
		choices[choice[1]] = Kit.button({ text = choice[2], size = 14, corner = 10, color = C.card2, Size = UDim2.fromOffset(68, 38), LayoutOrder = i, Parent = buttons, on = function()
			change("quality", choice[1])
		end })
	end
	table.insert(sets, function()
		for value, button in choices do
			button:set(nil, if value == State.setting("quality", 3) then C.violet else C.card2)
		end
	end)
	switch("🎥", "Camera shake", "Launches and meteors shake the screen", "shake", true)
	switch("📳", "Vibration", "Phones and controllers buzz when you mine and launch", "rumble", true)
	switch("⚡", "Flashing effects", "Turn off for calmer lights and no confetti", "flash", true)
	switch("🗺️", "Build from above", "Start building in the flat 2D view", "topDown", false)
	switch("👆", "Hints", "The arrow that shows what to do next", "hints", true)
	switch("🏷️", "Name tags", "Names and levels above players", "names", true)
	if State.me.passes.mining_drone then
		switch("🌩️", "Save my Surge", "The drone does not set off Surges by itself", "holdSurge", false)
	end
	return function()
		for _, set in sets do
			set()
		end
	end
end

-- Blueprints ---------------------------------------------------------------------------------------------

local function blueprints(body: any): (any?) -> ()
	local text = Kit.text("Use Select in build mode to pick buildings, then save them here and build them again with one click.", 15, { Size = UDim2.new(1, 0, 0, 40), TextXAlignment = LEFT, Parent = body })
	text.Name = "Help"
	local list = Kit.scroll({ Name = "List", Position = UDim2.fromOffset(0, 46), Size = UDim2.new(1, 0, 1, -46 - 82), _grid = { 224, 132, 10 }, _pad = { 3, 3, 10, 6 }, Parent = body })
	local slots: { [any]: Kit.Row } = {}
	local drones = Kit.card({ Name = "Drones", AnchorPoint = Vector2.new(0, 1), Position = UDim2.fromScale(0, 1), Size = UDim2.new(1, 0, 0, 74), _stroke = { C.cyan, 2, 0.2 }, Parent = body })
	new("TextLabel", { Text = "🛸", TextSize = 40, Size = UDim2.fromOffset(66, 74), Parent = drones })
	Kit.title("Builder Drones", 18, { Size = UDim2.new(1, -300, 0, 22), Position = UDim2.fromOffset(70, 14), TextXAlignment = LEFT, Parent = drones })
	local droneText = Kit.text("", 13, { Size = UDim2.new(1, -300, 0, 32), Position = UDim2.fromOffset(70, 36), TextXAlignment = LEFT, TextYAlignment = Enum.TextYAlignment.Top, Parent = drones })
	local droneButton = Kit.button({ size = 16, color = C.green, AnchorPoint = Vector2.new(1, 0.5), Position = UDim2.new(1, -12, 0.5, 0), Size = UDim2.fromOffset(200, 48), Parent = drones, on = function(self)
		if not State.me.passes.builder_drones then
			Windows.open("shop", "passes")
		elseif self.enabled then
			Net.send("rebuild", { (State.me.planLeft or 0) == 0 })
		end
	end })

	local function chosen(): number
		local n = 0
		for _ in Build.selected do
			n += 1
		end
		return n
	end

	return function()
		local me = State.me
		local ids = {}
		for i = 1, me.blueprintSlots do
			table.insert(ids, i)
		end
		Kit.keyed(list, slots, ids, function(i: number): Kit.Row
			local card = Kit.card({ Name = `Slot{i}` })
			Kit.title(`Blueprint {i}`, 18, { Size = UDim2.new(1, -20, 0, 24), Position = UDim2.fromOffset(12, 10), TextXAlignment = LEFT, Parent = card })
			local info = Kit.text("", 13, { Size = UDim2.new(1, -20, 0, 34), Position = UDim2.fromOffset(12, 34), TextXAlignment = LEFT, TextYAlignment = Enum.TextYAlignment.Top, Parent = card })
			local use = Kit.button({ text = "Build", size = 16, color = C.green, AnchorPoint = Vector2.new(0, 1), Position = UDim2.new(0, 10, 1, -8), Size = UDim2.fromOffset(100, 42), Parent = card, on = function(self)
				if self.enabled then
					Windows.close()
					Build.start()
					Build.paste(State.me.blueprints[tostring(i)])
				end
			end })
			local save = Kit.button({ text = "Save", size = 16, color = C.blue, AnchorPoint = Vector2.new(1, 1), Position = UDim2.new(1, -10, 1, -8), Size = UDim2.fromOffset(96, 42), Parent = card, on = function()
				if State.me.blueprints[tostring(i)] and chosen() == 0 then
					Net.send("deleteBlueprint", { i })
				elseif chosen() == 0 then
					Net.refused("Select some buildings first")
				else
					Net.send("saveBlueprint", { i, Build.encode(Build.selected) }, function(result)
						Toasts.show(`Saved {result.count} buildings`, C.green, "📘")
					end)
				end
			end })
			return { root = card, update = function(data: any)
				if data.text then
					local rows = Factory.decode(data.text)
					local cost = 0
					for _, row in rows do
						cost += State.cost(row.t, row.mk)
					end
					info.Text = `{#rows} buildings\n{Format.credits(cost)} here`
				else
					info.Text = "Empty"
				end
				use:set(nil, if data.text then C.green else C.grey, data.text ~= nil)
				if data.picked > 0 then
					save:set(`Save {data.picked}`, C.blue)
				else
					save:set(if data.text then "Clear" else "Save", if data.text then C.red else C.grey)
				end
			end }
		end, function(i: number): any
			return { text = me.blueprints[tostring(i)], picked = chosen() }
		end)

		local left = me.planLeft or 0
		if not me.passes.builder_drones then
			droneText.Text = "Drones rebuild your last factory after every launch. Also 12 blueprint slots."
			droneButton:set("See in shop", C.pink, true)
		elseif left > 0 then
			droneText.Text = `Building... {left} buildings to go.`
			droneButton:set("Stop", C.red, true)
		elseif me.canRebuild then
			droneText.Text = `Your last factory on {State.planet().name} is ready to be rebuilt.`
			droneButton:set("Rebuild", C.green, true)
		else
			droneText.Text = `Launch once from {State.planet().name} and the drones will remember your factory.`
			droneButton:set("Rebuild", C.grey, false)
		end
	end
end

-- Players in this server --------------------------------------------------------------------------------------

local function players(body: any): (any?) -> ()
	local friends = Kit.card({ Name = "Friends", Size = UDim2.new(1, 0, 0, 74), _stroke = { C.orange, 2, 0.2 }, Parent = body })
	new("TextLabel", { Text = "🧑‍🤝‍🧑", TextSize = 36, Size = UDim2.fromOffset(66, 74), Parent = friends })
	Kit.title("Play with friends", 19, { Size = UDim2.new(1, -290, 0, 24), Position = UDim2.fromOffset(72, 12), TextXAlignment = LEFT, Parent = friends })
	Kit.text(`+{Format.percent(Config.FRIEND_BONUS)} credits for every friend in this server, up to 5.`, 14, { Size = UDim2.new(1, -290, 0, 20), Position = UDim2.fromOffset(72, 38), TextXAlignment = LEFT, Parent = friends })
	Kit.button({ text = "Invite", icon = "💌", size = 18, color = C.green, AnchorPoint = Vector2.new(1, 0.5), Position = UDim2.new(1, -12, 0.5, 0), Size = UDim2.fromOffset(180, 50), Parent = friends, on = function()
		pcall(function()
			if SocialService:CanSendGameInviteAsync(State.player) then
				SocialService:PromptGameInvite(State.player)
			end
		end)
	end })
	local list = Kit.scroll({ Name = "List", Position = UDim2.fromOffset(0, 84), Size = UDim2.new(1, 0, 1, -84), _list = { "y", 8, "left", "top" }, _pad = { 3, 3, 10, 6 }, Parent = body })
	local rows: { [any]: Kit.Row } = {}
	return function()
		local ids, byIndex = {}, {}
		for index, plot in State.plots do
			table.insert(ids, index)
			byIndex[index] = plot
		end
		table.sort(ids)
		Kit.keyed(list, rows, ids, function(index: number): Kit.Row
			local card = Kit.card({ Name = `Plot{index}`, Size = UDim2.new(1, 0, 0, 72) })
			local face = new("ImageLabel", { Size = UDim2.fromOffset(56, 56), Position = UDim2.fromOffset(10, 8), BackgroundColor3 = C.dark, _corner = 28, _stroke = { C.violet, 2, 0 }, Parent = card })
			local name = Kit.title("", 19, { Size = UDim2.new(1, -240, 0, 24), Position = UDim2.fromOffset(78, 12), TextXAlignment = LEFT, Parent = card })
			local info = Kit.text("", 14, { Size = UDim2.new(1, -240, 0, 20), Position = UDim2.fromOffset(78, 38), TextXAlignment = LEFT, Parent = card })
			local go = Kit.button({ size = 17, color = C.blue, AnchorPoint = Vector2.new(1, 0.5), Position = UDim2.new(1, -12, 0.5, 0), Size = UDim2.fromOffset(140, 46), Parent = card, on = function()
				Windows.close()
				Net.send("go", { if index == State.plot then "home" else index })
			end })
			return { root = card, update = function(plot: any)
				local player = Players:GetPlayerByUserId(plot.info.id)
				face.Image = `rbxthumb://type=AvatarHeadShot&id={math.max(1, plot.info.id)}&w=150&h=150`
				name.Text = plot.info.name .. (if index == State.plot then "  (you)" else "")
				local level = if player then player:GetAttribute("Level") else nil
				info.Text = `{if level then `Level {level}, ` else ""}on {Planets.list[plot.info.planet].name}{if plot.info.galaxy > 0 then ` in galaxy {plot.info.galaxy + 1}` else ""}`
				go:set(if index == State.plot then "Go home" else "Visit")
			end }
		end, function(index: number): any
			return byIndex[index]
		end)
	end
end

-- Welcome back --------------------------------------------------------------------------------------------------------

local function offline(body: any): (any?) -> ()
	local text = Kit.title("", 19, { Size = UDim2.new(1, 0, 0, 52), Position = UDim2.fromOffset(0, 4), TextWrapped = true, Parent = body })
	local amount = Kit.title("", 52, { Size = UDim2.new(1, 0, 0, 74), Position = UDim2.fromOffset(0, 62), TextColor3 = 0x8CFFB8, Parent = body })
	local more_ = Kit.text("", 14, { Size = UDim2.new(1, -40, 0, 44), Position = UDim2.fromOffset(20, 140), Parent = body })
	Kit.button({ text = "Collect", icon = "💵", size = 27, color = C.green, AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 196), Size = UDim2.fromOffset(280, 66), Parent = body, sound = "cash", on = function()
		Net.send("offline", {}, function(result)
			Toasts.big({ title = "Welcome back!", text = "", icon = "💵", color = C.green, reward = result, sound = "reward", seconds = 1.6 })
		end)
		Windows.close()
	end })
	local shop = Kit.button({ text = "Night Shift: earn 100% while away", icon = "🌙", size = 15, color = C.violet, AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 276), Size = UDim2.fromOffset(340, 42), Parent = body, on = function()
		Windows.open("shop", "passes")
	end })
	return function()
		local offer = State.me.offline
		if not offer then
			return
		end
		text.Text = `Your factory kept running for {Format.time(offer.seconds)} while you were away.`
		amount.Text = `+{Format.credits(offer.credits)}`
		more_.Text = `You earn {Format.percent(offer.share)} of your income for up to {math.floor(offer.hours + 0.5)} hours away. The Night Owl perk raises this.`
		shop.root.Visible = not State.me.passes.night_shift and (Config.passes.night_shift.id ~= 0 or State.studio)
	end
end

-- How to play ---------------------------------------------------------------------------------------------------------------

local HELP = {
	{ "⛏️", "Dig", "Tap rocks to mine them by hand, or put Drills on ore. Drills run by themselves." },
	{ "➡️", "Move", "Drag belts from the arrow of a machine to the next one. Belts are instant and never jam." },
	{ "🔥", "Make", "Smelters, Presses and Assemblers turn cheap things into expensive ones. Items a machine cannot use pass it by." },
	{ "📦", "Sell", "Everything that reaches the Core is sold. Research, rockets and contracts take what they need first." },
	{ "⚡", "Power", "Generators and Pylons light up everything near them. Machines that touch share power." },
	{ "🔬", "Research", "Opens new machines and recipes. You keep it forever." },
	{ "🚀", "Launch", "Fill the rocket and lift off! You get Star Cores for perks and a new planet with richer ores." },
}

local function help(body: any): (any?) -> ()
	local list = Kit.scroll({ Name = "List", Size = UDim2.new(1, 0, 1, -62), _list = { "y", 8, "left", "top" }, _pad = { 3, 3, 10, 6 }, Parent = body })
	for i, row in HELP do
		local card = Kit.card({ Size = UDim2.new(1, 0, 0, 68), LayoutOrder = i, Parent = list })
		new("TextLabel", { Text = row[1], TextSize = 34, Size = UDim2.fromOffset(62, 68), Parent = card })
		Kit.title(row[2], 18, { Size = UDim2.new(1, -80, 0, 22), Position = UDim2.fromOffset(66, 8), TextXAlignment = LEFT, Parent = card })
		Kit.text(row[3], 14, { Size = UDim2.new(1, -84, 0, 36), Position = UDim2.fromOffset(66, 29), TextXAlignment = LEFT, TextYAlignment = Enum.TextYAlignment.Top, Parent = card })
	end
	Kit.button({ text = "Show me what to do", icon = "👆", size = 19, color = C.green, AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.fromScale(0.5, 1), Size = UDim2.fromOffset(300, 52), Parent = body, on = function()
		change("hints", true)
		Windows.close()
	end })
	return function() end
end

-- Test tools (Roblox Studio only) -----------------------------------------------------------------------------------------------

local function tools(body: any): (any?) -> ()
	Kit.text("Only you see this, and only in Roblox Studio. The server ignores these buttons in the real game.", 14, { Size = UDim2.new(1, 0, 0, 24), Parent = body })
	local grid = Kit.scroll({ Name = "Grid", Position = UDim2.fromOffset(0, 32), Size = UDim2.new(1, 0, 1, -32), _grid = { 168, 46, 8 }, _pad = { 3, 3, 10, 6 }, Parent = body })
	local rows: { { any } } = {
		{ "💵 Credits", "credits" }, { "💎 1,000 Flux", "flux" }, { "⭐ 50 Star Cores", "cores" }, { "🆙 Levels", "level" },
		{ "⚡ Fill Surge", "surge" }, { "🔬 All research", "research" }, { "🚀 Deliver parts", "parts" }, { "⏩ Skip 10 min", "skip" },
		{ "🏭 Demo factory", "demo" }, { "📅 Reset daily", "day" }, { "🎁 +30 min gifts", "gifts" }, { "🌙 Was away 3 h", "offline" },
		{ "☄️ Meteors", "event", "meteors" }, { "🤑 Gold Rush", "event", "rush" }, { "🌞 Solar Flare", "event", "flare" }, { "🌌 Flux Aurora", "event", "aurora" },
		{ "🌠 Drop one", "drop", "meteor" }, { "🎉 Server Party", "party" },
	}
	for i, planet in Planets.list do
		table.insert(rows, { `🪐 {planet.name}`, "planet", i })
	end
	for i, row in rows do
		Kit.button({ text = row[1], size = 15, color = C.card2, LayoutOrder = i, Parent = grid, on = function()
			Net.send("cheat", { row[2], row[3] })
		end })
	end
	return function() end
end

function Menus.start()
	local function add(name: string, title: string, icon: string, color: number, width: number, height: number, keys: { string }, build: any)
		Windows.register({ name = name, title = title, icon = icon, color = color, width = width, height = height, keys = keys, build = build })
	end
	add("more", "Menu", "🧰", C.grey, 690, 460, {}, more)
	add("settings", "Settings", "⚙️", C.grey, 760, 560, { "settings", "passes" }, settings)
	add("blueprints", "Blueprints", "📘", C.violet, 780, 540, { "blueprints", "blueprintSlots", "planLeft", "canRebuild", "passes" }, blueprints)
	add("players", "Players", "👥", C.orange, 700, 540, { "plot" }, players)
	add("offline", "Welcome back!", "🌙", C.green, 560, 420, { "offline" }, offline)
	add("help", "How to play", "❓", C.pink, 740, 580, {}, help)
	if State.studio then
		add("tools", "Test tools", "🧪", C.red, 760, 520, {}, tools)
	end
	table.insert(Build.onChange, function()
		-- the number of picked buildings shows up on the save buttons
		if Windows.current == "blueprints" then
			State.changed({ "blueprints" })
		end
	end)
end


return Menus
