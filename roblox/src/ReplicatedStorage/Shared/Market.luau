--!strict
-- Goods of the day: three things that sell for more on this planet until midnight (UTC).
-- One cheap, one in the middle and one valuable, so there is something for every factory.
-- Everybody gets the same three, so players can talk about them.

local Calendar = require("./Calendar")
local Items = require("./Items")
local Planets = require("./Planets")
local Recipes = require("./Recipes")

local Market = {}

Market.BONUS = 1.5

-- planet number -> everything solid that can be made there, cheapest first
Market.pools = {} :: { { string } }

for index, planet in Planets.list do
	local have: { [string]: boolean } = {}
	for _, patch in planet.patches do
		have[patch.ore] = true
	end
	local pool = {}
	-- recipes are listed so that ingredients always come first
	for _, recipe in Recipes.list do
		local possible = true
		for item in recipe.input do
			possible = possible and have[item] == true
		end
		if possible then
			have[recipe.main] = true
			if not Items.byId[recipe.main].fluid then
				table.insert(pool, recipe.main)
			end
		end
	end
	table.sort(pool, function(a: string, b: string): boolean
		return Items.byId[a].price < Items.byId[b].price
	end)
	Market.pools[index] = pool
end

function Market.goods(planet: number, day: number): { string }
	local pool = Market.pools[planet]
	local roll = Calendar.dice(day * 5 + planet)
	local out = {}
	local from = 0
	for part = 1, 3 do
		local to = #pool * part // 3
		table.insert(out, pool[from + roll(to - from)])
		from = to
	end
	return out
end

-- what the price of this item is multiplied by today
function Market.mult(item: string, planet: number, day: number): number
	return if table.find(Market.goods(planet, day), item) then Market.BONUS else 1
end

return Market
