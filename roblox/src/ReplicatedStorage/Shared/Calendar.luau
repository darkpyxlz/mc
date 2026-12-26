--!strict
-- Days, weeks and voyages. Everybody in the world shares the same calendar (UTC), so the
-- server and the client can both work out what today brings without asking anyone.

local Calendar = {}

Calendar.DAY = 86400
Calendar.VOYAGE_DAYS = 28

function Calendar.day(now: number): number
	return now // Calendar.DAY
end

-- weeks start on Monday (day 4 was the first Monday)
function Calendar.week(day: number): number
	return (day - 4) // 7
end

-- a voyage lasts four weeks and starts on a Monday
function Calendar.voyage(day: number): number
	return (day - 4) // Calendar.VOYAGE_DAYS
end

-- days since the voyage began: 0 to 27
function Calendar.voyageDay(day: number): number
	return (day - 4) % Calendar.VOYAGE_DAYS
end

-- seconds until the next day, week or voyage
function Calendar.leftToday(now: number): number
	return Calendar.DAY - now % Calendar.DAY
end

function Calendar.leftThisWeek(now: number): number
	return Calendar.leftToday(now) + (6 - (Calendar.day(now) - 4) % 7) * Calendar.DAY
end

function Calendar.leftThisVoyage(now: number): number
	return Calendar.leftToday(now) + (Calendar.VOYAGE_DAYS - 1 - Calendar.voyageDay(Calendar.day(now))) * Calendar.DAY
end

-- A small dice that always rolls the same numbers for the same seed.
-- Returns whole numbers from 1 to n.
function Calendar.dice(seed: number): (n: number) -> number
	local state = seed * 7919 % 2147483646 + 1
	local function roll(n: number): number
		state = state * 48271 % 2147483647
		return math.floor(state / 2147483647 * n) + 1
	end
	-- neighbouring days would start almost the same
	for _ = 1, 3 do
		roll(2)
	end
	return roll
end

-- 90000 -> "1 day"   7300 -> "2 h"   600 -> "10 min"
function Calendar.short(seconds: number): string
	if seconds >= 2 * Calendar.DAY then
		return `{seconds // Calendar.DAY} days`
	elseif seconds >= Calendar.DAY then
		return "1 day"
	elseif seconds >= 3600 then
		return `{seconds // 3600} h`
	end
	return `{math.max(1, seconds // 60)} min`
end

return Calendar
