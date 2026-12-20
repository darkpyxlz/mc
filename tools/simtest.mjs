// Headless simulation tests (no browser needed).
import { World, LAYERS, fcap, tankCap } from '../src/world.js';
import { step, TPS, busFluid, recipeList } from '../src/sim.js';
import { ITEMS, RECIPES } from '../src/data.js';
import { QUESTS, updateQuests, nextQuest } from '../src/quests.js';

let fails = 0;
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };
const run = (w, secs) => { for (let i = 0; i < secs * TPS; i++) step(w); };
function line(w, x0, y0, x1, y1, z, dir) { // straight belt line inclusive
  const dx = Math.sign(x1 - x0), dy = Math.sign(y1 - y0);
  for (let x = x0, y = y0; ; x += dx, y += dy) { w.place('belt', 0, x, y, z, dir, { free: true }); if (x === x1 && y === y1) break; }
}
function findRes(w, id, near = [0, 0]) {
  for (let r = 0; r < 60; r++) for (let x = near[0] - r; x <= near[0] + r; x++) for (let y = near[1] - r; y <= near[1] + r; y++) if (w.resourceAt(x, y) === id) return [x, y];
}

// 1) iron drill -> furnace powered by coal boiler -> hub
{
  const w = new World(1);
  const kit = { ...w.storage };
  // put pieces on the ground far from patches using free placement
  // coal drill feeding boiler
  const [cx, cy] = findRes(w, 'coal');
  ok(!!w.place('drill', 0, cx, cy, 0, 0), 'place ULV drill on coal (paid from starter kit)');
  ok(w.count('hull_ulv') === kit.hull_ulv - 1, 'drill cost was taken from storage');
  // boiler right of drill on layer 0 (may sit on ore, fine)
  w.remove(w.get(cx, cy, 0));
  ok(w.count('hull_ulv') === kit.hull_ulv, 'removal refunds');
  // build in empty space at y=40 strip using free placement for determinism
  const W = new World(2);
  W.place('drill', 0, 100, 100, 0, 0, { free: true }); // no resource -> idles
  // fake: use real coal by placing drill on the coal patch and a belt to boiler
  const [ax, ay] = findRes(W, 'coal');
  W.place('drill', 0, ax, ay, 0, 1, { free: true });           // facing south
  W.place('coal_boiler', 0, ax, ay + 1, 0, 0, { free: true });
  W.place('cable', 0, ax, ay + 1, 1, 0, { free: true });       // cable ABOVE the boiler (layer 2)
  W.place('cable', 0, ax + 1, ay + 1, 1, 0, { free: true });
  W.place('furnace', 0, ax + 1, ay + 1, 0, 0, { free: true }); // furnace BELOW the second cable
  // feed furnace with iron ore by hand (machine buffer) and let it output into a belt to a trash
  W.place('belt', 0, ax + 2, ay + 1, 0, 0, { free: true });
  W.place('hub', 0, 0, 0, 0, 0, { free: true }); // no-op guard (hub not placeable)
  const f = W.get(ax + 1, ay + 1, 0);
  f.buf.iron_ore = 2;
  run(W, 30);
  const boiler = W.get(ax, ay + 1, 0);
  ok(boiler.rec || boiler.energy > 0, 'coal boiler received coal and burns it');
  ok(W.nets.length === 1 && W.nets[0].gens.length === 1 && W.nets[0].sinks.length === 1, 'vertical cable links boiler and furnace on layer 1 through layer 2');
  const belt = W.get(ax + 2, ay + 1, 0);
  ok(belt.items.length > 0 && belt.items.every(i => i.it === 'iron_ingot'), 'furnace smelted iron ore into ingots on the belt');
}

