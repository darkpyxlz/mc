--!strict
-- What today brings: tasks for the day and the week, the goods of the day, and the voyage.

local Calendar = require("@game/ReplicatedStorage/Shared/Calendar")
local Cosmetics = require("@game/ReplicatedStorage/Shared/Cosmetics")
local Format = require("@game/ReplicatedStorage/Shared/Format")
local Items = require("@game/ReplicatedStorage/Shared/Items")
local Market = require("@game/ReplicatedStorage/Shared/Market")
local Rules = require("@game/ReplicatedStorage/Shared/Rules")
local Tasks = require("@game/ReplicatedStorage/Shared/Tasks")
local Voyage = require("@game/ReplicatedStorage/Shared/Voyage")
local Build = require("../Build")
local Net = require("../Net")
local State = require("../State")
local Kit = require("./Kit")
local Toasts = require("./Toasts")
local Windows = require("./Windows")

local C = Kit.colors
local new = Kit.new
local LEFT = Enum.TextXAlignment.Left

local TodayPanel = {}

local pages: Kit.Pages = {}

local function stopsWaiting(): number
	local voyage = State.me.voyage
	return Voyage.reached(voyage.ly) - voyage.claimed
end

-- Tasks -------------------------------------------------------------------------------------------

local function help(go: string)
	if go == "build" then
		Windows.close()
		Build.start()
	else
		Windows.open(go)
	end
end

-- One task. i = its place in the list of the day or the week.
local function taskCard(parent: any, weekly: boolean, i: number, updates: Kit.Updates)
	local tint = if weekly then C.violet else C.green
	local card = Kit.card({ Name = `Task{i}`, Size = UDim2.new(1, 0, 0, 84), LayoutOrder = i, Parent = parent })
	local stroke = card:FindFirstChildOfClass("UIStroke")
	local icon = new("TextLabel", { Name = "Icon", TextSize = 32, Size = UDim2.fromOffset(54, 84), Position = UDim2.fromOffset(2, 0), Parent = card })
	local title = Kit.title("", 15, { Size = UDim2.new(1, -184, 0, 20), Position = UDim2.fromOffset(58, 9), TextXAlignment = LEFT, TextTruncate = Enum.TextTruncate.AtEnd, Parent = card })
	local bar = Kit.bar({ Size = UDim2.new(1, -184, 0, 17), Position = UDim2.fromOffset(58, 34), color = tint, size = 11, Parent = card })
	local prize = new("TextLabel", {
		Name = "Prize", Font = Kit.BOLD, TextSize = 13, TextColor3 = C.yellow, Size = UDim2.new(1, -66, 0, 18), Position = UDim2.fromOffset(58, 58), TextXAlignment = LEFT, Parent = card,
	})
	local collect: Kit.Button
	collect = Kit.button({
		Name = "Collect", text = "Collect", size = 17, color = C.green, AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -8, 0, 8), Size = UDim2.fromOffset(108, 46), Parent = card, sound = "coin",
		on = function(self)
			if self.enabled then
				Net.send("task", { weekly, i }, function(result)
					Toasts.paid(collect.root, result, "🎯")
				end)
			end
		end,
	})
	local go = Kit.button({
		Name = "Go", text = "Go", size = 16, color = C.blue, AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, if weekly then -8 else -62, 0, 8), Size = UDim2.fromOffset(54, 44), Parent = card,
		on = function()
			local list = (if weekly then State.me.weekly else State.me.tasks).list
			if list[i] then
				help(Tasks.kinds[list[i].kind].go :: string)
			end
		end,
	})
	local swap = Kit.button({
		Name = "Swap", icon = "🔄", size = 18, color = C.card2, AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -8, 0, 8), Size = UDim2.fromOffset(48, 44), Parent = card, sound = "whoosh",
		on = function()
			Net.send("swap", { i }, function()
				Toasts.show("Here is another task. You can swap one a day.", C.blue, "🔄")
			end)
		end,
	})
	table.insert(updates, function()
		local state = if weekly then State.me.weekly else State.me.tasks
		local task = state.list[i]
		card.Visible = task ~= nil
		if not task then
			return
		end
		local kind = Tasks.kinds[task.kind]
		local done = task.got >= task.goal
		icon.Text = kind.icon
		title.Text = Tasks.describe(task)
		local money = task.kind == "earn"
		local function show(n: number): string
			return if money then Format.credits(n) else Format.short(math.floor(n))
		end
		bar:set(task.got / task.goal, `{show(task.got)} / {show(task.goal)}`)
		prize.Text = Toasts.words(if weekly then Tasks.weeklyReward else Tasks.dailyRewards[i])
		prize.TextTransparency = if task.claimed then 0.5 else 0
		stroke.Color = Kit.color(if done and not task.claimed then C.green else C.line)
		stroke.Thickness = if done and not task.claimed then 3 else 1.5
		collect.root.Visible = done
		collect:set(if task.claimed then "✔" else "Collect", if task.claimed then C.grey else C.green, not task.claimed)
		go.root.Visible = not done and kind.go ~= nil
		swap.root.Visible = not done and not weekly and not state.swapped
		go.root.Position = UDim2.new(1, if swap.root.Visible then -62 else -8, 0, 8)
	end)
