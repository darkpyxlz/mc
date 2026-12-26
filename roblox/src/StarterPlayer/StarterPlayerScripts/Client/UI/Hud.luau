--!strict
-- What is always on screen: money, level, menu buttons, the current quest, the Surge gauge
-- and what is going on in the server.

local GuiService = game:GetService("GuiService")
local RunService = game:GetService("RunService")
local UserInputService = game:GetService("UserInputService")

local Economy = require("@game/ReplicatedStorage/Shared/Economy")
local Events = require("@game/ReplicatedStorage/Shared/Events")
local Format = require("@game/ReplicatedStorage/Shared/Format")
local Items = require("@game/ReplicatedStorage/Shared/Items")
local Perks = require("@game/ReplicatedStorage/Shared/Perks")
local Places = require("@game/ReplicatedStorage/Shared/Places")
local Research = require("@game/ReplicatedStorage/Shared/Research")
local Rewards = require("@game/ReplicatedStorage/Shared/Rewards")
local Rules = require("@game/ReplicatedStorage/Shared/Rules")
local Tasks = require("@game/ReplicatedStorage/Shared/Tasks")
local Audio = require("../Audio")
local Build = require("../Build")
local Net = require("../Net")
local State = require("../State")
local Kit = require("./Kit")
local RewardsPanel = require("./RewardsPanel")
local Toasts = require("./Toasts")
local Windows = require("./Windows")

local C = Kit.colors
local new = Kit.new

local Hud = {}

Hud.buttons = {} :: { [string]: any } -- for the guide arrow
Hud.menu = nil :: any
local badges: { [string]: (number) -> () } = {}
local layer: any = nil
local menu: any = nil
local bottom: any = nil
local tip: any = nil

-- Pieces ----------------------------------------------------------------------------------------

local function pill(parent: any, order: number, width: number, icon: string, color: number, on: (() -> ())?): (any, any)
	local root = new("TextButton", {
		Name = icon, LayoutOrder = order, Size = UDim2.fromOffset(width, 42), BackgroundTransparency = 0.12, BackgroundColor3 = C.panel, _corner = 21,
		_stroke = { color, 2, 0.15 }, Parent = parent,
	}, {
		new("TextLabel", { Name = "Icon", Text = icon, TextSize = 24, Size = UDim2.fromOffset(38, 42), Position = UDim2.fromOffset(4, 0) }),
	})
	local label = Kit.title("0", 22, {
		Name = "Value", Size = UDim2.new(1, -50, 1, 0), Position = UDim2.fromOffset(42, 0), TextXAlignment = Enum.TextXAlignment.Left, Parent = root,
	})
	if on then
		root.Activated:Connect(on)
	end
	return root, label
end

local MENU = {
	{ "today", "🎯", "Today", C.green },
	{ "rewards", "🎁", "Rewards", C.yellow },
	{ "research", "🔬", "Research", C.cyan },
	{ "rocket", "🚀", "Rocket", C.red },
	{ "contracts", "📜", "Contracts", C.orange },
	{ "core", "📦", "Core", C.green },
	{ "explore", "🛸", "Explore", C.blue },
	{ "galaxy", "🪐", "Galaxy", C.violet },
	{ "shop", "🛒", "Shop", C.pink },
	{ "more", "🧰", "More", C.grey },
}

-- buttons that came in while playing and were not used yet, with the sign on them
local fresh: { [string]: any } = {}

local function met(name: string?)
	if name and fresh[name] then
		fresh[name]:Destroy()
		fresh[name] = nil
	end
end

local function menuButton(row: { any }, order: number): any
	local name, icon, text, color = row[1], row[2], row[3], row[4]
	local button = Kit.button({
		Name = name, color = color, Size = UDim2.fromOffset(62, 62), LayoutOrder = order, corner = 16, sound = "click",
		on = function()
			met(name)
			Windows.toggle(name)
		end,
	})
	new("TextLabel", { Text = icon, TextSize = 27, Size = UDim2.new(1, 0, 0, 34), Position = UDim2.fromOffset(0, 5), Parent = button.face, ZIndex = 3 })
	Kit.title(text, 12, { Size = UDim2.new(1, 0, 0, 14), Position = UDim2.new(0, 0, 1, -18), Parent = button.face, ZIndex = 3 })
	badges[name] = Kit.badge(button.root)
	button.root.Visible = false
	Hud.buttons[name] = button.root
	return button.root
