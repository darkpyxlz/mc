// Simulation tick: logistics, fluids, machines, multiblocks, power networks. Pure logic.
import { BT, BY_MACHINE, RECIPES, V, TIER_IDS, ITEMS, isFluid } from './data.js';
import { DIRS, D6, LAYERS, opp, isPowerDevice, devCap, inRate, trRate, trIn, trOut, setRecipe } from './world.js';

export const TPS = 20;
export const BELT_SPEED = 2.5 / TPS; // tiles per tick
export const SPACING = 0.5;
export const LIFT_TICKS = 10;
const OUT_MAX = Infinity; // machines keep working and store their output until it can leave

export const drillTicks = t => Math.max(1, Math.round(30 / 2 ** t));
export const drillEut = t => (t >= 1 ? V[t] / 8 : 0);
export const busInterval = t => Math.max(1, Math.round(20 / 2 ** (t - 1)));
export const busCost = t => V[t] * 2;           // EU per item, or per 1000 L of fluid
export const busFluid = t => 50 * 2 ** (t - 1);  // L per tick an export bus can send
export const pumpRate = t => 1000 / drillTicks(t); // L per tick: a pump fills a bucket as fast as a drill mines an item
const PUMP_BUF = 2000;
const FOUT_MAX = 16000;

const candCache = new Map();
export function candidates(type, tier) {
  const k = type + '|' + tier;
  let c = candCache.get(k);
  if (!c) { c = (BY_MACHINE[type] || []).filter(r => r.tier <= tier); candCache.set(k, c); }
  return c;
}
export function recipeList(b) {
  if (b.lock != null && RECIPES[b.lock]) return [RECIPES[b.lock]];
  return candidates(b.type, b.tier);
}
// fluids a machine takes in, with how much it keeps on hand of each
const needCache = new Map();
export function fluidNeeds(b) {
  const k = b.type + '|' + b.tier + '|' + b.lock;
  let n = needCache.get(k);
  if (!n) {
    const m = new Map();
    for (const r of recipeList(b)) for (const [id, a] of Object.entries(r.i)) if (isFluid(id)) m.set(id, Math.max(m.get(id) || 0, a * 2));
    n = [...m];
    needCache.set(k, n);
  }
  return n;
}

// ------------------------------------------------------------ fluid transfer
// push into the networks around b that hold this fluid; if none does, the first empty one takes it on
// (only one, so a machine with two fluid outputs fills two different pipes)
export function fluidPush(b, id, amt) {
  if (!b.links || !b.links.length) return 0;
  let left = amt, has = false;
  for (const l of b.links) {
    const n = l.net;
    if (n.fluid !== id) continue;
    has = true;
    const mv = Math.min(left, l.rate, n.cap - n.amt);
    if (mv > 0) { n.amt += mv; left -= mv; if (left <= 1e-9) break; }
  }
  if (!has) for (const l of b.links) {
    const n = l.net;
    if (n.fluid !== null) continue;
    n.fluid = id;
    const mv = Math.min(left, l.rate, n.cap);
    n.amt += mv; left -= mv;
    break;
  }
  return amt - left;
}
export function fluidPull(b, id, want) {
  let got = 0;
  if (!b.links) return 0;
  for (const l of b.links) {
    const n = l.net;
    if (n.fluid !== id || n.amt <= 0) continue;
    // machines sharing a pipe each take an even share, so a big user cannot starve a small one
    const mv = Math.min(want - got, l.rate, n.users > 1 ? n.amt / n.users : n.amt);
    n.amt -= mv; got += mv;
    if (got >= want - 1e-9) break;
  }
  return got;
}

