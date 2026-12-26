--!strict
-- Free stuff: daily rewards, gifts for playing, achievements and codes.

local Format = require("@game/ReplicatedStorage/Shared/Format")
local Rewards = require("@game/ReplicatedStorage/Shared/Rewards")
local Net = require("../Net")
local State = require("../State")
local Kit = require("./Kit")
local Toasts = require("./Toasts")
local Windows = require("./Windows")

local C = Kit.colors
local new = Kit.new

local RewardsPanel = {}

-- how many things on a tab can be collected now
function RewardsPanel.ready(tab: string): number
	local me = State.me
	local n = 0
	if tab == "daily" then
		n = if me.dailyReady then 1 else 0
	elseif tab == "gifts" then
		for i, gift in Rewards.gifts do
			if State.playedToday() >= gift.at * 60 and not table.find(me.gifts.claimed, i) then
				n += 1
			end
		end
	elseif tab == "achievements" then
		for _, a in Rewards.achievements do
			local tier = (me.achievements[a.id] or 0) + 1
			if a.goals[tier] and (me.stats[a.stat] or 0) >= a.goals[tier] then
				n += 1
			end
		end
	end
	return n
end

-- what a reward from the lists looks like as text
local function lines(reward: any): string
	return Toasts.words(reward, "\n")
end

local function celebrate(title: string, icon: string): (any) -> ()
	return function(result: any)
		Toasts.big({ title = title, text = "", icon = icon, color = C.yellow, reward = result, sound = "reward", seconds = 1.8 })
	end
end

local pages: Kit.Pages = {}

function pages.daily(body: any, updates: Kit.Updates)
	local row = new("Frame", { Name = "Days", BackgroundTransparency = 1, Size = UDim2.new(1, 0, 0, 220), Position = UDim2.fromOffset(0, 10), _list = { "x", 8, "center", "center" }, Parent = body })
	local cards = {}
	for i, reward in Rewards.daily do
		local special = i == #Rewards.daily
		local card = Kit.card({ Name = `Day{i}`, LayoutOrder = i, Size = UDim2.fromOffset(if special then 138 else 106, if special then 210 else 178), Parent = row })
		local stroke = card:FindFirstChildOfClass("UIStroke")
		Kit.title(`Day {i}`, 17, { Size = UDim2.new(1, 0, 0, 22), Position = UDim2.fromOffset(0, 8), Parent = card })
		new("TextLabel", { Text = if special then "🏆" elseif reward.boost then "⚡" else "🎁", TextSize = if special then 60 else 44, Size = UDim2.new(1, 0, 0, 70), Position = UDim2.fromOffset(0, 32), Parent = card })
		local text = Kit.title(lines(reward), 15, { Size = UDim2.new(1, 0, 0, 60), AnchorPoint = Vector2.new(0, 1), Position = UDim2.new(0, 0, 1, -8), Parent = card })
		local done = Kit.title("✔", 60, { Size = UDim2.fromScale(1, 1), TextColor3 = C.green, Visible = false, ZIndex = 4, Parent = card })
		cards[i] = { card = card, stroke = stroke, done = done, text = text, reward = reward }
	end
	local button = Kit.button({ text = "Claim", size = 26, color = C.green, AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 250), Size = UDim2.fromOffset(280, 64), sound = "reward", Parent = body, on = function(self)
		if self.enabled then
			Net.send("daily", {}, celebrate("Daily reward!", "🎁"))
		end
	end })
	local note = Kit.text("", 15, { Size = UDim2.new(1, 0, 0, 24), Position = UDim2.fromOffset(0, 326), Parent = body })
	table.insert(updates, function()
		local me = State.me
		local streak = me.daily.streak
		local ready = me.dailyReady
		-- the day that is next, or the one that was just claimed
		local today = if ready then streak % 7 + 1 else (streak - 1) % 7 + 1
		for i, card in cards do
			local claimed = i < today or (i == today and not ready)
			card.done.Visible = claimed
			card.stroke.Color = Kit.color(if i == today then C.yellow else C.line)
			card.stroke.Thickness = if i == today then 4 else 1.5
			card.text.TextTransparency = if claimed then 0.5 else 0
			card.text.Text = lines(card.reward)
		end
		button:set(if ready then "Claim" else "Come back tomorrow", if ready then C.green else C.grey, ready)
		local left = 86400 - State.now() % 86400
		note.Text = (if ready then `{streak} days claimed so far.` else `Next reward in {Format.time(left)}.`) .. " Missing a day never resets your streak."
	end)
end