end

-- New players start with a few buttons. The others come in one by one, when they start to matter.
local function refreshMenu(first: boolean)
	for name, open in Rules.menu(State.me) do
		local button = Hud.buttons[name]
		if open and not button.Visible then
			button.Visible = true
			if not first then
				fresh[name] = Kit.title("NEW", 12, {
					Name = "New", AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, -8), Size = UDim2.fromOffset(42, 18), BackgroundTransparency = 0,
					BackgroundColor3 = C.pink, _corner = 9, ZIndex = 7, Parent = button,
				})
				Kit.pulse(fresh[name], 1, 1.2, 0.5)
				Audio.play("unlock")
				local scale = button:FindFirstChildOfClass("UIScale")
				scale.Scale = 0.2
				Kit.tween(scale, 0.5, { Scale = 1 }, Enum.EasingStyle.Back)
			end
		end
	end
end

-- Red dots: things that can be done right now.
local function refreshBadges()
	local me = State.me
	badges.today(Rules.waiting(me))
	badges.explore(State.shipsHome())
	badges.rewards(RewardsPanel.ready("daily") + RewardsPanel.ready("gifts") + RewardsPanel.ready("achievements"))
	local ready = 0
	if not me.project then
		for _, node in Research.list do
			if Rules.researchState(me, node.id) == "ready" and Economy.researchCost(node, me.galaxy, me.perks) <= me.credits then
				ready += 1
			end
		end
	end
	badges.research(ready)
	badges.contracts(if me.contractsOpen and #me.contracts < me.contractSlots then #me.offers else 0)
	badges.rocket(if Rules.canLaunch(me) or me.rocket.launched then 1 else 0)
	local perks = 0
	for _, perk in Perks.list do
		local owned = me.perks[perk.id] or 0
		if owned < perk.max and Perks.price(perk, owned) <= me.cores then
			perks += 1
		end
	end
	badges.galaxy(perks)
	local core = 0
	local land = Rules.nextLand(me, me.passes.mega_island == true)
	if land and Economy.landCost(land, me.planet, me.galaxy) <= me.credits then
		core += 1
	end
	if me.uplink < Economy.UPLINK_MAX and Economy.uplinkCost(me.uplink, me.planet, me.galaxy) <= me.credits * 0.5 then
		core += 1
	end
	badges.core(core)
	for name in fresh do
		badges[name](0) -- the sign "NEW" is enough
	end
end

-- Building it ----------------------------------------------------------------------------------------

local function topRow()
	local top = new("Frame", {
		Name = "Top", BackgroundTransparency = 1, Size = UDim2.fromOffset(700, 44), Position = UDim2.fromOffset(200, 7), _list = { "x", 8, "center", "center" }, Parent = layer,
	})
	local function place()
		-- between the buttons Roblox puts in the top corners
		local inset = GuiService.TopbarInset
		local left = inset.Min.X / Kit.scale + 6
		local x = math.max(left, Kit.width / 2 - 350)
		if x + 700 > Kit.width - 6 then
			x = math.max(left, Kit.width - 706)
		end
		top.Position = UDim2.fromOffset(x, 7)
	end
	table.insert(Kit.onResize, place)
	GuiService:GetPropertyChangedSignal("TopbarInset"):Connect(place)
	place()

	-- level
	local levelRoot = new("TextButton", {
		Name = "Level", LayoutOrder = 1, Size = UDim2.fromOffset(176, 42), BackgroundColor3 = C.panel, BackgroundTransparency = 0.12, _corner = 21,
		_stroke = { C.violet, 2, 0.15 }, Parent = top,
	})
	local badge = new("Frame", {
		Size = UDim2.fromOffset(42, 42), BackgroundColor3 = 0xFFFFFF, _corner = 21, _gradient = { C.pink, C.violet, rotation = 60 }, _stroke = { 0xFFFFFF, 2, 0.1 }, Parent = levelRoot,
	})
	local levelLabel = Kit.title("1", 20, { Size = UDim2.fromScale(1, 1), Parent = badge })
	local titleLabel = new("TextLabel", {
		Font = Kit.BOLD, TextSize = 13, Size = UDim2.fromOffset(120, 16), Position = UDim2.fromOffset(50, 5), TextXAlignment = Enum.TextXAlignment.Left, Parent = levelRoot,
	})
	local xp = Kit.bar({ Size = UDim2.fromOffset(114, 12), Position = UDim2.fromOffset(50, 23), color = C.violet, size = 10, Parent = levelRoot })
	levelRoot.Activated:Connect(function()
		Windows.toggle("rewards", "achievements")
	end)

	-- credits with the income underneath
	local credits, creditsLabel = pill(top, 2, 220, "💵", C.green, function()
		Windows.toggle("stats")
	end)
	creditsLabel.Size = UDim2.new(1, -96, 0, 24)
	creditsLabel.Position = UDim2.fromOffset(42, 2)
	local incomeLabel = new("TextLabel", {
		Font = Kit.BOLD, TextSize = 12, TextColor3 = 0x8CFFB8, Size = UDim2.new(1, -96, 0, 14), Position = UDim2.fromOffset(42, 25), TextXAlignment = Enum.TextXAlignment.Left, Parent = credits,
	})
	local multLabel = Kit.title("x1", 15, {
		Size = UDim2.fromOffset(50, 26), AnchorPoint = Vector2.new(1, 0.5), Position = UDim2.new(1, -7, 0.5, 0), BackgroundTransparency = 0.6, BackgroundColor3 = C.yellow,
		_corner = 13, TextColor3 = 0xFFF0B8, Parent = credits,
	})
	Hud.buttons.credits = credits

	local flux, fluxLabel = pill(top, 3, 128, "💎", C.cyan, function()
		Windows.toggle("shop", "flux")
	end)
	Kit.title("+", 22, { Size = UDim2.fromOffset(26, 26), AnchorPoint = Vector2.new(1, 0.5), Position = UDim2.new(1, -7, 0.5, 0), BackgroundTransparency = 0.2, BackgroundColor3 = C.green, _corner = 13, Parent = flux })
	local _, coresLabel = pill(top, 4, 112, "⭐", C.yellow, function()
		Windows.toggle("galaxy", "perks")
	end)

	-- the credits run up instead of jumping
	local shown = State.me.credits
	RunService.RenderStepped:Connect(function(dt: number)
		local real = State.me.credits
		if math.abs(real - shown) > 0.5 then
			shown += (real - shown) * (1 - math.exp(-dt * 9))
			if math.abs(real - shown) < math.max(0.5, real * 0.0005) then
				shown = real
			end
		end
		local text = Format.credits(shown)
		if creditsLabel.Text ~= text then
			creditsLabel.Text = text
		end
	end)

	local function level()
		local me = State.me
		local title, color = Rewards.title(me.level)
		levelLabel.Text = tostring(me.level)
		titleLabel.Text = title
		titleLabel.TextColor3 = Kit.color(color)
		xp:set(me.xp / Rewards.xpFor(me.level))
	end
	local function money()
		incomeLabel.Text = `+{Format.credits(State.me.income)}/s`
	end
	local function mult()
		multLabel.Text = `x{Format.short(State.mult())}`
	end
	local function flx()
		fluxLabel.Text = Format.short(State.me.flux)
	end
	local function cores()
		coresLabel.Text = Format.short(State.me.cores)
	end
	State.on({ "level", "xp" }, level)
	State.on({ "income" }, money)
	State.on({ "mults" }, mult)
	State.on({ "flux" }, flx)
	State.on({ "cores" }, cores)
	level()
	money()
	mult()
	flx()
	cores()
end

local function questCard()
	local card = Kit.panel({
		Name = "Quest", AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -12, 0, 62), Size = UDim2.fromOffset(284, 128), _corner = 16, Parent = layer,
	})
	Hud.buttons.quest = card
	local header = new("TextLabel", {
		Font = Kit.BOLD, TextSize = 12, TextColor3 = C.cyan, Size = UDim2.new(1, -24, 0, 14), Position = UDim2.fromOffset(12, 8), TextXAlignment = Enum.TextXAlignment.Left, Parent = card,
	})
	local title = Kit.title("", 19, { Size = UDim2.new(1, -24, 0, 22), Position = UDim2.fromOffset(12, 22), TextXAlignment = Enum.TextXAlignment.Left, Parent = card })
	local text = Kit.text("", 13, {
		Size = UDim2.new(1, -24, 0, 34), Position = UDim2.fromOffset(12, 45), TextXAlignment = Enum.TextXAlignment.Left, TextYAlignment = Enum.TextYAlignment.Top, Parent = card,
	})
	local bar = Kit.bar({ Size = UDim2.new(1, -24, 0, 18), Position = UDim2.fromOffset(12, 81), color = C.green, size = 13, Parent = card })
	local prize = new("TextLabel", {
		Font = Kit.BOLD, TextSize = 13, TextColor3 = C.yellow, Size = UDim2.new(1, -24, 0, 16), Position = UDim2.fromOffset(12, 104), TextXAlignment = Enum.TextXAlignment.Left, Parent = card,
	})
	local function refresh()
		local quest, index = State.quest()
		card.Visible = quest ~= nil
		if not quest then
			return
		end
		header.Text = `{string.upper(State.planet().name)} MISSION {index}`
		title.Text = quest.title
		text.Text = quest.text
		local value = math.min(State.me.questValue or 0, quest.target)
		bar:set(value / quest.target, `{Format.short(math.floor(value))} / {Format.short(quest.target)}`)
		local words = {}
		if quest.credits > 0 then
			table.insert(words, `💵 {Format.credits(quest.credits * Economy.planetPrice(State.me.planet, State.me.galaxy))}`)
		end
		if quest.flux > 0 then
			table.insert(words, `💎 {quest.flux}`)
		end
		prize.Text = "Reward: " .. table.concat(words, "   ")
	end
	State.on({ "quests", "questValue", "planet", "galaxy" }, refresh)
	refresh()
	return card