// 2) belts, lifts and hub delivery
{
  const w = new World(3, false);
  // belt line on layer 0 from x=10 towards hub at x=2 (hub occupies -1..1)
  w.place('lift_up', 0, 12, 0, 0, 2, { free: true });       // input at layer0 (12,0), output layer1 to (11,0)
  line(w, 11, 0, 4, 0, 1, 2);                                  // layer 1 belts heading west
  w.place('lift_down', 0, 3, 0, 1, 2, { free: true });       // input layer1, output layer0 at (2,0)
  line(w, 2, 0, 2, 0, 0, 2);                                   // last belt on layer 0 into hub
  // source belt feeding lift
  w.place('belt', 0, 13, 0, 0, 2, { free: true });
  const src = w.get(13, 0, 0);
  let given = 0;
  for (let t = 0; t < 30 * TPS; t++) {
    if (given < 20 && src.items.length === 0) { src.items.push({ it: 'iron_ingot', p: 0 }); given++; }
    step(w);
  }
  ok(w.count('iron_ingot') === 20, `20 items travelled up a lift, along layer 2, down a lift into the hub (got ${w.count('iron_ingot')})`);
}

// 3) overvoltage: LV turbine powering a ULV machine explodes it; LV cable fine
{
  const w = new World(4, false);
  w.place('steam_turbine', 1, 50, 50, 0, 0, { free: true });
  w.place('cable', 1, 51, 50, 0, 0, { free: true });
  w.place('cable', 0, 52, 50, 0, 0, { free: true });   // ULV cable will burn
  w.place('cable', 1, 51, 51, 0, 0, { free: true });
  w.place('macerator', 0, 51, 52, 0, 0, { free: true }); // ULV machine will explode
  w.place('macerator', 1, 50, 51, 0, 0, { free: true }); // LV machine fine
  const tur = w.get(50, 50, 0);
  tur.buf.coal = 4; tur.buf.water = 4000;
  run(w, 3);
  const evs = w.events.filter(e => e.type === 'explode' || e.type === 'burn');
  ok(!w.get(52, 50, 0) && !w.get(51, 52, 0), 'ULV cable burned and ULV macerator exploded on an LV network');
  ok(!!w.get(50, 51, 0) && w.get(50, 51, 0).energy > 0, 'LV macerator survived and is charged');
  ok(evs.length === 2, 'two hazard events reported');
  // hazards off -> no damage
  const w2 = new World(5, false);
  w2.settings.hazards = false;
  w2.place('steam_turbine', 1, 50, 50, 0, 0, { free: true });
  w2.place('cable', 0, 51, 50, 0, 0, { free: true });
  w2.place('furnace', 0, 52, 50, 0, 0, { free: true });
  Object.assign(w2.get(50, 50, 0).buf, { coal: 2, water: 2000 });
  run(w2, 3);
  ok(!!w2.get(51, 50, 0) && !!w2.get(52, 50, 0) && w2.get(52, 50, 0).energy === 0, 'with hazards off, the overvolted machine just refuses power');
}

// 4) transformer steps LV down to ULV; battery buffers surplus
{
  const w = new World(6, false);
  w.place('steam_turbine', 1, 0 + 60, 0, 0, 0, { free: true });
  w.place('cable', 1, 61, 0, 0, 0, { free: true });
  w.place('transformer', 1, 62, 0, 0, 0, { free: true }); // faces east -> output east, LV in, ULV out
  w.place('cable', 0, 63, 0, 0, 0, { free: true });
  w.place('furnace', 0, 64, 0, 0, 0, { free: true });
  w.place('battery_buffer', 0, 63, 1, 0, 0, { free: true });
  Object.assign(w.get(60, 0, 0).buf, { coal: 10, water: 10000 });
  w.get(64, 0, 0).buf.sand = 4;
  run(w, 20);
  ok(w.get(64, 0, 0) && w.get(64, 0, 0).energy > 0, 'ULV furnace powered through LV->ULV transformer without exploding');
  ok(w.get(63, 1, 0).energy > 0, 'battery buffer charged with surplus');
}

