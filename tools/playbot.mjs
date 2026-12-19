// A bot that plays the game headlessly with the real rules: it starts from the starter kit,
// pays for every building from Hub storage, drills real deposits and only unlocks a tier after
// owning a hull of the tier below. Run: node tools/playbot.mjs [seed] [hours]
import { World, DIRS, opp, LAYERS } from '../src/world.js';
import { step, TPS } from '../src/sim.js';
import { RECIPES, ITEMS, BT, HULL, TIER_IDS, NT, isTiered, buildCost, RES } from '../src/data.js';

const seed = +(process.argv[2] || 1), HOURS = +(process.argv[3] || 6);
const w = new World(seed);
const log = [];
const T = () => w.tick / TPS;
const clock = s => `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}`;
const say = m => { const l = `[${clock(T())}] ${m}`; log.push(l); console.log(l); };

const maxTier = () => { let m = 0; for (let t = 0; t < NT; t++) if (w.seen && w.seen.has(HULL[t])) m = t; return m; };
const unlocked = (type, t) => (!isTiered(type) && BT[type].kind !== 'generator') ? true : t <= maxTier() + 1;
const built = {};
function P(type, tier, x, y, z, dir, quiet) {
  if (!unlocked(type, tier)) { if (!quiet) say(`  cannot build ${type} ${TIER_IDS[tier]} yet (locked)`); return null; }
  const c = w.canPlace(type, tier, x, y, z, dir);
  if (!c.ok) { if (!quiet) say(`  cannot build ${type} at ${x},${y},${z}: ${c.reason}${c.missing ? ' ' + JSON.stringify(c.missing) : ''}`); return null; }
  const b = w.place(type, tier, x, y, z, dir);
  if (b && BT[type].kind !== 'belt' && BT[type].kind !== 'cable' && BT[type].kind !== 'splitter') built[`${type} ${TIER_IDS[tier]}`] = (built[`${type} ${TIER_IDS[tier]}`] || 0) + 1;
  return b;
}
const afford = (type, t) => { let n = Infinity; for (const [k, v] of Object.entries(buildCost(type, t))) n = Math.min(n, Math.floor(w.count(k) / v)); return n; };
const recipe = (m, out, tier = 99) => RECIPES.find(r => r.m === m && r.o[out] && r.tier <= tier);
const add2 = (a, b) => [a[0] + b[0], a[1] + b[1]];
const mul = (a, k) => [a[0] * k, a[1] * k];
const free = (x, y, z) => !w.get(x, y, z);

