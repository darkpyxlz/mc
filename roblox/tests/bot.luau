--!nocheck
-- An automated player. It uses only the actions a real player has (Session methods), so it
-- shows how long the game takes and proves that every rocket can really be built.
--
-- Its factory: a loop of belts and splitters around the Core on the ground and on level 1.
-- Everything touches the loop, so everything can reach everything. Level 2 holds the pipes.

local Buildings = require("@game/ReplicatedStorage/Shared/Buildings")
local Economy = require("@game/ReplicatedStorage/Shared/Economy")
local Grid = require("@game/ReplicatedStorage/Shared/Grid")
local Items = require("@game/ReplicatedStorage/Shared/Items")
local Perks = require("@game/ReplicatedStorage/Shared/Perks")
local Planets = require("@game/ReplicatedStorage/Shared/Planets")
local Recipes = require("@game/ReplicatedStorage/Shared/Recipes")
local Research = require("@game/ReplicatedStorage/Shared/Research")

local DX, DZ, key = Grid.DX, Grid.DZ, Grid.key

local Bot = {}
Bot.__index = Bot

-- loops of belts and splitters, 20 x 8 cells each. y = level, oz = shift along z
local LOOPS = {
	{ y = 0, oz = 0, land = 1 },
	{ y = 1, oz = 0, land = 1 },
	{ y = 1, oz = -14, land = 3 },
	{ y = 1, oz = 14, land = 3 },
}

-- free space beside the loops. side = which side of the row machines stand on
local SEGMENTS = {
	{ loop = 1, row = -4, side = -1, x0 = -4, x1 = 3, depth = 5 },
	{ loop = 1, row = 3, side = 1, x0 = -4, x1 = 3, depth = 5 },
	{ loop = 1, row = -4, side = 1, x0 = -9, x1 = -4, depth = 3 },
	{ loop = 1, row = -4, side = 1, x0 = 3, x1 = 8, depth = 3 },
	{ loop = 1, row = 3, side = -1, x0 = -9, x1 = -4, depth = 3 },
	{ loop = 1, row = 3, side = -1, x0 = 3, x1 = 8, depth = 3 },
	{ loop = 2, row = -4, side = -1, x0 = -8, x1 = 6, depth = 6 },
	{ loop = 2, row = 3, side = 1, x0 = -8, x1 = 6, depth = 6 },
	{ loop = 2, row = -4, side = 1, x0 = -9, x1 = -4, depth = 3 },
	{ loop = 2, row = -4, side = 1, x0 = 3, x1 = 8, depth = 3 },
	{ loop = 2, row = 3, side = -1, x0 = -9, x1 = -4, depth = 3 },
	{ loop = 2, row = 3, side = -1, x0 = 3, x1 = 8, depth = 3 },
	{ loop = 3, row = -18, side = 1, x0 = -9, x1 = 8, depth = 6, big = true },
	{ loop = 3, row = -11, side = -1, x0 = -9, x1 = 8, depth = 6 },
	{ loop = 3, row = -11, side = 1, x0 = -8, x1 = 6, depth = 6 },
	{ loop = 4, row = 17, side = -1, x0 = -9, x1 = 8, depth = 6, big = true },
	{ loop = 4, row = 10, side = 1, x0 = -9, x1 = 8, depth = 6 },
	{ loop = 4, row = 10, side = -1, x0 = -8, x1 = 6, depth = 6 },
}

function Bot.new(session, options)
	local self = setmetatable({}, Bot)
	self.s = session
	self.o = options or {}
	self.pace = self.o.pace or 3 -- seconds a player needs for one action
	self.busy = 0
	self.time = 0
	self.log = {}
	self.marks = {}
	self:reset()
	return self
end

function Bot:reset()
	self.queue = {}
	self.lines = {} -- recipe -> entities
	self.drills = {} -- ore -> entities
	self.gens = {}
	self.loops = {}
	self.pipes = {}
	self.opened = false
	self.spots = nil
	self.stuck = 0
	self.landTime = self.time
	self.waitItem = nil
	self.needed = {}
end