// 5) export bus pulls from storage; import bus pushes to storage
{
  const w = new World(7, false);
  w.give('coal', 50);
  w.place('coal_boiler', 0, 70, 0, 0, 0, { free: true });
  w.place('cable', 0, 70, 0, 1, 0, { free: true });
  w.place('cable', 0, 71, 0, 1, 0, { free: true });
  w.place('cable', 0, 72, 0, 1, 0, { free: true });
  // LV bus on a ULV network is fine (network voltage ULV < LV)
  const eb = w.place('export_bus', 1, 71, 0, 0, 2, { free: true }); // faces west into boiler
  eb.item = 'coal';
  w.place('import_bus', 1, 72, 0, 0, 0, { free: true });
  w.get(70, 0, 0).buf.coal = 1; // kickstart
  run(w, 20);
  ok(w.count('coal') < 50, `export bus pulled coal out of storage into the boiler (storage now ${w.count('coal')})`);
}

// 6) save/load round trip
{
  const w = new World(8);
  w.place('belt', 0, 5, 5, 1, 0, { free: true });
  w.get(5, 5, 1).items.push({ it: 'coal', p: 0.3 });
  const s = w.serialize();
  const { world: w2 } = World.deserialize(s);
  ok(w2.get(5, 5, 1) && w2.get(5, 5, 1).items[0].it === 'coal' && w2.count('hull_ulv') === w.count('hull_ulv'), 'save/load keeps buildings, belt items and storage');
}

// 7) five layers: lift items from the ground to the top layer, run power straight up through every layer
{
  const w = new World(9, false);
  const top = LAYERS - 1;
  ok(LAYERS === 5, `the world has 5 layers (got ${LAYERS})`);
  // a staircase of lifts: each one takes items up a layer and one tile west
  w.place('belt', 0, 20, 0, 0, 2, { free: true });
  for (let z = 0; z < top; z++) ok(!!w.place('lift_up', 0, 19 - z, 0, z, 2, { free: true }), `lift up from layer ${z + 1} to layer ${z + 2}`);
  line(w, 19 - top, 0, 2, 0, top, 2);                          // top-layer belts heading west into the hub
  const src = w.get(20, 0, 0);
  let given = 0;
  for (let t = 0; t < 40 * TPS; t++) {
    if (given < 10 && src.items.length === 0) { src.items.push({ it: 'copper_ingot', p: 0 }); given++; }
    step(w);
  }
  ok(w.count('copper_ingot') === 10, `10 items climbed four lifts and reached the hub on layer 5 (got ${w.count('copper_ingot')})`);
  ok(w.get(0, 0, top) && w.get(0, 0, top).kind === 'hub', 'the hub reaches the top layer');
  ok(!w.canPlace('lift_up', 0, 40, 40, top, 0).ok, 'no lift up from the top layer');
  ok(!w.canPlace('lift_down', 0, 40, 40, 0, 0).ok, 'no lift down from the ground');
  // a cable column carries power from a boiler on the ground to a furnace on the top layer
  const P = new World(10, false);
  P.place('coal_boiler', 0, 80, 80, 0, 0, { free: true });
  for (let z = 1; z < top; z++) P.place('cable', 0, 80, 80, z, 0, { free: true });
  P.place('furnace', 0, 80, 80, top, 0, { free: true });
  P.get(80, 80, 0).buf.coal = 8;
  P.get(80, 80, top).buf.iron_ore = 2;
  run(P, 20);
  ok(P.nets.length === 1 && P.nets[0].gens.length === 1 && P.nets[0].sinks.length === 1, 'a vertical cable links a boiler on layer 1 with a furnace on layer 5');
  ok(P.get(80, 80, top).energy > 0 || P.get(80, 80, top).out.length > 0 || P.get(80, 80, top).prog > 0, 'the top-layer furnace gets power');
  // the wider grid key keeps every layer apart and survives a save/load round trip
  P.place('belt', 0, -300, 250, top, 1, { free: true });
  const { world: P2 } = World.deserialize(P.serialize());
  ok(P2.get(-300, 250, top) && P2.get(-300, 250, top).type === 'belt' && !P2.get(-300, 250, 0) && P2.get(80, 80, top).type === 'furnace', 'save/load keeps buildings on layer 5');
}