// ------------------------------------------------------------ item transfer
export function accepts(w, t, item, fromDir, z) {
  switch (t.kind) {
    case 'hub': case 'trash': return true;
    case 'belt': return fromDir !== opp(t.dir); // belts are instant and never full
    case 'lift': return z === t.z && fromDir !== opp(t.dir);
    case 'splitter': case 'filter': return fromDir === t.dir && (item == null || (!t.held && pick(w, t, item) >= 0));
    case 'bus_in': return t.energy >= busCost(t.tier);
    case 'machine': case 'generator': {
      if (item == null || isFluid(item)) return false;
      // machines store any amount of every input their recipes use (catalysts: just one)
      const e = inputInfo(t).get(item);
      return !!e && (e.cap > 0 || !(t.buf[item] > 0));
    }
    default: return false;
  }
}
// what a machine's recipes take: item -> { cap: two crafts' worth (0 if only a catalyst), cat }
const infoCache = new Map();
function inputInfo(t) {
  if (t._ii && t._iiL === t.lock && t._iiT === t.tier) return t._ii;
  const k = t.type + '|' + t.tier + '|' + t.lock;
  let m = infoCache.get(k);
  if (!m) {
    m = new Map();
    const at = i => m.get(i) || (m.set(i, { cap: 0, cat: false }), m.get(i));
    for (const r of recipeList(t)) {
      for (const i in r.i) { const e = at(i); e.cap = Math.max(e.cap, r.i[i] * 2); }
      if (r.c) for (const i in r.c) at(i).cat = true;
    }
    infoCache.set(k, m);
  }
  t._ii = m; t._iiL = t.lock; t._iiT = t.tier;
  return m;
}
// the building next to b in direction d (cached until the layout changes)
function nbr(w, b, d) {
  if (b._gr !== w.rev) { b._gr = w.rev; b._gb = [undefined, undefined, undefined, undefined]; }
  let t = b._gb[d];
  if (t === undefined) { const [dx, dy] = DIRS[d]; t = b._gb[d] = w.get(b.x + dx, b.y + dy, b.z) || null; }
  return t;
}
// routing answers are reused for a few ticks (staggered per building), which keeps big factories fast
const TTL = 6;
const fresh = (w, b, t, r) => t !== undefined && r === w.rev && w.tick - t < TTL + (b.id & 3);

function insert(w, t, item, fromDir) {
  switch (t.kind) {
    case 'hub': w.deliver(item, 1); return;
    case 'trash': return;
    case 'belt': case 'lift': flow(w, t, item); return;
    case 'splitter': case 'filter': if (!send(w, t, item)) t.held = item; return;
    case 'bus_in': t.energy -= busCost(t.tier); w.deliver(item, 1); return;
    case 'machine': case 'generator': t.buf[item] = (t.buf[item] || 0) + 1; return;
  }
}
// Conveyors are instant, like item pipes: an item runs down the whole line in one tick and goes
// into whatever the line feeds. If that will not take it, it waits on the last conveyor (no limit).
function next(w, c) { const [dx, dy] = DIRS[c.dir], z = c.kind === 'lift' ? c.outZ : c.z; return [c.x + dx, c.y + dy, z]; }
function travel(w, from, item) { // returns the conveyor the item ends up waiting on, or null once delivered
  let cur = from;
  for (let n = 0; n < 4096; n++) {
    const [x, y, z] = next(w, cur), t = w.get(x, y, z);
    if (!t || !accepts(w, t, item, cur.dir, z)) return cur;
    if (t.kind === 'belt' || t.kind === 'lift') { cur = t; continue; }
    insert(w, t, item, cur.dir);
    return null;
  }
  return cur;
}
const wait = (c, item) => { if (c.kind === 'lift') c.q.push({ it: item, t: LIFT_TICKS }); else c.items.push({ it: item, p: 1 }); };
function flow(w, c, item) { const at = travel(w, c, item); if (at) wait(at, item); }

// push an item from (x,y,z) in direction dir. A conveyor line whose end already has an item waiting takes no
// more, so a full line holds things back where they came from instead of piling up without end.
export function push(w, x, y, z, dir, item) {
  const [dx, dy] = DIRS[dir];
  const t = w.get(x + dx, y + dy, z);
  if (!t || !accepts(w, t, item, dir, z)) return false;
  if ((t.kind === 'belt' || t.kind === 'lift') && backedUp(w, t)) return false;
  insert(w, t, item, dir);
  return true;
}
function backedUp(w, t) { const c = lineEnd(w, t).last; return c.kind === 'lift' ? c.q.length > 0 : c.items.length > 0; }

