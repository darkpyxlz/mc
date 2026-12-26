--!strict
-- A short flight over the island to the rocket, so that new players know what all of this is for.

local UserInputService = game:GetService("UserInputService")
local Workspace = game:GetService("Workspace")

local Places = require("@game/ReplicatedStorage/Shared/Places")
local Audio = require("./Audio")
local Build = require("./Build")
local Scene = require("./Scene")
local State = require("./State")
local Hud = require("./UI/Hud")
local Kit = require("./UI/Kit")
local Toasts = require("./UI/Toasts")
local Windows = require("./UI/Windows")

local Tour = {}

local GO, STAY, BACK = 1.9, 3, 1.1 -- seconds: flying there, around the rocket, and back

local function ease(k: number): number
	local t = math.clamp(k, 0, 1)
	return t * t * (3 - 2 * t)
end

local function play()
	local planet = State.planet()
	local pad = Places.plot(State.plot) * CFrame.new(0, 0, Places.PAD_Z)
	local tall = planet.rocket.height
	local from = Workspace.CurrentCamera.CFrame
	local fov = Workspace.CurrentCamera.FieldOfView
	local middle = (pad * CFrame.new(0, tall * 0.5, 0)).Position

	local function around(t: number): Vector3
		return (pad * CFrame.Angles(0, 0.55 - t * 0.28, 0) * CFrame.new(0, 13 + t * 3, tall * 1.55 - t * 2)).Position
	end
	-- from the player over the factory to the first place at the rocket
	local function way(k: number): CFrame
		local there = around(0)
		local top = from.Position:Lerp(there, 0.5) + Vector3.new(0, 46, 0)
		local eye = from.Position:Lerp(top, k):Lerp(top:Lerp(there, k), k)
		return CFrame.lookAt(eye, (from.Position + from.LookVector * 60):Lerp(middle, math.min(1, k * 1.4)))
	end

	Scene.clear(true)
	local open, bar = Kit.cinema(96)
	Kit.title(`Your goal: build the {planet.rocket.name} and fly to the next planet!`, 26, {
		Size = UDim2.new(1, -40, 0, 34), Position = UDim2.fromOffset(20, 18), TextColor3 = 0xFFE88A, TextWrapped = true, Parent = bar,
	})
	Kit.text(if State.touch then "Tap to go on" elseif State.gamepad then "Press A to go on" else "Click to go on", 14, { Size = UDim2.new(1, 0, 0, 18), Position = UDim2.fromOffset(0, 58), Parent = bar })
	Audio.play("whoosh")

	local skipped = false
	local skip = UserInputService.InputBegan:Connect(function(input: InputObject)
		local kind = input.UserInputType
		if kind == Enum.UserInputType.MouseButton1 or kind == Enum.UserInputType.Touch or input.KeyCode == Enum.KeyCode.ButtonA then
			skipped = true
		end
	end)
	local release = Scene.film(function(t: number): (CFrame, number)
		if t < GO then
			return way(ease(t / GO)), fov
		elseif t < GO + STAY then
			return CFrame.lookAt(around(t - GO), middle), fov
		end
		local k = ease((t - GO - STAY) / BACK)
		return CFrame.lookAt(around(STAY), middle):Lerp(from, k), fov
	end)
	local waited = 0
	while waited < GO + STAY + BACK and not (skipped and waited > 0.5) do
		waited += task.wait()
	end
	skip:Disconnect()
	release()
	open()
	Scene.clear(false)
end

-- Plays the tour as soon as the player has a quiet moment.
function Tour.rocket()
	task.spawn(function()
		repeat
			task.wait(0.5)
		until not Build.open and not Windows.current and Hud.visible() and not Toasts.busy()
		play()
	end)
end

return Tour
