--!strict
--!optimize 2
--!native
-- One island's factory: what is built where, and how it runs.
--
-- The server owns a Factory for every player and calls step(). Clients keep a copy of the
-- layout (without stepping it) to draw buildings and to work out which way items travel.
--
-- Belts are smart: an item only leaves a machine when something further down the line wants
-- it, so belts can never clog. Machines are served before the Core, and machines that
-- compete for an item get equal shares. While the Core is waiting for an item (research,
-- contracts, the rocket) it gets an equal share too.

local Buildings = require("./Buildings")
local Grid = require("./Grid")
local Items = require("./Items")
local Planets = require("./Planets")
local Recipes = require("./Recipes")

type Building = Buildings.Building
type Recipe = Recipes.Recipe

export type Net = {
	supply: number,
	demand: number,
	ratio: number,
	stored: number,
	capacity: number,
	gens: { Entity },
	batteries: { Entity },
	size: number,
}
export type FluidNet = { cap: number, amt: { [string]: number }, users: { [string]: number }, cells: number }

export type Entity = {
	id: number,
	t: string,
	def: Building,
	x: number,
	y: number,
	z: number,
	r: number,
	mk: number,
	recipe: string?,
	item: string?,
	ch: number,
	-- running state
	inp: { [string]: number },
	out: { [string]: number },
	caps: { [string]: number },
	prog: number,
	state: number,
	want: boolean,
	speed: number,
	boost: number,
	kw: number,
	net: Net?,
	fluids: { FluidNet },
	ore: string?,
	cover: number,
	burn: number,
	charge: number,
	rr: number,
	recipes: { Recipe }?,
	routes: { [string]: { Entity } }?,
	flow: { [string]: { [number]: number } }?,
}

export type Path = { sink: number, cells: { number } }

local DX, DZ = Grid.DX, Grid.DZ

local Factory = {}
Factory.__index = Factory

-- machine states, shown as the little status light
Factory.WAITING = 0
Factory.WORKING = 1
Factory.FULL = 2
Factory.NO_POWER = 3
Factory.NO_RECIPE = 4
Factory.NO_FUEL = 5
Factory.LOW_POWER = 6

-- the Core as a destination
local CORE = { id = 0, t = "core", inp = {}, caps = {} } :: any
Factory.CORE = CORE

local BEACON = { 0.25, 0.35, 0.5, 0.7, 1 }
Factory.BEACON = BEACON

local POWERED: { [string]: boolean } = {
	machine = true, drill = true, pump = true, generator = true, solar = true, battery = true, beacon = true,
}

function Factory.new(planet: number, land: number)
	local self = setmetatable({}, Factory)
	self.planet = planet
	self.land = land
	self.cells = {} :: { [number]: Entity } -- cell key -> building
	self.byId = {} :: { [number]: Entity }
	self.list = {} :: { Entity }
	self.nextId = 1
	self.rev = 0 -- goes up whenever the layout changes
	self.ore = Planets.oreMap(planet, land)

	-- bonuses, set by the game rules
	self.speedMult = 1
	self.drillMult = 1
	self.powerMult = 1
	self.surge = 1
	self.canUse = nil :: ((string) -> boolean)? -- is this recipe researched?

	-- what the Core received since the game last looked
	self.coreIn = {} :: { [string]: number }
	self.made = {} :: { [string]: number }
	self.wants = {} :: { [string]: number } -- how many of an item the Core is waiting for
	self.takeStock = nil :: ((string, number) -> number)? -- unloaders ask the Core's storage

	self.trackFlow = false
	self.dirtyRoutes = true
	self.dirtyPower = true
	self.dirtyFluid = true
	self.nets = {} :: { Net }
	self.fluidNets = {} :: { FluidNet }
	self.coreNets = {} :: { FluidNet }
	self.warps = {} :: { [number]: { Entity } }
	self.ticks = 0
	return self
end

export type Factory = typeof(Factory.new(1, 1))

-- Layout ------------------------------------------------------------------------

function Factory.oreUnder(self: Factory, def: Building, x: number, z: number, r: number): (string?, number, number)
	local w, d = Grid.dims(def.size, r)
	local best: string?, bestN, rich = nil, 0, 1
	local count: { [string]: number } = {}
	for dz = 0, d - 1 do
		for dx = 0, w - 1 do
			local patch = self.ore[Grid.key(x + dx, 0, z + dz)]
			if patch then
				local wanted
				if def.kind == "drill" then
					wanted = not patch.node
				elseif def.node then
					wanted = patch.ore == def.node
				else
					wanted = patch.node and patch.ore ~= "vent"
				end
				if wanted then
					local n = (count[patch.ore] or 0) + 1
					count[patch.ore] = n
					if n > bestN then
						best, bestN, rich = patch.ore, n, patch.rich
					end
				end
			end
		end
	end
	return best, bestN / (w * d), rich
end

