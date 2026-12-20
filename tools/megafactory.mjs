// Builds a factory that makes the hardest item in the game (the MAX Robot Arm) from raw resources, with no
// Export or Import Buses: drills and pumps on ore patches, splitter lines, belts, lifts and pipes.
// Building is free (infinite materials); the factory then runs on its own until the first arm reaches the Hub,
// and the world is saved so it can be imported in the game (Settings > Import save file).
//   node tools/megafactory.mjs [out.json]      env: TICKS (max ticks to simulate), PERIOD (target ticks per arm)
import { writeFileSync } from 'fs';
import { World, DIRS, D6, LAYERS, ebfCells, key, opp } from '../src/world.js';
import { step, TPS } from '../src/sim.js';
import { RECIPES, RES, ITEMS, isFluid, COILS } from '../src/data.js';

const TARGET = 'robot_arm_max', T = 14, LZ = 1;
const PERIOD = +(process.env.PERIOD || 3500);
const MAX_TICKS = +(process.env.TICKS || 120000);
const OUT = process.argv[2] || 'robot-arm-factory.json';
const t0 = Date.now();
const log = (...a) => console.log(`[${((Date.now() - t0) / 1000).toFixed(1)}s]`, ...a);

// ------------------------------------------------------------------ the recipe tree
const best = {};
for (const r of RECIPES) {
  if (r.eut < 0) continue;
  for (const [o, n] of Object.entries(r.o)) {
    if (r.i[o]) continue;
    const s = r.tier * 100 + Object.keys(r.o).length;
    if (!best[o] || s < best[o].s) best[o] = { r, n, s };
  }
}
const REACTOR = RECIPES.find(r => r.m === 'nuclear_reactor');
best.depleted_fuel_rod = { r: REACTOR, n: 1 };
const recs = new Set();
(function walk(id) {
  const b = best[id];
  if (!b || RES[id] || recs.has(b.r)) return;
  recs.add(b.r);
  for (const i of Object.keys(b.r.i)) walk(i); // catalysts (lenses) are tools: put in once, never used up
})(TARGET);
const prodOf = id => (best[id] && recs.has(best[id].r) ? best[id].r : null);
const order = []; // producers before consumers
{
  const seen = new Set();
  const visit = r => { if (seen.has(r)) return; seen.add(r); for (const i of Object.keys(r.i)) { const p = prodOf(i); if (p) visit(p); } order.push(r); };
  for (const r of recs) visit(r);
}
// crafts per arm (a recipe with several outputs counts once for all of them)
const crafts = new Map();
{
  const demand = { [TARGET]: 1 }, supply = {};
  for (const r of [...order].reverse()) {
    let k = 0;
    for (const [o, n] of Object.entries(r.o)) if (prodOf(o) === r) k = Math.max(k, Math.max(0, (demand[o] || 0) - (supply[o] || 0)) / n);
    k = Math.ceil(k - 1e-9);
    crafts.set(r, k);
    for (const [o, n] of Object.entries(r.o)) supply[o] = (supply[o] || 0) + n * k;
    for (const [i, n] of Object.entries(r.i)) demand[i] = (demand[i] || 0) + n * k;
  }
}
const itemIns = r => Object.keys(r.i).filter(k => !isFluid(k));
const itemOuts = r => Object.keys(r.o).filter(k => !isFluid(k));
const fluidsOf = r => [...new Set([...Object.keys(r.i), ...Object.keys(r.o)].filter(isFluid))];
const fluidOnly = r => !itemIns(r).length && !itemOuts(r).length;
const ticksAt = r => (r.eut < 0 ? r.ticks : Math.max(1, Math.floor(r.ticks / 2 ** (T - r.tier))));
const copies = r => (r === REACTOR || fluidOnly(r) ? Math.max(1, Math.ceil((crafts.get(r) * ticksAt(r)) / PERIOD)) : 1);
log(`${recs.size} recipes, ${[...recs].reduce((a, r) => a + copies(r), 0)} machines`);