// ------------------------------------------------------------- buses
// A bus is a straight belt that ends in the Hub. Splitters along it hand items sideways to
// machines; a machine's output belt rejoins the bus downstream. Leftovers end up in the Hub.
const buses = [];
function makeBus(name, hubCell, d, nStations, collector = 8) {
  const stationEvery = 3, firstStation = 2, len = firstStation + stationEvery * nStations + collector;
  const o = mul(DIRS[d], -1);
  const cells = []; for (let i = 0; i < len; i++) cells.push(add2(hubCell, mul(o, i + 1)));
  const stations = [];
  for (let i = firstStation; i < len - collector; i += stationEvery) stations.push(i);
  const bus = { name, d, cells, stations, slots: [], drills: [], len };
  for (let i = 0; i < len; i++) {
    const [x, y] = cells[i];
    if (stations.includes(i)) P('splitter', 0, x, y, 0, d, true); else P('belt', 0, x, y, 0, d, true);
  }
  for (const i of stations) for (const sd of [(d + 3) % 4, (d + 1) % 4]) bus.slots.push({ i, sd, b: null });
  buses.push(bus);
  return bus;
}
// place a machine in the free slot of the band [lo, hi] (indices from the Hub) closest to hi (most upstream)
function addMachine(bus, type, tier, lockOut, lo = 0, hi = 1e9, lockMachine) {
  const r = lockOut && recipe(lockMachine || type, lockOut, tier);
  // stay strictly downstream of every machine on this bus that makes one of our inputs
  if (r) for (const s of bus.slots) if (s.b && s.out && Object.keys(r.i).includes(s.out)) hi = Math.min(hi, s.i - 1);
  const slots = bus.slots.filter(s => !s.b && s.i >= lo && s.i <= hi).sort((a, b) => b.i - a.i);
  for (const s of slots) {
    const [bx, by] = bus.cells[s.i], side = DIRS[s.sd];
    const [mx, my] = add2([bx, by], side);
    const [ox, oy] = add2(bus.cells[s.i - 1], side);
    if (!free(mx, my, 0) || !free(ox, oy, 0)) continue;
    if (afford(type, tier) < 1) return null;
    const b = P(type, tier, mx, my, 0, bus.d);
    if (!b) return null;
    P('belt', 0, ox, oy, 0, opp(s.sd), true);
    if (r) { b.lock = r.id; s.out = lockOut; }
    s.b = b;
    say(`built ${BT[type].name} ${TIER_IDS[tier]}${r ? ' for ' + ITEMS[lockOut].name : ''} on ${bus.name} bus`);
    cable(bus);
    return b;
  }
  return null;
}
function cableAt(x, y, t) { const e = w.get(x, y, 1); if (e) return true; return !!P('cable', t, x, y, 1, 0, true); }
function cable(bus) {
  const used = bus.slots.filter(s => s.b && BT[s.b.type].kind !== 'drill' && !BT[s.b.type].nopower);
  if (!used.length) return;
  const t = bus.ct || 0;
  const hi = Math.max(...used.map(s => s.i)), lo = Math.min(...used.map(s => s.i));
  for (let i = lo; i <= hi; i++) cableAt(...bus.cells[i], t);
  for (const s of used) { const [x, y] = add2(bus.cells[s.i], DIRS[s.sd]); cableAt(x, y, t); }
}

