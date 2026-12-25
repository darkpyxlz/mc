-- checks the ore layout of every planet: nothing overlaps, everything is inside its ring,
-- and every rocket part and recipe can be made from what is in the ground
local Grid = require("@game/ReplicatedStorage/Shared/Grid")
local Planets = require("@game/ReplicatedStorage/Shared/Planets")
local Items = require("@game/ReplicatedStorage/Shared/Items")
local Recipes = require("@game/ReplicatedStorage/Shared/Recipes")
local bad = 0
local function fail(...) bad += 1 print("FAIL", ...) end
for _, p in Planets.list do
	local seen = {}
	for _, patch in p.patches do
		if patch.ore ~= "vent" and not Items.byId[patch.ore] then fail(p.id, "unknown ore", patch.ore) end
		for dx = 0, patch.w - 1 do for dz = 0, patch.d - 1 do
			local x, z = patch.x + dx, patch.z + dz
			local k = Grid.key(x, 0, z)
			if seen[k] then fail(p.id, "overlap", patch.ore, seen[k], x, z) end
			seen[k] = patch.ore
			if not Grid.inside(patch.land, x, z) then fail(p.id, patch.ore, "outside land", patch.land, x, z) end
			if Grid.isCore(x, z) then fail(p.id, patch.ore, "under core") end
		end end
	end
	-- what can be made on this planet at land 3
	for land = 2, 4 do
		local have = {}
		for _, patch in p.patches do if patch.land <= land then have[patch.ore] = true end end
		local grew = true
		while grew do
			grew = false
			for _, r in Recipes.list do
				if not have[r.main] and r.tier <= p.index then
					local ok = true
					for i in r.input do if not have[i] then ok = false end end
					if ok then have[r.main] = true grew = true end
				end
			end
		end
		local missing = {}
		for _, s in p.rocket.stages do for i in s.items do if not have[i] then table.insert(missing, i) end end end
		print(string.format("%-8s land %d: rocket %s", p.name, land, #missing == 0 and "can be built" or "needs more land for " .. table.concat(missing, ", ")))
		if land == 3 and #missing > 0 then fail(p.id, "rocket impossible at land 3") end
	end
end
print(bad == 0 and "ground ok" or bad .. " problems")
if bad > 0 then error("ground check failed") end
