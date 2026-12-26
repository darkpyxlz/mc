--!strict
-- Scout ships and the museum with everything they and the player have found.

local Notifications = game:GetService("ExperienceNotificationService")

local Calendar = require("@game/ReplicatedStorage/Shared/Calendar")
local Config = require("@game/ReplicatedStorage/Shared/Config")
local Format = require("@game/ReplicatedStorage/Shared/Format")
local Items = require("@game/ReplicatedStorage/Shared/Items")
local Planets = require("@game/ReplicatedStorage/Shared/Planets")
local Relics = require("@game/ReplicatedStorage/Shared/Relics")
local Scouts = require("@game/ReplicatedStorage/Shared/Scouts")
local Net = require("../Net")
local State = require("../State")
local Kit = require("./Kit")
local Toasts = require("./Toasts")
local Windows = require("./Windows")

local C = Kit.colors
local new = Kit.new
local LEFT = Enum.TextXAlignment.Left

local ExplorePanel = {}

local pages: Kit.Pages = {}

-- Unloads a ship and shows what its crew has to say.
local function unload(i: number)
	Net.send("unload", { i }, function(result)
		local trip = Scouts.byId[result.trip]
		Toasts.big({
			title = `{Scouts.ships[i].name} is back!`, text = `"{result.report}"`, icon = trip.icon, color = trip.color, reward = result.reward, sound = "reward", seconds = 2.8,
		})
	end)
end

-- Scouts ---------------------------------------------------------------------------------------------

local function shipCard(parent: any, i: number, updates: Kit.Updates)
	local def = Scouts.ships[i]
	local card = Kit.card({ Name = def.name, Size = UDim2.new(1 / 3, -7, 1, 0), LayoutOrder = i, Parent = parent })
	local stroke = card:FindFirstChildOfClass("UIStroke")
	local icon = new("TextLabel", { TextSize = 40, Size = UDim2.fromOffset(62, 54), Position = UDim2.fromOffset(4, 6), Parent = card })
	Kit.title(def.name, 20, { Size = UDim2.new(1, -76, 0, 24), Position = UDim2.fromOffset(68, 10), TextXAlignment = LEFT, Parent = card })
	local text = new("TextLabel", { Font = Kit.BOLD, TextSize = 13, TextColor3 = C.sub, Size = UDim2.new(1, -76, 0, 18), Position = UDim2.fromOffset(68, 36), TextXAlignment = LEFT, TextTruncate = Enum.TextTruncate.AtEnd, Parent = card })
	local hint = Kit.text("", 14, { Name = "Hint", Size = UDim2.new(1, -28, 0, 56), Position = UDim2.fromOffset(14, 64), Parent = card })
	local bar = Kit.bar({ Size = UDim2.new(1, -24, 0, 20), Position = UDim2.fromOffset(12, 60), color = C.cyan, size = 13, Parent = card })
	local button = Kit.button({
		size = 17, color = C.green, AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -6), Size = UDim2.new(1, -24, 0, 42), Parent = card,
		on = function(self)
			local state = Scouts.state(State.me.scouts[i], State.now())
			if state == "home" then
				unload(i)
			elseif state == "loading" then
				Net.send("recall", { i }, function()
					Toasts.show("The supplies are back in your storage.", C.blue, "📦")
				end)
			end
		end,
	})
	table.insert(updates, function()
		local ship = State.me.scouts[i]
		local here = i <= Scouts.count(State.me.stats.launches)
		local state = if here then Scouts.state(ship, State.now()) else "locked"
		local trip = Scouts.byId[ship.to]
		icon.Text = if here then "🛸" else "🔒"
		bar.root.Visible = state == "loading" or state == "away"
		button.root.Visible = state == "loading" or state == "home"
		stroke.Color = Kit.color(if state == "home" then C.green elseif trip then trip.color else C.line)
		stroke.Thickness = if state == "home" then 3 else 1.5
		hint.Text = ""
		if state == "locked" then
			text.Text = "Not here yet"
			hint.Text = if def.launches == 1 then "Joins you after your first launch." else `Joins you after {def.launches} launches.\nYou have {State.me.stats.launches}.`
		elseif state == "free" then
			text.Text = "Ready to fly"
			hint.Text = "Pick a trip below. It flies on while you are away."
		elseif state == "loading" then
			text.Text = `{trip.name}: loading {Items.name(ship.item)}`
			bar:set(ship.got / ship.n, `{Format.short(ship.got)} / {Format.short(ship.n)}`)
			button:set("Cancel", C.card2)
		elseif state == "away" then
			local left = ship.back - State.now()
			text.Text = trip.name
			bar:set(1 - left / math.max(1, ship.back - ship.left), `Back in {Format.time(left)}`)
		else
			text.Text = `Back from {trip.name}!`
			button:set("Unload", C.green)
		end
	end)
