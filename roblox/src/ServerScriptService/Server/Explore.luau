--!strict
-- Relics and scout ships. Part of the rules in Session.luau.

local Economy = require("@game/ReplicatedStorage/Shared/Economy")
local Relics = require("@game/ReplicatedStorage/Shared/Relics")
local Scouts = require("@game/ReplicatedStorage/Shared/Scouts")
local Goals = require("@game/ServerScriptService/Server/Goals")

type Host = Goals.Host
-- to = the trip ("" = at home), n = supplies it needs, got = loaded so far,
-- left and back = when it left and when it is back (0 = still loading), told = that it is back
export type Ship = { to: string, item: string, n: number, got: number, left: number, back: number, told: boolean }

local Explore = {}

-- What the profile keeps. Lists always have one entry for each ship: a gap would be lost in saving.
function Explore.newDig(): any
	return { day = 0, rocks = 0, found = 0 }
end

local function idle(): Ship
	return { to = "", item = "", n = 0, got = 0, left = 0, back = 0, told = false }
end

function Explore.newScouts(): { Ship }
	local out = {}
	for i = 1, #Scouts.ships do
		out[i] = idle()
	end
	return out
end

-- Relics ------------------------------------------------------------------------------------

-- Relics that still need stars in these sets, only the ones with the fewest stars.
local function wanted(found: { [string]: number }, sets: { Relics.Set }): { Relics.Relic }
	local low = Relics.STARS
	local out = {}
	for _, set in sets do
		for _, relic in set.relics do
			local stars = found[relic.id] or 0
			if stars < low then
				low = stars
				out = {}
			end
			if stars == low and stars < Relics.STARS then
				table.insert(out, relic)
			end
		end
	end
	return out
end

