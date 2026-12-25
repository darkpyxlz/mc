--!strict
-- Windows: one open at a time, built the first time they are needed.

local GuiService = game:GetService("GuiService")
local UserInputService = game:GetService("UserInputService")

local Audio = require("../Audio")
local State = require("../State")
local Look = require("../World/Look")
local Kit = require("./Kit")

local C = Kit.colors
local new = Kit.new

export type Window = {
	name: string,
	title: string,
	icon: string,
	color: number,
	width: number,
	height: number,
	keys: { string }, -- parts of State that make it refresh
	build: (body: any, window: any) -> (any?) -> (), -- returns refresh(argument)
	-- filled in later
	frame: any,
	titleLabel: any,
	refresh: ((any?) -> ())?,
	argument: any,
}

local Windows = {}

local windows: { [string]: Window } = {}
local layer: any = nil
local shade: any = nil
Windows.current = nil :: string?
Windows.onChange = {} :: { () -> () }

local function changed()
	for _, f in Windows.onChange do
		task.spawn(f)
	end
end

-- keep windows inside small screens
local function fit(window: Window)
	local w = math.min(window.width, Kit.width - 24)
	local h = math.min(window.height, Kit.height - 24)
	window.frame.Size = UDim2.fromOffset(w, h)
end

local function create(window: Window)
	local frame = Kit.panel({
		Name = window.name, AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Visible = false, Active = true,
	})
	-- a controller stays inside until the window closes
	frame.SelectionGroup = true
	for _, side in { "Up", "Down", "Left", "Right" } do
		frame["SelectionBehavior" .. side] = Enum.SelectionBehavior.Stop
	end
	window.frame = frame
	-- a coloured glow behind the title
	new("Frame", {
		Name = "Header", Size = UDim2.new(1, -8, 0, 58), Position = UDim2.fromOffset(4, 4), BackgroundColor3 = 0xFFFFFF, _corner = 17,
		_gradient = { window.color, C.panel, rotation = 90 }, BackgroundTransparency = 0.25, Parent = frame,
	})
	Kit.title(window.icon, 32, { Name = "Icon", Size = UDim2.fromOffset(44, 44), Position = UDim2.fromOffset(16, 9), Parent = frame, ZIndex = 2 })
	window.titleLabel = Kit.title(window.title, 30, {
		Name = "Title", Size = UDim2.new(1, -140, 0, 44), Position = UDim2.fromOffset(66, 9), TextXAlignment = Enum.TextXAlignment.Left, Parent = frame, ZIndex = 2,
	})
	local close = Kit.round({
		Name = "Close", width = 42, text = "X", size = 24, color = C.red, AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -12, 0, 11), sound = "close",
		on = function()
			Windows.close()
		end,
	})
	close.root.ZIndex = 3
	close.root.SelectionOrder = 100 -- a controller starts with what is in the window
	close.root.Parent = frame
	local body = new("Frame", {
		Name = "Body", BackgroundTransparency = 1, Position = UDim2.fromOffset(16, 70), Size = UDim2.new(1, -32, 1, -86), Parent = frame,
	})
	frame.Parent = layer
	fit(window)
	local make: any = window.build
	window.refresh = make(body, window)
end

function Windows.register(window: any)
	windows[window.name] = window
	local waiting = false
	State.on(window.keys or {}, function()
		if Windows.current == window.name and not waiting then
			-- many changes at once cause one refresh
			waiting = true
			task.delay(0.1, function()
				waiting = false
				if Windows.current == window.name and window.refresh then
					(window.refresh :: (any) -> ())(window.argument)
				end
			end)
		end
	end)
end

function Windows.close()
	local name = Windows.current
	if not name then
		return
	end
	Windows.current = nil
	local frame = windows[name].frame
	local scale = frame:FindFirstChild("Zoom")
	Kit.tween(scale, 0.12, { Scale = 0.85 }, Enum.EasingStyle.Quad, Enum.EasingDirection.In)
	Kit.tween(shade, 0.15, { BackgroundTransparency = 1 })
	Look.blur(0)
	GuiService.SelectedObject = nil
	task.delay(0.12, function()
		if Windows.current ~= name then
			frame.Visible = false
		end
		if not Windows.current then
			shade.Visible = false
		end
	end)
	changed()
end

function Windows.open(name: string, argument: any?)
	local window = windows[name]
	if not window then
		return
	end
	if Windows.current and Windows.current ~= name then
		windows[Windows.current].frame.Visible = false
	end
	if not window.frame then
		create(window)
	end
	local again = Windows.current == name
	Windows.current = name
	window.argument = argument
	if window.refresh then
		window.refresh(argument)
	end
	fit(window)
	window.frame.Visible = true
	shade.Visible = true
	if not again then
		Audio.play("open")
		local scale = window.frame:FindFirstChild("Zoom") or new("UIScale", { Name = "Zoom", Parent = window.frame })
		scale.Scale = 0.82
		Kit.tween(scale, 0.24, { Scale = 1 }, Enum.EasingStyle.Back)
		Kit.tween(shade, 0.2, { BackgroundTransparency = 0.5 })
		Look.blur(14)
	end
	Windows.select()
	changed()
end

-- With a controller something must be selected. Lists that are drawn again lose the selection.
function Windows.select()
	local window = if Windows.current then windows[Windows.current] else nil
	local at = GuiService.SelectedObject
	if State.gamepad and window and not (at and at:IsDescendantOf(window.frame) and Kit.shows(at)) then
		GuiService:Select(window.frame)
	end
end

function Windows.toggle(name: string, argument: any?)
	if Windows.current == name then
		Windows.close()
	else
		Windows.open(name, argument)
	end
end

function Windows.start()
	layer = Kit.screen("Windows", 20)
	shade = new("TextButton", {
		Name = "Shade", Size = UDim2.fromScale(1, 1), BackgroundColor3 = 0x04061A, BackgroundTransparency = 1, Visible = false, Selectable = false, Parent = layer,
		_on = {
			Activated = function()
				Windows.close()
			end,
		},
	})
	table.insert(Kit.onResize, function()
		for _, window in windows do
			if window.frame then
				fit(window)
			end
		end
	end)
	UserInputService.InputBegan:Connect(function(input: InputObject)
		if input.KeyCode == Enum.KeyCode.ButtonB and Windows.current then
			-- a moment later, so that nobody else thinks the button was meant for them
			task.defer(Windows.close)
		end
	end)
	-- numbers that tick (timers, progress) are refreshed twice a second
	task.spawn(function()
		while true do
			task.wait(0.5)
			local name = Windows.current
			local window = if name then windows[name] else nil
			if window and window.refresh then
				window.refresh(window.argument)
			end
		end
	end)
end

return Windows
