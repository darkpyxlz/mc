-- unit tests for the factory simulation
local Factory = require("@game/ReplicatedStorage/Shared/Factory")
local Grid = require("@game/ReplicatedStorage/Shared/Grid")
local Buildings = require("@game/ReplicatedStorage/Shared/Buildings")
local Recipes = require("@game/ReplicatedStorage/Shared/Recipes")
-- speeds from the game data, so tuning the game does not break these tests
local DRILL = Buildings.byId.drill.rate
local function per(recipe) return 1 / Recipes.byId[recipe].time end
local passed, failed = 0, 0
local function check(name, ok, info)
	if ok then passed += 1 else failed += 1 print("FAIL  " .. name, info or "") end
end
-- a factory with iron at x -9..-6 and copper at x 5..8, both at z -8..-5, wherever the game has them
local function fresh(planet, land)
	local f = Factory.new(planet, land)
	local iron, copper
	for key, patch in f.ore do
		if patch.land == 1 then
			f.ore[key] = nil
			if patch.ore == "iron_ore" then iron = patch elseif patch.ore == "copper_ore" then copper = patch end
		end
	end
	for dx = 0, 3 do
		for z = -8, -5 do
			f.ore[Grid.key(dx - 9, 0, z)] = iron
			f.ore[Grid.key(dx + 5, 0, z)] = copper
		end
	end
	return f
end
local function run(f, seconds) for _ = 1, seconds * 4 do f:step(0.25) end end
local function near(a, b, tol) return math.abs(a - b) <= (tol or 0.1) * math.max(1, math.abs(b)) end

-- 1. drill -> belts -> Core. 
do
	local f = fresh(1, 1)
	check("drill needs ore", not f:canPlace("drill", 0, 0, 5, 0))
	check("drill on ore", f:canPlace("drill", -7, 0, -6, 0))
	check("core blocks", not f:canPlace("belt", 0, 0, 0, 0))
	check("outside land", not f:canPlace("belt", 10, 0, 0, 0))
	f:add("drill", -7, 0, -6, 0) -- faces +X, front cells x=-5
	for x = -5, -2 do f:add("belt", x, 0, -6, if x < -1 then 0 else 1) end
	f:add("belt", -1, 0, -6, 1)
	for z = -5, -3 do f:add("belt", -1, 0, z, 1) end
	check("overlap refused", not f:canPlace("belt", -1, 0, -4, 0))
	run(f, 60)
	check("drill delivers at its rate", near(f.coreIn.iron_ore or 0, DRILL * 60, 0.1), f.coreIn.iron_ore)
end

-- 2. two drills feed two smelters through a splitter, leftovers reach the Core
do
	local f = fresh(1, 1)
	local d = f:add("drill", -7, 0, -6, 0) d.def = table.clone(d.def)
	f:add("belt", -5, 0, -6, 0)
	f:add("splitter", -4, 0, -6, 0)
	local a = f:add("smelter", -5, 0, -8, 1) -- above the splitter (z -8..-7), faces +Z onto the belt and splitter
	local b = f:add("smelter", -4, 0, -5, 0) -- below, faces +X
	f:add("belt", -2, 0, -5, 1) f:add("belt", -2, 0, -4, 1) f:add("belt", -2, 0, -3, 1)
	run(f, 120)
	check("smelter a got ore", (a.inp.iron_ore or 0) + (f.made.iron_ingot or 0) > 0)
	check("smelters share", near(f.made.iron_ingot, DRILL * 120, 0.15), f.made.iron_ingot)
	check("ingots arrive", (f.coreIn.iron_ingot or 0) > 20, f.coreIn.iron_ingot)
	check("no ore sold while smelters are hungry", (f.coreIn.iron_ore or 0) < 5, f.coreIn.iron_ore)
	check("b used", b.prog > 0 or (b.inp.iron_ore or 0) > 0)
end