end

-- timers and news under the quest: boost, hot item, server party
local function chips()
	local list = new("Frame", {
		Name = "Chips", BackgroundTransparency = 1, AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -12, 0, 198), Size = UDim2.fromOffset(284, 260),
		_list = { "y", 6, "right", "top" }, Parent = layer,
	})
	-- a tip for somebody who does not get on, on top of the others
	tip = Kit.card({ Name = "Tip", Size = UDim2.fromOffset(284, 72), LayoutOrder = -1, _stroke = { C.yellow, 2, 0.1 }, Visible = false, Parent = list })
	new("TextLabel", { Text = "💡", TextSize = 28, Size = UDim2.fromOffset(44, 72), Position = UDim2.fromOffset(2, 0), Parent = tip })
	Kit.text("", 14, { Name = "Words", TextColor3 = 0xFFFFFF, Size = UDim2.new(1, -56, 1, -12), Position = UDim2.fromOffset(46, 6), TextXAlignment = Enum.TextXAlignment.Left, Parent = tip })
	local made: { [string]: { root: any, label: any } } = {}
	-- on = what a tap does, for the few that can be tapped
	local function chip(name: string, icon: string, color: number, text: string?, on: (() -> ())?)
		local row = made[name]
		if not text then
			if row then
				row.root:Destroy()
				made[name] = nil
			end
			return
		end
		if not row then
			local label = new("TextLabel", { Font = Kit.BOLD, TextSize = 14, AutomaticSize = Enum.AutomaticSize.X, Size = UDim2.fromOffset(0, 30), LayoutOrder = 2 })
			local root = new(if on then "TextButton" else "Frame", {
				Name = name, AutomaticSize = Enum.AutomaticSize.X, Size = UDim2.fromOffset(0, 30), BackgroundColor3 = C.panel, BackgroundTransparency = 0.15,
				_corner = 15, _stroke = { color, 2, 0.1 }, _pad = { 12, 0 }, _list = { "x", 6, "left", "center" }, Parent = list,
			}, { new("TextLabel", { Text = icon, TextSize = 17, Size = UDim2.fromOffset(20, 30), LayoutOrder = 1 }), label })
			if on then
				root.Activated:Connect(on)
			end
			row = { root = root, label = label }
			made[name] = row
		end
		row.label.Text = text
	end
	task.spawn(function()
		while true do
			local me = State.me
			local now = State.now()
			local boost = State.left("boost")
			local hot, hotLeft = State.hot()
			chip("back", "🎁", C.green, if me.offline or me.back > 0 then "Your presents are waiting" else nil, function()
				Windows.open("back")
			end)
			chip("boost", "⚡", C.yellow, if boost > 0 then `2x credits  {Format.time(boost)}` else nil)
			chip("party", "🎉", C.orange, if State.party.ends > now then `Server Party 2x  {Format.time(State.party.ends - now)}` else nil)
			chip("hot", "🔥", C.red, if hot then `{Items.name(hot)} sells for 2x  {Format.time(hotLeft)}` else nil)
			chip("nova", "☀️", C.yellow, if me.level >= Tasks.LEVEL then `Nova {math.floor(State.novaFull() * 100)}%` else nil)
			chip("plan", "🛸", C.cyan, if (me.planLeft or 0) > 0 then `Drones rebuilding: {me.planLeft} left` else nil)
			chip("saving", "💾", C.grey, if not State.saving then "Progress is not being saved" else nil)
			task.wait(0.5)
		end
	end)
	return list