// ------------------------------------------------------------ main step
export function step(w) {
  w.tick++;
  const L = w.getLists();
  if (w.powerDirty) buildNetworks(w, L);
  if (w.fluidDirty) w.buildFluidNets();
  if (w.structRev !== w.rev) w.checkStructures();
  powerTick(w);
  // machines take turns going first, so none always gets the first pull from a shared pipe
  const M = L.machines, n = M.length, off = n ? (w.tick * 7919) % n : 0;
  for (let i = 0; i < n; i++) { const b = M[(i + off) % n]; if (w.buildings.has(b)) machineTick(w, b); }
  hubFluids(w);
  for (const b of L.routers) routerTick(w, b);
  for (const b of L.lifts) liftTick(w, b);
  for (const b of L.belts) beltTick(w, b);
}

function beltTick(w, b) {
  const its = b.items;
  while (its.length) {
    const at = travel(w, b, its[0].it);
    if (at === b) break;
    const it = its.shift();
    if (at) wait(at, it.it);
  }
}

function liftTick(w, b) {
  const q = b.q;
  while (q.length) {
    const at = travel(w, b, q[0].it);
    if (at === b) break;
    const it = q.shift();
    if (at) wait(at, it.it);
  }
}

// How much does a machine want this item? It needs it while it holds less than two crafts' worth (a
// catalyst: none yet), its own output is not backed up, and something down the line still needs what it
// makes: a machine whose every customer is already stocked waits, so the ones further on get their share.
// A machine whose products only go to storage (the Hub, a trash can) keeps working.
const BACKLOG = 8, RESERVE = 4, HUB_STOCK = 64;
// 0: the machine needs this item now; 1: it has enough but keeps a reserve (up to four times as much), so
// spare items wait in a machine that can use them later rather than going to storage; 3: it is full
function appetite(w, t, item) {
  if (t.kind !== 'machine' && t.kind !== 'generator') return 0;
  const e = inputInfo(t).get(item), have = t.buf[item] || 0;
  if (!e) return 3;
  if (!e.cap) return e.cat && !(have > 0) ? 0 : 3;
  if (have < e.cap && t.out.length < BACKLOG && needed(w, t)) return 0;
  return have < e.cap * RESERVE ? 1 : 3;
}
function needed(w, t) {
  if (t.kind !== 'machine') return true; // generators make power
  const rs = recipeList(t);
  if (rs.length !== 1) return true; // no recipe chosen yet
  if (fresh(w, t, t._dt, t._dr)) return t._dv;
  t._dt = w.tick; t._dr = w.rev; t._dv = true; // guards against loops
  let hungry = false, stocked = false;
  for (const it in rs[0].o) {
    if (isFluid(it)) continue;
    const v = outWant(w, t, t.dir, it, true);
    if (v === 0) hungry = true; else if (v < Infinity) stocked = true;
  }
  return (t._dv = hungry || !stocked);
}

// ------------------------------------------------------------ smart splitting
// Splitters and filters look down each output: belts and lifts carry an item straight through, so what counts
// is the building at the far end of the line. An item only goes where it can be used, in this order:
// 0 a machine that needs it (or a line leading to one), or the Hub while it holds less than a stack of it,
// 1 a machine with room in its reserve, 2 storage (Hub, trash, import bus), 2.5 storage reached through more
// splitters, 3 a full machine. Ties take turns.
function lineEnd(w, t) { // the end of the conveyor line that starts at t: { b, dir, z, last } (b null at an open end; last: its last conveyor)
  if (t._endRev === w.rev) return t._end;
  let cur = t, end = null;
  for (let n = 0; n < 4096; n++) {
    const [x, y, z] = next(w, cur), o = w.get(x, y, z);
    if (o && (o.kind === 'belt' || o.kind === 'lift')) {
      if (o === t || !accepts(w, o, null, cur.dir, z)) break;
      cur = o; continue;
    }
    end = { b: o || null, dir: cur.dir, z, last: cur };
    break;
  }
  if (!end) end = { b: null, last: cur };
  t._end = end; t._endRev = w.rev;
  return end;
}
export function routerOuts(b, item) {
  if (b.kind === 'splitter') return [b.dir, (b.dir + 3) % 4, (b.dir + 1) % 4];
  return !b.item || item === b.item ? [b.dir] : [(b.dir + 3) % 4, (b.dir + 1) % 4];
}
// cons: count only who needs the item (machines, and the Hub below a stack), not plain storage
function want(w, b, item, dir, z, cons) {
  if (!b) return cons ? Infinity : 2; // an open end: items wait there
  switch (b.kind) {
    // the Hub (or an import bus) needs an item like a machine does until it holds a stack of it
    case 'hub': case 'bus_in': return w.count(item) < HUB_STOCK ? 0 : cons ? Infinity : 2;
    case 'trash': return cons ? Infinity : 2;
    case 'machine': case 'generator': return accepts(w, b, item, dir, z) ? appetite(w, b, item) : Infinity;
    case 'splitter': case 'filter': {
      if (dir !== b.dir) return Infinity;
      if (b._mr !== w.rev) { b._mr = w.rev; b._mw = new Map(); b._mc = new Map(); }
      const m = cons ? b._mc : b._mw, e = m.get(item);
      if (e && fresh(w, b, e.t, w.rev)) return e.v;
      const rec = { v: Infinity, t: w.tick }; // Infinity meanwhile guards against loops
      m.set(item, rec);
      let v = Infinity;
      for (const d of routerOuts(b, item)) v = Math.min(v, outWant(w, b, d, item, cons));
      if (v === 2) v = 2.5;
      return (rec.v = v);
    }
    default: return Infinity;
  }
}
function outWant(w, b, d, item, cons) {
  const t = nbr(w, b, d);
  if (!t) return Infinity;
  if (t.kind === 'belt' || t.kind === 'lift') {
    if (!accepts(w, t, item, d, b.z)) return Infinity;
    const e = lineEnd(w, t);
    return want(w, e.b, item, e.dir, e.z, cons);
  }
  return want(w, t, item, d, b.z, cons);
}

