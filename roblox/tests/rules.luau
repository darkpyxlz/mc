--!nocheck
-- The rules about money, building, research, launches, rewards and purchases, played without
-- Roblox. Anything that could duplicate, lose or lock progress belongs in here.
-- lune run tests/rules.luau
local serde = require("@lune/serde")
local Session = require("@game/ServerScriptService/Server/Session")
local Buildings = require("@game/ReplicatedStorage/Shared/Buildings")
local Config = require("@game/ReplicatedStorage/Shared/Config")
local Cosmetics = require("@game/ReplicatedStorage/Shared/Cosmetics")
local Economy = require("@game/ReplicatedStorage/Shared/Economy")
local Format = require("@game/ReplicatedStorage/Shared/Format")
local Perks = require("@game/ReplicatedStorage/Shared/Perks")
local Planets = require("@game/ReplicatedStorage/Shared/Planets")
local Quests = require("@game/ReplicatedStorage/Shared/Quests")
local Research = require("@game/ReplicatedStorage/Shared/Research")
local Rewards = require("@game/ReplicatedStorage/Shared/Rewards")
local Rules = require("@game/ReplicatedStorage/Shared/Rules")

local passed, failed = 0, 0
local function check(name, ok, info)
	if ok then
		passed += 1
	else
		failed += 1
		print(`FAILED {name}: {info}`)
	end
end
local function near(a, b)
	return math.abs(a - b) <= 1e-6 * math.max(1, math.abs(a), math.abs(b))
end

math.randomseed(4)
local clock = 1.7e9
local function start(profile)
	local notes = {}
	local s = Session.new(Session.migrate(profile or Session.newProfile(clock), clock), {
		now = function()
			return clock
		end,
		random = math.random,
		notify = function(kind, data)
			table.insert(notes, { kind, data })
		end,
	})
	s.notes = notes
	return s
end
-- a player who has researched everything and is rich
local function rich(planet)
	local s = start()
	for _, node in Research.list do
		s.profile.research[node.id] = true
	end
	if planet and planet > 1 then
		s.profile.best = 5
		s.profile.rocket.launched = true
		s:travel(planet)
	end
	s.profile.credits = 1e12
	s.profile.flux = 1e6
	s.profile.land = 5
	s.factory:setLand(5)
	s:applyBonuses()
	return s
end
local function pass(s, seconds)
	for _ = 1, seconds * 4 do
		s:tick(0.25)
	end
	clock += seconds
end
local function noted(s, kind)
	for _, note in s.notes do
		if note[1] == kind then
			return note[2]
		end
	end
	return nil
end
local function deliver(s, times)
	for _ = 1, times or 1 do
		for item, n in s:wants() do
			if n > 0 then
				s:receive(item, n)
			end
		end
	end
end
-- everything the player owns, counted in credits: must never change by building alone
local function wealth(s)
	local credits, flux = s.profile.credits, s.profile.flux
	for _, entity in s.factory.list do
		if entity.def.flux then
			flux += entity.def.flux
		else
			credits += s:costOf(entity.t, entity.mk)
		end
	end
	return credits, flux
end