-- Can this go here? Returns true, or false and a reason to show the player.
-- ignore = set of building ids to treat as empty space (used when replacing).
function Factory.canPlace(
	self: Factory,
	t: string,
	x: number,
	y: number,
	z: number,
	r: number,
	ignore: { [number]: boolean }?
): (boolean, string?)
	local def = Buildings.byId[t]
	if not def then
		return false, "Unknown building"
	end
	local layers = def.layers or 1
	if y < 0 or y + layers > Grid.LEVELS then
		return false, if layers > 1 then "Needs a free level above" else "Too high"
	end
	if def.groundOnly and y ~= 0 then
		return false, "Must be on the ground level"
	end
	local w, d = Grid.dims(def.size, r)
	if not (Grid.inside(self.land, x, z) and Grid.inside(self.land, x + w - 1, z + d - 1)) then
		return false, "Outside your land"
	end
	for ly = y, y + layers - 1 do
		for dz = 0, d - 1 do
			for dx = 0, w - 1 do
				if Grid.isCore(x + dx, z + dz) then
					return false, "The Core is here"
				end
				local other = self.cells[Grid.key(x + dx, ly, z + dz)]
				if other and not (ignore and ignore[other.id]) then
					return false, "Something is in the way"
				end
			end
		end
	end
	if def.kind == "drill" then
		if not self:oreUnder(def, x, z, r) then
			return false, "Drills go on ore"
		end
	elseif def.kind == "pump" then
		if not self:oreUnder(def, x, z, r) then
			return false, "Pumps go on a water or oil geyser"
		end
	elseif def.node then
		if not self:oreUnder(def, x, z, r) then
			return false, "Goes on a magma vent"
		end
	elseif def.kind == "unloader" then
		local touching = false
		for dir = 0, 3 do
			if Grid.isCore(x + DX[dir], z + DZ[dir]) then
				touching = true
			end
		end
		if not touching then
			return false, "Must touch the Core"
		end
	end
	return true, nil
end

local function markDirty(self: Factory, def: Building)
	self.rev += 1
	self.dirtyRoutes = true
	if POWERED[def.kind] or def.kind == "pylon" then
		self.dirtyPower = true
	end
	if def.kind == "pipe" or def.kind == "tank" or def.kind == "pump" or def.kind == "machine" then
		self.dirtyFluid = true
	end
end

-- Adds a building without checking the rules (call canPlace first).
function Factory.add(
	self: Factory,
	t: string,
	x: number,
	y: number,
	z: number,
	r: number,
	mk: number?,
	recipe: string?,
	item: string?,
	ch: number?,
	id: number?
): Entity
	local def = Buildings.byId[t]
	local entity: Entity = {
		id = id or self.nextId,
		t = t,
		def = def,
		x = x,
		y = y,
		z = z,
		r = r,
		mk = mk or 1,
		recipe = recipe,
		item = item,
		ch = ch or 1,
		inp = {},
		out = {},
		caps = {},
		prog = 0,
		state = Factory.WAITING,
		want = false,
		speed = 1,
		boost = 1,
		kw = 0,
		net = nil,
		fluids = {},
		ore = nil,
		cover = 0,
		burn = 0,
		charge = 0,
		rr = 0,
	}
	self.nextId = math.max(self.nextId, entity.id + 1)
	for _, key in Grid.cells(def.size, def.layers or 1, x, y, z, r) do
		self.cells[key] = entity
	end
	self.byId[entity.id] = entity
	table.insert(self.list, entity)
	markDirty(self, def)
	return entity
end

function Factory.remove(self: Factory, id: number): Entity?
	local entity = self.byId[id]
	if not entity then
		return nil
	end
	local def = entity.def
	for _, key in Grid.cells(def.size, def.layers or 1, entity.x, entity.y, entity.z, entity.r) do
		if self.cells[key] == entity then
			self.cells[key] = nil
		end
	end
	self.byId[id] = nil
	local i = table.find(self.list, entity)
	if i then
		table.remove(self.list, i)
	end
	markDirty(self, def)
	return entity
end

function Factory.setRecipe(self: Factory, entity: Entity, recipe: string?)
	entity.recipe = recipe
	entity.inp = {}
	entity.prog = 0
	markDirty(self, entity.def)
end

function Factory.setItem(self: Factory, entity: Entity, item: string?)
	entity.item = item
	entity.out = {}
	markDirty(self, entity.def)
end

function Factory.setChannel(self: Factory, entity: Entity, ch: number)
	entity.ch = ch
	markDirty(self, entity.def)
end

function Factory.setMk(self: Factory, entity: Entity, mk: number)
	entity.mk = mk
	markDirty(self, entity.def)
end

function Factory.setLand(self: Factory, land: number)
	self.land = land
	self.ore = Planets.oreMap(self.planet, land)
	self.rev += 1
	self.dirtyRoutes = true
end

-- Call after changing a bonus or researching a recipe.
function Factory.refresh(self: Factory)
	self.dirtyRoutes = true
	self.dirtyPower = true
end

function Factory.count(self: Factory, t: string): number
	local n = 0
	for _, entity in self.list do
		if entity.t == t then
			n += 1
		end
	end
	return n
end

-- Compiling the layout ------------------------------------------------------------

