--!strict
-- The interface of build mode: tools on the left, buildings at the bottom, level and view
-- on the right, and a line that says what a click will do.

local GuiService = game:GetService("GuiService")
local RunService = game:GetService("RunService")
local Workspace = game:GetService("Workspace")

local Buildings = require("@game/ReplicatedStorage/Shared/Buildings")
local Format = require("@game/ReplicatedStorage/Shared/Format")
local Grid = require("@game/ReplicatedStorage/Shared/Grid")
local Research = require("@game/ReplicatedStorage/Shared/Research")
local Rules = require("@game/ReplicatedStorage/Shared/Rules")
local Build = require("../Build")
local BuildCamera = require("../BuildCamera")
local Net = require("../Net")
local State = require("../State")
local Kit = require("./Kit")
local Windows = require("./Windows")

local C = Kit.colors
local new = Kit.new

local BuildBar = {}

local CATEGORIES = {
	{ "Mining", "⛏️", C.orange },
	{ "Machines", "🏭", C.cyan },
	{ "Belts", "➡️", C.blue },
	{ "Power", "⚡", C.yellow },
	{ "Fluids", "💧", C.violet },
	{ "Boost", "🔆", C.pink },
	{ "Decor", "🌳", C.green },
}

BuildBar.cards = {} :: { [string]: any } -- building id -> card, for the guide
BuildBar.tabs = {} :: { [string]: any }
BuildBar.category = "Mining"
BuildBar.tools = nil :: any -- the column on the left
BuildBar.picked = nil :: any -- what to do with the chosen buildings

local layer: any = nil
local scroller: any = nil
local cards: { [string]: any } = {}

-- the names of what a category holds, in order
local function listOf(category: string): { Buildings.Building }
	local out = {}
	for _, def in Buildings.list do
		if def.category == category then
			table.insert(out, def)
		end
	end
	return out
end

local function makeCard(def: Buildings.Building): any
	local button = Kit.button({ Name = def.id, color = C.card2, Size = UDim2.fromOffset(98, 108), corner = 14, sound = "click", on = function()
		if Rules.unlocked(State.me, def.id) then
			Build.choose(def.id)
		else
			Windows.open("research", def.unlock)
		end
	end })
	button.root.LayoutOrder = def.order
	local icon = Kit.building(def.id, 1, { Size = UDim2.new(1, -10, 0, 58), Position = UDim2.fromOffset(5, 4), Parent = button.face, ZIndex = 3 })
	local name = Kit.title(def.name, 12, { Size = UDim2.new(1, -4, 0, 14), Position = UDim2.fromOffset(2, 62), Parent = button.face, ZIndex = 3, TextScaled = false, TextTruncate = Enum.TextTruncate.AtEnd })
	local price = Kit.title("", 15, { Size = UDim2.new(1, 0, 0, 18), Position = UDim2.fromOffset(0, 78), Parent = button.face, ZIndex = 3 })
	local lock = Kit.title("🔒", 30, { Size = UDim2.new(1, 0, 0, 56), Position = UDim2.fromOffset(0, 6), Parent = button.face, ZIndex = 5, Visible = false })
	local glow = new("UIStroke", { Color = Kit.color(C.yellow), Thickness = 3, Enabled = false, Parent = button.face })
	return { button = button, icon = icon, name = name, price = price, lock = lock, glow = glow, def = def }
end

local function refreshCards()
	local me = State.me
	for id, card in cards do
		local def = card.def
		local open = Rules.unlocked(me, id)
		local what = Build.what
		local chosen = what ~= nil and what.t == id
		local mk = if chosen and what then what.mk else 1
		card.lock.Visible = not open
		card.icon.ImageTransparency = if open then 0 else 0.75
		local cost = if def.flux then def.flux else State.cost(id, mk)
		local enough = if def.flux then me.flux >= def.flux else me.credits >= cost
		card.price.Text = if not open then "Research" elseif def.flux then `💎 {def.flux}` else Format.credits(cost)
		card.price.TextColor3 = Kit.color(if not open then C.dim elseif enough then 0x8CFFB8 else 0xFF8FA5)
		card.button:set(nil, if chosen then C.blue elseif open then C.card2 else 0x20284A)
		card.glow.Enabled = chosen
	end
end

