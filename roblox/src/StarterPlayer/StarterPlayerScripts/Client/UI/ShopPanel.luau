--!strict
-- The shop. Prices always come from Roblox, so what players see is what they pay.
-- Nothing here is random, and nothing pretends to run out.

local AdService = game:GetService("AdService")
local MarketplaceService = game:GetService("MarketplaceService")
local PolicyService = game:GetService("PolicyService")

local Config = require("@game/ReplicatedStorage/Shared/Config")
local Cosmetics = require("@game/ReplicatedStorage/Shared/Cosmetics")
local Format = require("@game/ReplicatedStorage/Shared/Format")
local Net = require("../Net")
local State = require("../State")
local Kit = require("./Kit")
local Windows = require("./Windows")

local C = Kit.colors
local new = Kit.new

local ShopPanel = {}

local ROBUX = utf8.char(0xE002) -- the Robux sign
local prices: { [string]: number } = {} -- live prices, once Roblox has sent them
local adReady = false

local function learnPrices()
	local function learn(key: string, id: number, kind: Enum.InfoType)
		if id == 0 then
			return
		end
		task.spawn(function()
			for try = 1, 3 do
				local ok, info = pcall(function(): any
					return MarketplaceService:GetProductInfoAsync(id, kind)
				end)
				if ok and info then
					if info.IsForSale ~= false and info.PriceInRobux then
						prices[key] = info.PriceInRobux
					end
					return
				end
				task.wait(2 * try)
			end
		end)
	end
	for key, pass in Config.passes do
		learn(key, pass.id, Enum.InfoType.GamePass)
	end
	for key, product in Config.products do
		learn(key, product.id, Enum.InfoType.Product)
	end
	if Config.ADS_ENABLED then
		task.spawn(function()
			local ok = pcall(function()
				local policy = PolicyService:GetPolicyInfoForPlayerAsync(State.player)
				if policy.AreAdsAllowed then
					local result = AdService:GetAdAvailabilityNowAsync(Enum.AdFormat.RewardedVideo)
					adReady = result.AdAvailabilityResult == Enum.AdAvailabilityResult.IsAvailable
				end
			end)
			adReady = adReady and ok
		end)
	end
end

-- Opens Roblox's own purchase window. In Studio, things without an ID can be tried for free.
function ShopPanel.buy(key: string)
	local pass, product = Config.passes[key], Config.products[key]
	local def = pass or product
	if def.id == 0 then
		if State.studio then
			Net.send("cheat", { if pass then "pass" else "product", key })
		end
	elseif pass then
		MarketplaceService:PromptGamePassPurchase(State.player, def.id)
	else
		MarketplaceService:PromptProductPurchase(State.player, def.id)
	end
end

-- Things without an ID are only shown in Studio.
local function visible(def: any): boolean
	return not def.hidden and (def.id ~= 0 or State.studio)
end

local function priceText(key: string, def: any): string
	if def.id == 0 then
		return "Test (no ID)"
	end
	local price = prices[key]
	return if price then `{ROBUX} {Format.commas(price)}` else "..."
end

local function sorted(list: { [string]: any }): { string }
	local keys = {}
	for key, def in list do
		if visible(def) then
			table.insert(keys, key)
		end
	end
	table.sort(keys, function(a: string, b: string): boolean
		return list[a].order < list[b].order
	end)
	return keys
end

-- One thing for sale.
local function offer(parent: any, key: string, def: any, order: number, updates: Kit.Updates, tall: boolean?)
	local card = Kit.card({ Name = key, LayoutOrder = order, _stroke = { def.color, 2, 0.25 }, Parent = parent })
	new("Frame", {
		Name = "Glow", Size = UDim2.new(1, 0, 0.6, 0), BackgroundColor3 = 0xFFFFFF, _corner = 14, Parent = card,
	}, { (function()
		local gradient = Kit.gradient({ def.color, def.color }, 90)
		gradient.Transparency = NumberSequence.new(0.55, 1)
		return gradient
	end)() })
	local h = if tall then 66 else 54
	new("TextLabel", { Text = def.icon, TextSize = if tall then 52 else 42, Size = UDim2.new(1, 0, 0, h), Position = UDim2.fromOffset(0, 8), Parent = card })
	Kit.title(def.name, 18, { Size = UDim2.new(1, -8, 0, 22), Position = UDim2.fromOffset(4, h + 8), Parent = card })
	Kit.text(def.desc, 13, { Size = UDim2.new(1, -20, 1, -(h + 86)), Position = UDim2.fromOffset(10, h + 31), TextYAlignment = Enum.TextYAlignment.Top, Parent = card })
	if def.tag then
		Kit.title(def.tag, 12, { AnchorPoint = Vector2.new(1, 0), Size = UDim2.fromOffset(88, 20), Position = UDim2.new(1, -6, 0, 6), BackgroundTransparency = 0, BackgroundColor3 = C.pink, _corner = 10, Parent = card })
	end
	local button = Kit.button({ size = 19, color = C.green, AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -8), Size = UDim2.new(1, -20, 0, 42), Parent = card, on = function(self)
		if self.enabled then
			ShopPanel.buy(key)
		end
	end })
	table.insert(updates, function()
		local me = State.me
		if me.passes[key] then
			button:set("✔ Owned", C.grey, def.id == 0)
		elseif def.once and me.bought[key] then
			button:set("✔ Bought", C.grey, false)
		else
			button:set(priceText(key, def), if def.id == 0 then C.violet else C.green, def.id == 0 or prices[key] ~= nil)
		end
	end)
	return card