// ------------------------------------------------------------------ lines
// A line is a row of splitters (every third cell) joined by belts. Each splitter feeds a machine on each side;
// the machine's output belt drops back onto the line just downstream. Splitters only send an item where it can be
// used, so one line carries many kinds of item. Sub-lines end in a gate (splitter + trash) that passes on only what
// the main line wants; the main line ends in a filter that sends the arms to the Hub.
const LINES = [
  { name: 'main', dir: 0, ox: 60, oy: 0 },
  { name: 'nuclear', dir: 2, oy: 16, items: ['uraninite_dust', 'uranium235_dust', 'galena_dust', 'lead_dust', 'lead_ingot', 'lead_plate', 'uranium_fuel_rod', 'depleted_fuel_rod', 'plutonium_dust', 'americium_dust', 'americium_plasma'] },
  { name: 'silicon', dir: 2, oy: -16, items: ['silicon_dust', 'glass', 'silicon_boule', 'silicon_wafer'] },
  { name: 'rare earth', dir: 2, oy: -30, items: ['monazite_dust', 'neodymium_dust'] },
  { name: 'naquadah', dir: 2, oy: -44, items: ['raw_naquadah_dust', 'naquadah_dust'] },
];
const MAIN = LINES[0];
for (const L of LINES) { L.mods = []; L.raws = new Set(); }
const block = []; // fluid-only machines
for (const r of order) {
  if (fluidOnly(r)) { for (let i = 0; i < copies(r); i++) block.push(r); continue; }
  const L = LINES.find(l => l.items && itemOuts(r).concat(Object.keys(r.o)).some(o => l.items.includes(o))) || MAIN;
  for (let i = 0; i < copies(r); i++) L.mods.push({ r, line: L });
}
for (const L of LINES) {
  const made = new Set();
  for (const m of L.mods) {
    for (const i of itemIns(m.r)) {
      if (RES[i] || !prodOf(i)) L.raws.add(i);
      else if (!made.has(i) && L !== MAIN) throw new Error(`${L.name} line: ${m.r.key} needs ${i}, made elsewhere`);
    }
    for (const o of itemOuts(m.r)) made.add(o);
  }
}

// slots: pair j (splitter at u = 3j), side s = -1 (left) or +1 (right). An Electric Blast Furnace sits one cell
// further out with its 3x3x3 structure behind it, so the slot before it on the same side stays empty.
for (const L of LINES) {
  const used = new Map(), pairOf = new Map();
  for (const m of L.mods) {
    let min = 0;
    for (const i of itemIns(m.r)) for (const p of L.mods) if (pairOf.has(p) && itemOuts(p.r).includes(i)) min = Math.max(min, pairOf.get(p) + 1);
    const ebf = m.r.m === 'ebf';
    let done = false;
    for (let j = min; !done; j++) for (const s of [-1, 1]) {
      if (done || used.has(j + ',' + s)) continue;
      if (ebf && used.has(j - 1 + ',' + s)) continue;
      if (ebf) used.set(j - 1 + ',' + s, 'empty');
      used.set(j + ',' + s, m); pairOf.set(m, j); m.j = j; m.s = s; m.ebf = ebf; done = true;
    }
  }
  L.J = Math.max(...L.mods.map(m => m.j)) + 1;
  L.H = 4 + L.raws.size * 2 + (L === MAIN ? (LINES.length - 1) * 2 : 0); // head belts where feeds join
  if (L !== MAIN) L.ox = 52 + 3 * L.J; // sub-lines run west and end next to the start of the main line
  const D = DIRS[L.dir], R = DIRS[(L.dir + 1) % 4];
  L.at = (u, v) => [L.ox + u * D[0] + v * R[0], L.oy + u * D[1] + v * R[1]];
  L.out = s => (s < 0 ? (L.dir + 3) % 4 : (L.dir + 1) % 4); // from the line out to side s
  log(`${L.name} line: ${L.mods.length} machines on ${L.J} splitters, raw: ${[...L.raws].join(' ') || '-'}`);
}

