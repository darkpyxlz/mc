--!strict
-- The research tree: one tab per planet, a card with the details of the chosen project.

local Buildings = require("@game/ReplicatedStorage/Shared/Buildings")
local Economy = require("@game/ReplicatedStorage/Shared/Economy")
local Format = require("@game/ReplicatedStorage/Shared/Format")
local Planets = require("@game/ReplicatedStorage/Shared/Planets")
local Recipes = require("@game/ReplicatedStorage/Shared/Recipes")
local Research = require("@game/ReplicatedStorage/Shared/Research")
local Rules = require("@game/ReplicatedStorage/Shared/Rules")
local Net = require("../Net")
local State = require("../State")
local Kit = require("./Kit")
local Windows = require("./Windows")

local C = Kit.colors
local new = Kit.new

local ResearchPanel = {}

local ICONS = { "🌿", "🔥", "❄️", "🏜️", "🌌" }
local COL, ROW = 142, 126 -- distance between nodes
local W, H = 120, 92

local LOOK: { [string]: { number } } = {
	done = { 0x1F7A4C, C.green }, active = { 0x1B5E8C, C.cyan }, ready = { C.card2, C.yellow },
	locked = { 0x171F45, 0x3A4678 }, planet = { 0x12183A, 0x2C3566 },
}

-- what a project opens up: buildings and recipes
local function unlocks(node: Research.Node): ({ string }, { string })
	local buildings = {}
	for _, def in Buildings.list do
		if def.unlock == node.id then
			table.insert(buildings, def.id)
		end
	end
	return buildings, node.recipes
end

-- how far the running project is, 0 to 1
function ResearchPanel.progress(): number
	local project = State.me.project
	if not project then
		return 0
	end
	local got, need = 0, 0
	for item, n in Economy.researchItems(Research.byId[project.id], State.me.perks) do
		need += n
		got += math.min(n, project.got[item] or 0)
	end
	return if need > 0 then got / need else 1
end