end

-- the extra reward for all three
local function bonusCard(parent: any, weekly: boolean, updates: Kit.Updates)
	local tint = if weekly then C.violet else C.yellow
	local card = Kit.card({ Name = "Bonus", Size = UDim2.new(1, 0, 0, 62), LayoutOrder = 9, _stroke = { tint, 2, 0.2 }, Parent = parent })
	new("TextLabel", { Text = if weekly then "🏆" else "⭐", TextSize = 28, Size = UDim2.fromOffset(54, 62), Position = UDim2.fromOffset(2, 0), Parent = card })
	Kit.title("All three", 16, { Size = UDim2.new(1, -184, 0, 20), Position = UDim2.fromOffset(58, 9), TextXAlignment = LEFT, Parent = card })
	local prize = new("TextLabel", { Name = "Prize", Font = Kit.BOLD, TextSize = 13, TextColor3 = C.yellow, Size = UDim2.new(1, -184, 0, 18), Position = UDim2.fromOffset(58, 32), TextXAlignment = LEFT, Parent = card })
	local button = Kit.button({
		Name = "Collect", size = 17, color = C.green, AnchorPoint = Vector2.new(1, 0.5), Position = UDim2.new(1, -8, 0.5, 0), Size = UDim2.fromOffset(108, 46), Parent = card, sound = "coin",
		on = function(self)
			if self.enabled then
				Net.send("task", { weekly, 0 }, function(result)
					Toasts.big({
						title = if weekly then "What a week!" else "All done for today!", text = if weekly then "Every weekly task is finished." else "Come back tomorrow for three new tasks.",
						icon = if weekly then "🏆" else "⭐", color = tint, reward = result, sound = "reward", seconds = 2,
					})
				end)
			end
		end,
	})
	table.insert(updates, function()
		local state = if weekly then State.me.weekly else State.me.tasks
		local n = 0
		for _, task in state.list do
			if task.claimed then
				n += 1
			end
		end
		local ready = n > 0 and n == #state.list and not state.bonus
		prize.Text = Toasts.words(if weekly then Tasks.weeklyBonus else Tasks.dailyBonus)
		button:set(if state.bonus then "✔" elseif ready then "Collect" else `{n} / {#state.list}`, if ready then C.green else C.grey, ready)
	end)
end

function pages.tasks(page: any, updates: Kit.Updates)
	local list = Kit.scroll({ Name = "List", Size = UDim2.fromScale(1, 1), _list = { "y", 12, "left", "top" }, _pad = { 3, 3, 10, 6 }, Parent = page })
	local columns = new("Frame", { Name = "Columns", BackgroundTransparency = 1, Size = UDim2.new(1, 0, 0, 382), LayoutOrder = 1, Parent = list })
	for side = 0, 1 do
		local weekly = side == 1
		local column = new("Frame", {
			Name = if weekly then "Week" else "Day", BackgroundTransparency = 1, Size = UDim2.new(0.5, -6, 1, 0), Position = UDim2.new(side * 0.5, side * 6, 0, 0),
			_list = { "y", 8, "left", "top" }, Parent = columns,
		})
		local head = new("Frame", { Name = "Head", BackgroundTransparency = 1, Size = UDim2.new(1, 0, 0, 26), LayoutOrder = 0, Parent = column })
		Kit.title(if weekly then "This week" else "Today", 21, { Size = UDim2.new(0.5, 0, 1, 0), TextXAlignment = LEFT, Parent = head })
		local left = Kit.text("", 13, { Size = UDim2.new(0.5, -4, 1, 0), Position = UDim2.fromScale(0.5, 0), TextXAlignment = Enum.TextXAlignment.Right, Parent = head })
		table.insert(updates, function()
			local now = State.now()
			left.Text = `New ones in {Calendar.short(if weekly then Calendar.leftThisWeek(now) else Calendar.leftToday(now))}`
		end)
		for i = 1, 3 do
			taskCard(column, weekly, i, updates)
		end
		bonusCard(column, weekly, updates)
	end

	-- goods of the day
	local goods = Kit.card({ Name = "Goods", Size = UDim2.new(1, 0, 0, 104), LayoutOrder = 2, _stroke = { C.orange, 2, 0.2 }, Parent = list })
	local title = Kit.title("", 17, { Size = UDim2.new(1, -24, 0, 22), Position = UDim2.fromOffset(14, 7), TextXAlignment = LEFT, Parent = goods })
	local row = new("Frame", { Name = "Row", BackgroundTransparency = 1, Size = UDim2.new(1, -24, 0, 62), Position = UDim2.fromOffset(12, 34), _list = { "x", 10, "left", "center" }, Parent = goods })
	local rows: { [any]: Kit.Row } = {}
	table.insert(updates, function()
		title.Text = `Goods of the day: these sell for {math.floor((Market.BONUS - 1) * 100 + 0.5)}% more on {State.planet().name}`
		Kit.keyed(row, rows, State.goods(), function(id: string): Kit.Row
			local card = Kit.button({ Name = id, color = C.card, corner = 12, Size = UDim2.new(1 / 3, -7, 1, 0), on = function()
				Windows.open("codex", id)
			end })
			Kit.item(id, { Size = UDim2.fromOffset(50, 50), Position = UDim2.fromOffset(6, 3), Parent = card.face, ZIndex = 3 })
			Kit.title(Items.name(id), 15, { Size = UDim2.new(1, -66, 0, 20), Position = UDim2.fromOffset(60, 8), TextXAlignment = LEFT, TextTruncate = Enum.TextTruncate.AtEnd, Parent = card.face, ZIndex = 3 })
			local price = Kit.title("", 14, { Size = UDim2.new(1, -66, 0, 18), Position = UDim2.fromOffset(60, 29), TextXAlignment = LEFT, TextColor3 = 0x8CFFB8, Parent = card.face, ZIndex = 3 })
			return { root = card.root, update = function(data: number)
				price.Text = `{Format.credits(data)} each`
			end }
		end, function(id: string): any
			return State.price(id) * State.mult()
		end)
	end)