// Splitters are as instant as belts: an item goes straight on to the best output that can take it right now.
// pick returns that output's index in routerOuts (-1: none can, so the item waits where it is).
let depth = 0;
function pick(w, b, item) {
  if (depth > 64) return -1; // splitters wired into a loop
  const outs = routerOuts(b, item), n = outs.length;
  const v = outs.map(d => outWant(w, b, d, item, false));
  const best = Math.min(...v);
  if (best === Infinity) return -1;
  depth++;
  try {
    for (let i = 0; i < n; i++) {
      const k = (b.rr + i) % n;
      if (v[k] !== best) continue;
      const t = nbr(w, b, outs[k]);
      if (t && accepts(w, t, item, outs[k], b.z) && !((t.kind === 'belt' || t.kind === 'lift') && backedUp(w, t))) return k;
    }
  } finally { depth--; }
  return -1; // the best place is busy: wait for it
}
function send(w, b, item) {
  const k = pick(w, b, item);
  if (k < 0) return false;
  const outs = routerOuts(b, item);
  b.rr = (k + 1) % outs.length;
  return push(w, b.x, b.y, b.z, outs[k], item);
}
function routerTick(w, b) { // an item left over (from an older save, or a moment when its outputs were all busy)
  if (b.held && send(w, b, b.held)) b.held = null;
}

// pipes touching the Hub drain into its storage
function hubFluids(w) {
  for (const l of w.hubLinks) {
    const n = l.net;
    if (!n.fluid || n.amt <= 0) continue;
    const mv = Math.min(l.rate, n.amt);
    n.amt -= mv;
    w.deliver(n.fluid, mv);
  }
}

