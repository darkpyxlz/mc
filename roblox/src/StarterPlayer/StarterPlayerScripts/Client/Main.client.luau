--!strict
-- Starts the game on a player's device: gets everything from the server, builds the world and
-- the interface, and turns messages from the server into sounds and celebrations.

local Players = game:GetService("Players")
local StarterGui = game:GetService("StarterGui")
local TextChatService = game:GetService("TextChatService")
local UserInputService = game:GetService("UserInputService")
local Workspace = game:GetService("Workspace")

local Calendar = require("@game/ReplicatedStorage/Shared/Calendar")
local Config = require("@game/ReplicatedStorage/Shared/Config")
local Events = require("@game/ReplicatedStorage/Shared/Events")
local Flights = require("@game/ReplicatedStorage/Shared/Flights")
local Format = require("@game/ReplicatedStorage/Shared/Format")
local Items = require("@game/ReplicatedStorage/Shared/Items")
local Places = require("@game/ReplicatedStorage/Shared/Places")
local Planets = require("@game/ReplicatedStorage/Shared/Planets")
local Relics = require("@game/ReplicatedStorage/Shared/Relics")
local Research = require("@game/ReplicatedStorage/Shared/Research")
local Rewards = require("@game/ReplicatedStorage/Shared/Rewards")
local Rules = require("@game/ReplicatedStorage/Shared/Rules")
local Scouts = require("@game/ReplicatedStorage/Shared/Scouts")
local Tasks = require("@game/ReplicatedStorage/Shared/Tasks")
local Voyage = require("@game/ReplicatedStorage/Shared/Voyage")
local Audio = require("./Audio")
local Build = require("./Build")
local Guide = require("./Guide")
local Launch = require("./Launch")
local Mining = require("./Mining")
local Movement = require("./Movement")
local Net = require("./Net")
local Quality = require("./Quality")
local State = require("./State")
local Tour = require("./Tour")
local BuildBar = require("./UI/BuildBar")
local CodexPanel = require("./UI/CodexPanel")
local ContractsPanel = require("./UI/ContractsPanel")
local CorePanel = require("./UI/CorePanel")
local ExplorePanel = require("./UI/ExplorePanel")
local GalaxyPanel = require("./UI/GalaxyPanel")
local Hud = require("./UI/Hud")
local Inspect = require("./UI/Inspect")
local Kit = require("./UI/Kit")
local Menus = require("./UI/Menus")
local Pad = require("./UI/Pad")
local ResearchPanel = require("./UI/ResearchPanel")
local RewardsPanel = require("./UI/RewardsPanel")
local RocketPanel = require("./UI/RocketPanel")
local ShopPanel = require("./UI/ShopPanel")
local StatsPanel = require("./UI/StatsPanel")
local TodayPanel = require("./UI/TodayPanel")
local Toasts = require("./UI/Toasts")
local Windows = require("./UI/Windows")
local Fx = require("./World/Fx")
local Look = require("./World/Look")
local Parts = require("./World/Parts")
local Plaza = require("./World/Plaza")
local World = require("./World/World")

local player = Players.LocalPlayer
local C = Kit.colors

local function loaded(amount: number)
	player:SetAttribute("Loaded", amount)
end

-- Input kind ----------------------------------------------------------------------------------

local function readInput()
	local input = UserInputService.PreferredInput
	State.touch = input == Enum.PreferredInput.Touch
	State.gamepad = input == Enum.PreferredInput.Gamepad
	State.changed({ "input" })
end

-- Messages from the server -------------------------------------------------------------------------

local function hex(color: number): string
	return string.format("#%06X", color)
end

-- a line in the chat window
local function chat(text: string, color: number)
	pcall(function()
		local channels = TextChatService:FindFirstChild("TextChannels")
		local general = channels and channels:FindFirstChild("RBXGeneral")
		if general and general:IsA("TextChannel") then
			general:DisplaySystemMessage(`<font color="{hex(color)}">{text}</font>`)
		end
	end)
end

local function corePosition(height: number): Vector3
	return (Places.plot(State.plot) * CFrame.new(0, height, 0)).Position
end

local notes: { [string]: (any) -> () } = {}

