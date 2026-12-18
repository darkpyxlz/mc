// Writes GUIDEBOOK.md: what to stockpile at each tier, computed from the game's own data.
// Run: node tools/guidebook.mjs
import { writeFileSync } from 'node:fs';
import * as D from '../src/data.js';
const { RECIPES, ITEMS, BT, buildCost, tierRange, TIER_IDS, HULL, CIRCUIT, CABLE_ITEM, PLATE, isFluid, GENERATORS, RES, RESOURCES, COILS, V } = D;

// cheapest way to make each item: lowest-tier recipe, fewest outputs
const best = {};
for (const r of RECIPES) for (const [o, n] of Object.entries(r.o)) {
  if (r.i[o]) continue;
  const score = r.tier * 100 + Object.keys(r.o).length, cur = best[o];
  if (!cur || score < cur.score) best[o] = { r, n, score };
}
function expand(need, out = {}, stack = new Set()) {
  for (const [id, n] of Object.entries(need)) {
    const b = best[id];
    if (RES[id] || !b || stack.has(id)) { out[id] = (out[id] || 0) + n; continue; }
    stack.add(id);
    const sub = {}; for (const [i, c] of Object.entries(b.r.i)) sub[i] = c * n / b.n;
    expand(sub, out, stack); stack.delete(id);
  }
  return out;
}
const add = (a, b, m = 1) => { for (const [k, v] of Object.entries(b)) a[k] = (a[k] || 0) + v * m; return a; };
const nm = id => (ITEMS[id] ? ITEMS[id].name : BT[id] ? BT[id].name : id);
const big = n => n >= 1e9 ? (n / 1e9).toFixed(1) + 'B' : n >= 1e6 ? (n / 1e6).toFixed(n >= 1e7 ? 0 : 1) + 'M' : n >= 1e4 ? Math.round(n / 1e3) + 'k' : Math.ceil(n).toLocaleString('en');
const amt = (k, v) => isFluid(k) ? `${big(v)} L` : big(v);
const list = o => Object.entries(o).filter(([, v]) => v > 0.05).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${amt(k, v)} ${nm(k)}`).join(', ') || '—';
const table = o => Object.entries(o).filter(([, v]) => v > 0.05).sort((a, b) => b[1] - a[1]).map(([k, v]) => `| ${nm(k)} | ${amt(k, v)} | ${amt(k, Math.ceil(v * 1.5))} |`).join('\n');
const machinesAt = t => Object.keys(BT).filter(k => { const d = BT[k]; if (!['machine', 'drill', 'pump'].includes(d.kind)) return false; const [a, b] = tierRange(k); return a <= t && b >= t; });
const newAt = t => machinesAt(t).filter(k => tierRange(k)[0] === t);
const ebfCost = c => add({ steel_plate: 18 * 4 }, buildCost('coil', c), 8);

let md = `# Gregfactory guidebook: what to stockpile at each tier

Every building is paid for from Hub storage, so progress is a cycle:
**mine raw ore → turn it into plates, wire, circuits and hulls → store them in the Hub → spend them on the next tier's machines.**

This guide lists, for each voltage tier, what one machine costs, what the tier's key parts cost in raw ore, and how much ore to mine to rebuild your factory at that tier. All numbers are computed from the game's own recipes (\`node tools/guidebook.mjs\` regenerates this file), using the cheapest recipe for each part.

How to read the tables:
- **Raw ore for a full set** is one of every machine available at that tier plus two generators. You rarely need *every* machine, but it's a reliable target.
- **Stockpile** adds 50% on top: you'll lose some to byproducts, rebuilds and more drills.
- Raw counts are pieces of ore, logs or sand, before any doubling from macerating ore first. Fluids are in litres.
- Some ores only appear far from the Hub (see the table below). Lay long belts, or put an Import Bus next to the drills out there to send the ore home wirelessly.

## Where the ores are

| Ore | Found |
|---|---|
${RESOURCES.map(r => `| ${r.name} | ${r.dist ? `${r.dist}+ tiles from the Hub` : 'near the Hub'} |`).join('\n')}

`;

for (let t = 0; t < TIER_IDS.length; t++) {
  const id = TIER_IDS[t];
  const gen = GENERATORS[t] && GENERATORS[t][0];
  const set = {};
  for (const k of machinesAt(t)) add(set, buildCost(k, t));
  if (gen) add(set, buildCost(gen, t), 2);
  const raw = expand(set);
  const mac = buildCost(t ? 'assembler' : 'macerator', t);
  const neu = newAt(t);
  md += `## ${id} (${big(V[t])} EU/t)\n\n`;
  if (t === 0) md += `You start here. The starter kit already pays for your first machines (see below), so the goal is to set up steady copper, tin, iron, coal and redstone lines and start making **bronze plates**, **red alloy wire** and **ULV hulls**.\n\n`;
  md += `**Key parts, each in raw ore:**\n`;
  for (const p of [HULL[t], CIRCUIT[t], CABLE_ITEM[t], PLATE[t]]) md += `- 1 ${nm(p)} = ${list(expand({ [p]: 1 }))}\n`;
  md += `\n**One typical ${t ? 'Assembler' : 'Macerator'}:** ${list(mac)}, or in raw ore: ${list(expand(mac))}.\n`;
  if (gen) md += `\n**Power: ${nm(gen)}** (${big(V[t])} EU/t): ${list(buildCost(gen, t))}.\n`;
  if (neu.length) md += `\n**New at this tier:** ${neu.map(nm).join(', ')}.\n`;
  if (t >= 1 && t < COILS.length) {
    const c = COILS[t];
    md += `\n**Electric Blast Furnace with ${D.MATS[c.mat] ? D.MATS[c.mat].name : nm(c.mat)} coils (${c.heat.toLocaleString('en')} K):** structure = ${list(ebfCost(t))}; raw ${list(expand(ebfCost(t)))}. Plus the controller itself.\n`;
  }
  md += `\n**Raw ore for a full set of ${machinesAt(t).length} machines + 2 generators:**\n\n| Resource | Needed | Stockpile |\n|---|---|---|\n${table(raw)}\n\n`;
  if (t + 1 < TIER_IDS.length) md += `**To reach ${TIER_IDS[t + 1]}:** make the ${nm(HULL[t + 1])} and ${nm(CIRCUIT[t + 1])}. Their recipes need: ${[...new Set([HULL[t + 1], CIRCUIT[t + 1]].map(p => best[p] && `${nm(best[p].r.m)} (${TIER_IDS[best[p].r.tier]})`).filter(Boolean))].join(', ')}.\n\n`;
}
md += `## Tips\n\n- Upgrade drills first: each tier halves the time per ore, and everything else is limited by ore.\n- Build one power line per tier and step it down with Transformers rather than running many generator types.\n- Use Export Buses to feed machines straight from the Hub, so you don't have to belt every intermediate part around.\n- Keep about 2× the hull and circuit counts you expect to need; they're the bottleneck every tier.\n`;
writeFileSync(new URL('../GUIDEBOOK.md', import.meta.url), md);
console.log('wrote GUIDEBOOK.md', md.length, 'chars');