end

-- the first ship that can leave now
local function freeShip(): number?
	for i = 1, Scouts.count(State.me.stats.launches) do
		if State.me.scouts[i].to == "" then
			return i
		end
	end
	return nil
end

local function tripCard(parent: any, i: number, updates: Kit.Updates)
	local trip = Scouts.trips[i]
	local card = Kit.card({ Name = trip.id, Size = UDim2.new(1 / 4, -8, 1, 0), LayoutOrder = i, _stroke = { trip.color, 2, 0.2 }, Parent = parent })
	new("TextLabel", { Text = trip.icon, TextSize = 40, Size = UDim2.fromOffset(60, 56), Position = UDim2.fromOffset(4, 4), Parent = card })
	Kit.title(trip.name, 16, { Size = UDim2.new(1, -68, 0, 22), Position = UDim2.fromOffset(64, 10), TextXAlignment = LEFT, TextTruncate = Enum.TextTruncate.AtEnd, Parent = card })
	local time = new("TextLabel", { Font = Kit.BOLD, TextSize = 14, TextColor3 = C.yellow, Size = UDim2.new(1, -68, 0, 18), Position = UDim2.fromOffset(64, 34), TextXAlignment = LEFT, Parent = card })
	Kit.text(trip.text, 13, { Size = UDim2.new(1, -20, 0, 34), Position = UDim2.fromOffset(10, 62), TextYAlignment = Enum.TextYAlignment.Top, Parent = card })
	local prize = Kit.title("", 15, { Name = "Prize", Size = UDim2.new(1, -12, 0, 22), Position = UDim2.fromOffset(6, 100), TextColor3 = C.yellow, Parent = card })
	local needs = new("Frame", { Name = "Needs", BackgroundTransparency = 1, Size = UDim2.new(1, -12, 0, 40), Position = UDim2.fromOffset(6, 126), _list = { "x", 6, "center", "center" }, Parent = card })
	local words = new("TextLabel", { Font = Kit.BOLD, TextSize = 13, AutomaticSize = Enum.AutomaticSize.X, Size = UDim2.fromOffset(0, 40), LayoutOrder = 2, Parent = needs })
	local button = Kit.button({
		size = 16, color = C.green, AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -8), Size = UDim2.new(1, -16, 0, 46), Parent = card, sound = "whoosh",
		on = function(self)
			local ship = freeShip()
			if ship then
				Net.send("scout", { ship, trip.id }, function()
					Toasts.show(`{Scouts.ships[ship].name} is loading. It leaves when your factory has filled it.`, trip.color, "🛸")
				end)
			else
				Net.refused("All your ships are busy")
			end
		end,
	})
	local shown = ""
	table.insert(updates, function()
		time.Text = `⏱️ {Calendar.short(Scouts.seconds(trip, State.me.relics))}`
		prize.Text = Toasts.words(trip.reward, "  ")
		local offer = State.me.scoutOffers[trip.id]
		if offer then
			words.Text = `{Format.short(offer.n)} {Items.name(offer.item)}`
			if offer.item ~= shown then
				shown = offer.item
				local old = needs:FindFirstChild("Icon3D")
				if old then
					old:Destroy()
				end
				Kit.item(offer.item, { Size = UDim2.fromOffset(36, 36), LayoutOrder = 1, Parent = needs })
			end
		end
		local ship = freeShip()
		button:set(if ship then `Send {Scouts.ships[ship].name}` else "All ships busy", if ship then C.green else C.grey, ship ~= nil)
	end)
end

-- Can this player still say yes to notifications? Roblox only allows that for some.
local canNotify = false

local function askRoblox()
	if Config.NOTIFY_SCOUT ~= "" then
		local ok, can = pcall(function(): boolean
			return Notifications:CanPromptOptInAsync()
		end)
		canNotify = ok and can == true
	end
end