end

-- The voyage --------------------------------------------------------------------------------------------

-- picture and words for what waits at a stop
local function sight(reward: any): (string, string)
	if reward.cosmetic then
		local item = Cosmetics.byId[reward.cosmetic]
		return "🎨", `{item.name} {item.kind}`
	elseif reward.relic then
		return "🏺", "Relic"
	elseif reward.boost then
		return "⚡", `2x {reward.boost} min`
	elseif reward.minutes then
		return "💵", Format.credits(State.minutes(reward.minutes))
	end
	return "💎", `{reward.flux} Flux`
end

function pages.voyage(page: any, updates: Kit.Updates)
	local list = Kit.scroll({ Name = "List", Size = UDim2.fromScale(1, 1), _list = { "y", 10, "left", "top" }, _pad = { 3, 3, 10, 6 }, Parent = page })
	local number = State.me.voyage.number
	local theme = Voyage.theme(number)

	local head = Kit.card({
		Name = "Head", Size = UDim2.new(1, 0, 0, 88), LayoutOrder = 1, BackgroundColor3 = 0xFFFFFF, _gradient = { theme.color, C.panel, rotation = 20 }, _stroke = { theme.color, 2.5, 0.1 }, Parent = list,
	})
	new("TextLabel", { Text = theme.icon, TextSize = 50, Size = UDim2.fromOffset(80, 88), Position = UDim2.fromOffset(4, 0), Parent = head })
	Kit.title(theme.name, 27, { Size = UDim2.new(1, -330, 0, 34), Position = UDim2.fromOffset(88, 14), TextXAlignment = LEFT, Parent = head })
	local text = new("TextLabel", { Text = theme.text, Font = Kit.BOLD, TextSize = 14, Size = UDim2.new(1, -330, 0, 20), Position = UDim2.fromOffset(88, 50), TextXAlignment = LEFT, Parent = head })
	local collect: Kit.Button
	collect = Kit.button({
		Name = "Collect", size = 20, color = C.green, AnchorPoint = Vector2.new(1, 0.5), Position = UDim2.new(1, -14, 0.5, 0), Size = UDim2.fromOffset(210, 58), Parent = head, sound = "coin",
		on = function(self)
			if self.enabled then
				Net.send("stop", {}, function(result)
					if result.cosmetic then
						Toasts.big({ title = "A new look!", text = "Put it on in the Shop, under Style.", icon = "🎨", color = theme.color, reward = result, sound = "unlock", seconds = 2.2 })
					else
						Toasts.paid(collect.root, result, "💫")
					end
				end)
			end
		end,
	})

	local bar = Kit.bar({ Size = UDim2.new(1, 0, 0, 26), LayoutOrder = 2, color = theme.color, size = 15, Parent = list })

	local path = new("Frame", { Name = "Path", BackgroundTransparency = 1, Size = UDim2.new(1, 0, 0, 0), AutomaticSize = Enum.AutomaticSize.Y, LayoutOrder = 3, _grid = { 80, 106, 9, "center" }, Parent = list })
	for i in Voyage.stops do
		local card = Kit.card({ Name = `Stop{i}`, LayoutOrder = i, Parent = path })
		local stroke = card:FindFirstChildOfClass("UIStroke")
		local icon = new("TextLabel", { TextSize = 32, Size = UDim2.new(1, 0, 0, 40), Position = UDim2.fromOffset(0, 24), Parent = card })
		Kit.title(tostring(i), 14, { Size = UDim2.new(1, 0, 0, 18), Position = UDim2.fromOffset(0, 5), Parent = card })
		local words = new("TextLabel", { Font = Kit.BOLD, TextSize = 12, TextWrapped = true, Size = UDim2.new(1, -4, 0, 34), Position = UDim2.fromOffset(2, 68), Parent = card })
		local done = Kit.title("✔", 48, { Size = UDim2.fromScale(1, 1), TextColor3 = C.green, Visible = false, ZIndex = 4, Parent = card })
		table.insert(updates, function()
			local voyage = State.me.voyage
			local reached = Voyage.reached(voyage.ly)
			local claimed = i <= voyage.claimed
			-- looks that are owned already pay Flux instead, but here they still show as looks
			local reward = Voyage.reward(voyage.number, i, {})
			icon.Text, words.Text = sight(reward)
			done.Visible = claimed
			icon.TextTransparency = if claimed then 0.6 else 0
			words.TextTransparency = if claimed then 0.6 else 0
			local waits = i <= reached and not claimed
			stroke.Color = Kit.color(if waits then C.green elseif i == reached + 1 then C.yellow elseif reward.cosmetic then theme.color else C.line)
			stroke.Thickness = if waits or i == reached + 1 then 3 else 1.5
		end)
	end

	Kit.text("Tasks, launches, hearts and the Nova give you light-years 💫. Everything here is free, and stops you reach are yours: what you do not collect is paid out when the voyage ends. Every voyage comes back later.", 14, {
		Size = UDim2.new(1, 0, 0, 40), LayoutOrder = 4, Parent = list,
	})

	table.insert(updates, function()
		local voyage = State.me.voyage
		if voyage.number ~= number then
			-- a new voyage has begun while the window was open
			page:ClearAllChildren()
			table.clear(updates)
			pages.voyage(page, updates)
			for _, update in table.clone(updates) do
				update()
			end
			return
		end
		local total = #Voyage.stops * Voyage.STEP
		local waiting = stopsWaiting()
		bar:set(voyage.ly / total, `{Format.commas(math.min(voyage.ly, total))} / {Format.commas(total)} light-years`)
		if waiting > 0 then
			collect:set(`Collect stop {voyage.claimed + 1}`, C.green, true)
		elseif voyage.claimed >= #Voyage.stops then
			collect:set("All collected!", C.grey, false)
		else
			collect:set(`Next: {Format.commas((voyage.claimed + 1) * Voyage.STEP - voyage.ly)} 💫`, C.grey, false)
		end
		local left = Calendar.short(Calendar.leftThisVoyage(State.now()))
		text.Text = if Voyage.mult(State.day()) > 1 then `Light-years count double now! {left} to go.` else `{theme.text} {left} to go.`
	end)