local function recipesOf(self: Factory, entity: Entity): { Recipe }?
	if entity.def.kind ~= "machine" then
		return nil
	end
	if entity.recipe then
		local recipe = Recipes.byId[entity.recipe]
		if recipe and recipe.machine == entity.t then
			return { recipe }
		end
		return nil
	end
	if entity.t == "smelter" then
		-- smelters work out what to make from what they are given
		local out = {}
		for _, recipe in Recipes.byMachine.smelter do
			if not self.canUse or self.canUse(recipe.id) then
				table.insert(out, recipe)
			end
		end
		return out
	end
	return nil
end
Factory.recipesOf = recipesOf

local function compileRoutes(self: Factory)
	self.dirtyRoutes = false
	self.warps = {}
	for _, entity in self.list do
		local def = entity.def
		local kind = def.kind
		entity.routes = nil
		if kind == "warp_out" then
			local group = self.warps[entity.ch]
			if not group then
				group = {}
				self.warps[entity.ch] = group
			end
			table.insert(group, entity)
		elseif kind == "machine" or kind == "drill" or kind == "pump" or kind == "generator" then
			local speed = Buildings.mk[entity.mk].speed * entity.boost
			if kind == "drill" or kind == "pump" then
				local ore, cover, rich = self:oreUnder(def, entity.x, entity.z, entity.r)
				entity.ore = ore
				entity.cover = cover
				speed *= self.drillMult * rich
			else
				speed *= self.speedMult
			end
			entity.speed = speed
			entity.caps = {}
			if kind == "machine" then
				entity.recipes = recipesOf(self, entity)
				if entity.recipes then
					for _, recipe in entity.recipes do
						-- keep about three seconds of parts, at least three crafts
						local crafts = math.max(3, math.ceil(3 * speed / recipe.time))
						for id, n in recipe.input do
							entity.caps[id] = math.max(entity.caps[id] or 0, n * crafts)
						end
					end
				end
			elseif kind == "generator" then
				for id, seconds in def.fuel :: { [string]: number } do
					entity.caps[id] = math.max(4, math.ceil(12 * Buildings.mk[entity.mk].speed / seconds))
				end
			end
		end
	end
end

-- Follows belts from the front of a building. Returns every machine (or CORE) that can
-- take the item. With paths, also returns the cells travelled to reach each one.
local function follow(self: Factory, source: Entity, item: string, paths: { Path }?): { Entity }
	local sinks: { Entity } = {}
	local found: { [number]: boolean } = {}
	local seen: { [number]: boolean } = {}
	-- queue of positions: x, y, z, direction, index of the step before
	local qx: { number }, qy: { number }, qz: { number }, qd: { number }, qp: { number } = {}, {}, {}, {}, {}
	local tail = 0

	local function push(x: number, y: number, z: number, dir: number, from: number)
		if x < -32 or x > 31 or z < -32 or z > 31 then
			return
		end
		tail += 1
		qx[tail], qy[tail], qz[tail], qd[tail], qp[tail] = x, y, z, dir, from
	end
	local function start(entity: Entity, from: number)
		local y = entity.y
		for _, cell in Grid.edge(entity.def.size, entity.x, entity.z, entity.r, entity.r) do
			push(cell[1], y, cell[2], entity.r, from)
		end
	end
	local function arrive(sink: Entity, at: number)
		if found[sink.id] then
			return
		end
		found[sink.id] = true
		table.insert(sinks, sink)
		if paths then
			local cells = {}
			local i = at
			while i > 0 do
				table.insert(cells, 1, Grid.key(qx[i], qy[i], qz[i]))
				i = qp[i]
			end
			table.insert(paths, { sink = sink.id, cells = cells })
		end
	end

	start(source, 0)
	local head = 1
	while head <= tail do
		local x, y, z, dir = qx[head], qy[head], qz[head], qd[head]
		local at = head
		head += 1
		if Grid.isCore(x, z) then
			arrive(CORE, at)
			continue
		end
		local entity = self.cells[Grid.key(x, y, z)]
		if not entity or entity == source then
			continue
		end
		local kind = entity.def.kind
		if kind == "machine" or kind == "generator" then
			if entity.caps[item] then
				arrive(entity, at)
			end
			continue
		end
		local mark = entity.id * 4 + dir
		if seen[mark] then
			continue
		end
		seen[mark] = true
		if kind == "belt" then
			if entity.r ~= (dir + 2) % 4 then
				-- once on the belt it does not matter where the item came from
				for d = 0, 3 do
					seen[entity.id * 4 + d] = true
				end
				push(x + DX[entity.r], y, z + DZ[entity.r], entity.r, at)
			end
		elseif kind == "splitter" then
			for d = 0, 3 do
				if d ~= (dir + 2) % 4 then
					local nx, nz = x + DX[d], z + DZ[d]
					local other = self.cells[Grid.key(nx, y, nz)]
					-- splitters do not feed each other directly, or one block of them
					-- would connect everything to everything
					if not (other and other.def.kind == "splitter") then
						push(nx, y, nz, d, at)
					end
				end
			end
		elseif kind == "sorter" then
			if dir ~= (entity.r + 2) % 4 then
				if entity.item == item or entity.item == nil then
					push(x + DX[entity.r], y, z + DZ[entity.r], entity.r, at)
				end
				if entity.item ~= item then
					for side = 1, 3, 2 do
						local d = (entity.r + side) % 4
						if d ~= (dir + 2) % 4 then
							push(x + DX[d], y, z + DZ[d], d, at)
						end
					end
				end
			end
		elseif kind == "crossing" then
			push(x + DX[dir], y, z + DZ[dir], dir, at)
		elseif kind == "lift" then
			if entity.t == "lift_up" and y == entity.y then
				push(x + DX[entity.r], y + 1, z + DZ[entity.r], entity.r, at)
			elseif entity.t == "lift_down" and y == entity.y + 1 then
				push(x + DX[entity.r], y - 1, z + DZ[entity.r], entity.r, at)
			end
		elseif kind == "warp_in" then
			for _, gate in self.warps[entity.ch] or {} do
				start(gate, at)
			end
		end
	end
	return sinks