function machineTick(w, b) {
  switch (b.kind) {
    case 'drill': return drillTick(w, b);
    case 'pump': return pumpTick(w, b);
    case 'bus_out': return exportTick(w, b);
    case 'bus_in': return importTick(w, b);
  }
  // output first
  for (let n = 0; n < 2 && b.out.length; n++) {
    if (push(w, b.x, b.y, b.z, b.dir, b.out[0])) b.out.shift(); else break;
  }
  if (b.links && b.links.length) {
    for (const k in b.fout) { b.fout[k] -= fluidPush(b, k, b.fout[k]); if (b.fout[k] <= 1e-6) delete b.fout[k]; }
    // a machine whose products are not needed right now leaves shared fluids to the ones that are
    if (needed(w, b)) for (const [k, cap] of fluidNeeds(b)) {
      const have = b.buf[k] || 0;
      if (have < cap) { const g = fluidPull(b, k, cap - have); if (g > 0) b.buf[k] = have + g; }
    }
  }
  if (BT[b.type].multi && !b.formed) { b.status = 'nostruct'; return; }
  if (!b.rec) {
    if (b.out.length >= OUT_MAX) { b.status = 'blocked'; return; }
    for (const k in b.fout) if (b.fout[k] >= FOUT_MAX) { b.status = 'blocked'; return; }
    if (!fluidWanted(w, b)) { b.status = 'blocked'; return; }
    const st = tryStart(b);
    if (st !== true) { b.status = st || 'idle'; return; }
  }
  const r = b.rec;
  if (r.heat && r.heat > (b.heat || 0)) { b.status = 'noheat'; return; }
  if (r.eut >= 0) {
    if (b.energy >= b.eutEff) { b.energy -= b.eutEff; b.prog++; b.status = 'work'; }
    else { b.status = 'nopower'; return; }
  } else {
    const gain = -r.eut, cap = devCap(b);
    if (b.energy + gain <= cap) { b.energy += gain; b.prog++; b.status = 'work'; }
    else { b.status = 'full'; return; }
  }
  if (b.prog >= b.ticksEff) {
    for (const [k, n] of Object.entries(r.o)) {
      if (isFluid(k)) b.fout[k] = (b.fout[k] || 0) + n;
      else for (let i = 0; i < n; i++) b.out.push(k);
    }
    b.rec = null;
    b.prog = 0;
    if (r.eut >= 0) w.stats.crafted = (w.stats.crafted || 0) + 1;
  }
}

// start the first recipe whose inputs are all here; returns true, 'noheat' or false
// A machine that only makes fluids waits while the pipes it fills already hold plenty: twice what every
// machine on them keeps on hand. Pipes nothing takes from (into the Hub, say) always want more.
function fluidWanted(w, b) {
  const rs = recipeList(b);
  if (rs.length !== 1 || !b.links || !b.links.length) return true;
  let any = false;
  for (const id in rs[0].o) {
    if (!isFluid(id)) return true;
    for (const l of b.links) {
      const n = l.net;
      if (n.fluid === null) return true;
      if (n.fluid !== id) continue;
      any = true;
      const need = netNeed(w, n);
      if (!need || n.amt < 2 * need) return true;
    }
  }
  return !any;
}
function netNeed(w, n) {
  if (n._nt === w.tick && n._nf === n.fluid) return n._need;
  let need = 0;
  for (const d of n.devs || []) for (const [k, cap] of fluidNeeds(d)) if (k === n.fluid) need += cap;
  for (const l of w.hubLinks || []) if (l.net === n) need = 0; // drains into the Hub
  n._nt = w.tick; n._nf = n.fluid; n._need = need;
  return need;
}

function tryStart(b) {
  let hot = false;
  for (const r of recipeList(b)) {
    let ok = true;
    for (const k in r.i) if ((b.buf[k] || 0) < r.i[k] - 1e-6) { ok = false; break; }
    if (ok && r.c) for (const k in r.c) if ((b.buf[k] || 0) < r.c[k]) { ok = false; break; }
    if (!ok) continue;
    if (r.heat && r.heat > (b.heat || 0)) { hot = true; continue; }
    for (const k in r.i) { b.buf[k] -= r.i[k]; if (b.buf[k] <= 1e-6) delete b.buf[k]; }
    setRecipe(b, r);
    return true;
  }
  return hot ? 'noheat' : false;
}

function drillTick(w, b) {
  if (b.out.length && push(w, b.x, b.y, b.z, b.dir, b.out[0])) b.out.shift();
  const res = w.resourceAt(b.x, b.y);
  if (!res || b.z !== 0 || isFluid(res)) { b.status = 'idle'; return; }
  if (b.out.length >= 2) { b.status = 'blocked'; return; }
  if (b.tier >= 1) {
    const need = drillEut(b.tier);
    if (b.energy < need) { b.status = 'nopower'; return; }
    b.energy -= need;
  }
  b.status = 'work';
  if (++b.prog >= drillTicks(b.tier)) { b.prog = 0; b.out.push(res); }
}

