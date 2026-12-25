--!strict
-- Numbers and times as short text.

local Format = {}

local SUFFIX = { "", "K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No", "Dc" }

-- after those come aa, ab, ac ...
local function suffix(step: number): string
	local i = step - #SUFFIX
	return if i < 0 then SUFFIX[step + 1] else string.char(97 + i // 26, 97 + i % 26)
end

-- 1234 -> "1,234"   56789 -> "56.7K"   3.2e9 -> "3.20B"
function Format.short(n: number): string
	if n ~= n or n == math.huge then
		return "♾️"
	end
	local sign = if n < 0 then "-" else ""
	n = math.abs(n)
	if n < 10 and n % 1 > 0.049 then
		return sign .. string.format("%.1f", n)
	end
	if n < 10000 then
		return sign .. Format.commas(math.floor(n))
	end
	local step = math.floor(math.log10(n) / 3 + 1e-9)
	local value = n / 1000 ^ step
	local text = if value >= 100
		then string.format("%d", math.floor(value))
		elseif value >= 10 then string.format("%.1f", math.floor(value * 10) / 10)
		else string.format("%.2f", math.floor(value * 100) / 100)
	return sign .. text .. suffix(step)
end

function Format.commas(n: number): string
	local text = string.format("%d", n)
	local left, digits = string.match(text, "^(%-?)(%d+)$")
	if not digits then
		return text
	end
	local out = string.reverse((string.gsub(string.reverse(digits), "(%d%d%d)", "%1,")))
	out = string.gsub(out, "^,", "")
	return (left or "") .. out
end

function Format.credits(n: number): string
	return "$" .. Format.short(n)
end

-- 75 -> "1:15"   3700 -> "1h 01m"
function Format.time(seconds: number): string
	seconds = math.max(0, math.ceil(seconds))
	if seconds >= 3600 then
		return string.format("%dh %02dm", seconds // 3600, seconds % 3600 // 60)
	end
	return string.format("%d:%02d", seconds // 60, seconds % 60)
end

function Format.percent(n: number): string
	return string.format("%d%%", math.floor(n * 100 + 0.5))
end

return Format
