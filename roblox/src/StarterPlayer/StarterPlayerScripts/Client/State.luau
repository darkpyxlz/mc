--!strict
-- What the client knows: a copy of the player's own progress (State.me), every island in
-- the server, and small helpers the windows share.

local Players = game:GetService("Players")
local Workspace = game:GetService("Workspace")

local Calendar = require("@game/ReplicatedStorage/Shared/Calendar")
local Economy = require("@game/ReplicatedStorage/Shared/Economy")
local Events = require("@game/ReplicatedStorage/Shared/Events")
local Factory = require("@game/ReplicatedStorage/Shared/Factory")
local Market = require("@game/ReplicatedStorage/Shared/Market")
local Nova = require("@game/ReplicatedStorage/Shared/Nova")
local Places = require("@game/ReplicatedStorage/Shared/Places")
local Planets = require("@game/ReplicatedStorage/Shared/Planets")
local Quests = require("@game/ReplicatedStorage/Shared/Quests")
local Research = require("@game/ReplicatedStorage/Shared/Research")
local Rewards = require("@game/ReplicatedStorage/Shared/Rewards")
local Rules = require("@game/ReplicatedStorage/Shared/Rules")
local Scouts = require("@game/ReplicatedStorage/Shared/Scouts")

export type Plot = { index: number, info: any, factory: Factory.Factory }

local State = {}

State.player = Players.LocalPlayer
State.me = {} :: any
State.plot = 0 -- number of my island
State.plots = {} :: { [number]: Plot }
State.event = false :: any -- { id, ends }
State.party = { ends = 0, by = "" }
State.nova = { charge = 0, goal = Nova.goal(1) }
State.boards = { earned = {}, launches = {}, cores = {}, nova = {} } :: { [string]: { any } }
State.studio = false
State.saving = true
State.touch = false -- playing with fingers
State.gamepad = false

local listeners: { [string]: { (any) -> () } } = {}

-- Runs f whenever one of these parts of State changes (names of fields in State.me, or
-- "plot", "layout", "event", "party", "nova", "boards", "input").
function State.on(keys: { string }, f: (any) -> ()): () -> ()
	for _, key in keys do
		listeners[key] = listeners[key] or {}
		table.insert(listeners[key], f)
	end
	return function()
		for _, key in keys do
			local i = table.find(listeners[key], f)
			if i then
				table.remove(listeners[key], i)
			end
		end
	end
end

-- Tells listeners once each, even when several of their keys changed together.
function State.changed(keys: { string }, data: any?)
	local called: { [any]: boolean } = {}
	for _, key in keys do
		for _, f in table.clone(listeners[key] or {}) do
			if not called[f] then
				called[f] = true
				task.spawn(f, data)
			end
		end
	end
end

function State.now(): number
	return Workspace:GetServerTimeNow()
end

-- My own factory ----------------------------------------------------------------------

function State.mine(): Plot?
	return State.plots[State.plot]
end

-- Gives the local copy of my factory the same bonuses as the real one.
function State.tune()
	local plot = State.mine()
	if not plot then
		return
	end
	local factory = plot.factory
	local event = if State.event then Events.byId[State.event.id] else nil
	factory.canUse = function(recipe: string): boolean
		return Research.recipeOpen(State.me.research, recipe)
	end
	factory.takeStock = function(item: string, n: number): number
		return math.min(n, State.me.stock[item] or 0)
	end
	Rules.tune(factory, State.me, if event and event.power then event.power else 1)
end

-- Messages --------------------------------------------------------------------------------

-- Reads an island description from the server into a plot.
local function readPlot(index: number, info: any): Plot
	local factory = Factory.new(info.planet, info.land)
	local ids = string.split(info.ids, ",")
	for i, row in Factory.decode(info.layout) do
		factory:add(row.t, row.x, row.y, row.z, row.r, row.mk, row.recipe, row.item, row.ch, tonumber(ids[i]))
	end
	return { index = index, info = info, factory = factory }
end

function State.setPlot(index: number, info: any)
	State.plots[index] = if info then readPlot(index, info) else nil :: any
	if index == State.plot then
		State.tune()
	end
	State.changed({ "plot" }, index)
end

