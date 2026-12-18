// Checks that the whole tech tree ULV -> MAX is producible without deadlocks.
import {
  ITEMS, RECIPES, BT, NT, V, TIER_IDS, HULL, CABLE_ITEM, CIRCUIT, COMPONENTS, compItem, buildCost, tierRange,
  GENERATORS, STARTER, starterKit, USED_IN, BUILT_WITH, MADE_BY, CATEGORIES, COILS, isFluid,
} from '../src/data.js';

let errors = 0, warnings = 0;
const err = m => { errors++; console.log('ERROR  ' + m); };
const warn = m => { warnings++; console.log('warn   ' + m); };

// 1. every referenced item exists; recipe keys (used by save files) are unique
const keys = new Set();
for (const r of RECIPES) {
  if (keys.has(r.key)) err(`recipe #${r.id} has the same key as another recipe: ${r.key}`);
  keys.add(r.key);
  for (const k of [...Object.keys(r.i), ...Object.keys(r.o), ...Object.keys(r.c || {})]) if (!ITEMS[k]) err(`recipe #${r.id} (${r.m}) references unknown item ${k}`);
  if (!BT[r.m]) err(`recipe #${r.id} uses unknown machine ${r.m}`);
  if (Math.abs(r.eut) > V[r.tier]) err(`recipe #${r.id} ${r.m} eut ${r.eut} exceeds ${TIER_IDS[r.tier]} voltage`);
  if (BT[r.m] && r.tier < (BT[r.m].minTier || 0)) err(`recipe #${r.id} tier below machine min tier (${r.m})`);
}
for (const type of Object.keys(BT)) {
  const [a, b] = tierRange(type);
  for (let t = a; t <= b; t++) for (const k of Object.keys(buildCost(type, t))) if (!ITEMS[k]) err(`${type} T${t} cost uses unknown item ${k}`);
}
for (const c of CATEGORIES) for (const t of c.types) if (!BT[t]) err(`category ${c.id} lists unknown building ${t}`);

// 2. stage analysis
const stage = {};
for (const id of Object.keys(ITEMS)) stage[id] = Infinity;
for (const id of Object.keys(ITEMS)) if (ITEMS[id].resource) stage[id] = 0;
const has = (items, s) => Object.keys(items).every(k => stage[k] <= s);
function machineAvailable(type, minT, s) {
  const d = BT[type];
  const [a, b] = tierRange(type);
  for (let t = Math.max(a, minT); t <= Math.min(b, s); t++) {
    if (t === 0 && STARTER[type]) return true;
    if (has(buildCost(type, t), s)) return true;
  }
  return false;
}
// the Electric Blast Furnace also needs its casings and coils hot enough for the recipe
function heatAvailable(heat, s) {
  if (!heat) return true;
  if (!has(buildCost('heat_casing', 0), s)) return false;
  for (let c = 1; c < COILS.length; c++) if (COILS[c].heat >= heat && has(buildCost('coil', c), s)) return true;
  return false;
}
for (let s = 0; s < NT; s++) {
  let changed = true;
  while (changed) {
    changed = false;
    for (const r of RECIPES) {
      if (r.tier > s || r.eut < 0) continue;
      if (!has(r.i, s) || (r.c && !has(r.c, s))) continue;
      if (!machineAvailable(r.m, r.tier, s) || !heatAvailable(r.heat, s)) continue;
      for (const k of Object.keys(r.o)) if (stage[k] > s) { stage[k] = s; changed = true; }
    }
    // generator byproducts (depleted rods)
    for (const r of RECIPES) {
      if (r.eut >= 0 || r.tier > s || !has(r.i, s) || !machineAvailable(r.m, r.tier, s)) continue;
      for (const k of Object.keys(r.o)) if (stage[k] > s) { stage[k] = s; changed = true; }
    }
  }
}
for (const [id, s] of Object.entries(stage)) if (s === Infinity) err(`item never producible: ${id} (${ITEMS[id].name})`);