-- 3. recipes, power and pylons
do
	local f = fresh(1, 2)
	local p = f:add("press", 4, 0, -3, 2, 2, "iron_plate") -- Mk2, faces -X, front x=3
	f:add("belt", 3, 0, -3, 2) f:add("belt", 2, 0, -3, 2)
	f:add("belt", 1, 0, -3, 1) -- into the core at z=-2
	p.inp.iron_ingot = 1000
	run(f, 10)
	check("press without power stops", p.state == Factory.NO_POWER and not f.made.iron_plate, p.state)
	local g = f:add("coal_gen", 8, 0, 0, 0)
	f:add("pylon", 7, 0, -1, 0)
	g.inp.coal = 50
	run(f, 20)
	check("press with power works", near(f.made.iron_plate or 0, per("iron_plate") * 2 * 20, 0.1), f.made.iron_plate)
	check("plates reach core", (f.coreIn.iron_plate or 0) > 16)
	check("coal used by load only", g.inp.coal >= 48, g.inp.coal)
end

-- 4. brownout: 60 kW feeding 100 kW of assemblers runs at 60%
do
	local f = fresh(1, 5)
	local g = f:add("coal_gen", -20, 0, 0, 0) g.inp.coal = 1000
	local list = {}
	for i = 0, 9 do
		local a = f:add("assembler", -18 + i * 3, 0, 5, 1, 1, "circuit")
		a.inp.copper_wire = 1e6 a.inp.iron_plate = 1e6
		f:add("belt", -18 + i * 3, 0, 8, 1) -- goes nowhere, so clear outputs by hand
		table.insert(list, a)
	end
	f:add("pylon", -20, 0, 3, 0) f:add("pylon", -8, 0, 3, 0) f:add("pylon", 5, 0, 3, 0)
	for _ = 1, 400 do f:step(0.25) for _, a in list do a.out.circuit = 0 end end
	local expect = 10 * 100 * per("circuit") * 0.6
	check("brownout slows machines", near(f.made.circuit, expect, 0.06), `{f.made.circuit} vs {expect}`)
	check("state low power", list[1].state == Factory.LOW_POWER)
end

-- 5. touching machines share power without a pylon
do
	local f = fresh(1, 3)
	local g = f:add("coal_gen", 4, 0, 4, 0) g.inp.coal = 10
	local p = f:add("press", 6, 0, 4, 0, 1, "gear") p.inp.iron_ingot = 100
	f:add("press", 8, 0, 4, 0, 1, "gear")
	run(f, 5)
	check("power jumps between touching machines", (f.made.gear or 0) >= 1, f.made.gear)
	check("same net", f.byId[p.id].net == g.net)
end