end

local function eventBanner()
	local banner = new("Frame", {
		Name = "Event", AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, -80), Size = UDim2.fromOffset(460, 54), BackgroundColor3 = 0xFFFFFF, _corner = 18,
		_stroke = { 0xFFFFFF, 2, 0.1 }, Visible = false, Parent = layer,
	})
	local gradient = Kit.gradient({ C.orange, C.panel }, 60)
	gradient.Parent = banner
	local icon = new("TextLabel", { TextSize = 34, Size = UDim2.fromOffset(54, 54), Position = UDim2.fromOffset(4, 0), Parent = banner })
	local title = Kit.title("", 20, { Size = UDim2.new(1, -140, 0, 24), Position = UDim2.fromOffset(58, 5), TextXAlignment = Enum.TextXAlignment.Left, Parent = banner })
	local text = new("TextLabel", { Font = Kit.BOLD, TextSize = 12, Size = UDim2.new(1, -140, 0, 24), Position = UDim2.fromOffset(58, 27), TextXAlignment = Enum.TextXAlignment.Left, TextWrapped = true, Parent = banner })
	local timer = Kit.title("", 24, { Size = UDim2.fromOffset(74, 54), AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -8, 0, 0), Parent = banner })
	local function refresh()
		local event = State.event
		local def = if event then Events.byId[event.id] else nil
		if def then
			icon.Text, title.Text, text.Text = def.icon, def.name, def.text
			gradient.Color = ColorSequence.new(Kit.color(def.color), Kit.color(def.color):Lerp(Kit.color(C.panel), 0.75))
			banner.Visible = true
			Kit.tween(banner, 0.5, { Position = UDim2.new(0.5, 0, 0, 60) }, Enum.EasingStyle.Back)
		else
			Kit.tween(banner, 0.3, { Position = UDim2.new(0.5, 0, 0, -80) })
		end
	end
	State.on({ "event" }, refresh)
	refresh()
	task.spawn(function()
		while true do
			if State.event then
				timer.Text = Format.time(State.event.ends - State.now())
			end
			task.wait(0.5)
		end
	end)