function notes.level(data: any)
	local title, color = Rewards.title(data.level)
	local before = Rewards.title(data.level - 1)
	Audio.play("levelup")
	if title ~= before then
		Toasts.big({ title = title, text = `Level {data.level}. You have a new title!`, icon = "🏅", color = color, reward = { flux = data.flux }, sound = "levelup" })
	else
		Toasts.show(`Level {data.level}!  💎 +{data.flux}`, C.violet, "🆙")
	end
	if data.level == Tasks.LEVEL then
		Toasts.big({ title = "Daily tasks", text = "Three new tasks every day, and a free voyage with 20 presents.", icon = "🎯", color = C.green })
	elseif data.level == Rules.CONTRACT_LEVEL then
		Toasts.big({ title = "Contracts", text = "The contract board is open. Deliver items for double pay!", icon = "📜", color = C.orange })
	elseif data.level == Scouts.LEVEL then
		Toasts.big({ title = `{Scouts.ships[1].name} has joined you!`, text = "A scout ship. It flies while you play, and while you sleep.", icon = "🛸", color = C.blue })
	end
end

function notes.quest(data: any)
	Toasts.big({ title = "Mission complete!", text = data.title, icon = "✅", color = C.green, reward = data.reward, sound = "reward", seconds = 1.7 })
	if data.index == 3 and State.me.planet == 1 and State.me.stats.launches == 0 then
		-- the first money is in: show what all of this is for
		Tour.rocket()
	end
end

function notes.contract(data: any)
	Toasts.big({
		title = "Contract done!", text = `{Format.short(data.n)} {Items.name(data.item)} delivered`, icon = "📜", color = C.orange,
		reward = { credits = data.credits, flux = data.flux }, sound = "cash", seconds = 1.7,
	})
	Fx.pillar(corePosition(0), Parts.rgb(C.orange), 14, 90, 1)
end

function notes.research(data: any)
	local node = Research.byId[data.id]
	Toasts.big({ title = node.name, text = node.desc, icon = node.icon, color = C.cyan, sound = "unlock", seconds = 2.6 })
	Fx.pillar(corePosition(0), Parts.rgb(C.cyan), 16, 120, 1.2)
	Fx.shockwave(corePosition(2), Parts.rgb(C.cyan), 80, 0.9)
end

function notes.stage(data: any)
	local stage = State.planet().rocket.stages[data.stage]
	Toasts.big({
		title = `{stage.name} finished!`, text = if data.done >= data.total then "The rocket is ready to launch!" else `{data.done} of {data.total} stages done`,
		icon = "🚀", color = C.red, sound = "stage", seconds = 2.4, passing = true,
	})
end

function notes.surge_ready()
	Toasts.show(if State.touch then "Surge is ready! Tap it for double speed" else "Surge is ready! Press G for double speed", C.violet, "⚡")
	Audio.play("surge")
end

function notes.surge_end()
	Audio.play("surge_end")
end

function notes.hot(data: any)
	Toasts.show(`{Items.name(data.item)} sells for double right now!`, C.red, "🔥")
end

function notes.travel(data: any)
	local planet = Planets.list[data.planet]
	local flight = Flights.byId[data.flight]
	Audio.music(planet.id)
	Toasts.big({
		title = `Welcome to {planet.name}`, text = planet.tagline, icon = "🪐", color = planet.look.accent, sound = "unlock", seconds = 3,
	})
	if flight and flight.id ~= "classic" then
		Toasts.big({ title = flight.name, text = `{flight.good} {flight.bad}`, icon = flight.icon, color = flight.color, sound = "unlock", seconds = 3.2 })
	end
end

function notes.task(data: any)
	local done = (if data.weekly then State.me.weekly else State.me.tasks).list[data.i]
	Toasts.show(`{if data.weekly then "Weekly task" else "Task"} done{if done then `: {Tasks.describe(done)}` else "!"}`, C.green, "🎯")
	Audio.play("reward")
end

function notes.stop(data: any)
	Toasts.show(`Voyage: you reached stop {data.stop}!`, Voyage.theme(State.me.voyage.number).color, "💫")
	Audio.play("reward")
end

-- rewards of an old day or voyage that nobody had collected
function notes.leftovers(data: any)
	Toasts.big({
		title = "Paid out for you", text = if data.count == 1 then "You had earned this and not collected it yet." else `{data.count} rewards you had earned and not collected yet.`,
		icon = "📬", color = C.green, reward = data.reward, sound = "reward", seconds = 3,
	})
end

