--!strict
-- The Core: storage, better prices and more land.

local Economy = require("@game/ReplicatedStorage/Shared/Economy")
local Format = require("@game/ReplicatedStorage/Shared/Format")
local Grid = require("@game/ReplicatedStorage/Shared/Grid")
local Items = require("@game/ReplicatedStorage/Shared/Items")
local Rules = require("@game/ReplicatedStorage/Shared/Rules")
local Net = require("../Net")
local State = require("../State")
local Kit = require("./Kit")
local Windows = require("./Windows")

local C = Kit.colors
local new = Kit.new

local CorePanel = {}

local KEEP = { 0, 50, 250, 1000, 10000 }

-- an upgrade with a picture, text and a button
local function upgradeCard(parent: any, order: number, icon: string, color: number, on: () -> ()): any
	local card = Kit.card({ Size = UDim2.new(1, 0, 0, 216), LayoutOrder = order, Parent = parent })
	new("Frame", { Size = UDim2.new(1, 0, 0, 5), BackgroundColor3 = color, _corner = 3, Parent = card })
	new("TextLabel", { Text = icon, TextSize = 42, Size = UDim2.fromOffset(60, 60), Position = UDim2.fromOffset(8, 12), Parent = card })
	local title = Kit.title("", 21, { Size = UDim2.new(1, -78, 0, 26), Position = UDim2.fromOffset(70, 14), TextXAlignment = Enum.TextXAlignment.Left, Parent = card })
	local level = new("TextLabel", { Font = Kit.BOLD, TextSize = 14, TextColor3 = color, Size = UDim2.new(1, -78, 0, 18), Position = UDim2.fromOffset(70, 42), TextXAlignment = Enum.TextXAlignment.Left, Parent = card })
	local text = Kit.text("", 14, { Size = UDim2.new(1, -28, 0, 64), Position = UDim2.fromOffset(14, 78), TextXAlignment = Enum.TextXAlignment.Left, TextYAlignment = Enum.TextYAlignment.Top, Parent = card })
	local button = Kit.button({ AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -12), Size = UDim2.new(1, -28, 0, 50), size = 21, color = C.green, sound = "upgrade", Parent = card, on = on })
	return { title = title, level = level, text = text, button = button }
end

