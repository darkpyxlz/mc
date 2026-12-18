// Headless simulation tests (no browser needed).
import { World, LAYERS } from '../src/world.js';
import { step, TPS } from '../src/sim.js';
import { ITEMS } from '../src/data.js';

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
  tur.buf.coal = 4; tur.buf.water = 4;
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
  Object.assign(w2.get(50, 50, 0).buf, { coal: 2, water: 2 });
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
  Object.assign(w.get(60, 0, 0).buf, { coal: 10, water: 10 });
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
console.log(fails ? `\n${fails} FAILED` : '\nall sim tests passed');
process.exit(fails ? 1 : 0);
