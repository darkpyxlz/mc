--!strict
-- The building blocks of the interface: a short way to write GUI objects, and the look of
-- buttons, cards, bars and icons.

local RunService = game:GetService("RunService")
local TweenService = game:GetService("TweenService")
local UserInputService = game:GetService("UserInputService")
local Workspace = game:GetService("Workspace")

local Buildings = require("@game/ReplicatedStorage/Shared/Buildings")
local Audio = require("../Audio")
local Quality = require("../Quality")
local State = require("../State")
local ItemModels = require("../World/ItemModels")
local Models = require("../World/Models")
local Parts = require("../World/Parts")

local rgb = Parts.rgb

local Kit = {}

Kit.TITLE = Enum.Font.FredokaOne
Kit.BODY = Enum.Font.GothamMedium
Kit.BOLD = Enum.Font.GothamBold

Kit.colors = {
	panel = 0x0D1330, card = 0x1A2352, card2 = 0x26316E, dark = 0x080C20, line = 0x3A4A94,
	text = 0xFFFFFF, sub = 0xAEBCE8, dim = 0x7283BD,
	green = 0x35D67F, yellow = 0xFFC83D, orange = 0xFF7A3D, red = 0xFF4A6E, blue = 0x3D9BFF, cyan = 0x39C6FF,
	violet = 0x8F7BFF, pink = 0xFF6BD6, grey = 0x55648A,
}
local C = Kit.colors

local function toColor(value: any): Color3
	return if type(value) == "number" then rgb(value) else value
end
Kit.color = toColor

