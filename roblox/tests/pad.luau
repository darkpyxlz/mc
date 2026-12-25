--!nocheck
-- The hands of a person with a controller. The D-pad walks from button to button, the left stick
-- moves the view, and whatever the crosshair is on gets mined, built or opened.
local Engine = require("./engine/engine")
local V2, V3, Enum = Engine.Vector2, Engine.Vector3, Engine.Enum

local CLIENT = "src/StarterPlayer/StarterPlayerScripts/Client/"
local WAYS = {
	{ key = "DPadUp", side = "Up", x = 0, y = -1 }, { key = "DPadDown", side = "Down", x = 0, y = 1 },
	{ key = "DPadLeft", side = "Left", x = -1, y = 0 }, { key = "DPadRight", side = "Right", x = 1, y = 0 },
}

-- replaces what a mouse or finger does in a hand
return function(client, hand)
	local uis, gui = client.service("UserInputService"), client.service("GuiService")
	local camera = client.camera
	local Build = client.require(CLIENT .. "Build.luau")
	local BuildBar = client.require(CLIENT .. "UI/BuildBar.luau")
	local Windows = client.require(CLIENT .. "UI/Windows.luau")

	-- Roblox's own camera uses some buttons as well
	client.service("ContextActionService"):BindAction("camera", function()
		return Enum.ContextActionResult.Sink
	end, false, Enum.KeyCode.DPadLeft, Enum.KeyCode.DPadRight, Enum.KeyCode.ButtonL3, Enum.KeyCode.ButtonR3)

	local function problem(text)
		table.insert(hand.problems, text)
	end
	local function selected()
		local at = gui.SelectedObject
		if at and not Engine.rect(at) then
			gui.SelectedObject = nil -- gone or hidden
			at = nil
		end
		return at
	end

	-- the button Roblox goes to from here: the nearest one in that direction
	local function nextTo(list, from, way)
		local inside = nil
		local up = from.Parent
		while up and not inside do
			if up:IsA("GuiObject") and up.SelectionGroup and up["SelectionBehavior" .. way.side] == Enum.SelectionBehavior.Stop then
				inside = up
			end
			up = up.Parent
		end
		local a = list[from]
		local best, least = nil, math.huge
		for button, r in list do
			if button ~= from and button.Selectable and (not inside or button:IsDescendantOf(inside)) then
				local dx, dy = r.x + r.w / 2 - a.x - a.w / 2, r.y + r.h / 2 - a.y - a.h / 2
				local along = dx * way.x + dy * way.y
				local far = along + 2 * (math.abs(dx * way.y) + math.abs(dy * way.x))
				if along > 3 and far < least then
					best, least = button, far
				end
			end
		end
		return best
	end
	-- which way to press to get from one button to another
	local function route(from, to)
		local list = Engine.buttons(client)
		if not list[from] or not list[to] then
			return nil
		end
		local came = { [from] = { way = nil, before = nil } }
		local open = { from }
		while #open > 0 and not came[to] do
			local at = table.remove(open, 1)
			for _, way in WAYS do
				local there = nextTo(list, at, way)
				if there and not came[there] then
					came[there] = { way = way, before = at }
					table.insert(open, there)
				end
			end
		end
		if not came[to] then
			return nil
		end
		local ways = {}
		local at = to
		while came[at].way do
			table.insert(ways, 1, came[at].way)
			at = came[at].before
		end
		return ways
	end

	function hand.padDown(name)
		local press = { UserInputType = Enum.UserInputType.Gamepad1, KeyCode = Enum.KeyCode[name], UserInputState = Enum.UserInputState.Begin, Position = V3.new(0, 0, 0), Delta = V3.new(0, 0, 0) }
		local at = selected()
		local taken = false
		client.keys[press.KeyCode] = true
		if at then
			taken = name == "ButtonA"
			for _, way in WAYS do
				if way.key == name then
					taken = true
					local there = nextTo(Engine.buttons(client), at, way)
					if there then
						Engine.reveal(there)
						gui.SelectedObject = there
						Engine.fire(at, "SelectionLost")
						Engine.fire(there, "SelectionGained")
					end
				end
			end
		end
		if not taken then
			taken = Engine.act(client, Enum.UserInputState.Begin, press)
		end
		Engine.fire(uis, "InputBegan", press, taken)
		hand.wait(0.04)
		return { press = press, at = at, taken = taken }
	end
	function hand.padUp(finger)
		client.keys[finger.press.KeyCode] = nil
		Engine.act(client, Enum.UserInputState.End, finger.press)
		Engine.fire(uis, "InputEnded", finger.press, finger.taken)
		if finger.at and finger.press.KeyCode == Enum.KeyCode.ButtonA and selected() == finger.at then
			Engine.fire(finger.at, "Activated", finger.press, 1)
		end
		hand.wait(0.2)
	end
	function hand.pad(name)
		hand.padUp(hand.padDown(name))
	end

	-- moves the view with the stick until the crosshair is on a place
	function hand.aim(spot)
		if selected() then
			hand.pad("ButtonB") -- back from the buttons to the island
		end
		local middle = camera.ViewportSize / 2
		for _ = 1, 6 do
			for _ = 1, 150 do
				local p = camera:WorldToViewportPoint(spot)
				local dx, dy = p.X - middle.X, p.Y - middle.Y
				local far = math.sqrt(dx * dx + dy * dy)
				if far < 5 then
					break
				end
				local push = math.clamp(math.sqrt(far / 260), 0.2, 1)
				client.sticks = { Thumbstick1 = V2.new(dx / far * push, -dy / far * push) }
				Engine.step(1 / 30)
			end
			client.sticks = {}
			hand.wait(0.35)
			local p = camera:WorldToViewportPoint(spot)
			if (V2.new(p.X, p.Y) - middle).Magnitude < 7 then
				return true
			end
		end
		problem("the crosshair does not get there")
		return false
	end
	function hand.tapCell(x, z, level)
		hand.aim(hand.cell(x, z, level))
		hand.pad("ButtonA")
		hand.wait(0.3)
	end
	function hand.dragCells(x0, z0, x1, z1, level)
		hand.aim(hand.cell(x0, z0, level))
		local finger = hand.padDown("ButtonA")
		hand.aim(hand.cell(x1, z1, level))
		hand.padUp(finger)
		hand.wait(0.3)
	end

	function hand.press(button, name)
		if not button then
			problem(`there is no button {name or "?"}`)
			return
		end
		if button.Name == "Close" then
			hand.pad("ButtonB")
			return
		end
		local building = Build.open and not Windows.current
		if building then
			if selected() then
				hand.pad("ButtonB")
			end
			-- buildings are chosen with the shoulder buttons
			local function step(key, done)
				for _ = 1, 12 do
					if done() then
						return
					end
					hand.pad(key)
				end
				problem(`{key} never gets to {name}`)
			end
			for category, tab in BuildBar.tabs do
				if tab.root == button then
					return step("ButtonR2", function()
						return BuildBar.category == category
					end)
				end
			end
			for id, card in BuildBar.cards do
				if card == button then
					return step("ButtonR1", function()
						return Build.what and Build.what.t == id
					end)
				end
			end
		end
		if not selected() then
			hand.pad(if building then "ButtonL3" else "DPadDown")
		end
		local at = selected()
		if not at then
			problem(`nothing is selected, so {name or button.Name} cannot be reached`)
			return
		end
		local ways = route(at, button)
		if not ways then
			problem(`{name or button.Name} cannot be reached from {at:GetFullName()}`)
			return
		end
		for _, way in ways do
			hand.pad(way.key)
		end
		if selected() ~= button then
			problem(`on the way to {name or button.Name} the selection went to {selected() and selected():GetFullName() or "nothing"}`)
			return
		end
		hand.pad("ButtonA")
	end
end