// ------------------------------------------------------------------ world and bookkeeping
const w = new World(20261218);
const resv = new Map(); // cell -> 'nobelt' (pipes may use it) | 'slot:<fluid>' | 'block'
const fluidAt = new Map(); // cell -> fluid (pipes placed or promised)
const terminals = new Map(); // fluid -> [cells]
let minX = -20, maxX = 20, minY = -20, maxY = 20;
const grow = (x, y) => { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y); };
const K = (x, y, z) => key(x, y, z);
function put(type, tier, x, y, z, dir) {
  if (w.get(x, y, z)) throw new Error(`cell taken: ${type} at ${x},${y},${z} by ${w.get(x, y, z).type}`);
  const b = w.place(type, tier, x, y, z, dir, { free: true });
  if (!b) throw new Error(`could not place ${type} at ${x},${y},${z}`);
  grow(x, y);
  return b;
}
const lockTo = (b, r) => { b.lock = r.id; for (const c of Object.keys(r.c || {})) b.buf[c] = 1; };
// a fluid slot next to a machine, plus a short stub leading away from it, kept for that fluid alone
function slotOK(F, x, y, z) {
  if (z < 0 || z >= LAYERS || w.get(x, y, z)) return false;
  const rv = resv.get(K(x, y, z));
  if (rv && rv !== 'nobelt') return false;
  for (const [dx, dy, dz] of D6) { const f = fluidAt.get(K(x + dx, y + dy, z + dz)); if (f && f !== F) return false; }
  return true;
}
function promise(F, [x, y, z, dx, dy, dz, len]) {
  if (!slotOK(F, x, y, z)) throw new Error(`${F} slot at ${x},${y},${z} is taken or touches another fluid`);
  const cells = [[x, y, z]];
  for (let i = 1; i <= (len ?? (dz > 0 ? 1 : 2)); i++) { const p = [x + dx * i, y + dy * i, z + dz * i]; if (!slotOK(F, ...p)) break; cells.push(p); }
  for (const p of cells) { resv.set(K(...p), 'slot:' + F); fluidAt.set(K(...p), F); }
  if (!terminals.has(F)) terminals.set(F, []);
  terminals.get(F).push(cells);
}
// give each fluid of a machine its own neighbouring cell: [x, y, z, outward dx, dy, dz]
function fluidSlots(b, r, cells) {
  const fl = fluidsOf(r);
  if (fl.length > cells.length) throw new Error(`${r.key}: ${fl.length} fluids, ${cells.length} free sides`);
  fl.forEach((F, i) => promise(F, cells[i]));
}