-- Undo -------------------------------------------------------------------------------------
do
	local s = rich()
	local row = {}
	for x = -8, -4 do
		table.insert(row, { t = "belt", x = x, y = 0, z = 0, r = 0 })
	end
	local before = s.profile.credits
	s:place(row)
	check("belts placed", #s.factory.list == 5, #s.factory.list)
	local ids = {}
	for _, entity in s.factory.list do
		table.insert(ids, entity.id)
	end
	s:remove(ids)
	check("belts removed with a full refund", #s.factory.list == 0 and s.profile.credits == before, s.profile.credits - before)
	s:undoLast()
	check("undo brings them back", #s.factory.list == 5, #s.factory.list)
	s:undoLast()
	check("undo again takes away what was built first", #s.factory.list == 0 and s.profile.credits == before, #s.factory.list)
	check("then there is nothing to undo", s:undoLast() == false)

	s:place({ { t = "belt", x = 5, y = 0, z = 5, r = 0 } })
	s:place({ { t = "splitter", x = 5, y = 0, z = 5, r = 0 } })
	check("a splitter takes the place of a belt", #s.factory.list == 1 and s.factory.list[1].t == "splitter")
	s:undoLast()
	check("undo puts the belt back", #s.factory.list == 1 and s.factory.list[1].t == "belt", s.factory.list[1] and s.factory.list[1].t)
	s:undoLast()
	check("and then takes it away", #s.factory.list == 0 and s.profile.credits == before, #s.factory.list)

	s:place({ { t = "assembler", x = 5, y = 0, z = 5, r = 2 } })
	local id = s.factory.list[1].id
	s:upgrade({ id })
	s:upgrade({ id })
	local recipe
	for _, r in require("@game/ReplicatedStorage/Shared/Recipes").list do
		if r.machine == "assembler" then
			recipe = r.id
		end
	end
	check("recipe set", s:configure(id, { recipe = recipe }))
	s:remove({ id })
	s:undoLast()
	local back = s.factory.list[1]
	check("upgrades and recipes survive an undo", back and back.mk == 3 and back.recipe == recipe and back.r == 2 and back.id == id, back and `Mk{back.mk} {back.recipe}`)

	s:move({ { id = id, x = 12, y = 1, z = 5, r = 1 } })
	check("moved", s.factory.byId[id].x == 12 and s.factory.byId[id].y == 1)
	s:undoLast()
	check("undo moves it back", s.factory.byId[id].x == 5 and s.factory.byId[id].y == 0 and s.factory.byId[id].r == 2)
	s:remove({ id })
	for i = 1, 100 do
		s:place({ { t = "belt", x = 5, y = 0, z = 5, r = i % 4 } })
		s:move({ { id = s.factory.list[1].id, x = 6, y = 0, z = 5, r = 0 } })
		s:move({ { id = s.factory.list[1].id, x = 5, y = 0, z = 5, r = 0 } })
	end
	check("only so many steps are remembered", #s.undo <= 30, #s.undo)
end

-- Moving -----------------------------------------------------------------------------------
do
	local s = rich()
	s:place({ { t = "smelter", x = 5, y = 0, z = 5, r = 0 }, { t = "smelter", x = 9, y = 0, z = 5, r = 0 } })
	local a, b = s.factory.list[1], s.factory.list[2]
	local before = s.profile.credits
	check("two buildings can swap places", (s:move({ { id = a.id, x = 9, y = 0, z = 5, r = 0 }, { id = b.id, x = 5, y = 0, z = 5, r = 0 } })))
	check("not onto another one", s:move({ { id = a.id, x = 5, y = 0, z = 5, r = 0 } }) == false)
	check("not onto each other", s:move({ { id = a.id, x = 15, y = 0, z = 5, r = 0 }, { id = b.id, x = 15, y = 0, z = 5, r = 0 } }) == false)
	check("not the same one twice", s:move({ { id = a.id, x = 15, y = 0, z = 5, r = 0 }, { id = a.id, x = 10, y = 0, z = 9, r = 0 } }) == false)
	check("not off the island", s:move({ { id = a.id, x = 31, y = 0, z = 31, r = 0 } }) == false)
	check("moving is free", s.profile.credits == before and #s.factory.list == 2)
end

-- Building can never make money ---------------------------------------------------------------
do
	local s = rich(3)
	s.profile.credits = 4e8 -- sometimes too little
	s.profile.flux = 300
	local all = {}
	for _, def in Buildings.list do
		table.insert(all, def.id)
	end
	local credits, flux = wealth(s)
	local worst = 0
	for step = 1, 6000 do
		local roll = math.random(1, 100)
		local list = s.factory.list
		local some = list[math.random(1, math.max(1, #list))]
		if roll <= 45 then
			local rows = {}
			for _ = 1, math.random(1, 6) do
				table.insert(rows, {
					t = all[math.random(1, #all)], x = math.random(-14, 13), y = math.random(0, 2), z = math.random(-14, 13), r = math.random(0, 3),
					mk = if math.random() < 0.3 then math.random(1, 5) else nil,
				})
			end
			s:place(rows)
		elseif roll <= 60 and some then
			s:remove({ some.id, if #list > 3 then list[2].id else nil })
		elseif roll <= 72 and some then
			s:upgrade({ some.id })
		elseif roll <= 82 and some then
			s:move({ { id = some.id, x = math.random(-14, 13), y = math.random(0, 2), z = math.random(-14, 13), r = math.random(0, 3) } })
		elseif some then
			s:undoLast()
		end
		local c, f = wealth(s)
		worst = math.max(worst, c - credits, f - flux)
		if c > credits + 1 or f > flux then
			check("building never makes money", false, `step {step}, roll {roll}: {c - credits} credits, {f - flux} Flux`)
			break
		elseif s.profile.credits < 0 or s.profile.flux < 0 then
			check("nobody goes into debt", false, `{s.profile.credits} {s.profile.flux}`)
			break
		end
	end
	local c, f = wealth(s)
	check("6000 random building steps keep the balance", near(c, credits) and f == flux, `{c - credits} credits, {f - flux} Flux`)
	-- the building list and the map must agree
	local cells = 0
	for _ in s.factory.cells do
		cells += 1
	end
	local want = 0
	for _, entity in s.factory.list do
		want += entity.def.size[1] * entity.def.size[2] * (entity.def.layers or 1)
	end
	check("no ghosts on the map", cells == want, `{cells} cells taken, {want} expected`)
end

-- Research ------------------------------------------------------------------------------------
do
	local s = start()
	s.profile.credits = 1e9
	local first
	for _, node in Research.list do
		if #node.needs == 0 and node.tier == 1 and next(node.items) then
			first = first or node
		end
	end
	local before = s.profile.credits
	check("research starts", (s:startResearch(first.id)))
	local price = before - s.profile.credits
	check("and costs credits", price == Economy.researchCost(first, 0, {}), price)
	check("one project at a time", s:startResearch("elevation") == false)
	local item, need = next(first.items)
	s:receive(item, need - 1)
	check("not done one short", s.profile.research[first.id] == nil)
	s:cancelResearch()
	check("cancelling gives everything back", s.profile.credits == before and s.profile.stock[item] == need - 1, s.profile.stock[item])
	s:startResearch(first.id)
	check("storage is used first", s.profile.stock[item] == 0 or s.profile.stock[item] == nil, s.profile.stock[item])
	deliver(s, 3)
	check("research finished", s.profile.research[first.id] == true and s.profile.project == nil)
	check("and the player hears about it", noted(s, "research") ~= nil)

	-- a perk that makes it cheaper, bought in the middle
	local s2 = start()
	s2.profile.credits, s2.profile.cores = 1e9, 100
	local big
	for _, node in Research.list do
		for id, n in node.items do
			if n >= 40 and node.tier == 1 then
				big = node
			end
		end
	end
	for _, need_ in big.needs do
		s2.profile.research[need_] = true
	end
	s2:startResearch(big.id)
	for id, n in Economy.researchItems(big, { scholar = 1 }) do
		s2:receive(id, n)
	end
	check("a bit is still missing", s2.profile.project ~= nil)
	s2:buyPerk("scholar")
	pass(s2, 1)
	check("a Scholar perk can finish the project", s2.profile.research[big.id] == true, "stuck for ever")
end

-- The rocket ------------------------------------------------------------------------------------
do
	local s = start()
	s.profile.cores = 100
	s.profile.research.rocketry = true
	local needs = s:rocketNeeds()
	for item, n in Economy.rocketNeeds(1, 0, 0, { rocketeer = 1 })[1] do
		s:receive(item, n)
	end
	check("the first stage is a bit short", s:stagesDone() == 0)
	s:buyPerk("rocketeer")
	pass(s, 1)
	check("a Rocketeer perk can finish the stage", s:stagesDone() >= 1, "stuck for ever")
	check("no launch before it is finished", s:launch() == false)
	deliver(s, 6)
	check("all stages done", s:canLaunch(), s:stagesDone())
	check("no travel before the launch", s:travel(1) == false)
	s:place({ { t = "belt", x = 4, y = 0, z = 4, r = 0 } })
	s.profile.land = 3
	local cores = s.profile.cores
	local ok, result = s:launch()
	check("launched", ok and result.first and result.cores == Planets.list[1].cores and s.profile.cores == cores + result.cores, result and result.cores)
	check("only once", s:launch() == false)
	check("the next planet is open", s.profile.best == 2)
	check("not the one after", s:travel(3) == false)
	local flux, level = s.profile.flux, s.profile.level
	s:place({ { t = "belt", x = 4, y = 0, z = 4, r = 0 } })
	check("travel", (s:travel(2)))
	local p = s.profile
	check("starts over", p.planet == 2 and #s.factory.list == 0 and p.land == 1 and p.uplink == 0 and next(p.stock) == nil and not p.rocket.launched and p.credits == Economy.startCredits(2, 0, p.perks))
	check("keeps what lasts", p.research.rocketry and p.perks.rocketeer == 1 and p.flux >= flux and p.level == level and p.launches[1] == 1)
	check("the old factory is remembered", p.last["1"] ~= nil and #p.last["1"] > 0)

	-- launching again from the first planet costs and pays more
	p.rocket.launched = true
	s:travel(1)
	local again = s:rocketNeeds()
	local item = next(needs[1])
	check("the second rocket is bigger", again[1][item] > needs[1][item], `{again[1][item]} after {needs[1][item]}`)
	deliver(s, 6)
	ok, result = s:launch()
	check("and pays more", ok and not result.first and result.cores == math.floor(Planets.list[1].cores * 1.25 + 0.5), result and result.cores)
	check("going back does not close planets", s.profile.best == 2)
end

-- The next galaxy ----------------------------------------------------------------------------------
do
	local s = rich(5)
	check("on Nyx", s.profile.planet == 5)
	check("no jump before the launch", s:travel(6) == false)
	deliver(s, 8)
	local ok, result = s:launch()
	check("the Starlifter flies", ok and result.newGalaxy, result)
	local cores, research = s.profile.cores, 0
	for _ in s.profile.research do
		research += 1
	end
	check("jump to the next galaxy", (s:travel(6)))
	local p = s.profile
	check("on the first planet of galaxy 2", p.galaxy == 1 and p.planet == 1 and p.best == 1 and p.launches[1] == 0 and p.launches[5] == 0)
	check("keeps cores and research", p.cores == cores and next(p.research) ~= nil, p.cores)
	check("old factories are gone", next(p.last) == nil)
	check("prices grow together", Economy.itemPrice("iron_ore", 1, 1) == Economy.itemPrice("iron_ore", 1, 0) * 30000)
	check("the first drill can be paid for", p.credits >= 2 * s:costOf("drill", 1), `{p.credits} for {s:costOf("drill", 1)}`)
	check("planets are locked again", (function()
		p.rocket.launched = true
		return s:travel(2) == false
	end)())
	p.rocket.launched = false
	deliver(s, 8)
	ok, result = s:launch()
	check("launches pay double here", ok and result.cores == 2 * Planets.list[1].cores, result and result.cores)

	-- numbers stay readable however far somebody gets
	for galaxy = 0, 100 do
		for planet = 1, 5 do
			for _, text in {
				Format.credits(Economy.startCredits(planet, galaxy, {})), Format.short(Economy.itemPrice("iron_ore", planet, galaxy) * 1e6),
				Format.credits(Economy.landCost(5, planet, galaxy)),
			} do
				if #text > 9 or string.find(text, "inf") or string.find(text, "nan") or string.find(text, "♾️") then
					check("numbers are readable", false, `galaxy {galaxy + 1}, planet {planet}: {text}`)
				end
			end
		end
	end
end

-- What items are used for ----------------------------------------------------------------------------
do
	local s = start()
	s.profile.credits = 1e9
	local node
	for _, n in Research.list do
		if n.items.iron_plate and n.tier == 1 then
			node = n
		end
	end
	for _, id in node.needs do
		s.profile.research[id] = true
	end
	s:startResearch(node.id)
	s.profile.research.rocketry = nil
	s.profile.contracts = { { id = 1, item = "iron_plate", n = 50, got = 0, credits = 1000, flux = 3, xp = 40, size = 1 } }
	s.profile.keep.iron_plate = 30
	local need = node.items.iron_plate
	local credits = s.profile.credits
	s:receive("iron_plate", need + 20)
	check("research first", (s.profile.project == nil or s.profile.project.got.iron_plate == need) and s.profile.contracts[1].got == 20, s.profile.contracts[1].got)
	s:receive("iron_plate", 40)
	check("then contracts, then storage", #s.profile.contracts == 0 and s.profile.stock.iron_plate == 10, s.profile.stock.iron_plate)
	check("a contract pays", s.profile.credits == credits + 1000 and noted(s, "contract") ~= nil, s.profile.credits - credits)
	s:receive("iron_plate", 25)
	check("the rest is sold", s.profile.stock.iron_plate == 30 and s.profile.credits > credits + 1000, s.profile.stock.iron_plate)
	local sold = s.profile.credits
	check("storage can be sold", (s:sellStock("iron_plate")) and s.profile.credits > sold and s.profile.stock.iron_plate == nil)
	check("but not twice", s:sellStock("iron_plate") == false)
end

-- Contracts ------------------------------------------------------------------------------------------
do
	local s = start()
	pass(s, 5)
	check("no contracts at the start", #s.profile.offers == 0 and not s:contractsOpen())
	check("no new offers before the board opens", s:rerollOffers() == false and s.profile.flux == 25, s.profile.flux)
	while s.profile.level < Session.CONTRACT_LEVEL do
		s:addXp(100)
	end
	s:receive("iron_ore", 5)
	pass(s, 3)
	check("the board opens at level 5", #s.profile.offers == 3, #s.profile.offers)
	local offers = s.profile.offers
	check("accept", (s:acceptContract(offers[1].id)) and (s:acceptContract(offers[1].id)))
	check("two at a time", s:acceptContract(offers[1].id) == false and #s.profile.contracts == 2, #s.profile.contracts)
	s:setPass("vip", true)
	check("VIP gets a third", (s:acceptContract(offers[1].id)) and #s.profile.contracts == 3)
	check("unknown offers are refused", s:acceptContract(999) == false)
	local flux = s.profile.flux
	check("drop", (s:dropContract(s.profile.contracts[1].id)) and #s.profile.contracts == 2)
	s:rerollOffers()
	check("new offers cost 10 Flux", s.profile.flux == flux - 10 and #s.profile.offers == 3, s.profile.flux - flux)
	s.profile.flux = 9
	check("no Flux, no new offers", s:rerollOffers() == false and s.profile.flux == 9)
	for _, offer in s.profile.offers do
		check("offers pay more than the market", offer.credits > Economy.itemPrice(offer.item, 1, 0) * offer.n * 1.3, offer.credits)
	end
end

-- Rewards --------------------------------------------------------------------------------------------
do
	local s = start()
	local flux = s.profile.flux
	check("daily reward", s:dailyReady() and (s:claimDaily()))
	check("only once a day", s:claimDaily() == false)
	clock += 3 * 86400
	check("missing a day keeps the streak", (s:claimDaily()) and s.profile.daily.streak == 2, s.profile.daily.streak)
	for _ = 1, 40 do
		clock += 86400
		local ok, got = s:claimDaily()
		if not ok or not (got.flux or got.credits or got.boost or got.cosmetic) then
			check("every day has something", false, s.profile.daily.streak)
		end
	end
	check("daily rewards add up", s.profile.flux > flux + 100, s.profile.flux)

	s = start()
	check("gifts need time", s:claimGift(1) == false)
	pass(s, Rewards.gifts[1].at * 60 + 1)
	check("first gift", (s:claimGift(1)))
	check("each gift once", s:claimGift(1) == false and s:claimGift(2) == false)
	clock += 86400
	pass(s, 2)
	check("new gifts tomorrow", #s.profile.gifts.claimed == 0 and s.profile.gifts.seconds < 5)

	for _, achievement in Rewards.achievements do
		s.profile.stats[achievement.stat] = 1e30
		local paid = 0
		for _ in achievement.goals do
			local ok, got = s:claimAchievement(achievement.id)
			paid += if ok and got.flux > 0 then 1 else 0
		end
		check(`achievement {achievement.id}`, paid == #achievement.goals and s:claimAchievement(achievement.id) == false, paid)
	end
	check("achievements need work", (start()):claimAchievement(Rewards.achievements[1].id) == false)

	s = start()
	local code = next(Config.codes)
	check("codes work in any writing", (s:redeem(` {string.lower(code)} `)))
	check("once", s:redeem(code) == false)
	check("wrong codes do nothing", s:redeem("GIVEMEALL") == false)
	Config.codes.OLD = { flux = 5, until_ = "2020-01-01" }
	Config.codes.LONG = { flux = 5, until_ = "2099-01-01" }
	check("old codes are over", s:redeem("OLD") == false)
	check("codes with an end date", (s:redeem("LONG")))
	Config.codes.OLD, Config.codes.LONG = nil, nil
end

-- While you were away ----------------------------------------------------------------------------------
do
	local function away(hours, setup)
		local s = start()
		s.profile.rate = 100
		if setup then
			setup(s)
		end
		s:save()
		clock += hours * 3600
		s:offlineEarnings()
		return s
	end
	check("a minute away is nothing", away(1 / 60):offlineOffer() == nil)
	local s = away(1)
	check("one hour", near(s:offlineOffer().credits, Economy.round(100 * 3600 * Config.OFFLINE_RATE)), s:offlineOffer().credits)
	local before = s.profile.credits
	check("collect", (s:claimOffline()) and s.profile.credits > before)
	check("once", s:claimOffline() == false)
	check("not more than the limit", away(50):offlineOffer().seconds == Config.OFFLINE_HOURS * 3600)
	s = away(50, function(p)
		p:setPass("night_shift", true)
	end)
	check("Night Shift: 14 hours at 100%", s:offlineOffer().seconds == 14 * 3600 and s:offlineOffer().share == 1, s:offlineOffer().seconds)
	check("not while the rocket is gone", away(5, function(p)
		p.profile.rocket.launched = true
	end):offlineOffer() == nil)
end

-- Things people pay for ------------------------------------------------------------------------------------
do
	for key, product in Config.products do
		local s = start()
		s.profile.perks.flux = 5 -- must not change what was bought
		s.profile.rate = 1000
		local flux, credits, boost = s.profile.flux, s.profile.credits, s.profile.boost
		local ok = s:grantProduct(key)
		check(`product {key}: Flux`, ok and s.profile.flux == flux + (product.flux or 0), s.profile.flux - flux)
		check(`product {key}: credits`, near(s.profile.credits - credits, if product.hours then Economy.round(1000 * 3600 * product.hours) else 0), s.profile.credits - credits)
		check(`product {key}: boost`, s.profile.boost == boost + (product.boost or 0) * 60, s.profile.boost)
		if product.cosmetic then
			check(`product {key}: cosmetic`, s:owns(Cosmetics.byId[product.cosmetic]))
		end
		-- what the text promises is what arrives
		for number in string.gmatch(product.desc, "([%d,]+) Flux") do
			check(`product {key}: text`, tonumber((string.gsub(number, ",", ""))) == product.flux, number)
		end
	end
	local s = start()
	s:grantProduct("starter")
	local flux, credits = s.profile.flux, s.profile.credits
	check("a second Starter Pack still gives its Flux", (s:grantProduct("starter")) and s.profile.flux == flux + Config.products.starter.flux and s.profile.credits == credits)

	-- passes
	local function sale(...)
		local p = start()
		for _, key in { ... } do
			p:setPass(key, true)
		end
		return p:priceOf("iron_ingot")
	end
	check("2x Credits doubles", near(sale("double_credits"), 2 * sale()))
	check("VIP adds 20%", near(sale("vip"), 1.2 * sale()))
	check("they multiply", near(sale("vip", "double_credits"), 2.4 * sale()))
	s = rich()
	s.profile.land = 5
	check("the last land needs its pass", s:buyLand() == false)
	s:setPass("mega_island", true)
	check("with the pass it is for sale", (s:buyLand()) and s.profile.land == 6 and s.factory.land == 6, s.profile.land)

	-- drones build the old factory again, and pay for it
	s = rich()
	s:setPass("builder_drones", true)
	s:place({ { t = "belt", x = 4, y = 0, z = 4, r = 0 }, { t = "assembler", x = -8, y = 0, z = 3, r = 1, mk = 3 }, { t = "belt", x = 4, y = 1, z = 5, r = 0 } })
	local built = #s.factory.list
	deliver(s, 6)
	s:launch()
	s:travel(1)
	s.profile.credits = 1e9
	pass(s, 6)
	check("drones rebuild", #s.factory.list == built and s.profile.plan == nil, `{#s.factory.list} of {built}`)
	check("and somebody pays", s.profile.credits < 1e9)
	check("they say when they are done", noted(s, "rebuilt") ~= nil)
	s = rich()
	check("no pass, no drones", s:rebuild(true) == false)
end

-- Blueprints --------------------------------------------------------------------------------------------------
do
	local s = rich()
	s:place({ { t = "belt", x = 4, y = 0, z = 4, r = 0 }, { t = "smelter", x = 5, y = 0, z = 5, r = 1 } })
	local text = s.factory:encode()
	check("save", (s:saveBlueprint(1, text)) and s.profile.blueprints["1"] ~= nil)
	check("three slots", (s:saveBlueprint(3, text)) and s:saveBlueprint(4, text) == false)
	s:setPass("builder_drones", true)
	check("twelve with the pass", (s:saveBlueprint(12, text)) and s:saveBlueprint(13, text) == false)
	check("nonsense is refused", s:saveBlueprint(1, "hello|;;1,2") == false and s:saveBlueprint(1, ("x"):rep(40000)) == false and s:saveBlueprint("1", text) == false)
	s:deleteBlueprint(1)
	check("delete", s.profile.blueprints["1"] == nil)
end

-- Perks and looks ----------------------------------------------------------------------------------------------
do
	local s = start()
	check("perks cost cores", s:buyPerk("profit") == false)
	for _, perk in Perks.list do
		s.profile.cores = 1e6
		local before = 0
		for level = 1, perk.max do
			local cores = s.profile.cores
			local ok = s:buyPerk(perk.id)
			local paid = cores - s.profile.cores
			if not ok or paid < 1 or paid < before then
				check(`perk {perk.id}`, false, `level {level} costs {paid}`)
			end
			before = paid
		end
		check(`perk {perk.id} ends`, s:buyPerk(perk.id) == false and s.profile.perks[perk.id] == perk.max)
	end
	pass(s, 3)
	check("the game runs with every perk", s.profile.credits >= 0)

	s = start()
	s.profile.flux = 1e6
	for _, item in Cosmetics.list do
		if item.flux then
			local ok, why = s:buyCosmetic(item.id)
			check(`buy {item.id}`, ok and s.profile.equipped[item.kind] == item.id, why)
		elseif not Cosmetics.isFree(item) then
			check(`{item.id} has to be earned`, s:buyCosmetic(item.id) == false and s:equip(item.id) == false)
		end
	end
end

-- Quests -------------------------------------------------------------------------------------------------------
do
	local s = start()
	check("the first quest", s:quest().id == Quests.planets[1][1].id)
	for _ = 1, Quests.planets[1][1].target do
		local patch = Planets.list[1].patches[1]
		s:mine(patch.x, patch.z)
	end
	local flux, credits = s.profile.flux, s.profile.credits
	pass(s, 2)
	check("is done by mining", s:quest().id == Quests.planets[1][2].id and noted(s, "quest") ~= nil, s:quest().id)
	check("and pays", s.profile.credits > credits or s.profile.flux > flux)
	-- mining by hand is not a delivery from a factory
	check("hand mining is not a delivery", (s.profile.run.core.iron_ore or 0) == 0)
	-- every quest can be reached: nothing asks for something the planet cannot do
	for planet, list in Quests.planets do
		check(`planet {planet} ends with the launch`, list[#list].kind == "launch")
	end
end

-- Saving -------------------------------------------------------------------------------------------------------
do
	local s = rich(4)
	s:place({ { t = "belt", x = 4, y = 0, z = 4, r = 0 }, { t = "assembler", x = -8, y = 1, z = 3, r = 1, mk = 4 } })
	s.profile.cores = 77
	s:setKeep("iron_plate", 500)
	s:receive("iron_plate", 200)
	s:claimDaily()
	s:saveBlueprint(2, s.factory:encode())
	pass(s, 10)
	local layout = s.factory:encode()
	-- the data store keeps text: anything that does not survive JSON is lost
	local text = serde.encode("json", s:save())
	local back = start(serde.decode("json", text))
	check("the same factory", back.factory:encode() == layout, back.factory:encode())
	local a, b = s.profile, back.profile
	check("the same riches", a.credits == b.credits and a.cores == b.cores and a.flux == b.flux and b.stock.iron_plate == 200 and b.keep.iron_plate == 500, b.stock.iron_plate)
	check("the same place", b.planet == 4 and b.land == 5 and b.best == 5)
	check("the same claims", back:claimDaily() == false and b.blueprints["2"] ~= nil)
	pass(back, 5)
	check("a save is small", #text < 60000, #text)

	-- a save from an older version, with most things missing
	local old = start({ v = 1, credits = 5000, planet = 2, layout = "", stats = { mined = 9 } })
	pass(old, 5)
	check("old saves still open", old.profile.credits >= 5000 and old.profile.planet == 2 and old.profile.stats.mined == 9 and old.profile.stats.launches == 0)

	-- the biggest factory somebody can build has to fit (a data store value holds 4 MB)
	local full = rich()
	local rows = {}
	for y = 0, 2 do
		for x = -26, 25 do
			for z = -26, 25 do
				table.insert(rows, { t = "assembler", x = x, y = y, z = z, r = 3, mk = 5 })
				if #rows == 500 then
					full:place(rows)
					rows = {}
				end
			end
		end
	end
	check("a building limit", #full.factory.list <= Config.MAX_BUILDINGS, #full.factory.list)
	check("the biggest save fits", #serde.encode("json", full:save()) * 12 < 4e6)
end

print(`{passed} passed, {failed} failed`)
