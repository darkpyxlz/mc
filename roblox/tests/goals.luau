--!nocheck
-- What brings players back: daily and weekly tasks, the voyage, relics, scouts, flight plans,
-- the market of the day, the Nova and hearts for other factories. Played without Roblox.
-- Most important: nothing finished is ever lost, nothing impossible is asked, and nothing
-- that depends on luck can be bought.
-- lune run tests/goals.luau
local serde = require("@lune/serde")
local Calendar = require("@game/ReplicatedStorage/Shared/Calendar")
local Config = require("@game/ReplicatedStorage/Shared/Config")
local Cosmetics = require("@game/ReplicatedStorage/Shared/Cosmetics")
local Economy = require("@game/ReplicatedStorage/Shared/Economy")
local Flights = require("@game/ReplicatedStorage/Shared/Flights")
local Items = require("@game/ReplicatedStorage/Shared/Items")
local Market = require("@game/ReplicatedStorage/Shared/Market")
local Nova = require("@game/ReplicatedStorage/Shared/Nova")
local Planets = require("@game/ReplicatedStorage/Shared/Planets")
local Quests = require("@game/ReplicatedStorage/Shared/Quests")
local Relics = require("@game/ReplicatedStorage/Shared/Relics")
local Research = require("@game/ReplicatedStorage/Shared/Research")
local Rewards = require("@game/ReplicatedStorage/Shared/Rewards")
local Rules = require("@game/ReplicatedStorage/Shared/Rules")
local Scouts = require("@game/ReplicatedStorage/Shared/Scouts")
local Tasks = require("@game/ReplicatedStorage/Shared/Tasks")
local Voyage = require("@game/ReplicatedStorage/Shared/Voyage")
local NovaCharge = require("@game/ServerScriptService/Server/NovaCharge")
local Session = require("@game/ServerScriptService/Server/Session")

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

math.randomseed(11)
local DAY = 86400
-- a Monday morning on which a voyage starts
local FIRST = (4 + 28 * 700) * DAY + 8 * 3600
local clock = FIRST

local function start(profile)
	local notes = {}
	local s = Session.new(Session.migrate(profile or Session.newProfile(clock), clock), {
		now = function()
			return math.floor(clock)
		end,
		random = math.random,
		notify = function(kind, data)
			table.insert(notes, { kind, data })
		end,
	})
	s.notes = notes
	return s
end
-- leaves the game and comes back after a while
local function reopen(s, seconds)
	local saved = serde.encode("json", s:save())
	clock += seconds or 0
	return start(serde.decode("json", saved))
end
local function pass(s, seconds)
	for _ = 1, seconds do
		clock += 1
		for _ = 1, 4 do
			s:tick(0.25)
		end
	end
end
local function noted(s, kind)
	for i = #s.notes, 1, -1 do
		if s.notes[i][1] == kind then
			return s.notes[i][2]
		end
	end
	return nil
end
local function level(s, n)
	while s.profile.level < n do
		s:addXp(100)
	end
end
-- a player in the middle of the game: everything researched, a factory that delivers things
local function busy(planet)
	local s = start()
	for _, node in Research.list do
		if node.tier <= (planet or 1) then
			s.profile.research[node.id] = true
		end
	end
	if planet and planet > 1 then
		s.profile.best = planet
		s.profile.rocket.launched = true
		s:travel(planet)
	end
	s.profile.credits = 1e9 * Economy.planetCost(s.profile.planet, 0)
	s.profile.rate = 50
	s:applyBonuses()
	level(s, 10)
	for _, item in { "iron_plate", "gear", "steel", "circuit" } do
		s:receive(item, 200)
	end
	pass(s, 1)
	return s
end
local function rock(s)
	local patch = Planets.list[s.profile.planet].patches[1]
	return s:mine(patch.x, patch.z)
end
local function finish(s, weekly)
	for _, task in (if weekly then s.profile.weekly else s.profile.tasks).list do
		task.got = task.goal
	end
end