function Bot:say(text)
	local t = self.time
	table.insert(self.log, string.format("%3d:%02d  %s", t // 60, math.floor(t % 60), text))
	if self.o.print then
		print(self.log[#self.log])
	end
end

local function mult(self)
	return Economy.planetCost(self.s.profile.planet, self.s.profile.galaxy)
		* (1 - Perks.value(self.s.profile.perks, "builder") / 100)
end

function Bot:cost(t, mk)
	return self.s:costOf(t, mk or 1)
end

-- placing ---------------------------------------------------------------------------

function Bot:put(t, x, y, z, r, extra)
	extra = extra or {}
	local ok, result = self.s:place({ {
		t = t, x = x, y = y, z = z, r = r, mk = extra.mk, recipe = extra.recipe, item = extra.item,
	} })
	if not ok then
		return nil, result
	end
	return self.s.factory.byId[result.last]
end

local function loopTile(x, z)
	if z == -4 and x >= -10 and x < 9 then
		return if x % 2 == 1 then "splitter" else "belt", 0
	elseif x == 9 and z >= -4 and z < 3 then
		return "belt", 1
	elseif z == 3 and x <= 9 and x > -10 then
		return if x % 2 == 1 and x < 9 then "splitter" else "belt", 2
	elseif x == -10 and z <= 3 and z > -4 then
		return "belt", 3
	end
	return nil
end

function Bot:buildLoop(i)
	local loop = LOOPS[i]
	local y, oz = loop.y, loop.oz
	for z = -4, 3 do
		for x = -10, 9 do
			local t, r = loopTile(x, z)
			if t then
				assert(self:put(t, x, y, z + oz, r))
			end
		end
	end
	if i == 1 then
		assert(self:put("belt", -1, 0, -3, 1))
	elseif i == 2 then
		assert(self:put("lift_up", 1, 0, -3, 3))
		assert(self:put("lift_down", 1, 0, 2, 1))
	else
		-- a belt out and a belt back
		for n = 5, 10 do
			if i == 3 then
				assert(self:put("belt", -9, y, -n, 3))
				assert(self:put("belt", 7, y, -n, 1))
			else
				assert(self:put("belt", -9, y, n - 1, 1))
				assert(self:put("belt", 7, y, n - 1, 3))
			end
		end
		if self.pylons then
			self:loopPylons(i)
		end
	end
	self.loops[i] = true
end

function Bot:loopPylons(i)
	for _, x in { -4, 4 } do
		assert(self:put("pylon", x, 2, if i == 3 then -14 else 13, 0))
	end
end

function Bot:loopCost(i)
	local n = 0
	for z = -4, 3 do
		for x = -10, 9 do
			local t = loopTile(x, z)
			if t then
				n += self:cost(t)
			end
		end
	end
	return n + (if i == 2 then 2 * self:cost("lift_up") else 12 * self:cost("belt") + 2 * self:cost("pylon"))
end

-- every free place for a machine of this size. visit returns true to stop
function Bot:eachSlot(size, fluid, visit)
	local cells = self.s.factory.cells
	for _, seg in SEGMENTS do
		local loop = LOOPS[seg.loop]
		-- the last planets need space for the biggest machines
		local kept = seg.big and self.s.profile.planet >= 4 and size < 4 and not (fluid and seg.loop == 4)
		if seg.depth >= size and (loop.y == 1 or not fluid) and not kept then
			local x = seg.x0
			while x <= seg.x1 - size + 1 do
				local z = if seg.side == 1 then seg.row + 1 else seg.row - size
				local free = true
				for dz = 0, size - 1 do
					for dx = 0, size - 1 do
						if cells[key(x + dx, loop.y, z + dz)] then
							free = false
						end
					end
				end
				if free then
					if visit(seg, x, z) then
						return
					end
					x += size
				else
					x += 1
				end
			end
		end
	end
end

-- is this cell part of a loop (built or not), or of the belts between loops?
function Bot:loopCell(x, y, z)
	for _, loop in LOOPS do
		if loop.y == y and loopTile(x, z - loop.oz) then
			return true
		end
	end
	return y == 1 and (x == -9 or x == 7) and ((z <= -5 and z >= -10) or (z >= 4 and z <= 9))
end

function Bot:findSlot(size, fluid)
	local found = self:cached(`slot{size}{fluid}`, function()
		return { self:scanSlot(size, fluid) }
	end)
	return found[1], found[2], found[3], found[4], found[5]
end

function Bot:scanSlot(size, fluid)
	local x, y, z, r, loop
	self:eachSlot(size, fluid, function(seg, sx, sz)
		if self.loops[seg.loop] then
			x, y, z, r, loop = sx, LOOPS[seg.loop].y, sz, if seg.side == 1 then 3 else 1, seg.loop
			return true
		end
		return false
	end)
	return x, y, z, r, loop
end

function Bot:cached(name, make)
	local rev = self.s.factory.rev
	if self.cacheRev ~= rev or self.cacheLand ~= self.s.profile.land then
		self.cacheRev, self.cacheLand, self.cache = rev, self.s.profile.land, {}
	end
	local got = self.cache[name]
	if got == nil then
		got = make()
		self.cache[name] = got
	end
	return got
end

-- how many more machines of this size fit, counting loops that could be built
function Bot:room(size, fluid, land, loops)
	local name = `room{size}{fluid}{land}`
	for i = 1, #LOOPS do
		name ..= if loops[i] then "1" else "0"
	end
	return self:cached(name, function()
		return self:countRoom(size, fluid, land, loops)
	end)
end

function Bot:countRoom(size, fluid, land, loops)
	local n = 0
	self:eachSlot(size, fluid, function(seg)
		local loop = LOOPS[seg.loop]
		if loops[seg.loop] or (loop.land <= land and (loop.y == 0 or self.s.profile.research.elevation)) then
			n += 1
		end
		return false
	end)
	return n
end

-- cells the belt router must keep free
function Bot:reserved(x, z)
	if x >= -10 and x <= 9 and z >= -4 and z <= 3 then
		return true
	end
	if x >= -4 and x <= 3 and z >= -9 and z <= 8 then
		return true
	end
	return false
end

function Bot:patchCells()
	if self.allOre and self.allOreFor == self.s.profile.planet then
		return self.allOre
	end
	self.allOre = Planets.oreMap(self.s.profile.planet, #Grid.LAND)
	self.allOreFor = self.s.profile.planet
	return self.allOre
end

local NETWORK = { belt = true, splitter = true }

-- shortest belt from any of the start cells to the loop: list of { x, z, r }, or nil
function Bot:routeBelt(starts)
	local factory, land = self.s.factory, self.s.profile.land
	local ore = self:patchCells()
	local queue, from = {}, {}
	for _, c in starts do
		local k = key(c[1], 0, c[2])
		local here = factory.cells[k]
		if here and NETWORK[here.def.kind] and not (here.def.kind == "belt" and here.r == (c[3] + 2) % 4) then
			return {}
		end
	end
	local function open(x, z)
		return Grid.inside(land, x, z)
			and not factory.cells[key(x, 0, z)]
			and not ore[key(x, 0, z)]
			and not self:reserved(x, z)
	end
	for _, c in starts do
		if open(c[1], c[2]) then
			local k = key(c[1], 0, c[2])
			if from[k] == nil then
				from[k] = -1
				table.insert(queue, { c[1], c[2] })
			end
		end
	end
	local head = 1
	while head <= #queue do
		local x, z = queue[head][1], queue[head][2]
		head += 1
		for d = 0, 3 do
			local nx, nz = x + DX[d], z + DZ[d]
			if nx >= -32 and nx <= 31 and nz >= -32 and nz <= 31 then
				local k = key(nx, 0, nz)
				local there = factory.cells[k]
				if there and NETWORK[there.def.kind] and not (there.def.kind == "belt" and there.r == (d + 2) % 4) then
					-- walk back
					local path = { { x, z, d } }
					local cx, cz = x, z
					while from[key(cx, 0, cz)] ~= -1 do
						local pd = from[key(cx, 0, cz)]
						cx, cz = cx - DX[pd], cz - DZ[pd]
						table.insert(path, 1, { cx, cz, pd })
					end
					return path
				elseif from[k] == nil and open(nx, nz) then
					from[k] = d
					table.insert(queue, { nx, nz })
				end
			end
		end
	end
	return nil
end

function Bot:drillSpots(ore, land)
	-- free places for a drill on this ore, richest first
	local out = {}
	local cells = self.s.factory.cells
	for _, patch in Planets.list[self.s.profile.planet].patches do
		if patch.ore == ore and not patch.node and patch.land <= land then
			for i = 0, 3 do
				local x, z = patch.x + 2 * (i % 2), patch.z + 2 * (i // 2)
				if not cells[key(x, 0, z)] then
					table.insert(out, { x = x, z = z, rich = patch.rich, land = patch.land, patch = patch })
				end
			end
		end
	end
	table.sort(out, function(a, b)
		if a.rich ~= b.rich then
			return a.rich > b.rich
		elseif a.land ~= b.land then
			return a.land < b.land
		end
		return key(a.x, 0, a.z) < key(b.x, 0, b.z)
	end)
	return out
end

function Bot:buildDrill(ore, mk)
	for _, spot in self:drillSpots(ore, self.s.profile.land) do
		local best, bestR = nil, 0
		for r = 0, 3 do
			local starts = {}
			for _, c in Grid.edge({ 2, 2 }, spot.x, spot.z, r, r) do
				table.insert(starts, { c[1], c[2], r })
			end
			local path = self:routeBelt(starts)
			if path and (not best or #path < #best) then
				best, bestR = path, r
			end
		end
		if best then
			for _, c in best do
				assert(self:put("belt", c[1], 0, c[2], c[3]))
			end
			local entity, why = self:put("drill", spot.x, 0, spot.z, bestR, { mk = mk })
			assert(entity, why)
			entity.botRich = spot.rich
			self.drills[ore] = self.drills[ore] or {}
			table.insert(self.drills[ore], entity)
			return entity
		end
	end
	return nil, "no drill spot reachable"
end

function Bot:nodeSpots(node, land)
	local out = {}
	for _, patch in Planets.list[self.s.profile.planet].patches do
		if patch.ore == node and patch.node and patch.land <= land and not self.s.factory.cells[key(patch.x, 0, patch.z)] then
			table.insert(out, patch)
		end
	end
	return out
end

-- pylon next to a far away building
function Bot:ensurePylon(entity)
	local factory = self.s.factory
	local pylons = {}
	for _, e in factory.list do
		if e.def.kind == "pylon" then
			table.insert(pylons, e)
			if factory.gap(entity, e.x, e.z) <= e.def.range then
				return true
			end
		end
	end
	local ore = self:patchCells()
	local best, bestD = nil, math.huge
	for dz = -7, 8 do
		for dx = -7, 8 do
			local x, z = entity.x + dx, entity.z + dz
			if Grid.inside(self.s.profile.land, x, z) and not self:reserved(x, z)
				and not factory.cells[key(x, 0, z)] and not ore[key(x, 0, z)]
				and factory.gap(entity, x, z) <= 6
			then
				for _, p in pylons do
					local d = math.max(math.abs(p.x - x), math.abs(p.z - z))
					if d <= 14 and d < bestD then
						-- keep it off the routes: not directly beside a drill's front
						best, bestD = { x, z }, d
					end
				end
			end
		end
	end
	if best then
		return self:put("pylon", best[1], 0, best[2], 0) ~= nil
	end
	return false
end

-- pipes: level 2 rows above the machines of level 1, joined together and touching the Core
function Bot:pipeCells(i)
	local out = {}
	if i == 2 then
		for x = -9, 8 do
			table.insert(out, { x, 2, -6 })
			table.insert(out, { x, 2, 5 })
			if x <= -3 or x >= 2 then
				table.insert(out, { x, 2, -2 })
				table.insert(out, { x, 2, 1 })
			end
		end
		for _, x in { -3, 2 } do
			for z = -5, 4 do
				if z ~= -2 and z ~= 1 then
					table.insert(out, { x, 2, z })
				end
			end
		end
	else
		local rows = if i == 3 then { -16, -13, -9 } else { 15, 12, 8 }
		for x = -9, 8 do
			for _, z in rows do
				table.insert(out, { x, 2, z })
			end
		end
		for z = 7, 16 do
			local cz = if i == 3 then -z else z - 1
			if not table.find(rows, cz) then
				table.insert(out, { 0, 2, cz })
			end
		end
	end
	return out
end

function Bot:buildPump(node, mk)
	local patch = self:nodeSpots(node, self.s.profile.land)[1]
	if not patch then
		return nil, "no geyser"
	end
	local entity, why = self:put("pump", patch.x, 0, patch.z, 0, { mk = mk })
	if not entity then
		return nil, why
	end
	self.drills[node] = self.drills[node] or {}
	table.insert(self.drills[node], entity)
	self:ensurePylon(entity)
	-- shortest pipe through free cells on any level to the pipe grid
	local factory, land = self.s.factory, self.s.profile.land
	local ore = self:patchCells()
	local queue, from = {}, {}
	local function open(x, y, z)
		return y >= 0 and y <= 2 and Grid.inside(land, x, z) and not Grid.isCore(x, z)
			and not factory.cells[key(x, y, z)]
			and (y > 0 or (not ore[key(x, 0, z)] and not self:reserved(x, z)))
			and not self:loopCell(x, y, z)
	end
	local function start(x, y, z)
		if open(x, y, z) and not from[key(x, y, z)] then
			from[key(x, y, z)] = { 0 }
			table.insert(queue, { x, y, z })
		end
	end
	for dx = 0, 1 do
		for dz = 0, 1 do
			start(patch.x + dx, 1, patch.z + dz)
		end
	end
	for dir = 0, 3 do
		for _, c in Grid.edge({ 2, 2 }, patch.x, patch.z, 0, dir) do
			start(c[1], 0, c[2])
		end
	end
	local head = 1
	while head <= #queue do
		local x, y, z = queue[head][1], queue[head][2], queue[head][3]
		head += 1
		for d = 5, 0, -1 do
			if d < 4 and y == 1 and x >= -10 and x <= 9 and z >= -18 and z <= 17 then
				continue -- on level 1 only straight up or down, machines stand there
			end
			local nx = x + (DX[d] or 0)
			local nz = z + (DZ[d] or 0)
			local ny = y + (if d == 5 then 1 elseif d == 4 then -1 else 0)
			if ny >= 0 and ny <= 2 and nx >= -32 and nx <= 31 and nz >= -32 and nz <= 31 then
				local k = key(nx, ny, nz)
				local there = factory.cells[k]
				if there and there.def.kind == "pipe" then
					local cx, cy, cz = x, y, z
					while true do
						assert(self:put("pipe", cx, cy, cz, 0))
						local prev = from[key(cx, cy, cz)]
						if prev[1] == 0 then
							break
						end
						cx, cy, cz = prev[2], prev[3], prev[4]
					end
					return entity
				elseif not from[k] and open(nx, ny, nz) then
					from[k] = { 1, x, y, z }
					table.insert(queue, { nx, ny, nz })
				end
			end
		end
	end
	return nil, "no way for the pipe"
end

-- the model -------------------------------------------------------------------------

function Bot:drillRate(entity, mk)
	local rate = entity.def.rate * Buildings.mk[mk or entity.mk].speed * self.s.factory.drillMult
	return rate * (entity.botRich or (entity.def.kind == "pump" and self:pumpRich(entity)) or 1)
end

function Bot:pumpRich(entity)
	local _, _, rich = self.s.factory:oreUnder(entity.def, entity.x, entity.z, entity.r)
	return rich
end

function Bot:machineSpeed(mk)
	return Buildings.mk[mk].speed * self.s.factory.speedMult
end

-- what the factory should make per second with everything it has
function Bot:model()
	local prod, use, cap, run = {}, {}, {}, {}
	for ore, list in self.drills do
		for _, e in list do
			prod[ore] = (prod[ore] or 0) + self:drillRate(e)
		end
	end
	local want = {} -- item -> total wanted at full speed
	for id, list in self.lines do
		local recipe = Recipes.byId[id]
		local crafts = 0
		for _, e in list do
			crafts += self:machineSpeed(e.mk) / recipe.time
		end
		cap[id] = crafts
		run[id] = crafts
	end
	local kwMade, kwUsed = 0, 0
	for _, e in self.s.factory.list do
		if e.def.supply then
			local full = e.def.supply * Buildings.mk[e.mk].speed * self.s.factory.powerMult
			kwMade += full
		elseif e.def.kind ~= "battery" then
			kwUsed += Buildings.powerUse(e.def, e.mk)
		end
	end
	-- fuel
	local fuel = {}
	local fuelKw = 0
	for _, e in self.s.factory.list do
		if e.def.fuel then
			fuelKw += e.def.supply * Buildings.mk[e.mk].speed
		end
	end
	local load = if fuelKw > 0 then math.clamp((kwUsed - (kwMade - fuelKw)) / fuelKw, 0, 1) else 0
	for _, e in self.s.factory.list do
		if e.def.fuel then
			for id, seconds in e.def.fuel do
				fuel[id] = (fuel[id] or 0) + load * Buildings.mk[e.mk].speed / seconds
			end
		end
	end
	for _ = 1, 4 do
		want = table.clone(fuel)
		for id, crafts in run do
			for item, n in Recipes.byId[id].input do
				want[item] = (want[item] or 0) + n * crafts
			end
		end
		local made = table.clone(prod)
		for _, recipe in Recipes.list do
			local id = recipe.id
			if cap[id] then
				local crafts = cap[id]
				for item, n in recipe.input do
					local mine = n * run[id]
					local total = want[item] or 0
					local avail = made[item] or 0
					local ratio = if total <= avail or total <= 0 then 1 else avail / total
					crafts = math.min(crafts, if ratio >= 1 then cap[id] else math.max(mine, 1e-9) * ratio / n)
				end
				run[id] = crafts
				for item, n in recipe.output do
					made[item] = (made[item] or 0) + n * crafts
				end
			end
		end
		prod.__made = made
		made.__made = nil
		self.modelMade = made
		prod.__made = nil
	end
	local surplus = table.clone(self.modelMade)
	for id, n in fuel do
		surplus[id] = (surplus[id] or 0) - n
	end
	for id, crafts in run do
		for item, n in Recipes.byId[id].input do
			surplus[item] = (surplus[item] or 0) - n * crafts
		end
	end
	return { surplus = surplus, cap = cap, run = run, made = self.modelMade, kwMade = kwMade, kwUsed = kwUsed }
end

local function value(self, surplus)
	local total = 0
	for item, n in surplus do
		if n > 0 then
			total += n * Items.byId[item].price
		end
	end
	return total
end

-- planning --------------------------------------------------------------------------

local function unlocked(self, t)
	return self.s:unlocked(t)
end

function Bot:newPlan(model)
	return {
		surplus = table.clone(model.surplus), cap = table.clone(model.cap), run = table.clone(model.run),
		cost = 0, kw = 0, kwMade = model.kwMade, kwUsed = model.kwUsed, steps = {}, land = self.s.profile.land,
		spots = {}, rooms = {}, mk = {}, loops = table.clone(self.loops), pipes = table.clone(self.pipes),
	}
end

local function step(plan, cost, info)
	info.cost = cost
	plan.cost += cost
	table.insert(plan.steps, info)
end

local function bestMk(self)
	local mk = 1
	while mk < 5 and self.s:mkOpen(mk + 1) do
		mk += 1
	end
	return mk
end

function Bot:planLand(plan)
	local nextLand = plan.land + 1
	if nextLand > #Grid.LAND or (nextLand == #Grid.LAND and not self.s.passes.mega_island) then
		return false
	end
	step(plan, Economy.landCost(nextLand, self.s.profile.planet, self.s.profile.galaxy), { "land", nextLand })
	plan.land = nextLand
	plan.spots = {}
	return true
end

function Bot:planRaw(plan, ore, rate)
	local info = Items.byId[ore]
	local building = if info.fluid then "pump" else "drill"
	if not unlocked(self, building) then
		return false
	end
	local def = Buildings.byId[building]
	local base = def.rate * self.s.factory.drillMult
	local guard = 0
	while rate > 1e-6 do
		guard += 1
		if guard > 60 then
			return false
		end
		local spots = plan.spots[ore]
		if not spots then
			spots = table.clone(self:cached(`spots{ore}{plan.land}`, function()
				return if info.fluid then self:nodeSpots(ore, plan.land) else self:drillSpots(ore, plan.land)
			end))
			local taken = plan[ore] or 0
			for _ = 1, taken do
				table.remove(spots, 1)
			end
			plan.spots[ore] = spots
		end
		if info.fluid and not self:planPipes(plan, 2) then
			return false
		end
		-- upgrade the weakest drill, if that is possible
		local up, upGain, upCost
		plan.mk[ore] = plan.mk[ore] or {}
		for i, e in self.drills[ore] or {} do
			local mk = plan.mk[ore][i] or e.mk
			if mk < 5 and self.s:mkOpen(mk + 1) then
				local gain = self:drillRate(e, mk + 1) - self:drillRate(e, mk)
				local cost = Economy.upgradeCost(building, mk + 1, self.s.profile.planet, self.s.profile.galaxy, self.s.profile.perks)
				if not up or cost / gain < upCost / upGain then
					up, upGain, upCost = i, gain, cost
				end
			end
		end
		if #spots > 0 then
			local spot = table.remove(spots, 1)
			plan[ore] = (plan[ore] or 0) + 1
			local gain = base * (spot.rich or 1)
			local cost = self:cost(building) + (if info.fluid then 25 * self:cost("pipe") else 8 * self:cost("belt"))
			step(plan, cost, { if info.fluid then "pump" else "drill", ore })
			if info.fluid then
				plan.kwUsed += def.power
			end
			rate -= gain
			plan.surplus[ore] = (plan.surplus[ore] or 0) + math.max(0, -rate)
			if rate < 0 then
				rate = 0
			end
		elseif up and (upCost * math.max(1, rate / upGain) < 1.2 * Economy.landCost(math.min(plan.land + 1, 6), self.s.profile.planet, self.s.profile.galaxy) or plan.land >= 5) then
			local e = self.drills[ore][up]
			local mk = (plan.mk[ore][up] or e.mk) + 1
			plan.mk[ore][up] = mk
			step(plan, upCost, { "updrill", ore, up })
			plan.kwUsed += Buildings.powerUse(def, mk) - Buildings.powerUse(def, mk - 1)
			rate -= upGain
			plan.surplus[ore] = (plan.surplus[ore] or 0) + math.max(0, -rate)
			if rate < 0 then
				rate = 0
			end
		else
			if not self:planLand(plan) then
				return false
			end
		end
	end
	return true
end

function Bot:planPipes(plan, i)
	if plan.pipes[i] then
		return true
	end
	if not unlocked(self, "pipe") or not self:planLoop(plan, i) then
		return false
	end
	if i ~= 2 and not self:planPipes(plan, 2) then
		return false
	end
	step(plan, #self:pipeCells(i) * self:cost("pipe"), { "pipes", i })
	plan.pipes[i] = true
	return true
end

function Bot:planLoop(plan, i)
	if plan.loops[i] then
		return true
	end
	if (LOOPS[i].y > 0 and not self.s.profile.research.elevation) or LOOPS[i].land > plan.land then
		return false
	end
	step(plan, self:loopCost(i), { "loop", i })
	plan.loops[i] = true
	return true
end

-- makes `rate` more of the item per second available
function Bot:planItem(plan, item, rate)
	local sur = plan.surplus
	local use = math.clamp(sur[item] or 0, 0, rate)
	sur[item] = (sur[item] or 0) - use
	rate -= use
	if rate < 1e-6 then
		return true
	end
	if Items.byId[item].raw then
		return self:planRaw(plan, item, rate)
	end
	local recipe = Recipes.byId[item]
	if not recipe or not Research.recipeOpen(self.s.profile.research, item) or not unlocked(self, recipe.machine) then
		return false
	end
	local out = recipe.output[item]
	local crafts = rate / out
	-- machines that are standing still first
	local spare = math.max(0, (plan.cap[item] or 0) - (plan.run[item] or 0))
	local guard = 0
	local def = Buildings.byId[recipe.machine]
	local fluid = false
	for id in recipe.input do
		fluid = fluid or Items.byId[id].fluid
	end
	fluid = fluid or Items.byId[item].fluid
	if fluid and not self:planPipes(plan, 2) then
		return false
	end
	local roomKey = def.size[1] .. tostring(fluid)
	while spare < crafts - 1e-6 do
		guard += 1
		if guard > 40 then
			return false
		end
		if plan.rooms[roomKey] == nil then
			plan.rooms[roomKey] = self:room(def.size[1], fluid, plan.land, plan.loops)
		end
		local list = self.lines[item] or {}
		local up, upCost, upGain
		plan.mk[item] = plan.mk[item] or {}
		for i, e in list do
			local mk = plan.mk[item][i] or e.mk
			if mk < 5 and self.s:mkOpen(mk + 1) then
				local cost = Economy.upgradeCost(e.t, mk + 1, self.s.profile.planet, self.s.profile.galaxy, self.s.profile.perks)
				local gain = (self:machineSpeed(mk + 1) - self:machineSpeed(mk)) / recipe.time
				if not up or cost / gain < upCost / upGain then
					up, upCost, upGain = i, cost, gain
				end
			end
		end
		local newGain = self:machineSpeed(1) / recipe.time
		local canNew = plan.rooms[roomKey] > 0
		if plan.growth and canNew then
			-- growing never takes the last places: they are kept for new kinds of machines
			local keep = if self.s.profile.planet > 1 then 26 elseif self.s.profile.research.elevation then 14 else 3
			canNew = self:room(3, false, plan.land, plan.loops) - guard > keep
		end
		local many = #list >= 4
		if up and (not canNew or (many and upCost / upGain < 6 * self:cost(def.id) / newGain)) then
			local mk = (plan.mk[item][up] or list[up].mk) + 1
			plan.mk[item][up] = mk
			step(plan, upCost, { "upgrade", item, up })
			plan.kwUsed += Buildings.powerUse(def, mk) - Buildings.powerUse(def, mk - 1)
			spare += upGain
			plan.cap[item] = (plan.cap[item] or 0) + upGain
		elseif canNew then
			plan.rooms[roomKey] -= 1
			-- other sizes share the same space
			for k, n in plan.rooms do
				if k ~= roomKey then
					plan.rooms[k] = math.max(0, n - 1)
				end
			end
			-- one big machine instead of many small ones when a lot is needed
			local mk = 1
			local top = bestMk(self)
			while mk < top and self:machineSpeed(mk) / recipe.time * 3 < crafts - spare do
				mk += 1
			end
			step(plan, self:cost(def.id, mk), { "machine", item, mk })
			-- pay for the next loop when the ones we have are full
			if not self:findSlot(def.size[1], fluid) then
				for i = 2, #LOOPS do
					if not plan.loops[i] and LOOPS[i].land <= plan.land then
						self:planLoop(plan, i)
						if fluid then
							self:planPipes(plan, i)
						end
						break
					elseif not self.loops[i] and plan.loops[i] then
						break
					end
				end
			end
			plan.kwUsed += Buildings.powerUse(def, mk)
			local gain = self:machineSpeed(mk) / recipe.time
			spare += gain
			plan.cap[item] = (plan.cap[item] or 0) + gain
		else
			-- no room: give a machine that makes something cheap a new job
			local from, fromValue
			plan.switched = plan.switched or {}
			for other, machines in self.lines do
				local o = Recipes.byId[other]
				if other ~= item and o.machine == recipe.machine and #machines - (plan.switched[other] or 0) > 0 and not self.needed[other] then
					local worth = Items.byId[other].price * o.output[other] / o.time
					if (not from or worth < fromValue) and (#machines - (plan.switched[other] or 0) > 1 or worth < Items.byId[item].price * out / recipe.time) then
						from, fromValue = other, worth
					end
				end
			end
			if not from or not plan.allowSwitch then
				-- sell cheap machines nobody needs: refunds are full
				if plan.allowSwitch and (plan.scraps or 0) < 4 then
					local victim, victimValue
					for other, machines in self.lines do
						local o = Recipes.byId[other]
						local upstairs = 0
						for _, e in machines do
							upstairs += e.y
						end
						if #machines > 0 and not self.needed[other] and not (plan.gone and plan.gone[other]) and (upstairs > 0 or not fluid) then
							local cells = Buildings.byId[o.machine].size[1]
							local worth = Items.byId[other].price * o.output[other] / o.time / cells * Buildings.mk[machines[#machines].mk].speed
							if not victim or worth < victimValue then
								victim, victimValue = other, worth
							end
						end
					end
					if victim then
						plan.scraps = (plan.scraps or 0) + 1
						plan.gone = plan.gone or {}
						plan.gone[victim] = true
						step(plan, 0, { "scrap", victim })
						local cells = Buildings.byId[Recipes.byId[victim].machine].size[1] * math.min(12, #self.lines[victim])
						for k in plan.rooms do
							plan.rooms[k] += cells // 5
						end
						continue
					end
				end
				-- more land means room for two more loops
				if plan.allowSwitch and plan.land < 3 and self.s.profile.research.elevation then
					while plan.land < 3 do
						if not self:planLand(plan) then
							return false
						end
					end
					plan.rooms = {}
					continue
				end
				return false
			end
			plan.switched[from] = (plan.switched[from] or 0) + 1
			local machines = self.lines[from]
			local e = machines[#machines - plan.switched[from] + 1]
			step(plan, 0, { "switch", from, item })
			local o = Recipes.byId[from]
			local lost = self:machineSpeed(e.mk) / o.time
			plan.cap[from] -= lost
			plan.run[from] = math.max(0, (plan.run[from] or 0) - lost)
			for id, n in o.input do
				plan.surplus[id] = (plan.surplus[id] or 0) + n * lost
			end
			plan.surplus[from] = (plan.surplus[from] or 0) - o.output[from] * lost
			local gain = self:machineSpeed(e.mk) / recipe.time
			spare += gain
			plan.cap[item] = (plan.cap[item] or 0) + gain
		end
	end
	plan.run[item] = (plan.run[item] or 0) + crafts
	for id, n in recipe.input do
		if not self:planItem(plan, id, n * crafts) then
			return false
		end
	end
	return true
end

function Bot:planPower(plan)
	local guard = 0
	local powerMult = self.s.factory.powerMult
	while plan.kwUsed * 1.08 > plan.kwMade do
		guard += 1
		if guard > 25 or not unlocked(self, "coal_gen") then
			return false
		end
		if not self.pylons and not plan.pylons then
			step(plan, 4 * self:cost("pylon"), { "pylons" })
			plan.pylons = true
		end
		local missing = plan.kwUsed * 1.08 - plan.kwMade
		local top = bestMk(self)
		local best, bestScore
		local function option(t, mk, frontage, extra)
			local def = Buildings.byId[t]
			if not unlocked(self, t) then
				return
			end
			local cost = self:cost(t, mk) + (extra or 0)
			local kw = def.supply * Buildings.mk[mk].speed * powerMult
			local score = (cost + frontage * 500 * mult(self)) / math.min(kw, missing * 1.5)
			if not best or score < bestScore then
				best, bestScore = { t, mk, cost, kw }, score
			end
		end
		for mk = 1, math.min(top, 4) do
			if self:findSlot(2, false) then
				option("coal_gen", mk, 2)
			end
			if plan.land >= 2 and self.s.profile.research.elevation then
				option("solar", mk, 0)
			end
			if #self:nodeSpots("vent", plan.land) - (plan.vents or 0) > 0 then
				option("magma_turbine", mk, 0)
			end
			if self:findSlot(4, false) and mk <= 2 and Research.recipeOpen(self.s.profile.research, "fuel_rod") then
				option("thorium_reactor", mk, 4)
			end
			if self:findSlot(4, false) and mk <= 2 and Research.recipeOpen(self.s.profile.research, "dark_core") then
				option("star_reactor", mk, 4)
			end
		end
		if not best then
			return false
		end
		if best[1] == "magma_turbine" then
			plan.vents = (plan.vents or 0) + 1
		end
		step(plan, best[3], { "gen", best[1], best[2] })
		plan.kwMade += best[4]
		local def = Buildings.byId[best[1]]
		if def.fuel then
			for id, seconds in def.fuel do
				if not self:planItem(plan, id, Buildings.mk[best[2]].speed / seconds) then
					return false
				end
			end
		end
	end
	return true
end

-- doing -----------------------------------------------------------------------------

local ORDER = { scrap = 0, land = 1, loop = 2, pipes = 3, pylons = 4, gen = 5, drill = 6, pump = 6, updrill = 7, machine = 8, switch = 8, upgrade = 9 }

function Bot:commit(plan, why)
	local order = {}
	for i, s in plan.steps do
		s.i = i
		table.insert(order, s)
	end
	table.sort(order, function(a, b)
		local p, q = ORDER[a[1]], ORDER[b[1]]
		if p ~= q then
			return p < q
		end
		return a.i > b.i -- ingredients first
	end)
	self.queue = order
	self.why = why
	self.planned = self.time
end

function Bot:run(s)
	local kind = s[1]
	local session = self.s
	if kind == "land" then
		if session.profile.land < s[2] then
			local ok, why = session:buyLand()
			if ok then
				self:say(`land level {s[2]}`)
			end
			return ok, why
		end
		return true
	elseif kind == "loop" then
		if not self.loops[s[2]] then
			self:buildLoop(s[2])
			self:say(`loop {s[2]}`)
		end
		return true
	elseif kind == "pipes" then
		if not self.pipes[s[2]] then
			for _, c in self:pipeCells(s[2]) do
				local there = session.factory.cells[key(c[1], c[2], c[3])]
				if not (there and there.def.kind == "pipe") then
					assert(self:put("pipe", c[1], c[2], c[3], 0))
				end
			end
			self.pipes[s[2]] = true
			self:say(`pipes {s[2]}`)
		end
		return true
	elseif kind == "pylons" then
		if not self.pylons then
			for _, c in { { -3, -3 }, { 2, -3 }, { -3, 2 }, { 2, 2 } } do
				assert(self:put("pylon", c[1], 0, c[2], 0))
			end
			self.pylons = true
			for i = 3, 4 do
				if self.loops[i] then
					self:loopPylons(i)
				end
			end
		end
		return true
	elseif kind == "drill" then
		return self:buildDrill(s[2])
	elseif kind == "pump" then
		return self:buildPump(s[2])
	elseif kind == "updrill" then
		local e = self.drills[s[2]][s[3]]
		self:ensurePylon(e)
		return session:upgrade({ e.id })
	elseif kind == "upgrade" then
		return session:upgrade({ self.lines[s[2]][s[3]].id })
	elseif kind == "scrap" then
		local list = self.lines[s[2]]
		local ids = {}
		for _ = 1, math.min(12, #list) do
			table.insert(ids, table.remove(list).id)
		end
		self:say(`sold {#ids} x {s[2]}`)
		return session:remove(ids)
	elseif kind == "switch" then
		local e = table.remove(self.lines[s[2]])
		self.lines[s[3]] = self.lines[s[3]] or {}
		table.insert(self.lines[s[3]], e)
		return session:configure(e.id, { recipe = s[3] })
	elseif kind == "machine" then
		local recipe = Recipes.byId[s[2]]
		local def = Buildings.byId[recipe.machine]
		local fluid = Items.byId[s[2]].fluid
		for id in recipe.input do
			fluid = fluid or Items.byId[id].fluid
		end
		local x, y, z, r, loop = self:findSlot(def.size[1], fluid)
		if not x then
			return false, "no slot"
		end
		if fluid and not self.pipes[loop] then
			table.insert(self.queue, 1, s)
			table.insert(self.queue, 1, { "pipes", loop, cost = #self:pipeCells(loop) * self:cost("pipe") })
			return true
		end
		local e, why = self:put(def.id, x, y, z, r, { mk = s[3], recipe = s[2] })
		if not e then
			return false, why
		end
		if not self.lines[s[2]] then
			self:say(`first {Items.byId[s[2]].name} machine`)
		end
		self.lines[s[2]] = self.lines[s[2]] or {}
		table.insert(self.lines[s[2]], e)
		return true
	elseif kind == "gen" then
		local def = Buildings.byId[s[2]]
		if s[2] == "magma_turbine" then
			local patch = self:nodeSpots("vent", session.profile.land)[1]
			if not patch then
				return false, "no vent"
			end
			local e, why = self:put(s[2], patch.x, 0, patch.z, 0, { mk = s[3] })
			if e then
				self:ensurePylon(e)
			end
			return e, why
		elseif s[2] == "solar" then
			local half = Grid.LAND[session.profile.land]
			for x = 10, half - 3, 3 do
				for z = -half, half - 3, 3 do
					for _, side in { 1, -1 } do
						local cx = if side == 1 then x else -x - 3
						if session.factory:canPlace("solar", cx, 2, z, 0) then
							local e, why = self:put("solar", cx, 2, z, 0, { mk = s[3] })
							if e then
								self:ensurePylon(e)
							end
							return e, why
						end
					end
				end
			end
			return false, "no place for solar"
		end
		local x, y, z, r = self:findSlot(def.size[1], false)
		if not x then
			return false, "no slot for generator"
		end
		return self:put(s[2], x, y, z, r, { mk = s[3] })
	end
	error("unknown step " .. kind)
end

function Bot:opening()
	-- three small lines, no splitters
	local s = self.s
	local lines = {
		{ "drill", 5, 4, 3, { { 8, 3, 2 }, { 7, 3, 2 }, { 6, 3, 2 }, { 5, 3, 2 }, { 4, 3, 2 }, { 3, 3, 2 } }, 1, 2, 3 },
		{ "drill", -7, -6, 1, { { -9, -4, 0 }, { -8, -4, 0 }, { -7, -4, 0 }, { -6, -4, 0 }, { -5, -4, 0 }, { -4, -4, 0 } }, -3, -4, 1 },
		{ "drill", 5, -6, 1, { { 8, -4, 2 }, { 7, -4, 2 }, { 6, -4, 2 }, { 5, -4, 2 }, { 4, -4, 2 }, { 3, -4, 2 } }, 1, -4, 1 },
	}
	for _, line in lines do
		table.insert(self.queue, { "custom", cost = (6 + 60 + 90) * mult(self), fn = function()
			assert(self:put("drill", line[2], 0, line[3], line[4]))
			for _, b in line[5] do
				assert(self:put("belt", b[1], 0, b[2], b[3]))
			end
			assert(self:put("smelter", line[6], 0, line[7], line[8]))
			return true
		end })
	end
	table.insert(self.queue, { "custom", cost = 0, fn = function()
		return s:startResearch("logistics") or false
	end, when = function()
		return s.profile.credits >= Economy.researchCost(Research.byId.logistics, s.profile.galaxy, s.profile.perks)
	end })
	table.insert(self.queue, { "custom", cost = 0, fn = function()
		self:restart()
		return true
	end, when = function()
		return s.profile.research.logistics and s.profile.credits + 450 * mult(self) >= self:loopCost(1) + 300 * mult(self)
	end })
end

-- everything out, then the loop
function Bot:restart()
	local ids = {}
	for _, e in self.s.factory.list do
		table.insert(ids, e.id)
	end
	if #ids > 0 then
		assert(self.s:remove(ids))
	end
	self:buildLoop(1)
	self:say("main loop")
end

-- research the bot can work on: cheapest first
function Bot:nextResearch()
	local best, bestCost, bestRank
	local profile = self.s.profile
	for _, node in Research.list do
		if not profile.research[node.id] and node.tier <= profile.planet then
			local ok = true
			for _, need in node.needs do
				ok = ok and profile.research[need]
			end
			for item in node.items do
				local recipe = Recipes.byId[item]
				if recipe then
					ok = ok and Research.recipeOpen(profile.research, item) and unlocked(self, recipe.machine)
				end
			end
			if ok then
				local cost = Economy.researchCost(node, profile.galaxy, profile.perks)
				local rank = if node.id == "elevation" then cost * 0.5 else cost
				if not best or rank < bestRank then
					best, bestCost, bestRank = node, cost, rank
				end
			end
		end
	end
	return best, bestCost
end

function Bot:decide()
	local s = self.s
	local profile = s.profile
	local model = self:model()
	local _, all = 1, 1
	for _, row in s:multipliers() do
		all *= row[2]
	end
	local scale = Economy.planetPrice(profile.planet, profile.galaxy) * all
	local now = value(self, model.surplus)
	local income = math.max(now * scale, 0.5)
	self.income = income

	-- things that are needed, with how many are missing
	local needs = {}
	if profile.project then
		for item, n in Economy.researchItems(Research.byId[profile.project.id], profile.perks) do
			local left = n - (profile.project.got[item] or 0)
			if left > 0 then
				table.insert(needs, { item, left, 100 })
			end
		end
	else
		local node, cost = self:nextResearch()
		if node and profile.credits >= cost and (cost < income * 240 + 200 or cost < profile.credits * 0.5) then
			local ok = s:startResearch(node.id)
			if ok then
				self:say(`research {node.name}`)
				return
			end
		end
	end
	local rocket = s:rocketOpen() and self:nextResearch() == nil or (s:rocketOpen() and self.rocketFirst)
	if s:rocketOpen() then
		for i, stage in s:rocketNeeds() do
			if not profile.rocket.done[i] then
				for item, n in stage do
					local got = profile.rocket.got[i] and profile.rocket.got[i][item] or 0
					if got < n then
						table.insert(needs, { item, n - got, 420 })
					end
				end
			end
		end
	end
	self.needed = {}
	local function mark(item)
		if not self.needed[item] then
			self.needed[item] = true
			local recipe = Recipes.byId[item]
			if recipe then
				for id in recipe.input do
					mark(id)
				end
			end
		end
	end
	for _, need in needs do
		mark(need[1])
	end
	-- lines for what is needed
	local worst, worstTime
	for _, need in needs do
		local rate = math.max(0, model.surplus[need[1]] or 0)
		local time = if rate > 1e-9 then need[2] / rate else math.huge
		local ratio = time / need[3]
		if ratio > 1 and (not worst or ratio > worstTime) then
			worst, worstTime = need, ratio
		end
	end
	if worst then
		local recipe = Recipes.byId[worst[1]]
		local unit = if recipe then recipe.output[worst[1]] / recipe.time * self:machineSpeed(1) else 0.5
		local target = math.max(worst[2] / worst[3], unit * 0.5)
		local have = math.max(0, model.surplus[worst[1]] or 0)
		local rate = math.max(target - have, unit * 0.25)
		-- as much as can be paid for soon
		for _ = 1, 8 do
			local plan = self:newPlan(model)
			plan.surplus[worst[1]] = 0 -- keep what is already flowing
			plan.allowSwitch = true
			local ok = self:planItem(plan, worst[1], rate) and self:planPower(plan)
			if ok and plan.cost <= profile.credits + income * 200 then
				self.blocked = 0
				self:commit(plan, "need " .. worst[1])
				self.waitItem = worst[1]
				return
			end
			if rate <= unit * 0.26 then
				break
			end
			rate = math.max(rate / 2, unit * 0.25)
		end
	end

	-- something is needed but does not fit: clear the second level and build it up again
	if worst then
		self.blocked = (self.blocked or 0) + 1
		if self.blocked > 40 and self.time - (self.cleared or -1e9) > 900 then
			self.blocked = 0
			self.cleared = self.time
			self:clearUpstairs()
			return
		end
	else
		self.blocked = 0
	end

	-- otherwise grow
	local best, bestScore, bestName
	local function consider(plan, gain, name)
		if gain <= 0 or plan.cost <= 0 then
			return
		end
		local score = math.max(0, plan.cost - profile.credits) / income + plan.cost / gain
		if not best or score < bestScore then
			best, bestScore, bestName = plan, score, name
		end
	end
	for _, recipe in Recipes.list do
		if Research.recipeOpen(profile.research, recipe.id) and unlocked(self, recipe.machine) and not Items.byId[recipe.id].fluid then
			local unit = recipe.output[recipe.id] / recipe.time * self:machineSpeed(1)
			for _, size in { 1, 4, 16 } do
				local plan = self:newPlan(model)
				plan.growth = true
				if self:planItem(plan, recipe.id, unit * size + math.max(0, model.surplus[recipe.id] or 0)) and self:planPower(plan) then
					plan.surplus[recipe.id] = (plan.surplus[recipe.id] or 0) + unit * size + math.max(0, model.surplus[recipe.id] or 0)
					consider(plan, (value(self, plan.surplus) - now) * scale, recipe.id .. " x" .. size)
				end
			end
		end
	end
	if profile.uplink < Economy.UPLINK_MAX then
		local cost = Economy.uplinkCost(profile.uplink, profile.planet, profile.galaxy)
		consider({ cost = cost, steps = { { "uplink", cost = cost } } }, income * 0.08 / (1 + 0.08 * profile.uplink), "uplink")
	end
	if profile.land < 5 then
		local cost = Economy.landCost(profile.land + 1, profile.planet, profile.galaxy)
		if cost < income * 90 or cost < profile.credits * 0.35 then
			self.queue = { { "land", profile.land + 1, cost = cost } }
			self.why = "land"
			return
		end
	end
	if best and bestScore < (self.o.patience or 600) then
		if best.steps[1][1] == "uplink" then
			self.queue = { best.steps[1] }
			self.why = "uplink"
		else
			self:commit(best, bestName)
		end
	else
		self.idle = (self.idle or 0) + 1
	end
end

function Bot:clearUpstairs()
	local ids = {}
	for item, list in self.lines do
		for i = #list, 1, -1 do
			if list[i].y == 1 then
				table.insert(ids, table.remove(list, i).id)
			end
		end
	end
	for _, e in self.s.factory.list do
		if e.y == 1 and e.def.kind == "generator" then
			table.insert(ids, e.id)
		end
	end
	if #ids > 0 then
		self.s:remove(ids)
	end
	self:say(`rebuilding the second level, {#ids} machines sold`)
end

local PERKS = { "profit", "speed", "profit", "drill", "builder", "rocketeer", "scholar", "headstart", "power", "contracts" }

function Bot:spendCores()
	local s = self.s
	local again = true
	while again do
		again = false
		for _, id in PERKS do
			local perk = Perks.byId[id]
			local owned = s.profile.perks[id] or 0
			if owned < perk.max and Perks.price(perk, owned) <= s.profile.cores then
				if s:buyPerk(id) then
					again = true
				end
			end
		end
	end
end

-- one second of playing
function Bot:second()
	local s = self.s
	self.time += 1
	local profile = s.profile
	-- free time: hand mining at the start, contracts, Surge
	if profile.surge >= 100 then
		s:startSurge()
	end
	if #profile.offers > 0 and #profile.contracts < s:contractSlots() and s:rocketOpen() == false then
		local offer = profile.offers[1]
		if self.lines[offer.item] then
			s:acceptContract(offer.id)
		end
	end
	if self.busy > 0 then
		self.busy -= 1
		return
	end
	if not self.opened then
		self.opened = true
		if profile.research.logistics then
			table.insert(self.queue, { "custom", cost = self:loopCost(1) + 220 * mult(self), fn = function()
				self:restart()
				return true
			end })
		else
			self:opening()
		end
	end
	if s:canLaunch() then
		local took = self.time - self.landTime
		local ok, result = s:launch()
		assert(ok, result)
		local mark = { planet = result.planet, seconds = took, cores = result.cores, buildings = #s.factory.list, land = profile.land, uplink = profile.uplink, earned = result.earned }
		table.insert(self.marks, mark)
		self:say(`LAUNCH from {Planets.list[result.planet].name} after {took // 60} min, +{result.cores} cores, {mark.buildings} buildings`)
		if self.o.onLaunch then
			self.o.onLaunch(self, result)
		end
		self:spendCores()
		if self.o.stopAfter and #self.marks >= self.o.stopAfter then
			self.finished = true
			return
		end
		local nextPlanet = if result.planet == #Planets.list then #Planets.list + 1 else result.planet + 1
		assert(s:travel(nextPlanet))
		self:reset()
		self.pylons = nil
		self.busy = 15
		return
	end
	local todo = self.queue[1]
	if todo then
		if (todo.when and not todo.when()) or profile.credits < todo.cost then
			-- mine by hand while poor
			if profile.rate < 4 and profile.planet == 1 and #s.factory.list < 60 then
				s:mine(5, 4)
				s:mine(5, 4)
			end
			self.stuck += 1
			if self.stuck > 400 then
				self.queue = {}
				self.stuck = 0
			end
			return
		end
		self.stuck = 0
		table.remove(self.queue, 1)
		local ok, why
		if todo[1] == "custom" then
			ok, why = todo.fn()
		elseif todo[1] == "uplink" then
			ok, why = s:buyUplink()
		else
			ok, why = self:run(todo)
		end
		if not ok then
			self.fails = (self.fails or 0) + 1
			if self.o.verbose then
				self:say(`could not {todo[1]} {todo[2] or ""}: {why}`)
			end
			self.queue = {}
		end
		self.busy = self.pace - 1
		return
	end
	self:decide()
	if #self.queue == 0 then
		self.busy = 2
	end
end

return Bot