// ------------------------------------------------------------------ build the lines
const heads = new Map(); // line -> Map(cell -> belt) that feeds may join
for (const L of LINES) {
  const z = LZ, at = L.at, d = L.dir;
  for (let u = -3; u <= 3 * L.J + 2; u++) for (let v = -3; v <= 3; v++) { const [x, y] = at(u, v); if (u >= 0 || v === 0) resv.set(K(x, y, z), 'nobelt'); }
  const head = new Map();
  for (let u = -L.H; u <= -1; u++) { const [x, y] = at(u, 0); resv.delete(K(x, y, z)); head.set(K(x, y, z), put('belt', 0, x, y, z, d)); }
  heads.set(L, head);
  for (let j = 0; j < L.J; j++) {
    put('splitter', 0, ...at(3 * j, 0), z, d);
    put('belt', 0, ...at(3 * j + 1, 0), z, d);
    put('belt', 0, ...at(3 * j + 2, 0), z, d);
  }
  for (const m of L.mods) {
    const { r, j, s } = m, u = 3 * j, out = L.out(s), inw = opp(out);
    const hasOut = itemOuts(r).length > 0;
    if (m.ebf) {
      put('belt', 0, ...at(u, s), z, out);
      const b = put('ebf', T, ...at(u, 2 * s), z, d); lockTo(b, r); m.b = b;
      put('eternity_core', T, ...at(u, 2 * s), z - 1, 0);
      put('belt', 0, ...at(u + 1, 2 * s), z, inw);
      put('belt', 0, ...at(u + 1, s), z, inw);
      for (const c of ebfCells(b)) {
        if (c.part === 'empty') { resv.set(K(c.x, c.y, c.z), 'block'); continue; }
        put(c.part === 'coil' ? 'coil' : 'heat_casing', c.part === 'coil' ? COILS.length - 1 : 0, c.x, c.y, c.z, d);
      }
      continue;
    }
    const [x, y] = at(u, s);
    const b = r === REACTOR ? put('nuclear_reactor', REACTOR.tier, x, y, z, d) : put(r.m, T, x, y, z, d);
    lockTo(b, r); m.b = b;
    put(r === REACTOR ? 'battery_buffer' : 'eternity_core', T, x, y, z - 1, 0);
    if (hasOut) put('belt', 0, ...at(u + 1, s), z, inw);
    const cells = [[x, y, z + 1, 0, 0, 1], [...at(u, 2 * s), z, ...DIRS[out], 0], [...at(u - 1, s), z, 0, 0, -1]];
    if (!hasOut) cells.push([...at(u + 1, s), z, 0, 0, -1]);
    fluidSlots(b, r, cells);
  }
  // the end of the line
  const u = 3 * L.J;
  if (L === MAIN) {
    for (let uu = u; uu <= u + 2; uu++) for (let v = -3; v <= 3; v++) resv.delete(K(...at(uu, v), z));
    // a filter passes the finished arms on to the Hub; anything else that reaches the end is spare and is trashed
    const f = put('filter', 0, ...at(u, 0), z, d);
    f.item = TARGET;
    put('trash', 0, ...at(u, -1), z, d); put('trash', 0, ...at(u, 1), z, d);
    L.tail = put('belt', 0, ...at(u + 1, 0), z, d);
  } else {
    put('splitter', 0, ...at(u, 0), z, d);
    put('trash', 0, ...at(u + 1, 0), z, d);
    L.gate = { cell: [...at(u, -1), z], dir: L.out(-1) };
    resv.delete(K(...L.gate.cell));
  }
}

// ------------------------------------------------------------------ fluid-only machines
{
  const cols = 8, x0 = 70, y0 = -110;
  block.forEach((r, i) => {
    const x = x0 + (i % cols) * 8, y = y0 + Math.floor(i / cols) * 8;
    const b = put(r.m, T, x, y, LZ, 0); lockTo(b, r);
    put('eternity_core', T, x, y, LZ - 1, 0);
    fluidSlots(b, r, [[x, y - 1, LZ, 0, -1, 0, 1], [x, y + 1, LZ, 0, 1, 0, 1], [x - 1, y, LZ, -1, 0, 0, 1], [x + 1, y, LZ, 1, 0, 0, 1], [x, y, LZ + 1, 0, 0, 1, 1]]);
  });
  log(`fluid block: ${block.length} machines`);
}