// cable ring on layer 2 around the Hub joins every bus's power line
function ring(t = 0) { for (let x = -2; x <= 2; x++) for (let y = -2; y <= 2; y++) if (Math.max(Math.abs(x), Math.abs(y)) === 2) cableAt(x, y, t); }
// ------------------------------------------------------------- drills and routing
const resCells = id => { const out = []; for (let r = 3; r < 70; r++) for (let x = -r; x <= r; x++) for (const y of [-r, r]) { if (w.resourceAt(x, y) === id) out.push([x, y]); if (w.resourceAt(y, x) === id) out.push([y, x]); } return out; };
const RESERVE = new Set();
const CABLE_RES = new Set(), COLLECT = new Set();
function collectorCells(bus) {
  const out = [], ci = bus.stations[bus.stations.length - 1] + 2;
  for (let i = ci; i < bus.len; i++) {
    for (const sd of [(bus.d + 3) % 4, (bus.d + 1) % 4]) out.push(add2(bus.cells[i], DIRS[sd]));
    if (i === bus.len - 1) out.push(add2(bus.cells[i], mul(DIRS[bus.d], -1)));
  }
  return out;
}
function reserveBuses() {
  RESERVE.clear(); CABLE_RES.clear(); COLLECT.clear();
  for (const b of buses) {
    for (const c of collectorCells(b)) COLLECT.add(c + '');
    for (const c of b.cells) CABLE_RES.add(c + '');
    for (const s of b.slots) for (const k of [0, -1]) { const c = add2(b.cells[s.i + k], DIRS[s.sd]); RESERVE.add(c + ''); CABLE_RES.add(c + ''); }
  }
}
// shortest conveyor path from (sx,sy) on the ground into the collector end of a bus. It may climb
// with lifts to layers 2 and 3 to cross over other belts, and comes back down to the ground.
function route(bus, sx, sy, starts) {
  const goal = new Map();
  const ci = bus.stations[bus.stations.length - 1] + 2;
  for (let i = ci; i < bus.len; i++) {
    const [x, y] = bus.cells[i];
    for (const sd of [(bus.d + 3) % 4, (bus.d + 1) % 4]) { const c = add2([x, y], DIRS[sd]); goal.set(c + '', opp(sd)); }
    if (i === bus.len - 1) { const c = add2([x, y], mul(DIRS[bus.d], -1)); goal.set(c + '', bus.d); }
  }
  const ok = (x, y, z) => free(x, y, z) && !(z === 0 && RESERVE.has(x + ',' + y)) && !(z === 0 && COLLECT.has(x + ',' + y) && !goal.has(x + ',' + y)) && !(z === 1 && CABLE_RES.has(x + ',' + y)) && Math.abs(x) < 120 && Math.abs(y) < 120;
  const K = (x, y, z) => x + ',' + y + ',' + z;
  starts = (starts || [{ x: sx, y: sy }]).filter(st => ok(st.x, st.y, 0));
  if (!starts.length) return null;
  const prev = new Map(), origin = new Map();
  let q = [];
  for (const st of starts) { const k = K(st.x, st.y, 0); if (prev.has(k)) continue; prev.set(k, null); origin.set(k, st); q.push([st.x, st.y, 0]); }
  while (q.length) {
    const nq = [];
    for (const c of q) {
      const [x, y, z] = c;
      const viaLift = z === 1 && goal.has(x + ',' + y) && free(x, y, 0);
      if ((z === 0 || viaLift) && goal.has(x + ',' + y)) {
        const path = []; let k0 = null;
        for (let k = K(x, y, z); k; k = prev.get(k).from) { const [px, py, pz] = k.split(',').map(Number); path.unshift({ x: px, y: py, z: pz, ...(prev.get(k) || {}) }); if (!prev.get(k)) { k0 = k; break; } }
        // each step records how we left the previous cell; re-shape into placements
        const steps = [];
        for (let i = 0; i < path.length; i++) {
          const nx = path[i + 1];
          if (!nx) { steps.push(viaLift ? { type: 'lift_down', x, y, z: 1, dir: goal.get(x + ',' + y) } : { type: 'belt', x, y, z: 0, dir: goal.get(x + ',' + y) }); break; }
          steps.push({ type: nx.how, x: path[i].x, y: path[i].y, z: path[i].z, dir: nx.dir });
        }
        return { path: steps, start: origin.get(k0) };
      }
      const pv = prev.get(K(x, y, z)), inDir = pv ? pv.dir : origin.get(K(x, y, z))?.inDir;
      for (let d = 0; d < 4; d++) {
        if (inDir != null && d === opp(inDir)) continue; // conveyors never take items in through their front
        const [dx, dy] = DIRS[d];
        const moves = [['belt', 0]];
        if (z < 2 && ok(x, y, z + 1)) moves.push(['lift_up', 1]);
        if (z > 0 && ok(x, y, z - 1)) moves.push(['lift_down', -1]);
        for (const [how, dz] of moves) {
          const n = [x + dx, y + dy, z + dz];
          const k = K(...n);
          if (prev.has(k) || !ok(...n)) continue;
          if (how !== 'belt' && prev.get(K(x, y, z)) && prev.get(K(x, y, z)).how !== 'belt') continue; // no lift right after a lift
          prev.set(k, { from: K(x, y, z), how, dir: d }); nq.push(n);
          if (prev.size > 150000) { route.lastVisited = prev.size; route.goalInfo = [...goal.keys()].map(k => { const [x, y] = k.split(',').map(Number); return k + ':' + (w.get(x, y, 0)?.type || (RESERVE.has(k) ? 'reserved' : 'free')); }).join(' '); return null; }
        }
      }
    }
    q = nq;
  }
  route.lastVisited = prev.size;
  route.goalInfo = [...goal.keys()].map(k => { const [x, y] = k.split(',').map(Number); return k + ':' + (w.get(x, y, 0)?.type || (RESERVE.has(k) ? 'reserved' : 'free')); }).join(' ');
  return null;
}
function layPath(r) {
  for (const st of r.path) if (!P(st.type, 0, st.x, st.y, st.z, st.dir, true)) say(`  could not place ${st.type} at ${st.x},${st.y},${st.z}`);
  return r.path;
}
// send part of bus A's output into bus B: a splitter where A meets the Hub hands items sideways onto a belt to B
function bridge(A, B) {
  reserveBuses();
  for (let i = 0; i < A.stations[0] + 6; i++) {
    if (A.stations.includes(i) || A.stations.includes(i + 1)) continue; // plain cells only (not a splitter or an output join)
    const [x, y] = A.cells[i];
    for (const sd of [(A.d + 3) % 4, (A.d + 1) % 4]) {
      const st = add2([x, y], DIRS[sd]);
      if (!free(...st, 0) || RESERVE.has(st + '')) continue;
      const r = route(B, 0, 0, [{ x: st[0], y: st[1], inDir: sd }]);
      if (!r) continue;
      w.remove(w.get(x, y, 0), { refund: true });
      P('splitter', 0, x, y, 0, A.d, true);
      layPath(r);
      say(`bridged the ${A.name} bus into the ${B.name} bus (${r.path.length} conveyors, ${r.path.filter(p => p.type !== 'belt').length} lifts)`);
      return true;
    }
  }
  say(`  could not bridge ${A.name} into ${B.name}`);
  return false;
}
function addDrill(bus, res, tier = 0) {
  if (afford('drill', tier) < 1 || !unlocked('drill', tier)) return null;
  reserveBuses();
  const cells = resCells(res).filter(([x, y]) => free(x, y, 0) && !RESERVE.has(x + ',' + y));
  const starts = [];
  for (const [x, y] of cells.slice(0, 80)) for (let d = 0; d < 4; d++) { const f = add2([x, y], DIRS[d]); if (!(w.resourceAt(...f) === res && cells.length > 1)) starts.push({ x: f[0], y: f[1], dx: x, dy: y, d, inDir: d }); }
  const r = route(bus, 0, 0, starts);
  const best = r && { x: r.start.dx, y: r.start.dy, d: r.start.d, r };
  if (!best) { say(`  no route from any ${ITEMS[res].name} deposit to the ${bus.name} bus (searched ${route.lastVisited}, ${starts.length} starts) goals ${route.goalInfo}`); return null; }
  if (!free(best.x, best.y, 0)) return null;
  const b = P('drill', tier, best.x, best.y, 0, best.d);
  if (!b) return null;
  const p = layPath(best.r);
  bus.drills.push(b);
  say(`built ${TIER_IDS[tier]} drill on ${ITEMS[res].name} at ${best.x},${best.y} (${p.length} belts to the ${bus.name} bus)`);
  return b;
}

// ------------------------------------------------------------- running
function run(secs) { const n = Math.round(secs * TPS); for (let i = 0; i < n; i++) step(w); }
const milestones = new Set();
function mile(id, text) { if (!milestones.has(id) && w.count(id) > 0) { milestones.add(id); say(`★ ${text}`); } }
function report() {
  const s = Object.entries(w.storage).filter(([k, v]) => v > 0 && !ITEMS[k]?.fluid).sort((a, b) => b[1] - a[1]).slice(0, 14).map(([k, v]) => `${Math.floor(v)} ${ITEMS[k].name}`).join(', ');
  say(`  Hub: ${s}`);
  const st = {}; for (const b of w.buildings) if (b.status && b.kind !== 'belt') st[b.status] = (st[b.status] || 0) + 1;
  say(`  statuses: ${JSON.stringify(st)}`);
}
export { w, P, makeBus, addMachine, addDrill, run, say, report, mile, afford, unlocked, maxTier, built, log, T, clock, HOURS, cable, buses, recipe, ring, bridge };