function pumpTick(w, b) {
  const res = w.resourceAt(b.x, b.y);
  const ok = res && b.z === 0 && isFluid(res);
  if (ok && b.fbuf > 0) b.fbuf -= fluidPush(b, res, b.fbuf);
  if (!ok) { b.status = 'idle'; return; }
  const per = pumpRate(b.tier);
  if (b.fbuf + per > PUMP_BUF) { b.status = 'blocked'; return; }
  if (b.tier >= 1) {
    const need = drillEut(b.tier);
    if (b.energy < need) { b.status = 'nopower'; return; }
    b.energy -= need;
  }
  b.fbuf += per;
  b.status = 'work';
}

// import bus: items that enter it, and fluid from the pipes around it, go to Hub storage
function importTick(w, b) {
  b.status = b.energy >= busCost(b.tier) ? 'work' : 'nopower';
  if (!b.links || !b.links.length) return;
  const per = busCost(b.tier) / 1000;
  for (const l of b.links) {
    const n = l.net;
    if (!n.fluid || n.amt <= 0) continue;
    const mv = Math.min(l.rate, n.amt, b.energy / per);
    if (mv <= 0) { b.status = 'nopower'; continue; }
    n.amt -= mv; b.energy -= mv * per;
    w.deliver(n.fluid, mv);
  }
}

function exportTick(w, b) {
  if (!b.item) { b.status = 'idle'; return; }
  const cost = busCost(b.tier);
  if (isFluid(b.item)) {
    const have = w.storage[b.item] || 0;
    if (have <= 0) { b.status = 'idle'; return; }
    if (!b.links || !b.links.length) { b.status = 'blocked'; return; }
    const want = Math.min(have, busFluid(b.tier), (b.energy * 1000) / cost);
    if (want <= 0) { b.status = 'nopower'; return; }
    const m = fluidPush(b, b.item, want);
    w.storage[b.item] = have - m;
    b.energy -= (m * cost) / 1000;
    b.status = m > 0 ? 'work' : 'blocked';
    return;
  }
  if (b.energy < cost) { b.status = 'nopower'; return; }
  if ((w.storage[b.item] || 0) <= 0) { b.status = 'idle'; return; }
  b.status = 'work';
  if (++b.timer < busInterval(b.tier)) return;
  if (push(w, b.x, b.y, b.z, b.dir, b.item)) { w.storage[b.item]--; b.energy -= cost; b.timer = 0; }
  else b.status = 'blocked';
}

// ------------------------------------------------------------ power
export function buildNetworks(w, L = w.getLists()) {
  w.powerDirty = false;
  const netOf = new Map();
  const nets = [];
  // Touching powered buildings pass power to each other like a cable (transformers excepted:
  // they keep their sides apart so voltages stay separate).
  const conducts = b => b.kind === 'cable' || (b.kind !== 'transformer' && isPowerDevice(b));
  const seeds = [...L.cables, ...L.power.filter(conducts)];
  for (const c of seeds) {
    if (netOf.has(c)) continue;
    const net = { id: nets.length, cables: [], gens: [], sinks: [], bats: [], trIn: [], trOut: [], vt: -1, supply: 0, demand: 0, maxTier: -1 };
    nets.push(net);
    const stack = [c];
    netOf.set(c, net);
    while (stack.length) {
      const cur = stack.pop();
      if (cur.kind === 'cable') net.cables.push(cur);
      for (const [cx, cy, cz] of [[cur.x, cur.y, cur.z]]) for (const [dx, dy, dz] of D6) {
        const n = w.get(cx + dx, cy + dy, cz + dz);
        if (n && n !== cur && conducts(n) && !netOf.has(n)) { netOf.set(n, net); stack.push(n); }
      }
    }
  }
  const role = (p, i) => p.kind === 'generator' ? 'gens' : p.kind === 'battery' ? 'bats' : p.kind === 'transformer' ? (i === p.dir ? 'trOut' : 'trIn') : 'sinks';
  for (const p of L.power) {
    p.nets = [];
    const join = (net, r) => { if (!net[r].includes(p)) net[r].push(p); if (!p.nets.includes(net)) p.nets.push(net); };
    if (netOf.has(p)) { join(netOf.get(p), role(p, -1)); continue; }
    for (let i = 0; i < 6; i++) {
      const [dx, dy, dz] = D6[i];
      const n = w.get(p.x + dx, p.y + dy, p.z + dz);
      if (!n || !netOf.has(n)) continue;
      join(netOf.get(n), role(p, i));
    }
  }
  for (const net of nets) {
    let mt = -1;
    for (const g of net.gens) mt = Math.max(mt, g.tier);
    for (const b of net.bats) mt = Math.max(mt, b.tier);
    for (const t of net.trOut) mt = Math.max(mt, trOut(t));
    net.maxTier = mt;
  }
  for (const c of L.cables) c.net = netOf.get(c);
  w.nets = nets;
}

