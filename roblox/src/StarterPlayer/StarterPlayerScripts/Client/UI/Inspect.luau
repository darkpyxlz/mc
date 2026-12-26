--!strict
-- The window of a single building: what it makes, how it is doing, and buttons to change it.

local Buildings = require("@game/ReplicatedStorage/Shared/Buildings")
local Economy = require("@game/ReplicatedStorage/Shared/Economy")
local Factory = require("@game/ReplicatedStorage/Shared/Factory")
local Format = require("@game/ReplicatedStorage/Shared/Format")
local Items = require("@game/ReplicatedStorage/Shared/Items")
local Recipes = require("@game/ReplicatedStorage/Shared/Recipes")
local Research = require("@game/ReplicatedStorage/Shared/Research")
local Rules = require("@game/ReplicatedStorage/Shared/Rules")
local Build = require("../Build")
local Net = require("../Net")
local State = require("../State")
local FactoryView = require("../World/FactoryView")
local Kit = require("./Kit")
local Windows = require("./Windows")

local C = Kit.colors
local new = Kit.new

local Inspect = {}

local STATES: { [number]: { any } } = {
	[Factory.WAITING] = { "Waiting for items", C.yellow },
	[Factory.WORKING] = { "Working", C.green },
	[Factory.FULL] = { "Full: nothing takes its items", C.cyan },
	[Factory.NO_POWER] = { "No power! Put a Pylon close by", C.red },
	[Factory.NO_RECIPE] = { "Choose what to make", C.pink },
	[Factory.NO_FUEL] = { "Out of fuel", C.red },
	[Factory.LOW_POWER] = { "Slow: not enough power", C.orange },
}

local function recipeText(recipe: Recipes.Recipe, speed: number): string
	return `{Format.short(60 / recipe.time * speed * recipe.output[recipe.main])}/min`
end

-- inputs -> outputs as a row of icons
local function recipeRow(parent: any, recipe: Recipes.Recipe, width: number): any
	local row = new("Frame", {
		Name = "Recipe", BackgroundTransparency = 1, AutomaticSize = Enum.AutomaticSize.X, Size = UDim2.fromOffset(0, width), _list = { "x", 5, "left", "center" }, Parent = parent,
	})
	local order = 0
	local function icons(list: { [string]: number })
		local ids = {}
		for id in list do
			table.insert(ids, id)
		end
		table.sort(ids, function(a: string, b: string): boolean
			return Items.byId[a].order < Items.byId[b].order
		end)
		for _, id in ids do
			order += 1
			local box = Kit.amount(id, tostring(list[id]), width)
			box.LayoutOrder = order
			box.Parent = row
		end
	end
	icons(recipe.input)
	order += 1
	Kit.title(">", 26, { Size = UDim2.fromOffset(26, width), LayoutOrder = order, TextColor3 = C.green, Parent = row })
	icons(recipe.output)
	return row
end
Inspect.recipeRow = recipeRow

