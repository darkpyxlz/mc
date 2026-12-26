--!strict
-- Contracts: deliver a number of items for much more than they usually sell for.

local Format = require("@game/ReplicatedStorage/Shared/Format")
local Items = require("@game/ReplicatedStorage/Shared/Items")
local Rules = require("@game/ReplicatedStorage/Shared/Rules")
local Net = require("../Net")
local State = require("../State")
local Kit = require("./Kit")
local Toasts = require("./Toasts")
local Windows = require("./Windows")

local C = Kit.colors
local new = Kit.new

local ContractsPanel = {}

local SIZES: { { any } } = { { "SMALL", C.cyan }, { "MEDIUM", C.violet }, { "BIG", C.pink } }

local function makeCard(row: any, active: boolean): Kit.Row
	local size = SIZES[row.size]
	local card = Kit.card({ Name = tostring(row.id), Size = UDim2.fromOffset(212, 218), _stroke = { size[2], 2, 0.2 } })
	Kit.title(size[1], 12, { Size = UDim2.fromOffset(66, 18), Position = UDim2.fromOffset(8, 8), BackgroundTransparency = 0.2, BackgroundColor3 = size[2], _corner = 9, Parent = card })
	Kit.item(row.item, { Size = UDim2.fromOffset(84, 84), AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 10), Parent = card })
	Kit.title(`{Format.short(row.n)} {Items.name(row.item)}`, 16, { Size = UDim2.new(1, -8, 0, 20), Position = UDim2.fromOffset(4, 94), TextTruncate = Enum.TextTruncate.AtEnd, Parent = card })
	Toasts.chips(card, { credits = row.credits, flux = row.flux }, 14).Position = UDim2.fromOffset(0, 118)
	local bar: Kit.Bar? = nil
	local button: Kit.Button
	if active then
		bar = Kit.bar({ Size = UDim2.new(1, -20, 0, 18), Position = UDim2.fromOffset(10, 150), color = C.green, size = 12, Parent = card })
		local sure = 0
		button = Kit.button({ text = "Give up", size = 14, color = C.grey, AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -8), Size = UDim2.fromOffset(110, 34), Parent = card, on = function(self)
			-- asks once more before throwing progress away
			if os.clock() - sure < 3 then
				Net.send("drop", { row.id })
			else
				sure = os.clock()
				self:set("Sure?", C.red)
				task.delay(3, function()
					self:set("Give up", C.grey)
				end)
			end
		end })
	else
		button = Kit.button({ text = "Accept", size = 18, color = C.green, AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -10), Size = UDim2.new(1, -24, 0, 44), Parent = card, on = function(self)
			if self.enabled then
				Net.send("accept", { row.id })
			else
				Net.refused("Finish a contract first")
			end
		end })
	end
	return {
		root = card,
		update = function(data: any)
			if bar then
				bar:set(data.row.got / data.row.n, `{Format.short(data.row.got)} / {Format.short(data.row.n)}`)
			else
				button:set(nil, nil, data.free)
			end
		end,
	}
end

local function build(body: any): (any?) -> ()
	local locked = Kit.title("", 24, { Size = UDim2.fromScale(1, 0.8), TextWrapped = true, Parent = body })
	local all = new("Frame", { Name = "All", BackgroundTransparency = 1, Size = UDim2.fromScale(1, 1), Parent = body })
	local activeTitle = Kit.title("", 19, { Size = UDim2.new(1, 0, 0, 24), TextXAlignment = Enum.TextXAlignment.Left, Parent = all })
	local active = Kit.scroll({ Name = "Active", Position = UDim2.fromOffset(0, 28), Size = UDim2.new(1, 0, 0, 230), ScrollingDirection = Enum.ScrollingDirection.X, AutomaticCanvasSize = Enum.AutomaticSize.X, _list = { "x", 10, "left", "top" }, _pad = 3, Parent = all })
	local none = Kit.text("No contracts running. Accept one below: they pay up to twice the normal price, plus Flux.", 16, { Size = UDim2.new(1, 0, 0, 120), Position = UDim2.fromOffset(0, 60), Parent = all })
	local offersTitle = Kit.title("", 19, { Size = UDim2.new(1, -200, 0, 24), Position = UDim2.fromOffset(0, 268), TextXAlignment = Enum.TextXAlignment.Left, Parent = all })
	Kit.button({ icon = "💎", text = "10  New offers", size = 15, color = C.cyan, AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, 0, 0, 260), Size = UDim2.fromOffset(180, 38), Parent = all, on = function()
		Net.send("reroll")
	end })
	local offers = Kit.scroll({ Name = "Offers", Position = UDim2.fromOffset(0, 302), Size = UDim2.new(1, 0, 1, -302), ScrollingDirection = Enum.ScrollingDirection.X, AutomaticCanvasSize = Enum.AutomaticSize.X, _list = { "x", 10, "left", "top" }, _pad = 3, Parent = all })
	local activeRows: { [any]: Kit.Row } = {}
	local offerRows: { [any]: Kit.Row } = {}

	local function fill(parent: any, cache: any, rows: { any }, isActive: boolean)
		local ids, byId = {}, {}
		for _, row in rows do
			table.insert(ids, row.id)
			byId[row.id] = row
		end
		local free = #State.me.contracts < State.me.contractSlots
		Kit.keyed(parent, cache, ids, function(id: any): Kit.Row
			return makeCard(byId[id], isActive)
		end, function(id: any): any
			return { row = byId[id], free = free }
		end)
	end

	return function()
		local me = State.me
		locked.Visible = not me.contractsOpen
		all.Visible = me.contractsOpen
		if not me.contractsOpen then
			locked.Text = if me.level < Rules.CONTRACT_LEVEL
				then `The contract board opens at level {Rules.CONTRACT_LEVEL}.\nMine and sell to level up!`
				else "Sell something first.\nThen the traders know what you can make."
			return
		end
		activeTitle.Text = `Your contracts  {#me.contracts} / {me.contractSlots}`
		offersTitle.Text = `Offers   ⏱️ new ones in {Format.time(State.left("offerTimer"))}`
		none.Visible = #me.contracts == 0
		fill(active, activeRows, me.contracts, true)
		fill(offers, offerRows, me.offers, false)
	end
end

function ContractsPanel.start()
	Windows.register({
		name = "contracts", title = "Contracts", icon = "📜", color = C.orange, width = 940, height = 596,
		keys = { "contracts", "offers", "contractsOpen", "contractSlots", "level" }, build = build,
	})
end

return ContractsPanel