function BuildBar.show(category: string)
	BuildBar.category = category
	for _, card in cards do
		card.button.root:Destroy()
	end
	cards = {}
	BuildBar.cards = {}
	for _, def in listOf(category) do
		local card = makeCard(def)
		card.button.root.Parent = scroller
		cards[def.id] = card
		BuildBar.cards[def.id] = card.button.root
	end
	scroller.CanvasPosition = Vector2.zero
	for name, tab in BuildBar.tabs do
		tab:set(nil, if name == category then tab.tint else C.card2)
	end
	refreshCards()
end

-- jumps to the category of a building
function BuildBar.find(id: string)
	local def = Buildings.byId[id]
	if def and BuildBar.category ~= def.category then
		BuildBar.show(def.category)
	end
end

local function toolButtons()
	local column = new("Frame", {
		Name = "Tools", BackgroundTransparency = 1, Position = UDim2.fromOffset(12, 70), Size = UDim2.fromOffset(134, 300), _grid = { 62, 62, 8 }, Parent = layer,
	})
	BuildBar.tools = column
	local tools: { [string]: any } = {}
	local function tool(id: string, icon: string, text: string, color: number, on: () -> ())
		local button = Kit.button({ Name = id, color = color, corner = 16, on = on, Parent = column })
		new("TextLabel", { Text = icon, TextSize = 26, Size = UDim2.new(1, 0, 0, 34), Position = UDim2.fromOffset(0, 5), Parent = button.face, ZIndex = 3 })
		Kit.title(text, 12, { Size = UDim2.new(1, 0, 0, 14), Position = UDim2.new(0, 0, 1, -18), Parent = button.face, ZIndex = 3 })
		tools[id] = button
	end
	tool("done", "✔️", "Done", C.green, Build.stop)
	tool("undo", "↩️", "Undo", C.grey, Build.undo)
	tool("delete", "🗑️", "Delete", C.card2, function()
		Build.setTool(if Build.tool == "delete" then "pick" else "delete")
	end)
	tool("area", "🔲", "Select", C.card2, function()
		Build.setTool(if Build.tool == "area" then "pick" else "area")
	end)
	tool("prints", "📘", "Prints", C.violet, function()
		Windows.toggle("blueprints")
	end)
	tool("rotate", "🔄", "Rotate", C.blue, function()
		Build.rotate()
	end)
	table.insert(Build.onChange, function()
		tools.delete:set(nil, if Build.tool == "delete" then C.red else C.card2)
		tools.area:set(nil, if Build.tool == "area" then C.cyan else C.card2)
		local ghost = Build.tool == "place" or Build.tool == "paste" or Build.tool == "move"
		tools.rotate:set(nil, if ghost then C.blue else C.card2)
	end)
end

local function levels()
	local box = Kit.panel({
		Name = "Levels", AnchorPoint = Vector2.new(1, 0.5), Position = UDim2.new(1, -12, 0.5, 26), Size = UDim2.fromOffset(74, 214), _corner = 18,
		_list = { "y", 6, "center", "center" }, Parent = layer,
	})
	local up = Kit.button({ icon = "⬆️", size = 20, color = C.blue, Size = UDim2.fromOffset(54, 42), LayoutOrder = 1, Parent = box, on = function()
		Build.setLevel(Build.level + 1)
	end })
	local label = Kit.title("Level 1", 14, { Size = UDim2.fromOffset(66, 22), LayoutOrder = 2, Parent = box })
	local down = Kit.button({ icon = "⬇️", size = 20, color = C.blue, Size = UDim2.fromOffset(54, 42), LayoutOrder = 3, Parent = box, on = function()
		Build.setLevel(Build.level - 1)
	end })
	local view = Kit.button({ text = "2D", size = 20, color = C.violet, Size = UDim2.fromOffset(54, 46), LayoutOrder = 4, Parent = box, on = function()
		Build.toggleView()
	end })
	table.insert(Build.onChange, function()
		label.Text = `Level {Build.level + 1}`
		up:set(nil, nil, Build.level < Grid.LEVELS - 1)
		down:set(nil, nil, Build.level > 0)
		view:set(if BuildCamera.topDown then "3D" else "2D")
	end)
end

