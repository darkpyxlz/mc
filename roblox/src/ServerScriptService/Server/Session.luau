--!strict
-- The rules of the game for one player. No Roblox services are used in here, so the whole
-- game can be played by a test script outside Roblox (see tests/).
--
-- Anything a player can trigger returns  true, result  or  false, "reason to show them".

local Buildings = require("@game/ReplicatedStorage/Shared/Buildings")
local Calendar = require("@game/ReplicatedStorage/Shared/Calendar")
local Config = require("@game/ReplicatedStorage/Shared/Config")
local Cosmetics = require("@game/ReplicatedStorage/Shared/Cosmetics")
local Economy = require("@game/ReplicatedStorage/Shared/Economy")
local Factory = require("@game/ReplicatedStorage/Shared/Factory")
local Flights = require("@game/ReplicatedStorage/Shared/Flights")
local Grid = require("@game/ReplicatedStorage/Shared/Grid")
local Items = require("@game/ReplicatedStorage/Shared/Items")
local Market = require("@game/ReplicatedStorage/Shared/Market")
local Nova = require("@game/ReplicatedStorage/Shared/Nova")
local Perks = require("@game/ReplicatedStorage/Shared/Perks")
local Planets = require("@game/ReplicatedStorage/Shared/Planets")
local Quests = require("@game/ReplicatedStorage/Shared/Quests")
local Recipes = require("@game/ReplicatedStorage/Shared/Recipes")
local Relics = require("@game/ReplicatedStorage/Shared/Relics")
local Research = require("@game/ReplicatedStorage/Shared/Research")
local Rewards = require("@game/ReplicatedStorage/Shared/Rewards")
local Rules = require("@game/ReplicatedStorage/Shared/Rules")
local Scouts = require("@game/ReplicatedStorage/Shared/Scouts")
local Explore = require("@game/ServerScriptService/Server/Explore")
local Goals = require("@game/ServerScriptService/Server/Goals")

export type Env = {
	now: () -> number, -- unix time
	random: () -> number, -- 0 to 1
	notify: (kind: string, data: any) -> (), -- tell this player about something
}

local HOT_SECONDS = 300
local OFFER_COUNT = 3
local OFFER_SECONDS = 480
local MAX_BLUEPRINT_ROWS = 500

local Session = {}
Session.__index = Session

-- Profile -------------------------------------------------------------------------

local function newRun()
	return {
		earned = 0, -- credits earned on this planet
		made = {} :: { [string]: number },
		core = {} :: { [string]: number }, -- items that reached the Core
		mined = 0,
		surges = 0,
		contracts = 0,
		seconds = 0,
	}
end

-- Stage lists always have one entry per stage: saving drops everything after a gap in a list.
local function newRocket()
	return { got = { {}, {}, {}, {}, {} }, done = { false, false, false, false, false }, launched = false }
end

function Session.newProfile(now: number): any
	return {
		v = 1,
		credits = Planets.list[1].start,
		flux = 25,
		cores = 0,
		coresEver = 0,
		xp = 0,
		level = 1,
		planet = 1,
		galaxy = 0,
		best = 1, -- furthest planet open in this galaxy
		launches = { 0, 0, 0, 0, 0 }, -- from each planet in this galaxy
		research = {},
		project = nil, -- { id, got }
		perks = {},
		land = 1,
		uplink = 0,
		layout = "",
		stock = {},
		keep = {},
		run = newRun(),
		quests = { 1, 1, 1, 1, 1 }, -- current quest on each planet
		offers = {},
		contracts = {},
		contractId = 0,
		offerTimer = 0,
		rocket = newRocket(),
		flight = "classic", -- how this run is played, see Flights.luau
		medals = {}, -- "plan_planet" -> true
		records = { 0, 0, 0, 0, 0 }, -- fastest launch from each planet, in seconds played
		stats = {
			mined = 0, placed = 0, earned = 0, made = 0, contracts = 0, launches = 0, research = 0,
			surges = 0, meteors = 0, dailies = 0, upgrades = 0, minutes = 0,
			tasks = 0, relics = 0, scouts = 0, medals = 0, nova = 0,
			hearts = 0, -- given to other factories
			loved = 0, -- hearts this factory got
			invites = 0, -- friends who joined through an invite
		},
		tasks = Goals.newTasks(),
		weekly = Goals.newWeekly(),
		voyage = Goals.newVoyage(),
		relics = {}, -- relic id -> stars
		dig = Explore.newDig(),
		scouts = Explore.newScouts(),
		given = { day = 0, ids = {} }, -- owners of the factories that got a heart today
		helped = { week = 0, n = 0 }, -- sparks given to the Nova this week
		back = 0, -- days somebody was away, until they collect the present for it
		achievements = {}, -- id -> tiers claimed
		owned = {}, -- cosmetics
		equipped = table.clone(Cosmetics.default),
		daily = { day = 0, streak = 0 },
		vipDay = 0,
		gifts = { day = 0, seconds = 0, claimed = {} },
		codes = {},
		receipts = {},
		bought = {}, -- one-time products
		boost = 0, -- seconds of 2x left, only counts down while playing
		surge = 0, -- charge, 0 to 100
		blueprints = {}, -- list of { name, text }
		last = {}, -- planet number as text -> the factory that stood there
		plan = nil, -- factory being rebuilt by drones
		rate = 0, -- credits per second without temporary boosts
		offline = nil, -- { seconds, credits } waiting to be claimed
		seen = {}, -- items discovered, for the codex
		settings = {},
		flags = {},
		lastSeen = now,
		created = now,
	}
end

-- Fills in anything missing from an older save.
function Session.migrate(profile: any, now: number): any
	local fresh = Session.newProfile(now)
	local function fill(into: any, from: any)
		for key, value in from do
			if into[key] == nil then
				into[key] = value
			elseif type(value) == "table" and type(into[key]) == "table" then
				fill(into[key], value)
			end
		end
	end
	fill(profile, fresh)
	return profile
end

function Session.new(profile: any, env: Env)
	local self = setmetatable({}, Session)
	self.profile = profile
	self.env = env

	-- set from outside
	self.passes = {} :: { [string]: boolean }
	self.plus = false
	self.group = false
	self.friends = 0
	self.serverBoost = false
	self.event = nil :: { kind: string, sell: number?, power: number?, item: string? }?

	-- live state that is not saved
	self.surgeLeft = 0
	self.hot = nil :: { item: string, left: number }?
	self.hotTimer = 60
	self.income = 0 -- shown on screen: credits per second right now
	self.window = 0 -- credits earned since the last second
	self.windowBase = 0
	self.clock = 0
	self.seconds = 0
	self.itemRate = {} :: { [string]: number } -- made per second
	self.coreRate = {} :: { [string]: number } -- arriving at the Core per second
	self.arrived = {} :: { [string]: number }
	self.madeBefore = {} :: { [string]: number }
	self.sold = {} :: { [string]: { number } } -- item -> { count, credits } since last sent
	self.changes = {} :: { any } -- layout changes to send to everyone
	self.undo = {} :: { any }
	self.dirty = {} :: { [string]: boolean } -- parts of the profile that changed
	self.questValue = nil :: number?
	self.sparks = 0 -- for the Nova on the plaza, taken by the server every second

	self.factory = Factory.new(profile.planet, profile.land)
	self:hook()
	self.factory:load(profile.layout)
	self:applyBonuses()
	self:offlineEarnings()
	Explore.newDay(self :: any, Calendar.day(env.now()))
	Explore.arrivals(self :: any, true)
	Goals.refresh(self :: any)
	return self
end

export type Session = typeof(Session.new({} :: any, {} :: any))

-- Connects a new factory to the rules.
function Session.hook(self: Session)
	local factory = self.factory
	factory.canUse = function(recipe: string): boolean
		return Research.recipeOpen(self.profile.research, recipe)
	end
	factory.takeStock = function(item: string, n: number): number
		local stock = self.profile.stock
		local got = math.min(n, stock[item] or 0)
		if got > 0 then
			stock[item] -= got
			self.dirty.stock = true
		end
		return got
	end
end

local function touch(self: Session, ...: string)
	for _, key in { ... } do
		self.dirty[key] = true
	end
end

function Session.tell(self: Session, kind: string, data: any)
	self.env.notify(kind, data)
end

-- Something was done that also charges the Nova on the plaza.
function Session.help(self: Session, what: string, n: number?)
	local sparks = Nova.sparks[what] * (n or 1)
	local profile = self.profile
	local week = Calendar.week(Calendar.day(self.env.now()))
	if profile.helped.week ~= week then
		profile.helped = { week = week, n = 0 }
	end
	profile.helped.n += sparks
	profile.stats.nova += sparks
	self.sparks += sparks