local function build(body: any, window: any): (any?) -> ()
	local left = Kit.card({ Name = "Left", Size = UDim2.new(0, 236, 1, 0), Parent = body })
	local picture = new("Frame", { Name = "Picture", BackgroundTransparency = 1, Size = UDim2.new(1, -20, 0, 142), Position = UDim2.fromOffset(10, 6), Parent = left })
	local status = Kit.title("", 16, { Size = UDim2.new(1, -16, 0, 40), Position = UDim2.fromOffset(8, 150), TextWrapped = true, Parent = left })
	local progress = Kit.bar({ Size = UDim2.new(1, -24, 0, 18), Position = UDim2.fromOffset(12, 194), color = C.green, size = 12, Parent = left })
	local facts = Kit.text("", 14, {
		Size = UDim2.new(1, -24, 0, 92), Position = UDim2.fromOffset(12, 218), TextXAlignment = Enum.TextXAlignment.Left, TextYAlignment = Enum.TextYAlignment.Top, RichText = true, Parent = left,
	})
	local actions = new("Frame", {
		Name = "Actions", BackgroundTransparency = 1, AnchorPoint = Vector2.new(0, 1), Position = UDim2.new(0, 10, 1, -8), Size = UDim2.new(1, -20, 0, 142), _grid = { 104, 42, 6 }, Parent = left,
	})
	local id = 0
	local entity: Factory.Entity? = nil
	local upgrade = Kit.button({ icon = "🔼", text = "Upgrade", size = 14, color = C.yellow, LayoutOrder = 1, Parent = actions, sound = "upgrade", on = function()
		Net.send("upgrade", { { id } })
	end })
	Kit.button({ icon = "🔄", text = "Turn", size = 15, color = C.blue, LayoutOrder = 2, Parent = actions, on = function()
		Net.send("rotate", { id })
	end })
	Kit.button({ icon = "✋", text = "Move", size = 15, color = C.cyan, LayoutOrder = 3, Parent = actions, on = function()
		Windows.close()
		Build.start()
		Build.move({ [id] = true })
	end })
	Kit.button({ icon = "📋", text = "Copy", size = 15, color = C.violet, LayoutOrder = 4, Parent = actions, on = function()
		local e = entity
		Windows.close()
		Build.start()
		if e then
			Build.pipette(e)
		end
	end })
	Kit.button({ icon = "🗑️", text = "Remove", size = 15, color = C.red, LayoutOrder = 5, Parent = actions, on = function()
		Windows.close()
		Build.delete({ id })
	end })

	local right = Kit.scroll({ Name = "Right", Position = UDim2.fromOffset(248, 0), Size = UDim2.new(1, -248, 1, 0), _list = { "y", 8, "left", "top" }, _pad = { 2, 2, 8, 2 }, Parent = body })
	local shown = ""
	local marks: { [string]: any } = {}

	-- the right side depends on what kind of building it is
	local function fill(e: Factory.Entity)
		right:ClearAllChildren()
		marks = {}
		new("UIListLayout", { Padding = UDim.new(0, 8), SortOrder = Enum.SortOrder.LayoutOrder, Parent = right })
		new("UIPadding", { PaddingLeft = UDim.new(0, 2), PaddingTop = UDim.new(0, 2), PaddingRight = UDim.new(0, 8), Parent = right })
		local kind = e.def.kind
		local order = 0
		local function heading(text: string)
			order += 1
			Kit.title(text, 19, { Size = UDim2.new(1, 0, 0, 24), TextXAlignment = Enum.TextXAlignment.Left, LayoutOrder = order, Parent = right })
		end
		local function option(key: string, on: () -> (), height: number): any
			order += 1
			local button = Kit.button({ Name = key, color = C.card, Size = UDim2.new(1, -4, 0, height), LayoutOrder = order, corner = 12, Parent = right, on = on })
			marks[key] = button
			return button.face
		end
		if kind == "machine" then
			heading("Choose what to make")
			if e.t == "smelter" then
				local face = option("auto", function()
					Net.send("set", { id, {} })
				end, 50)
				Kit.title("✨ Automatic: melts whatever comes in", 16, { Size = UDim2.new(1, -20, 1, 0), Position = UDim2.fromOffset(12, 0), TextXAlignment = Enum.TextXAlignment.Left, Parent = face, ZIndex = 3 })
			end
			for _, recipe in Recipes.byMachine[e.t] or {} do
				local open = Research.recipeOpen(State.me.research, recipe.id)
				local tier = recipe.tier <= State.me.planet or State.me.galaxy > 0
				if open or tier then
					local face = option(recipe.id, function()
						if open then
							Net.send("set", { id, { recipe = recipe.id } })
						else
							Windows.open("research", Research.forRecipe[recipe.id])
						end
					end, 74)
					local name = Items.name(recipe.main)
					Kit.title(if open then name else `🔒 {name}`, 16, {
						Size = UDim2.fromOffset(150, 22), Position = UDim2.fromOffset(12, 10), TextXAlignment = Enum.TextXAlignment.Left, Parent = face, ZIndex = 3,
					})
					Kit.text(recipeText(recipe, Buildings.mk[e.mk].speed) .. (if State.isGood(recipe.main) then "  📈 +50%" else ""), 13, {
						Name = "Rate", Size = UDim2.fromOffset(150, 18), Position = UDim2.fromOffset(12, 36), TextXAlignment = Enum.TextXAlignment.Left, Parent = face, ZIndex = 3,
					})
					local row = recipeRow(face, recipe, 52)
					row.AnchorPoint = Vector2.new(1, 0.5)
					row.Position = UDim2.new(1, -10, 0.5, 0)
					row.ZIndex = 3
				end
			end
		elseif kind == "sorter" or kind == "unloader" then
			heading(if kind == "sorter" then "This item goes straight on" else "Take this out of the Core")
			order += 1
			local grid = new("Frame", { BackgroundTransparency = 1, AutomaticSize = Enum.AutomaticSize.Y, Size = UDim2.new(1, -4, 0, 0), _grid = { 78, 92, 8 }, LayoutOrder = order, Parent = right })
			for _, item in Items.list do
				local known = State.me.seen[item.id] or (item.tier <= State.me.planet and item.raw)
				if not item.fluid and (known or e.item == item.id) then
					local button = Kit.button({ Name = item.id, color = C.card, corner = 12, LayoutOrder = item.order, Parent = grid, on = function()
						Net.send("set", { id, { item = item.id } })
					end })
					marks[item.id] = button
					Kit.item(item.id, { Size = UDim2.new(1, -8, 0, 56), Position = UDim2.fromOffset(4, 2), Parent = button.face, ZIndex = 3 })
					Kit.title(item.name, 11, { Size = UDim2.new(1, -4, 0, 26), Position = UDim2.new(0, 2, 1, -29), TextWrapped = true, Parent = button.face, ZIndex = 3 })
				end
			end
		elseif kind == "warp_in" or kind == "warp_out" then
			heading("Colour of the link")
			order += 1
			local grid = new("Frame", { BackgroundTransparency = 1, AutomaticSize = Enum.AutomaticSize.Y, Size = UDim2.new(1, -4, 0, 0), _grid = { 70, 60, 10 }, LayoutOrder = order, Parent = right })
			for ch, color in FactoryView.CHANNELS do
				marks[`ch{ch}`] = Kit.button({ text = tostring(ch), size = 24, color = color, LayoutOrder = ch, Parent = grid, on = function()
					Net.send("set", { id, { ch = ch } })
				end })
			end
			order += 1
			Kit.text("Senders and Receivers with the same colour belong together.", 14, { Size = UDim2.new(1, 0, 0, 24), LayoutOrder = order, TextXAlignment = Enum.TextXAlignment.Left, Parent = right })
		else
			heading(e.def.name)
			order += 1
			Kit.text(e.def.desc, 16, { Size = UDim2.new(1, 0, 0, 0), AutomaticSize = Enum.AutomaticSize.Y, LayoutOrder = order, TextXAlignment = Enum.TextXAlignment.Left, Parent = right })
			if e.def.fuel then
				heading("Burns")
				for fuel, seconds in e.def.fuel do
					order += 1
					local row = Kit.card({ Size = UDim2.new(1, -4, 0, 64), LayoutOrder = order, Parent = right }, {
						Kit.item(fuel, { Size = UDim2.fromOffset(58, 58), Position = UDim2.fromOffset(6, 3) }),
						Kit.title(`{Items.name(fuel)}: one lasts {seconds} s at full power`, 15, { Size = UDim2.new(1, -80, 1, 0), Position = UDim2.fromOffset(72, 0), TextXAlignment = Enum.TextXAlignment.Left, TextWrapped = true }),
					})
					row.Name = fuel
				end
			end
		end
	end

	local live: any = nil -- numbers from the server
	local asked = 0

	return function(argument: any?)
		if argument and argument ~= id then
			id = argument
			live = nil
			asked = 0
		end
		local plot = State.mine()
		local e = if plot then plot.factory.byId[id] else nil
		entity = e
		if not e then
			Windows.close()
			return
		end
		window.titleLabel.Text = e.def.name
		local key = `{e.id}/{e.mk}/{e.t}`
		if key ~= shown then
			shown = key
			picture:ClearAllChildren()
			Kit.building(e.t, e.mk, { Size = UDim2.fromScale(1, 1), Parent = picture })
			if (e.def.maxMk or 1) > 1 then
				Kit.title(`Mk{e.mk}`, 24, { Size = UDim2.fromOffset(70, 30), TextColor3 = Buildings.mk[e.mk].color, TextXAlignment = Enum.TextXAlignment.Left, Parent = picture, ZIndex = 4 })
			end
			fill(e)
		end
		-- ask for exact numbers now and then
		if os.clock() - asked > 0.9 then
			asked = os.clock()
			local want = id
			Net.send("inspect", { id }, function(result)
				if want == id then
					live = result
				end
			end)
		end

		local kind = e.def.kind
		local state = if live then live.state else e.state
		local shows = kind == "machine" or kind == "drill" or kind == "pump" or kind == "generator" or kind == "unloader" or kind == "beacon"
		local row = STATES[state] or STATES[0]
		status.Text = if shows then row[1] elseif kind == "solar" then "Making free power" else e.def.category
		status.TextColor3 = Kit.color(if shows then row[2] else C.sub)
		progress.root.Visible = kind == "machine" or kind == "battery"
		if kind == "machine" then
			progress:set(if live then live.prog else e.prog)
		elseif kind == "battery" then
			local room = (e.def.storage :: number) * Buildings.mk[e.mk].speed
			local charge = if live then live.charge else e.charge
			progress:set(charge / room, `{Format.short(charge)} / {Format.short(room)} kJ`)
		end

		local lines = {}
		local function fact(name: string, value: string)
			table.insert(lines, `{name}: <font color="#FFFFFF"><b>{value}</b></font>`)
		end
		local speed = if live then live.speed else e.speed
		if kind == "machine" or kind == "drill" or kind == "pump" then
			fact("Speed", `x{Format.short(speed)}`)
		end
		if kind == "drill" or kind == "pump" then
			fact("Digs", if e.ore then `{Items.name(e.ore)} {Format.short(60 * (e.def.rate :: number) * speed * e.cover)}/min` else "nothing")
			fact("Ore covered", Format.percent(e.cover))
		end
		local use = Buildings.powerUse(e.def, e.mk)
		if use > 0 then
			fact("Uses", `{Format.short(use)} kW`)
		end
		if e.def.supply then
			fact("Makes", `{Format.short((e.def.supply :: number) * Buildings.mk[e.mk].speed)} kW`)
		end
		local net = if live then live.net else e.net
		if net and (use > 0 or e.def.supply or kind == "pylon" or kind == "battery") then
			fact("Network", `{Format.short(net.demand)} of {Format.short(net.supply)} kW`)
		end
		if live and live.fluid then
			for fluid, amount in live.fluid.amt do
				if amount >= 0.5 and #lines < 6 then
					fact(Items.name(fluid), `{Format.short(amount)} / {Format.short(live.fluid.cap)}`)
				end
			end
		end
		facts.Text = table.concat(lines, "\n")

		-- upgrade button
		local nextMk = e.mk + 1
		if (e.def.maxMk or 1) < nextMk then
			upgrade.root.Visible = (e.def.maxMk or 1) > 1
			upgrade:set("MAX", C.grey, false)
		elseif not Rules.mkOpen(State.me, nextMk) then
			upgrade.root.Visible = true
			upgrade:set(`🔒 Mk{nextMk}`, C.grey, false)
		else
			local me = State.me
			local cost = Economy.upgradeCost(e.t, nextMk, me.planet, me.galaxy, me.perks)
			upgrade.root.Visible = true
			upgrade:set(Format.credits(cost), if cost <= me.credits then C.yellow else C.grey, cost <= me.credits)
		end

		-- mark what is chosen
		local chosen = if kind == "machine" then (e.recipe or "auto") elseif kind == "sorter" or kind == "unloader" then e.item else `ch{e.ch}`
		for name, button in marks do
			if kind == "warp_in" or kind == "warp_out" then
				button:set(if name == chosen then "✔" else string.sub(name, 3))
			else
				button:set(nil, if name == chosen then C.blue else C.card)
			end
		end
	end
end

function Inspect.start()
	Windows.register({
		name = "inspect", title = "Building", icon = "🔧", color = C.blue, width = 820, height = 540, keys = { "layout", "credits", "research" }, build = build,
	})
	Build.onInspect = function(id: number)
		Windows.open("inspect", id)
	end
end

return Inspect