-- buttons for the chosen buildings
local function selection()
	local box = Kit.panel({
		Name = "Selection", AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -178), Size = UDim2.fromOffset(566, 58), _corner = 18, Visible = false,
		_list = { "x", 8, "center", "center" }, Parent = layer,
	})
	BuildBar.picked = box
	local count = Kit.title("", 18, { Size = UDim2.fromOffset(86, 40), LayoutOrder = 1, Parent = box })
	local function button(order: number, icon: string, text: string, color: number, on: () -> ())
		Kit.button({ icon = icon, text = text, size = 16, color = color, Size = UDim2.fromOffset(104, 42), LayoutOrder = order, Parent = box, on = on })
	end
	local function ids(): { number }
		local out = {}
		for id in Build.selected do
			table.insert(out, id)
		end
		return out
	end
	button(2, "✋", "Move", C.blue, function()
		Build.move(Build.selected)
	end)
	button(3, "📋", "Copy", C.cyan, function()
		Build.copy(Build.selected)
	end)
	button(4, "🔼", "Upgrade", C.yellow, function()
		Net.send("upgrade", { ids() }, function(result)
			if result.why then
				Net.refused(result.why)
			end
		end)
	end)
	button(5, "🗑️", "Delete", C.red, function()
		Build.delete(ids())
		Build.setTool("area")
	end)
	table.insert(Build.onChange, function()
		local n = 0
		for _ in Build.selected do
			n += 1
		end
		box.Visible = Build.tool == "area" and n > 0
		count.Text = `{n} picked`
	end)
end

-- what the current tool does, its price and the Mk to build
local function infoLine()
	local box = new("Frame", {
		Name = "Info", AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -176), Size = UDim2.fromOffset(640, 40), BackgroundTransparency = 1,
		_list = { "x", 8, "center", "center" }, Parent = layer,
	})
	local text = new("TextLabel", {
		Font = Kit.BOLD, TextSize = 15, AutomaticSize = Enum.AutomaticSize.X, Size = UDim2.fromOffset(0, 34), BackgroundTransparency = 0.12, BackgroundColor3 = C.panel,
		_corner = 17, _stroke = { C.line, 1.5, 0.2 }, _pad = { 16, 0 }, LayoutOrder = 1, Parent = box,
	})
	local mks = new("Frame", { Name = "Mk", BackgroundTransparency = 1, AutomaticSize = Enum.AutomaticSize.X, Size = UDim2.fromOffset(0, 36), _list = { "x", 5, "left", "center" }, LayoutOrder = 2, Parent = box })
	local buttons = {}
	for mk = 1, #Buildings.mk do
		buttons[mk] = Kit.button({ text = `Mk{mk}`, size = 14, color = C.card2, corner = 10, Size = UDim2.fromOffset(48, 34), LayoutOrder = mk, Parent = mks, on = function()
			Build.setMk(mk)
		end })
	end
	table.insert(Build.onChange, function()
		local tool, what, info = Build.tool, Build.what, Build.info
		local def = if what then Buildings.byId[what.t] else nil
		local line = ""
		if tool == "pick" then
			line = if State.gamepad then "Point at a building to change it, or choose a new one."
				elseif State.touch then "Tap a building to change it. Pick one below to build."
				else "Click a building to change it, or pick one below. Right-drag turns the view."
		elseif tool == "delete" then
			line = "Click or drag over buildings to remove them. You get all your money back."
		elseif tool == "area" then
			line = if next(Build.selected) then "" else "Drag a box around buildings to select them."
		elseif tool == "move" then
			line = if info.ok then "Choose the new place." else (info.why or "Does not fit here")
		elseif def and tool == "place" then
			line = if info.why and info.count == 0 then info.why
				elseif def.flux then `{def.name}   💎 {def.flux}`
				else `{def.name}{if info.count > 1 then ` x{info.count}` else ""}   {Format.credits(info.cost)}`
		else
			line = `{info.count} buildings   {Format.credits(info.cost)}`
		end
		text.Text = line
		text.Visible = line ~= ""
		text.TextColor3 = if (tool == "place" or tool == "paste") and (not info.enough or info.count == 0) then Kit.color(0xFF9FB1) else Color3.new(1, 1, 1)
		-- higher Mks, once they are researched
		local top = 0
		if def and tool == "place" and (def.maxMk or 1) > 1 then
			for mk = 1, def.maxMk :: number do
				if Rules.mkOpen(State.me, mk) then
					top = mk
				end
			end
		end
		mks.Visible = top > 1
		for mk, button in buttons do
			button.root.Visible = mk <= top
			button:set(nil, if what and what.mk == mk then Buildings.mk[mk].color else C.card2)
		end
	end)
end