end

local function count(self: Session, kind: string, n: number, item: string?)
	Goals.count(self :: any, kind, n, item)
end

-- Bonuses -------------------------------------------------------------------------

function Session.applyBonuses(self: Session)
	Rules.tune(self.factory, self.profile, if self.event and self.event.power then self.event.power else 1)
end

-- Everything that multiplies what you sell: list of { name, multiplier, temporary }
function Session.multipliers(self: Session): { { any } }
	local profile = self.profile
	local out: { { any } } = {}
	local function add(name: string, mult: number, temporary: boolean?)
		if math.abs(mult - 1) > 0.0001 then
			table.insert(out, { name, mult, temporary or false })
		end
	end
	add("Market Uplink", 1 + profile.uplink * Economy.UPLINK_STEP)
	add("Trade research", 1 + Research.bonus(profile.research, "sell"))
	add("Star Trader perk", 1 + Perks.value(profile.perks, "profit") / 100)
	add("Museum", 1 + Relics.bonus(profile.relics, "profit") / 100)
	add(Flights.of(profile).name, Flights.of(profile).sell or 1)
	add("Engineer level", 1 + (profile.level - 1) * 0.01)
	add("2x Credits", if self.passes.double_credits then 2 else 1)
	add("VIP", if self.passes.vip then 1.2 else 1)
	add("Roblox Plus", if self.plus then 1.1 else 1)
	add("Group member", if self.group then 1.05 else 1)
	add("Friends here", 1 + math.min(5, self.friends) * Config.FRIEND_BONUS, true)
	add("2x Boost", if profile.boost > 0 then 2 else 1, true)
	add("Server Party", if self.serverBoost then 2 else 1, true)
	if self.event and self.event.sell and not self.event.item then
		add("Event", self.event.sell :: number, true)
	end
	return out
end

local function sellMults(self: Session): (number, number)
	local base, all = 1, 1
	for _, row in self:multipliers() do
		all *= row[2]
		if not row[3] then
			base *= row[2]
		end
	end
	return base, all
end

-- what only this item gets on top: today's market and the hot item
local function itemBonus(self: Session, item: string): number
	local bonus = Market.mult(item, self.profile.planet, Calendar.day(self.env.now()))
	if self.hot and self.hot.item == item then
		bonus *= 2
	end
	if self.event and self.event.item == item then
		bonus *= self.event.sell or 1
	end
	return bonus
end

-- credits for one of this item right now
function Session.priceOf(self: Session, item: string): number
	local _, all = sellMults(self)
	return Economy.itemPrice(item, self.profile.planet, self.profile.galaxy) * all * itemBonus(self, item)
end

-- Money and XP --------------------------------------------------------------------

function Session.addCredits(self: Session, n: number)
	self.profile.credits += n
	touch(self, "credits")
end

function Session.spend(self: Session, n: number): boolean
	if self.profile.credits < n then
		return false
	end
	self.profile.credits -= n
	touch(self, "credits")
	return true
end

-- Flux that was earned (not bought) gets the Flux Magnet and museum bonuses.
function Session.earnFlux(self: Session, n: number): number
	local bonus = Perks.value(self.profile.perks, "flux") + Relics.bonus(self.profile.relics, "flux")
	n = math.floor(n * (1 + bonus / 100) + 0.5)
	self.profile.flux += n
	touch(self, "flux")
	return n
end

function Session.addXp(self: Session, n: number)
	local profile = self.profile
	profile.xp += n
	while profile.xp >= Rewards.xpFor(profile.level) do
		profile.xp -= Rewards.xpFor(profile.level)
		profile.level += 1
		local flux = self:earnFlux(if profile.level % 5 == 0 then 25 else 5)
		self:tell("level", { level = profile.level, flux = flux })
		if profile.level == Scouts.LEVEL then
			table.insert(self.changes, { "fleet", self:fleet() })
		end
	end
	touch(self, "level")
end

-- a reward that grows with the player: this many minutes of their usual income
function Session.minutesOfIncome(self: Session, minutes: number): number
	return Economy.minutes(minutes, self.profile.rate, self.profile.planet, self.profile.galaxy)
end

-- Gives a reward table: credits, minutes or hours (of income), flux, boost (minutes), cosmetic,
-- ly (light-years) and relic (where it comes from: "dig", "scout" or "choir").
function Session.give(self: Session, reward: any, bought: boolean?): any
	local got: any = {}
	local credits = (reward.credits or 0) * Economy.planetPrice(self.profile.planet, self.profile.galaxy)
	if reward.minutes then
		credits += self:minutesOfIncome(reward.minutes)
	end
	if reward.hours then
		credits += self:minutesOfIncome(reward.hours * 60)
	end
	if credits > 0 then
		self:addCredits(credits)
		got.credits = credits
	end
	if reward.flux and reward.flux > 0 then
		if bought then
			self.profile.flux += reward.flux
			touch(self, "flux")
			got.flux = reward.flux
		else
			got.flux = self:earnFlux(reward.flux)
		end
	end
	if reward.boost then
		self.profile.boost += reward.boost * 60
		got.boost = reward.boost
		touch(self, "boost")
	end
	if reward.cosmetic then
		self.profile.owned[reward.cosmetic] = true
		got.cosmetic = reward.cosmetic
		touch(self, "cosmetics")
	end
	if reward.relic and not bought then
		local relic, spare = Explore.findRelic(self :: any, reward.relic)
		if relic then
			got.relic = relic
			table.insert(self.changes, { "museum", Relics.pack(self.profile.relics) })
			if relic.set then
				self:applyBonuses()
			end
		else
			got.flux = (got.flux or 0) + self:earnFlux(spare :: number)
		end
	end
	if reward.ly then
		local ly = Goals.addLy(self :: any, reward.ly)
		if ly > 0 then
			got.ly = ly
		end
	end
	return got
end

-- The Core ------------------------------------------------------------------------

function Session.rocketNeeds(self: Session): { { [string]: number } }
	return Rules.rocketNeeds(self.profile)
end

function Session.rocketOpen(self: Session): boolean
	return Rules.rocketOpen(self.profile)
end

-- everything scouts, contracts, research and the rocket are waiting for: { [item] = count }
function Session.wants(self: Session): { [string]: number }
	return Rules.wants(self.profile)
end

local function finishContract(self: Session, contract: any)
	local profile = self.profile
	local i = table.find(profile.contracts, contract)
	if i then
		table.remove(profile.contracts, i)
	end
	self:addCredits(contract.credits)
	profile.run.earned += contract.credits
	profile.stats.earned += contract.credits
	local flux = if contract.flux > 0 then self:earnFlux(contract.flux) else 0
	profile.run.contracts += 1
	profile.stats.contracts += 1
	touch(self, "contracts", "stats")
	count(self, "contract", 1)
	count(self, "earn", contract.credits)
	self:help("contract")
	self:tell("contract", { item = contract.item, n = contract.n, credits = contract.credits, flux = flux })
	self:addXp(contract.xp)
end

local function finishResearch(self: Session)
	local profile = self.profile
	local id = profile.project.id
	profile.project = nil
	profile.research[id] = true
	profile.stats.research += 1
	touch(self, "research", "stats")
	count(self, "research", 1)
	self:applyBonuses()
	self:tell("research", { id = id })
	self:addXp(60 + 30 * Research.byId[id].tier)
end

-- Hands items to whatever is waiting for them: scouts, research, the rocket, then contracts.
-- Returns what is left over.
local function useItems(self: Session, item: string, n: number): number
	local profile = self.profile
	n = Explore.load(self :: any, item, n)
	local project = profile.project
	if project and n > 0 then
		local need = Economy.researchItems(Research.byId[project.id], profile.perks)[item]
		if need then
			local give = math.min(n, math.max(0, need - (project.got[item] or 0)))
			if give > 0 then
				project.got[item] = (project.got[item] or 0) + give
				n -= give
				touch(self, "research")
				self:checkResearch()
			end
		end
	end
	if n > 0 and self:rocketOpen() then
		for i, needs in self:rocketNeeds() do
			if needs[item] and not profile.rocket.done[i] and n > 0 then
				local got = profile.rocket.got[i]
				local give = math.min(n, math.max(0, needs[item] - (got[item] or 0)))
				if give > 0 then
					got[item] = (got[item] or 0) + give
					n -= give
					touch(self, "rocket")
					self:checkStage(i, needs)
				end
			end
		end
	end
	for _, contract in table.clone(profile.contracts) do
		if contract.item == item and n > 0 then
			local give = math.min(n, contract.n - contract.got)
			contract.got += give
			n -= give
			touch(self, "contracts")
			if contract.got >= contract.n then
				finishContract(self, contract)
			end
		end
	end
	return n