function notes.relic(data: any)
	local found = data.relic
	if not found then
		Toasts.show(`Your museum is complete, so here is some Flux.  {Toasts.line(data)}`, C.cyan, "🏛️")
		return
	end
	local relic = Relics.byId[found.id]
	local set = Relics.setById[relic.set]
	Toasts.big({
		title = `{relic.name}!`, text = if State.me.stats.relics <= 1 then "Your first relic! The museum is in the new Explore window." else `"{relic.text}"`,
		icon = relic.icon, color = set.color, sound = "unlock", seconds = 2.8,
	})
	Toasts.sets(data)
end

function notes.museum()
	Toasts.big({
		title = "The museum is complete!", text = `You found all {#Relics.list} relics. Find them again for more stars.`, icon = "🏛️", color = C.yellow, sound = "cheer", seconds = 3.2,
	})
end

function notes.scout_left(data: any)
	local trip = Scouts.byId[data.trip]
	Toasts.show(`{Scouts.ships[data.ship].name} is off to {trip.name}. Back in {Calendar.short(data.back - State.now())}`, trip.color, "🛸")
	Audio.play("whoosh")
end

function notes.scout_home(data: any)
	Toasts.show(`{Scouts.ships[data.ship].name} is back from {Scouts.byId[data.trip].name}! Unload it in Explore`, C.green, "🛸")
	Audio.play("event")
end

function notes.loved(data: any)
	Toasts.show(`{data.from} loves your factory!  {Toasts.line(data.reward)}`, C.pink, "💖")
	Audio.play("levelup")
end

function notes.invited(data: any)
	Toasts.big({ title = "Welcome aboard!", text = `A present, because {data.friend} invited you.`, icon = "💌", color = C.pink, reward = data.reward, sound = "reward", seconds = 3 })
end

function notes.inviter(data: any)
	Toasts.big({
		title = "Thank you!", text = if data.count == 1 then "Somebody you invited has joined the game." else `{data.count} people you invited have joined the game.`,
		icon = "💌", color = C.pink, reward = data.reward, sound = "reward", seconds = 3,
	})
end

function notes.nova(data: any)
	Toasts.big({ title = "The Nova bursts!", text = `Everybody here gets 2x credits for {data.minutes} minutes`, icon = "☀️", color = C.yellow, reward = data.reward, sound = "cheer", seconds = 2.8 })
end

function notes.rebuilt()
	Toasts.show("The drones have rebuilt your factory!", C.cyan, "🛸")
end

function notes.bought(data: any)
	local def = if data.pass then Config.passes[data.pass] elseif data.product then Config.products[data.product] else { name = "Roblox Plus", icon = "✨", color = C.blue }
	Toasts.big({ title = "Thank you!", text = def.name, icon = def.icon, color = def.color, reward = data.reward, sound = "purchase", seconds = 2.6 })
end

local function listen()
	Net.on("state", State.merge)
	Net.on("note", function(kind: string, data: any)
		if notes[kind] then
			notes[kind](data)
		end
	end)
	Net.on("say", function(text: string, color: number)
		chat(text, color)
		Toasts.show(text, color)
	end)
	Net.on("event", function(event: any)
		State.event = event
		State.tune()
		State.changed({ "event" })
		local def = if event then Events.byId[event.id] else nil
		Look.tint(if def and not Toasts.calm() then Color3.new(1, 1, 1):Lerp(Parts.rgb(def.color), 0.16) else nil)
		if def then
			Audio.play("event")
			chat(`{def.icon} {def.name}! {def.text}`, def.color)
		end
	end)
	Net.on("party", function(party: any)
		State.party = party
		State.changed({ "party" })
		if party.ends > State.now() and party.by ~= "" then
			Toasts.big({ title = "Server Party!", text = `{party.by} gives everyone 2x credits`, icon = "🎉", color = C.orange, sound = "cheer" })
		end
	end)
	Net.on("nova", function(nova: any)
		State.nova = nova
		State.changed({ "nova" })
	end)
	Net.on("burst", function(data: any)
		Plaza.burst()
		if #data.names > 0 then
			chat(`☀️ The Nova burst! Brightest helpers: {table.concat(data.names, ", ")}`, 0xFFD84A)
		end
	end)
	Net.on("boards", function(rows: any)
		State.boards = rows
		State.changed({ "boards" })
	end)

	-- credits popping out of the Core
	Net.on("sold", function(items: { [string]: { number } })
		local total = 0
		for _, row in items do
			total += row[2]
		end
		local camera = Workspace.CurrentCamera
		if total > 0 and camera and (camera.CFrame.Position - corePosition(20)).Magnitude < 260 then
			Fx.popup(corePosition(33) + Vector3.new(math.random(-5, 5), 0, math.random(-5, 5)), `+{Format.credits(total)}`, Parts.rgb(0x8CFFB8), 30)
			Audio.play("coin", nil, 0.9 + math.random() * 0.2)
		end
	end)
