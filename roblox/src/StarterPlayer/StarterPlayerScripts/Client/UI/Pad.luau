--!strict
-- Playing with a controller: a crosshair, a list of what the buttons do, and ways into the menus.

local GuiService = game:GetService("GuiService")
local UserInputService = game:GetService("UserInputService")

local Build = require("../Build")
local State = require("../State")
local BuildBar = require("./BuildBar")
local Hud = require("./Hud")
local Kit = require("./Kit")
local Windows = require("./Windows")

local C = Kit.colors
local K = Enum.KeyCode
local new = Kit.new

local Pad = {}

-- The buttons, then the words. The most important ones come first: small screens show five.
type Hint = { any }

local WALK: { Hint } = {
	{ K.ButtonR2, "Mine or open" }, { K.ButtonY, "Build" }, { K.ButtonX, "Surge" }, { K.DPadDown, "Menu" },
}
local MENU: { Hint } = { { K.ButtonA, "Choose" }, { K.ButtonB, "Back" } }
local PICK: { Hint } = {
	{ K.ButtonL1, K.ButtonR1, "Choose building" }, { K.ButtonL2, K.ButtonR2, "Other kind" }, { K.ButtonA, "Change this one" }, { K.ButtonY, "Delete" }, { K.ButtonB, "Done" },
	{ K.DPadRight, "Copy this one" }, { K.DPadUp, K.DPadDown, "Level" }, { K.DPadLeft, "Undo" }, { K.ButtonL3, "Tools" },
}
local PLACE: { Hint } = {
	{ K.ButtonA, "Place" }, { K.ButtonX, "Rotate" }, { K.ButtonL1, K.ButtonR1, "Choose building" }, { K.ButtonL2, K.ButtonR2, "Other kind" }, { K.ButtonB, "Put away" },
	{ K.DPadUp, K.DPadDown, "Level" }, { K.DPadLeft, "Undo" },
}
local MARK: { Hint } = { { K.ButtonA, "Hold and move" }, { K.DPadUp, K.DPadDown, "Level" }, { K.ButtonB, "Back" } }
local MARKED: { Hint } = { { K.ButtonL3, "Move, copy, upgrade" }, { K.ButtonY, "Delete" }, { K.ButtonB, "Back" } }

local function hints(): { Hint }
	if Windows.current or GuiService.SelectedObject then
		return MENU
	elseif not Build.open then
		return WALK
	elseif Build.tool == "pick" then
		return PICK
	elseif Build.tool == "area" and next(Build.selected) then
		return MARKED
	elseif Build.tool == "delete" or Build.tool == "area" then
		return MARK
	end
	return PLACE
end

local function crosshair(): any
	local layer = Kit.screen("Crosshair", 7)
	local ring = new("Frame", {
		Name = "Ring", AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = UDim2.fromOffset(20, 20), BackgroundTransparency = 1, _corner = 10,
		_stroke = { 0xFFFFFF, 2, 0.15 }, Visible = false, Parent = layer,
	})
	new("Frame", {
		Name = "Dot", AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = UDim2.fromOffset(5, 5), BackgroundColor3 = 0xFFFFFF, _corner = 3,
		_stroke = { C.dark, 1.5, 0.3 }, Parent = ring,
	})
	return ring
end

function Pad.start()
	local ring = crosshair()
	local layer = Kit.screen("Pad", 25)
	local list = new("Frame", {
		Name = "Hints", AnchorPoint = Vector2.new(1, 1), Position = UDim2.new(1, -10, 1, -10), Size = UDim2.fromOffset(190, 270), BackgroundTransparency = 1, Visible = false,
		_list = { "y", 2, "right", "bottom" }, Parent = layer,
	})
	local shown: { Hint }? = nil
	local function draw(rows: { Hint })
		shown = rows
		for _, child in list:GetChildren() do
			if child:IsA("Frame") then
				child:Destroy()
			end
		end
		local most = if Kit.height > 640 then #rows else 5
		local tall = if math.min(most, #rows) > 7 then 21 else 25
		for i, row in rows do
			if i > most then
				break
			end
			local line = new("Frame", {
				Name = "Hint", AutomaticSize = Enum.AutomaticSize.X, Size = UDim2.fromOffset(0, tall), BackgroundColor3 = C.dark, BackgroundTransparency = 0.4, _corner = 12,
				_pad = { 6, 0 }, _list = { "x", 4, "left", "center" }, LayoutOrder = i, Parent = list,
			})
			for n = 1, #row - 1 do
				new("ImageLabel", { Image = UserInputService:GetImageForKeyCode(row[n]), Size = UDim2.fromOffset(20, 20), BackgroundTransparency = 1, LayoutOrder = n, Parent = line })
			end
			Kit.text(row[#row], 14, { AutomaticSize = Enum.AutomaticSize.X, Size = UDim2.fromOffset(0, 20), TextWrapped = false, TextColor3 = Color3.new(1, 1, 1), LayoutOrder = 9, Parent = line })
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
				if not Kit.shows(GuiService.SelectedObject) then
					GuiService.SelectedObject = nil
				end
				Windows.select()
			end
			task.wait(0.12)
		end
	end)

	UserInputService.InputBegan:Connect(function(input: InputObject, taken: boolean)
		if not State.gamepad or Windows.current or not Hud.visible() then
			return
		end
		local key = input.KeyCode
		if key == K.ButtonB and GuiService.SelectedObject then
			-- a moment later, so that nobody else thinks the button was meant for them
			task.defer(function()
				GuiService.SelectedObject = nil
			end)
		elseif taken or GuiService.SelectedObject then
			return
		elseif not Build.open and (key == K.DPadDown or key == K.DPadUp or key == K.DPadLeft or key == K.DPadRight) then
			GuiService:Select(Hud.menu)
		end
	end)
	Build.onTools = function()
		GuiService:Select(if BuildBar.picked.Visible then BuildBar.picked else BuildBar.tools)
	end
	-- choosing a tool ends the visit to the buttons
	local was = ""
	table.insert(Build.onChange, function()
		local now = `{Build.open} {Build.tool}`
		if now ~= was then
			was = now
			if State.gamepad and not Windows.current then
				GuiService.SelectedObject = nil
			end
		end
	end)
end

return Pad