end

local TABS = { { "passes", "⭐", "Passes" }, { "flux", "💎", "Flux" }, { "boosts", "⏩", "Boosts" }, { "style", "🎨", "Style" } }

local pages: Kit.Pages = {}

-- the scrolling list every page of the shop is made of
local function scroller(page: any): any
	return Kit.scroll({ Name = "List", Size = UDim2.fromScale(1, 1), _list = { "y", 12, "left", "top" }, _pad = { 3, 3, 10, 10 }, Parent = page })
end

function pages.passes(page: any, updates: Kit.Updates)
	local list = scroller(page)
	local starter = Config.products.starter
	if visible(starter) then
		local banner = Kit.card({ Name = "Starter", Size = UDim2.new(1, -4, 0, 118), LayoutOrder = 0, _stroke = { 0xFFFFFF, 3, 0, gradient = Kit.NEON }, _gradient = { 0x6A2C8C, C.panel, rotation = 20 }, BackgroundColor3 = 0xFFFFFF, Parent = list })
		new("TextLabel", { Text = starter.icon, TextSize = 66, Size = UDim2.fromOffset(110, 118), Parent = banner })
		Kit.title(starter.name, 28, { Size = UDim2.new(1, -330, 0, 34), Position = UDim2.fromOffset(112, 14), TextXAlignment = Enum.TextXAlignment.Left, Parent = banner })
		Kit.text(starter.desc, 15, { Size = UDim2.new(1, -340, 0, 56), Position = UDim2.fromOffset(112, 50), TextXAlignment = Enum.TextXAlignment.Left, TextYAlignment = Enum.TextYAlignment.Top, Parent = banner })
		local button = Kit.button({ size = 24, color = C.green, AnchorPoint = Vector2.new(1, 0.5), Position = UDim2.new(1, -16, 0.5, 0), Size = UDim2.fromOffset(190, 62), Parent = banner, on = function(self)
			if self.enabled then
				ShopPanel.buy("starter")
			end
		end })
		table.insert(updates, function()
			local bought = State.me.bought.starter == true
			banner.Visible = not bought
			button:set(priceText("starter", starter), if starter.id == 0 then C.violet else C.green, starter.id == 0 or prices.starter ~= nil)
		end)
	end
	local grid = new("Frame", { Name = "Grid", BackgroundTransparency = 1, Size = UDim2.new(1, -4, 0, 0), AutomaticSize = Enum.AutomaticSize.Y, LayoutOrder = 1, _grid = { 214, 226, 10 }, Parent = list })
	local keys = sorted(Config.passes)
	for i, key in keys do
		offer(grid, key, Config.passes[key], i, updates, true)
	end
	if Config.OFFER_ROBLOX_PLUS then
		local card = Kit.card({ Name = "Plus", Size = UDim2.new(1, -4, 0, 74), LayoutOrder = 2, _stroke = { 0xFFFFFF, 2, 0.2 }, Parent = list })
		Kit.title("Roblox Plus", 20, { Size = UDim2.new(1, -250, 0, 24), Position = UDim2.fromOffset(18, 12), TextXAlignment = Enum.TextXAlignment.Left, Parent = card })
		Kit.text("Subscribers earn 10% more credits here.", 14, { Size = UDim2.new(1, -250, 0, 20), Position = UDim2.fromOffset(18, 38), TextXAlignment = Enum.TextXAlignment.Left, Parent = card })
		local button = Kit.button({ size = 17, text = "See Plus", color = C.blue, AnchorPoint = Vector2.new(1, 0.5), Position = UDim2.new(1, -14, 0.5, 0), Size = UDim2.fromOffset(170, 46), Parent = card, on = function(self)
			if self.enabled then
				MarketplaceService:PromptRobloxSubscriptionPurchase(State.player)
			end
		end })
		table.insert(updates, function()
			local has = State.player.HasRobloxSubscription
			button:set(if has then "✔ Active" else "See Plus", if has then C.grey else C.blue, not has)
		end)
	end
	if #keys == 0 then
		Kit.text("The shop opens soon.", 20, { Size = UDim2.new(1, 0, 0, 80), LayoutOrder = 3, Parent = list })
	end
