--!strict
-- Checks that the game data fits together: every id exists, every recipe can be reached,
-- every rocket can be built with what its planet offers, and quests are in a doable order.
local Buildings = require("@game/ReplicatedStorage/Shared/Buildings")
local Cosmetics = require("@game/ReplicatedStorage/Shared/Cosmetics")
local Config = require("@game/ReplicatedStorage/Shared/Config")
local Items = require("@game/ReplicatedStorage/Shared/Items")
local Perks = require("@game/ReplicatedStorage/Shared/Perks")
local Planets = require("@game/ReplicatedStorage/Shared/Planets")
local Quests = require("@game/ReplicatedStorage/Shared/Quests")
local Recipes = require("@game/ReplicatedStorage/Shared/Recipes")
local Research = require("@game/ReplicatedStorage/Shared/Research")
local Rewards = require("@game/ReplicatedStorage/Shared/Rewards")
local Sounds = require("@game/ReplicatedStorage/Shared/Sounds")

local problems = 0
local function check(ok: any, text: string)
	if not ok then
		problems += 1
		print("PROBLEM", text)
	end
end

-- research
for _, node in Research.list do
	for _, need in node.needs do
		check(Research.byId[need], `{node.id} needs unknown {need}`)
		check(Research.byId[need] and Research.byId[need].order < node.order, `{node.id} is listed before {need}`)
	end
	for item in node.items do
		check(Items.byId[item] and not Items.byId[item].fluid, `{node.id} asks for {item}`)
	end
	for _, recipe in node.recipes do
		check(Recipes.byId[recipe], `{node.id} unlocks unknown recipe {recipe}`)
	end
end
for _, def in Buildings.list do
	check(def.unlock == nil or Research.byId[def.unlock], `{def.id} unlock {def.unlock}`)
end
for mk, info in Buildings.mk do
	check(info.unlock == nil or Research.byId[info.unlock], `mk{mk} unlock`)
end
local used: { [string]: boolean } = {}
for _, node in Research.list do
	local key = `{node.tier}/{node.col}/{node.row}`
	check(not used[key], `two nodes at {key}`)
	used[key] = true
end

-- Walk through the whole game: what can be made at each point?
local raws: { [string]: boolean } = {}
local done: { [string]: boolean } = {}
local function has(def: string): boolean
	local b = Buildings.byId[def]
	return b.unlock == nil or done[b.unlock] == true
end
local function reachable(planet: number): { [string]: boolean }
	local out: { [string]: boolean } = {}
	local info = Planets.list[planet]
	for _, patch in info.patches do
		if patch.node then
			if has("pump") and patch.ore then
				out[patch.ore] = true
			end
		else
			out[patch.ore] = true
		end
	end
	local again = true
	while again do
		again = false
		for _, recipe in Recipes.list do
			if not out[recipe.id] and has(recipe.machine) and Research.recipeOpen(done, recipe.id) then
				local ok = true
				for item in recipe.input do
					if not out[item] then
						ok = false
					end
				end
				if ok then
					out[recipe.id] = true
					again = true
				end
			end
		end
	end
	return out
end
for planet = 1, #Planets.list do
	local progress = true
	while progress do
		progress = false
		local can = reachable(planet)
		for _, node in Research.list do
			if node.tier <= planet and not done[node.id] then
				local ok = true
				for _, need in node.needs do
					ok = ok and done[need] == true
				end
				for item in node.items do
					ok = ok and can[item] == true
				end
				if ok then
					done[node.id] = true
					progress = true
				end
			end
		end
	end
	local can = reachable(planet)
	for _, node in Research.list do
		if node.tier <= planet then
			check(done[node.id], `{node.id} cannot be researched on {Planets.list[planet].name}`)
		end
	end
	for i, stage in Planets.list[planet].rocket.stages do
		for item in stage.items do
			check(can[item], `{Planets.list[planet].name} stage {i} needs {item}, which cannot be made there`)
		end
	end
	for item in can do
		raws[item] = true
	end
	-- quests
	for _, quest in Quests.planets[planet] do
		local what = quest.what
		if quest.kind == "make" or quest.kind == "deliver" then
			check(can[what :: string], `{quest.id} wants {what}`)
		elseif quest.kind == "build" then
			check(Buildings.byId[what :: string] and has(what :: string), `{quest.id} wants {what}`)
		elseif quest.kind == "research" then
			check(done[what :: string], `{quest.id} wants research {what}`)
		elseif quest.kind == "mk" then
			check(has("drill") and done["mk" .. what :: string], `{quest.id} wants mk{what}`)
		elseif quest.kind == "stage" then
			check(quest.target <= #Planets.list[planet].rocket.stages, `{quest.id} wants too many stages`)
		end
		if quest.guide then
			local kind, id = string.match(quest.guide, "^(%w+):?([%w_]*)$")
			if kind == "build" then
				check(Buildings.byId[id :: string], `{quest.id} guide {id}`)
			elseif kind == "ore" then
				local found = false
				for _, patch in Planets.list[planet].patches do
					found = found or patch.ore == id or patch.node == id
				end
				check(found, `{quest.id} guide points at {id}, not on this planet`)
			end
		end
	end
	check(Quests.planets[planet][#Quests.planets[planet]].kind == "launch", "the last quest must be the launch")
end
for _, item in Items.list do
	check(raws[item.id], `{item.id} can never be made`)
end

-- cosmetics, rewards, sounds
for _, id in Cosmetics.default do
	check(Cosmetics.byId[id] and Cosmetics.isFree(Cosmetics.byId[id]), `default {id}`)
end
for _, item in Cosmetics.list do
	check(item.pass == nil or Config.passes[item.pass], `{item.id} pass {item.pass}`)
	check(item.product == nil or Config.products[item.product], `{item.id} product {item.product}`)
end
for key, product in Config.products do
	check(product.cosmetic == nil or Cosmetics.byId[product.cosmetic], `{key} cosmetic`)
end
for _, achievement in Rewards.achievements do
	check(#achievement.goals == #achievement.flux, `{achievement.id} goals and rewards differ`)
end
for name, info in Sounds.effects do
	check(#info == 4, `sound {name}`)
end
check(Perks.describe(Perks.byId.profit, 3) == "+75% sell value", Perks.describe(Perks.byId.profit, 3))
check(Perks.describe(Perks.byId.surge, 2) == "Surge lasts 10 s longer", Perks.describe(Perks.byId.surge, 2))
local quests = 0
for _, line in Quests.planets do
	quests += #line
end
print(`{#Items.list} items, {#Recipes.list} recipes, {#Buildings.list} buildings, {#Research.list} research, {quests} quests, {#Perks.list} perks, {#Cosmetics.list} cosmetics`)
if problems > 0 then
	error(`{problems} problems`)
end
print("data ok")