local function build(body: any): (any?) -> ()
	local left = new("Frame", { Name = "Left", BackgroundTransparency = 1, Size = UDim2.new(0, 276, 1, 0), _list = { "y", 12, "left", "top" }, Parent = body })
	local uplink = upgradeCard(left, 1, "📡", C.yellow, function()
		Net.send("uplink")
	end)
	-- the last land level belongs to a pass
	local function needsPass(): boolean
		return Rules.nextLand(State.me, true) ~= nil and Rules.nextLand(State.me, State.me.passes.mega_island == true) == nil
	end
	local land = upgradeCard(left, 2, "🏝️", C.green, function()
		if needsPass() then
			Windows.open("shop", "passes")
		else
			Net.send("land")
		end
	end)

	local right = new("Frame", { Name = "Right", BackgroundTransparency = 1, Position = UDim2.fromOffset(290, 0), Size = UDim2.new(1, -290, 1, 0), Parent = body })
	Kit.title("Storage", 21, { Size = UDim2.fromOffset(200, 26), TextXAlignment = Enum.TextXAlignment.Left, Parent = right })
	Kit.text("Everything you deliver is sold right away. Set how much of an item to keep, and Unloaders or the Rocket can use it.", 13, {
		Size = UDim2.new(1, 0, 0, 34), Position = UDim2.fromOffset(0, 26), TextXAlignment = Enum.TextXAlignment.Left, Parent = right,
	})
	local list = Kit.scroll({ Name = "Items", Position = UDim2.fromOffset(0, 66), Size = UDim2.new(1, 0, 1, -66), _list = { "y", 6, "left", "top" }, _pad = { 2, 2, 10, 2 }, Parent = right })
	local empty = Kit.text("Send something to the Core and it shows up here.", 16, { Size = UDim2.new(1, 0, 0, 60), Position = UDim2.fromOffset(0, 120), Parent = right })
	local rows: { [any]: Kit.Row } = {}

	local function makeRow(id: string): Kit.Row
		local row = Kit.card({ Name = id, Size = UDim2.new(1, -4, 0, 58), _corner = 12 })
		Kit.item(id, { Size = UDim2.fromOffset(52, 52), Position = UDim2.fromOffset(4, 3), Parent = row })
		Kit.title(Items.name(id), 16, { Size = UDim2.new(1, -400, 0, 22), Position = UDim2.fromOffset(62, 7), TextXAlignment = Enum.TextXAlignment.Left, TextTruncate = Enum.TextTruncate.AtEnd, Parent = row })
		local info = new("TextLabel", { Font = Kit.BOLD, TextScaled = true, TextColor3 = C.sub, Size = UDim2.new(1, -404, 0, 18), Position = UDim2.fromOffset(62, 31), TextXAlignment = Enum.TextXAlignment.Left, Parent = row })
		new("UITextSizeConstraint", { MaxTextSize = 13, MinTextSize = 8, Parent = info }) -- long numbers get smaller, not under the buttons
		local buttons = new("Frame", { BackgroundTransparency = 1, AnchorPoint = Vector2.new(1, 0.5), Position = UDim2.new(1, -8, 0.5, 0), Size = UDim2.fromOffset(330, 40), _list = { "x", 5, "right", "center" }, Parent = row })
		new("TextLabel", { Text = "Keep", Font = Kit.BOLD, TextSize = 13, TextColor3 = C.dim, Size = UDim2.fromOffset(38, 30), LayoutOrder = 0, Parent = buttons })
		local options = {}
		for i, n in KEEP do
			options[i] = Kit.button({ text = Format.short(n), size = 14, corner = 9, color = C.card2, Size = UDim2.fromOffset(46, 34), LayoutOrder = i, Parent = buttons, on = function()
				Net.send("keep", { id, n })
			end })
		end
		Kit.button({ text = "", icon = "💵", size = 16, corner = 9, color = C.green, Size = UDim2.fromOffset(40, 34), LayoutOrder = 9, Parent = buttons, sound = "coin", on = function()
			Net.send("sellStock", { id })
		end })
		return {
			root = row,
			update = function(data: any)
				info.Text = `{Format.short(data.have)} stored   {Format.credits(data.price)} each{if data.good then " 📈" else ""}{if data.want > 0 then `   ⏳ {Format.short(data.want)} wanted` else ""}`
				info.TextColor3 = Kit.color(if data.want > 0 then C.yellow elseif data.good then 0x8CFFB8 else C.sub)
				for i, n in KEEP do
					options[i]:set(nil, if data.keep == n then C.blue else C.card2)
				end
			end,
		}
	end

	return function()
		local me = State.me
		local up = me.uplink
		uplink.title.Text = "Market Uplink"
		uplink.level.Text = `Level {up} of {Economy.UPLINK_MAX}`
		uplink.text.Text = `Everything sells for {Format.percent(up * Economy.UPLINK_STEP)} more.` .. (if up < Economy.UPLINK_MAX then `\nNext level: {Format.percent((up + 1) * Economy.UPLINK_STEP)} more.` else "")
		if up >= Economy.UPLINK_MAX then
			uplink.button:set("MAX", C.grey, false)
		else
			local cost = Economy.uplinkCost(up, me.planet, me.galaxy)
			uplink.button:set(Format.credits(cost), C.green, cost <= me.credits)
		end

		land.title.Text = "Island Size"
		land.level.Text = `Level {me.land} of {#Grid.LAND}`
		local nextLand, why = Rules.nextLand(me, true)
		if not nextLand then
			land.text.Text = `{why}.` .. (if me.land < #Grid.LAND then " It grows again after your next launch." else "")
			land.button:set("MAX", C.grey, false)
		else
			local size = Grid.LAND[me.land + 1] * 2
			local rich = me.land + 1
			land.text.Text = `Grow to {size} x {size} tiles, with 8 new places to dig.` .. (if rich >= 4 then ` Rich ore: drills dig {rich - 2}x as fast there!` else "")
			if needsPass() then
				land.button:set("🏝️ Mega Island", C.pink, true)
			else
				local cost = Economy.landCost(me.land + 1, me.planet, me.galaxy)
				land.button:set(Format.credits(cost), C.green, cost <= me.credits)
			end
		end

		-- everything that was ever made or stored, most wanted first
		local wants = Rules.wants(me)
		local ids = {}
		for _, item in Items.list do
			if me.seen[item.id] or (me.stock[item.id] or 0) > 0 or (wants[item.id] or 0) > 0 or me.keep[item.id] then
				table.insert(ids, item.id)
			end
		end
		table.sort(ids, function(a: string, b: string): boolean
			local wa, wb = (wants[a] or 0) > 0, (wants[b] or 0) > 0
			if wa ~= wb then
				return wa
			end
			return Items.byId[a].order < Items.byId[b].order
		end)
		empty.Visible = #ids == 0
		local mult = State.mult()
		Kit.keyed(list, rows, ids, makeRow, function(id: string): any
			return { have = me.stock[id] or 0, keep = me.keep[id] or 0, want = wants[id] or 0, price = State.price(id) * mult, good = State.isGood(id) }
		end)
	end
end

function CorePanel.start()
	Windows.register({
		name = "core", title = "The Core", icon = "📦", color = C.green, width = 960, height = 560,
		keys = { "stock", "keep", "land", "uplink", "credits", "seen", "mults", "passes", "flight" }, build = build,
	})
end

return CorePanel
