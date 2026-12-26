--!strict
-- Optional: a Roblox notification when a scout ship is back, for players who left the game.
--
-- Off until Config.NOTIFY_SCOUT has the ID of a notification text (SETUP.md has the steps).
-- Roblox only sends these to players of 13 and older who asked for them, and at most one a
-- day. A notification is only planned when somebody leaves with a ship on its way, and it is
-- called off when they come back earlier.

local HttpService = game:GetService("HttpService")
local RunService = game:GetService("RunService")

local Config = require("@game/ReplicatedStorage/Shared/Config")

local Notify = {}

local ADDRESS = "https://apis.roblox.com/cloud/v2/"
local MIN_SECONDS = 15 * 60 -- a trip that ends sooner is not worth a message

Notify.on = Config.NOTIFY_SCOUT ~= "" and game.GameId > 0 and not RunService:IsStudio()

local warned = false

local function request(method: string, path: string, body: any?): any
	local ok, result: any = pcall(function(): any
		return HttpService:RequestAsync({
			Url = ADDRESS .. path,
			Method = method :: any,
			Headers = {
				["x-api-key"] = HttpService:GetSecret("API_KEY") :: any,
				["Content-Type"] = "application/json",
			},
			Body = if body then HttpService:JSONEncode(body) else nil,
		})
	end)
	if not ok or not result.Success then
		if not warned then
			warned = true
			warn(`[Notify] {if ok then `HTTP {result.StatusCode}` else tostring(result)}`)
		end
		return nil
	end
	local decoded, answer = pcall(function(): any
		return HttpService:JSONDecode(result.Body)
	end)
	return if decoded then answer else nil
end

-- When should somebody who leaves now hear from us? nil = not at all
function Notify.moment(profile: any, now: number): number?
	local first: number? = nil
	for _, ship in profile.scouts do
		if ship.back >= now + MIN_SECONDS and (not first or ship.back < first) then
			first = ship.back
		end
	end
	return first
end

-- Plans the message. Yields.
function Notify.plan(userId: number, at: number)
	if not Notify.on or userId <= 0 then
		return
	end
	request("POST", `users/{userId}/notifications`, {
		source = { universe = `universes/{game.GameId}` },
		payload = {
			messageId = Config.NOTIFY_SCOUT,
			type = "MOMENT",
			scheduleTime = DateTime.fromUnixTimestamp(at):ToIsoDate(),
			joinExperience = { launchData = "scout" },
			analyticsData = { category = "Scout back" },
		},
	})
end

-- Calls off what was planned: the player is here. Yields.
function Notify.cancel(userId: number)
	if not Notify.on or userId <= 0 then
		return
	end
	local filter = `universe=="universes/{game.GameId}"&&user=="users/{userId}"&&state==Scheduled`
	local page = request("GET", `notifications?filter={HttpService:UrlEncode(filter)}`)
	for _, notification in if page then page.notifications or {} else {} do
		request("POST", `notifications/{notification.id}:cancel`)
	end
end

return Notify