end

function Session.checkResearch(self: Session)
	local project = self.profile.project
	if not project then
		return
	end
	for id, n in Economy.researchItems(Research.byId[project.id], self.profile.perks) do
		if (project.got[id] or 0) < n then
			return
		end
	end
	finishResearch(self)
end

function Session.checkStage(self: Session, i: number, needs: { [string]: number })
	local rocket = self.profile.rocket
	local got = rocket.got[i] or {}
	for id, n in needs do
		if (got[id] or 0) < n then
			return
		end
	end
	rocket.done[i] = true
	local done = self:stagesDone()
	table.insert(self.changes, { "rocket", table.clone(rocket.done) })
	touch(self, "rocket")
	count(self, "stage", 1)
	self:tell("stage", { stage = i, done = done, total = #Planets.list[self.profile.planet].rocket.stages })
	self:addXp(150)
end

-- Needing less (after buying a perk, or an update of the game) can finish something that
-- was almost done. Without this it would wait for ever for items nobody asks for anymore.
function Session.checkGoals(self: Session)
	self:checkResearch()
	if self:rocketOpen() then
		for i, needs in self:rocketNeeds() do
			if not self.profile.rocket.done[i] then
				self:checkStage(i, needs)
			end
		end
	end
end

function Session.stagesDone(self: Session): number
	return Rules.stagesDone(self.profile)
end

local function sell(self: Session, item: string, n: number)
	local profile = self.profile
	local base, all = sellMults(self)
	local value = Economy.itemPrice(item, profile.planet, profile.galaxy) * n
	local credits = value * all * itemBonus(self, item)
	profile.credits += credits
	profile.run.earned += credits
	profile.stats.earned += credits
	self.window += credits
	self.windowBase += value * base
	count(self, "earn", credits)
	local row = self.sold[item]
	if not row then
		row = { 0, 0 }
		self.sold[item] = row
	end
	row[1] += n
	row[2] += credits
	self.dirty.credits = true
end

-- Items arriving at the Core: first whatever is waiting for them, then storage, then the market.
function Session.receive(self: Session, item: string, n: number, byHand: boolean?)
	local profile = self.profile
	if not byHand then
		-- quests that ask for a delivery want to see a factory at work
		profile.run.core[item] = (profile.run.core[item] or 0) + n
		count(self, "deliver", n, item)
	end
	self.arrived[item] = (self.arrived[item] or 0) + n
	if not profile.seen[item] then
		profile.seen[item] = true
		touch(self, "seen")
	end
	n = useItems(self, item, n)
	local keep = profile.keep[item]
	if n > 0 and keep then
		local have = profile.stock[item] or 0
		local put = math.min(n, math.max(0, keep - have))
		if put > 0 then
			profile.stock[item] = have + put
			n -= put
			touch(self, "stock")
		end
	end
	if n > 0 then
		sell(self, item, n)
	end
end

-- When something new starts needing items, take them from storage first.
local function useStock(self: Session)
	local wants = self:wants()
	for item, have in table.clone(self.profile.stock) do
		if have > 0 then
			local want = math.min(have, wants[item] or 0)
			if want > 0 then
				local left = useItems(self, item, want)
				self.profile.stock[item] -= want - left
				touch(self, "stock")
			end
		end
	end
end

function Session.setKeep(self: Session, item: any, n: any): (boolean, any)
	if type(item) ~= "string" or not Items.byId[item] or type(n) ~= "number" or n ~= n then
		return false, "Unknown item"
	end
	n = math.clamp(math.floor(n), 0, 100000)
	self.profile.keep[item] = if n > 0 then n else nil
	touch(self, "stock")
	return true
end

function Session.sellStock(self: Session, item: any): (boolean, any)
	local have = if type(item) == "string" then self.profile.stock[item] or 0 else 0
	if have <= 0 then
		return false, "Nothing to sell"
	end
	self.profile.stock[item] = nil
	sell(self, item, have)
	touch(self, "stock")
	return true
end

-- Building ------------------------------------------------------------------------

function Session.unlocked(self: Session, t: string): boolean
	return Rules.unlocked(self.profile, t)
end

function Session.mkOpen(self: Session, mk: number): boolean
	return Rules.mkOpen(self.profile, mk)
end

local function rowOf(entity: Factory.Entity): any
	return {
		id = entity.id, t = entity.t, x = entity.x, y = entity.y, z = entity.z, r = entity.r, mk = entity.mk,
		recipe = entity.recipe, item = entity.item, ch = entity.ch,
	}
end
Session.rowOf = rowOf

function Session.costOf(self: Session, t: string, mk: number): number
	return Economy.buildCost(t, mk, self.profile.planet, self.profile.galaxy, self.profile.perks)
end

local function whole(n: any, low: number, high: number): boolean
	return type(n) == "number" and n == math.floor(n) and n >= low and n <= high
end

-- belts, splitters and friends can be swapped by building over them
local function swappable(a: Buildings.Building, b: Buildings.Building): boolean
	return a.category == b.category
		and (a.category == "Belts")
		and a.size[1] * a.size[2] == 1
		and b.size[1] * b.size[2] == 1
		and (a.layers or 1) == 1
		and (b.layers or 1) == 1
end

local function removeEntity(self: Session, entity: Factory.Entity)
	self.factory:remove(entity.id)
	table.insert(self.changes, { "del", entity.id })
	local def = entity.def
	if def.flux then
		self.profile.flux += def.flux
		touch(self, "flux")
	else
		self.profile.credits += self:costOf(entity.t, entity.mk)
		touch(self, "credits")
	end
end

local function addEntity(self: Session, row: any): Factory.Entity
	local entity = self.factory:add(row.t, row.x, row.y, row.z, row.r, row.mk, row.recipe, row.item, row.ch, row.id)
	table.insert(self.changes, { "add", rowOf(entity) })
	return entity
end

-- Checks and pays for one building. Returns it, or nil and the reason.
-- id: the number it had before, when undo brings it back.
local function placeOne(self: Session, raw: any, removed: { any }, id: number?): (Factory.Entity?, string?)
	if type(raw) ~= "table" or type(raw.t) ~= "string" then
		return nil, "Unknown building"
	end
	local def = Buildings.byId[raw.t]
	if not def then
		return nil, "Unknown building"
	end
	if not (whole(raw.x, -32, 31) and whole(raw.y, 0, 2) and whole(raw.z, -32, 31) and whole(raw.r, 0, 3)) then
		return nil, "Outside your land"
	end
	if not self:unlocked(raw.t) then
		return nil, `Research {Research.byId[def.unlock :: string].name} first`
	end
	if raw.y > 0 and not self.profile.research.elevation then
		return nil, `Research {Research.byId.elevation.name} first`
	end
	local mk = raw.mk or 1
	if not whole(mk, 1, def.maxMk or 1) or not self:mkOpen(mk) then
		return nil, "That upgrade is not researched yet"
	end
	local recipe = raw.recipe
	if recipe ~= nil then
		local info = if type(recipe) == "string" then Recipes.byId[recipe] else nil
		if not info or info.machine ~= raw.t or not Research.recipeOpen(self.profile.research, recipe) then
			recipe = nil
		end
	end
	local item = raw.item
	if item ~= nil and (type(item) ~= "string" or not Items.byId[item] or Items.byId[item].fluid) then
		item = nil
	end
	local ch = if whole(raw.ch, 1, 8) then raw.ch else 1
	if #self.factory.list >= Config.MAX_BUILDINGS then
		return nil, `Building limit reached ({Config.MAX_BUILDINGS})`
	end

	local factory = self.factory
	local ignore: { [number]: boolean }? = nil
	local old = factory.cells[Grid.key(raw.x, raw.y, raw.z)]
	if old and swappable(old.def, def) then
		if old.t == raw.t and old.r == raw.r and old.item == item then
			return nil, "" -- already there: skip quietly
		end
		if old.def.kind ~= "belt" and def.kind == "belt" then
			return nil, "" -- drawing a belt through a splitter keeps the splitter
		end
		ignore = { [old.id] = true }
	end
	local ok, why = factory:canPlace(raw.t, raw.x, raw.y, raw.z, raw.r, ignore)
	if not ok then
		return nil, why
	end
	if def.flux then
		if self.profile.flux < def.flux then
			return nil, "Not enough Flux"
		end
		self.profile.flux -= def.flux
		touch(self, "flux")
	else
		local cost = self:costOf(raw.t, mk)
		local refund = if ignore and old then self:costOf(old.t, old.mk) else 0
		if self.profile.credits + refund < cost then
			return nil, "Not enough credits"
		end
		self.profile.credits -= cost
		touch(self, "credits")
	end
	if ignore and old then
		table.insert(removed, rowOf(old))
		removeEntity(self, old)
	end
	local entity =
		addEntity(self, { t = raw.t, x = raw.x, y = raw.y, z = raw.z, r = raw.r, mk = mk, recipe = recipe, item = item, ch = ch, id = id })
	return entity, nil
end

local function remember(self: Session, step: any)
	table.insert(self.undo, step)
	if #self.undo > 30 then
		table.remove(self.undo, 1)
	end
end

-- Places a list of buildings, as many as fit and can be paid for.
-- Returns true, { placed = n, why = first problem }
function Session.place(self: Session, rows: any): (boolean, any)
	if type(rows) ~= "table" or #rows == 0 or #rows > MAX_BLUEPRINT_ROWS then
		return false, "Nothing to build"
	end
	local added, removed = {}, {}
	local why: string? = nil
	for _, raw in rows do
		local entity, problem = placeOne(self, raw, removed)
		if entity then
			table.insert(added, rowOf(entity))
			self.profile.stats.placed += 1
		elseif problem and problem ~= "" then
			why = why or problem
			if problem == "Not enough credits" then
				break
			end
		end
	end
	if #added == 0 then
		return false, why or "Already there"
	end
	remember(self, { added = added, removed = removed })
	touch(self, "stats")
	count(self, "place", #added)
	return true, { placed = #added, why = why, last = added[#added].id }
end

function Session.remove(self: Session, ids: any): (boolean, any)
	if type(ids) ~= "table" or #ids == 0 or #ids > Config.MAX_BUILDINGS then
		return false, "Nothing to remove"
	end
	local removed = {}
	for _, id in ids do
		local entity = if type(id) == "number" then self.factory.byId[id] else nil
		if entity then
			table.insert(removed, rowOf(entity))
			removeEntity(self, entity)
		end
	end
	if #removed == 0 then
		return false, "Nothing to remove"
	end
	remember(self, { added = {}, removed = removed })
	return true, { removed = #removed }
end

-- Moves buildings for free. moves = list of { id, x, y, z, r }
function Session.move(self: Session, moves: any): (boolean, any)
	if type(moves) ~= "table" or #moves == 0 or #moves > MAX_BLUEPRINT_ROWS then
		return false, "Nothing to move"
	end
	local factory = self.factory
	local before, after = {}, {}
	local ignore: { [number]: boolean } = {}
	for _, m in moves do
		local entity = if type(m) == "table" and type(m.id) == "number" then factory.byId[m.id] else nil
		if not entity or ignore[m.id] then
			return false, "That building is gone"
		end
		if not (whole(m.x, -32, 31) and whole(m.y, 0, 2) and whole(m.z, -32, 31) and whole(m.r, 0, 3)) then
			return false, "Outside your land"
		end
		if m.y > 0 and not self.profile.research.elevation then
			return false, `Research {Research.byId.elevation.name} first`
		end
		ignore[m.id] = true
		table.insert(before, rowOf(entity))
	end
	-- check the new spots against everything that is not moving, and against each other
	local taken: { [number]: boolean } = {}
	for i, m in moves do
		local old = before[i]
		local ok, why = factory:canPlace(old.t, m.x, m.y, m.z, m.r, ignore)
		if not ok then
			return false, why
		end
		local def = Buildings.byId[old.t]
		for _, key in Grid.cells(def.size, def.layers or 1, m.x, m.y, m.z, m.r) do
			if taken[key] then
				return false, "Something is in the way"
			end
			taken[key] = true
		end
	end
	for _, old in before do
		factory:remove(old.id)
		table.insert(self.changes, { "del", old.id })
	end
	for i, m in moves do
		local row = table.clone(before[i])
		row.x, row.y, row.z, row.r = m.x, m.y, m.z, m.r
		addEntity(self, row)
		table.insert(after, row)
	end
	remember(self, { moved = before })
	return true, { moved = #after }
end

function Session.undoLast(self: Session): (boolean, any)
	local step = table.remove(self.undo)
	if not step then
		return false, "Nothing to undo"
	end
	if step.moved then
		local back = {}
		for _, row in step.moved do
			table.insert(back, { id = row.id, x = row.x, y = row.y, z = row.z, r = row.r })
		end
		local ok, why = self:move(back)
		if ok then
			table.remove(self.undo) -- do not record the undo itself
		end
		return ok, why
	end
	for _, row in step.added do
		local entity = self.factory.byId[row.id]
		if entity then
			removeEntity(self, entity)
		end
	end
	local why: string? = nil
	for _, row in step.removed do
		local _, problem = placeOne(self, row, {}, row.id)
		why = why or problem
	end
	return true, { why = why }
end

local function change(self: Session, entity: Factory.Entity)
	table.insert(self.changes, { "set", rowOf(entity) })
end

-- Sets a recipe, a sorter or unloader item, or a warp colour.
function Session.configure(self: Session, id: any, what: any): (boolean, any)
	local entity = if type(id) == "number" then self.factory.byId[id] else nil
	if not entity or type(what) ~= "table" then
		return false, "That building is gone"
	end
	local kind = entity.def.kind
	if kind == "machine" then
		local recipe = what.recipe
		if recipe == nil then
			if entity.t ~= "smelter" then
				return false, "Choose a recipe"
			end
		else
			local info = if type(recipe) == "string" then Recipes.byId[recipe] else nil
			if not info or info.machine ~= entity.t then
				return false, "This machine cannot make that"
			end
			if not Research.recipeOpen(self.profile.research, recipe) then
				return false, `Research {Research.byId[Research.forRecipe[recipe]].name} first`
			end
		end
		self.factory:setRecipe(entity, recipe)
	elseif kind == "sorter" or kind == "unloader" then
		local item = what.item
		if item ~= nil and (type(item) ~= "string" or not Items.byId[item] or Items.byId[item].fluid) then
			return false, "Choose a solid item"
		end
		self.factory:setItem(entity, item)
	elseif kind == "warp_in" or kind == "warp_out" then
		if not whole(what.ch, 1, 8) then
			return false, "Choose a colour"
		end
		self.factory:setChannel(entity, what.ch)
	else
		return false, "Nothing to set"
	end
	change(self, entity)
	return true
end

function Session.rotate(self: Session, id: any): (boolean, any)
	local entity = if type(id) == "number" then self.factory.byId[id] else nil
	if not entity then
		return false, "That building is gone"
	end
	return self:move({ { id = entity.id, x = entity.x, y = entity.y, z = entity.z, r = (entity.r + 1) % 4 } })
end

-- Upgrades each building by one Mk, as many as can be paid for.
function Session.upgrade(self: Session, ids: any): (boolean, any)
	if type(ids) ~= "table" or #ids == 0 or #ids > Config.MAX_BUILDINGS then
		return false, "Nothing to upgrade"
	end
	local profile = self.profile
	local done = 0
	local why: string? = nil
	for _, id in ids do
		local entity = if type(id) == "number" then self.factory.byId[id] else nil
		if entity then
			local nextMk = entity.mk + 1
			if nextMk > (entity.def.maxMk or 1) then
				why = why or "Already at the highest level"
			elseif not self:mkOpen(nextMk) then
				why = why or `Research {Research.byId[(Buildings.mk[nextMk] :: any).unlock].name} first`
			else
				local cost = Economy.upgradeCost(entity.t, nextMk, profile.planet, profile.galaxy, profile.perks)
				if not self:spend(cost) then
					why = "Not enough credits"
					break
				end
				self.factory:setMk(entity, nextMk)
				change(self, entity)
				done += 1
			end
		end
	end
	if done == 0 then
		return false, why or "Nothing to upgrade"
	end
	profile.stats.upgrades += done
	touch(self, "stats")
	count(self, "upgrade", done)
	return true, { upgraded = done, why = why }
end

-- Land and market -------------------------------------------------------------------

function Session.buyLand(self: Session): (boolean, any)
	local profile = self.profile
	local nextLevel, why = Rules.nextLand(profile, self.passes.mega_island == true)
	if not nextLevel then
		return false, why
	end
	if not self:spend(Economy.landCost(nextLevel, profile.planet, profile.galaxy)) then
		return false, "Not enough credits"
	end
	profile.land = nextLevel
	self.factory:setLand(nextLevel)
	table.insert(self.changes, { "land", nextLevel })
	touch(self, "land")
	self:addXp(80)
	return true, { land = nextLevel }
end

function Session.buyUplink(self: Session): (boolean, any)
	local profile = self.profile
	if profile.uplink >= Economy.UPLINK_MAX then
		return false, "The Uplink is at full power"
	end
	if not self:spend(Economy.uplinkCost(profile.uplink, profile.planet, profile.galaxy)) then
		return false, "Not enough credits"
	end
	profile.uplink += 1
	touch(self, "land")
	return true, { uplink = profile.uplink }
end

-- Research --------------------------------------------------------------------------

function Session.startResearch(self: Session, id: any): (boolean, any)
	local profile = self.profile
	local node = if type(id) == "string" then Research.byId[id] else nil
	if not node then
		return false, "Unknown research"
	elseif profile.research[node.id] then
		return false, "Already finished"
	elseif profile.project then
		return false, "Finish your current project first"
	elseif node.tier > profile.planet and profile.galaxy == 0 then
		return false, `Fly to {Planets.list[node.tier].name} first`
	end
	for _, need in node.needs do
		if not profile.research[need] then
			return false, `Needs {Research.byId[need].name}`
		end
	end
	if not self:spend(Economy.researchCost(node, profile.galaxy, profile.perks)) then
		return false, "Not enough credits"
	end
	profile.project = { id = node.id, got = {} }
	touch(self, "research")
	useStock(self)
	self:checkResearch()
	return true
end

-- Gives everything back.
function Session.cancelResearch(self: Session): (boolean, any)
	local profile = self.profile
	local project = profile.project
	if not project then
		return false, "No project running"
	end
	profile.project = nil
	self:addCredits(Economy.researchCost(Research.byId[project.id], profile.galaxy, profile.perks))
	for item, n in project.got do
		profile.stock[item] = (profile.stock[item] or 0) + n
	end
	touch(self, "research", "stock")
	return true
end

-- Contracts --------------------------------------------------------------------------

function Session.contractSlots(self: Session): number
	return 2 + (if self.passes.vip then 1 else 0) + Perks.value(self.profile.perks, "slots")
end

local function makeOffer(self: Session): any
	local profile = self.profile
	-- pick from the most valuable things that reach the Core
	local choices = {}
	for item, rate in self.coreRate do
		if rate > 0.02 and not Items.byId[item].raw and not Items.byId[item].fluid then
			table.insert(choices, { item, Items.byId[item].price * math.min(1, rate * 4) })
		end
	end
	table.sort(choices, function(p: { any }, q: { any }): boolean
		return p[2] > q[2]
	end)
	local item = "iron_ingot"
	if #choices > 0 then
		local pool = math.min(#choices, 7)
		item = choices[math.min(pool, math.floor(self.env.random() * pool) + 1)][1]
	elseif self.env.random() < 0.4 then
		item = "copper_ingot"
	end
	for _, other in profile.offers do
		if other.item == item and #choices > 3 then
			-- avoid two offers for the same thing
			item = choices[math.min(#choices, math.floor(self.env.random() * #choices) + 1)][1]
			break
		end
	end
	local size = 1 + math.floor(self.env.random() * 3) -- 1 small, 2 medium, 3 large
	local seconds = ({ 60, 150, 300 })[size]
	local rate = math.max(self.coreRate[item] or 0, 0.12)
	local n = math.clamp(Economy.round(rate * seconds), 8, 1e6)
	local base = Economy.itemPrice(item, profile.planet, profile.galaxy)
	local permanent = sellMults(self)
	local mult = ({ 1.6, 1.8, 2 })[size] * (1 + Perks.value(profile.perks, "contracts") / 100)
	-- a flight plan about contracts makes other sales cheaper, but not contracts
	mult *= (Flights.of(profile).contract or 1) / (Flights.of(profile).sell or 1)
	profile.contractId += 1
	return {
		id = profile.contractId,
		item = item,
		n = n,
		got = 0,
		credits = Economy.round(base * permanent * n * mult),
		flux = ({ 3, 8, 15 })[size],
		xp = ({ 40, 70, 110 })[size],
		size = size,
	}
end

function Session.contractsOpen(self: Session): boolean
	return self.profile.level >= Rules.CONTRACT_LEVEL and self.profile.run.earned > 0
end

function Session.refreshOffers(self: Session)
	self.profile.offers = {}
	for _ = 1, OFFER_COUNT do
		table.insert(self.profile.offers, makeOffer(self))
	end
	self.profile.offerTimer = OFFER_SECONDS
	touch(self, "contracts")
end

function Session.acceptContract(self: Session, id: any): (boolean, any)
	local profile = self.profile
	if #profile.contracts >= self:contractSlots() then
		return false, "Finish a contract first"
	end
	for i, offer in profile.offers do
		if offer.id == id then
			table.remove(profile.offers, i)
			table.insert(profile.contracts, offer)
			touch(self, "contracts")
			useStock(self)
			return true
		end
	end
	return false, "That offer is gone"
end

function Session.dropContract(self: Session, id: any): (boolean, any)
	for i, contract in self.profile.contracts do
		if contract.id == id then
			table.remove(self.profile.contracts, i)
			touch(self, "contracts")
			return true
		end
	end
	return false, "That contract is gone"
end

function Session.rerollOffers(self: Session): (boolean, any)
	if not self:contractsOpen() then
		return false, `Contracts open at level {Rules.CONTRACT_LEVEL}`
	elseif self.profile.flux < 10 then
		return false, "Not enough Flux"
	end
	self.profile.flux -= 10
	touch(self, "flux")
	self:refreshOffers()
	return true
end

-- Mining and Surge --------------------------------------------------------------------

function Session.mine(self: Session, x: any, z: any, drone: boolean?): (boolean, any)
	if not (whole(x, -32, 31) and whole(z, -32, 31)) then
		return false, "Nothing to mine"
	end
	local patch = self.factory.ore[Grid.key(x, 0, z)]
	if not patch or patch.node then
		return false, "Nothing to mine"
	end
	local profile = self.profile
	-- worth one ore, or a small slice of your income once the factory is running
	local price = Economy.itemPrice(patch.ore, profile.planet, profile.galaxy)
	local n = math.max(1, math.floor(profile.rate * 0.05 / price))
	local crit = self.env.random() < 0.1
	if crit then
		n *= 5
	end
	if drone then
		n *= 2
	end
	profile.run.mined += 1
	profile.stats.mined += 1
	touch(self, "stats")
	self:receive(patch.ore, n, true)
	self:charge(if crit then 6 else 3)
	if not drone then
		-- relics and tasks are about digging yourself: a pass must not find them for you
		Explore.dig(self :: any)
		count(self, "mine", 1)
		self:help("mine")
	end
	return true, { ore = patch.ore, n = n, crit = crit }
end

function Session.charge(self: Session, n: number)
	if self.surgeLeft > 0 then
		return
	end
	local before = self.profile.surge
	self.profile.surge = math.min(100, before + n * (Flights.of(self.profile).surge or 1))
	if before < 100 and self.profile.surge >= 100 then
		self:tell("surge_ready", {})
	end
	touch(self, "surge")
end

function Session.startSurge(self: Session): (boolean, any)
	if self.surgeLeft > 0 then
		return false, "Already surging"
	elseif self.profile.surge < 100 then
		return false, "Surge is still charging"
	end
	self.profile.surge = 0
	self.surgeLeft = Rules.surgeSeconds(self.profile)
	self.profile.run.surges += 1
	self.profile.stats.surges += 1
	table.insert(self.changes, { "surge", self.surgeLeft })
	touch(self, "surge", "stats")
	count(self, "surge", 1)
	self:help("surge")
	return true, { seconds = self.surgeLeft }
end

-- A meteor (or a Flux crystal from the aurora) was caught.
function Session.meteor(self: Session, kind: string?): any
	self.profile.stats.meteors += 1
	touch(self, "stats")
	count(self, "catch", 1)
	self:help("catch")
	if kind == "flux" then
		return self:give({ flux = 2 })
	end
	local worth = Flights.of(self.profile).stars or 1
	local reward = self:give({ minutes = 0.6 * worth, flux = if self.env.random() < 0.35 then 3 * worth else 0 })
	self:charge(10)
	return reward
end

-- Rocket -----------------------------------------------------------------------------

function Session.canLaunch(self: Session): boolean
	return Rules.canLaunch(self.profile)
end

function Session.launch(self: Session): (boolean, any)
	if not self:canLaunch() then
		return false, "The rocket is not finished"
	end
	local profile = self.profile
	local planet = profile.planet
	local first = profile.launches[planet] == 0
	local seconds = profile.run.seconds
	local cores = Rules.coreReward(profile, seconds)
	-- a medal for the first launch with this flight plan from this planet, and the best time
	local medal = Flights.medal(Flights.of(profile).id, planet)
	local newMedal = not profile.medals[medal]
	if newMedal then
		profile.medals[medal] = true
		profile.stats.medals += 1
		self:earnFlux(Flights.MEDAL_FLUX)
	end
	local record = profile.records[planet]
	if record <= 0 or seconds < record then
		profile.records[planet] = seconds
	end
	profile.cores += cores
	profile.coresEver += cores
	profile.launches[planet] += 1
	profile.stats.launches += 1
	table.insert(self.changes, { "fleet", self:fleet() }) -- another scout may have joined
	profile.rocket.launched = true
	if profile.quests[planet] <= #Quests.planets[planet] then
		-- the last quest is always the launch: pay for it and close the chain
		local last = Quests.planets[planet][#Quests.planets[planet]]
		self:earnFlux(last.flux)
		profile.quests[planet] = #Quests.planets[planet] + 1
	end
	if planet < #Planets.list then
		profile.best = math.max(profile.best, planet + 1)
	end
	profile.last[tostring(planet)] = self.factory:encode()
	self:addXp(600 * planet)
	count(self, "launch", 1)
	self:help("launch")
	touch(self, "cores", "rocket", "stats", "quest", "travel", "blueprints")
	return true, {
		planet = planet,
		cores = cores,
		first = first,
		seconds = seconds,
		record = record, -- the best time before this one, 0 when there was none
		medal = newMedal,
		flight = Flights.of(profile).id,
		ly = Goals.addLy(self :: any, Rewards.LAUNCH_LY),
		earned = profile.run.earned,
		newGalaxy = planet == #Planets.list,
	}
end

-- Leaves for another planet after a launch. Credits, buildings, storage and land start over.
-- plan = the flight plan for the new run
function Session.travel(self: Session, planet: any, plan: any): (boolean, any)
	local profile = self.profile
	local from = profile.planet
	local flight = Flights.byId[if type(plan) == "string" then plan else "classic"]
	if not profile.rocket.launched then
		return false, "Launch a rocket first"
	end
	local warp = planet == #Planets.list + 1
	if warp then
		if profile.launches[#Planets.list] < 1 then
			return false, "Launch the Starlifter first"
		end
		profile.galaxy += 1
		profile.launches = { 0, 0, 0, 0, 0 }
		profile.best = 1
		profile.last = {}
		planet = 1
	elseif not whole(planet, 1, #Planets.list) or planet > profile.best then
		return false, "You have not unlocked that planet"
	end
	if not flight or Flights.locked(profile, flight, planet) then
		flight = Flights.byId.classic
	end
	profile.flight = flight.id
	profile.planet = planet
	profile.credits = Economy.startCredits(planet, profile.galaxy, profile.perks)
	profile.land = 1
	profile.uplink = 0
	profile.layout = ""
	profile.stock = {}
	profile.keep = {}
	profile.run = newRun()
	profile.contracts = {}
	profile.offers = {}
	profile.offerTimer = 0
	profile.project = nil
	profile.rocket = newRocket()
	profile.rate = 0
	profile.plan = nil
	self.surgeLeft = 0
	self.hot = nil
	self.income = 0
	self.itemRate = {}
	self.coreRate = {}
	self.arrived = {}
	self.madeBefore = {}
	self.undo = {}
	self.changes = {}
	self.factory = Factory.new(planet, 1)
	self:hook()
	self:applyBonuses()
	if self.passes.builder_drones and profile.last[tostring(planet)] then
		profile.plan = profile.last[tostring(planet)]
	end
	for i, ship in profile.scouts do
		if ship.to ~= "" and ship.back == 0 then
			-- was still loading things from the old planet
			profile.scouts[i] = Explore.newScouts()[1]
		end
	end
	Goals.travelled(self :: any, from, planet)
	touch(
		self, "credits", "cores", "land", "stock", "contracts", "research", "rocket", "quest", "travel", "surge", "plan",
		"scouts"
	)
	self:tell("travel", { planet = planet, galaxy = profile.galaxy, flight = flight.id })
	return true, { planet = planet, galaxy = profile.galaxy }
end

-- Perks and cosmetics -----------------------------------------------------------------

function Session.buyPerk(self: Session, id: any): (boolean, any)
	local perk = if type(id) == "string" then Perks.byId[id] else nil
	if not perk then
		return false, "Unknown perk"
	end
	local owned = self.profile.perks[perk.id] or 0
	if owned >= perk.max then
		return false, "Already at the highest level"
	end
	local price = Perks.price(perk, owned)
	if self.profile.cores < price then
		return false, "Not enough Star Cores"
	end
	self.profile.cores -= price
	self.profile.perks[perk.id] = owned + 1
	self:applyBonuses()
	self:checkGoals()
	touch(self, "cores", "perks")
	return true, { level = owned + 1 }
end

function Session.owns(self: Session, item: Cosmetics.Cosmetic): boolean
	local profile = self.profile
	if Cosmetics.isFree(item) or profile.owned[item.id] then
		return true
	elseif item.pass then
		return self.passes[item.pass] == true
	elseif item.launches then
		return profile.stats.launches >= item.launches
	elseif item.level then
		return profile.level >= item.level
	end
	return false
end

function Session.buyCosmetic(self: Session, id: any): (boolean, any)
	local item = if type(id) == "string" then Cosmetics.byId[id] else nil
	if not item or self:owns(item) then
		return false, "You already have that"
	elseif not item.flux then
		return false, "That one has to be earned"
	elseif self.profile.flux < item.flux then
		return false, "Not enough Flux"
	end
	self.profile.flux -= item.flux
	self.profile.owned[item.id] = true
	touch(self, "flux", "cosmetics")
	return self:equip(id)
end

function Session.equip(self: Session, id: any): (boolean, any)
	local item = if type(id) == "string" then Cosmetics.byId[id] else nil
	if not item or not self:owns(item) then
		return false, "You do not have that yet"
	end
	self.profile.equipped[item.kind] = item.id
	touch(self, "cosmetics")
	table.insert(self.changes, { "look", table.clone(self.profile.equipped) })
	return true
end

-- Spends Flux on a 15 minute 2x boost.
function Session.buyBoost(self: Session): (boolean, any)
	if self.profile.flux < 60 then
		return false, "Not enough Flux"
	end
	self.profile.flux -= 60
	self.profile.boost += 15 * 60
	touch(self, "flux", "boost")
	return true
end

-- Rewards -----------------------------------------------------------------------------

local function today(self: Session): number
	return Calendar.day(self.env.now())
end

function Session.dailyReady(self: Session): boolean
	return self.profile.daily.day < today(self)
end

-- Missing a day never resets the streak.
function Session.claimDaily(self: Session): (boolean, any)
	if not self:dailyReady() then
		return false, "Come back tomorrow"
	end
	local daily = self.profile.daily
	daily.day = today(self)
	daily.streak += 1
	self.profile.stats.dailies += 1
	local reward = table.clone(Rewards.daily[(daily.streak - 1) % #Rewards.daily + 1])
	local weeks = (daily.streak - 1) // #Rewards.daily
	if reward.flux then
		reward.flux = math.floor(reward.flux * (1 + 0.1 * math.min(weeks, 10)))
	end
	if self.passes.vip then
		reward.flux = (reward.flux or 0) + 50
	end
	touch(self, "rewards", "stats")
	return true, self:give(reward)
end

function Session.claimGift(self: Session, i: any): (boolean, any)
	local gifts = self.profile.gifts
	local gift = if whole(i, 1, #Rewards.gifts) then Rewards.gifts[i] else nil
	if not gift then
		return false, "Unknown gift"
	elseif table.find(gifts.claimed, i) then
		return false, "Already opened"
	elseif gifts.seconds < gift.at * 60 then
		return false, "Keep playing to open this one"
	end
	table.insert(gifts.claimed, i)
	touch(self, "rewards")
	return true, self:give(gift)
end

function Session.claimAchievement(self: Session, id: any): (boolean, any)
	for _, achievement in Rewards.achievements do
		if achievement.id == id then
			local tier = (self.profile.achievements[id] or 0) + 1
			local goal = achievement.goals[tier]
			if not goal then
				return false, "All done"
			elseif (self.profile.stats[achievement.stat] or 0) < goal then
				return false, "Not there yet"
			end
			self.profile.achievements[id] = tier
			touch(self, "stats")
			self:addXp(100)
			return true, { flux = self:earnFlux(achievement.flux[tier]) }
		end
	end
	return false, "Unknown achievement"
end

function Session.redeem(self: Session, text: any): (boolean, any)
	if type(text) ~= "string" or #text > 40 then
		return false, "That code does not work"
	end
	local code = string.upper((string.gsub(text, "%s", "")))
	local reward = Config.codes[code]
	if not reward then
		return false, "That code does not work"
	elseif self.profile.codes[code] then
		return false, "You already used that code"
	elseif reward.until_ and os.date("!%Y-%m-%d", self.env.now()) > reward.until_ then
		return false, "That code has expired"
	end
	self.profile.codes[code] = true
	return true, self:give(reward)
end

-- Tasks, voyage, relics and scouts (the rules are in Goals.luau and Explore.luau) --------

function Session.claimTask(self: Session, weekly: any, i: any): (boolean, any)
	return Goals.claim(self :: any, weekly, i)
end

function Session.swapTask(self: Session, i: any): (boolean, any)
	return Goals.swap(self :: any, i)
end

function Session.claimStop(self: Session): (boolean, any)
	return Goals.claimStop(self :: any)
end

function Session.sendScout(self: Session, ship: any, trip: any): (boolean, any)
	local ok, why = Explore.send(self :: any, ship, trip)
	if ok then
		useStock(self)
	end
	return ok, why
end

function Session.recallScout(self: Session, ship: any): (boolean, any)
	return Explore.recall(self :: any, ship)
end

function Session.collectScout(self: Session, ship: any): (boolean, any)
	local ok, result = Explore.collect(self :: any, ship)
	if ok then
		table.insert(self.changes, { "fleet", self:fleet() })
	end
	return ok, result
end

-- Where the scout ships are, for everybody to see: { trip or "", back } for each ship that has
-- joined this player
function Session.fleet(self: Session): { { any } }
	local profile = self.profile
	local out = {}
	for i = 1, if profile.level >= Scouts.LEVEL then Scouts.count(profile.stats.launches) else 0 do
		local ship = profile.scouts[i]
		out[i] = { if ship.back > 0 then ship.to else "", ship.back }
	end
	return out
end

-- The Nova burst: the same reward for everybody on the server.
function Session.nova(self: Session, players: number): any
	return self:give({ boost = Nova.minutes(players), flux = Nova.FLUX, ly = Nova.LY })
end

-- Hearts for other factories, invites and coming back -------------------------------------

-- Can this player still give a heart to that owner today?
function Session.canHeart(self: Session, userId: number): boolean
	local given = self.profile.given
	return given.day ~= today(self) or #given.ids < Rewards.HEARTS_A_DAY and not table.find(given.ids, userId)
end

-- Gives a heart to somebody else's factory. The server tells the owner.
function Session.giveHeart(self: Session, userId: number): (boolean, any)
	if not self:canHeart(userId) then
		return false, if table.find(self.profile.given.ids, userId)
			then "They already got your heart today"
			else "No hearts left. You get new ones tomorrow!"
	end
	local given = self.profile.given
	if given.day ~= today(self) then
		given.day = today(self)
		given.ids = {}
	end
	table.insert(given.ids, userId)
	self.profile.stats.hearts += 1
	touch(self, "stats", "hearts")
	return true, self:give(Rewards.heartGiven)
end

function Session.gotHeart(self: Session, from: string)
	self.profile.stats.loved += 1
	touch(self, "stats")
	self:tell("loved", { from = from, reward = self:give(Rewards.heartGot), total = self.profile.stats.loved })
end

-- The first visit of somebody who followed a friend's invite.
function Session.wasInvited(self: Session, friend: string)
	if not self.profile.flags.invited then
		self.profile.flags.invited = true
		self:tell("invited", { friend = friend, reward = self:give(Rewards.invited) })
	end
end

-- n more friends joined through this player's invites.
function Session.didInvite(self: Session, n: number)
	n = math.min(n, Rewards.INVITES - self.profile.stats.invites)
	if n > 0 then
		self.profile.stats.invites += n
		touch(self, "stats")
		local reward: any = {}
		for _ = 1, n do
			Rewards.merge(reward, self:give(Rewards.inviter))
		end
		self:tell("inviter", { count = n, reward = reward })
	end
end

function Session.claimComeback(self: Session): (boolean, any)
	if self.profile.back <= 0 then
		return false, "Nothing to collect"
	end
	self.profile.back = 0
	touch(self, "offline")
	return true, self:give(Rewards.comeback)
end

-- Offline earnings ----------------------------------------------------------------------

function Session.offlineRules(self: Session): (number, number)
	local night = self.profile.perks.night or 0
	local bonus = Perks.value(self.profile.perks, "night") + Relics.bonus(self.profile.relics, "night")
	local rate = Config.OFFLINE_RATE + bonus / 100
	local hours = Config.OFFLINE_HOURS + night
	if self.passes.night_shift then
		rate = math.max(1, rate)
		hours = math.max(14, hours)
	end
	return math.min(rate, 1), hours
end

function Session.offlineEarnings(self: Session)
	local profile = self.profile
	local now = self.env.now()
	local away = now - profile.lastSeen
	profile.lastSeen = now
	if away >= Rewards.COMEBACK_DAYS * Calendar.DAY then
		profile.back = away // Calendar.DAY
		touch(self, "offline")
	end
	if away < 120 or profile.rate <= 0 or profile.rocket.launched then
		return
	end
	profile.away = (profile.away or 0) + away
	touch(self, "offline")
end

-- What is waiting. Worked out when shown, because passes load a moment after joining.
function Session.offlineOffer(self: Session): any?
	local profile = self.profile
	if not profile.away or profile.rate <= 0 then
		return nil
	end
	local share, hours = self:offlineRules()
	local seconds = math.min(profile.away, hours * 3600)
	return {
		away = profile.away,
		seconds = seconds,
		credits = Economy.round(profile.rate * seconds * share),
		share = share,
		hours = hours,
	}
end

function Session.claimOffline(self: Session, mult: number?): (boolean, any)
	local offer = self:offlineOffer()
	if not offer then
		return false, "Nothing to collect"
	end
	self.profile.away = nil
	local credits = offer.credits * (mult or 1)
	self:addCredits(credits)
	self.profile.run.earned += credits
	self.profile.stats.earned += credits
	touch(self, "offline", "stats")
	return true, { credits = credits }
end

-- Blueprints ------------------------------------------------------------------------------

function Session.blueprintSlots(self: Session): number
	return if self.passes.builder_drones then 12 else 3
end

function Session.saveBlueprint(self: Session, slot: any, text: any): (boolean, any)
	if not whole(slot, 1, self:blueprintSlots()) then
		return false, "No free blueprint slot"
	elseif type(text) ~= "string" or #text > 30000 then
		return false, "That blueprint is too big"
	end
	local rows = Factory.decode(text)
	if #rows == 0 then
		return false, "Select some buildings first"
	elseif #rows > MAX_BLUEPRINT_ROWS then
		return false, `Blueprints can hold {MAX_BLUEPRINT_ROWS} buildings`
	end
	self.profile.blueprints[tostring(slot)] = Factory.encodeList(rows)
	touch(self, "blueprints")
	return true, { slot = slot, count = #rows }
end

function Session.deleteBlueprint(self: Session, slot: any): (boolean, any)
	self.profile.blueprints[tostring(slot)] = nil
	touch(self, "blueprints")
	return true
end

-- Starts or stops the drones that rebuild the last factory from this planet.
function Session.rebuild(self: Session, on: any): (boolean, any)
	local profile = self.profile
	if not on then
		profile.plan = nil
		touch(self, "plan")
		return true
	end
	if not self.passes.builder_drones then
		return false, "Needs the Builder Drones pass"
	end
	local last = profile.last[tostring(profile.planet)]
	if not last then
		return false, "You have not launched from this planet yet"
	end
	profile.plan = last
	touch(self, "plan")
	return true
end

local function stepPlan(self: Session)
	local profile = self.profile
	if not profile.plan or not self.passes.builder_drones then
		return
	end
	local rows = Factory.decode(profile.plan)
	local left = {}
	local built = 0
	local stop = false
	for _, row in rows do
		if stop or built >= 8 then
			table.insert(left, row)
		elseif not self:unlocked(row.t) then
			-- dropped: cannot happen unless the game changed
		else
			while row.mk > 1 and not self:mkOpen(row.mk) do
				row.mk -= 1
			end
			local entity, why = placeOne(self, row, {})
			if entity then
				built += 1
			elseif why == "Not enough credits" then
				table.insert(left, row)
				stop = true
			elseif why == "Outside your land" or why == "Drills go on ore" then
				table.insert(left, row) -- waits for more land
			end
		end
	end
	if built > 0 or #left == 0 then
		profile.plan = if #left > 0 then Factory.encodeList(left) else nil
		touch(self, "plan")
		if #left == 0 then
			self:tell("rebuilt", {})
		end
	end
end

-- Purchases --------------------------------------------------------------------------------

-- Gives a bought product. The caller has already checked that this receipt is new.
function Session.grantProduct(self: Session, key: string): (boolean, any)
	local product = Config.products[key]
	if not product then
		return false, "Unknown product"
	end
	if product.once and self.profile.bought[key] then
		-- a second Starter Pack should never happen, but never take money for nothing
		return true, self:give({ flux = product.flux }, true)
	end
	self.profile.bought[key] = (self.profile.bought[key] or 0) + 1
	touch(self, "shop")
	return true, self:give(product, true)
end

function Session.setPass(self: Session, key: string, owned: boolean)
	if self.passes[key] == owned then
		return
	end
	self.passes[key] = owned
	touch(self, "shop", "contracts", "cosmetics", "offline", "land")
end

-- Quests --------------------------------------------------------------------------------------

function Session.quest(self: Session): (Quests.Quest?, number)
	local index = self.profile.quests[self.profile.planet]
	return Quests.planets[self.profile.planet][index], index
end

function Session.questProgress(self: Session, quest: Quests.Quest): number
	local profile = self.profile
	local run = profile.run
	local kind, what = quest.kind, quest.what
	if kind == "mine" then
		return run.mined
	elseif kind == "build" then
		return self.factory:count(what :: string)
	elseif kind == "deliver" then
		return run.core[what :: string] or 0
	elseif kind == "make" then
		return run.made[what :: string] or 0
	elseif kind == "earn" then
		return run.earned
	elseif kind == "research" then
		return if profile.research[what :: string] then 1 else 0
	elseif kind == "land" then
		return profile.land
	elseif kind == "mk" then
		local n, level = 0, tonumber(what) :: number
		for _, entity in self.factory.list do
			if entity.mk >= level then
				n += 1
			end
		end
		return n
	elseif kind == "contract" then
		return run.contracts
	elseif kind == "surge" then
		return run.surges
	elseif kind == "uplink" then
		return profile.uplink
	elseif kind == "stage" then
		return self:stagesDone()
	end
	return 0
end

local function checkQuest(self: Session)
	local quest = self:quest()
	if not quest or quest.kind == "launch" then
		return
	end
	local value = self:questProgress(quest)
	if value ~= self.questValue then
		self.questValue = value
		touch(self, "quest")
	end
	if value >= quest.target then
		local profile = self.profile
		profile.quests[profile.planet] += 1
		self.questValue = nil
		local reward = self:give({ credits = quest.credits, flux = quest.flux })
		touch(self, "quest")
		self:tell("quest", { title = quest.title, reward = reward, index = profile.quests[profile.planet] - 1 })
		self:addXp(100)
	end
end

-- Time ------------------------------------------------------------------------------------------

local function everySecond(self: Session)
	local profile = self.profile
	self.seconds += 1
	profile.run.seconds += 1
	profile.lastSeen = self.env.now()

	-- income: quick on screen, slow for rewards and offline earnings
	self.income += (self.window - self.income) * 0.15
	if self.income < 0.01 then
		self.income = 0
	end
	local speed = if self.seconds < 60 or profile.rate == 0 then 0.05 else 0.012
	profile.rate += (self.windowBase - profile.rate) * speed
	self.window, self.windowBase = 0, 0

	-- what the factory makes
	for item, total in self.factory.made do
		local before = self.madeBefore[item] or 0
		local made = total - before
		self.madeBefore[item] = total
		self.itemRate[item] = (self.itemRate[item] or 0) * 0.95 + made * 0.05
		if made > 0 then
			profile.run.made[item] = (profile.run.made[item] or 0) + made
			if not Items.byId[item].raw then
				profile.stats.made += made
			end
			if not profile.seen[item] then
				profile.seen[item] = true
				touch(self, "seen")
			end
		end
	end

	for item, n in self.arrived do
		self.coreRate[item] = (self.coreRate[item] or 0) * 0.95 + n * 0.05
		self.arrived[item] = 0
	end

	-- timers
	if profile.boost > 0 then
		profile.boost = math.max(0, profile.boost - 1)
		if profile.boost % 15 == 0 then
			touch(self, "boost")
		end
	end
	if self.surgeLeft > 0 then
		self.surgeLeft = math.max(0, self.surgeLeft - 1)
		if self.surgeLeft == 0 then
			self:tell("surge_end", {})
			touch(self, "surge")
		end
	elseif self.income > 0 then
		self:charge(0.4)
	end
	if self.hot then
		self.hot.left -= 1
		if self.hot.left <= 0 then
			self.hot = nil
			self.hotTimer = 120
			touch(self, "hot")
		end
	else
		self.hotTimer -= 1
		if self.hotTimer <= 0 then
			self.hotTimer = 120
			local choices = {}
			for item, rate in self.coreRate do
				if rate > 0.05 and not Items.byId[item].raw then
					table.insert(choices, item)
				end
			end
			table.sort(choices)
			if #choices >= 2 then
				local item = choices[math.min(#choices, math.floor(self.env.random() * #choices) + 1)]
				self.hot = { item = item, left = HOT_SECONDS }
				touch(self, "hot")
				self:tell("hot", { item = item })
			end
		end
	end
	if self.passes.mining_drone and self.seconds % 2 == 0 then
		-- the drone works on the first ore patch of the island
		local patch = Planets.list[profile.planet].patches[1]
		self:mine(patch.x + 1, patch.z + 1, true)
		if profile.surge >= 100 and not profile.settings.holdSurge then
			self:startSurge()
		end
	end

	-- contracts
	profile.offerTimer -= 1
	if not self:contractsOpen() then
		profile.offerTimer = math.max(profile.offerTimer, 1)
	elseif profile.offerTimer <= 0 then
		self:refreshOffers()
	elseif #profile.offers < OFFER_COUNT and self.seconds % 45 == 0 then
		table.insert(profile.offers, makeOffer(self))
		touch(self, "contracts")
	end

	-- playtime
	local gifts = profile.gifts
	local day = today(self)
	if gifts.day ~= day then
		gifts.day = day
		gifts.seconds = 0
		gifts.claimed = {}
		touch(self, "rewards")
	end
	gifts.seconds += 1
	Goals.refresh(self :: any)
	Explore.newDay(self :: any, day)
	Explore.arrivals(self :: any, false)
	if self.seconds % 60 == 0 then
		profile.stats.minutes += 1
		count(self, "play", 1)
		if self.income > 0 then
			self:addXp(8)
		end
		touch(self, "stats", "rewards")
	elseif self.seconds % 10 == 0 then
		touch(self, "stats") -- what was earned and made goes up all the time
		self:checkGoals()
	end
	if self.seconds % 20 == 0 then
		touch(self, "scouts") -- what they need changes with the factory
	end

	checkQuest(self)
	if self.seconds % 2 == 0 then
		stepPlan(self)
	end
end

function Session.tick(self: Session, dt: number)
	local factory = self.factory
	if not self.profile.rocket.launched then
		factory.surge = if self.surgeLeft > 0 then 2 else 1
		factory.wants = self:wants()
		factory:step(dt)
		if next(factory.coreIn) then
			local arrived = factory.coreIn
			factory.coreIn = {}
			for item, n in arrived do
				self:receive(item, n)
			end
		end
	end
	self.clock += dt
	while self.clock >= 1 do
		self.clock -= 1
		everySecond(self)
	end
end

-- Puts everything worth keeping into the profile, ready to save.
function Session.save(self: Session): any
	self.profile.layout = self.factory:encode()
	self.profile.lastSeen = self.env.now()
	return self.profile
end

return Session