-- Finds a relic. source = "dig" (on the current planet), "scout" or "choir". The next one is
-- always the kind that is missing most, so there are no useless doubles.
-- Returns { id, stars, set (when that completed a set or gave it a star) }, or nil and Flux.
function Explore.findRelic(s: Host, source: string): (any, number?)
	local p = s.profile
	local sets = {}
	for _, set in Relics.sets do
		if set.source == source and (not set.planet or set.planet == p.planet) then
			table.insert(sets, set)
		end
	end
	local choices = wanted(p.relics, sets)
	if #choices == 0 then
		-- that corner of the museum is complete: help out somewhere else
		choices = wanted(p.relics, Relics.sets)
	end
	if #choices == 0 then
		return nil, Relics.SPARE_FLUX
	end
	local relic = choices[math.min(#choices, math.floor(s.env.random() * #choices) + 1)]
	local set = Relics.setById[relic.set]
	local before = Relics.stars(p.relics, set)
	p.relics[relic.id] = (p.relics[relic.id] or 0) + 1
	p.stats.relics += 1
	s.dirty.relics = true
	s.dirty.stats = true
	s:help("relic")
	Goals.count(s, "relic", 1)
	if p.relics[relic.id] == 1 and Relics.count(p.relics) == #Relics.list then
		s:tell("museum", {}) -- that was the last one
	end
	local after = Relics.stars(p.relics, set)
	return { id = relic.id, stars = p.relics[relic.id], set = if after > before then set.id else nil }
end

function Explore.newDay(s: Host, day: number)
	local dig = s.profile.dig
	if dig.day ~= day then
		dig.day = day
		dig.rocks = 0
		dig.found = 0
		s.dirty.relics = true
	end
end

-- One rock was broken by hand.
function Explore.dig(s: Host)
	local p = s.profile
	local dig = p.dig
	local goal = Relics.digGoal(dig.found, p.stats.relics > 0)
	if not goal then
		return
	end
	dig.rocks += 1
	s.dirty.relics = true
	if dig.rocks >= goal then
		if p.stats.relics > 0 then
			dig.found += 1
		else
			-- the very first one is a present and does not count for today
			dig.rocks = 0
		end
		s:tell("relic", s:give({ relic = "dig" }))
	end
end

-- Scouts --------------------------------------------------------------------------------------

function Explore.isOpen(s: Host): boolean
	return s.profile.level >= Scouts.LEVEL
end

-- What a trip needs right now: something this factory makes, and how much of it.
function Explore.supplies(s: Host, trip: Scouts.Trip): (string, number)
	local goods = Goals.goods(s)
	-- not always the most valuable thing: longer trips ask for more ordinary supplies
	local pick = goods[math.min(#goods, if trip.load <= 30 then 1 else 2)]
	if not pick then
		return "iron_ingot", 5 * math.ceil(trip.load / 5)
	end
	return pick[1], math.clamp(Economy.round(pick[2] * trip.load), 3, 1e6)
end

-- supplies for every trip, for the scout window
function Explore.offers(s: Host): { [string]: any }
	local out = {}
	for _, trip in Scouts.trips do
		local item, n = Explore.supplies(s, trip)
		out[trip.id] = { item = item, n = n }
	end
	return out
end

local function leave(s: Host, i: number)
	local ship: Ship = s.profile.scouts[i]
	local trip = Scouts.byId[ship.to]
	ship.left = s.env.now()
	ship.back = ship.left + Scouts.seconds(trip, s.profile.relics)
	s.dirty.scouts = true
	Goals.count(s, "scout", 1)
	s:help("scout")
	table.insert(s.changes, { "fleet", s:fleet() })
	s:tell("scout_left", { ship = i, trip = trip.id, back = ship.back })
end

-- Picks a trip for a ship. It leaves as soon as the Core has filled it.
function Explore.send(s: Host, i: any, id: any): (boolean, any)
	local p = s.profile
	local trip = if type(id) == "string" then Scouts.byId[id] else nil
	if not Explore.isOpen(s) then
		return false, `Scouts join you at level {Scouts.LEVEL}`
	elseif not trip or type(i) ~= "number" or i % 1 ~= 0 or i < 1 or i > Scouts.count(p.stats.launches) then
		return false, "That ship has not joined you yet"
	elseif p.scouts[i].to ~= "" then
		return false, "That ship is busy"
	end
	local item, n = Explore.supplies(s, trip)
	p.scouts[i] = { to = trip.id, item = item, n = n, got = 0, left = 0, back = 0, told = false }
	s.dirty.scouts = true
	return true
end

-- Items on their way into the Core: ships that are loading take them first.
-- Returns what is left over.
function Explore.load(s: Host, item: string, n: number): number
	for i, ship: Ship in s.profile.scouts do
		if n > 0 and ship.to ~= "" and ship.item == item and ship.got < ship.n then
			local take = math.min(n, ship.n - ship.got)
			ship.got += take
			n -= take
			s.dirty.scouts = true
			if ship.got >= ship.n then
				leave(s, i)
			end
		end
	end
	return n
end

-- Changes your mind while the ship is still loading. The supplies go to storage.
function Explore.recall(s: Host, i: any): (boolean, any)
	local ship: Ship? = if type(i) == "number" then s.profile.scouts[i] else nil
	if not ship or ship.to == "" or ship.back > 0 then
		return false, "That ship has already left"
	end
	if ship.got > 0 then
		s.profile.stock[ship.item] = (s.profile.stock[ship.item] or 0) + ship.got
		s.dirty.stock = true
	end
	s.profile.scouts[i] = idle()
	s.dirty.scouts = true
	return true
end

local function isBack(s: Host, ship: Ship): boolean
	return Scouts.state(ship, s.env.now()) == "home"
end

function Explore.home(s: Host): number
	local n = 0
	for _, ship: Ship in s.profile.scouts do
		if isBack(s, ship) then
			n += 1
		end
	end
	return n
end

-- Unloads a ship that is back.
function Explore.collect(s: Host, i: any): (boolean, any)
	local p = s.profile
	local ship: Ship? = if type(i) == "number" then p.scouts[i] else nil
	if not ship or not isBack(s, ship) then
		return false, "That ship is not back yet"
	end
	local trip = Scouts.byId[ship.to]
	p.scouts[i] = idle()
	p.stats.scouts += 1
	s.dirty.scouts = true
	s.dirty.stats = true
	local reward = table.clone(trip.reward)
	if p.stats.scouts == 1 then
		reward.relic = "scout" -- the first trip always finds something
	end
	s:addXp(trip.xp)
	local report = trip.reports[math.min(#trip.reports, math.floor(s.env.random() * #trip.reports) + 1)]
	return true, { trip = trip.id, ship = i, reward = s:give(reward), report = report }
end

-- Tells the player when a ship comes home. Called every second, and quietly right after
-- joining: then the welcome window shows them.
function Explore.arrivals(s: Host, quiet: boolean)
	for i, ship: Ship in s.profile.scouts do
		if not ship.told and isBack(s, ship) then
			ship.told = true
			s.dirty.scouts = true
			if not quiet then
				s:tell("scout_home", { ship = i, trip = ship.to })
			end
		end
	end
end

return Explore
