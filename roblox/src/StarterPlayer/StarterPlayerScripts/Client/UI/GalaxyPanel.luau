--!strict
-- Planets to fly to, the flight plan for the trip, and perks to buy with Star Cores.

local GuiService = game:GetService("GuiService")

local Economy = require("@game/ReplicatedStorage/Shared/Economy")
local Flights = require("@game/ReplicatedStorage/Shared/Flights")
local Format = require("@game/ReplicatedStorage/Shared/Format")
local Perks = require("@game/ReplicatedStorage/Shared/Perks")
local Planets = require("@game/ReplicatedStorage/Shared/Planets")
local Net = require("../Net")
local State = require("../State")
local Kit = require("./Kit")
local Windows = require("./Windows")

local C = Kit.colors
local new = Kit.new

local GalaxyPanel = {}

local pages: Kit.Pages = {}
local plans: Frame? = nil -- covers the planets while a flight plan is chosen

local function closePlans()
	if plans then
		plans:Destroy()
		plans = nil
	end
end

local function fly(planet: number, flight: string?)
	Net.send("travel", { planet, flight }, function()
		Windows.close()
	end)
end

-- how many medals somebody has from a planet
local function medals(planet: number): number
	local n = 0
	for _, flight in Flights.list do
		if State.me.medals[Flights.medal(flight.id, planet)] then
			n += 1
		end
	end
	return n
end

-- Picking a flight plan before flying to a planet (or, for the last number, to the next galaxy).
local function choosePlan(parent: any, planet: number)
	local target = if planet > #Planets.list then 1 else planet
	local open = 0
	for _, flight in Flights.list do
		if not Flights.locked(State.me, flight, target) then
			open += 1
		end
	end
	if open <= 1 then
		-- nothing to choose yet
		fly(planet)
		return
	end
	closePlans()
	local stop = Enum.SelectionBehavior.Stop
	local cover = new("Frame", {
		Name = "Plans", Size = UDim2.fromScale(1, 1), BackgroundColor3 = C.panel, Active = true, ZIndex = 5, Parent = parent,
		-- a controller stays inside
		SelectionGroup = true, SelectionBehaviorUp = stop, SelectionBehaviorDown = stop, SelectionBehaviorLeft = stop, SelectionBehaviorRight = stop,
	})
	plans = cover
	Kit.button({ Name = "Back", text = "Back", size = 16, color = C.card2, Size = UDim2.fromOffset(100, 44), Parent = cover, on = function()
		closePlans()
		Windows.select()
	end })
	Kit.title(`How do you want to play {if planet == target then Planets.list[target].name else "the new galaxy"}?`, 21, { Size = UDim2.new(1, -330, 0, 24), Position = UDim2.fromOffset(114, 0), TextXAlignment = Enum.TextXAlignment.Left, Parent = cover })
	Kit.text(`A flight plan lasts until your next launch. The first launch with each one earns a medal 🎖️ and 💎 {Flights.MEDAL_FLUX}.`, 13, { Size = UDim2.new(1, -330, 0, 20), Position = UDim2.fromOffset(114, 25), TextXAlignment = Enum.TextXAlignment.Left, Parent = cover })
	local picked = "classic"
	Kit.button({ Name = "Fly", text = "FLY!", icon = "🚀", size = 24, color = C.green, AnchorPoint = Vector2.new(1, 0), Position = UDim2.fromScale(1, 0), Size = UDim2.fromOffset(200, 50), Parent = cover, sound = "whoosh", on = function()
		fly(planet, picked)
	end })
	local list = Kit.scroll({ Name = "List", Position = UDim2.fromOffset(0, 60), Size = UDim2.new(1, 0, 1, -60), _grid = { 298, 114, 9 }, _pad = { 3, 3, 10, 8 }, Parent = cover })
	local cards: { [string]: any } = {}
	for _, flight in Flights.list do
		local locked = Flights.locked(State.me, flight, target)
		local won = State.me.medals[Flights.medal(flight.id, target)] == true
		local card = Kit.button({ Name = flight.id, color = if locked then C.dark else C.card, LayoutOrder = flight.order, Parent = list, on = function()
			if locked then
				Net.refused(locked)
				return
			end
			picked = flight.id
			for id, other in cards do
				other:set(nil, if id == picked then C.blue elseif other.enabled then C.card else C.dark)
			end
		end })
		cards[flight.id] = card
		new("TextLabel", { Text = if locked then "🔒" else flight.icon, TextSize = 32, Size = UDim2.fromOffset(52, 52), Position = UDim2.fromOffset(3, 3), Parent = card.face, ZIndex = 3 })
		Kit.title(flight.name, 17, { Size = UDim2.new(1, -96, 0, 22), Position = UDim2.fromOffset(56, 6), TextXAlignment = Enum.TextXAlignment.Left, Parent = card.face, ZIndex = 3 })
		new("TextLabel", { Text = if won then "🎖️" else "", TextSize = 22, Size = UDim2.fromOffset(32, 26), AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -6, 0, 4), Parent = card.face, ZIndex = 3 })
		local function line(text: string, y: number, color: number)
			new("TextLabel", {
				Text = text, Font = Kit.BOLD, TextSize = 12, TextColor3 = color, TextWrapped = true, Size = UDim2.new(1, -64, 0, 30), Position = UDim2.fromOffset(56, y),
				TextXAlignment = Enum.TextXAlignment.Left, TextYAlignment = Enum.TextYAlignment.Top, Parent = card.face, ZIndex = 3,
			})
		end
		if locked then
			-- something to look forward to
			line(locked, 30, C.sub)
			line(flight.good, 64, 0x6E9A86)
		else
			local record = State.me.records[target] or 0
			line(if flight.record then `{flight.good} ({Format.time(record)})` else flight.good, 30, 0x8CFFB8)
			line(flight.bad, 64, if flight.id == "classic" then C.sub else 0xFFB08A)
		end
	end
	cards.classic:set(nil, C.blue)
	if State.gamepad then
		GuiService.SelectedObject = cards.classic.root
	end
