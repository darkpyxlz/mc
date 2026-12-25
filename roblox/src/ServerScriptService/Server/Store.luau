--!strict
-- Saving and loading. Every saved factory carries a lock that says which server has it open,
-- so two servers can never overwrite each other (that is how items get duplicated or lost).

local DataStoreService = game:GetService("DataStoreService")
local MessagingService = game:GetService("MessagingService")
local RunService = game:GetService("RunService")

local Config = require("@game/ReplicatedStorage/Shared/Config")

local Store = {}

type Lock = { job: string, at: number }
type Saved = { profile: any?, lock: Lock? }

local JOB = if game.JobId ~= "" then game.JobId else "studio"
local TOPIC = "StarliftRelease"
local LOCK_WAIT = 4 -- seconds between tries while another server is still saving
local LOCK_TRIES = 6 -- after this many tries that server must have crashed
local STALE = 600 -- a lock this old is ignored straight away

local store: DataStore? = nil
Store.online = false

-- Studio can only save when the game is published and API access is switched on.
do
	local ok, result = pcall(function(): DataStore
		return DataStoreService:GetDataStore(Config.DATA_STORE)
	end)
	if ok and not (RunService:IsStudio() and game.PlaceId == 0) then
		store = result
		Store.online = true
	end
end

local function keyOf(userId: number): string
	return `player_{userId}`
end

-- Opens a player's save. Returns the profile (nil for a new player) and "ok",
-- or nil and "offline" (Studio without saving) or "failed".
-- alive() is asked between tries so we stop when the player leaves.
function Store.load(userId: number, alive: () -> boolean): (any?, string)
	if not store then
		return nil, "offline"
	end
	local lockedTries, errors = 0, 0
	while alive() do
		local locked: Lock? = nil
		local opened: Saved? = nil
		local force = lockedTries >= LOCK_TRIES
		local ok, problem = pcall(function()
			(store :: DataStore):UpdateAsync(keyOf(userId), function(old: any): (any, any)
				local saved: Saved = old or {}
				local lock = saved.lock
				locked, opened = nil, nil
				if lock and lock.job ~= JOB and os.time() - lock.at < STALE and not force then
					locked = lock
					return nil, nil -- leave it alone
				end
				saved.lock = { job = JOB, at = os.time() }
				opened = saved
				return saved, { userId }
			end)
		end)
		if ok and opened then
			return (opened :: Saved).profile, "ok"
		elseif ok and locked then
			-- ask the other server to save and let go, then try again
			if lockedTries == 0 then
				task.spawn(function()
					pcall(function()
						MessagingService:PublishAsync(TOPIC, { id = userId, job = (locked :: any).job })
					end)
				end)
			end
			lockedTries += 1
			task.wait(LOCK_WAIT)
		else
			errors += 1
			warn(`[Store] could not load {userId}: {problem}`)
			if RunService:IsStudio() then
				Store.online = false
				return nil, "offline"
			elseif errors >= 6 then
				return nil, "failed"
			end
			task.wait(2 * errors)
		end
	end
	return nil, "left"
end

-- Saves a profile. release = true lets go of the lock (the player is leaving).
-- Returns "ok", "lost" (another server owns this save now) or "failed".
function Store.save(userId: number, profile: any, release: boolean): string
	if not store or not Store.online then
		return "ok"
	end
	for try = 1, if release then 5 else 2 do
		local lost = false
		local ok, problem = pcall(function()
			(store :: DataStore):UpdateAsync(keyOf(userId), function(old: any): (any, any)
				local lock = old and old.lock
				if lock and lock.job ~= JOB then
					lost = true
					return nil, nil
				end
				lost = false
				return { profile = profile, lock = if release then nil else { job = JOB, at = os.time() } }, { userId }
			end)
		end)
		if ok then
			return if lost then "lost" else "ok"
		end
		warn(`[Store] could not save {userId} (try {try}): {problem}`)
		task.wait(1.5 * try)
	end
	return "failed"
end

-- Calls back when another server wants a save that this server has open.
function Store.onRelease(callback: (userId: number) -> ())
	if not Store.online then
		return
	end
	task.spawn(function()
		for try = 1, 5 do
			local ok = pcall(function()
				MessagingService:SubscribeAsync(TOPIC, function(message: any)
					local data = message.Data
					if type(data) == "table" and data.job == JOB and type(data.id) == "number" then
						callback(data.id)
					end
				end)
			end)
			if ok then
				return
			end
			task.wait(10 * try)
		end
	end)
end

return Store