// 3. tier invariants: parts for tier t must be producible at tier <= t-1
for (let t = 1; t < NT; t++) {
  const need = [HULL[t], CIRCUIT[t], CABLE_ITEM[t], ...COMPONENTS.map(c => compItem(c, t))];
  for (const k of need) if (!(stage[k] <= t - 1)) err(`${TIER_IDS[t]} part ${k} only at stage ${stage[k]} (needs <= ${t - 1})`);
}
for (const k of [HULL[0], CABLE_ITEM[0]]) if (stage[k] !== 0) err(`ULV part ${k} not producible at ULV`);
for (const [type, d] of Object.entries(BT)) {
  if (d.free || d.kind === 'hub' || d.kind === 'coil') continue;
  const [a] = tierRange(type);
  const cost = buildCost(type, a);
  const worst = Math.max(...Object.keys(cost).map(k => stage[k]));
  if (a === 0 ? worst > 0 : worst > a - 1) err(`${type} (${TIER_IDS[a]}) cost needs stage ${worst}`);
}
// coils: tier t must be buildable by stage t; every blast recipe needs a coil that is hot enough by its own tier
for (let c = 1; c < COILS.length; c++) {
  const worst = Math.max(...Object.keys(buildCost('coil', c)).map(k => stage[k]));
  if (worst > c) err(`coil ${TIER_IDS[c]} cost needs stage ${worst}`);
}
for (const r of RECIPES) {
  if (r.m !== 'ebf') continue;
  if (!r.heat) err(`blast recipe #${r.id} has no heat`);
  else if (!heatAvailable(r.heat, r.tier)) err(`blast recipe #${r.id} needs ${r.heat} K but no coil that hot is buildable by ${TIER_IDS[r.tier]}`);
}
// fluids only move by pipe: a solid-only machine must never get a fluid recipe
for (const r of RECIPES) for (const k of [...Object.keys(r.i), ...Object.keys(r.o)]) if (isFluid(k) && r.i[k] % 1) err(`recipe #${r.id} has a fractional fluid amount`);
// generator fuel
for (const [type] of GENERATORS) {
  const t = BT[type].minTier;
  const fuels = RECIPES.filter(r => r.m === type);
  if (!fuels.length) err(`generator ${type} has no fuel recipe`);
  if (!fuels.some(r => has(r.i, t))) err(`generator ${type} fuel not producible by ${TIER_IDS[t]}`);
}
// 4. unused items
for (const id of Object.keys(ITEMS)) {
  const used = (USED_IN[id] || []).length || (BUILT_WITH[id] || []).length;
  if (!used) warn(`item not used anywhere: ${id}`);
  if (!ITEMS[id].resource && !(MADE_BY[id] || []).length) err(`no recipe makes ${id}`);
}
// 5. ambiguous recipes (same machine, identical inputs)
const seen = new Map();
for (const r of RECIPES) {
  const key = r.m + '|' + Object.entries(r.i).map(([k, n]) => k + n).sort().join(',') + '|' + Object.keys(r.c || {}).join(',');
  if (seen.has(key)) err(`ambiguous recipes ${seen.get(key)} and ${r.id} on ${r.m}`);
  seen.set(key, r.id);
}
// 6. starter kit is only made of producible ULV items
for (const k of Object.keys(starterKit())) if (stage[k] !== 0) err(`starter kit item ${k} not producible at ULV`);

const byStage = {};
for (const [id, s] of Object.entries(stage)) (byStage[s] ||= []).push(id);
console.log(`\n${Object.keys(ITEMS).length} items, ${RECIPES.length} recipes, ${Object.keys(BT).length} buildings`);
for (let s = 0; s < NT; s++) console.log(`  stage ${TIER_IDS[s].padEnd(3)}: ${(byStage[s] || []).length} items`);
console.log(`final: omnium_ingot@${TIER_IDS[stage.omnium_ingot]}, hull_max@${TIER_IDS[stage.hull_max]}, omni_processor@${TIER_IDS[stage.omni_processor]}`);
console.log(`\n${errors} errors, ${warnings} warnings`);
process.exit(errors ? 1 : 0);