end

function pages.planets(body: any, updates: Kit.Updates)
	local text = Kit.text("", 16, { Size = UDim2.new(1, 0, 0, 40), Parent = body })
	local list = Kit.scroll({ Name = "Planets", Position = UDim2.fromOffset(0, 46), Size = UDim2.new(1, 0, 1, -46), ScrollingDirection = Enum.ScrollingDirection.X, AutomaticCanvasSize = Enum.AutomaticSize.X, _list = { "x", 10, "left", "top" }, _pad = 4, Parent = body })
	for i, planet in Planets.list do
		local look = planet.look
		local card = Kit.card({ Name = planet.id, LayoutOrder = i, Size = UDim2.new(0, 172, 1, -10), _stroke = { look.accent, 2.5, 0.1 }, Parent = list })
		-- a little world: a ball with light on one side
		local ball = new("Frame", { Name = "Ball", AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 12), Size = UDim2.fromOffset(94, 94), BackgroundColor3 = 0xFFFFFF, _corner = 47, _gradient = { look.accent2, look.ground, look.cliff, rotation = 50 }, _stroke = { look.accent, 3, 0.35 }, Parent = card })
		new("Frame", { Size = UDim2.fromOffset(30, 16), Position = UDim2.fromOffset(24, 18), Rotation = -35, BackgroundColor3 = 0xFFFFFF, BackgroundTransparency = 0.45, _corner = 9, Parent = ball })
		local lock = Kit.title("🔒", 44, { Size = UDim2.fromScale(1, 1), Parent = ball })
		Kit.title(planet.name, 23, { Size = UDim2.new(1, 0, 0, 28), Position = UDim2.fromOffset(0, 110), Parent = card })
		Kit.text(planet.tagline, 12, { Size = UDim2.new(1, -16, 0, 44), Position = UDim2.fromOffset(8, 138), TextYAlignment = Enum.TextYAlignment.Top, Parent = card })
		local facts = new("TextLabel", { Font = Kit.BOLD, TextSize = 13, Size = UDim2.new(1, -16, 0, 84), Position = UDim2.fromOffset(8, 184), TextYAlignment = Enum.TextYAlignment.Top, Parent = card })
		local button = Kit.button({ size = 17, color = C.green, AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -10), Size = UDim2.new(1, -18, 0, 46), Parent = card, sound = "whoosh", on = function(self)
			if self.enabled then
				choosePlan(body, i)
			end
		end })
		table.insert(updates, function()
			local me = State.me
			local open = i <= me.best
			local reward = Economy.coreReward(i, me.launches[i], me.galaxy, me.perks)
			lock.Visible = not open
			ball.BackgroundTransparency = if open then 0 else 0.5
			local record = me.records[i] or 0
			facts.Text = `Sells x{Format.short(Economy.planetPrice(i, me.galaxy))}\n🚀 {planet.rocket.name}\nLaunched {me.launches[i]}x\n⭐ {reward} next launch`
				.. (if record > 0 then `\n⏱️ {Format.time(record)}   🎖️ {medals(i)}/{#Flights.list}` else "")
			if me.planet == i and not me.rocket.launched then
				button:set("You are here", C.grey, false)
			elseif not open then
				button:set("Locked", C.grey, false)
			elseif me.rocket.launched then
				button:set(if me.launches[i] > 0 then "Fly again" else "FLY!", C.green, true)
			else
				button:set("Launch first", C.card2, false)
			end
		end)
	end
	-- the jump to the next galaxy
	local jump = Kit.card({ Name = "Jump", LayoutOrder = 9, Size = UDim2.new(0, 196, 1, -10), _stroke = { 0xFFFFFF, 3, 0, gradient = Kit.NEON }, _gradient = { 0x3A1766, C.panel, rotation = 90 }, BackgroundColor3 = 0xFFFFFF, Parent = list })
	new("TextLabel", { Text = "🌀", TextSize = 72, Size = UDim2.new(1, 0, 0, 94), Position = UDim2.fromOffset(0, 12), Parent = jump })
	local jumpTitle = Kit.title("", 23, { Size = UDim2.new(1, 0, 0, 28), Position = UDim2.fromOffset(0, 110), Parent = jump })
	Kit.text("Start again on Verdant in a richer galaxy. Everything costs and sells for far more, and launches give extra Star Cores. Perks, research and Flux stay.", 13, { Size = UDim2.new(1, -20, 0, 116), Position = UDim2.fromOffset(10, 142), TextYAlignment = Enum.TextYAlignment.Top, Parent = jump })
	local jumpButton = Kit.button({ size = 17, color = C.pink, AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -10), Size = UDim2.new(1, -18, 0, 46), Parent = jump, sound = "whoosh", on = function(self)
		if self.enabled then
			choosePlan(body, #Planets.list + 1)
		end
	end })
	table.insert(updates, function()
		local me = State.me
		text.Text = if me.rocket.launched
			then "You are in orbit! Pick a planet. You start fresh there, but research, perks, relics, Flux and looks stay with you."
			else "Launch your rocket to fly to another planet, or to visit one again for more Star Cores."
		jumpTitle.Text = `Galaxy {me.galaxy + 2}`
		local able = me.launches[#Planets.list] > 0
		jump.Visible = me.best >= #Planets.list or me.galaxy > 0
		jumpButton:set(if not able then "Launch from Nyx" elseif me.rocket.launched then "JUMP!" else "Launch first", if able and me.rocket.launched then C.pink else C.grey, able and me.rocket.launched)
	end)
end

function pages.perks(body: any, updates: Kit.Updates)
	local text = Kit.title("", 19, { Size = UDim2.new(1, 0, 0, 30), Parent = body })
	local list = Kit.scroll({ Name = "Perks", Position = UDim2.fromOffset(0, 36), Size = UDim2.new(1, 0, 1, -36), _grid = { 298, 112, 9 }, _pad = { 3, 3, 10, 8 }, Parent = body })
	table.insert(updates, function()
		text.Text = `⭐ {Format.short(State.me.cores)} Star Cores to spend. Perks last forever.`
	end)
	for order, perk in Perks.list do
		local card = Kit.card({ Name = perk.id, LayoutOrder = order, Parent = list })
		new("TextLabel", { Text = perk.icon, TextSize = 38, Size = UDim2.fromOffset(58, 58), Position = UDim2.fromOffset(4, 4), Parent = card })
		Kit.title(perk.name, 17, { Size = UDim2.new(1, -76, 0, 20), Position = UDim2.fromOffset(64, 8), TextXAlignment = Enum.TextXAlignment.Left, Parent = card })
		local now = Kit.text("", 13, { Size = UDim2.new(1, -72, 0, 34), Position = UDim2.fromOffset(64, 29), TextXAlignment = Enum.TextXAlignment.Left, TextYAlignment = Enum.TextYAlignment.Top, Parent = card })
		local bar = Kit.bar({ Size = UDim2.new(1, -136, 0, 18), Position = UDim2.new(0, 12, 1, -36), color = C.violet, size = 11, Parent = card })
		local button = Kit.button({ icon = "⭐", size = 17, color = C.green, AnchorPoint = Vector2.new(1, 1), Position = UDim2.new(1, -9, 1, -8), Size = UDim2.fromOffset(104, 40), sound = "upgrade", Parent = card, on = function()
			Net.send("perk", { perk.id })
		end })
		table.insert(updates, function()
			local owned = State.me.perks[perk.id] or 0
			local max = owned >= perk.max
			now.Text = Perks.describe(perk, if max then owned else owned + 1) .. (if owned > 0 and not max then ` (now {perk.each * owned}{perk.unit})` else "")
			bar:set(owned / perk.max, `{owned} / {perk.max}`)
			if max then
				button:set("MAX", C.grey, false)
			else
				local price = Perks.price(perk, owned)
				button:set(tostring(price), if price <= State.me.cores then C.green else C.grey, price <= State.me.cores)
			end
		end)
	end
end

local TABS = { { "planets", "🪐", "Planets" }, { "perks", "⭐", "Star Perks" } }

local function build(body: any): (any?) -> ()
	return Kit.tabbed(body, TABS, 170, pages, function(): string
		return "planets"
	end)
end

function GalaxyPanel.start()
	Windows.register({
		name = "galaxy", title = "Galaxy Map", icon = "🪐", color = C.violet, width = 966, height = 556,
		keys = { "cores", "perks", "planet", "best", "launches", "rocket", "galaxy", "medals", "records" }, build = build,
	})
	table.insert(Windows.onChange, function()
		if Windows.current ~= "galaxy" then
			closePlans()
		end
	end)
end

return GalaxyPanel