end

-- Roblox's own interface ----------------------------------------------------------------------------------------

local function dressUp()
	for _, kind in { Enum.CoreGuiType.Backpack, Enum.CoreGuiType.Health, Enum.CoreGuiType.PlayerList, Enum.CoreGuiType.EmotesMenu } do
		pcall(function()
			StarterGui:SetCoreGuiEnabled(kind, false)
		end)
	end
	pcall(function()
		-- the menu buttons are at the top left, so the chat goes to the bottom
		local window = TextChatService:FindFirstChildOfClass("ChatWindowConfiguration")
		if window and not State.touch then
			window.VerticalAlignment = Enum.VerticalAlignment.Bottom
			window.HeightScale = 0.6
			window.WidthScale = 0.8
		end
		TextChatService.OnIncomingMessage = function(message: TextChatMessage): TextChatMessageProperties?
			local source = message.TextSource
			local from = if source then Players:GetPlayerByUserId(source.UserId) else nil
			if from and from:GetAttribute("Vip") then
				local props = Instance.new("TextChatMessageProperties")
				props.PrefixText = `<font color="#FFD24A">👑 [VIP]</font> {message.PrefixText}`
				return props
			end
			return nil
		end
	end)
end

-- Start ----------------------------------------------------------------------------------------------------------------

local function start()
	loaded(0.1)
	readInput()
	UserInputService:GetPropertyChangedSignal("PreferredInput"):Connect(readInput)

	local ok, hello = Net.ask("hello")
	while not ok do
		task.wait(1.5)
		ok, hello = Net.ask("hello")
	end
	loaded(0.45)
	State.plot = hello.plot
	State.event = hello.event
	State.party = hello.party
	State.nova = hello.nova
	State.boards = hello.boards
	State.studio = hello.studio
	State.saving = hello.saving
	State.merge(hello.me)
	for _, row in hello.plots do
		State.setPlot(row.index, row.info)
	end

	Kit.start()
	Toasts.start()
	Net.refused = Toasts.error
	Quality.start()
	World.start()
	loaded(0.75)

	Windows.start()
	Hud.start()
	BuildBar.start()
	Pad.start()
	Inspect.start()
	ResearchPanel.start()
	CorePanel.start()
	RocketPanel.start()
	ContractsPanel.start()
	ShopPanel.start()
	RewardsPanel.start()
	GalaxyPanel.start()
	StatsPanel.start()
	CodexPanel.start()
	TodayPanel.start()
	ExplorePanel.start()
	Menus.start()
	Build.init()
	Mining.onOpen = function(what: any)
		if type(what) == "number" then
			Windows.open("inspect", what)
		else
			Windows.open(what)
		end
	end
	Mining.start()
	Guide.start()
	Movement.start()
	Launch.start()
	Audio.start()
	Audio.music(State.planet().id)
	dressUp()
	listen()
	Net.start()
	loaded(1)

	-- the first seconds in the game
	task.wait(1.2)
	local me = State.me
	if me.stats.placed == 0 and me.stats.launches == 0 then
		Toasts.big({
			title = "Welcome, Engineer!", text = "Build a factory. Launch a rocket. Reach the stars.", icon = "🚀", color = C.violet, sound = "unlock", seconds = 3,
		})
	elseif Menus.waiting() then
		Windows.open("back")
	end
	if not State.saving then
		Toasts.show("Saving is off here. Turn on API access in Game Settings to test it.", C.orange, "💾")
	end

	-- a kind word after a long time: the factory does not need anybody to watch it
	local hours = 0
	while true do
		task.wait(2 * 3600)
		hours += 2
		Toasts.big({ title = "Time for a break?", text = `You have been building for {hours} hours. Your factory earns while you are away.`, icon = "🌙", color = C.cyan, seconds = 4 })
	end
end

start()