end

local TABS = { { "tasks", "🎯", "Tasks" }, { "voyage", "💫", "Voyage" } }

local function build(body: any): (any?) -> ()
	local locked = Kit.title(`Daily tasks and the voyage open at level {Tasks.LEVEL}.\nMine and sell to level up!`, 24, { Name = "Locked", Size = UDim2.fromScale(1, 0.8), TextWrapped = true, Parent = body })
	local all = new("Frame", { Name = "All", BackgroundTransparency = 1, Size = UDim2.fromScale(1, 1), Parent = body })
	local refresh = Kit.tabbed(all, TABS, 150, pages, function(): string
		return if stopsWaiting() > 0 and Rules.waiting(State.me) == stopsWaiting() then "voyage" else "tasks"
	end, function(id: string): number
		return if id == "voyage" then stopsWaiting() else Rules.waiting(State.me) - stopsWaiting()
	end)
	return function(argument: any?)
		-- the server fills the lists a moment after the level is reached
		local open = #State.me.tasks.list > 0
		locked.Visible = not open
		all.Visible = open
		if open then
			refresh(argument)
		end
	end
end

function TodayPanel.start()
	Windows.register({
		name = "today", title = "Today", icon = "🎯", color = C.green, width = 960, height = 660,
		keys = { "tasks", "weekly", "voyage", "level", "planet", "mults" }, build = build,
	})
end

return TodayPanel