// ------------------------------------------------------------------ resources: drills with gates, pumps
const cellsOf = new Map(); // resource -> cells within reach, nearest the origin first
for (let y = -140; y <= 140; y++) for (let x = -140; x <= 140; x++) {
  const r = w.resourceAt(x, y);
  if (!r) continue;
  if (!cellsOf.has(r)) cellsOf.set(r, []);
  cellsOf.get(r).push([x, y]);
}
for (const c of cellsOf.values()) c.sort((a, b) => Math.hypot(...a) - Math.hypot(...b));
const freeCell = (x, y, z) => !w.get(x, y, z) && !resv.has(K(x, y, z));
const feeds = []; // belt routes to build: { from:[x,y,z], dir, to: line }
for (const L of LINES) for (const raw of L.raws) {
  const [hx, hy] = L.at(-1, 0);
  const cand = (cellsOf.get(raw) || []).slice().sort((a, b) => Math.abs(a[0] - hx) + Math.abs(a[1] - hy) - Math.abs(b[0] - hx) - Math.abs(b[1] - hy));
  let done = false;
  for (const [x, y] of cand) {
    for (let d = 0; d < 4 && !done; d++) {
      const [dx, dy] = DIRS[d], gx = x + dx, gy = y + dy, l = DIRS[(d + 3) % 4], rr = DIRS[(d + 1) % 4];
      const cells = [[x, y, 0], [x, y, 1], [gx, gy, 0], [gx + dx, gy + dy, 0], [gx + l[0], gy + l[1], 0], [gx + rr[0], gy + rr[1], 0]];
      if (!cells.every(c => freeCell(...c))) continue;
      put('drill', T, x, y, 0, d);
      put('eternity_core', T, x, y, 1, 0);
      put('splitter', 0, gx, gy, 0, d);
      put('trash', 0, gx + dx, gy + dy, 0, d);
      resv.set(K(gx + rr[0], gy + rr[1], 0), 'nobelt');
      feeds.push({ from: [gx + l[0], gy + l[1], 0], dir: (d + 3) % 4, to: L, what: raw });
      done = true;
    }
    if (done) break;
  }
  if (!done) throw new Error(`no room for a ${raw} drill`);
}
for (const L of LINES) if (L.gate) feeds.push({ from: L.gate.cell, dir: L.gate.dir, to: MAIN, what: L.name + ' line' });
const pumpsFor = (F, n) => {
  // a connected patch of pump cells: the biggest patch among the nearest ones
  const ok = (x, y) => w.resourceAt(x, y) === F && freeCell(x, y, 0) && freeCell(x, y, 1) && Math.hypot(x, y) > 4;
  const near = (cellsOf.get(F) || []).filter(([x, y]) => ok(x, y)).slice(0, 300), done = new Set();
  let pumps = [];
  for (const first of near) {
    if (done.has(first + '')) continue;
    const comp = [], seen = new Set([first + '']);
    for (let q = [first]; q.length;) {
      const [x, y] = q.shift();
      comp.push([x, y]); done.add(x + ',' + y);
      for (const [dx, dy] of DIRS) { const c = [x + dx, y + dy]; if (!seen.has(c + '') && ok(...c)) { seen.add(c + ''); q.push(c); } }
    }
    if (comp.length > pumps.length) pumps = comp;
    if (pumps.length >= n) break;
  }
  pumps = pumps.slice(0, n);
  for (const [x, y] of pumps) { put('fluid_pump', T, x, y, 0, 0); put('pipe', T, x, y, 1, 0).fl = F; fluidAt.set(K(x, y, 1), F); }
  let cores = 0;
  for (const [x, y] of pumps) for (const [dx, dy] of DIRS) {
    if (cores >= Math.ceil(pumps.length / 6)) break;
    const cx = x + dx, cy = y + dy;
    if (freeCell(cx, cy, 0) && w.resourceAt(cx, cy) !== F) { put('eternity_core', T, cx, cy, 0, 0); cores++; }
  }
  if (!terminals.has(F)) terminals.set(F, []);
  return pumps.map(([x, y]) => [x, y, 1]);
};
const pumped = new Map();
for (const F of ['water', 'crude_oil']) if (terminals.has(F)) {
  let need = 0;
  for (const r of recs) if (r.i[F]) need += crafts.get(r) * r.i[F];
  const n = Math.min(40, Math.max(2, Math.ceil(need / PERIOD / 900)));
  pumped.set(F, pumpsFor(F, n));
  log(`${F}: ${(need / 1e6).toFixed(1)}M L per arm, ${pumped.get(F).length} pumps`);
}

