--!strict
-- The leaderboards on the plaza, shared by every server: three with the best players of all
-- time, and one for helping with the Nova that starts again every Monday.

local DataStoreService = game:GetService("DataStoreService")
local UserService = game:GetService("UserService")

local Calendar = require("@game/ReplicatedStorage/Shared/Calendar")
local Config = require("@game/ReplicatedStorage/Shared/Config")
local Store = require("@game/ServerScriptService/Server/Store")

local Boards = {}

export type Row = { id: number, name: string, value: number }

local SIZE = 25
local REFRESH = 150

local KINDS = { "earned", "launches", "cores", "nova" }

local stores: { [string]: OrderedDataStore } = {}
local sent: { [string]: number } = {} -- "kind_userId" -> last value written
local names: { [number]: string } = {}

Boards.rows = { earned = {}, launches = {}, cores = {}, nova = {} } :: { [string]: { Row } }

local week = 0

local function thisWeek(): number
	return Calendar.week(Calendar.day(os.time()))
end

local function open(kind: string)
	if Store.online then
		pcall(function()
			local name = if kind == "nova" then `nova_{week}` else kind
			stores[kind] = DataStoreService:GetOrderedDataStore(`{Config.DATA_STORE}_{name}`)
		end)
	end
end

-- the weekly board is a new one every week
local function openWeek()
	if week ~= thisWeek() then
		week = thisWeek()
		Boards.rows.nova = {}
		open("nova")
	end
end

for _, kind in KINDS do
	if kind == "nova" then
		openWeek()
	else
		open(kind)
	end
end

-- Credits grow past what a leaderboard can store, so it keeps their logarithm.
local function pack(kind: string, value: number): number
	if kind == "earned" then
		return math.floor(math.log10(math.max(1, value)) * 1e9)
	end
	return math.floor(value)
end

local function unpackValue(kind: string, value: number): number
	if kind == "earned" then
		return 10 ^ (value / 1e9)
	end
	return value
end

function Boards.submit(userId: number, profile: any)
	if userId <= 0 then
		return
	end
	openWeek()
	local values: { [string]: number } = {
		earned = profile.stats.earned,
		launches = profile.stats.launches,
		cores = profile.coresEver,
		nova = if profile.helped.week == week then profile.helped.n else 0,
	}
	for kind, value in values do
		local packed = pack(kind, value)
		local key = if kind == "nova" then `nova{week}_{userId}` else `{kind}_{userId}`
		if stores[kind] and packed > 0 and sent[key] ~= packed then
			sent[key] = packed
			local ok = pcall(function()
				stores[kind]:SetAsync(tostring(userId), packed)
			end)
			if not ok then
				sent[key] = -1
			end
		end
	end
end

local function learnNames(ids: { number })
	local missing = {}
	for _, id in ids do
		if not names[id] and id > 0 then
			table.insert(missing, id)
		end
	end
	if #missing == 0 then
		return
	end
	pcall(function()
		for _, info in UserService:GetUserInfosByUserIdsAsync(missing) do
			names[info.Id] = info.DisplayName
		end
	end)
end

local function refresh(kind: string)
	local store = stores[kind]
	if not store then
		return
	end
	local ok, page = pcall(function(): any
		return store:GetSortedAsync(false, SIZE):GetCurrentPage()
	end)
	if not ok or type(page) ~= "table" then
		return
	end
	local ids = {}
	for _, entry in page do
		table.insert(ids, tonumber(entry.key) or 0)
	end
	learnNames(ids)
	local rows: { Row } = {}
	for i, entry in page do
		table.insert(rows, { id = ids[i], name = names[ids[i]] or "Engineer", value = unpackValue(kind, entry.value) })
	end
	Boards.rows[kind] = rows
end

-- Keeps the boards fresh. changed() runs after every update.
function Boards.start(changed: () -> ())
	if not next(stores) then
		return
	end
	task.spawn(function()
		task.wait(5)
		while true do
			openWeek()
			for _, kind in KINDS do
				refresh(kind)
			end
			changed()
			task.wait(REFRESH)
		end
	end)
end

return Boards