-- The calendar -------------------------------------------------------------------------------------------
do
	check("day 0 of a voyage", Calendar.voyageDay(Calendar.day(FIRST)) == 0)
	check("a voyage starts with a week", Calendar.week(Calendar.day(FIRST)) == Calendar.week(Calendar.day(FIRST - DAY)) + 1)
	-- 28 December 2026 is a Monday
	local monday = 1798416000
	check("weeks start on Monday", Calendar.week(Calendar.day(monday)) == Calendar.week(Calendar.day(monday - 1)) + 1)
	check("time left today", Calendar.leftToday(FIRST) == 16 * 3600)
	check("time left this week", Calendar.leftThisWeek(FIRST) == 7 * DAY - 8 * 3600, Calendar.leftThisWeek(FIRST))
	check("time left on this voyage", Calendar.leftThisVoyage(FIRST) == 28 * DAY - 8 * 3600)
	check("the last second of a voyage", Calendar.leftThisVoyage(FIRST - 8 * 3600 - 1) == 1, Calendar.leftThisVoyage(FIRST - 8 * 3600 - 1))
	local counts = { 0, 0, 0, 0, 0, 0 }
	for day = 1, 6000 do
		local roll = Calendar.dice(day)(6)
		counts[roll] += 1
	end
	for face, n in counts do
		check(`dice face {face}`, n > 850 and n < 1150, n)
	end
	check("the same dice for everybody", Calendar.dice(20813)(1000) == Calendar.dice(20813)(1000))
end