// ------------------------------------------------------------------ routing helpers
const pad = 24;
const inB = (x, y) => x >= minX - pad && x <= maxX + pad && y >= minY - pad && y <= maxY + pad;
class Heap {
  constructor() { this.a = []; }
  push(n) { const a = this.a; a.push(n); let i = a.length - 1; while (i) { const p = (i - 1) >> 1; if (a[p].f <= a[i].f) break; [a[p], a[i]] = [a[i], a[p]]; i = p; } }
  pop() {
    const a = this.a, top = a[0], last = a.pop();
    if (a.length) { a[0] = last; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < a.length && a[l].f < a[m].f) m = l; if (r < a.length && a[r].f < a[m].f) m = r; if (m === i) break; [a[m], a[i]] = [a[i], a[m]]; i = m; } }
    return top;
  }
  get size() { return this.a.length; }
}
const freeBelt = (x, y, z) => z >= 0 && z < LAYERS && inB(x, y) && !w.get(x, y, z) && !resv.has(K(x, y, z));

// A conveyor route from a start cell (the item arrives there moving in direction a0) to a goal: goal(x,y,z,dir)
// says whether an item moving in dir into that cell is delivered. Belts turn freely (never back), lifts change layer.
function routeBelt(start, a0, goal, anchor, extraBlock = new Set()) {
  const [sx, sy, sz] = start;
  const h = (x, y, z) => Math.abs(x - anchor[0]) + Math.abs(y - anchor[1]) + Math.abs(z - anchor[2]) * 2;
  const open = new Heap(), g = new Map(), par = new Map();
  const sk = K(sx, sy, sz) * 4 + a0;
  g.set(sk, 0); open.push({ x: sx, y: sy, z: sz, a: a0, k: sk, f: h(sx, sy, sz) });
  let n = 0;
  const free = (x, y, z) => freeBelt(x, y, z) && !extraBlock.has(K(x, y, z));
  while (open.size) {
    const c = open.pop();
    if (g.get(c.k) === undefined || ++n > 900000) break;
    const gc = g.get(c.k);
    for (let d = 0; d < 4; d++) {
      if (d === opp(c.a)) continue;
      const [dx, dy] = DIRS[d];
      for (const kind of ['belt', 'lift_up', 'lift_down']) {
        const nz = kind === 'belt' ? c.z : kind === 'lift_up' ? c.z + 1 : c.z - 1;
        if (nz < 0 || nz >= LAYERS) continue;
        if (kind !== 'belt' && !free(c.x, c.y, nz)) continue;
        const nx = c.x + dx, ny = c.y + dy;
        const st = { x: c.x, y: c.y, z: c.z, type: kind, d, prev: c.k };
        if (goal(nx, ny, nz, d)) {
          const path = [st];
          let pk = c.k;
          while (par.has(pk)) { const p = par.get(pk); path.push(p); pk = p.prev; }
          return path.reverse();
        }
        if (!free(nx, ny, nz)) continue;
        const cost = gc + (kind === 'belt' ? (c.z >= 2 ? 1.3 : 1) : 4);
        const nk = K(nx, ny, nz) * 4 + d;
        if (g.has(nk) && g.get(nk) <= cost) continue;
        g.set(nk, cost); par.set(nk, st);
        open.push({ x: nx, y: ny, z: nz, a: d, k: nk, f: cost + h(nx, ny, nz) });
      }
    }
  }
  return null;
}
function layBelt(start, a0, goal, anchor, tree, what) {
  const extra = new Set();
  for (let tries = 0; tries < 6; tries++) {
    const path = routeBelt(start, a0, goal, anchor, extra);
    if (!path) break;
    const cells = new Map();
    let bad = null;
    for (const p of path) {
      const cs = [K(p.x, p.y, p.z)];
      if (p.type !== 'belt') cs.push(K(p.x, p.y, p.type === 'lift_up' ? p.z + 1 : p.z - 1));
      for (const c of cs) { if (cells.has(c)) bad = c; cells.set(c, 1); }
    }
    if (bad != null) { extra.add(bad); continue; }
    for (const p of path) {
      const b = put(p.type, 0, p.x, p.y, p.z, p.d);
      if (tree && p.type === 'belt') tree.set(K(p.x, p.y, p.z), b);
    }
    return path.length;
  }
  throw new Error(`no belt route for ${what}`);
}