end

function pages.flux(page: any, updates: Kit.Updates)
	local list = scroller(page)
	Kit.text("Flux buys boosts, new contract offers and looks. You also get it for free from quests, gifts, contracts and falling stars.", 15, {
		Size = UDim2.new(1, -8, 0, 44), LayoutOrder = 0, Parent = list,
	})
	local grid = new("Frame", { Name = "Grid", BackgroundTransparency = 1, Size = UDim2.new(1, -4, 0, 0), AutomaticSize = Enum.AutomaticSize.Y, LayoutOrder = 1, _grid = { 214, 190, 10 }, Parent = list })
	for i, key in sorted(Config.products) do
		local def = Config.products[key]
		if def.flux and not def.once then
			offer(grid, key, def, i, updates)
		end
	end
end

function pages.boosts(page: any, updates: Kit.Updates)
	local list = scroller(page)
	-- a boost for Flux that everybody can earn
	local card = Kit.card({ Name = "Boost", Size = UDim2.new(1, -4, 0, 92), LayoutOrder = 0, _stroke = { C.yellow, 2, 0.2 }, Parent = list })
	new("TextLabel", { Text = "⚡", TextSize = 48, Size = UDim2.fromOffset(80, 92), Parent = card })
	Kit.title("2x Credits for 15 minutes", 21, { Size = UDim2.new(1, -300, 0, 26), Position = UDim2.fromOffset(84, 18), TextXAlignment = Enum.TextXAlignment.Left, Parent = card })
	local left = Kit.text("", 15, { Size = UDim2.new(1, -300, 0, 22), Position = UDim2.fromOffset(84, 48), TextXAlignment = Enum.TextXAlignment.Left, Parent = card })
	local button = Kit.button({ icon = "💎", text = "60", size = 22, color = C.cyan, AnchorPoint = Vector2.new(1, 0.5), Position = UDim2.new(1, -16, 0.5, 0), Size = UDim2.fromOffset(170, 56), Parent = card, sound = "surge", on = function(self)
		if self.enabled then
			Net.send("boost")
		else
			Windows.open("shop", "flux")
		end
	end })
	table.insert(updates, function()
		local boost = State.left("boost")
		left.Text = if boost > 0 then `Running: {Format.time(boost)} left. More time adds up.` else "Time adds up when you buy more than one."
		button:set(nil, nil, State.me.flux >= 60)
	end)
	if Config.ADS_ENABLED then
		local ad = Kit.card({ Name = "Ad", Size = UDim2.new(1, -4, 0, 80), LayoutOrder = 1, _stroke = { C.cyan, 2, 0.2 }, Visible = false, Parent = list })
		Kit.title("📺  Watch a video", 20, { Size = UDim2.new(1, -240, 0, 26), Position = UDim2.fromOffset(18, 14), TextXAlignment = Enum.TextXAlignment.Left, Parent = ad })
		Kit.text(Config.products.ad_reward.desc, 14, { Size = UDim2.new(1, -240, 0, 20), Position = UDim2.fromOffset(18, 42), TextXAlignment = Enum.TextXAlignment.Left, Parent = ad })
		local watch = Kit.button({ text = "Watch", size = 19, color = C.blue, AnchorPoint = Vector2.new(1, 0.5), Position = UDim2.new(1, -14, 0.5, 0), Size = UDim2.fromOffset(150, 48), Parent = ad, on = function()
			Net.send("ad")
		end })
		pcall(function()
			AdService:RegisterAdOpportunityAsync(watch.root)
		end)
		table.insert(updates, function()
			ad.Visible = adReady
		end)
	end
	local grid = new("Frame", { Name = "Grid", BackgroundTransparency = 1, Size = UDim2.new(1, -4, 0, 0), AutomaticSize = Enum.AutomaticSize.Y, LayoutOrder = 2, _grid = { 214, 196, 10 }, Parent = list })
	for i, key in sorted(Config.products) do
		local def = Config.products[key]
		if (def.hours or def.server) and not def.once then
			local card2 = offer(grid, key, def, i, updates)
			if def.hours then
				-- show what it is worth to this player right now
				local worth = Kit.title("", 15, { Size = UDim2.new(1, 0, 0, 18), AnchorPoint = Vector2.new(0, 1), Position = UDim2.new(0, 0, 1, -54), TextColor3 = 0x8CFFB8, Parent = card2 })
				table.insert(updates, function()
					worth.Text = `about {Format.credits(State.me.rate * 3600 * def.hours)}`
				end)
			end
		end
	end