-- the price next to the mouse
local function priceTag()
	local tag = Kit.title("", 20, { Name = "Price", AnchorPoint = Vector2.new(0, 0.5), Size = UDim2.fromOffset(160, 26), TextXAlignment = Enum.TextXAlignment.Left, Visible = false, Parent = layer, ZIndex = 8 })
	RunService.RenderStepped:Connect(function()
		if not Build.open or Build.tool ~= "place" or State.touch or Build.info.count == 0 or Windows.current then
			tag.Visible = false
			return
		end
		local spot = Build.cursorSpot()
		if not spot then
			tag.Visible = false
			return
		end
		local point, seen = Workspace.CurrentCamera:WorldToViewportPoint(spot)
		tag.Visible = seen and Build.info.cost > 0
		tag.Position = UDim2.fromOffset(point.X / Kit.scale + 30, point.Y / Kit.scale - 30)
		tag.Text = `-{Format.credits(Build.info.cost)}`
		tag.TextColor3 = Kit.color(if Build.info.enough then 0x8CFFB8 else 0xFF8FA5)
	end)
end

function BuildBar.start()
	layer = Kit.screen("BuildBar", 6)
	layer.Visible = false
	local bar = Kit.panel({
		Name = "Bar", AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -8), Size = UDim2.fromOffset(860, 162), _corner = 18, Active = true, Parent = layer,
	})
	local tabs = new("Frame", { Name = "Tabs", BackgroundTransparency = 1, Position = UDim2.fromOffset(10, 6), Size = UDim2.new(1, -20, 0, 34), _list = { "x", 6, "center", "center" }, Parent = bar })
	for i, row in CATEGORIES do
		local tab: any = Kit.button({ Name = row[1], icon = row[2], text = row[1], size = 14, color = C.card2, corner = 10, Size = UDim2.fromOffset(112, 32), LayoutOrder = i, Parent = tabs, on = function()
			BuildBar.show(row[1] :: string)
		end })
		tab.tint = row[3]
		BuildBar.tabs[row[1] :: string] = tab
	end
	scroller = Kit.scroll({
		Name = "Cards", Position = UDim2.fromOffset(10, 44), Size = UDim2.new(1, -20, 0, 114), ScrollingDirection = Enum.ScrollingDirection.X, AutomaticCanvasSize = Enum.AutomaticSize.X,
		_list = { "x", 7, "left", "top" }, Parent = bar, VerticalScrollBarInset = Enum.ScrollBarInset.None,
	})
	local function fit()
		bar.Size = UDim2.fromOffset(math.min(860, Kit.width - 20), 162)
	end
	table.insert(Kit.onResize, fit)
	fit()
	toolButtons()
	levels()
	selection()
	infoLine()
	priceTag()
	BuildBar.show("Mining")

	table.insert(Build.onChange, function()
		layer.Visible = Build.open
		if Build.open then
			refreshCards()
		end
	end)
	State.on({ "credits", "research", "planet", "perks", "flux" }, function()
		if Build.open then
			refreshCards()
		end
	end)
	-- with a controller: one card further, one tab further
	local function step(by: number)
		local open: { { id: string, slot: number } } = {}
		local at = 0
		local what = Build.what
		for i, def in listOf(BuildBar.category) do
			if Rules.unlocked(State.me, def.id) then
				table.insert(open, { id = def.id, slot = i })
				if what and what.t == def.id then
					at = #open
				end
			end
		end
		if #open == 0 then
			return
		end
		local pick = open[if at == 0 then (if by > 0 then 1 else #open) else (at - 1 + by) % #open + 1]
		Build.choose(pick.id)
		scroller.CanvasPosition = Vector2.new(math.max(0, (pick.slot - 4) * 105), 0)
	end
	Build.onStep = step
	Build.onKind = function(by: number)
		local at = 1
		for i, row in CATEGORIES do
			if row[1] == BuildBar.category then
				at = i
			end
		end
		Build.setTool("pick")
		BuildBar.show(CATEGORIES[(at - 1 + by) % #CATEGORIES + 1][1] :: string)
		step(1)
	end
	Build.covered = function(): boolean
		return Windows.current ~= nil or (State.gamepad and GuiService.SelectedObject ~= nil)
	end
	Build.onNumber = function(i: number)
		local def = listOf(BuildBar.category)[i]
		if def and Rules.unlocked(State.me, def.id) then
			Build.choose(def.id)
		elseif def and def.unlock then
			Net.refused(`Research {Research.byId[def.unlock].name} first`)
		end
	end
end

return BuildBar
