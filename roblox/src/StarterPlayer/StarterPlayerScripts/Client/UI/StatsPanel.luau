--!strict
-- Numbers: what multiplies your sales, what the factory makes, and how the power is doing.

local Format = require("@game/ReplicatedStorage/Shared/Format")
local Items = require("@game/ReplicatedStorage/Shared/Items")
local Net = require("../Net")
local State = require("../State")
local Kit = require("./Kit")
local Windows = require("./Windows")

local C = Kit.colors
local new = Kit.new

local StatsPanel = {}

local LEFT = Enum.TextXAlignment.Left
local RIGHT = Enum.TextXAlignment.Right

-- a line with a name on the left and a value on the right
local function line(parent: any, order: number): (any, any)
	local row = new("Frame", { BackgroundTransparency = if order % 2 == 0 then 1 else 0.7, BackgroundColor3 = C.dark, _corner = 8, Size = UDim2.new(1, 0, 0, 28), LayoutOrder = order, Parent = parent })
	local name = new("TextLabel", { Font = Kit.BOLD, TextSize = 14, TextColor3 = C.sub, Size = UDim2.new(1, -110, 1, 0), Position = UDim2.fromOffset(10, 0), TextXAlignment = LEFT, Parent = row })
	local value = Kit.title("", 16, { Size = UDim2.new(0, 100, 1, 0), AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -10, 0, 0), TextXAlignment = RIGHT, Parent = row })
	return name, value
end