// ------------------------------------------------------------------ belt routes
{
  feeds.sort((a, b) => (a.to === MAIN) - (b.to === MAIN));
  for (const f of feeds) {
    const tree = heads.get(f.to), anchor = [...f.to.at(-f.to.H, 0), LZ];
    const goal = (x, y, z, d) => { const t = tree.get(K(x, y, z)); return !!t && t.kind === 'belt' && d !== opp(t.dir); };
    const n = layBelt(f.from, f.dir, goal, anchor, tree, `${f.what} -> ${f.to.name} line`);
    log(`belt: ${f.what} -> ${f.to.name} line, ${n} conveyors`);
  }
  const t = MAIN.tail, [dx, dy] = DIRS[t.dir];
  const n = layBelt([t.x + dx, t.y + dy, t.z], t.dir, (x, y) => Math.abs(x) <= 1 && Math.abs(y) <= 1, [2, 0, LZ], null, 'main line -> Hub');
  log(`belt: main line -> Hub, ${n} conveyors`);
}

// ------------------------------------------------------------------ pipes: one network per fluid
function pipeOK(F, x, y, z) {
  if (z < 0 || z >= LAYERS || !inB(x, y)) return false;
  if (Math.abs(x) <= 2 && Math.abs(y) <= 2) return false; // pipes touching the Hub drain into it
  const k = K(x, y, z);
  if (w.get(x, y, z)) return false;
  const rv = resv.get(k);
  if (rv && rv !== 'nobelt' && rv !== 'slot:' + F) return false;
  for (const [dx, dy, dz] of D6) { const f = fluidAt.get(K(x + dx, y + dy, z + dz)); if (f && f !== F) return false; }
  return true;
}
function routePipe(F, start, tree, anchor) {
  const h = (x, y, z) => Math.abs(x - anchor[0]) + Math.abs(y - anchor[1]) + Math.abs(z - anchor[2]);
  const open = new Heap(), g = new Map(), par = new Map();
  const sk = K(...start);
  g.set(sk, 0); open.push({ x: start[0], y: start[1], z: start[2], k: sk, f: h(...start) });
  let n = 0;
  while (open.size) {
    const c = open.pop();
    if (++n > 1500000) break;
    const gc = g.get(c.k);
    for (const [dx, dy, dz] of D6) {
      const x = c.x + dx, y = c.y + dy, z = c.z + dz, k = K(x, y, z);
      if (tree.has(k)) { const path = [[c.x, c.y, c.z]]; let pk = c.k; while (par.has(pk)) { const p = par.get(pk); path.push(p.c); pk = p.k; } return path; }
      if (!pipeOK(F, x, y, z)) continue;
      const cost = gc + (dz ? 1 : z === 0 || z === LAYERS - 1 ? 1 : 2.5); // long runs keep to the top and bottom layers, so others can cross between
      if (g.has(k) && g.get(k) <= cost) continue;
      g.set(k, cost); par.set(k, { k: c.k, c: [c.x, c.y, c.z] });
      open.push({ x, y, z, k, f: cost + h(x, y, z) });
    }
  }
  return null;
}
{
  const nets = [...terminals.keys()].map(F => ({ F, tree: new Map(), todo: terminals.get(F).slice() }));
  let total = 0;
  const failed = [];
  const lay = (net, c) => {
    const k = K(...c);
    if (net.tree.has(k)) return;
    if (!w.get(...c)) { put('pipe', T, ...c, 0).fl = net.F; total++; }
    resv.delete(k); fluidAt.set(k, net.F); net.tree.set(k, c);
  };
  for (const net of nets) {
    for (const c of pumped.get(net.F) || []) net.tree.set(K(...c), c);
    if (!net.tree.size) for (const c of net.todo.shift()) lay(net, c);
  }
  // the networks take turns, each adding the machine nearest to it, so no fluid boxes the others in
  for (let busy = true; busy;) {
    busy = false;
    for (const net of nets) {
      if (!net.todo.length) continue;
      busy = true;
      let bi = 0, bd = Infinity, ba = null;
      net.todo.forEach((t, i) => { const e = t[t.length - 1]; for (const c of net.tree.values()) { const dd = Math.abs(c[0] - e[0]) + Math.abs(c[1] - e[1]) + Math.abs(c[2] - e[2]); if (dd < bd) { bd = dd; bi = i; ba = c; } } });
      const t = net.todo.splice(bi, 1)[0];
      const path = routePipe(net.F, t[t.length - 1], net.tree, ba);
      if (!path) { failed.push([net.F, t[0]]); continue; }
      for (const c of [...t, ...path]) lay(net, c);
    }
  }
  for (const net of nets) {
    // one big tank per network, so spare fluid never backs up into the machines
    const spot = [...net.tree.values()].find(c => c[2] >= 3 && w.get(...c) && w.get(...c).kind === 'pipe');
    if (spot) { w.remove(w.get(...spot), { refund: false }); put('fluid_tank', T, ...spot, 0).fl = net.F; }
    log(`pipes: ${net.F}, ${terminals.get(net.F).length} machines, ${net.tree.size} cells`);
  }
  log(`pipes total ${total}`);
  for (const [F, [fx, fy]] of failed) for (let z = 0; z < LAYERS; z++) {
    const rows = [];
    for (let y = fy - 4; y <= fy + 4; y++) { let r = ''; for (let x = fx - 6; x <= fx + 6; x++) { const b = w.get(x, y, z), f = fluidAt.get(K(x, y, z)); r += b ? (b.kind === 'pipe' ? (f === F ? 'P' : 'p') : b.kind[0].toUpperCase()) : f ? (f === F ? 'S' : 's') : resv.has(K(x, y, z)) ? 'r' : '.'; } rows.push(r); }
    console.log(`z${z} around ${F} ${fx},${fy}\n` + rows.join('\n'));
  }
  if (failed.length) throw new Error(`no pipe route for ${failed.map(f => f[0] + ' at ' + f[1]).join(', ')}`);
}

