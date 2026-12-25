--!strict
-- Playing with a controller: a crosshair, a list of what the buttons do, and a way into the menus.

local GuiService = game:GetService("GuiService")
local UserInputService = game:GetService("UserInputService")

local Build = require("../Build")
local State = require("../State")
local Hud = require("./Hud")
local Kit = require("./Kit")
local Windows = require("./Windows")

local C = Kit.colors
local K = Enum.KeyCode
local new = Kit.new

local Pad = {}

type Hint = { any } -- the buttons, then the words

local WALK: { Hint } = {
	{ K.ButtonR2, "Mine or open" }, { K.ButtonY, "Build" }, { K.ButtonX, "Surge" }, { K.DPadDown, "Menu" },
}
local MENU: { Hint } = { { K.ButtonA, "Choose" }, { K.ButtonB, "Back" } }
local PICK: { Hint } = {
	{ K.ButtonA, "Change building" }, { K.ButtonL1, K.ButtonR1, "Choose building" }, { K.ButtonL2, K.ButtonR2, "Other kind" }, { K.ButtonY, "Delete" },
	{ K.DPadUp, K.DPadDown, "Level" }, { K.DPadLeft, "Undo" }, { K.DPadRight, "Copy" }, { K.ButtonB, "Done" },
}
local PLACE: { Hint } = {
	{ K.ButtonA, "Place" }, { K.ButtonX, "Rotate" }, { K.ButtonL1, K.ButtonR1, "Choose building" }, { K.ButtonL2, K.ButtonR2, "Other kind" },
	{ K.DPadUp, K.DPadDown, "Level" }, { K.DPadLeft, "Undo" }, { K.ButtonB, "Put away" },
}
local MARK: { Hint } = { { K.ButtonA, "Hold and move" }, { K.DPadUp, K.DPadDown, "Level" }, { K.ButtonB, "Back" } }

local function hints(): { Hint }
	if Windows.current or GuiService.SelectedObject then
		return MENU
	elseif not Build.open then
		return WALK
	elseif Build.tool == "pick" then
		return PICK
	elseif Build.tool == "delete" or Build.tool == "area" then
		return MARK
	end
	return PLACE
end

function Pad.start()
	local middle = Kit.screen("Crosshair", 7, Enum.ScreenInsets.None)
	local ring = new("Frame", {
		Name = "Ring", AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = UDim2.fromOffset(20, 20), BackgroundTransparency = 1, _corner = 10,
		_stroke = { 0xFFFFFF, 2, 0.15 }, Visible = false, Parent = middle,
	})
	new("Frame", {
		Name = "Dot", AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = UDim2.fromOffset(5, 5), BackgroundColor3 = 0xFFFFFF, _corner = 3,
		_stroke = { C.dark, 1.5, 0.3 }, Parent = ring,
	})

	local layer = Kit.screen("Pad", 25)
	local list = new("Frame", {
		Name = "Hints", AnchorPoint = Vector2.new(1, 1), Position = UDim2.new(1, -10, 1, -10), Size = UDim2.fromOffset(190, 230), BackgroundTransparency = 1, Visible = false,
		_list = { "y", 3, "right", "bottom" }, Parent = layer,
	})
	local shown: { Hint }? = nil
	local function draw(rows: { Hint })
		shown = rows
		for _, child in list:GetChildren() do
			if child:IsA("Frame") then
				child:Destroy()
			end
		end
		for i, row in rows do
			local line = new("Frame", {
				Name = row[#row], AutomaticSize = Enum.AutomaticSize.X, Size = UDim2.fromOffset(0, 25), BackgroundColor3 = C.dark, BackgroundTransparency = 0.4, _corner = 12,
				_pad = { 6, 0 }, _list = { "x", 4, "left", "center" }, LayoutOrder = i, Parent = list,
			})
			for n = 1, #row - 1 do
				new("ImageLabel", { Image = UserInputService:GetImageForKeyCode(row[n]), Size = UDim2.fromOffset(21, 21), BackgroundTransparency = 1, LayoutOrder = n, Parent = line })
			end
			Kit.text(row[#row], 14, { AutomaticSize = Enum.AutomaticSize.X, Size = UDim2.fromOffset(0, 21), TextWrapped = false, LayoutOrder = 9, Parent = line })
		end
	end
	task.spawn(function()
		while true do
			local on = State.gamepad and Hud.visible()
			ring.Visible = on and not Windows.current
			list.Visible = on
			if on then
				local rows = hints()
				if rows ~= shown then
					draw(rows)
				end
			end
			task.wait(0.12)
		end
	end)

	UserInputService.InputBegan:Connect(function(input: InputObject, taken: boolean)
		if not State.gamepad or Windows.current then
			return
		end
		local key = input.KeyCode
		if key == K.ButtonB then
			GuiService.SelectedObject = nil
		elseif not taken and not Build.open and Hud.visible() and (key == K.DPadDown or key == K.DPadUp or key == K.DPadLeft or key == K.DPadRight) then
			GuiService:Select(Hud.menu)
		end
	end)
	table.insert(Build.onChange, function()
		if State.gamepad and not Windows.current then
			GuiService.SelectedObject = nil
		end
	end)
end

return Pad
