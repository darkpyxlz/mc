--!nocheck
-- The hand of a person: moves the mouse or fingers of a client in the stand-in engine. A click
-- goes to whatever is on top at that place, so covered buttons and hidden spots are noticed.
local Engine = require("./engine/engine")
local V2, V3, CF, Enum = Engine.Vector2, Engine.Vector3, Engine.CFrame, Engine.Enum
local INSET = 58 -- InputObject positions do not count the bar at the top

local CLIENT = "src/StarterPlayer/StarterPlayerScripts/Client/"

return function(client, touch)
	local uis = client.service("UserInputService")
	local camera = client.camera
	local Places = client.require("src/ReplicatedStorage/Shared/Places.luau")
	local Grid = client.require("src/ReplicatedStorage/Shared/Grid.luau")
	local State = client.require(CLIENT .. "State.luau")
	local hand = { problems = {} }

	function hand.wait(seconds)
		Engine.run(seconds or 0.2, 1 / 30)
	end
	local function input(kind, x, y)
		return {
			UserInputType = Enum.UserInputType[kind], KeyCode = { Name = "Unknown" }, UserInputState = Enum.UserInputState.Begin,
			Position = V3.new(x, y - INSET, 0), Delta = V3.new(0, 0, 0),
		}
	end

	-- presses down at a place of the screen; returns a finger to move and lift
	function hand.down(x, y, button)
		local kind = if touch then "Touch" else button or "MouseButton1"
		if not touch then
			client.mouse = V2.new(x, y)
			hand.wait(0.04)
		end
		local finger = { x = x, y = y, hit = Engine.guiAt(client, x, y), input = input(kind, x, y) }
		if finger.hit then
			Engine.fire(finger.hit, "InputBegan", finger.input)
		end
		Engine.fire(uis, "InputBegan", finger.input, finger.hit ~= nil)
		hand.wait(0.04)
		return finger
	end
	function hand.slide(finger, x, y, steps)
		local x0, y0 = finger.x, finger.y
		for i = 1, steps or 8 do
			local k = i / (steps or 8)
			finger.x, finger.y = x0 + (x - x0) * k, y0 + (y - y0) * k
			if touch then
				finger.input.Position = V3.new(finger.x, finger.y - INSET, 0)
				Engine.fire(uis, "InputChanged", finger.input, finger.hit ~= nil)
			else
				client.mouse = V2.new(finger.x, finger.y)
				Engine.fire(uis, "InputChanged", input("MouseMovement", finger.x, finger.y), false)
			end
			Engine.step(1 / 30)
		end
	end
	function hand.up(finger)
		finger.input.Position = V3.new(finger.x, finger.y - INSET, 0)
		Engine.fire(uis, "InputEnded", finger.input, finger.hit ~= nil)
		if finger.hit and finger.input.UserInputType ~= Enum.UserInputType.MouseButton2 and Engine.guiAt(client, finger.x, finger.y) == finger.hit then
			Engine.fire(finger.hit, "Activated", finger.input, 1)
		end
		hand.wait(0.15)
	end
	function hand.tap(x, y)
		local finger = hand.down(x, y)
		hand.up(finger)
		return finger.hit
	end
	function hand.key(name)
		local press = input("Keyboard", 0, INSET)
		press.KeyCode = Enum.KeyCode[name]
		client.keys[press.KeyCode] = true
		Engine.fire(uis, "InputBegan", press, false)
		hand.wait(0.05)
		client.keys[press.KeyCode] = nil
		Engine.fire(uis, "InputEnded", press, false)
		hand.wait(0.1)
	end

	-- a button of the interface: scrolls to it, then clicks in its middle
	function hand.press(button, name)
		if not button then
			table.insert(hand.problems, `there is no button {name or "?"}`)
			return
		end
		local scroller = button:FindFirstAncestorWhichIsA("ScrollingFrame")
		if scroller then
			local r, s = Engine.rect(button), Engine.rect(scroller)
			local at = scroller.CanvasPosition
			local dx, dy = 0, 0
			if r.y + r.h > s.y + s.h then dy = r.y + r.h - s.y - s.h + 6 elseif r.y < s.y then dy = r.y - s.y - 6 end
			if r.x + r.w > s.x + s.w then dx = r.x + r.w - s.x - s.w + 6 elseif r.x < s.x then dx = r.x - s.x - 6 end
			if dx ~= 0 or dy ~= 0 then
				scroller.CanvasPosition = V2.new(math.max(0, at.X + dx), math.max(0, at.Y + dy))
				hand.wait(0.05)
			end
		end
		local r = Engine.rect(button)
		local x, y = r.x + r.w / 2, r.y + r.h / 2
		local hit = Engine.guiAt(client, x, y)
		if hit ~= button and not (hit and (hit:IsDescendantOf(button) or button:IsDescendantOf(hit))) then
			table.insert(hand.problems, `{name or button.Name} is covered by {hit and hit:GetFullName() or "nothing"} at {math.floor(x)},{math.floor(y)}`)
		end
		hand.tap(x, y)
	end

	-- where a cell of the own island is
	function hand.cell(x, z, level, height)
		local cx, cy, cz = Grid.cellCenter(x, level or 0, z)
		return (Places.plot(State.plot) * CF.new(cx, cy + (height or 0), cz)).Position
	end
	-- the usual view from behind the character
	function hand.walkView()
		local root = client.localPlayer.Character.HumanoidRootPart
		local head = root.Position + V3.new(0, 1.5, 0)
		camera.CFrame = CF.lookAt((root.CFrame * CF.new(0, 6, 12)).Position, head)
	end
	-- a place in the world on the screen, and whether nothing is in front of it
	function hand.see(spot)
		local p, on = camera:WorldToViewportPoint(spot)
		return p.X, p.Y, on and Engine.guiAt(client, p.X, p.Y) == nil
	end
	-- build mode: moves the view until a place can be clicked
	function hand.reveal(spots)
		local view = camera.ViewportSize
		for _ = 1, 80 do
			local dx, dy, fine = 0, 0, true
			for _, spot in spots do
				local x, y, free = hand.see(spot)
				if not free then
					fine = false
					dx += if x < view.X * 0.25 then 1 elseif x > view.X * 0.75 then -1 else 0
					dy += if y < view.Y * 0.2 then 1 elseif y > view.Y * 0.55 then -1 else 0
				end
			end
			if fine then
				return true
			end
			if touch then
				-- two fingers drag the ground
				local a, b = hand.down(view.X * 0.45, view.Y * 0.4), hand.down(view.X * 0.55, view.Y * 0.4)
				hand.slide(a, a.x + dx * 30, a.y + dy * 30, 3)
				hand.slide(b, b.x + dx * 30, b.y + dy * 30, 3)
				hand.up(a)
				hand.up(b)
			else
				local keys = {}
				if dx ~= 0 then table.insert(keys, if dx > 0 then Enum.KeyCode.A else Enum.KeyCode.D) end
				if dy ~= 0 then table.insert(keys, if dy > 0 then Enum.KeyCode.W else Enum.KeyCode.S) end
				for _, key in keys do client.keys[key] = true end
				hand.wait(0.1)
				for _, key in keys do client.keys[key] = nil end
				hand.wait(0.25)
			end
		end
		return false
	end
	function hand.tapCell(x, z, level)
		local spot = hand.cell(x, z, level)
		if not hand.reveal({ spot }) then
			table.insert(hand.problems, `cell {x},{z} cannot be reached on the screen`)
		end
		local px, py = hand.see(spot)
		hand.tap(px, py)
		hand.wait(0.3)
	end
	function hand.dragCells(x0, z0, x1, z1, level)
		local from, to = hand.cell(x0, z0, level), hand.cell(x1, z1, level)
		if not hand.reveal({ from, to }) then
			table.insert(hand.problems, `cells {x0},{z0} and {x1},{z1} cannot be reached on the screen`)
		end
		local px, py = hand.see(from)
		local qx, qy = hand.see(to)
		local finger = hand.down(px, py)
		hand.slide(finger, qx, qy, 10)
		hand.wait(0.1)
		hand.up(finger)
		hand.wait(0.3)
	end
	return hand
end