local function build(body: any): (any?) -> ()
	local left = new("Frame", { Name = "Left", BackgroundTransparency = 1, Size = UDim2.new(0, 330, 1, 0), Parent = body })
	local total = Kit.title("", 25, { Size = UDim2.new(1, 0, 0, 30), TextXAlignment = LEFT, Parent = left })
	Kit.text("Income right now. These bonuses multiply every sale:", 13, { Size = UDim2.new(1, 0, 0, 20), Position = UDim2.fromOffset(0, 30), TextXAlignment = LEFT, Parent = left })
	local mults = Kit.scroll({ Name = "Mults", Position = UDim2.fromOffset(0, 54), Size = UDim2.new(1, 0, 1, -54 - 128), _list = { "y", 3, "left", "top" }, _pad = { 0, 0, 8, 0 }, Parent = left })
	local power = Kit.card({ Name = "Power", AnchorPoint = Vector2.new(0, 1), Position = UDim2.fromScale(0, 1), Size = UDim2.new(1, 0, 0, 118), Parent = left })
	Kit.title("⚡ Power", 18, { Size = UDim2.new(1, -24, 0, 22), Position = UDim2.fromOffset(12, 8), TextXAlignment = LEFT, Parent = power })
	local powerBar = Kit.bar({ Size = UDim2.new(1, -24, 0, 22), Position = UDim2.fromOffset(12, 36), color = C.yellow, size = 13, Parent = power })
	local powerText = Kit.text("", 13, { Size = UDim2.new(1, -24, 0, 44), Position = UDim2.fromOffset(12, 64), TextXAlignment = LEFT, TextYAlignment = Enum.TextYAlignment.Top, Parent = power })

	local right = new("Frame", { Name = "Right", BackgroundTransparency = 1, Position = UDim2.fromOffset(346, 0), Size = UDim2.new(1, -346, 1, 0), Parent = body })
	Kit.title("Made per minute", 21, { Size = UDim2.new(0.6, 0, 0, 26), TextXAlignment = LEFT, Parent = right })
	new("TextLabel", { Text = "made        to the Core", Font = Kit.BOLD, TextSize = 13, TextColor3 = C.dim, Size = UDim2.new(0.4, -14, 0, 26), Position = UDim2.fromScale(0.6, 0), TextXAlignment = RIGHT, Parent = right })
	local list = Kit.scroll({ Name = "Items", Position = UDim2.fromOffset(0, 32), Size = UDim2.new(1, 0, 1, -32), _list = { "y", 4, "left", "top" }, _pad = { 0, 0, 8, 0 }, Parent = right })
	local empty = Kit.text("Nothing yet. Place a Drill on some ore!", 16, { Size = UDim2.new(1, 0, 0, 60), Position = UDim2.fromOffset(0, 100), Parent = right })

	local multRows: { [any]: Kit.Row } = {}
	local itemRows: { [any]: Kit.Row } = {}
	local rates: any = nil
	local asked = 0

	return function()
		local me = State.me
		total.Text = `+{Format.credits(me.income)} per second`
		if os.clock() - asked > 1.4 then
			asked = os.clock()
			Net.send("rates", {}, function(result)
				rates = result
			end)
		end
		local names, byName = {}, {}
		for _, row in me.mults or {} do
			table.insert(names, row[1])
			byName[row[1]] = row
		end
		table.insert(names, "All together")
		byName["All together"] = { "All together", State.mult(), false }
		Kit.keyed(mults, multRows, names, function(id: string): Kit.Row
			local holder = new("Frame", { BackgroundTransparency = 1, Size = UDim2.new(1, 0, 0, 28) })
			local name, value = line(holder, 1)
			return { root = holder, update = function(row: any)
				name.Text = (if row[3] then "⏱️ " else "") .. id
				value.Text = `x{string.format("%.2f", row[2])}`
				value.TextColor3 = Kit.color(if id == "All together" then C.yellow else 0x8CFFB8)
			end }
		end, function(id: string): any
			return byName[id]
		end)

		if not rates then
			return
		end
		local ids = {}
		for id in rates.made do
			table.insert(ids, id)
		end
		for id in rates.core do
			if not rates.made[id] then
				table.insert(ids, id)
			end
		end
		table.sort(ids, function(a: string, b: string): boolean
			return Items.byId[a].order > Items.byId[b].order
		end)
		empty.Visible = #ids == 0
		Kit.keyed(list, itemRows, ids, function(id: string): Kit.Row
			local row = Kit.card({ Name = id, Size = UDim2.new(1, 0, 0, 40), _corner = 10 })
			Kit.item(id, { Size = UDim2.fromOffset(36, 36), Position = UDim2.fromOffset(4, 2), Parent = row })
			Kit.title(Items.name(id), 15, { Size = UDim2.new(1, -220, 1, 0), Position = UDim2.fromOffset(46, 0), TextXAlignment = LEFT, TextTruncate = Enum.TextTruncate.AtEnd, Parent = row })
			local made = Kit.title("", 15, { Size = UDim2.fromOffset(80, 40), AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -96, 0, 0), TextXAlignment = RIGHT, Parent = row })
			local core = Kit.title("", 15, { Size = UDim2.fromOffset(80, 40), AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -10, 0, 0), TextXAlignment = RIGHT, TextColor3 = 0x8CFFB8, Parent = row })
			return { root = row, update = function(data: any)
				made.Text = if data[1] > 0 then Format.short(data[1] * 60) else "-"
				core.Text = if data[2] > 0 then Format.short(data[2] * 60) else "-"
			end }
		end, function(id: string): any
			return { rates.made[id] or 0, rates.core[id] or 0 }
		end)

		local supply, demand, stored, capacity, low = 0, 0, 0, 0, 0
		for _, net in rates.nets do
			supply += net.supply
			demand += net.demand
			stored += net.stored
			capacity += net.capacity
			if net.ratio and net.ratio < 0.99 or net.supply < net.demand and net.stored <= 0 then
				low += 1
			end
		end
		powerBar:set(if supply > 0 then demand / supply else 0, `{Format.short(demand)} of {Format.short(supply)} kW used`)
		powerText.Text = if #rates.nets == 0
			then "No power yet. Research Electricity, then build a generator and a Pylon."
			else `{#rates.nets} network{if #rates.nets > 1 then "s" else ""}` .. (if capacity > 0 then `, {Format.short(stored)} of {Format.short(capacity)} kJ stored` else "") .. (if low > 0 then `. {low} without enough power!` else ". Everything has enough power.")
	end
end

function StatsPanel.start()
	Windows.register({
		name = "stats", title = "Production", icon = "📈", color = C.green, width = 880, height = 560,
		keys = { "mults" }, build = build,
	})
end

return StatsPanel