function sinkTier(s) { return s.kind === 'transformer' ? trIn(s) : s.tier; }

function powerTick(w) {
  const hazards = w.settings.hazards;
  for (const net of w.nets) {
    let supply = 0, bsupply = 0, vt = -1;
    for (const g of net.gens) { const o = Math.min(g.energy, 2 * V[g.tier]); g._o = o; supply += o; if (o > 0) vt = Math.max(vt, g.tier); }
    for (const t of net.trOut) { const o = Math.min(t.energy, trRate(t)); t._o = o; supply += o; if (o > 0) vt = Math.max(vt, trOut(t)); }
    for (const b of net.bats) { const o = Math.min(b.energy, inRate(b)); b._o = o; bsupply += o; if (o > 0) vt = Math.max(vt, b.tier); }
    net.vt = vt;
    if (vt >= 0 && hazards) {
      let boom = false;
      for (const c of net.cables) if (c.tier < vt) { w.destroy(c, `${TIER_IDS[c.tier]} cable burned: it carried ${TIER_IDS[vt]} (${V[vt]} V)`, 'burn'); boom = true; }
      for (const s of [...net.sinks, ...net.trIn, ...net.bats]) {
        if (sinkTier(s) < vt) { w.destroy(s, `${BT[s.type].name} (${TIER_IDS[sinkTier(s)]}) exploded: it received ${TIER_IDS[vt]} (${V[vt]} V)`); boom = true; }
      }
      if (boom) { net.dead = true; continue; }
    }
    let demand = 0, charge = 0;
    const sinks = [];
    for (const s of net.sinks) {
      if (vt >= 0 && sinkTier(s) < vt) { s.overvolt = true; continue; }
      s.overvolt = false;
      const d = Math.max(0, Math.min(devCap(s) - s.energy, inRate(s)));
      if (d > 0) { s._d = d; demand += d; sinks.push(s); }
    }
    for (const t of net.trIn) {
      if (vt >= 0 && sinkTier(t) < vt) continue;
      const d = Math.max(0, Math.min(devCap(t) - t.energy, trRate(t)));
      if (d > 0) { t._d = d; demand += d; sinks.push(t); }
    }
    for (const b of net.bats) { b._c = Math.max(0, Math.min(devCap(b) - b.energy, inRate(b))); charge += b._c; }
    let used = 0;
    if (supply >= demand) {
      for (const s of sinks) s.energy = Math.min(devCap(s), s.energy + s._d);
      const ch = Math.min(supply - demand, charge);
      if (ch > 0) for (const b of net.bats) b.energy += b._c * (ch / charge);
      used = demand + ch;
      if (supply > 0) { const f = used / supply; for (const g of net.gens) g.energy -= g._o * f; for (const t of net.trOut) t.energy -= t._o * f; }
    } else {
      const fromBat = Math.min(demand - supply, bsupply);
      const ratio = (supply + fromBat) / demand;
      for (const s of sinks) s.energy = Math.min(devCap(s), s.energy + s._d * ratio);
      for (const g of net.gens) g.energy -= g._o;
      for (const t of net.trOut) t.energy -= t._o;
      if (fromBat > 0) for (const b of net.bats) b.energy -= b._o * (fromBat / bsupply);
      used = supply + fromBat;
    }
    // smoothed stats for the UI
    net.supply = net.supply * 0.9 + (supply + bsupply) * 0.1;
    net.demand = net.demand * 0.9 + demand * 0.1;
    net.used = (net.used || 0) * 0.9 + used * 0.1;
  }
  // transformers convert between their own buffers instantly (buffer is shared between sides)
}

// ------------------------------------------------------------ helpers for UI
export function machineInfo(b) {
  const d = BT[b.type];
  return { name: d.name, tier: b.tier };
}
export function itemName(id) { return ITEMS[id] ? ITEMS[id].name : id; }
export { LAYERS };