-- 6. sorter, crossing, lifts
do
	local f = fresh(1, 3)
	local d1 = f:add("drill", -7, 0, -6, 0) -- iron
	f:add("belt", -5, 0, -6, 0)
	local s = f:add("sorter", -4, 0, -6, 0, 1, nil, "copper_ore")
	f:add("belt", -4, 0, -7, 3) -- left turn, dead end
	f:add("belt", -4, 0, -5, 1) f:add("belt", -4, 0, -4, 1) f:add("belt", -4, 0, -3, 1) f:add("belt", -4, 0, -2, 0) f:add("belt", -3, 0, -2, 0)
	run(f, 10)
	check("sorter sends others aside", (f.coreIn.iron_ore or 0) > 3, f.coreIn.iron_ore)
	f:setItem(s, "iron_ore")
	f.coreIn = {}
	run(f, 10)
	check("sorter sends match ahead", (f.coreIn.iron_ore or 0) == 0, f.coreIn.iron_ore)
	f:add("lift_up", -3, 0, -6, 1) -- goes up, comes out at z=-5 on level 1
	for z = -5, -3 do f:add(if z == -4 then "crossing" else "belt", -3, 1, z, 1) end
	f:add("belt", -3, 1, -2, 0)
	run(f, 10)
	check("lift and crossing reach core on level 1", (f.coreIn.iron_ore or 0) > 3, f.coreIn.iron_ore)
	local paths = f:trace(d1, "iron_ore")
	check("trace finds the path", #paths == 1 and #paths[1].cells >= 6, #paths)
	local x, y, z = Grid.unkey(paths[1].cells[#paths[1].cells])
	check("trace ends at core", Grid.isCore(x, z) and y == 1, `{x},{y},{z}`)
end

-- 7. loops do not hang, and everything on a loop reaches everything
do
	local f = fresh(1, 3)
	-- ring: x 4..9, z -9..-4
	for x = 4, 8 do f:add(if x % 2 == 0 then "splitter" else "belt", x, 0, -9, 0) end
	for z = -9, -5 do f:add(if z % 2 == 0 then "splitter" else "belt", 9, 0, z, 1) end
	for x = 9, 5, -1 do f:add(if x % 2 == 0 then "splitter" else "belt", x, 0, -4, 2) end
	for z = -4, -8, -1 do f:add(if z % 2 == 0 then "belt" else "belt", 4, 0, z, 3) end
	local a = f:add("smelter", 6, 0, -11, 1) -- above the ring, faces it
	a.inp.iron_ore = 100
	local t = os.clock()
	run(f, 30)
	check("loop finishes", os.clock() - t < 1)
	check("smelter made ingots", (f.made.iron_ingot or 0) > 1, f.made.iron_ingot)
end

-- 8. fluids: pump -> pipes -> refinery, tank, core
do
	local f = fresh(1, 3)
	-- crude oil node on ring 3 slot 1: half 18 -> x -11, z -18, +1 = (-10,-17)
	check("pump place", f:canPlace("pump", -10, 0, -17, 0))
	check("pump refused elsewhere", not f:canPlace("pump", 0, 0, 5, 0))
	local pump = f:add("pump", -10, 0, -17, 0)
	local g = f:add("coal_gen", -13, 0, -17, 0) g.inp.coal = 100
	f:add("pylon", -11, 0, -15, 0)
	for z = -17, -13 do f:add("pipe", -8, 0, z, 0) end
	local r = f:add("refinery", -7, 0, -16, 0, 1, "rocket_fuel")
	run(f, 60)
	check("pump pumps", (f.made.crude_oil or 0) > 400, f.made.crude_oil)
	check("refinery makes fuel", (f.made.rocket_fuel or 0) > 100, f.made.rocket_fuel)
	check("fuel goes back into pipes", (f.fluidNets[1].amt.rocket_fuel or 0) > 50, f.fluidNets[1].amt.rocket_fuel)
	local before = f.fluidNets[1].amt.rocket_fuel
	f:add("tank", -8, 0, -12, 0)
	f:step(0.25)
	local after = f.fluidNets[1].amt.rocket_fuel -- one more step of the refinery may have been added
	check("rebuilding pipes keeps the fluid", after >= before * 0.98 and after <= before + 40, `{before} {after}`)
	check("tank adds room", f.fluidNets[1].cap == 5 * 50 + 2500, f.fluidNets[1].cap)
	for z = -10, -3 do f:add("pipe", -7, 0, z, 0) end
	for x = -6, -3 do f:add("pipe", x, 0, -3, 0) end
	for z = -2, -2 do f:add("pipe", -3, 0, z, 0) end
	f.wants.rocket_fuel = 1e9
	run(f, 20)
	check("core takes wanted fluid", (f.coreIn.rocket_fuel or 0) > 100, f.coreIn.rocket_fuel)
	check("core leaves the rest", (f.coreIn.crude_oil or 0) == 0, f.coreIn.crude_oil)
	check("refinery still ok", r.state == Factory.WORKING or r.state == Factory.WAITING, r.state)
	check("pump state", pump.state ~= Factory.NO_POWER)
end

-- 9. unloader takes from storage, only what is wanted
do
	local f = fresh(1, 2)
	local stock = 100
	f.takeStock = function(_, n) local g = math.min(n, stock) stock -= g return g end
	check("unloader must touch core", not f:canPlace("unloader", 5, 0, 5, 0))
	f:add("unloader", 2, 0, 0, 0, 1, nil, "iron_ore")
	f:add("belt", 3, 0, 0, 0)
	f:add("smelter", 4, 0, 0, 1)
	f:add("belt", 4, 0, 2, 2) f:add("belt", 3, 0, 2, 2) f:add("belt", 2, 0, 2, 2) f:add("belt", 1, 0, 2, 3)
	run(f, 20)
	check("unloader feeds smelter", (f.made.iron_ingot or 0) > 7, f.made.iron_ingot)
	check("unloader does not drain storage", stock > 100 - per("iron_ingot") * 20 - 12, stock)
end

-- 10. warps
do
	local f = fresh(1, 2)
	f:add("drill", -7, 0, -6, 0)
	f:add("warp_in", -5, 0, -6, 0)
	f:add("warp_out", 3, 0, 0, 2)
	f:add("belt", 2, 0, 0, 2)
	run(f, 20)
	check("warp delivers", (f.coreIn.iron_ore or 0) > 7, f.coreIn.iron_ore)
	local out = f.byId[3]
	f:setChannel(out, 2)
	f.coreIn = {}
	run(f, 20)
	check("other colour does not", (f.coreIn.iron_ore or 0) == 0, f.coreIn.iron_ore)
end

-- 10b. the Core gets a fair share of what it is waiting for, even when machines want it all
do
	local f = fresh(1, 1)
	f:add("drill", 5, 0, -6, 1)
	for x = 6, 4, -1 do f:add("belt", x, 0, -4, 2) end
	f:add("splitter", 3, 0, -4, 0)
	f:add("smelter", 3, 0, -6, 0) f:add("belt", 5, 0, -5, 1)
	f:add("belt", 3, 0, -3, 1) f:add("belt", 3, 0, -2, 2) f:add("belt", 2, 0, -2, 2)
	run(f, 30)
	local before = f.coreIn.copper_ore or 0
	f.wants.copper_ore = 5
	run(f, 30)
	local got = (f.coreIn.copper_ore or 0) - before
	check("Core is served while it waits for an item", got >= 5, got)
	check("and only as much as it waits for", f.wants.copper_ore == 0, f.wants.copper_ore)
end

-- 11. upgrades and beacons
do
	local f = fresh(1, 3)
	local s = f:add("smelter", 2, 0, -1, 2)
	s.inp.iron_ore = 1e6
	run(f, 60)
	check("mk1 speed", near(f.made.iron_ingot, per("iron_ingot") * 60, 0.05), f.made.iron_ingot)
	f.made = {}
	f:setMk(s, 3)
	run(f, 10)
	check("mk3 needs power", s.state == Factory.NO_POWER and not f.made.iron_ingot)
	local g = f:add("coal_gen", 4, 0, -1, 0) g.inp.coal = 1e4
	run(f, 60)
	check("mk3 is 4x", near(f.made.iron_ingot, per("iron_ingot") * 240, 0.05), f.made.iron_ingot)
	f:add("beacon", 5, 0, 2, 0) f:add("pylon", 5, 0, 1, 0)
	f.made = {}
	run(f, 60)
	check("beacon adds 25%", near(f.made.iron_ingot, per("iron_ingot") * 300, 0.05), f.made.iron_ingot)
end

-- 12. save and load give the same factory
do
	local f = fresh(1, 3)
	f:add("drill", -7, 0, -6, 0, 2) f:add("belt", -5, 0, -6, 0)
	f:add("sorter", -4, 0, -6, 3, 1, nil, "coal") f:add("press", 4, 1, 4, 1, 1, "gear") f:add("warp_in", 7, 2, 7, 0, 1, nil, nil, 5)
	f:add("lift_up", 9, 1, 9, 2)
	local text = f:encode()
	local g = fresh(1, 3)
	check("nothing skipped", g:load(text) == 0)
	check("same again", g:encode() == text, g:encode() .. "\n" .. text)
	check("fields kept", g.list[5].ch == 5 and g.list[4].recipe == "gear" and g.list[3].item == "coal" and g.list[1].mk == 2)
	check("bad text is safe", #Factory.decode("rubbish") == 0 and #Factory.decode("belt|x,y;1,2,3;9,1,1,1") == 0)
	check("remove frees cells", g:remove(g.list[1].id) ~= nil and g:canPlace("drill", -7, 0, -6, 0))
end

-- 13. pylon links form a tree
do
	local f = fresh(1, 5)
	for i = 0, 3 do f:add("pylon", -20 + i * 10, 0, 0 + (if i == 1 then 5 else -8), 0) end
	check("links", #f:powerLinks() == 3, #f:powerLinks())
end

print(`{passed} passed, {failed} failed`)
if failed > 0 then error("factory tests failed") end