end

function Factory.route(self: Factory, source: Entity, item: string): { Entity }
	if self.dirtyRoutes then
		compileRoutes(self)
	end
	local routes = source.routes
	if not routes then
		routes = {}
		source.routes = routes
	end
	local sinks = (routes :: { [string]: { Entity } })[item]
	if not sinks then
		sinks = follow(self, source, item, nil)
		;(routes :: { [string]: { Entity } })[item] = sinks
	end
	return sinks
end

-- For drawing: the cells an item crosses on its way to each destination.
function Factory.trace(self: Factory, source: Entity, item: string): { Path }
	if self.dirtyRoutes then
		compileRoutes(self)
	end
	local paths: { Path } = {}
	follow(self, source, item, paths)
	return paths
end

-- distance in cells between a point and a building's footprint
local function gap(entity: Entity, x: number, z: number): number
	local w, d = Grid.dims(entity.def.size, entity.r)
	local dx = math.max(entity.x - x, 0, x - (entity.x + w - 1))
	local dz = math.max(entity.z - z, 0, z - (entity.z + d - 1))
	return math.max(dx, dz)
end
Factory.gap = gap

-- Works out which pylons join up. Returns pairs of pylons to draw power beams between.
function Factory.powerLinks(self: Factory): { { Entity } }
	local pylons: { Entity } = {}
	for _, entity in self.list do
		if entity.def.kind == "pylon" then
			table.insert(pylons, entity)
		end
	end
	local group: { [Entity]: Entity } = {}
	local function root(e: Entity): Entity
		while group[e] do
			e = group[e]
		end
		return e
	end
	-- shortest links first, and only links that join two separate groups: no messy webs
	type Link = { dist: number, a: Entity, b: Entity }
	local candidates: { Link } = {}
	for i = 1, #pylons do
		for j = i + 1, #pylons do
			local a, b = pylons[i], pylons[j]
			local dist = math.max(math.abs(a.x - b.x), math.abs(a.z - b.z))
			if dist <= (a.def.reach :: number) then
				table.insert(candidates, { dist = dist, a = a, b = b })
			end
		end
	end
	table.sort(candidates, function(p: Link, q: Link): boolean
		if p.dist ~= q.dist then
			return p.dist < q.dist
		elseif p.a.id ~= q.a.id then
			return p.a.id < q.a.id
		end
		return p.b.id < q.b.id
	end)
	local links: { { Entity } } = {}
	for _, p in candidates do
		local a, b = root(p.a), root(p.b)
		if a ~= b then
			group[a] = b
			table.insert(links, { p.a, p.b })
		end
	end
	return links
end