function pages.gifts(body: any, updates: Kit.Updates)
	Kit.text("Keep playing to open these. They reset every day.", 16, { Size = UDim2.new(1, 0, 0, 24), Position = UDim2.fromOffset(0, 6), Parent = body })
	local row = new("Frame", { Name = "Gifts", BackgroundTransparency = 1, Size = UDim2.new(1, 0, 0, 230), Position = UDim2.fromOffset(0, 44), _list = { "x", 8, "center", "center" }, Parent = body })
	for i, gift in Rewards.gifts do
		local card = Kit.card({ Name = `Gift{i}`, LayoutOrder = i, Size = UDim2.fromOffset(112, 214), Parent = row })
		local box = new("TextLabel", { Text = "🎁", TextSize = 52, Size = UDim2.new(1, 0, 0, 74), Position = UDim2.fromOffset(0, 6), Parent = card })
		local text = Kit.title(lines(gift), 14, { Size = UDim2.new(1, 0, 0, 56), Position = UDim2.fromOffset(0, 82), Parent = card })
		local button = Kit.button({ size = 15, color = C.green, AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -8), Size = UDim2.new(1, -14, 0, 42), sound = "reward", Parent = card, on = function(self)
			if self.enabled then
				Net.send("gift", { i }, celebrate("Free gift!", "🎁"))
			end
		end })
		table.insert(updates, function()
			local opened = table.find(State.me.gifts.claimed, i) ~= nil
			local left = gift.at * 60 - State.playedToday()
			text.Text = lines(gift)
			box.TextTransparency = if opened then 0.6 else 0
			if opened then
				button:set("✔ Opened", C.grey, false)
			elseif left <= 0 then
				button:set("Open!", C.green, true)
			else
				button:set(Format.time(left), C.card2, false)
			end
		end)
	end
end

function pages.achievements(body: any, updates: Kit.Updates)
	local list = Kit.scroll({ Name = "List", Size = UDim2.fromScale(1, 1), _grid = { 424, 92, 8 }, _pad = { 3, 3, 10, 8 }, Parent = body })
	for order, a in Rewards.achievements do
		local card = Kit.card({ Name = a.id, LayoutOrder = order, Parent = list })
		new("TextLabel", { Text = a.icon, TextSize = 40, Size = UDim2.fromOffset(62, 92), Position = UDim2.fromOffset(4, 0), Parent = card })
		local title = Kit.title(a.name, 17, { Size = UDim2.new(1, -190, 0, 20), Position = UDim2.fromOffset(68, 10), TextXAlignment = Enum.TextXAlignment.Left, Parent = card })
		local text = Kit.text("", 13, { Size = UDim2.new(1, -190, 0, 18), Position = UDim2.fromOffset(68, 32), TextXAlignment = Enum.TextXAlignment.Left, Parent = card })
		local bar = Kit.bar({ Size = UDim2.new(1, -196, 0, 17), Position = UDim2.fromOffset(68, 60), color = C.violet, size = 11, Parent = card })
		local button = Kit.button({ icon = "💎", size = 17, color = C.green, AnchorPoint = Vector2.new(1, 0.5), Position = UDim2.new(1, -10, 0.5, 0), Size = UDim2.fromOffset(106, 48), sound = "reward", Parent = card, on = function(self)
			if self.enabled then
				Net.send("achievement", { a.id }, celebrate(a.name, a.icon))
			end
		end })
		table.insert(updates, function()
			local tier = (State.me.achievements[a.id] or 0) + 1
			local goal = a.goals[tier]
			local have = State.me.stats[a.stat] or 0
			title.Text = if #a.goals > 1 then `{a.name}  {string.rep("⭐", tier - 1)}` else a.name
			if goal then
				text.Text = (string.gsub(a.text, "%%s", Format.short(goal)))
				bar:set(have / goal, `{Format.short(math.min(have, goal))} / {Format.short(goal)}`)
				button:set(tostring(a.flux[tier]), if have >= goal then C.green else C.card2, have >= goal)
			else
				text.Text = "All done. You are amazing!"
				bar:set(1, Format.short(have))
				button:set("✔", C.grey, false)
			end
		end)
	end
end

function pages.codes(body: any, _: Kit.Updates)
	new("TextLabel", { Text = "🎟️", TextSize = 70, Size = UDim2.new(1, 0, 0, 90), Position = UDim2.fromOffset(0, 24), Parent = body })
	Kit.title("Got a code?", 28, { Size = UDim2.new(1, 0, 0, 36), Position = UDim2.fromOffset(0, 116), Parent = body })
	local box = new("TextBox", {
		Name = "Code", PlaceholderText = "Type it here", PlaceholderColor3 = C.dim, Font = Kit.BOLD, TextSize = 24, AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 168),
		Size = UDim2.fromOffset(340, 56), BackgroundTransparency = 0, BackgroundColor3 = C.dark, _corner = 14, _stroke = { C.violet, 2, 0.1 }, ClearTextOnFocus = false, Parent = body,
	})
	local function send()
		if box.Text ~= "" then
			Net.send("code", { box.Text }, function(result)
				box.Text = ""
				celebrate("Code accepted!", "🎟️")(result)
			end)
		end
	end
	box.FocusLost:Connect(function(enter: boolean)
		if enter then
			send()
		end
	end)
	Kit.button({ text = "Redeem", size = 22, color = C.green, AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 240), Size = UDim2.fromOffset(220, 56), Parent = body, on = send })
end

local TABS = { { "daily", "📅", "Daily" }, { "gifts", "🎁", "Gifts" }, { "achievements", "🏆", "Goals" }, { "codes", "🎟️", "Codes" } }

local function build(body: any): (any?) -> ()
	return Kit.tabbed(body, TABS, 140, pages, function(): string
		for _, tab in { "daily", "gifts", "achievements" } do
			if RewardsPanel.ready(tab) > 0 then
				return tab
			end
		end
		return "gifts"
	end, RewardsPanel.ready)
end

function RewardsPanel.start()
	Windows.register({
		name = "rewards", title = "Rewards", icon = "🎁", color = C.yellow, width = 920, height = 510,
		keys = { "gifts", "daily", "dailyReady", "achievements", "stats" }, build = build,
	})
end

return RewardsPanel