-- Applies building changes. Returns the ids that need to be drawn again.
function State.applyChanges(index: number, changes: { any }): { [number]: string }
	local plot = State.plots[index]
	local touched: { [number]: string } = {}
	if not plot then
		return touched
	end
	local factory = plot.factory
	for _, change in changes do
		local kind, value = change[1], change[2]
		if kind == "add" then
			if factory.byId[value.id] then
				factory:remove(value.id)
			end
			factory:add(value.t, value.x, value.y, value.z, value.r, value.mk, value.recipe, value.item, value.ch, value.id)
			touched[value.id] = "add"
		elseif kind == "del" then
			factory:remove(value)
			touched[value] = "del"
		elseif kind == "set" then
			local entity = factory.byId[value.id]
			if entity then
				if entity.mk ~= value.mk then
					factory:setMk(entity, value.mk)
				end
				if entity.recipe ~= value.recipe then
					factory:setRecipe(entity, value.recipe)
				end
				if entity.item ~= value.item then
					factory:setItem(entity, value.item)
				end
				if entity.ch ~= value.ch then
					factory:setChannel(entity, value.ch)
				end
				touched[value.id] = "set"
			end
		elseif kind == "land" then
			factory:setLand(value)
			plot.info.land = value
		elseif kind == "look" then
			plot.info.look = value
		elseif kind == "rocket" then
			plot.info.done = value
		elseif kind == "museum" or kind == "fleet" or kind == "loved" then
			plot.info[kind] = value
		end
	end
	return touched
end

local heardAt: { [string]: number } = {} -- when the server last told us about a part

function State.merge(changes: { [string]: any })
	local keys = {}
	for key, value in changes do
		State.me[key] = value
		heardAt[key] = os.clock()
		table.insert(keys, key)
	end
	if changes.perks or changes.research or changes.relics or changes.flight then
		State.tune()
	end
	State.changed(keys, changes)
end

-- Handy questions ----------------------------------------------------------------------------

-- Seconds since the server last sent this part.
function State.since(key: string): number
	return os.clock() - (heardAt[key] or os.clock())
end

-- A countdown. The server only sends it now and then, so this fills in the seconds between.
function State.left(key: string): number
	return math.max(0, (State.me[key] or 0) - State.since(key))
end

-- the hot item and the seconds left, if there is one
function State.hot(): (string?, number)
	local hot = State.me.hot
	local left = if hot then hot.left - State.since("hot") else 0
	if left > 0 then
		return hot.item, left
	end
	return nil, 0
end

-- seconds played today
function State.playedToday(): number
	return State.me.gifts.seconds + State.since("gifts")
end

function State.planet(): Planets.Planet
	return Planets.list[State.me.planet or 1]
end

-- number of the day, the same for everybody
function State.day(): number
	return Calendar.day(State.now())
end

-- the three things that sell for more on this planet today
function State.goods(): { string }
	return Market.goods(State.me.planet, State.day())
end

function State.isGood(item: string): boolean
	return table.find(State.goods(), item) ~= nil
end

-- what one of these sells for today, before the bonuses in State.mult()
function State.price(item: string): number
	return Economy.itemPrice(item, State.me.planet, State.me.galaxy) * (if State.isGood(item) then Market.BONUS else 1)
end

-- what so many minutes of income are worth right now
function State.minutes(n: number): number
	return Economy.minutes(n, State.me.rate, State.me.planet, State.me.galaxy)
end

-- what everything is multiplied by when it is sold
function State.mult(): number
	local total = 1
	for _, row in State.me.mults or {} do
		total *= row[2]
	end
	return total
end

function State.cost(t: string, mk: number): number
	return Rules.costOf(State.me, t, mk)
end

function State.quest(): (Quests.Quest?, number)
	local index = State.me.quests[State.me.planet]
	return Quests.planets[State.me.planet][index], index
end

-- scout ships that are back and wait to be unloaded
function State.shipsHome(): number
	local n = 0
	for _, ship in State.me.scouts do
		if Scouts.state(ship, State.now()) == "home" then
			n += 1
		end
	end
	return n
end

-- how full the Nova is, from 0 to 1
function State.novaFull(): number
	return math.clamp(State.nova.charge / State.nova.goal, 0, 1)
end

-- The island of somebody else that is close to this place and can still get a heart today.
function State.visiting(spot: Vector3): number?
	for index, plot in State.plots do
		if index ~= State.plot and (Places.plot(index).Position - spot).Magnitude < Places.ISLAND_HALF * 1.6 then
			local given = State.me.given
			local able = given.day ~= State.day() or #given.ids < Rewards.HEARTS_A_DAY and not table.find(given.ids, plot.info.id)
			return if able then index else nil
		end
	end
	return nil
end

-- how much of an item is on its way or stored
function State.stock(item: string): number
	return State.me.stock[item] or 0
end

function State.setting(name: string, default: any): any
	local value = (State.me.settings or {})[name]
	return if value == nil then default else value
end

return State