local function build(body: any): (any?) -> ()
	local tree: any = nil
	local tier = State.me.planet
	local chosen: string? = nil
	local nodes: { [string]: any } = {}
	local lines: { { any } } = {}
	local refresh: () -> ()

	local rows = {}
	for i, planet in Planets.list do
		table.insert(rows, { tostring(i), ICONS[i], planet.name })
	end
	local show: (number) -> ()
	local _, selectTab = Kit.tabs(body, rows, 126, function(id: string)
		show(tonumber(id) :: number)
	end)

	tree = Kit.scroll({
		Name = "Tree", Position = UDim2.fromOffset(0, 50), Size = UDim2.new(1, -302, 1, -50), ScrollingDirection = Enum.ScrollingDirection.X,
		AutomaticCanvasSize = Enum.AutomaticSize.None, BackgroundTransparency = 0.4, BackgroundColor3 = C.dark, _corner = 14, Parent = body,
	})

	-- details on the right
	local side = Kit.card({ Name = "Side", AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, 0, 0, 50), Size = UDim2.new(0, 290, 1, -50), Parent = body })
	local icon = new("TextLabel", { TextSize = 44, Size = UDim2.new(1, 0, 0, 50), Position = UDim2.fromOffset(0, 5), Parent = side })
	local name = Kit.title("", 24, { Size = UDim2.new(1, -16, 0, 28), Position = UDim2.fromOffset(8, 54), Parent = side })
	local desc = Kit.text("", 15, { Size = UDim2.new(1, -28, 0, 56), Position = UDim2.fromOffset(14, 83), TextYAlignment = Enum.TextYAlignment.Top, Parent = side })
	local opensLabel = Kit.title("UNLOCKS", 13, { Size = UDim2.new(1, 0, 0, 16), Position = UDim2.fromOffset(0, 141), TextColor3 = C.cyan, Parent = side })
	local opens = new("Frame", { Name = "Opens", BackgroundTransparency = 1, Size = UDim2.new(1, -16, 0, 60), Position = UDim2.fromOffset(8, 158), _list = { "x", 6, "center", "center" }, Parent = side })
	Kit.title("DELIVER TO THE CORE", 13, { Size = UDim2.new(1, 0, 0, 16), Position = UDim2.fromOffset(0, 221), TextColor3 = C.orange, Parent = side })
	local costs = new("Frame", { Name = "Costs", BackgroundTransparency = 1, Size = UDim2.new(1, -16, 0, 72), Position = UDim2.fromOffset(8, 240), _list = { "x", 8, "center", "center" }, Parent = side })
	local note = Kit.text("", 13, { Size = UDim2.new(1, -20, 0, 34), AnchorPoint = Vector2.new(0, 1), Position = UDim2.new(0, 10, 1, -66), Parent = side })
	local go = Kit.button({ AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -12), Size = UDim2.new(1, -28, 0, 52), size = 21, color = C.green, Parent = side, on = function(self)
		local me = State.me
		if not chosen then
			return
		end
		local state = Rules.researchState(me, chosen)
		if state == "ready" and self.enabled then
			Net.send("research", { chosen })
		elseif state == "active" then
			Net.send("cancelResearch")
		elseif state == "planet" then
			Windows.open("galaxy", "planets")
		end
	end })
	local costLabels: { [string]: any } = {}

	local function choose(id: string)
		if id ~= chosen then
			chosen = id
			local node = Research.byId[id]
			icon.Text, name.Text, desc.Text = node.icon, node.name, node.desc
			opens:ClearAllChildren()
			costs:ClearAllChildren()
			costLabels = {}
			new("UIListLayout", { FillDirection = Enum.FillDirection.Horizontal, SortOrder = Enum.SortOrder.LayoutOrder, Padding = UDim.new(0, 6), HorizontalAlignment = Enum.HorizontalAlignment.Center, Parent = opens })
			new("UIListLayout", { FillDirection = Enum.FillDirection.Horizontal, SortOrder = Enum.SortOrder.LayoutOrder, Padding = UDim.new(0, 8), HorizontalAlignment = Enum.HorizontalAlignment.Center, Parent = costs })
			local buildings, recipes = unlocks(node)
			local boxes = 0
			for _, t in buildings do
				boxes += 1
				new("Frame", { Size = UDim2.fromOffset(56, 56), BackgroundColor3 = 0xFFFFFF, _gradient = Kit.SLOT, _corner = 10, _stroke = { C.cyan, 1.5, 0.3 }, Parent = opens }, {
					Kit.building(t, 1, { Size = UDim2.new(1, -4, 1, -4), Position = UDim2.fromOffset(2, 2) }),
				})
			end
			for _, recipe in recipes do
				boxes += 1
				local main = Recipes.byId[recipe].main
				new("Frame", { Size = UDim2.fromOffset(56, 56), BackgroundColor3 = 0xFFFFFF, _gradient = Kit.SLOT, _corner = 10, _stroke = { C.green, 1.5, 0.3 }, Parent = opens }, {
					Kit.item(main, { Size = UDim2.new(1, -4, 1, -4), Position = UDim2.fromOffset(2, 2) }),
				})
			end
			opensLabel.Visible = boxes > 0
			for item in node.items do
				local box, label = Kit.amount(item, "", 70)
				box.Parent = costs
				costLabels[item] = label
			end
		end
	end

	show = function(which: number)
		tier = which
		selectTab(tostring(which))
		tree:ClearAllChildren()
		Kit.new("UICorner", { CornerRadius = UDim.new(0, 14), Parent = tree })
		nodes, lines = {}, {}
		local cols = 0
		local first: string? = nil
		for _, node in Research.list do
			if node.tier == which then
				cols = math.max(cols, node.col)
				local x, y = 14 + (node.col - 1) * COL, 14 + (node.row - 1) * ROW
				for _, need in node.needs do
					local from = Research.byId[need]
					if from.tier == which then
						-- an elbow: out of the right side, up or down, into the left side
						local x0, y0 = 14 + (from.col - 1) * COL + W, 14 + (from.row - 1) * ROW + H / 2
						local x1, y1 = x, y + H / 2
						local middle = x1 - 11
						local group = {}
						local function bar(ax: number, ay: number, w: number, h: number)
							table.insert(group, new("Frame", { Name = "Line", Position = UDim2.fromOffset(ax, ay), Size = UDim2.fromOffset(w, h), BackgroundColor3 = C.line, Parent = tree }))
						end
						bar(x0, y0 - 2, middle - x0 + 2, 4)
						if y0 ~= y1 then
							bar(middle - 2, math.min(y0, y1), 4, math.abs(y1 - y0))
						end
						bar(middle - 2, y1 - 2, x1 - middle + 2, 4)
						table.insert(lines, { need, group })
					end
				end
				local button = Kit.button({ Name = node.id, Position = UDim2.fromOffset(x, y), Size = UDim2.fromOffset(W, H), corner = 14, color = C.card2, Parent = tree, on = function()
					choose(node.id)
					refresh()
				end })
				button.root.ZIndex = 2
				new("TextLabel", { Text = node.icon, TextSize = 32, Size = UDim2.new(1, 0, 0, 44), Position = UDim2.fromOffset(0, 4), Parent = button.face, ZIndex = 3 })
				Kit.title(node.name, 13, { Size = UDim2.new(1, -8, 0, 32), Position = UDim2.fromOffset(4, 48), TextWrapped = true, Parent = button.face, ZIndex = 3 })
				local mark = Kit.title("", 18, { Size = UDim2.fromOffset(24, 24), Position = UDim2.new(1, -26, 0, 2), Parent = button.face, ZIndex = 4 })
				local stroke = new("UIStroke", { Thickness = 2.5, ApplyStrokeMode = Enum.ApplyStrokeMode.Border, Parent = button.face })
				nodes[node.id] = { button = button, mark = mark, stroke = stroke }
				if not first or (Rules.researchState(State.me, first) == "done" and not State.me.research[node.id]) then
					first = node.id
				end
			end
		end
		tree.CanvasSize = UDim2.fromOffset(14 + cols * COL, 0)
		tree.CanvasPosition = Vector2.zero
		if State.me.project and Research.byId[State.me.project.id].tier == which then
			first = State.me.project.id
		end
		if first then
			choose(first)
			tree.CanvasPosition = Vector2.new(math.max(0, (Research.byId[first].col - 3) * COL), 0)
		end
		refresh()
	end

	refresh = function()
		local me = State.me
		for id, node in nodes do
			local state = Rules.researchState(me, id)
			local look = LOOK[state]
			node.button:set(nil, look[1])
			node.stroke.Color = Kit.color(if id == chosen then 0xFFFFFF else look[2])
			node.stroke.Thickness = if id == chosen then 4 else 2.5
			node.mark.Text = if state == "done" then "✔" elseif state == "active" then "⏳" elseif state == "ready" then "" else "🔒"
		end
		for _, line in lines do
			for _, bar in line[2] do
				bar.BackgroundColor3 = Kit.color(if me.research[line[1]] then C.green else C.line)
			end
		end
		if not chosen then
			return
		end
		local node = Research.byId[chosen]
		local state = Rules.researchState(me, chosen)
		local cost = Economy.researchCost(node, me.galaxy, me.perks)
		for item, n in Economy.researchItems(node, me.perks) do
			local got = if state == "done" then n elseif state == "active" then (me.project.got[item] or 0) else 0
			local label = costLabels[item]
			if label then
				label.Text = if state == "ready" or state == "locked" or state == "planet" then Format.short(n) else `{Format.short(got)}/{Format.short(n)}`
				label.TextColor3 = Kit.color(if got >= n then 0x8CFFB8 else 0xFFFFFF)
			end
		end
		if state == "done" then
			go:set("Finished", C.green, false)
			note.Text = "Research is kept forever, even after a launch."
		elseif state == "active" then
			go:set("Cancel project", C.red, true)
			note.Text = "Belts to the Core deliver these first. Everything else is still sold."
		elseif state == "ready" then
			local busy = me.project ~= false
			go:set(`Start   {Format.credits(cost)}`, if cost <= me.credits then C.green else C.grey, not busy and cost <= me.credits)
			note.Text = if busy then `Finish {Research.byId[me.project.id].name} first.` else "Pay to start, then deliver the items to the Core."
		elseif state == "planet" then
			go:set(`Fly to {Planets.list[node.tier].name}`, C.violet, true)
			note.Text = "This research belongs to another planet."
		else
			go:set(Format.credits(cost), C.grey, false)
			local needs = {}
			for _, need in node.needs do
				if not me.research[need] then
					table.insert(needs, Research.byId[need].name)
				end
			end
			note.Text = `Needs {table.concat(needs, " and ")}`
		end
	end

	show(tier)
	local lastArgument: any = nil
	return function(argument: any?)
		if argument and argument ~= lastArgument and Research.byId[argument] then
			lastArgument = argument
			if Research.byId[argument].tier ~= tier then
				show(Research.byId[argument].tier)
			end
			choose(argument)
			tree.CanvasPosition = Vector2.new(math.max(0, (Research.byId[argument].col - 3) * COL), 0)
		elseif not argument then
			lastArgument = nil
		end
		refresh()
	end
end

function ResearchPanel.start()
	Windows.register({
		name = "research", title = "Research", icon = "🔬", color = C.cyan, width = 1020, height = 560,
		keys = { "research", "project", "credits", "planet", "perks" }, build = build,
	})
end

return ResearchPanel
