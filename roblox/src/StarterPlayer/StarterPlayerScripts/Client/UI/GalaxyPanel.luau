--!strict
-- Planets to fly to, and perks to buy with Star Cores.

local Economy = require("@game/ReplicatedStorage/Shared/Economy")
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

function pages.planets(body: any, updates: Kit.Updates)
	local text = Kit.text("", 16, { Size = UDim2.new(1, 0, 0, 40), Parent = body })
	local list = Kit.scroll({ Name = "Planets", Position = UDim2.fromOffset(0, 46), Size = UDim2.new(1, 0, 1, -46), ScrollingDirection = Enum.ScrollingDirection.X, AutomaticCanvasSize = Enum.AutomaticSize.X, _list = { "x", 10, "left", "top" }, _pad = 4, Parent = body })
	for i, planet in Planets.list do
		local look = planet.look
		local card = Kit.card({ Name = planet.id, LayoutOrder = i, Size = UDim2.fromOffset(172, 344), _stroke = { look.accent, 2.5, 0.1 }, Parent = list })
		-- a little world: a ball with light on one side
		local ball = new("Frame", { Name = "Ball", AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 16), Size = UDim2.fromOffset(104, 104), BackgroundColor3 = 0xFFFFFF, _corner = 52, _gradient = { look.accent2, look.ground, look.cliff, rotation = 50 }, _stroke = { look.accent, 3, 0.35 }, Parent = card })
		new("Frame", { Size = UDim2.fromOffset(30, 16), Position = UDim2.fromOffset(24, 18), Rotation = -35, BackgroundColor3 = 0xFFFFFF, BackgroundTransparency = 0.45, _corner = 9, Parent = ball })
		local lock = Kit.title("🔒", 44, { Size = UDim2.fromScale(1, 1), Parent = ball })
		Kit.title(planet.name, 23, { Size = UDim2.new(1, 0, 0, 28), Position = UDim2.fromOffset(0, 126), Parent = card })
		Kit.text(planet.tagline, 12, { Size = UDim2.new(1, -16, 0, 48), Position = UDim2.fromOffset(8, 154), TextYAlignment = Enum.TextYAlignment.Top, Parent = card })
		local facts = new("TextLabel", { Font = Kit.BOLD, TextSize = 13, Size = UDim2.new(1, -16, 0, 74), Position = UDim2.fromOffset(8, 206), TextYAlignment = Enum.TextYAlignment.Top, Parent = card })
		local button = Kit.button({ size = 17, color = C.green, AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -10), Size = UDim2.new(1, -18, 0, 46), Parent = card, sound = "whoosh", on = function(self)
			if self.enabled then
				Net.send("travel", { i }, function()
					Windows.close()
				end)
			end
		end })
		table.insert(updates, function()
			local me = State.me
			local open = i <= me.best
			local reward = Economy.coreReward(i, me.launches[i], me.galaxy, me.perks)
			lock.Visible = not open
			ball.BackgroundTransparency = if open then 0 else 0.5
			facts.Text = `Sells x{Format.short(Economy.planetPrice(i, me.galaxy))}\n🚀 {planet.rocket.name}\nLaunched {me.launches[i]}x\n⭐ {reward} next launch`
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
	local jump = Kit.card({ Name = "Jump", LayoutOrder = 9, Size = UDim2.fromOffset(196, 344), _stroke = { 0xFFFFFF, 3, 0, gradient = Kit.NEON }, _gradient = { 0x3A1766, C.panel, rotation = 90 }, BackgroundColor3 = 0xFFFFFF, Parent = list })
	new("TextLabel", { Text = "🌀", TextSize = 80, Size = UDim2.new(1, 0, 0, 110), Position = UDim2.fromOffset(0, 14), Parent = jump })
	local jumpTitle = Kit.title("", 23, { Size = UDim2.new(1, 0, 0, 28), Position = UDim2.fromOffset(0, 126), Parent = jump })
	Kit.text("Start again on Verdant in a richer galaxy. Everything costs and sells for far more, and launches give extra Star Cores. Perks, research and Flux stay.", 13, { Size = UDim2.new(1, -20, 0, 116), Position = UDim2.fromOffset(10, 158), TextYAlignment = Enum.TextYAlignment.Top, Parent = jump })
	local jumpButton = Kit.button({ size = 17, color = C.pink, AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -10), Size = UDim2.new(1, -18, 0, 46), Parent = jump, sound = "whoosh", on = function(self)
		if self.enabled then
			Net.send("travel", { #Planets.list + 1 }, function()
				Windows.close()
			end)
		end
	end })
	table.insert(updates, function()
		local me = State.me
		text.Text = if me.rocket.launched
			then "You are in orbit! Pick a planet. You start fresh there, but research, perks, Flux and looks stay with you."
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
		name = "galaxy", title = "Galaxy Map", icon = "🪐", color = C.violet, width = 966, height = 530,
		keys = { "cores", "perks", "planet", "best", "launches", "rocket", "galaxy" }, build = build,
	})
end

return GalaxyPanel
