--!strict
-- Remembers who invited new players, so that the friend gets a present too, even when they
-- are on another server or not playing at that moment.

local DataStoreService = game:GetService("DataStoreService")

local Config = require("@game/ReplicatedStorage/Shared/Config")
local Store = require("@game/ServerScriptService/Server/Store")

local Invites = {}

local store: DataStore? = nil
if Store.online then
	pcall(function()
		store = DataStoreService:GetDataStore(`{Config.DATA_STORE}_invites`)
	end)
end

-- One more new player came through an invite of this player.
function Invites.add(userId: number)
	if store then
		pcall(function()
			(store :: DataStore):UpdateAsync(tostring(userId), function(old: any): (any, any)
				return (tonumber(old) or 0) + 1, { userId }
			end)
		end)
	end
end

-- How many are waiting to be rewarded. They count only once.
function Invites.take(userId: number): number
	local waiting = 0
	if store and userId > 0 then
		local ok = pcall(function()
			(store :: DataStore):UpdateAsync(tostring(userId), function(old: any): (any, any)
				waiting = tonumber(old) or 0
				if waiting <= 0 then
					return nil, nil -- nothing to write
				end
				return 0, { userId }
			end)
		end)
		if not ok then
			return 0
		end
	end
	return waiting
end

return Invites