// 8) fluids: a pump fills a pipe, an electrolyzer splits the water into two different pipes, networks never mix
{
  const w = new World(11, false);
  const [wx, wy] = findRes(w, 'water', [40, 40]);
  ok(!w.canPlace('drill', 0, wx, wy, 0, 0).ok && /Pump/.test(w.canPlace('drill', 0, wx, wy, 0, 0).reason), 'drills refuse water: it needs a pump');
  const [ix, iy] = findRes(w, 'iron_ore');
  ok(!w.canPlace('fluid_pump', 0, ix, iy, 0, 0).ok, 'pumps refuse ore');
  const pump = w.place('fluid_pump', 0, wx, wy, 0, 0, { free: true });
  w.place('pipe', 0, wx, wy, 1, 0, { free: true });            // pipe straight up from the pump
  const el = w.place('electrolyzer', 1, wx, wy, 2, 0, { free: true });
  el.energy = 1e6;
  w.place('pipe', 0, wx + 1, wy, 2, 0, { free: true });        // east: hydrogen
  w.place('pipe', 0, wx - 1, wy, 2, 0, { free: true });        // west: oxygen
  run(w, 30);
  const net = (x, y, z) => w.get(x, y, z).net;
  ok(pump.status === 'work' || pump.status === 'blocked', `a ULV pump runs without power (status ${pump.status})`);
  ok(net(wx, wy, 1).fluid === 'water', 'the pump filled its pipe with water');
  ok((w.stats.crafted || 0) >= 2, `the electrolyzer split water (${w.stats.crafted || 0} crafts)`);
  ok(net(wx + 1, wy, 2).fluid === 'hydrogen' && net(wx + 1, wy, 2).amt > 0, `hydrogen went into one empty pipe (${net(wx + 1, wy, 2).fluid})`);
  ok(net(wx - 1, wy, 2).fluid === 'oxygen' && net(wx - 1, wy, 2).amt > 0, `oxygen went into the other (${net(wx - 1, wy, 2).fluid})`);
  ok(net(wx + 1, wy, 2).amt <= net(wx + 1, wy, 2).cap + 1e-6, 'a network never holds more than its capacity');
  w.place('pipe', 0, wx + 1, wy + 1, 2, 0, { free: true });
  w.place('pipe', 0, wx - 1, wy + 1, 2, 0, { free: true });
  const mix = w.canPlace('pipe', 0, wx, wy + 1, 2, 0);
  ok(!mix.ok && /mix/.test(mix.reason), `a pipe joining hydrogen and oxygen is refused (${mix.reason})`);
  // save and load keep every network's fluid and amount, and the machine's waiting output
  run(w, 1);
  w.syncFluids();
  const h = net(wx + 1, wy, 2).amt, fo = { ...el.fout };
  const { world: w2 } = World.deserialize(w.serialize());
  w2.ensureFluidNets();
  const n2 = w2.get(wx + 1, wy, 2).net;
  ok(n2.fluid === 'hydrogen' && Math.abs(n2.amt - h) < 1, `save/load keeps the hydrogen network (${Math.round(h)} -> ${Math.round(n2.amt)} L)`);
  ok(Object.keys(fo).every(k => Math.abs((w2.get(wx, wy, 2).fout[k] || 0) - fo[k]) < 1), 'save/load keeps fluid waiting in a machine');
  // removing a pipe gives its share of the fluid back to storage
  const share = (h * fcap(w.get(wx + 1, wy + 1, 2))) / net(wx + 1, wy, 2).cap;
  w.remove(w.get(wx + 1, wy + 1, 2));
  ok(Math.abs(w.count('hydrogen') - share) < 1, `removing a pipe refunds its share (${Math.round(w.count('hydrogen'))} L of ${Math.round(share)})`);
  w.ensureFluidNets();
  ok(Math.abs(net(wx + 1, wy, 2).amt - (h - share)) < 1, 'and the rest stays in the network');
}

