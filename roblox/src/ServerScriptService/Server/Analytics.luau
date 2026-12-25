--!strict
-- Sends anonymous numbers to your Roblox dashboard (Creator Hub > Analytics), so you can see
-- where players stop playing and what they spend Flux on. Does nothing in Studio.

local AnalyticsService = game:GetService("AnalyticsService")
local RunService = game:GetService("RunService")

local Analytics = {}

local on = not RunService:IsStudio()

local function send(callback: () -> ())
	if on then
		task.spawn(function()
			pcall(callback)
		end)
	end
end

-- a step of the first planet's quest line
function Analytics.onboarding(player: Player, step: number, name: string)
	if step <= 100 then
		send(function()
			AnalyticsService:LogOnboardingFunnelStepEvent(player, step, name)
		end)
	end
end

function Analytics.flux(player: Player, change: number, balance: number, how: string, what: string)
	if change == 0 then
		return
	end
	send(function()
		AnalyticsService:LogEconomyEvent(
			player,
			if change > 0 then Enum.AnalyticsEconomyFlowType.Source else Enum.AnalyticsEconomyFlowType.Sink,
			"Flux",
			math.abs(change),
			math.max(0, balance),
			how,
			what
		)
	end)
end

function Analytics.launch(player: Player, planet: number, name: string)
	send(function()
		AnalyticsService:LogProgressionCompleteEvent(player, "Planets", planet, name)
	end)
end

function Analytics.count(player: Player, name: string, value: number?)
	send(function()
		AnalyticsService:LogCustomEvent(player, name, value or 1)
	end)
end

return Analytics