function pages.scouts(page: any, updates: Kit.Updates)
	local locked = Kit.title(`Scout ships join you at level {Scouts.LEVEL}.\nThey fly while you play and while you are away.`, 23, { Name = "Locked", Size = UDim2.fromScale(1, 0.7), TextWrapped = true, Parent = page })
	local list = Kit.scroll({ Name = "List", Size = UDim2.fromScale(1, 1), _list = { "y", 10, "left", "top" }, _pad = { 3, 3, 10, 6 }, Parent = page })
	table.insert(updates, function()
		local open = State.me.level >= Scouts.LEVEL
		locked.Visible = not open
		list.Visible = open
	end)
	local ships = new("Frame", { Name = "Ships", BackgroundTransparency = 1, Size = UDim2.new(1, 0, 0, 134), LayoutOrder = 1, _list = { "x", 10, "left", "top" }, Parent = list })
	for i in Scouts.ships do
		shipCard(ships, i, updates)
	end
	Kit.text("A scout takes supplies out of what you deliver to the Core, then it flies. When it is back it waits for you, for as long as you like.", 14, {
		Size = UDim2.new(1, 0, 0, 22), LayoutOrder = 4, Parent = list,
	})
	local trips = new("Frame", { Name = "Trips", BackgroundTransparency = 1, Size = UDim2.new(1, 0, 0, 228), LayoutOrder = 3, _list = { "x", 10, "left", "top" }, Parent = list })
	for i in Scouts.trips do
		tripCard(trips, i, updates)
	end
	local ask = Kit.card({ Name = "Notify", Size = UDim2.new(1, 0, 0, 58), LayoutOrder = 5, Visible = false, Parent = list })
	new("TextLabel", { Text = "🔔", TextSize = 28, Size = UDim2.fromOffset(54, 58), Parent = ask })
	Kit.text("Want a message from Roblox when a ship is back? One a day at most, and you can turn it off at any time.", 14, { Size = UDim2.new(1, -230, 1, 0), Position = UDim2.fromOffset(56, 0), TextXAlignment = LEFT, Parent = ask })
	Kit.button({ text = "Yes please", size = 16, color = C.blue, AnchorPoint = Vector2.new(1, 0.5), Position = UDim2.new(1, -8, 0.5, 0), Size = UDim2.fromOffset(150, 42), Parent = ask, on = function()
		pcall(function()
			Notifications:PromptOptIn()
		end)
	end })
	table.insert(updates, function()
		ask.Visible = canNotify
	end)
end

-- The museum ----------------------------------------------------------------------------------------------

local function whereFrom(set: Relics.Set): string
	if set.source == "dig" then
		local open = (set.planet :: number) <= math.max(State.me.best, State.me.planet) or State.me.galaxy > 0
		return if open then `⛏️ Break rocks by hand on {Planets.list[set.planet :: number].name}` else "🔒 On a planet you have not seen yet"
	elseif set.source == "scout" then
		return "🛸 Scouts bring these home"
	end
	return "💫 From the voyage and all three weekly tasks"
end