-- The market of the day -----------------------------------------------------------------------------------
do
	for planet in Planets.list do
		local seen = {}
		for day = 20000, 20200 do
			local goods = Market.goods(planet, day)
			check("three different goods", #goods == 3 and goods[1] ~= goods[2] and goods[2] ~= goods[3] and goods[1] ~= goods[3], table.concat(goods, " "))
			check("from cheap to dear", Items.byId[goods[1]].price <= Items.byId[goods[2]].price and Items.byId[goods[2]].price <= Items.byId[goods[3]].price)
			for _, item in goods do
				seen[item] = true
				check("solid", not Items.byId[item].fluid and not Items.byId[item].raw, item)
			end
		end
		local n = 0
		for _ in seen do
			n += 1
		end
		check(`planet {planet}: everything has its day`, n == #Market.pools[planet], `{n} of {#Market.pools[planet]}`)
	end
	check("Verdant makes no titanium", not table.find(Market.pools[1], "titanium") and table.find(Market.pools[2], "titanium") ~= nil)
	local s = start()
	local good = Market.goods(1, Calendar.day(clock))[1]
	local plain = Economy.itemPrice(good, 1, 0)
	check("goods of the day sell for more", near(s:priceOf(good), plain * Market.BONUS), s:priceOf(good))
	local credits = s.profile.credits
	s:receive(good, 100)
	check("and that is what is paid", near(s.profile.credits - credits, 100 * plain * Market.BONUS), s.profile.credits - credits)
	check("but offline earnings do not count on it", near(s.windowBase, 100 * plain), s.windowBase)
end

-- Tasks ----------------------------------------------------------------------------------------------------
do
	local s = start()
	pass(s, 2)
	check("no tasks for beginners", #s.profile.tasks.list == 0 and s.profile.voyage.number == 0)
	check("and no light-years", s:give({ ly = 50 }).ly == nil and s.profile.voyage.ly == 0)
	level(s, Tasks.LEVEL)
	pass(s, 1)
	check("tasks open at level 3", #s.profile.tasks.list == 3 and #s.profile.weekly.list == 3, #s.profile.tasks.list)
	check("they are not finished", s:claimTask(false, 1) == false and s:claimTask(true, 1) == false and s:claimTask(false, 0) == false)
	check("nonsense is refused", s:claimTask(false, 7) == false and s:claimTask(nil, "x") == false and s:swapTask({}) == false and s:swapTask(0) == false)
end

-- every kind can really be done, and is counted by doing it
do
	local function with(kind, goal, item, s)
		s = s or busy()
		s.profile.tasks.list = { { kind = kind, goal = goal, got = 0, claimed = false, item = item } }
		s.notes = s.notes
		return s, s.profile.tasks.list[1]
	end
	local s, task = with("mine", 3)
	rock(s)
	rock(s)
	check("mine: not yet", task.got == 2 and noted(s, "task") == nil, task.got)
	rock(s)
	check("mine", task.got == 3 and noted(s, "task").i == 1, task.got)
	local patch = Planets.list[1].patches[1]
	s, task = with("mine", 3)
	s:mine(patch.x, patch.z, true)
	check("a drone does not do your tasks", task.got == 0, task.got)

	s, task = with("catch", 2)
	s:meteor("meteor")
	s:meteor("flux")
	check("catch", task.got == 2)
	s, task = with("play", 1)
	pass(s, 61)
	check("play", task.got == 1, task.got)
	s, task = with("surge", 1)
	s.profile.surge = 100
	s:startSurge()
	check("surge", task.got == 1)
	s, task = with("place", 3)
	s:place({ { t = "smelter", x = 0, y = 0, z = 5, r = 0 }, { t = "belt", x = 4, y = 0, z = 5, r = 0 }, { t = "belt", x = 5, y = 0, z = 5, r = 0 } })
	check("place", task.got == 3, task.got)
	local _, upgrade = with("upgrade", 1, nil, s)
	s:upgrade({ s.factory.list[1].id })
	check("upgrade", upgrade.got == 1, upgrade.got)
	s, task = with("contract", 1)
	pass(s, 2)
	local offer = s.profile.offers[1]
	s:acceptContract(offer.id)
	s:receive(offer.item, offer.n)
	check("contract", task.got == 1, task.got)
	s, task = with("earn", 1000)
	s:receive("steel", 5)
	check("earn", task.got > 0 and task.got < 1000, task.got)
	s:receive("steel", 1e4)
	check("earn: never more than the goal", task.got == 1000, task.got)
	s, task = with("deliver", 10, "gear")
	s:receive("steel", 20)
	s:receive("gear", 4)
	check("deliver", task.got == 4, task.got)
	s:receive("gear", 5, true)
	check("deliver: made by a factory", task.got == 4, task.got)
	s, task = with("research", 1, nil, start())
	s.profile.credits = 1e6
	s:startResearch("logistics")
	s:receive("iron_ingot", 100)
	check("research", task.got == 1, task.got)
	s, task = with("stage", 1)
	for item, n in s:rocketNeeds()[2] do
		s:receive(item, n)
	end
	check("stage", task.got == 1, task.got)
	local _, launch = with("launch", 1, nil, s)
	for _, needs in s:rocketNeeds() do
		for item, n in needs do
			s:receive(item, n)
		end
	end
	check("launch", (s:launch()) and launch.got == 1, launch.got)
	s, task = with("relic", 1)
	s:give({ relic = "dig" })
	check("relic", task.got == 1)
	s, task = with("scout", 1)
	s:sendScout(1, "belt")
	check("scout: loading is not leaving", task.got == 0)
	s:receive(s.profile.scouts[1].item, 1000)
	check("scout", task.got == 1, task.got)
	s = busy()
	s.profile.weekly.list[1] = { kind = "task", goal = 2, got = 0, claimed = false }
	finish(s)
	s:claimTask(false, 1)
	check("task", s.profile.weekly.list[1].got == 1)
	for kind in Tasks.kinds do
		check(`kind {kind} has a text`, #Tasks.kinds[kind].text > 5 and Tasks.kinds[kind].icon ~= "")
	end
end

-- collecting, changing, and the next day
do
	local s = busy()
	local list = s.profile.tasks.list
	check("three different kinds", list[1].kind ~= list[2].kind and list[2].kind ~= list[3].kind and list[1].kind ~= list[3].kind)
	local old = list[2].kind
	check("change one", (s:swapTask(2)) and s.profile.tasks.list[2].kind ~= old)
	check("one a day", s:swapTask(3) == false)
	finish(s)
	local ly, flux, tasks = s.profile.voyage.ly, s.profile.flux, s.profile.stats.tasks
	local ok, got = s:claimTask(false, 1)
	check("collect", ok and got.ly == Tasks.dailyRewards[1].ly and s.profile.voyage.ly == ly + got.ly and s.profile.flux > flux and s.profile.stats.tasks == tasks + 1)
	check("once", s:claimTask(false, 1) == false)
	check("the bonus needs all three", s:claimTask(false, 0) == false)
	s:claimTask(false, 2)
	s:claimTask(false, 3)
	local boost = s.profile.boost
	check("the bonus", (s:claimTask(false, 0)) and s.profile.boost > boost)
	check("the bonus once", s:claimTask(false, 0) == false)
	check("finished tasks cannot be changed", s:swapTask(1) == false)
	clock += DAY
	pass(s, 2)
	check("new tasks tomorrow", s.profile.tasks.list[1].got < s.profile.tasks.list[1].goal and not s.profile.tasks.bonus and not s.profile.tasks.swapped)
	check("nothing was left over", noted(s, "leftovers") == nil)

	-- finished, but away before collecting
	finish(s)
	s:claimTask(false, 1)
	ly = s.profile.voyage.ly
	clock += DAY
	pass(s, 2)
	local left = noted(s, "leftovers")
	check("leftovers are paid", left ~= nil and left.count == 2 and s.profile.voyage.ly == ly + 60 + 100 + 50, s.profile.voyage.ly - ly)
	-- the same when the game was closed in between
	finish(s)
	finish(s, true)
	ly = s.profile.voyage.ly
	s = reopen(s, FIRST + 7 * DAY + 60 - clock)
	check("also after a week", noted(s, "leftovers").count == 6, noted(s, "leftovers") and noted(s, "leftovers").count)
	check("with every light-year", s.profile.voyage.ly == ly + 250 + 600, s.profile.voyage.ly - ly)
	check("new tasks are there at once", #s.profile.tasks.list == 3 and s.profile.tasks.list[1].got == 0)
end

-- Never ask for something this player cannot do.
do
	local bad = {}
	local kinds = {}
	for round = 1, 400 do
		clock = FIRST + round * DAY
		local planet = round % 5 + 1
		local s = if round % 4 == 0 then start() else busy(planet)
		if round % 4 == 0 then
			level(s, 3 + round % 5)
		end
		if round % 7 == 0 then
			s.profile.scouts[1].to = ""
		end
		s.profile.tasks.day = 0
		s.profile.weekly.week = 0
		pass(s, 1)
		for _, state in { s.profile.tasks, s.profile.weekly } do
			for _, task in state.list do
				kinds[task.kind] = true
				if task.goal <= 0 or task.goal ~= task.goal or task.goal == math.huge then
					bad[task.kind .. " goal"] = task.goal
				end
				if task.kind == "contract" and s.profile.level < Rules.CONTRACT_LEVEL
					or task.kind == "scout" and s.profile.level < Scouts.LEVEL
					or task.kind == "upgrade" and not s.profile.research.mk2
					or task.kind == "stage" and not s.profile.research.rocketry
					or task.kind == "deliver" and not s.profile.run.core[task.item]
				then
					bad[task.kind] = s.profile.level
				end
			end
		end
	end
	check("no impossible tasks", next(bad) == nil, next(bad))
	for kind in Tasks.kinds do
		check(`{kind} is asked sometimes`, kinds[kind] == true or kind == "launch", kind)
	end
end

-- Flying away changes prices and items, and the tasks with them.
do
	clock = FIRST
	local s = busy(2)
	s.profile.best = 3
	s.profile.tasks.list = {
		{ kind = "deliver", goal = 100, got = 20, claimed = false, item = "gear" },
		{ kind = "earn", goal = 8000, got = 4000, claimed = false },
		{ kind = "stage", goal = 1, got = 1, claimed = false },
	}
	s.profile.rocket.launched = true
	s:travel(3)
	local list = s.profile.tasks.list
	check("no deliveries from another planet", list[1].kind ~= "deliver" and list[1].got == 0, list[1].kind)
	check("prices grow, and the goal with them", list[2].goal == Economy.round(8000 * 64 / 8) and near(list[2].got / list[2].goal, 0.5), list[2].goal)
	check("finished stays finished", list[3].kind == "stage" and (s:claimTask(false, 3)))
end

-- The voyage ---------------------------------------------------------------------------------------------------
do
	clock = FIRST
	local s = busy()
	local voyage = s.profile.voyage
	check("a new voyage", voyage.number == 700 and voyage.ly == 0, voyage.number)
	check("no stop yet", s:claimStop() == false)
	s:give({ ly = Voyage.STEP - 1 })
	check("almost", s:claimStop() == false and noted(s, "stop") == nil)
	s:give({ ly = 1 })
	check("the first stop", noted(s, "stop").stop == 1 and (s:claimStop()))
	check("once", s:claimStop() == false)
	s:give({ ly = Voyage.STEP * 40 })
	local looks, relics = 0, 0
	for stop = 2, #Voyage.stops do
		local ok, got = s:claimStop()
		check(`stop {stop} gives something`, ok and next(got) ~= nil)
		looks += if got.cosmetic then 1 else 0
		relics += if got.relic then 1 else 0
	end
	check("the end", s:claimStop() == false)
	check("four looks and four relics", looks == 4 and relics == 4, `{looks} {relics}`)
	local theme = Voyage.theme(700).id
	for _, kind in Cosmetics.kinds do
		check(`the {kind} is theirs`, s:owns(Cosmetics.byId[`{kind}_{theme}`]) and (s:equip(`{kind}_{theme}`)))
	end
	check("not the ones of another voyage", s:equip(`belt_{Voyage.theme(701).id}`) == false and s:buyCosmetic(`belt_{Voyage.theme(701).id}`) == false)
	for number = 0, 9 do
		for stop in Voyage.stops do
			local reward = Voyage.reward(number, stop, {})
			check("every look exists", not reward.cosmetic or Cosmetics.byId[reward.cosmetic] ~= nil and Cosmetics.byId[reward.cosmetic].voyage == Voyage.theme(number).id, reward.cosmetic)
			check("and the list stays as it is", Voyage.stops[stop].cosmetic == nil)
		end
	end

	-- the last week counts double
	clock = FIRST + 20 * DAY
	check("three weeks normal", s:give({ ly = 10 }).ly == 10)
	clock = FIRST + 21 * DAY
	check("the last week double", s:give({ ly = 10 }).ly == 20)

	-- away when the voyage ends: what was reached is paid, with the looks of the old voyage
	s = busy()
	s.profile.voyage.ly = Voyage.STEP * 5
	s.profile.voyage.claimed = 3
	s = reopen(s, FIRST + 40 * DAY - clock)
	local left = noted(s, "leftovers")
	check("the old voyage is paid", left ~= nil and left.count == 2 and #left.reward.relics == 1 and left.reward.cosmetics[1] == `laser_{theme}`, left and left.count)
	check("and a new one begins", s.profile.voyage.number == 701 and s.profile.voyage.ly == 0 and s.profile.voyage.claimed == 0)
	-- the theme comes back: Flux instead of a look somebody has
	local again = Voyage.reward(700 + #Voyage.themes, 5, s.profile.owned)
	check("no double looks", again.cosmetic == nil and again.flux > 0)
	-- is the road short enough? about every second day should do
	local perDay = 0
	for _, reward in Tasks.dailyRewards do
		perDay += reward.ly
	end
	perDay += Tasks.dailyBonus.ly
	local all = perDay * 28 + 4 * 3 * Tasks.weeklyReward.ly
	local need = Voyage.STEP * #Voyage.stops
	check("half of the days are enough", need < all * 0.55, `{need} of {all}`)
	check("but not a weekend", need > perDay * 10, need / perDay)
end

-- Relics -----------------------------------------------------------------------------------------------------------
do
	clock = FIRST
	check("eight sets of five", #Relics.sets == 8 and #Relics.list == 40)
	local s = start()
	for _ = 1, Relics.FIRST_DIG - 1 do
		rock(s)
	end
	check("not yet", s.profile.stats.relics == 0)
	rock(s)
	local note = noted(s, "relic")
	check("the first one comes soon", s.profile.stats.relics == 1 and note.relic ~= nil and Relics.byId[note.relic.id].set == "workshop", s.profile.stats.relics)
	local found = 0
	for n = 1, 600 do
		local before = s.profile.stats.relics
		rock(s)
		if s.profile.stats.relics > before then
			found += 1
			check(`relic {found} after {Relics.DIG[found]} rocks`, n == Relics.DIG[found], n)
		end
	end
	check("three a day", found == 3, found)
	check("four different ones", Relics.count(s.profile.relics) == 4)
	clock += DAY
	pass(s, 1)
	check("a new day, new rocks", s.profile.dig.rocks == 0 and s.profile.dig.found == 0)
	for _ = 1, Relics.DIG[1] do
		rock(s)
	end
	local workshop = Relics.setById.workshop
	check("the set is complete, without doubles", Relics.stars(s.profile.relics, workshop) == 1 and s.profile.stats.relics == 5)
	check("somebody says so", noted(s, "relic").relic.set == "workshop")
	check("a set helps for ever", near(s:priceOf("iron_ore"), 1 + workshop.each / 100), s:priceOf("iron_ore"))

	-- a drone cannot find relics: that pass costs Robux
	s = start()
	local patch = Planets.list[1].patches[1]
	for _ = 1, 400 do
		s:mine(patch.x, patch.z, true)
	end
	check("drones find no relics", s.profile.stats.relics == 0 and s.profile.dig.rocks == 0)

	-- nothing with luck in it is for sale
	for key, product in Config.products do
		s = start()
		s:grantProduct(key)
		check(`{key} gives no relic`, s.profile.stats.relics == 0 and next(s.profile.relics) == nil and not product.relic and not product.ly)
	end
	check("a bought reward never has one", s:give({ relic = "dig" }, true).relic == nil)

	-- each set comes from its own place, up to three stars, and then the museum is full
	s = start()
	local seen = {}
	for n = 1, 40 * Relics.STARS do
		local source = if n % 3 == 0 then "scout" elseif n % 3 == 1 then "choir" else "dig"
		local relic = s:give({ relic = source }).relic
		if not relic or relic.stars > 3 then
			check("every relic is useful", false, n)
			break
		end
		seen[relic.id] = (seen[relic.id] or 0) + 1
	end
	for _, relic in Relics.list do
		check(`{relic.id} three times`, seen[relic.id] == 3, seen[relic.id])
	end
	local flux = s.profile.flux
	local got = s:give({ relic = "dig" })
	check("a full museum pays Flux", got.relic == nil and got.flux >= Relics.SPARE_FLUX and s.profile.flux == flux + got.flux)
	local plain = start()
	check("bonuses: credits", near(s:priceOf("iron_ore"), 1.12), s:priceOf("iron_ore"))
	check("bonuses: machines", near(s.factory.speedMult, 1.12) and near(s.factory.drillMult, 1.15) and near(s.factory.powerMult, 1.15))
	check("bonuses: Surge", Rules.surgeSeconds(s.profile) == Rules.surgeSeconds(plain.profile) + 6)
	check("bonuses: away", near((s:offlineRules()), Config.OFFLINE_RATE + 0.15), (s:offlineRules()))
	check("bonuses: Flux", s:earnFlux(100) == 115)
	local text = Relics.pack(s.profile.relics)
	check("packed for the neighbours", #text == 40 and Relics.unpack(text).stone_gear == 3 and next(Relics.unpack(Relics.pack({}))) == nil)
	for _, set in Relics.sets do
		check(`{set.id} says what it does`, string.find(Relics.describe(set, 2), tostring(set.each * 2), 1, true) ~= nil and not string.find(Relics.describe(set, 2), "%s", 1, true), Relics.describe(set, 2))
	end
end

-- Scouts ---------------------------------------------------------------------------------------------------------------
do
	clock = FIRST
	local s = start()
	check("no ship yet", s:sendScout(1, "belt") == false)
	s = busy()
	check("one ship at first", s:sendScout(2, "belt") == false and s:sendScout(0, "belt") == false and s:sendScout("1", "belt") == false and s:sendScout(1, "moon") == false)
	s:setKeep("steel", 10)
	check("send", (s:sendScout(1, "belt")))
	local ship = s.profile.scouts[1]
	check("it asks for something the factory makes", ship.to == "belt" and s.profile.run.core[ship.item] ~= nil and ship.n >= 3, ship.item)
	check("busy", s:sendScout(1, "belt") == false)
	check("the Core wants it", s:wants()[ship.item] == ship.n)
	local before = s.profile.credits
	s:receive(ship.item, ship.n - 1)
	check("loading comes before selling", ship.got == ship.n - 1 and s.profile.credits == before and ship.back == 0)
	check("not back yet", s:collectScout(1) == false)
	s:receive(ship.item, 5)
	check("it leaves when it is full", ship.back == clock + 300 and noted(s, "scout_left").ship == 1 and s.profile.credits > before, ship.back - clock)
	check("too late to change your mind", s:recallScout(1) == false)
	pass(s, 299)
	check("still away", s:collectScout(1) == false and noted(s, "scout_home") == nil)
	pass(s, 2)
	check("home", noted(s, "scout_home").trip == "belt")
	local ok, got = s:collectScout(1)
	check("the first trip finds a relic", ok and got.reward.relic ~= nil and got.reward.credits > 0 and #got.report > 5)
	check("free again", s.profile.scouts[1].to == "" and s:collectScout(1) == false)

	-- a trip goes on while the game is closed, and the ship waits
	s:sendScout(1, "edge")
	s:receive(s.profile.scouts[1].item, 1e5)
	check("a long trip", s.profile.scouts[1].back > clock + 7 * 3600)
	s = reopen(s, 30 * DAY)
	check("it waited for a month", noted(s, "scout_home") == nil and s.profile.scouts[1].told)
	ok, got = s:collectScout(1)
	check("the edge always has a relic", ok and got.reward.relic ~= nil)

	-- changing your mind while loading, and storage that helps
	s = busy()
	s:setKeep("circuit", 500)
	s:setKeep("steel", 500)
	s:receive("circuit", 400)
	s:receive("steel", 400)
	local items = s.profile.stock.circuit + s.profile.stock.steel
	s:sendScout(1, "edge")
	ship = s.profile.scouts[1]
	if ship.back == 0 then
		check("take it back", (s:recallScout(1)) and s.profile.stock.circuit + s.profile.stock.steel == items, ship.item)
	else
		check("storage fills it at once", s.profile.stock.circuit + s.profile.stock.steel == items - ship.n)
	end
	-- leaving the planet while it is loading
	s = busy()
	s:sendScout(1, "nebula")
	s.profile.best = 2
	s.profile.rocket.launched = true
	s:travel(2)
	check("a new planet, a free ship", s.profile.scouts[1].to == "" and #s.profile.scouts == 3)
	-- more launches, more ships
	check("ships join with launches", Scouts.count(0) == 1 and Scouts.count(1) == 2 and Scouts.count(8) == 3)
	-- a beginner without a factory can still fill one
	s = start()
	level(s, Scouts.LEVEL)
	s:sendScout(1, "belt")
	check("simple supplies", s.profile.scouts[1].item == "iron_ingot" and s.profile.scouts[1].n <= 20, s.profile.scouts[1].n)
	-- the bonus of the lost fleet
	s = busy()
	for _, relic in Relics.setById.fleet.relics do
		s.profile.relics[relic.id] = 2
	end
	s:sendScout(1, "station")
	s:receive(s.profile.scouts[1].item, 1e5)
	check("faster with the Lost Fleet", s.profile.scouts[1].back - clock == 1800 * 0.9, s.profile.scouts[1].back - clock)
end

-- Flight plans -------------------------------------------------------------------------------------------------------------
do
	clock = FIRST
	local function fly(s, planet, plan)
		s.profile.best = 5
		s.profile.rocket.launched = true
		s:travel(planet, plan)
		return s
	end
	local s = fly(busy(), 1, "trade")
	check("plans need launches", s.profile.flight == "classic")
	s.profile.stats.launches = 10
	fly(s, 1, "nonsense")
	check("nonsense is the normal way", s.profile.flight == "classic")
	fly(s, 1, "race")
	check("a race needs a time to beat", s.profile.flight == "classic")
	local price = s:priceOf("gear")
	local parts = s:rocketNeeds()[1].hull_panel
	fly(s, 1, "trade")
	check("Trade Route", s.profile.flight == "trade" and near(s:priceOf("gear"), price * 1.5) and s:rocketNeeds()[1].hull_panel == math.ceil(parts * 1.5), s:rocketNeeds()[1].hull_panel)
	fly(s, 1, "paper")
	check("Paper Rocket", near(s:priceOf("gear"), price * 0.75) and s:rocketNeeds()[1].hull_panel == parts * 0.6, s:rocketNeeds()[1].hull_panel)
	local plainSurge = Rules.surgeSeconds({ flight = "classic", perks = {}, relics = {} })
	fly(s, 1, "storm")
	s.profile.surge = 0
	s:charge(10)
	check("Storm Season", s.profile.surge == 20 and Rules.surgeSeconds(s.profile) == plainSurge * 2 and near(s.factory.speedMult, 0.85))
	fly(s, 1, "dark")
	check("Lights Out", near(s.factory.powerMult, 0.5))
	fly(s, 1, "tiny")
	s.profile.credits = 1e12
	check("Tiny Island", (s:buyLand()) and (s:buyLand()) and s:buyLand() == false and s.profile.land == 3, s.profile.land)
	fly(s, 1, "deals")
	s:receive("gear", 200)
	pass(s, 1)
	local deal = s.profile.offers[1]
	local base = Economy.itemPrice(deal.item, 1, 0) * deal.n
	check("Handshake", deal.credits > base * 1.6 * 2.4 and near(s:priceOf("gear"), price * 0.65), deal.credits / base)
	fly(s, 1, "stars")
	math.randomseed(3)
	local star = s:meteor("meteor")
	fly(s, 1, "classic")
	math.randomseed(3)
	check("Falling Sky", near(star.credits, 2 * s:meteor("meteor").credits), star.credits)

	-- every plan can be finished on every planet: the land it leaves is enough for all ores
	for index, planet in Planets.list do
		local reachable = {}
		for _, patch in planet.patches do
			if patch.land <= Flights.byId.tiny.land then
				reachable[patch.ore] = true
			end
		end
		for _, patch in planet.patches do
			check(`Tiny Island on {planet.id}`, reachable[patch.ore] == true, patch.ore)
		end
		check("numbers", index >= 1)
	end

	-- medals, records and Star Cores
	local function launch(p, plan, seconds)
		for _, node in Research.list do
			p.profile.research[node.id] = true
		end
		fly(p, 1, plan)
		p.profile.run.seconds = seconds
		for _, needs in p:rocketNeeds() do
			for item, n in needs do
				p:receive(item, n)
			end
		end
		local cores = p.profile.cores
		local expected = Rules.coreReward(p.profile, seconds)
		local ok, result = p:launch()
		check(`launch {plan}`, ok and result.cores == expected and p.profile.cores == cores + expected, result)
		return result
	end
	s = busy()
	s.profile.stats.launches = 10
	local first = launch(s, "classic", 3000)
	check("the first medal and time", first.medal and first.record == 0 and s.profile.records[1] == 3000 and s.profile.medals.classic_1)
	local ly = s.profile.voyage.ly
	local second = launch(s, "classic", 4000)
	check("no second medal, no worse record", not second.medal and second.record == 3000 and s.profile.records[1] == 3000)
	check("launches are light-years", second.ly == Rewards.LAUNCH_LY and s.profile.voyage.ly == ly + second.ly)
	local normal = Economy.coreReward(1, s.profile.launches[1], 0, {})
	local fast = launch(s, "race", 2900)
	check("winning the race", fast.cores == math.floor(normal * 1.75 + 0.5) and s.profile.records[1] == 2900, fast.cores)
	normal = Economy.coreReward(1, s.profile.launches[1], 0, {})
	local slow = launch(s, "race", 2950)
	check("losing the race", slow.cores == normal, slow.cores)
	normal = Economy.coreReward(1, s.profile.launches[1], 0, {})
	check("a harder way pays more", launch(s, "tiny", 5000).cores == math.floor(normal * 1.5 + 0.5))
	check("three medals", Flights.medals(s.profile) == 3 and s.profile.stats.medals == 3, s.profile.stats.medals)
	for _, flight in Flights.list do
		check(`{flight.id} is explained`, #flight.good > 10 and #flight.bad > 5 and flight.icon ~= "")
	end
	check("the first plan is always open", Flights.locked(start().profile, Flights.list[1], 1) == nil)
end

-- The Nova ------------------------------------------------------------------------------------------------------------------
do
	local s = busy()
	s.sparks = 0
	s:meteor("meteor")
	s.profile.surge = 100
	s:startSurge()
	check("playing gives sparks", s.sparks == Nova.sparks.catch + Nova.sparks.surge, s.sparks)
	check("they count for the week", s.profile.helped.n >= s.sparks and s.profile.helped.week == Calendar.week(Calendar.day(clock)))
	local nova = NovaCharge.new()
	nova:add("Ada", 30)
	nova:add("Bo", 40)
	check("not full", not nova:isFull(1))
	nova:add("Ada", 15)
	check("full for one", nova:isFull(1) and not nova:isFull(2))
	nova:add("Cy", 1)
	nova:add("Di", 2)
	local names = nova:burst()
	check("the best helpers", table.concat(names, " ") == "Ada Bo Di", table.concat(names, " "))
	check("and it starts again", nova.charge == 0 and #nova:burst() == 0)
	local alone, together = Nova.minutes(1), Nova.minutes(8)
	check("better together", together > alone and Nova.goal(8) / 8 < Nova.goal(1))
	local boost = s.profile.boost
	local got = s:nova(4)
	check("everybody gets it", s.profile.boost == boost + Nova.minutes(4) * 60 and got.flux >= Nova.FLUX and got.ly == Nova.LY)
end

-- Neighbours, invites and coming back -------------------------------------------------------------------------------------------
do
	clock = FIRST
	local s, owner = busy(), busy()
	check("a heart", (s:giveHeart(501)) and s.profile.stats.hearts == 1)
	owner:gotHeart("Ada")
	check("the owner hears it", noted(owner, "loved").from == "Ada" and owner.profile.stats.loved == 1)
	check("one for each factory", s:giveHeart(501) == false)
	for id = 502, 505 do
		s:giveHeart(id)
	end
	check("five a day", s:giveHeart(506) == false and s.profile.stats.hearts == 5)
	clock += DAY
	check("more tomorrow", s:canHeart(501) and (s:giveHeart(501)))

	s = start()
	local flux = s.profile.flux
	s:wasInvited("Ada")
	s:wasInvited("Bo")
	check("a present for new friends, once", s.profile.flux == flux + Rewards.invited.flux and noted(s, "invited").friend == "Ada")
	s = busy()
	flux = s.profile.flux
	s:didInvite(3)
	check("and for whoever invited them", s.profile.flux == flux + 3 * Rewards.inviter.flux and noted(s, "inviter").count == 3)
	s:didInvite(1000)
	check("not for ever", s.profile.stats.invites == Rewards.INVITES)

	s = busy()
	check("nothing for staying", s:claimComeback() == false)
	s = reopen(s, 2 * DAY)
	check("two days are normal", s.profile.back == 0)
	s = reopen(s, 5 * DAY)
	check("five days: welcome back", s.profile.back == 5, s.profile.back)
	s = reopen(s)
	check("it waits", s.profile.back == 5)
	check("collect", (s:claimComeback()) and s:claimComeback() == false)
end

-- The menu that grows ----------------------------------------------------------------------------------------------------------------
do
	local s = start()
	local open = Rules.menu(s.profile)
	local n = 0
	for _, on in open do
		n += if on then 1 else 0
	end
	check("a beginner sees almost nothing", n == 1 and open.more, n)
	for i, quest in Quests.planets[1] do
		local panel = string.match(quest.guide or "", "^panel:(%w+)$")
		s.profile.quests[1] = i
		if panel then
			check(`quest {quest.id} needs the {panel} button`, Rules.menu(s.profile)[panel] == true)
		end
	end
	s = start()
	s.profile.stats.launches = 1
	level(s, 6)
	for name, on in Rules.menu(s.profile) do
		check(`{name} after the first launch`, on == true)
	end
end

print(`{passed} passed, {failed} failed`)
