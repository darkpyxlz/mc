// Simulation tick: logistics, machines, power networks. Pure logic.
import { BT, BY_MACHINE, RECIPES, V, TIER_IDS, ITEMS } from './data.js';
import { DIRS, D6, LAYERS, opp, isPowerDevice, devCap, inRate, trRate, trIn, trOut, setRecipe } from './world.js';

export const TPS = 20;
export const BELT_SPEED = 2.5 / TPS; // tiles per tick
export const SPACING = 0.5;
export const LIFT_TICKS = 10;
const OUT_MAX = 8;

export const drillTicks = t => Math.max(1, Math.round(30 / 2 ** t));
export const drillEut = t => (t >= 1 ? V[t] / 8 : 0);
export const busInterval = t => Math.max(1, Math.round(20 / 2 ** (t - 1)));
export const busCost = t => V[t] * 2;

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

// ------------------------------------------------------------ item transfer
export function accepts(w, t, item, fromDir, z) {
  switch (t.kind) {
    case 'hub': case 'trash': return true;
    case 'belt': {
      if (fromDir === opp(t.dir)) return false;
      if (t.items.length >= 2) return false;
      const p0 = fromDir === t.dir ? 0 : 0.5;
      for (const it of t.items) if (Math.abs(it.p - p0) < SPACING - 1e-6) return false;
      return true;
    }
    case 'lift': return z === t.z && fromDir !== opp(t.dir) && t.q.length < 3;
    case 'splitter': case 'filter': return fromDir === t.dir && !t.held;
    case 'bus_in': return t.energy >= busCost(t.tier);
    case 'machine': case 'generator': {
      let cap = 0;
      for (const r of recipeList(t)) {
        if (r.i[item]) cap = Math.max(cap, r.i[item] * 2);
        if (r.c && r.c[item]) cap = Math.max(cap, 1);
      }
      return cap > 0 && (t.buf[item] || 0) < cap;
    }
    default: return false;
  }
}
function insert(w, t, item, fromDir) {
  switch (t.kind) {
    case 'hub': w.give(item, 1); return;
    case 'trash': return;
    case 'belt': {
      const side = fromDir !== t.dir;
      t.items.push({ it: item, p: side ? 0.5 : 0, s: side });
      t.items.sort((a, b) => b.p - a.p);
      return;
    }
    case 'lift': t.q.push({ it: item, t: 0 }); return;
    case 'splitter': case 'filter': t.held = item; return;
    case 'bus_in': t.energy -= busCost(t.tier); w.give(item, 1); return;
    case 'machine': case 'generator': t.buf[item] = (t.buf[item] || 0) + 1; return;
  }
}
// push an item from (x,y,z) in direction dir
export function push(w, x, y, z, dir, item) {
  const [dx, dy] = DIRS[dir];
  const t = w.get(x + dx, y + dy, z);
  if (!t || !accepts(w, t, item, dir, z)) return false;
  insert(w, t, item, dir);
  return true;
}

// ------------------------------------------------------------ main step
export function step(w) {
  w.tick++;
  const L = w.getLists();
  if (w.powerDirty) buildNetworks(w, L);
  powerTick(w);
  for (const b of L.machines) if (w.buildings.has(b)) machineTick(w, b);
  for (const b of L.routers) routerTick(w, b);
  for (const b of L.lifts) liftTick(w, b);
  for (const b of L.belts) beltTick(w, b);
}

function beltTick(w, b) {
  const its = b.items;
  if (!its.length) return;
  for (let i = 0; i < its.length; i++) {
    const it = its[i];
    const limit = i === 0 ? 1 : its[i - 1].p - SPACING;
    const np = Math.min(limit, it.p + BELT_SPEED);
    if (np > it.p) it.p = np;
  }
  if (its[0].p >= 1 && push(w, b.x, b.y, b.z, b.dir, its[0].it)) its.shift();
}

function liftTick(w, b) {
  for (const q of b.q) if (q.t < LIFT_TICKS) q.t++;
  if (b.q.length && b.q[0].t >= LIFT_TICKS && push(w, b.x, b.y, b.outZ, b.dir, b.q[0].it)) b.q.shift();
}