// 9) Hub drain, buses and tanks
{
  const w = new World(13, false);
  w.place('pipe', 0, 2, 0, 0, 0, { free: true });                // touches the Hub
  w.place('pipe', 0, 0, -2, 3, 0, { free: true });               // touches the Hub on layer 4
  w.ensureFluidNets();
  Object.assign(w.get(2, 0, 0).net, { fluid: 'water', amt: 500 });
  Object.assign(w.get(0, -2, 3).net, { fluid: 'crude_oil', amt: 300 });
  run(w, 1);
  ok(Math.abs(w.count('water') - 500) < 1e-6 && Math.abs(w.count('crude_oil') - 300) < 1e-6, `pipes touching the Hub drain into storage on any layer (${w.count('water')} water, ${w.count('crude_oil')} oil)`);
  // export bus: water from storage into the pipes around it
  w.give('water', 4500);
  const eb = w.place('export_bus', 1, 10, 0, 0, 0, { free: true });
  eb.item = 'water'; eb.energy = 1e5;
  w.place('pipe', 0, 11, 0, 0, 0, { free: true });
  w.place('pipe', 0, 12, 0, 0, 0, { free: true });
  run(w, 1);
  const en = w.get(11, 0, 0).net;
  ok(en.fluid === 'water' && Math.abs(en.amt - 20 * busFluid(1)) < 1, `an LV export bus sends ${busFluid(1)} L of water a tick into pipes (${Math.round(en.amt)} L)`);
  ok(Math.abs(w.count('water') - (5000 - en.amt)) < 1e-6, 'taking it out of storage');
  // import bus: drains the pipes around it into storage
  w.place('pipe', 0, 20, 0, 0, 0, { free: true });
  const ib = w.place('import_bus', 1, 21, 0, 0, 0, { free: true });
  ib.energy = 1e5;
  w.ensureFluidNets();
  Object.assign(w.get(20, 0, 0).net, { fluid: 'crude_oil', amt: 800 });
  run(w, 1);
  ok(Math.abs(w.count('crude_oil') - 1100) < 1e-6 && ib.energy < 1e5, `an import bus drains pipes into storage (${w.count('crude_oil')} oil)`);
  // tanks hold far more than pipes and join the network
  const tk = w.place('fluid_tank', 0, 30, 0, 0, 0, { free: true });
  w.place('pipe', 0, 31, 0, 0, 0, { free: true });
  w.ensureFluidNets();
  ok(fcap(tk) === tankCap(0) && tk.net.cap === tankCap(0) + 1000, `a tank and a pipe form one ${tk.net.cap} L network`);
  w.setNetFluid(tk, 'water');
  ok(tk.net.fluid === 'water' && w.fluidsAround(32, 0, 0).join() === 'water', 'choosing a network fluid marks it for that fluid');
}