// ------------------------------------------------------------------ run it
log(`${w.buildings.size} buildings; area x ${minX}..${maxX}, y ${minY}..${maxY}`);
const stuck = () => {
  const st = {};
  for (const b of w.buildings) if (b.kind === 'machine' || b.kind === 'generator') st[b.status] = (st[b.status] || 0) + 1;
  return st;
};
let tick = 0;
for (; tick < MAX_TICKS && !(w.made[TARGET] >= 1); tick++) {
  step(w);
  if (tick % 5000 === 4999) {
    const keyItems = ['uranium_fuel_rod', 'depleted_fuel_rod', 'americium_dust', 'silicon_wafer', 'neutronium_ingot', 'stellarium_ingot', 'cosmium_ingot', 'chronium_ingot', 'aetherium_ingot', 'omnium_ingot', 'omni_processor', 'motor_max', 'piston_max'];
    const have = {};
    for (const b of w.buildings) if (b.buf) for (const k of keyItems) if (b.buf[k]) have[k] = (have[k] || 0) + b.buf[k];
    log(`tick ${tick + 1}: ${JSON.stringify(stuck())} in machines: ${JSON.stringify(have)}`);
  }
}
const ok = w.made[TARGET] >= 1;
log(ok ? `the first ${ITEMS[TARGET].name} reached the Hub after ${tick} ticks (${(tick / TPS / 60).toFixed(1)} minutes of game time)` : `no ${TARGET} after ${tick} ticks`);
const [cx, cy] = MAIN.at(-4, 0);
writeFileSync(OUT, w.serialize({ cam: { x: cx, z: cy, yaw: 0.6, pitch: 0.9, dist: 70 }, layer: 1, quests: [] }));
log(`saved ${OUT}`);
process.exit(ok ? 0 : 1);