end

local function surge()
	if State.left("surgeLeft") > 0 then
		return
	elseif State.me.surge < 100 then
		Net.refused("Mining and selling charge your Surge")
	else
		Net.send("surge")
	end
end

local function bottomRow()
	bottom = new("Frame", {
		Name = "Bottom", AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -14), Size = UDim2.fromOffset(460, 84), BackgroundTransparency = 1,
		_list = { "x", 14, "center", "center" }, Parent = layer,
	})
	-- Surge: a round gauge that fills up
	local button = Kit.button({
		Name = "Surge", color = C.violet, Size = UDim2.fromOffset(78, 78), corner = 39, LayoutOrder = 1, Parent = bottom, sound = "click", on = surge,
	})
	Hud.buttons.surge = button.root
	-- the fill rises from the bottom, cut to the shape of the button
	local tank = new("CanvasGroup", { Name = "Tank", Size = UDim2.new(1, -8, 1, -8), Position = UDim2.fromOffset(4, 4), BackgroundColor3 = C.dark, BackgroundTransparency = 0.35, _corner = 35, Parent = button.face, ZIndex = 2 })
	local fill = new("Frame", { Name = "Fill", AnchorPoint = Vector2.new(0, 1), Position = UDim2.fromScale(0, 1), Size = UDim2.fromScale(1, 0), BackgroundColor3 = 0xFFFFFF, _gradient = { C.pink, C.yellow, rotation = 90 }, Parent = tank })
	local bolt = Kit.title("⚡", 30, { Size = UDim2.new(1, 0, 0, 36), Position = UDim2.fromOffset(0, 12), Parent = button.face, ZIndex = 3 })
	local words = Kit.title("SURGE", 14, { Size = UDim2.new(1, 0, 0, 16), Position = UDim2.new(0, 0, 1, -28), Parent = button.face, ZIndex = 3 })
	local pulsing: Tween? = nil
	local function refresh()
		local me = State.me
		local left = State.left("surgeLeft")
		local running = left > 0
		local full = me.surge >= 100
		local lasts = Rules.surgeSeconds(me)
		Kit.tween(fill, 0.25, { Size = UDim2.fromScale(1, if running then math.clamp(left / lasts, 0, 1) else me.surge / 100) })
		words.Text = if running then `{math.ceil(left)}s` elseif full then "READY!" else `{math.floor(me.surge)}%`
		bolt.Text = if running then "🔥" else "⚡"
		if full and not pulsing then
			pulsing = Kit.pulse(button.root, 1, 1.13, 0.45)
		elseif not full and pulsing then
			pulsing:Cancel()
			pulsing = nil
			local scale = button.root:FindFirstChildOfClass("UIScale")
			scale.Scale = 1
		end
	end
	State.on({ "surge", "surgeLeft" }, refresh)
	refresh()
	task.spawn(function()
		while true do
			task.wait(0.5)
			if State.me.surgeLeft > 0 then
				refresh()
			end
		end
	end)

	local build = Kit.button({
		Name = "Build", color = C.green, icon = "🔨", text = "BUILD", size = 30, Size = UDim2.fromOffset(214, 70), corner = 20, LayoutOrder = 2, Parent = bottom, sound = "open",
		on = function()
			Windows.close()
			Build.start()
		end,
	})
	Hud.buttons.build = build.root
	local key = Kit.title("B", 13, {
		Size = UDim2.fromOffset(22, 22), Position = UDim2.fromOffset(8, 6), BackgroundTransparency = 0.5, BackgroundColor3 = C.dark, _corner = 6, Parent = build.face, ZIndex = 4,
	})

	-- a way back when you are on somebody else's island, and a heart for its factory
	local home = Kit.button({
		Name = "Home", color = C.blue, icon = "🏠", text = "", size = 26, Size = UDim2.fromOffset(62, 62), corner = 18, LayoutOrder = 3, Parent = bottom,
		on = function()
			Net.send("go", { "home" })
		end,
	})
	local visiting: number? = nil
	local heart = Kit.button({
		Name = "Heart", color = C.pink, icon = "💖", text = "Heart", size = 20, Size = UDim2.fromOffset(134, 62), corner = 18, LayoutOrder = 4, Parent = bottom, sound = "levelup",
		on = function()
			local plot = if visiting then State.plots[visiting] else nil
			if plot then
				Net.send("heart", { visiting }, function(reward)
					Toasts.show(`{plot.info.name} got your heart!  {Toasts.line(reward)}`, C.pink, "💖")
				end)
			end
		end,
	})
	task.spawn(function()
		while true do
			local character = State.player.Character
			local root = if character then character.PrimaryPart else nil
			home.root.Visible = root ~= nil and (root.Position - Places.plot(State.plot).Position).Magnitude > 235
			visiting = if root then State.visiting(root.Position) else nil
			heart.root.Visible = visiting ~= nil
			key.Visible = not State.touch
			key.Text = if State.gamepad then "Y" else "B"
			task.wait(0.5)
		end
	end)
