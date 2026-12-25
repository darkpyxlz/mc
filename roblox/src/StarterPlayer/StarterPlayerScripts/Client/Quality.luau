--!strict
-- How much detail to draw. "Auto" picks a level for the device and steps down when the
-- game runs slowly.

local Lighting = game:GetService("Lighting")
local RunService = game:GetService("RunService")

local State = require("./State")
local FactoryView = require("./World/FactoryView")
local Flow = require("./World/Flow")
local Particles = require("./World/Particles")

local Quality = {}

Quality.level = 2 -- 0 low, 1 medium, 2 high

local AUTO = 3
local LEVELS = {
	[0] = { particles = 0.3, items = 130, moving = 70, perFrame = 6, lights = 0, shadows = false },
	[1] = { particles = 0.65, items = 280, moving = 170, perFrame = 10, lights = 8, shadows = true },
	[2] = { particles = 1, items = 420, moving = 260, perFrame = 14, lights = 24, shadows = true },
}

local auto = 2 -- what Auto uses at the moment

local function apply()
	local choice = State.setting("quality", AUTO)
	Quality.level = if choice >= AUTO then auto else math.floor(choice)
	local row = LEVELS[Quality.level]
	Particles.setAmount(row.particles)
	Flow.cap = row.items
	FactoryView.moving = row.moving
	FactoryView.perFrame = row.perFrame
	FactoryView.lights = row.lights
	Lighting.GlobalShadows = row.shadows
end

function Quality.start()
	auto = if State.touch then 1 else 2
	apply()
	State.on({ "settings" }, apply)

	local clock, frames, slow = 0, 0, 0
	local settling = 12 -- seconds to ignore after joining
	RunService.RenderStepped:Connect(function(dt: number)
		clock += dt
		frames += 1
		if clock < 1 then
			return
		end
		local fps = frames / clock
		clock, frames = 0, 0
		if settling > 0 then
			settling -= 1
		elseif auto > 0 and State.setting("quality", AUTO) >= AUTO then
			slow = if fps < 34 then slow + 1 else math.max(0, slow - 1)
			if slow >= 6 then
				slow = 0
				settling = 5
				auto -= 1
				apply()
			end
		end
	end)
end

return Quality