function pages.museum(page: any, updates: Kit.Updates)
	local list = Kit.scroll({ Name = "List", Size = UDim2.fromScale(1, 1), _list = { "y", 10, "left", "top" }, _pad = { 3, 3, 10, 6 }, Parent = page })
	local head = Kit.card({ Name = "Head", Size = UDim2.new(1, 0, 0, 84), LayoutOrder = 1, _stroke = { C.yellow, 2, 0.2 }, Parent = list })
	new("TextLabel", { Text = "🏛️", TextSize = 44, Size = UDim2.fromOffset(74, 84), Position = UDim2.fromOffset(2, 0), Parent = head })
	local title = Kit.title("", 21, { Size = UDim2.new(0.45, -80, 0, 28), Position = UDim2.fromOffset(78, 10), TextXAlignment = LEFT, Parent = head })
	local story = Kit.text("", 14, { Size = UDim2.new(0.45, -80, 0, 38), Position = UDim2.fromOffset(78, 38), TextXAlignment = LEFT, TextYAlignment = Enum.TextYAlignment.Top, Parent = head })
	local digText = Kit.title("", 15, { Size = UDim2.new(0.55, -24, 0, 22), Position = UDim2.new(0.45, 8, 0, 14), TextXAlignment = LEFT, Parent = head })
	local digBar = Kit.bar({ Size = UDim2.new(0.55, -24, 0, 22), Position = UDim2.new(0.45, 8, 0, 44), color = C.orange, size = 14, Parent = head })
	local chosen: Relics.Relic? = nil
	table.insert(updates, function()
		local me = State.me
		title.Text = `{Relics.count(me.relics)} of {#Relics.list} relics`
		if chosen then
			local found = (me.relics[chosen.id] or 0) > 0
			story.Text = if found then `{chosen.name}: "{chosen.text}"` else "Nobody knows what this one is. Yet!"
		else
			story.Text = "Five of a set give a bonus for ever. Find them again for more stars."
		end
		local today = me.dig.day == State.day()
		local goal = Relics.digGoal(if today then me.dig.found else 0, me.stats.relics > 0)
		if goal then
			local rocks = if today then me.dig.rocks else 0
			digText.Text = "Break rocks by hand for the next relic"
			digBar:set(rocks / goal, `{rocks} / {goal} rocks today`)
		else
			digText.Text = "You dug up every relic of today!"
			digBar:set(1, `New ones in {Calendar.short(Calendar.leftToday(State.now()))}`)
		end
	end)

	local grid = new("Frame", { Name = "Sets", BackgroundTransparency = 1, Size = UDim2.new(1, 0, 0, 0), AutomaticSize = Enum.AutomaticSize.Y, LayoutOrder = 2, _grid = { 432, 136, 10, "center" }, Parent = list })
	for order, set in Relics.sets do
		local card = Kit.card({ Name = set.id, LayoutOrder = order, _stroke = { set.color, 2, 0.3 }, Parent = grid })
		new("TextLabel", { Text = set.icon, TextSize = 30, Size = UDim2.fromOffset(48, 44), Position = UDim2.fromOffset(4, 3), Parent = card })
		Kit.title(set.name, 17, { Size = UDim2.new(1, -140, 0, 20), Position = UDim2.fromOffset(52, 6), TextXAlignment = LEFT, Parent = card })
		local bonus = new("TextLabel", { Name = "Bonus", Font = Kit.BOLD, TextSize = 12, Size = UDim2.new(1, -62, 0, 16), Position = UDim2.fromOffset(52, 27), TextXAlignment = LEFT, Parent = card })
		local stars = Kit.title("", 15, { Size = UDim2.fromOffset(80, 20), AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -8, 0, 6), TextXAlignment = Enum.TextXAlignment.Right, Parent = card })
		local from = Kit.text("", 12, { Size = UDim2.new(1, -20, 0, 16), Position = UDim2.fromOffset(12, 114), TextXAlignment = LEFT, Parent = card })
		local row = new("Frame", { Name = "Relics", BackgroundTransparency = 1, Size = UDim2.new(1, -20, 0, 62), Position = UDim2.fromOffset(10, 48), _list = { "x", 8, "center", "center" }, Parent = card })
		for i, relic in set.relics do
			local slot = Kit.button({ Name = relic.id, color = C.card2, corner = 12, Size = UDim2.fromOffset(74, 60), LayoutOrder = i, Parent = row, on = function()
				chosen = relic
				for _, update in updates do
					update()
				end
			end })
			local picture = new("TextLabel", { TextSize = 28, Size = UDim2.new(1, 0, 0, 38), Position = UDim2.fromOffset(0, 3), Parent = slot.face, ZIndex = 3 })
			local shine = new("TextLabel", { TextSize = 10, Size = UDim2.new(1, 0, 0, 12), Position = UDim2.new(0, 0, 1, -15), Parent = slot.face, ZIndex = 3 })
			table.insert(updates, function()
				local has = State.me.relics[relic.id] or 0
				picture.Text = if has > 0 then relic.icon else "❔"
				picture.TextTransparency = if has > 0 then 0 else 0.55
				shine.Text = string.rep("⭐", has)
				slot:set(nil, if chosen == relic then C.blue elseif has > 0 then C.card2 else C.dark)
			end)
		end
		table.insert(updates, function()
			local n = Relics.stars(State.me.relics, set)
			stars.Text = if n > 0 then string.rep("⭐", n) else `{Relics.count(State.me.relics, set)} / {#set.relics}`
			bonus.Text = if n > 0 then Relics.describe(set, n) else `Find all five: {Relics.describe(set, 1)}`
			bonus.TextColor3 = Kit.color(if n > 0 then 0x8CFFB8 else C.sub)
			from.Text = whereFrom(set)
		end)
	end
end

local TABS = { { "scouts", "🛸", "Scouts" }, { "museum", "🏛️", "Museum" } }

local function build(body: any): (any?) -> ()
	return Kit.tabbed(body, TABS, 150, pages, function(): string
		return if State.me.level >= Scouts.LEVEL then "scouts" else "museum"
	end, function(id: string): number
		return if id == "scouts" then State.shipsHome() else 0
	end)
end

function ExplorePanel.start()
	Windows.register({
		name = "explore", title = "Explore", icon = "🛸", color = C.blue, width = 960, height = 610,
		keys = { "scouts", "relics", "dig", "level", "stats", "planet" }, build = build,
	})
	task.spawn(askRoblox)
	Notifications.OptInPromptClosed:Connect(askRoblox)
end

return ExplorePanel