end

function Hud.setVisible(on: boolean)
	layer.Visible = on
end
function Hud.visible(): boolean
	return layer ~= nil and layer.Visible
end

-- Shows a tip under the quest, or takes it away again.
function Hud.tip(text: string?)
	if tip then
		if text and not tip.Visible then
			Audio.play("event")
			local scale = tip:FindFirstChildOfClass("UIScale") or new("UIScale", { Parent = tip })
			scale.Scale = 0.6
			Kit.tween(scale, 0.3, { Scale = 1 }, Enum.EasingStyle.Back)
		end
		tip.Visible = text ~= nil
		tip.Words.Text = text or ""
	end
end

function Hud.start()
	layer = Kit.screen("Hud", 5)
	topRow()
	menu = new("Frame", { Name = "Menu", BackgroundTransparency = 1, Position = UDim2.fromOffset(12, 74), _grid = { 62, 62, 9 }, Parent = layer })
	for i, row in MENU do
		menuButton(row, i).Parent = menu
	end
	Hud.menu = menu
	local function fold()
		-- three columns on low screens, so that there is room for the thumb below
		local columns = if Kit.height < 640 then 3 else 2
		menu.Size = UDim2.fromOffset(columns * 71 - 9, math.ceil(#MENU / columns) * 71 - 9)
	end
	table.insert(Kit.onResize, fold)
	fold()
	refreshMenu(true)
	State.on({ "level", "quests", "research", "project", "rocket", "stats", "planet" }, function()
		refreshMenu(false)
	end)
	local quest = questCard()
	local chipList = chips()
	eventBanner()
	bottomRow()

	-- while building, the build bar takes the place of the menu
	local function mode()
		menu.Visible = not Build.open
		bottom.Visible = not Build.open
		chipList.Visible = not Build.open or Kit.height > 640
		chipList.Position = UDim2.new(1, if Build.open then -96 else -12, 0, 198) -- not under the level switch
		quest.Visible = State.quest() ~= nil
	end
	table.insert(Build.onChange, mode)
	-- A window is not new any more when a quest or something on the island opened it. Only the
	-- map, which opens by itself after a launch, keeps its sign: it shows where the button is.
	table.insert(Windows.onChange, function()
		if Windows.current ~= "galaxy" or not State.me.rocket.launched then
			met(Windows.current)
		end
	end)

	task.spawn(function()
		while true do
			refreshBadges()
			task.wait(1)
		end
	end)

	UserInputService.InputBegan:Connect(function(input: InputObject, taken: boolean)
		if taken or not layer.Visible then
			return
		end
		if input.KeyCode == Enum.KeyCode.B or (input.KeyCode == Enum.KeyCode.ButtonY and not Build.open) then
			Windows.close()
			Build.toggle()
		elseif (input.KeyCode == Enum.KeyCode.G or input.KeyCode == Enum.KeyCode.ButtonX) and not Build.open and not Windows.current then
			surge()
		end
	end)
end

return Hud