function routerTick(w, b) {
  if (!b.held) return;
  if (b.kind === 'splitter') {
    const outs = [b.dir, (b.dir + 3) % 4, (b.dir + 1) % 4];
    for (let i = 0; i < 3; i++) {
      const k = (b.rr + i) % 3;
      if (push(w, b.x, b.y, b.z, outs[k], b.held)) { b.held = null; b.rr = (k + 1) % 3; return; }
    }
  } else {
    if (!b.item || b.held === b.item) { if (push(w, b.x, b.y, b.z, b.dir, b.held)) b.held = null; return; }
    const outs = [(b.dir + 3) % 4, (b.dir + 1) % 4];
    for (let i = 0; i < 2; i++) {
      const k = (b.rr + i) % 2;
      if (push(w, b.x, b.y, b.z, outs[k], b.held)) { b.held = null; b.rr = (k + 1) % 2; return; }
    }
  }
}

function machineTick(w, b) {
  switch (b.kind) {
    case 'drill': return drillTick(w, b);
    case 'bus_out': return exportTick(w, b);
    case 'bus_in': b.status = b.energy >= busCost(b.tier) ? 'work' : 'nopower'; return;
  }
  // output first
  for (let n = 0; n < 2 && b.out.length; n++) {
    if (push(w, b.x, b.y, b.z, b.dir, b.out[0])) b.out.shift(); else break;
  }
  if (!b.rec) {
    if (b.out.length >= OUT_MAX) { b.status = 'blocked'; return; }
    if (!tryStart(b)) { b.status = 'idle'; return; }
  }
  const r = b.rec;
  if (r.eut >= 0) {
    if (b.energy >= b.eutEff) { b.energy -= b.eutEff; b.prog++; b.status = 'work'; }
    else { b.status = 'nopower'; return; }
  } else {
    const gain = -r.eut, cap = devCap(b);
    if (b.energy + gain <= cap) { b.energy += gain; b.prog++; b.status = 'work'; }
    else { b.status = 'full'; return; }
  }
  if (b.prog >= b.ticksEff) {
    for (const [k, n] of Object.entries(r.o)) for (let i = 0; i < n; i++) b.out.push(k);
    b.rec = null;
    b.prog = 0;
    if (r.eut >= 0) w.stats.crafted = (w.stats.crafted || 0) + 1;
  }
}

function tryStart(b) {
  for (const r of recipeList(b)) {
    let ok = true;
    for (const k in r.i) if ((b.buf[k] || 0) < r.i[k]) { ok = false; break; }
    if (ok && r.c) for (const k in r.c) if ((b.buf[k] || 0) < r.c[k]) { ok = false; break; }
    if (!ok) continue;
    for (const k in r.i) { b.buf[k] -= r.i[k]; if (!b.buf[k]) delete b.buf[k]; }
    setRecipe(b, r);
    return true;
  }
  return false;
}

function drillTick(w, b) {
  if (b.out.length && push(w, b.x, b.y, b.z, b.dir, b.out[0])) b.out.shift();
  const res = w.resourceAt(b.x, b.y);
  if (!res || b.z !== 0) { b.status = 'idle'; return; }
  if (b.out.length >= 2) { b.status = 'blocked'; return; }
  if (b.tier >= 1) {
    const need = drillEut(b.tier);
    if (b.energy < need) { b.status = 'nopower'; return; }
    b.energy -= need;
  }
  b.status = 'work';
  if (++b.prog >= drillTicks(b.tier)) { b.prog = 0; b.out.push(res); }
}

function exportTick(w, b) {
  if (!b.item) { b.status = 'idle'; return; }
  const cost = busCost(b.tier);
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
  for (const c of L.cables) {
    if (netOf.has(c)) continue;
    const net = { id: nets.length, cables: [], gens: [], sinks: [], bats: [], trIn: [], trOut: [], vt: -1, supply: 0, demand: 0, maxTier: -1 };
    nets.push(net);
    const stack = [c];
    netOf.set(c, net);
    while (stack.length) {
      const cur = stack.pop();
      net.cables.push(cur);
      for (const [dx, dy, dz] of D6) {
        const n = w.get(cur.x + dx, cur.y + dy, cur.z + dz);
        if (n && n.kind === 'cable' && !netOf.has(n)) { netOf.set(n, net); stack.push(n); }
      }
    }
  }
  for (const p of L.power) {
    p.nets = [];
    for (let i = 0; i < 6; i++) {
      const [dx, dy, dz] = D6[i];
      const n = w.get(p.x + dx, p.y + dy, p.z + dz);
      if (!n || n.kind !== 'cable') continue;
      const net = netOf.get(n);
      let role;
      if (p.kind === 'generator') role = 'gens';
      else if (p.kind === 'battery') role = 'bats';
      else if (p.kind === 'transformer') role = (i === p.dir) ? 'trOut' : 'trIn';
      else role = 'sinks';
      if (!net[role].includes(p)) net[role].push(p);
      if (!p.nets.includes(net)) p.nets.push(net);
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