end

-- how to get something that is not for sale
local function howTo(item: Cosmetics.Cosmetic): string
	if item.flux then
		return `💎 {item.flux}`
	elseif item.pass then
		return "VIP"
	elseif item.product then
		return "Starter Pack"
	elseif item.launches then
		return `🚀 {item.launches} launches`
	elseif item.level then
		return `Level {item.level}`
	elseif item.voyage then
		return "💫 Voyage"
	end
	return "Free"
end

local function owns(item: Cosmetics.Cosmetic): boolean
	local me = State.me
	return Cosmetics.isFree(item) or me.owned[item.id] == true
		or (item.pass ~= nil and me.passes[item.pass] == true)
		or (item.launches ~= nil and me.stats.launches >= item.launches)
		or (item.level ~= nil and me.level >= item.level)
end

function pages.style(page: any, updates: Kit.Updates)
	local list = scroller(page)
	for k, kind in Cosmetics.kinds do
		Kit.title((Cosmetics.kindNames :: any)[kind], 20, { Size = UDim2.new(1, 0, 0, 26), LayoutOrder = k * 2, TextXAlignment = Enum.TextXAlignment.Left, Parent = list })
		local grid = new("Frame", { Name = kind, BackgroundTransparency = 1, Size = UDim2.new(1, -4, 0, 0), AutomaticSize = Enum.AutomaticSize.Y, LayoutOrder = k * 2 + 1, _grid = { 138, 128, 9 }, Parent = list })
		for _, item in Cosmetics.list do
			if item.kind == kind then
				local card = Kit.card({ Name = item.id, LayoutOrder = item.order, Parent = grid })
				local colors: { any } = if item.rainbow then { 0xFF5C5C, 0xFFC83D, 0x5CFF7A, 0x39C6FF, 0xB45CFF } else { item.color, item.color2 or item.color }
				new("Frame", { Name = "Swatch", Size = UDim2.new(1, -16, 0, 44), Position = UDim2.fromOffset(8, 8), BackgroundColor3 = 0xFFFFFF, _corner = 10, _gradient = { rotation = 0, table.unpack(colors) }, _stroke = { 0xFFFFFF, 1.5, 0.6 }, Parent = card })
				Kit.title(item.name, 15, { Size = UDim2.new(1, -4, 0, 20), Position = UDim2.fromOffset(2, 56), Parent = card })
				local button = Kit.button({ size = 14, color = C.blue, corner = 10, AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -7), Size = UDim2.new(1, -14, 0, 36), Parent = card, on = function()
					if owns(item) then
						Net.send("equip", { item.id })
					elseif item.flux then
						if State.me.flux >= item.flux then
							Net.send("cosmetic", { item.id })
						else
							Windows.open("shop", "flux")
						end
					elseif item.pass or item.product then
						Windows.open("shop", "passes")
					elseif item.voyage then
						Windows.open("today", "voyage")
					end
				end })
				table.insert(updates, function()
					if State.me.equipped[kind] == item.id then
						button:set("✔ On", C.green, true)
					elseif owns(item) then
						button:set("Use", C.blue, true)
					else
						button:set(howTo(item), if item.flux then C.cyan else C.grey, true)
					end
				end)
			end
		end
	end
end

local function build(body: any): (any?) -> ()
	return Kit.tabbed(body, TABS, 150, pages, function(): string
		return "passes"
	end)
end

function ShopPanel.start()
	task.spawn(learnPrices)
	Windows.register({
		name = "shop", title = "Shop", icon = "🛒", color = C.pink, width = 960, height = 590,
		keys = { "passes", "bought", "flux", "owned", "equipped", "boost" }, build = build,
	})
end

return ShopPanel