local function compilePower(self: Factory)
	self.dirtyPower = false
	local parent: { [Entity]: Entity } = {}
	local function root(e: Entity): Entity
		while parent[e] do
			local up = parent[e]
			local top = parent[up]
			if top then
				parent[e] = top
			end
			e = up
		end
		return e
	end
	local function join(a: Entity, b: Entity)
		local ra, rb = root(a), root(b)
		if ra ~= rb then
			parent[ra] = rb
		end
	end
	local pylons: { Entity }, users: { Entity } = {}, {}
	for _, entity in self.list do
		local kind = entity.def.kind
		if kind == "pylon" then
			table.insert(pylons, entity)
		elseif POWERED[kind] then
			table.insert(users, entity)
		end
	end
	for i = 1, #pylons do
		local a = pylons[i]
		for j = i + 1, #pylons do
			local b = pylons[j]
			if math.max(math.abs(a.x - b.x), math.abs(a.z - b.z)) <= (a.def.reach :: number) then
				join(a, b)
			end
		end
	end
	for _, entity in users do
		for _, pylon in pylons do
			if gap(entity, pylon.x, pylon.z) <= (pylon.def.range :: number) then
				join(entity, pylon)
			end
		end
		-- power also jumps between things that touch
		for dir = 0, 1 do
			for _, cell in Grid.edge(entity.def.size, entity.x, entity.z, entity.r, dir) do
				if math.abs(cell[1] + 0.5) < 32 and math.abs(cell[2] + 0.5) < 32 then
					local other = self.cells[Grid.key(cell[1], entity.y, cell[2])]
					if other and (POWERED[other.def.kind] or other.def.kind == "pylon") then
						join(entity, other)
					end
				end
			end
		end
	end

	local nets: { [Entity]: Net } = {}
	self.nets = {}
	local function netOf(entity: Entity): Net
		local top = root(entity)
		local net = nets[top]
		if not net then
			net = { supply = 0, demand = 0, ratio = 1, stored = 0, capacity = 0, gens = {}, batteries = {}, size = 0 }
			nets[top] = net
			table.insert(self.nets, net)
		end
		return net
	end
	local beacons: { Entity } = {}
	for _, entity in users do
		local net = netOf(entity)
		entity.net = net
		net.size += 1
		local kind = entity.def.kind
		if kind == "generator" or kind == "solar" then
			table.insert(net.gens, entity)
			if kind == "solar" and entity.def.node then
				local _, cover = self:oreUnder(entity.def, entity.x, entity.z, entity.r)
				entity.cover = cover
			else
				entity.cover = 1
			end
		elseif kind == "battery" then
			table.insert(net.batteries, entity)
		elseif kind == "beacon" then
			table.insert(beacons, entity)
		end
		entity.kw = if kind == "generator" or kind == "solar" or kind == "battery"
			then 0
			else Buildings.powerUse(entity.def, entity.mk)
	end
	for _, pylon in pylons do
		pylon.net = netOf(pylon)
	end

	-- beacons: the four strongest in range add up
	for _, entity in users do
		local kind = entity.def.kind
		if kind == "machine" or kind == "drill" or kind == "pump" then
			local strengths: { number } = {}
			for _, beacon in beacons do
				if beacon.net and #(beacon.net :: Net).gens > 0 then
					local range = beacon.def.range :: number
					local near = math.min(
						gap(entity, beacon.x, beacon.z),
						gap(entity, beacon.x + 1, beacon.z),
						gap(entity, beacon.x, beacon.z + 1),
						gap(entity, beacon.x + 1, beacon.z + 1)
					)
					if near <= range then
						table.insert(strengths, BEACON[beacon.mk])
					end
				end
			end
			table.sort(strengths, function(a: number, b: number): boolean
				return a > b
			end)
			local boost = 1
			for i = 1, math.min(4, #strengths) do
				boost += strengths[i]
			end
			entity.boost = boost
		end
	end
	self.dirtyRoutes = true -- speeds changed
end

local function compileFluids(self: Factory)
	self.dirtyFluid = false
	-- remember what was in the pipes so rebuilding a pipe does not empty the system
	local before: { [Entity]: FluidNet } = {}
	for _, entity in self.list do
		local kind = entity.def.kind
		if (kind == "pipe" or kind == "tank") and entity.fluids[1] then
			before[entity] = entity.fluids[1]
		end
		entity.fluids = {}
	end
	self.fluidNets = {}
	self.coreNets = {}

	local function isPipe(entity: Entity?): boolean
		return entity ~= nil and (entity.def.kind == "pipe" or entity.def.kind == "tank")
	end
	local function neighbours(entity: Entity): { Entity }
		local out: { Entity } = {}
		for dir = 0, 3 do
			for _, cell in Grid.edge(entity.def.size, entity.x, entity.z, entity.r, dir) do
				if cell[1] >= -32 and cell[1] <= 31 and cell[2] >= -32 and cell[2] <= 31 then
					local other = self.cells[Grid.key(cell[1], entity.y, cell[2])]
					if other then
						table.insert(out, other)
					end
				end
			end
		end
		for _, key in Grid.cells(entity.def.size, 1, entity.x, entity.y, entity.z, entity.r) do
			for _, step in { -4096, 4096 } do
				local other = self.cells[key + step]
				if other then
					table.insert(out, other)
				end
			end
		end
		return out
	end

	for _, first in self.list do
		if isPipe(first) and not first.fluids[1] then
			local net: FluidNet = { cap = 0, amt = {}, users = {}, cells = 0 }
			table.insert(self.fluidNets, net)
			local stack = { first }
			first.fluids[1] = net
			local touchesCore = false
			while #stack > 0 do
				local entity = table.remove(stack) :: Entity
				net.cells += 1
				local scale = if entity.def.maxMk then Buildings.mk[entity.mk].speed else 1
				local own = (entity.def.storage :: number) * scale
				net.cap += own
				local old = before[entity]
				if old and old.cap > 0 then
					for id, amount in old.amt do
						net.amt[id] = (net.amt[id] or 0) + amount * own / old.cap
					end
				end
				for dir = 0, 3 do
					for _, cell in Grid.edge(entity.def.size, entity.x, entity.z, entity.r, dir) do
						if Grid.isCore(cell[1], cell[2]) then
							touchesCore = true
						end
					end
				end
				for _, other in neighbours(entity) do
					if isPipe(other) then
						if not other.fluids[1] then
							other.fluids[1] = net
							table.insert(stack, other)
						end
					elseif other.def.kind == "pump" or other.def.kind == "machine" then
						if not table.find(other.fluids, net) then
							table.insert(other.fluids, net)
						end
					end
				end
			end
			if touchesCore then
				table.insert(self.coreNets, net)
			end
		end
	end
	-- how many machines share each fluid of each network
	for _, entity in self.list do
		if entity.def.kind == "machine" and #entity.fluids > 0 then
			for _, recipe in recipesOf(self, entity) or {} do
				for id in recipe.input do
					if Items.byId[id].fluid then
						for _, net in entity.fluids do
							net.users[id] = (net.users[id] or 0) + 1
						end
					end
				end
			end
		end
	end
end

function Factory.compile(self: Factory)
	if self.dirtyPower then
		compilePower(self)
	end
	if self.dirtyFluid then
		compileFluids(self)
	end
	if self.dirtyRoutes then
		compileRoutes(self)
	end
end

-- Running -------------------------------------------------------------------------

local active: { Entity } = {}
local rooms: { number } = {}

local function note(source: Entity, item: string, sink: number, n: number)
	local flow = source.flow
	if not flow then
		flow = {}
		source.flow = flow
	end
	local row = (flow :: any)[item]
	if not row then
		row = {}
		;(flow :: any)[item] = row
	end
	row[sink] = (row[sink] or 0) + n
end

-- Sends n items out of a building. Returns how many could not leave.
local function deliver(self: Factory, source: Entity, item: string, n: number, toCore: boolean): number
	local sinks = self:route(source, item)
	local count = 0
	local core = false
	for _, sink in sinks do
		if sink == CORE then
			core = true
			local waiting = self.wants[item]
			if waiting and waiting > 0 and toCore then
				count += 1
				active[count] = CORE
				rooms[count] = waiting
			end
		else
			local room = (sink.caps[item] or 0) - (sink.inp[item] or 0)
			if room > 0 then
				count += 1
				active[count] = sink
				rooms[count] = room
			end
		end
	end
	local left = n
	local track = self.trackFlow
	if count == 1 then
		local sink = active[1]
		local give = math.min(left, rooms[1])
		if sink == CORE then
			self.wants[item] -= give
			self.coreIn[item] = (self.coreIn[item] or 0) + give
		else
			sink.inp[item] = (sink.inp[item] or 0) + give
		end
		left -= give
		if track then
			note(source, item, sink.id, give)
		end
	elseif count > 1 then
		source.rr += 1
		local offset = source.rr
		local open = count
		while left > 0 and open > 0 do
			local share = math.max(1, left // open)
			for i = 1, count do
				local k = (offset + i) % count + 1
				local room = rooms[k]
				if room > 0 then
					local give = math.min(share, room, left)
					local sink = active[k]
					if sink == CORE then
						self.wants[item] -= give
						self.coreIn[item] = (self.coreIn[item] or 0) + give
					else
						sink.inp[item] = (sink.inp[item] or 0) + give
					end
					rooms[k] = room - give
					left -= give
					if track then
						note(source, item, sink.id, give)
					end
					if rooms[k] <= 0 then
						open -= 1
					end
					if left <= 0 then
						break
					end
				end
			end
		end
	end
	if left > 0 and core and toCore then
		self.coreIn[item] = (self.coreIn[item] or 0) + left
		if track then
			note(source, item, 0, left)
		end
		left = 0
	end
	return left
end

local function stepPower(self: Factory, dt: number)
	for _, net in self.nets do
		local demand = net.demand
		local free, burning = 0, 0
		for _, gen in net.gens do
			local full = (gen.def.supply :: number) * Buildings.mk[gen.mk].speed * self.powerMult * gen.cover
			if gen.def.fuel then
				-- light the next piece of fuel
				if gen.burn <= 0 then
					for id, seconds in gen.def.fuel :: { [string]: number } do
						if (gen.inp[id] or 0) >= 1 then
							gen.inp[id] -= 1
							gen.burn += seconds / Buildings.mk[gen.mk].speed
							break
						end
					end
				end
				if gen.burn > 0 then
					burning += full
					gen.state = Factory.WORKING
				else
					gen.state = Factory.NO_FUEL
				end
			else
				free += full
				gen.state = if full > 0 then Factory.WORKING else Factory.WAITING
			end
		end
		local supply = free + burning
		-- burn only as much fuel as is needed
		local load = 0
		if burning > 0 then
			load = math.clamp((demand - free) / burning, 0, 1)
		end
		for _, gen in net.gens do
			if gen.def.fuel and gen.burn > 0 then
				gen.burn -= dt * math.max(load, 0.02)
			end
		end
		-- batteries
		local stored, capacity = 0, 0
		for _, battery in net.batteries do
			local size = (battery.def.storage :: number) * Buildings.mk[battery.mk].speed
			capacity += size
			battery.charge = math.min(battery.charge, size)
			stored += battery.charge
		end
		local ratio = 1
		if demand > supply then
			local missing = (demand - supply) * dt
			local used = math.min(missing, stored)
			if used > 0 then
				for _, battery in net.batteries do
					battery.charge -= used * battery.charge / stored
				end
				stored -= used
			end
			ratio = if demand > 0 then (supply + used / dt) / demand else 1
		elseif capacity > stored then
			-- only free power and spare fuel already burning charges batteries
			local spare = math.min((free - math.min(demand, free)) * dt, capacity - stored)
			if spare > 0 then
				for _, battery in net.batteries do
					local size = (battery.def.storage :: number) * Buildings.mk[battery.mk].speed
					battery.charge += spare * (size - battery.charge) / (capacity - stored)
				end
				stored += spare
			end
		end
		net.supply = supply
		net.ratio = math.clamp(ratio, 0, 1)
		net.stored = stored
		net.capacity = capacity
		net.demand = 0
	end
end

-- share of full speed this building gets, and adds its use to the network
local function powered(entity: Entity): number
	if entity.kw <= 0 then
		return 1
	end
	local net = entity.net
	if not net then
		return 0
	end
	net.demand += entity.kw
	if net.supply <= 0 and net.stored <= 0 then
		return 0
	end
	return net.ratio
end

local function pushOut(self: Factory, entity: Entity)
	for id, n in entity.out do
		if n >= 1 or (n > 0 and Items.byId[id].fluid) then
			if Items.byId[id].fluid then
				local nets = entity.fluids
				local count = #nets
				if count > 0 then
					local left = n
					for _, net in nets do
						local have = net.amt[id] or 0
						local room = net.cap - have
						if room > 0 then
							local give = math.min(left, room)
							net.amt[id] = have + give
							left -= give
							if left <= 0 then
								break
							end
						end
					end
					entity.out[id] = left
				end
			else
				local whole = math.floor(n)
				entity.out[id] = n - whole + deliver(self, entity, id, whole, true)
			end
		end
	end
end

local function stepDigger(self: Factory, entity: Entity, dt: number)
	local ore = entity.ore
	if not ore then
		entity.state = Factory.WAITING
		return
	end
	local rate = (entity.def.rate :: number) * entity.speed * entity.cover * self.surge
	local cap = math.max(4, rate * 2)
	local have = entity.out[ore] or 0
	if have < cap then
		local share = powered(entity)
		if share <= 0 then
			entity.state = Factory.NO_POWER
		else
			local dug = rate * dt * share
			entity.out[ore] = have + dug
			self.made[ore] = (self.made[ore] or 0) + dug
			entity.state = if share < 0.95 then Factory.LOW_POWER else Factory.WORKING
		end
	else
		entity.state = Factory.FULL
	end
	pushOut(self, entity)
end

local function pullFluids(entity: Entity)
	for id, cap in entity.caps do
		if Items.byId[id].fluid then
			local need = cap - (entity.inp[id] or 0)
			if need > 0 then
				for _, net in entity.fluids do
					local have = net.amt[id]
					if have and have > 0 then
						-- a fair share, so the first machine in the list cannot drink it all
						local take = math.min(need, have / math.max(1, net.users[id] or 1))
						net.amt[id] = have - take
						entity.inp[id] = (entity.inp[id] or 0) + take
						need -= take
						if need <= 0 then
							break
						end
					end
				end
			end
		end
	end
end

local function stepMachine(self: Factory, entity: Entity, dt: number)
	local recipes = entity.recipes
	if not recipes then
		entity.state = Factory.NO_RECIPE
		return
	end
	if #entity.fluids > 0 then
		pullFluids(entity)
	end
	-- find a recipe we have the parts for
	local recipe: Recipe? = nil
	local can = 0
	local count = #recipes
	for i = 0, count - 1 do
		local candidate = recipes[(entity.rr + i) % count + 1]
		local n = math.huge
		for id, need in candidate.input do
			n = math.min(n, (entity.inp[id] or 0) // need)
			if n < 1 then
				break
			end
		end
		if n >= 1 then
			recipe, can = candidate, n
			break
		end
	end
	if not recipe then
		entity.state = Factory.WAITING
		pushOut(self, entity)
		return
	end
	local speed = entity.speed * self.surge
	local crafts = math.max(2, math.ceil(3 * speed / recipe.time))
	local room = math.huge
	for id, n in recipe.output do
		room = math.min(room, (n * crafts - (entity.out[id] or 0)) // n)
	end
	if room < 1 then
		entity.state = Factory.FULL
		pushOut(self, entity)
		return
	end
	local share = powered(entity)
	if share <= 0 then
		entity.state = Factory.NO_POWER
		pushOut(self, entity)
		return
	end
	entity.state = if share < 0.95 then Factory.LOW_POWER else Factory.WORKING
	local prog = entity.prog + dt * speed * share / recipe.time
	if prog >= 1 then
		local n = math.min(math.floor(prog), can, room)
		for id, need in recipe.input do
			entity.inp[id] -= need * n
		end
		for id, made in recipe.output do
			entity.out[id] = (entity.out[id] or 0) + made * n
			self.made[id] = (self.made[id] or 0) + made * n
		end
		prog = math.min(prog - n, 1)
		if count > 1 then
			entity.rr += 1 -- give other ores a turn
		end
	end
	entity.prog = prog
	pushOut(self, entity)
end

local function stepUnloader(self: Factory, entity: Entity, dt: number)
	local item = entity.item
	if not item then
		entity.state = Factory.NO_RECIPE
		return
	end
	entity.prog = math.min(entity.prog + (entity.def.rate :: number) * dt * self.surge, 16)
	local n = math.floor(entity.prog)
	entity.state = Factory.WAITING
	if n < 1 or not self.takeStock then
		return
	end
	-- ask how much is wanted before taking anything out of storage
	local wanted = 0
	for _, sink in self:route(entity, item) do
		if sink ~= CORE then
			wanted += math.max(0, (sink.caps[item] or 0) - (sink.inp[item] or 0))
		end
	end
	n = math.min(n, wanted)
	if n < 1 then
		return
	end
	local got = self.takeStock(item, n)
	if got > 0 then
		deliver(self, entity, item, got, false)
		entity.prog -= got
		entity.state = Factory.WORKING
	end
end

function Factory.step(self: Factory, dt: number)
	self:compile()
	self.ticks += 1
	stepPower(self, dt)
	local list = self.list
	local count = #list
	if count > 0 then
		-- start somewhere else each time so nobody is always first in line
		local offset = (self.ticks * 7) % count
		for i = 1, count do
			local entity = list[(i + offset) % count + 1]
			local kind = entity.def.kind
			if kind == "machine" then
				stepMachine(self, entity, dt)
			elseif kind == "drill" or kind == "pump" then
				stepDigger(self, entity, dt)
			elseif kind == "unloader" then
				stepUnloader(self, entity, dt)
			elseif kind == "beacon" then
				entity.state = if powered(entity) > 0 then Factory.WORKING else Factory.NO_POWER
			end
		end
	end
	-- pipes touching the Core: hand over what it is waiting for, sell what is nearly full
	for _, net in self.coreNets do
		for id, amount in net.amt do
			local take = math.min(amount, math.max(0, self.wants[id] or 0))
			if take > 0 then
				self.wants[id] -= take
			end
			local spare = amount - take - net.cap * 0.6
			if spare > 0 then
				take += spare
			end
			if take > 0 then
				net.amt[id] = amount - take
				self.coreIn[id] = (self.coreIn[id] or 0) + take
			end
		end
	end
end

-- Items moved since the last call: list of { source id, destination id (0 = Core), item, count }
function Factory.takeFlows(self: Factory): { { any } }
	local out = {}
	for _, entity in self.list do
		local flow = entity.flow
		if flow then
			for item, row in flow do
				for sink, n in row do
					table.insert(out, { entity.id, sink, item, n })
				end
			end
			entity.flow = nil
		end
	end
	return out
end

-- Saving --------------------------------------------------------------------------
-- "type,type,...|index,x,y,z,r,mk,recipe,item,channel;..." with trailing blanks left out

local function encodeList(entities: { any }): string
	local ids: { string }, index: { [string]: number } = {}, {}
	local rows = table.create(#entities)
	for _, e in entities do
		if not index[e.t] then
			table.insert(ids, e.t)
			index[e.t] = #ids
		end
		local row = `{index[e.t]},{e.x},{e.y},{e.z},{e.r},{e.mk},{e.recipe or ""},{e.item or ""},{if (e.ch or 1) ~= 1 then e.ch else ""}`
		row = string.gsub(row, ",+$", "")
		table.insert(rows, row)
	end
	return table.concat(ids, ",") .. "|" .. table.concat(rows, ";")
end
Factory.encodeList = encodeList

function Factory.encode(self: Factory): string
	return encodeList(self.list)
end

export type Row = { t: string, x: number, y: number, z: number, r: number, mk: number, recipe: string?, item: string?, ch: number }

function Factory.decode(text: string): { Row }
	local out: { Row } = {}
	local head, body = string.match(text, "^([^|]*)|(.*)$")
	if not head or not body then
		return out
	end
	local ids = string.split(head, ",")
	for _, row in string.split(body, ";") do
		local f = string.split(row, ",")
		local t = ids[tonumber(f[1]) or 0]
		local x, y, z = tonumber(f[2]), tonumber(f[3]), tonumber(f[4])
		if t and Buildings.byId[t] and x and y and z then
			table.insert(out, {
				t = t,
				x = x,
				y = y,
				z = z,
				r = (tonumber(f[5]) or 0) % 4,
				mk = math.clamp(tonumber(f[6]) or 1, 1, #Buildings.mk),
				recipe = if f[7] and f[7] ~= "" and Recipes.byId[f[7]] then f[7] else nil,
				item = if f[8] and f[8] ~= "" and Items.byId[f[8]] then f[8] else nil,
				ch = tonumber(f[9]) or 1,
			})
		end
	end
	return out
end

-- Rebuilds a saved layout. Anything that no longer fits is skipped.
function Factory.load(self: Factory, text: string): number
	local skipped = 0
	for _, row in Factory.decode(text) do
		if self:canPlace(row.t, row.x, row.y, row.z, row.r) then
			self:add(row.t, row.x, row.y, row.z, row.r, row.mk, row.recipe, row.item, row.ch)
		else
			skipped += 1
		end
	end
	return skipped
end

return Factory