function Kit.gradient(colors: { any }, rotation: number?): UIGradient
	local keys = {}
	for i, color in ipairs(colors) do -- the list may also hold "rotation"
		table.insert(keys, ColorSequenceKeypoint.new((i - 1) / math.max(1, #colors - 1), toColor(color)))
	end
	local gradient = Instance.new("UIGradient")
	gradient.Color = if #colors == 1 then ColorSequence.new(toColor(colors[1]) :: Color3) else ColorSequence.new(keys)
	gradient.Rotation = rotation or 90
	return gradient
end

local ALIGN_X = { left = Enum.HorizontalAlignment.Left, center = Enum.HorizontalAlignment.Center, right = Enum.HorizontalAlignment.Right }
local ALIGN_Y = { top = Enum.VerticalAlignment.Top, center = Enum.VerticalAlignment.Center, bottom = Enum.VerticalAlignment.Bottom }

-- shortcuts used in the property lists, all starting with "_"
local special: { [string]: (any, any) -> () } = {
	_corner = function(inst, value)
		local corner = Instance.new("UICorner")
		corner.CornerRadius = if type(value) == "number" then UDim.new(0, value) else value
		corner.Parent = inst
	end,
	-- { color, thickness, transparency }
	_stroke = function(inst, value)
		local stroke = Instance.new("UIStroke")
		stroke.Color = toColor(value[1])
		stroke.Thickness = value[2] or 1
		stroke.Transparency = value[3] or 0
		stroke.ApplyStrokeMode = if value.text then Enum.ApplyStrokeMode.Contextual else Enum.ApplyStrokeMode.Border
		if value.gradient then
			Kit.gradient(value.gradient, value.rotation or 30).Parent = stroke
			stroke.Color = Color3.new(1, 1, 1)
		end
		stroke.Parent = inst
	end,
	-- { color, color, ..., rotation = n }
	_gradient = function(inst, value)
		Kit.gradient(value, value.rotation).Parent = inst
	end,
	-- n or { left, top, right, bottom }
	_pad = function(inst, value)
		local v = if type(value) == "number" then { value, value, value, value } else value
		local pad = Instance.new("UIPadding")
		pad.PaddingLeft, pad.PaddingTop = UDim.new(0, v[1]), UDim.new(0, v[2])
		pad.PaddingRight, pad.PaddingBottom = UDim.new(0, v[3] or v[1]), UDim.new(0, v[4] or v[2])
		pad.Parent = inst
	end,
	-- { "x" or "y", gap, alignX, alignY, wrap = true }
	_list = function(inst, value)
		local list = Instance.new("UIListLayout")
		list.FillDirection = if value[1] == "x" then Enum.FillDirection.Horizontal else Enum.FillDirection.Vertical
		list.Padding = UDim.new(0, value[2] or 0)
		list.HorizontalAlignment = ALIGN_X[value[3] or "left"]
		list.VerticalAlignment = ALIGN_Y[value[4] or "top"]
		list.SortOrder = Enum.SortOrder.LayoutOrder
		list.Wraps = value.wrap == true
		list.Parent = inst
	end,
	-- { width, height, gap, alignX }
	_grid = function(inst, value)
		local grid = Instance.new("UIGridLayout")
		grid.CellSize = UDim2.fromOffset(value[1], value[2])
		grid.CellPadding = UDim2.fromOffset(value[3] or 0, value[3] or 0)
		grid.HorizontalAlignment = ALIGN_X[value[4] or "left"]
		grid.SortOrder = Enum.SortOrder.LayoutOrder
		grid.Parent = inst
	end,
	_on = function(inst, value)
		for event, handler in value do
			inst[event]:Connect(handler)
		end
	end,
}

local TEXT = { TextLabel = true, TextButton = true, TextBox = true }

-- Kit.new("Frame", { Size = ..., _corner = 12 }, { child, child })
function Kit.new(class: string, props: { [string]: any }?, children: { any }?): any
	local inst = Instance.new(class :: any) :: any
	if inst:IsA("GuiObject") then
		inst.BorderSizePixel = 0
	end
	if TEXT[class] then
		inst.BackgroundTransparency = 1
		inst.Font = Kit.BODY
		inst.TextColor3 = Color3.new(1, 1, 1)
		inst.TextSize = 16
		inst.Text = ""
	end
	if class == "TextButton" or class == "ImageButton" then
		inst.AutoButtonColor = false
	end
	local p: { [string]: any } = props or {}
	for key, value in p do
		if string.sub(key, 1, 1) ~= "_" and key ~= "Parent" then
			if type(value) == "number" and string.find(key, "Color3$") then
				inst[key] = rgb(value)
			else
				inst[key] = value
			end
		end
	end
	for key, value in p do
		local f = special[key]
		if f then
			f(inst, value)
		end
	end
	for _, child in children or {} do
		if child then
			child.Parent = inst
		end
	end
	if p.Parent then
		inst.Parent = p.Parent
	end
	return inst
end
local new = Kit.new

function Kit.tween(inst: any, seconds: number, goals: { [string]: any }, style: Enum.EasingStyle?, direction: Enum.EasingDirection?): Tween
	local tween = TweenService:Create(inst, TweenInfo.new(seconds, style or Enum.EasingStyle.Quad, direction or Enum.EasingDirection.Out), goals)
	tween:Play()
	return tween
end

-- Screens ------------------------------------------------------------------------------------
-- Everything is laid out for a screen that is 720 high and grows or shrinks with the window.

Kit.scale = 1
Kit.width = 1280 -- size of the screen in layout units
Kit.height = 720
Kit.onResize = {} :: { () -> () }

local roots: { { frame: Frame, scale: UIScale } } = {}

local function resize()
	local camera = Workspace.CurrentCamera
	if not camera then
		return
	end
	local size = camera.ViewportSize
	local scale = math.clamp(math.min(size.Y / 720, size.X / 1080), 0.7, 1.7)
	Kit.scale = scale
	Kit.width, Kit.height = size.X / scale, size.Y / scale
	for _, root in roots do
		root.scale.Scale = scale
		root.frame.Size = UDim2.fromScale(1 / scale, 1 / scale)
	end
	for _, f in Kit.onResize do
		f()
	end
end

-- A full-screen layer. Returns the frame to put things in.
function Kit.screen(name: string, order: number, insets: Enum.ScreenInsets?): Frame
	local gui = new("ScreenGui", {
		Name = name,
		DisplayOrder = order,
		ResetOnSpawn = false,
		ZIndexBehavior = Enum.ZIndexBehavior.Sibling,
		ScreenInsets = insets or Enum.ScreenInsets.DeviceSafeInsets,
	})
	local scale = new("UIScale", {})
	local frame = new("Frame", { Name = "Root", BackgroundTransparency = 1, Size = UDim2.fromScale(1, 1) }, { scale })
	frame.Parent = gui
	table.insert(roots, { frame = frame, scale = scale })
	gui.Parent = State.player:WaitForChild("PlayerGui")
	resize()
	return frame
end

function Kit.start()
	local function watch()
		local camera = Workspace.CurrentCamera
		if camera then
			camera:GetPropertyChangedSignal("ViewportSize"):Connect(resize)
			resize()
		end
	end
	Workspace:GetPropertyChangedSignal("CurrentCamera"):Connect(watch)
	watch()
end

-- Can the player see this, or is something around it hidden or gone?
function Kit.shows(inst: Instance?): boolean
	local at = inst
	while at do
		if at:IsA("GuiObject") and not at.Visible then
			return false
		elseif at:IsA("ScreenGui") then
			return at.Enabled
		end
		at = at.Parent
	end
	return false
end

-- Text ----------------------------------------------------------------------------------------

-- Bold headline text with a dark outline.
function Kit.title(text: string, size: number, props: { [string]: any }?): any
	local p: { [string]: any } = { Text = text, TextSize = size, Font = Kit.TITLE, _stroke = { C.dark, math.clamp(size / 11, 1.2, 3), 0.15, text = true } }
	for key, value in props or {} do
		p[key] = value
	end
	return new("TextLabel", p)
end

function Kit.text(text: string, size: number, props: { [string]: any }?): any
	local p: { [string]: any } = { Text = text, TextSize = size, TextColor3 = C.sub, TextWrapped = true }
	for key, value in props or {} do
		p[key] = value
	end
	return new("TextLabel", p)
end

-- Boxes ------------------------------------------------------------------------------------------

local NEON = { C.cyan, C.violet, C.pink }
Kit.NEON = NEON

function Kit.card(props: { [string]: any }?, children: { any }?): any
	local p: { [string]: any } = {
		BackgroundColor3 = C.card, BackgroundTransparency = 0.08, _corner = 14, _stroke = { C.line, 1.5, 0.35 },
		_gradient = { 0xFFFFFF, 0xC6D0F2, rotation = 90 },
	}
	for key, value in props or {} do
		p[key] = value
	end
	return new("Frame", p, children)
end

-- a dark panel with a glowing edge, used for windows and the quest card
function Kit.panel(props: { [string]: any }?, children: { any }?): any
	local p: { [string]: any } = {
		BackgroundColor3 = C.panel, BackgroundTransparency = 0.06, _corner = 20, _stroke = { 0xFFFFFF, 2.5, 0, gradient = NEON },
	}
	for key, value in props or {} do
		p[key] = value
	end
	return new("Frame", p, children)
end

function Kit.scroll(props: { [string]: any }?, children: { any }?): any
	local p: { [string]: any } = {
		BackgroundTransparency = 1, ScrollBarThickness = 6, ScrollBarImageColor3 = C.violet, CanvasSize = UDim2.new(),
		AutomaticCanvasSize = Enum.AutomaticSize.Y, ScrollingDirection = Enum.ScrollingDirection.Y,
		VerticalScrollBarInset = Enum.ScrollBarInset.ScrollBar,
	}
	for key, value in props or {} do
		p[key] = value
	end
	return new("ScrollingFrame", p, children)
end

-- Buttons -------------------------------------------------------------------------------------------

export type Button = {
	root: any,
	face: any,
	lip: any,
	label: any,
	icon: any,
	enabled: boolean,
	color: number,
	set: (Button, text: string?, color: number?, enabled: boolean?) -> (),
}

local function shade(color: Color3, by: number): Color3
	return if by < 0 then color:Lerp(Color3.new(0, 0, 0), -by) else color:Lerp(Color3.new(1, 1, 1), by)
end

-- A chunky button. options: Size, Position, AnchorPoint, LayoutOrder, Parent, text, icon (emoji),
-- color, size (text), on (function), sound, corner
function Kit.button(options: { [string]: any }): Button
	local color: number = options.color or C.blue
	local corner = options.corner or 13
	local root = new("TextButton", {
		Name = options.Name or "Button", Size = options.Size or UDim2.fromOffset(150, 46), Position = options.Position,
		AnchorPoint = options.AnchorPoint, LayoutOrder = options.LayoutOrder, AutomaticSize = options.AutomaticSize,
	})
	local lip = new("Frame", { Name = "Lip", Size = UDim2.fromScale(1, 1), _corner = corner, _stroke = { C.dark, 1.5, 0.3 } })
	local face = new("Frame", {
		Name = "Face", Size = UDim2.new(1, 0, 1, -5), _corner = corner, BackgroundColor3 = 0xFFFFFF,
	})
	local gradient = Kit.gradient({ 0xFFFFFF, 0xFFFFFF }, 90)
	gradient.Parent = face
	local shine = new("Frame", {
		Name = "Shine", Size = UDim2.new(1, -8, 0.42, 0), Position = UDim2.fromOffset(4, 3), BackgroundColor3 = 0xFFFFFF,
		BackgroundTransparency = 0.82, _corner = math.max(4, corner - 4),
	})
	shine.Parent = face
	local row = new("Frame", {
		Name = "Row", Size = UDim2.fromScale(1, 1), BackgroundTransparency = 1, _list = { "x", 6, "center", "center" },
	})
	local size = options.size or 20
	local icon = nil
	if options.icon then
		icon = new("TextLabel", {
			Name = "Icon", Text = options.icon, TextSize = size * 1.15, Size = UDim2.fromOffset(size * 1.35, size * 1.35), LayoutOrder = 1, Parent = row,
		})
	end
	local label = Kit.title(options.text or "", size, {
		Name = "Label", AutomaticSize = Enum.AutomaticSize.X, Size = UDim2.fromOffset(0, size * 1.2), LayoutOrder = 2, Visible = (options.text or "") ~= "",
	})
	label.Parent = row
	row.Parent = face
	lip.Parent = root
	face.Parent = root

	local self: any = { root = root, face = face, lip = lip, label = label, icon = icon, enabled = true, color = color }
	local function paint()
		local base = if self.enabled then rgb(self.color) else rgb(C.grey)
		gradient.Color = ColorSequence.new(shade(base, 0.22), shade(base, -0.08))
		lip.BackgroundColor3 = shade(base, -0.5)
		label.TextTransparency = if self.enabled then 0 else 0.25
	end
	function self.set(me: any, text: string?, newColor: number?, enabled: boolean?)
		if text and label.Text ~= text then
			label.Text = text
			label.Visible = text ~= ""
		end
		if (newColor and newColor ~= me.color) or (enabled ~= nil and enabled ~= me.enabled) then
			me.color = newColor or me.color
			if enabled ~= nil then
				me.enabled = enabled
			end
			paint()
		end
	end
	paint()

	local zoom = new("UIScale", { Parent = root })
	root.MouseEnter:Connect(function()
		if self.enabled then
			Kit.tween(zoom, 0.12, { Scale = 1.04 })
		end
	end)
	local function up()
		Kit.tween(face, 0.12, { Position = UDim2.fromOffset(0, 0) }, Enum.EasingStyle.Back)
	end
	root.MouseLeave:Connect(function()
		Kit.tween(zoom, 0.12, { Scale = 1 })
		up()
	end)
	root.SelectionGained:Connect(function()
		Kit.tween(zoom, 0.12, { Scale = 1.06 })
	end)
	root.SelectionLost:Connect(function()
		Kit.tween(zoom, 0.12, { Scale = 1 })
	end)
	root.MouseButton1Down:Connect(function()
		Kit.tween(face, 0.05, { Position = UDim2.fromOffset(0, 4) })
	end)
	root.MouseButton1Up:Connect(up)
	root.Activated:Connect(function()
		up()
		Audio.play(options.sound or "click")
		if options.on then
			(options.on :: (any) -> ())(self)
		end
	end)
	root.Parent = options.Parent
	return self
end

-- a small round button with only an icon
function Kit.round(options: { [string]: any }): Button
	local w = options.width or 40
	options.Size = UDim2.fromOffset(w, w)
	options.corner = w / 2
	options.size = options.size or w * 0.44
	return Kit.button(options)
end

-- Progress bars ----------------------------------------------------------------------------------------

export type Bar = { root: any, fill: any, label: any, set: (Bar, number, string?) -> () }

function Kit.bar(options: { [string]: any }): Bar
	local color = options.color or C.cyan
	local root = new("Frame", {
		Name = "Bar", Size = options.Size, Position = options.Position, AnchorPoint = options.AnchorPoint, LayoutOrder = options.LayoutOrder,
		BackgroundColor3 = C.dark, BackgroundTransparency = 0.2, _corner = UDim.new(0.5, 0), _stroke = { C.line, 1.2, 0.3 }, Parent = options.Parent,
	})
	local fill = new("Frame", {
		Name = "Fill", Size = UDim2.fromScale(0, 1), BackgroundColor3 = 0xFFFFFF, _corner = UDim.new(0.5, 0), Parent = root,
		_gradient = { shade(rgb(color), 0.35), color, rotation = 90 }, Visible = false,
	})
	local label = Kit.title("", options.size or 14, { Size = UDim2.fromScale(1, 1), ZIndex = 2, Parent = root })
	local self: any = { root = root, fill = fill, label = label, value = -1 }
	function self.set(me: any, value: number, text: string?)
		local v = math.clamp(value, 0, 1)
		if v ~= v then
			v = 0
		end
		if math.abs(v - me.value) > 0.002 then
			local first = me.value < 0
			me.value = v
			fill.Visible = v > 0.005
			local goal = UDim2.fromScale(math.max(v, 0.03), 1)
			if first then
				fill.Size = goal
			else
				Kit.tween(fill, 0.25, { Size = goal })
			end
		end
		if text and label.Text ~= text then
			label.Text = text
		end
	end
	return self
end

-- A red dot with a number: things that wait to be collected. Returns set(n).
function Kit.badge(parent: any): (number) -> ()
	local label = Kit.title("", 14, { Size = UDim2.fromScale(1, 1), ZIndex = 6 })
	local root = new("Frame", {
		Name = "Badge", Size = UDim2.fromOffset(22, 22), AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.new(1, -5, 0, 5), BackgroundColor3 = C.red,
		_corner = 11, _stroke = { 0xFFFFFF, 2 }, Visible = false, ZIndex = 5, Parent = parent,
	}, { label })
	return function(n: number)
		root.Visible = n > 0
		label.Text = if n > 9 then "9+" elseif n > 0 then tostring(n) else ""
	end
end

-- Controls -------------------------------------------------------------------------------------------------

-- A row of tabs. rows = { { id, icon, text } }. Returns select(id) and the buttons.
function Kit.tabs(parent: any, rows: { { any } }, width: number, on: (string) -> ()): ((string) -> (), { [string]: Button })
	local row = new("Frame", {
		Name = "Tabs", BackgroundTransparency = 1, Size = UDim2.new(1, 0, 0, 42), _list = { "x", 8, "left", "center" }, Parent = parent,
	})
	local buttons: { [string]: Button } = {}
	local function select(id: string)
		for name, button in buttons do
			button:set(nil, if name == id then C.violet else C.card2)
		end
	end
	for i, tab in rows do
		buttons[tab[1]] = Kit.button({
			Name = tab[1], icon = tab[2], text = tab[3], size = 16, color = C.card2, corner = 12, Size = UDim2.fromOffset(width, 40), LayoutOrder = i, Parent = row,
			on = function()
				select(tab[1])
				on(tab[1])
			end,
		})
	end
	return select, buttons
end

export type Updates = { () -> () }
export type Pages = { [string]: (any, Updates) -> () }

-- Fills a window with tabs. pages[id](page, updates) builds a page and adds functions that
-- keep it fresh. first() names the tab to start with. counts(id) = how many things wait on a
-- tab, for a red dot. Returns the window's refresh function.
function Kit.tabbed(body: any, rows: { { any } }, width: number, pages: Pages, first: () -> string, counts: ((string) -> number)?): (any?) -> ()
	local page = new("Frame", { Name = "Page", BackgroundTransparency = 1, Position = UDim2.fromOffset(0, 50), Size = UDim2.new(1, 0, 1, -50), Parent = body })
	local updates: Updates = {}
	local current: string? = nil
	local asked: any = nil
	local function show(id: string)
		current = id
		page:ClearAllChildren()
		updates = {}
		pages[id](page, updates)
	end
	local select, buttons = Kit.tabs(body, rows, width, function(id: string)
		show(id)
		for _, update in updates do
			update()
		end
	end)
	local badges: { [string]: (number) -> () } = {}
	if counts then
		for id, button in buttons do
			badges[id] = Kit.badge(button.root)
		end
	end
	return function(argument: any?)
		local want = if argument and argument ~= asked then argument elseif current == nil then first() else nil
		asked = argument
		if want then
			show(want)
			select(want)
		end
		for _, update in updates do
			update()
		end
		for id, set in badges do
			set((counts :: any)(id))
		end
	end
end

-- An on/off switch. on(value) runs when it is flipped. Returns set(value).
function Kit.switch(props: { [string]: any }, value: boolean, on: (boolean) -> ()): (boolean) -> ()
	local knob = new("Frame", { Name = "Knob", Size = UDim2.fromOffset(28, 28), AnchorPoint = Vector2.new(0, 0.5), BackgroundColor3 = 0xFFFFFF, _corner = 14 })
	local root = new("TextButton", {
		Name = "Switch", Size = UDim2.fromOffset(66, 34), BackgroundTransparency = 0, _corner = 17, _stroke = { C.dark, 1.5, 0.2 },
		Position = props.Position, AnchorPoint = props.AnchorPoint, Parent = props.Parent,
	}, { knob })
	local current = value
	local function show(seconds: number)
		Kit.tween(knob, seconds, { Position = UDim2.new(if current then 1 else 0, if current then -31 else 3, 0.5, 0) })
		Kit.tween(root, seconds, { BackgroundColor3 = rgb(if current then C.green else C.grey) })
	end
	root.Activated:Connect(function()
		current = not current
		Audio.play("click")
		show(0.15)
		on(current)
	end)
	show(0)
	return function(new_: boolean)
		if new_ ~= current then
			current = new_
			show(0.15)
		end
	end
end

-- A slider from 0 to 1. on(value, finished) runs while dragging.
function Kit.slider(props: { [string]: any }, value: number, on: (number, boolean) -> ())
	local fill = new("Frame", { Name = "Fill", Size = UDim2.fromScale(value, 1), BackgroundColor3 = 0xFFFFFF, _corner = UDim.new(0.5, 0), _gradient = { C.cyan, C.violet, rotation = 0 } })
	local knob = new("Frame", { Name = "Knob", Size = UDim2.fromOffset(28, 28), AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(value, 0.5), BackgroundColor3 = 0xFFFFFF, _corner = 14, ZIndex = 3 })
	local track = new("Frame", {
		Name = "Track", Size = UDim2.new(1, -28, 0, 14), AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), BackgroundColor3 = C.dark, _corner = UDim.new(0.5, 0),
	}, { fill, knob })
	local root = new("TextButton", { Name = "Slider", Size = props.Size, Position = props.Position, AnchorPoint = props.AnchorPoint, Parent = props.Parent }, { track })
	local dragging = false
	local current = value
	local function set(to: number, done: boolean)
		current = to
		fill.Size = UDim2.fromScale(current, 1)
		knob.Position = UDim2.fromScale(current, 0.5)
		on(current, done)
	end
	local function move(x: number, done: boolean)
		set(math.clamp((x - track.AbsolutePosition.X) / math.max(1, track.AbsoluteSize.X), 0, 1), done)
	end
	root.Activated:Connect(function()
		-- a controller cannot drag: every press is a fifth more, and after the end it starts again
		if State.gamepad then
			set(if current > 0.99 then 0 else math.min(1, math.floor(current * 5 + 0.01) / 5 + 0.2), true)
		end
	end)
	local function pointer(input: InputObject): boolean
		return input.UserInputType == Enum.UserInputType.MouseButton1 or input.UserInputType == Enum.UserInputType.Touch
	end
	root.InputBegan:Connect(function(input: InputObject)
		if pointer(input) then
			dragging = true
			move(input.Position.X, false)
		end
	end)
	UserInputService.InputChanged:Connect(function(input: InputObject)
		if dragging and (input.UserInputType == Enum.UserInputType.MouseMovement or input.UserInputType == Enum.UserInputType.Touch) then
			move(input.Position.X, false)
		end
	end)
	UserInputService.InputEnded:Connect(function(input: InputObject)
		if dragging and pointer(input) then
			dragging = false
			on(current, true)
		end
	end)
end

-- 3D icons ---------------------------------------------------------------------------------------------------

local function viewport(props: { [string]: any }): any
	local p: { [string]: any } = {
		Name = "Icon3D", BackgroundTransparency = 1, Ambient = Color3.fromRGB(196, 200, 220), LightColor = Color3.fromRGB(255, 250, 240),
		LightDirection = Vector3.new(-1, -1.6, -1.2),
	}
	for key, value in props do
		p[key] = value
	end
	return new("ViewportFrame", p)
end

local function camera(frame: any, from: Vector3, at: Vector3, fov: number)
	local cam = Instance.new("Camera")
	cam.FieldOfView = fov
	cam.CFrame = CFrame.lookAt(from, at)
	cam.Parent = frame
	frame.CurrentCamera = cam
end

function Kit.item(id: string, props: { [string]: any }): any
	local frame = viewport(props)
	local model = ItemModels.icon(id)
	model.Parent = frame
	camera(frame, Vector3.new(2.6, 2.3, 4.4), Vector3.zero, 28)
	return frame
end

function Kit.building(t: string, mk: number, props: { [string]: any }): any
	local frame = viewport(props)
	local template = Models.template(t, mk, 0x39C6FF, false)
	local model = template.model:Clone()
	for _, part in model:GetChildren() do
		for _, extra in part:GetChildren() do
			extra:Destroy()
		end
		if part:IsA("BasePart") and part.Material == Enum.Material.ForceField then
			part.Material = Enum.Material.Neon -- force fields do not show up in icons
			part.Transparency = 0.7
		end
	end
	model.Parent = frame
	local size = Buildings.byId[t].size
	local wide = math.max(size[1], size[2]) * 4
	local tall = math.max(template.height, 1)
	local far = math.max(wide * 1.15, tall * 1.25) + 1.5
	camera(frame, Vector3.new(far * 1.5, tall * 0.5 + far * 1.35, far * 1.9), Vector3.new(0, tall * 0.42, 0), 26)
	return frame
end

-- the background of small 3D pictures: light enough for dark items
Kit.SLOT = { 0x4A5CB4, 0x232E6B, rotation = 90 }

-- an item with its count underneath, for costs and recipes
function Kit.amount(id: string, text: string, width: number, color: number?): (any, any)
	local label = Kit.title(text, width * 0.27, {
		Name = "Count", Size = UDim2.new(1, 0, 0, width * 0.32), AnchorPoint = Vector2.new(0, 1), Position = UDim2.fromScale(0, 1), TextColor3 = color or C.text, ZIndex = 2,
	})
	local box = new("Frame", {
		Name = id, Size = UDim2.fromOffset(width, width), BackgroundColor3 = 0xFFFFFF, _gradient = Kit.SLOT, _corner = 10,
		_stroke = { 0x5A6CC4, 1, 0.3 },
	}, {
		Kit.item(id, { Size = UDim2.new(1, -4, 1, -width * 0.2), Position = UDim2.fromOffset(2, 0) }),
		label,
	})
	return box, label
end

-- Lists that change ----------------------------------------------------------------------------------------------

export type Row = { root: any, update: any }

-- Keeps one object per entry. ids = entry ids in order; make(id) builds one; data[id] goes to update.
function Kit.keyed(parent: any, cache: { [any]: Row }, ids: { any }, make: (any) -> Row, data: (any) -> any)
	local wanted: { [any]: boolean } = {}
	for order, id in ids do
		wanted[id] = true
		local row = cache[id]
		if not row then
			row = make(id)
			row.root.Parent = parent
			cache[id] = row
		end
		row.root.LayoutOrder = order
		row.update(data(id))
	end
	for id, row in cache do
		if not wanted[id] then
			row.root:Destroy()
			cache[id] = nil
		end
	end
end

-- Effects ----------------------------------------------------------------------------------------------------------------

-- Paper confetti from a point on the screen (in layout units of a layer).
function Kit.confetti(layer: any, x: number, y: number, count: number)
	if Quality.level == 0 then
		count = math.floor(count / 3)
	end
	local pieces = {}
	local palette = { C.cyan, C.violet, C.pink, C.yellow, C.green, C.orange, 0xFFFFFF }
	for i = 1, count do
		local size = math.random(6, 13)
		local piece = new("Frame", {
			Size = UDim2.fromOffset(size, size * (0.5 + math.random() * 0.6)), BackgroundColor3 = palette[i % #palette + 1], AnchorPoint = Vector2.new(0.5, 0.5),
			Position = UDim2.fromOffset(x, y), ZIndex = 50, _corner = if i % 3 == 0 then UDim.new(0.5, 0) else 2, Parent = layer,
		})
		local a = math.random() * math.pi * 2
		local speed = 180 + math.random() * 520
		table.insert(pieces, { piece = piece, x = x, y = y, vx = math.cos(a) * speed, vy = math.sin(a) * speed - 260, spin = math.random(-500, 500), turn = 0 })
	end
	local t = 0
	local connection: RBXScriptConnection
	connection = RunService.RenderStepped:Connect(function(dt: number)
		t += dt
		for _, p in pieces do
			p.vy += 900 * dt
			p.vx *= 1 - dt * 1.4
			p.x += p.vx * dt
			p.y += p.vy * dt
			p.turn += p.spin * dt
			p.piece.Position = UDim2.fromOffset(p.x, p.y)
			p.piece.Rotation = p.turn
			p.piece.BackgroundTransparency = math.clamp((t - 1.2) / 0.5, 0, 1)
		end
		if t > 1.7 then
			connection:Disconnect()
			for _, p in pieces do
				p.piece:Destroy()
			end
		end
	end)
end

-- Black bars at the top and bottom, like in the cinema. Returns a function that opens them again,
-- and the bar at the bottom.
function Kit.cinema(tall: number): (() -> (), any)
	local layer = Kit.screen("Cinema", 35)
	local gui = layer.Parent :: ScreenGui
	gui.ScreenInsets = Enum.ScreenInsets.None
	local top = new("Frame", { Name = "Top", Size = UDim2.new(1, 0, 0, 0), BackgroundColor3 = 0x000000, Parent = layer })
	local bottom = new("Frame", { Name = "Bottom", Size = UDim2.new(1, 0, 0, 0), AnchorPoint = Vector2.new(0, 1), Position = UDim2.fromScale(0, 1), BackgroundColor3 = 0x000000, Parent = layer })
	Kit.tween(top, 0.6, { Size = UDim2.new(1, 0, 0, tall) })
	Kit.tween(bottom, 0.6, { Size = UDim2.new(1, 0, 0, tall) })
	return function()
		Kit.tween(top, 0.5, { Size = UDim2.new(1, 0, 0, 0) })
		Kit.tween(bottom, 0.5, { Size = UDim2.new(1, 0, 0, 0) })
		task.delay(0.6, function()
			gui:Destroy()
		end)
	end, bottom
end

-- A soft pulse that keeps going, to say "press me".
function Kit.pulse(inst: any, from: number, to: number, seconds: number): Tween
	local scale = inst:FindFirstChildOfClass("UIScale") or new("UIScale", { Parent = inst })
	scale.Scale = from
	local tween = TweenService:Create(scale, TweenInfo.new(seconds, Enum.EasingStyle.Sine, Enum.EasingDirection.InOut, -1, true), { Scale = to })
	tween:Play()
	return tween
end

return Kit