// 10) the electric blast furnace: a 3x3x3 structure of casings and coils, heat limits the recipes
{
  const w = new World(14, false);
  ok(!w.canPlace('ebf', 1, 30, 30, LAYERS - 2, 0).ok, 'an electric blast furnace needs two layers above it');
  const f = w.place('ebf', 1, 30, 30, 0, 0, { free: true });
  step(w);
  ok(!f.formed && f.status === 'nostruct', `without casings and coils the structure is incomplete (status ${f.status})`);
  ok(!w.buildStructure(f, 1).ok, 'building the structure needs materials');
  const cost = w.structureCost(f, 1);
  ok(cost.steel_plate === 18 * 4 + 8 * 2 && cost.cupronickel_wire === 64, `structure cost ${JSON.stringify(cost)}`);
  for (const [k, n] of Object.entries(cost)) w.give(k, n);
  const res = w.buildStructure(f, 1);
  ok(res.ok && res.placed === 26 && f.formed && f.heat === 1800, `building it places 26 blocks and forms an 1,800 K furnace (placed ${res.placed}, heat ${f.heat})`);
  ok(w.count('steel_plate') === 0 && w.count('cupronickel_wire') === 0, 'paid from storage');
  ok(w.get(29, 30, 1).kind === 'coil' && !w.get(28, 30, 1) && w.get(28, 30, 2).kind === 'casing' && w.get(27, 31, 0).kind === 'casing', 'coils ring the middle layer around an empty centre, casings below and above');
  f.buf.iron_dust = 1; f.buf.oxygen = 1000; f.energy = 1e6;
  run(w, 6);
  ok(f.out.includes('steel_ingot'), 'the formed furnace makes steel from iron dust and oxygen');
  const steel = RECIPES.find(r => r.m === 'ebf' && r.o.steel_ingot);
  f.lock = steel.id;
  const { world: w2 } = World.deserialize(w.serialize());
  step(w2);
  const f2 = w2.get(30, 30, 0);
  ok(f2.formed && f2.heat === 1800 && f2.lock === steel.id, 'save/load keeps the furnace formed and its recipe lock');
  // heat: nichrome needs 2,700 K
  const g = w.place('ebf', 3, 50, 30, 0, 0, { free: true });
  for (const [k, n] of Object.entries(w.structureCost(g, 1))) w.give(k, n);
  w.buildStructure(g, 1);
  g.buf.nichrome_dust = 1; g.energy = 1e7;
  run(w, 1);
  ok(g.formed && g.status === 'noheat', `nichrome (2,700 K) will not start with 1,800 K coils (status ${g.status})`);
  for (const c of [...g.coils]) { w.remove(c, { refund: false }); w.place('coil', 3, c.x, c.y, c.z, 0, { free: true }); }
  run(w, 1);
  ok(g.heat === 3600 && g.status === 'work', `with nichrome coils (3,600 K) it runs (heat ${g.heat}, status ${g.status})`);
  w.remove(w.get(28, 30, 2));
  run(w, 0.1);
  ok(!f.formed && f.status === 'nostruct', 'removing a casing breaks the structure');
  // the primitive blast furnace needs no power
  const p = w.place('blast_furnace', 0, 70, 30, 0, 0, { free: true });
  p.buf.iron_ingot = 1; p.buf.coal = 2;
  run(w, 9);
  ok(p.out.includes('steel_ingot') && p.energy === 0, 'the primitive blast furnace makes steel without power');
}

