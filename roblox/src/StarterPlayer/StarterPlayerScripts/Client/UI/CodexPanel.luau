--!strict
-- The codex: every item you have found, how to make it and what it is good for.

local Buildings = require("@game/ReplicatedStorage/Shared/Buildings")
local Format = require("@game/ReplicatedStorage/Shared/Format")
local Items = require("@game/ReplicatedStorage/Shared/Items")
local Planets = require("@game/ReplicatedStorage/Shared/Planets")
local Recipes = require("@game/ReplicatedStorage/Shared/Recipes")
local Research = require("@game/ReplicatedStorage/Shared/Research")
local Rules = require("@game/ReplicatedStorage/Shared/Rules")
local Build = require("../Build")
local State = require("../State")
local Inspect = require("./Inspect")
local Kit = require("./Kit")
local Windows = require("./Windows")

local C = Kit.colors
local new = Kit.new

local CodexPanel = {}

local LEFT = Enum.TextXAlignment.Left

-- items of planets you have not been to stay a surprise
local function known(item: Items.Item): boolean
	local me = State.me
	return me.seen[item.id] == true or item.tier <= math.max(me.best, me.planet) or me.galaxy > 0
end

-- planets where an ore can be dug up
local function found(id: string): string
	local names = {}
	for i, planet in Planets.list do
		if i <= math.max(State.me.best, State.me.planet) or State.me.galaxy > 0 then
			for _, patch in planet.patches do
				if patch.ore == id then
					table.insert(names, planet.name)
					break
				end
			end
		end
	end
	return table.concat(names, ", ")
end

local function build(body: any): (any?) -> ()
	local list = Kit.scroll({ Name = "Items", Size = UDim2.new(0, 400, 1, 0), _grid = { 72, 72, 7 }, _pad = { 3, 3, 8, 6 }, Parent = body })
	local detail = Kit.scroll({ Name = "Detail", Position = UDim2.fromOffset(414, 0), Size = UDim2.new(1, -414, 1, 0), Parent = body })
	local buttons: { [string]: any } = {}
	local chosen = "iron_ore"

	local function show(id: string)
		chosen = id
		for name, button in buttons do
			button:set(nil, if name == id then C.blue else C.card)
		end
		detail:ClearAllChildren()
		detail.CanvasPosition = Vector2.zero
		new("UIListLayout", { Padding = UDim.new(0, 8), SortOrder = Enum.SortOrder.LayoutOrder, Parent = detail })
		new("UIPadding", { PaddingLeft = UDim.new(0, 3), PaddingTop = UDim.new(0, 3), PaddingRight = UDim.new(0, 10), Parent = detail })
		local item = Items.byId[id]
		local head = Kit.card({ Name = "Head", Size = UDim2.new(1, 0, 0, 108), LayoutOrder = 1, Parent = detail })
		Kit.item(id, { Size = UDim2.fromOffset(96, 96), Position = UDim2.fromOffset(6, 6), Parent = head })
		Kit.title(item.name, 25, { Size = UDim2.new(1, -120, 0, 32), Position = UDim2.fromOffset(110, 14), TextXAlignment = LEFT, Parent = head })
		Kit.title(`{Format.credits(State.price(id) * State.mult())} each{if State.isGood(id) then "   📈 +50% today" else ""}`, 17, { Size = UDim2.new(1, -120, 0, 22), Position = UDim2.fromOffset(110, 46), TextXAlignment = LEFT, TextColor3 = 0x8CFFB8, Parent = head })
		Kit.text(if item.fluid then "A fluid: it needs Pipes." elseif item.raw then "Dig it up with Drills." else "Made in machines.", 14, { Size = UDim2.new(1, -120, 0, 20), Position = UDim2.fromOffset(110, 70), TextXAlignment = LEFT, Parent = head })
		local order = 1
		local function heading(text: string)
			order += 1
			Kit.title(text, 18, { Size = UDim2.new(1, 0, 0, 24), LayoutOrder = order, TextXAlignment = LEFT, Parent = detail })
		end
		if item.raw then
			local where = found(id)
			if where ~= "" then
				heading("Found on")
				order += 1
				Kit.text(where, 15, { Size = UDim2.new(1, 0, 0, 20), LayoutOrder = order, TextXAlignment = LEFT, Parent = detail })
			end
		end
		local function row(recipe: Recipes.Recipe)
			order += 1
			local open = Research.recipeOpen(State.me.research, recipe.id) and Rules.unlocked(State.me, recipe.machine)
			local card = Kit.card({ Name = recipe.id, Size = UDim2.new(1, 0, 0, 92), LayoutOrder = order, Parent = detail })
			local icons = Inspect.recipeRow(card, recipe, 48)
			icons.Position = UDim2.fromOffset(10, 8)
			new("TextLabel", {
				Font = Kit.BOLD, TextSize = 13, TextColor3 = C.sub, Size = UDim2.new(1, -120, 0, 20), Position = UDim2.fromOffset(12, 64), TextXAlignment = LEFT,
				Text = `{Buildings.byId[recipe.machine].name}, {recipe.time} s`, Parent = card,
			})
			Kit.button({ text = if open then "Build" else "🔒", size = 15, color = if open then C.green else C.grey, AnchorPoint = Vector2.new(1, 1), Position = UDim2.new(1, -8, 1, -8), Size = UDim2.fromOffset(92, 38), Parent = card, on = function()
				if open then
					Windows.close()
					Build.start()
					Build.choose(recipe.machine, nil, recipe.id)
				else
					Windows.open("research", Research.forRecipe[recipe.id] or Buildings.byId[recipe.machine].unlock)
				end
			end })
		end
		local made, used = {}, {}
		for _, recipe in Recipes.list do
			if recipe.output[id] then
				table.insert(made, recipe)
			end
			if recipe.input[id] then
				table.insert(used, recipe)
			end
		end
		if #made > 0 then
			heading("Made from")
			for _, recipe in made do
				row(recipe)
			end
		end
		local any = false
		for _, recipe in used do
			if known(Items.byId[recipe.main]) then
				if not any then
					any = true
					heading("Used for")
				end
				row(recipe)
			end
		end
	end

	local rows: { [any]: Kit.Row } = {}
	return function(argument: any?)
		local ids = {}
		for _, item in Items.list do
			if known(item) then
				table.insert(ids, item.id)
			end
		end
		local before = next(buttons)
		Kit.keyed(list, rows, ids, function(id: string): Kit.Row
			local button = Kit.button({ Name = id, color = C.card, corner = 12, on = function()
				show(id)
			end })
			Kit.item(id, { Size = UDim2.new(1, -10, 1, -10), Position = UDim2.fromOffset(5, 5), Parent = button.face, ZIndex = 3 })
			buttons[id] = button
			return { root = button.root, update = function() end }
		end, function(): any
			return nil
		end)
		if argument and argument ~= chosen and Items.byId[argument] then
			show(argument)
		elseif not before then
			show(chosen)
		end
	end
end

function CodexPanel.start()
	Windows.register({
		name = "codex", title = "Codex", icon = "📖", color = C.blue, width = 900, height = 560,
		keys = { "seen", "best" }, build = build,
	})
end

return CodexPanel
