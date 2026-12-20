// World state: grid with 5 layers, resources, buildings, hub storage, fluid networks, multiblocks. Pure logic, no DOM.
import { BT, RESOURCES, RES, buildCost, tierRange, V, NT, starterKit, RECIPES, RECIPE_BY_KEY, ITEMS, COILS, FLUID_USERS, isFluid } from './data.js';

export const LAYERS = 5;
export const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]]; // E S W N  (grid y grows "south")
export const D6 = [[1, 0, 0], [0, 1, 0], [-1, 0, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
export const key = (x, y, z) => ((x + 32768) * 65536 + (y + 32768)) * 8 + z; // room for up to 8 layers
export const opp = d => (d + 2) % 4;

// fluids (litres)
export const pipeRate = t => 50 * 2 ** t;     // L per tick through one pipe connection
export const pipeCap = t => 1000 * 2 ** t;    // L held by one pipe
export const tankCap = t => 16000 * 4 ** t;   // L held by one tank
export const fcap = b => (b.kind === 'tank' ? tankCap(b.tier) : pipeCap(b.tier));
const frate = b => (b.kind === 'tank' ? 4 : 1) * pipeRate(b.tier);
const isPipe = b => b && (b.kind === 'pipe' || b.kind === 'tank');

// Electric Blast Furnace structure: 3x3 columns behind the controller, 3 layers tall starting at its layer.
// Bottom and top layers are casings; the middle layer is a ring of 8 coils around an empty centre.
export function ebfCells(b) {
  const [fx, fy] = DIRS[b.dir], [rx, ry] = DIRS[(b.dir + 1) % 4], out = [];
  for (let k = 0; k < 3; k++) for (let u = 1; u <= 3; u++) for (let v = -1; v <= 1; v++) {
    const part = k !== 1 ? 'casing' : u === 2 && v === 0 ? 'empty' : 'coil';
    out.push({ x: b.x - fx * u + rx * v, y: b.y - fy * u + ry * v, z: b.z + k, part });
  }
  return out;
}

function hash(a, b, c) {
  let h = Math.imul(a | 0, 374761393) ^ Math.imul(b | 0, 668265263) ^ Math.imul(c | 0, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

const CH = 16;
// fixed patches so every resource can be found at a predictable distance
const FIXED = [
  ['coal', 7, -6, 3], ['iron_ore', -9, -5, 3.3], ['copper_ore', 10, 4, 3.2], ['tin_ore', -8, 7, 2.9], ['sand', 3, 11, 2.7],
  ['redstone_ore', -3, -12, 2.5], ['rubber_log', 14, -8, 2.7], ['water', -15, 1, 2.7], ['coal', -2, 16, 2.6], ['iron_ore', 17, 13, 3],
  ['copper_ore', -16, -12, 2.8], ['tin_ore', 19, -1, 2.4],
  ['salt_ore', 27, 14, 3], ['galena_ore', -28, 10, 3], ['bauxite_ore', 6, -30, 3.2], ['pentlandite_ore', -22, -24, 3],
  ['chromite_ore', 30, -16, 3], ['gold_ore', -8, 32, 2.8], ['crude_oil', 22, 26, 3.2], ['water', 34, 2, 3],
  ['rutile_ore', -55, -8, 3.4], ['scheelite_ore', 50, 30, 3.2], ['monazite_ore', 12, 58, 3.2], ['bauxite_ore', -40, 40, 3],
  ['sheldonite_ore', 88, -20, 3.5], ['uraninite_ore', -70, 55, 3.4], ['vanadium_magnetite_ore', -30, -88, 3.4], ['barite_ore', 60, 70, 3.4],
  ['naquadah_ore', 120, 40, 3.6], ['naquadah_ore', -110, -70, 3.6],
];

export class World {
  constructor(seed = 20261218, fresh = true) {
    this.seed = seed;
    this.cells = new Map();
    this.buildings = new Set();
    this.storage = {};
    this.seen = new Set();
    this.made = {};
    this.tick = 0;
    this.settings = { hazards: true };
    this.rev = 0;          // bumps on every structural change (render + lists)
    this.powerDirty = true;
    this.events = [];
    this.nextId = 1;
    this.nets = [];
    this.fnets = [];
    this.hubLinks = [];
    this.fluidDirty = true;
    this.structRev = -1;
    this.stats = {};
    this.patchCache = new Map();
    this.resCache = new Map();
    this.lists = null;
    this.fixed = new Map();
    for (const [id, x, y, r] of FIXED) {
      const k = Math.floor(x / CH) + ',' + Math.floor(y / CH);
      if (!this.fixed.has(k)) this.fixed.set(k, []);
      this.fixed.get(k).push({ id, x, y, r });
    }
    this.hub = this.makeHub();
    if (fresh) for (const [k, n] of Object.entries(starterKit())) this.give(k, n);
  }

  // ---------------------------------------------------------- resources
  patches(cx, cy) {
    const k = cx + ',' + cy;
    let p = this.patchCache.get(k);
    if (p) return p;
    p = [...(this.fixed.get(k) || [])];
    const ccx = cx * CH + CH / 2, ccy = cy * CH + CH / 2;
    if (Math.hypot(ccx, ccy) > 26) {
      const r = rng(Math.floor(hash(cx, cy, this.seed) * 4294967296));
      const roll = r();
      const n = roll < 0.45 ? 1 : roll < 0.58 ? 2 : 0;
      for (let i = 0; i < n; i++) {
        const x = cx * CH + 3 + Math.floor(r() * (CH - 6)), y = cy * CH + 3 + Math.floor(r() * (CH - 6));
        const d = Math.hypot(x, y);
        const elig = RESOURCES.filter(res => res.dist <= d);
        // newer (farther) resources get a boost near their ring so they are findable
        const weights = elig.map(res => res.w * (res.dist > 0 && d - res.dist < 60 ? 2 : 1));
        let s = weights.reduce((a, b) => a + b, 0) * r();
        let pick = elig[0];
        for (let j = 0; j < elig.length; j++) { s -= weights[j]; if (s <= 0) { pick = elig[j]; break; } }
        p.push({ id: pick.id, x, y, r: 2 + r() * 1.6 + Math.min(1.5, d / 120) });
      }
    }
    this.patchCache.set(k, p);
    return p;
  }
  resourceAt(x, y) {
    const k = x * 100003 + y;
    let v = this.resCache.get(k);
    if (v !== undefined) return v;
    v = null;
    if (Math.abs(x) <= 2 && Math.abs(y) <= 2) { this.resCache.set(k, v); return v; }
    const cx = Math.floor(x / CH), cy = Math.floor(y / CH);
    const jitter = (hash(x, y, this.seed + 7) - 0.5) * 1.3;
    outer: for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
      for (const p of this.patches(cx + i, cy + j)) {
        if (Math.hypot(x - p.x, y - p.y) + jitter < p.r) { v = p.id; break outer; }
      }
    }
    this.resCache.set(k, v);
    return v;
  }

  // ---------------------------------------------------------- storage
  give(item, n = 1) {
    this.storage[item] = (this.storage[item] || 0) + n;
    if (!this.seen.has(item)) { this.seen.add(item); this.events.push({ type: 'seen', item }); }
  }
  // items that arrive at the Hub from the factory (not refunds or the starter kit): quests count these
  deliver(item, n = 1) { this.made[item] = (this.made[item] || 0) + n; this.give(item, n); }
  count(item) { return this.storage[item] || 0; }
  hasAll(cost) { return Object.entries(cost).every(([k, n]) => (this.storage[k] || 0) >= n); }
  take(cost) { for (const [k, n] of Object.entries(cost)) this.storage[k] -= n; }
  missing(cost) { return Object.entries(cost).filter(([k, n]) => (this.storage[k] || 0) < n).map(([k, n]) => [k, n - (this.storage[k] || 0)]); }

  // ---------------------------------------------------------- grid
  get(x, y, z) { return this.cells.get(key(x, y, z)); }

  cellsFor(type, x, y, z) {
    if (type === 'lift_up') return [[x, y, z], [x, y, z + 1]];
    if (type === 'lift_down') return [[x, y, z], [x, y, z - 1]];
    return [[x, y, z]];
  }

  makeHub() {
    const b = this.newBuilding('hub', 0, 0, 0, 0, 0);
    b.cells = [];
    for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = 0; z < LAYERS; z++) { const k = key(x, y, z); b.cells.push(k); this.cells.set(k, b); }
    this.buildings.add(b);
    return b;
  }

  newBuilding(type, tier, x, y, z, dir) {
    const d = BT[type];
    const b = { id: this.nextId++, type, kind: d.kind, tier, x, y, z, dir, cells: [], status: 'idle' };
    switch (d.kind) {
      case 'belt': b.items = []; break;
      case 'lift': b.q = []; b.outZ = d.up ? z + 1 : z - 1; break;
      case 'splitter': case 'filter': b.held = null; b.rr = 0; b.item = null; break;
      case 'machine': case 'generator': case 'drill':
        b.buf = {}; b.out = []; b.fout = {}; b.rec = null; b.prog = 0; b.lock = null; b.energy = 0; break;
      case 'pump': b.fbuf = 0; b.energy = 0; break;
      case 'pipe': case 'tank': b.fl = null; b.amt = 0; break;
      case 'bus_out': b.item = null; b.timer = 0; b.energy = 0; break;
      case 'bus_in': b.energy = 0; break;
      case 'battery': b.energy = 0; break;
      case 'transformer': b.energy = 0; b.up = false; break;
    }
    return b;
  }

  // returns {ok, reason, cost, replace}
  canPlace(type, tier, x, y, z, dir) {
    const d = BT[type];
    if (!d || d.kind === 'hub') return { ok: false, reason: 'Not placeable' };
    const [a, bmax] = tierRange(type);
    if (tier < a || tier > bmax) return { ok: false, reason: 'Tier not available' };
    const cells = this.cellsFor(type, x, y, z);
    for (const [, , cz] of cells) if (cz < 0 || cz >= LAYERS) return { ok: false, reason: d.up ? 'No layer above' : 'No layer below' };
    if (d.kind === 'drill') {
      if (z !== 0) return { ok: false, reason: 'Drills only work on the ground layer' };
      const r = this.resourceAt(x, y);
      if (!r) return { ok: false, reason: 'No resource here' };
      if (isFluid(r)) return { ok: false, reason: `${ITEMS[r].name} is a fluid: use a Pump` };
    }
    if (d.kind === 'pump') {
      if (z !== 0) return { ok: false, reason: 'Pumps only work on the ground layer' };
      if (!isFluid(this.resourceAt(x, y))) return { ok: false, reason: 'Pumps go on Water or Crude Oil' };
    }
    if (d.multi === 'ebf' && z + 2 >= LAYERS) return { ok: false, reason: `The furnace is 3 layers tall: build it on layer ${LAYERS - 2} or lower` };
    if (d.kind === 'pipe' || d.kind === 'tank') {
      const f = this.fluidsAround(x, y, z);
      if (f.length > 1) return { ok: false, reason: `Would mix ${f.map(k => ITEMS[k].name).join(' and ')}` };
    }
    let replace = null;
    for (const [cx, cy, cz] of cells) {
      const e = this.get(cx, cy, cz);
      if (!e) continue;
      if (e.type === type && cells.length === 1 && e.cells.length === 1) { replace = e; continue; }
      return { ok: false, reason: 'Space occupied' };
    }
    let cost = buildCost(type, tier);
    if (replace) {
      if (replace.tier === tier) return { ok: true, cost: {}, replace, rotateOnly: true };
      const refund = buildCost(type, replace.tier);
      const net = { ...cost };
      for (const [k, n] of Object.entries(refund)) net[k] = (net[k] || 0) - n;
      cost = Object.fromEntries(Object.entries(net).filter(([, n]) => n > 0));
    }
    if (!this.hasAll(cost)) return { ok: false, reason: 'Missing materials', cost, missing: this.missing(cost) };
    return { ok: true, cost, replace };
  }

  place(type, tier, x, y, z, dir, opts = {}) {
    if (!opts.free) {
      const c = this.canPlace(type, tier, x, y, z, dir);
      if (!c.ok) return null;
      if (c.rotateOnly) {
        if (c.replace.dir !== dir) { c.replace.dir = dir; this.changed(c.replace); }
        return c.replace;
      }
      if (c.replace) this.remove(c.replace, { refund: true });
      this.take(c.cost);
    }
    const b = this.newBuilding(type, tier, x, y, z, dir);
    for (const [cx, cy, cz] of this.cellsFor(type, x, y, z)) { const k = key(cx, cy, cz); b.cells.push(k); this.cells.set(k, b); }
    this.buildings.add(b);
    this.changed(b);
    return b;
  }

  remove(b, opts = { refund: true }) {
    if (!b || b.kind === 'hub' || !this.buildings.has(b)) return;
    if (isPipe(b)) this.syncFluids(); // so this pipe's share of the network's fluid is known
    for (const k of b.cells) if (this.cells.get(k) === b) this.cells.delete(k);
    this.buildings.delete(b);
    if (opts.refund) {
      for (const [k, n] of Object.entries(buildCost(b.type, b.tier))) this.give(k, n);
      for (const [k, n] of Object.entries(this.contents(b))) if (n > 0 && ITEMS[k]) this.give(k, n);
    }
    this.changed(b);
  }

  // everything a building holds, as { item: count } (fluids in litres)
  contents(b) {
    const out = {};
    const add = (k, n = 1) => { out[k] = (out[k] || 0) + n; };
    if (b.items) for (const it of b.items) add(it.it);
    if (b.q) for (const it of b.q) add(it.it);
    if (b.held) add(b.held);
    if (b.buf) for (const [k, n] of Object.entries(b.buf)) add(k, n);
    if (b.out) for (const k of b.out) add(k);
    if (b.fout) for (const [k, n] of Object.entries(b.fout)) add(k, n);
    if (b.rec && b.rec.eut >= 0) for (const [k, n] of Object.entries(b.rec.i)) add(k, n);
    if (isPipe(b) && b.fl && b.amt > 0) add(b.fl, b.amt);
    if (b.kind === 'pump' && b.fbuf > 0) { const r = this.resourceAt(b.x, b.y); if (r) add(r, b.fbuf); }
    return out;
  }

  changed(b) {
    this.rev++;
    this.lists = null;
    if (!b || ['cable', 'machine', 'generator', 'battery', 'transformer', 'bus_in', 'bus_out', 'drill', 'pump'].includes(b.kind)) this.powerDirty = true;
    if (!b || ['pipe', 'tank', 'machine', 'generator', 'bus_in', 'bus_out', 'pump'].includes(b.kind)) this.fluidDirty = true;
  }

  destroy(b, why, kind = 'explode') {
    if (!this.buildings.has(b)) return;
    this.remove(b, { refund: false });
    this.events.push({ type: kind, x: b.x, y: b.y, z: b.z, msg: why, b });
  }

  getLists() {
    if (this.lists) return this.lists;
    const L = { belts: [], lifts: [], routers: [], machines: [], cables: [], power: [], pipes: [], fdevs: [], ebfs: [] };
    for (const b of this.buildings) {
      switch (b.kind) {
        case 'belt': L.belts.push(b); break;
        case 'lift': L.lifts.push(b); break;
        case 'splitter': case 'filter': L.routers.push(b); break;
        case 'cable': L.cables.push(b); break;
        case 'pipe': case 'tank': L.pipes.push(b); break;
        case 'machine': case 'generator': case 'drill': case 'bus_in': case 'bus_out': case 'pump': L.machines.push(b); break;
      }
      if (isPowerDevice(b)) L.power.push(b);
      if (isFluidDevice(b)) L.fdevs.push(b);
      if (BT[b.type].multi === 'ebf') L.ebfs.push(b);
    }
    this.lists = L;
    return L;
  }

  // ---------------------------------------------------------- fluid networks
  // Connected pipes and tanks form one network that holds one fluid. The network's amount is the truth while
  // the game runs; syncFluids() writes it back into the pipes and tanks (by capacity) before they change.
  syncFluids() {
    for (const n of this.fnets) for (const m of n.members) { m.fl = n.fluid; m.amt = n.cap > 0 ? (n.amt * fcap(m)) / n.cap : 0; }
  }
  ensureFluidNets() { if (this.fluidDirty) this.buildFluidNets(); }
  buildFluidNets() {
    this.syncFluids();
    this.fluidDirty = false;
    const L = this.getLists(), nets = [];
    for (const p of L.pipes) p.net = null;
    for (const p of L.pipes) {
      if (p.net) continue;
      const net = { id: nets.length, members: [], cap: 0, amt: 0, fluid: null };
      nets.push(net);
      const tally = new Map(), stack = [p];
      p.net = net;
      while (stack.length) {
        const cur = stack.pop();
        net.members.push(cur);
        net.cap += fcap(cur);
        if (cur.fl) tally.set(cur.fl, (tally.get(cur.fl) || 0) + (cur.amt || 0));
        for (const [dx, dy, dz] of D6) {
          const n = this.get(cur.x + dx, cur.y + dy, cur.z + dz);
          if (isPipe(n) && !n.net) { n.net = net; stack.push(n); }
        }
      }
      // one fluid per network (mixing is refused when placing; if it happens anyway the larger amount wins)
      let best = null, most = -1;
      for (const [f, a] of tally) if (a > most) { best = f; most = a; }
      net.fluid = best;
      net.amt = best ? Math.min(net.cap, most) : 0;
    }
    this.fnets = nets;
    // links: which networks each fluid device touches, and how fast each connection is
    // users: how many machines share a network (each pull takes at most an even share of what is inside)
    for (const n of nets) { n.users = 0; n.devs = []; }
    for (const d of L.fdevs) {
      d.links = [];
      if (d.kind === 'hub') continue;
      const seen = new Set();
      for (let i = 0; i < 6; i++) {
        const [dx, dy, dz] = D6[i], n = this.get(d.x + dx, d.y + dy, d.z + dz);
        if (!isPipe(n)) continue;
        d.links.push({ net: n.net, rate: frate(n), dir: i });
        if ((d.kind === 'machine' || d.kind === 'generator') && !seen.has(n.net)) { seen.add(n.net); n.net.users++; n.net.devs.push(d); }
      }
    }
    this.hubLinks = [];
    for (let z = 0; z < LAYERS; z++) for (let i = -1; i <= 1; i++) {
      for (const [x, y] of [[2, i], [-2, i], [i, 2], [i, -2]]) {
        const n = this.get(x, y, z);
        if (isPipe(n)) this.hubLinks.push({ net: n.net, rate: frate(n) });
      }
    }
  }
  // fluids already in the networks around a cell (to refuse a pipe that would join two different fluids)
  fluidsAround(x, y, z) {
    this.ensureFluidNets();
    const f = new Set();
    for (const [dx, dy, dz] of D6) {
      const n = this.get(x + dx, y + dy, z + dz);
      if (isPipe(n)) { const k = n.net ? n.net.fluid : n.fl; if (k) f.add(k); }
    }
    return [...f];
  }
  // choose a network's fluid (null empties it). What was inside goes to Hub storage.
  setNetFluid(pipe, fluid) {
    this.ensureFluidNets();
    const n = pipe.net;
    if (!n) return;
    if (n.fluid && n.amt > 0 && n.fluid !== fluid) this.give(n.fluid, n.amt);
    if (n.fluid !== fluid) n.amt = 0;
    n.fluid = fluid || null;
    this.syncFluids();
  }

  // ---------------------------------------------------------- multiblocks
  checkStructure(b) {
    const missing = [], wrong = [], coils = [], parts = [];
    let heat = Infinity;
    for (const c of ebfCells(b)) {
      const o = c.z < LAYERS ? this.get(c.x, c.y, c.z) : null;
      if (c.part === 'empty') { if (o) wrong.push(c); continue; }
      if (!o) missing.push(c);
      else if (o.kind !== c.part) wrong.push(c);
      else {
        parts.push(o);
        if (c.part === 'coil') { coils.push(o); heat = Math.min(heat, COILS[o.tier].heat); }
      }
    }
    b.formed = !missing.length && !wrong.length;
    b.heat = b.formed ? heat : 0;
    b.missing = missing; b.wrong = wrong; b.coils = coils; b.parts = parts;
    return b;
  }
  // every casing and coil knows the furnace it belongs to (clicking one opens the furnace; coils glow while it works)
  checkStructures() {
    this.structRev = this.rev;
    const L = this.getLists();
    for (const b of this.buildings) if (b.kind === 'coil' || b.kind === 'casing') b.owner = null;
    for (const b of L.ebfs) { this.checkStructure(b); for (const c of b.parts) if (!c.owner) c.owner = b; }
  }
  // what building the missing blocks would cost (coils of the given grade)
  structureCost(b, coilTier) {
    this.checkStructure(b);
    const cost = {};
    for (const c of b.missing) for (const [k, n] of Object.entries(c.part === 'coil' ? buildCost('coil', coilTier) : buildCost('heat_casing', 0))) cost[k] = (cost[k] || 0) + n;
    return cost;
  }
  // place every missing casing and coil, paid from storage; all or nothing
  buildStructure(b, coilTier) {
    const cost = this.structureCost(b, coilTier);
    if (b.wrong.length) return { ok: false, reason: b.wrong.some(c => c.part === 'empty') ? 'The centre of the coil ring must be empty' : 'Something else is in the way' };
    if (b.missing.some(c => c.z >= LAYERS)) return { ok: false, reason: 'No room: the furnace needs 3 layers' };
    if (!b.missing.length) return { ok: true, placed: 0 };
    if (!this.hasAll(cost)) return { ok: false, reason: 'Missing materials', missing: this.missing(cost) };
    this.take(cost);
    const todo = b.missing;
    for (const c of todo) this.place(c.part === 'coil' ? 'coil' : 'heat_casing', c.part === 'coil' ? coilTier : 0, c.x, c.y, c.z, b.dir, { free: true });
    this.checkStructures();
    return { ok: true, placed: todo.length };
  }

  // ---------------------------------------------------------- save / load
  serialize(extra = {}) {
    this.syncFluids();
    const bs = [];
    const r1 = v => Math.round(v * 10) / 10;
    for (const b of this.buildings) {
      if (b.kind === 'hub') continue;
      const e = {};
      if (b.fl) { e.fl = b.fl; e.amt = r1(b.amt); }
      if (b.fout && Object.keys(b.fout).length) e.fout = b.fout;
      if (b.fbuf) e.fbuf = r1(b.fbuf);
      if (b.items && b.items.length) e.items = b.items.map(i => [i.it, +i.p.toFixed(3), i.s ? 1 : 0]);
      if (b.q && b.q.length) e.q = b.q.map(i => [i.it, i.t]);
      if (b.held) e.held = b.held;
      if (b.item) e.item = b.item;
      if (b.buf && Object.keys(b.buf).length) e.buf = b.buf;
      if (b.out && b.out.length) e.out = b.out;
      if (b.rec) { e.rec = b.rec.key; e.prog = b.prog; }
      if (b.lock != null && RECIPES[b.lock]) e.lock = RECIPES[b.lock].key;
      if (b.energy) e.energy = Math.round(b.energy);
      if (b.up) e.up = 1;
      bs.push([b.type, b.tier, b.x, b.y, b.z, b.dir, e]);
    }
    return JSON.stringify({ v: 3, seed: this.seed, tick: this.tick, storage: this.storage, seen: [...this.seen], made: this.made, settings: this.settings, b: bs, ...extra });
  }

  static deserialize(json) {
    const s = typeof json === 'string' ? JSON.parse(json) : json;
    if (!s || (s.v !== 2 && s.v !== 3)) throw new Error('Unsupported save');
    const w = new World(s.seed, false);
    w.tick = s.tick || 0;
    w.storage = s.storage || {};
    w.seen = new Set(s.seen || Object.keys(w.storage));
    w.made = s.made || {};
    Object.assign(w.settings, s.settings || {});
    const old = s.v === 2; // before fluids: water, oil and gases were items counted in cells (1 cell = 1000 L)
    // recipes are saved by key; version 2 saved list positions, which no longer match, so those are dropped
    const recOf = (v, type) => { const r = typeof v === 'string' ? RECIPE_BY_KEY.get(v) : null; return r && r.m === type ? r : null; };
    if (old) for (const k of Object.keys(w.storage)) if (isFluid(k)) w.storage[k] *= 1000;
    for (let [type, tier, x, y, z, dir, e] of s.b) {
      if (!BT[type]) continue;
      if (old) {
        if (type === 'drill' && isFluid(w.resourceAt(x, y))) type = 'fluid_pump';
        if (type === 'blast_furnace' && tier >= 1) type = 'ebf'; // electric blast furnaces are multiblocks now
        const keep = it => { if (!isFluid(it)) return true; w.give(it, 1000); return false; };
        if (e.items) e.items = e.items.filter(i => keep(i[0]));
        if (e.q) e.q = e.q.filter(i => keep(i[0]));
        if (e.held && !keep(e.held)) delete e.held;
        if (e.out) e.out = e.out.filter(keep);
        if (e.buf) for (const k of Object.keys(e.buf)) if (isFluid(k)) e.buf[k] *= 1000;
      }
      const b = w.place(type, tier, x, y, z, dir, { free: true });
      if (!b) continue;
      if (e.fl && ITEMS[e.fl]) { b.fl = e.fl; b.amt = e.amt || 0; }
      if (e.fout && b.fout) b.fout = e.fout;
      if (e.fbuf && b.kind === 'pump') b.fbuf = e.fbuf;
      if (e.items) b.items = e.items.map(([it, p, sd]) => ({ it, p, s: !!sd }));
      if (e.q) b.q = e.q.map(([it, t]) => ({ it, t }));
      if (e.held) b.held = e.held;
      if (e.item) b.item = e.item;
      if (e.buf) b.buf = e.buf;
      if (e.out) b.out = e.out;
      const rec = recOf(e.rec, type), lock = recOf(e.lock, type);
      if (rec) { setRecipe(b, rec); b.prog = e.prog || 0; }
      if (lock) b.lock = lock.id;
      if (e.energy) b.energy = e.energy;
      if (e.up) b.up = true;
    }
    w.events.length = 0;
    return { world: w, extra: s };
  }
}

export function isPowerDevice(b) {
  switch (b.kind) {
    case 'machine': return !BT[b.type].nopower;
    case 'generator': case 'battery': case 'transformer': case 'bus_in': case 'bus_out': return true;
    case 'drill': case 'pump': return b.tier >= 1;
    default: return false;
  }
}
export function isFluidDevice(b) {
  switch (b.kind) {
    case 'pump': case 'bus_in': case 'bus_out': case 'hub': return true;
    case 'machine': case 'generator': return FLUID_USERS.has(b.type);
    default: return false;
  }
}

// energy characteristics
export function devCap(b) {
  switch (b.kind) {
    case 'battery': return V[b.tier] * 2400;
    case 'transformer': return trRate(b) * 4;
    default: return V[b.tier] * 64;
  }
}
export const inRate = b => (b.kind === 'battery' ? 4 : 2) * V[b.tier];
export const trRate = b => 2 * V[b.tier];
export const trIn = b => (b.up ? b.tier - 1 : b.tier);
export const trOut = b => (b.up ? b.tier : b.tier - 1);

// extra heat above a recipe's need: each full 900 K makes it 10% faster (up to 50%)
export const heatBonus = (b, r) => (r.heat && b.heat > r.heat ? Math.min(5, Math.floor((b.heat - r.heat) / 900)) * 0.1 : 0);
export function setRecipe(b, r) {
  b.rec = r;
  b.prog = 0;
  if (r.eut > 0 && b.kind === 'machine') {
    const n = Math.max(0, b.tier - r.tier);
    b.eutEff = r.eut * 4 ** n;
    b.ticksEff = Math.max(1, Math.floor((r.ticks / 2 ** n) * (1 - heatBonus(b, r))));
  } else {
    b.eutEff = r.eut;
    b.ticksEff = r.ticks;
  }
}