// 11) loading a save from before fluids
{
  const W0 = new World(15, false);
  const [wx, wy] = findRes(W0, 'water', [40, 40]);
  const v2 = { v: 2, seed: 15, tick: 100, storage: { water: 3, iron_ingot: 5 }, seen: ['water', 'iron_ingot'], settings: {}, b: [
    ['drill', 0, wx, wy, 0, 0, {}],
    ['steam_turbine', 1, 60, 60, 0, 0, { buf: { water: 2, coal: 1 } }],
    ['belt', 0, 61, 60, 0, 0, { items: [['water', 0.5, 0], ['iron_ingot', 0.2, 0]] }],
    ['blast_furnace', 2, 90, 60, 0, 0, { rec: 5, prog: 3, lock: 7 }],
    ['blast_furnace', 0, 68, 60, 0, 0, {}],
    ['macerator', 1, 70, 60, 0, 0, { rec: 3, prog: 5 }],
  ] };
  const { world: m } = World.deserialize(JSON.stringify(v2));
  ok(m.count('water') === 4000, `stored water becomes litres and water on belts goes back to storage (${m.count('water')} L)`);
  ok(m.get(wx, wy, 0).type === 'fluid_pump', 'a drill on water becomes a pump');
  ok(m.get(60, 60, 0).buf.water === 2000, 'water inside a machine becomes litres');
  ok(m.get(61, 60, 0).items.length === 1 && m.get(61, 60, 0).items[0].it === 'iron_ingot', 'items stay on belts');
  ok(m.get(90, 60, 0).type === 'ebf' && !m.get(90, 60, 0).rec && m.get(90, 60, 0).lock == null, 'an electric blast furnace becomes an EBF controller, dropping old recipe numbers');
  ok(m.get(68, 60, 0).type === 'blast_furnace' && !m.get(70, 60, 0).rec, 'a ULV one stays a primitive blast furnace');
}
// 12) touching machines share power without cables; a cable on layer 2 powers the machine below it
{
  const w = new World(5);
  const b = w.place('coal_boiler', 0, 200, 200, 0, 0, { free: true }); b.buf.coal = 4;
  const f = w.place('furnace', 0, 201, 200, 0, 0, { free: true }); f.buf.iron_ore = 2;
  const g = w.place('furnace', 0, 202, 200, 0, 0, { free: true }); g.buf.iron_ore = 2;
  w.place('trash', 0, 203, 200, 0, 0, { free: true });
  w.place('cable', 0, 202, 200, 1, 0, { free: true }); w.place('cable', 0, 202, 201, 1, 0, { free: true });
  const h = w.place('furnace', 0, 202, 201, 0, 0, { free: true }); h.buf.iron_ore = 2;
  w.place('trash', 0, 203, 201, 0, 0, { free: true });
  run(w, 10);
  ok(f.status !== 'nopower' && g.status !== 'nopower', `a boiler powers touching furnaces with no cable (${f.status}, ${g.status})`);
  ok(h.status !== 'nopower', `a layer-2 cable carries power down to the furnace under it (${h.status})`);
}
// 13) quest book: the starter kit does not count, factory deliveries and buildings do
{
  const w = new World(6), done = new Set();
  ok(updateQuests(w, done).length === 0 && nextQuest(done).id === 'drill', 'a new game has no quests done, and the first one is the drill');
  w.place('drill', 0, 300, 300, 0, 0, { free: true });
  w.place('belt', 0, 2, 0, 0, 2, { free: true }).items.push({ it: 'copper_ingot', p: 0.9 });
  for (let i = 0; i < 15; i++) w.deliver('copper_ingot');
  run(w, 1);
  const f = updateQuests(w, done).map(x => x.id);
  ok(f.includes('drill') && f.includes('ingots') && !done.has('hull0'), `building a drill and belting 16 copper ingots into the Hub finishes two quests (${f})`);
  ok(new Set(QUESTS.map(x => x.id)).size === QUESTS.length, 'quest ids are unique');
  const m = World.deserialize(w.serialize({})).world;
  ok(m.made.copper_ingot === 16, 'delivered counts survive save and load');
}
// 14) instant belts, unlimited machine storage, fair splitters
{
  const w = new World(7);
  for (let x = 2; x <= 60; x++) w.place('belt', 0, x, 0, 0, 2, { free: true });
  w.get(60, 0, 0).items.push({ it: 'iron_ore', p: 0 });
  run(w, 0.05);
  ok(w.made.iron_ore === 1, 'an item crosses a 59-belt line into the Hub in one tick');
  const a = w.place('alloy_smelter', 0, 300, 300, 0, 0, { free: true });
  w.place('belt', 0, 299, 300, 0, 0, { free: true });
  for (let i = 0; i < 100; i++) w.get(299, 300, 0).items.push({ it: 'copper_ingot', p: 1 });
  run(w, 1);
  ok(a.buf.copper_ingot === 100 && !w.get(299, 300, 0).items.length, 'a machine takes in 100 copper ingots with no tin, so the belt never clogs');
  const sp = w.place('splitter', 0, 400, 400, 0, 0, { free: true });
  const m1 = w.place('furnace', 0, 400, 399, 0, 0, { free: true }), m2 = w.place('furnace', 0, 400, 401, 0, 0, { free: true });
  w.place('belt', 0, 399, 400, 0, 0, { free: true });
  for (let i = 0; i < 40; i++) w.get(399, 400, 0).items.push({ it: 'iron_ore', p: 1 });
  run(w, 3);
  ok(Math.abs((m1.buf.iron_ore || 0) - (m2.buf.iron_ore || 0)) <= 2, `a splitter shares items fairly between two machines (${m1.buf.iron_ore}, ${m2.buf.iron_ore})`);
}
// 15) smart splitters: items only go where they can be used; machines that need them first, then storage
{
  const w = new World(8);
  const sp = w.place('splitter', 0, 501, 500, 0, 0, { free: true });
  const fu = w.place('furnace', 1, 501, 499, 0, 0, { free: true }), al = w.place('alloy_smelter', 1, 501, 501, 0, 0, { free: true });
  w.place('belt', 0, 502, 500, 0, 0, { free: true }); w.place('belt', 0, 503, 500, 0, 0, { free: true });
  w.place('trash', 0, 504, 500, 0, 0, { free: true });
  const feed = w.place('belt', 0, 500, 500, 0, 0, { free: true });
  const used = it => [fu, al].some(m => recipeList(m).some(r => r.i[it]));
  const junk = ['rubber_log', 'redstone', 'salt_dust', 'stone_dust', 'clay_dust'].find(it => ITEMS[it] && !used(it));
  for (let i = 0; i < 6; i++) for (const it of ['iron_ore', 'copper_ingot', junk]) feed.items.push({ it, p: 1 });
  run(w, 2);
  ok((fu.buf.iron_ore || 0) + (fu.rec ? 1 : 0) === 6 && !fu.buf.copper_ingot && !fu.buf[junk], `the furnace keeps the spare iron ore in reserve and gets nothing it cannot use (${JSON.stringify(fu.buf)})`);
  ok(al.buf.copper_ingot === 6 && !al.buf.iron_ore, `the alloy smelter gets every copper ingot (${JSON.stringify(al.buf)})`);
  ok(!feed.items.length && !sp.held, `the unused ${junk} goes on to the trash, so nothing clogs`);
  for (let i = 0; i < 6; i++) feed.items.push({ it: 'iron_ore', p: 1 });
  run(w, 1);
  ok(fu.buf.iron_ore === 8 && !feed.items.length, `past its reserve of eight crafts, spare ore goes to the trash (${JSON.stringify(fu.buf)})`);
  // a line of splitters sorts a mixed stream: each item passes the machines that cannot use it
  const s2 = w.place('splitter', 0, 601, 500, 0, 0, { free: true }), s3 = w.place('splitter', 0, 602, 500, 0, 0, { free: true });
  const a2 = w.place('alloy_smelter', 1, 601, 499, 0, 0, { free: true }), f3 = w.place('furnace', 1, 602, 501, 0, 0, { free: true });
  const feed2 = w.place('belt', 0, 600, 500, 0, 0, { free: true });
  for (let i = 0; i < 2; i++) for (const it of ['iron_ore', 'copper_ingot']) feed2.items.push({ it, p: 1 });
  run(w, 1);
  ok(a2.buf.copper_ingot === 2 && (f3.buf.iron_ore || 0) + (f3.rec ? 1 : 0) === 2 && !s2.held && !s3.held, 'a line of splitters with no storage at the end sorts iron ore past the alloy smelter to the furnace');
}
console.log(fails ? `\n${fails} FAILED` : '\nall sim tests passed');
process.exit(fails ? 1 : 0);
