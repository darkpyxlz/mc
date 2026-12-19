// Quest book: a guided path through the tiers. Each quest asks for items delivered to the Hub or buildings
// placed, ticks itself off, and stays done once done. Pure logic (no DOM), so it can be tested headlessly.
import { ITEMS, BT, TIER_IDS, NT, HULL, CIRCUIT, GENERATORS, COILS, MATS } from './data.js';

const Q = [];
const q = (tier, id, title, text, goal) => Q.push({ tier, id, title, text, goal });
const name = id => (ITEMS[id] ? ITEMS[id].name : BT[id] ? BT[id].name : id);

// ---- ULV: getting started
q(0, 'drill', 'Dig in', 'Put a Drill on an ore deposit on the ground layer and point it at a belt that runs into the Hub. ULV drills need no power.', { build: { drill: 1 } });
q(0, 'boiler', 'Let there be power', 'Belt coal into a Coal Boiler and lay ULV cable from it to your machines. Machines that touch the boiler, or sit under a cable on the layer above, are powered too.', { build: { coal_boiler: 1 } });
q(0, 'ingots', 'First smelt', 'Run copper ore through an Electric Furnace and send the ingots to the Hub.', { have: { copper_ingot: 16 } });
q(0, 'bronze', 'Bronze age', 'An Alloy Smelter makes bronze from 3 copper and 1 tin. Feed it both and stock up.', { have: { bronze_ingot: 24 } });
q(0, 'plates', 'Hammer time', 'Forge Hammers flatten ingots into plates. Bronze plates pay for most ULV machines.', { have: { bronze_plate: 32 } });
q(0, 'redalloy', 'Red alloy wiring', 'Macerate redstone ore, alloy it with copper and draw it into wire in a Wiremill. It is the ULV cable.', { have: { red_alloy_wire: 32 } });
q(0, 'hull0', 'Make your own hulls', 'An Assembler turns 8 bronze plates and 2 red alloy wire into a ULV Machine Hull, the base of every ULV machine.', { have: { hull_ulv: 4 } });
q(0, 'steel', 'Steel', 'The Primitive Blast Furnace needs no power: feed it iron ingots and coal. Steel is the metal of LV.', { have: { steel_ingot: 32 } });
q(0, 'tube', 'Vacuum tubes', 'Glass from sand, copper wire and red alloy wire make Vacuum Tubes: the ULV circuit.', { have: { vacuum_tube: 4 } });
// ---- LV
q(1, 'rubber', 'Rubber', 'Extract rubber logs into raw rubber, then compress it into sheets. Every LV cable is insulated with it.', { have: { rubber_sheet: 16 } });
q(1, 'tincable', 'Tin cable', 'Assemble tin wire with rubber sheets. This is the LV cable, and LV parts need lots of it.', { have: { tin_cable: 16 } });
q(1, 'circuit1', 'Electronic Circuit', 'Resin board, two resistors, a vacuum tube and tin wire. The first real circuit, needed by every LV machine.', { have: { electronic_circuit: 4 } });
q(1, 'motor1', 'Motors', 'LV motors need steel rods, an iron magnet (lathe, then polarizer), tin wire and cable. Most LV parts start with one.', { have: { motor_lv: 4 } });
q(1, 'parts1', 'Moving parts', 'Pistons, conveyor modules and robot arms. Check a machine\'s cost in the hotbar to see which ones it needs.', { have: { piston_lv: 2, conveyor_lv: 2, robot_arm_lv: 1 } });
q(1, 'hull1', 'LV hull', 'Steel plates and tin cable. Owning an LV hull unlocks MV machines.', { have: { hull_lv: 1 } });
q(1, 'pump', 'Water', 'Put a Pump on a water deposit and run pipes from it. Pipes touching the Hub fill its storage.', { build: { fluid_pump: 1 } });
q(1, 'turbine', 'Steam power', 'A Steam Turbine burns coal with water for 32 EU/t: LV power. Pipe water to it and belt in coal.', { build: { steam_turbine: 1 } });
q(1, 'export', 'Hub logistics', 'An Export Bus pulls any item out of the Hub wirelessly. Feeding machines straight from storage beats long belt lines.', { build: { export_bus: 1 } });
q(1, 'ebf', 'Electric Blast Furnace', 'Build the controller on layer 1 to 3, click it, and use "Build missing blocks" for its casings and cupronickel coils.', { formed: 1 });
q(1, 'alu', 'Aluminium', 'The EBF at 1,800 K melts aluminium dust (from bauxite, far from the Hub) into ingots. Aluminium is the metal of MV.', { have: { aluminium_ingot: 16 } });

// ---- MV and up: power, hull, circuit, a working assembler, and the next coil
for (let t = 2; t < NT; t++) {
  const T = TIER_IDS[t], gen = GENERATORS[t] && GENERATORS[t][0];
  if (gen) q(t, 'gen' + t, `${T} power`, `Build a ${name(gen)}: ${T} generators run every ${T} machine without transformers.`, { build: { [gen]: 1 } });
  q(t, 'circ' + t, name(CIRCUIT[t]), `Make the ${T} circuit. Look it up in the Codex (C) to see its whole recipe chain.`, { have: { [CIRCUIT[t]]: 4 } });
  q(t, 'hull' + t, `${T} hull`, t + 1 < NT ? `An ${T} Machine Hull unlocks ${TIER_IDS[t + 1]} machines.` : 'The last hull. Everything is unlocked.', { have: { [HULL[t]]: 1 } });
  q(t, 'asm' + t, `${T} assembly line`, `Build an ${T} Assembler: higher tiers run lower recipes faster (overclocking).`, { build: { assembler: 1 }, minTier: t });
  if (t < COILS.length && COILS[t]) {
    const c = COILS[t], m = MATS[c.mat] ? MATS[c.mat].name : c.mat;
    q(t, 'coil' + t, `${m} coils`, `Upgrade an EBF's ring to ${m} coils for ${c.heat.toLocaleString('en')} K. The furnace is as hot as its coolest coil.`, { build: { coil: 8 }, minTier: t });
  }
}
export const QUESTS = Q;
export const QUEST_TIERS = [...new Set(Q.map(x => x.tier))];

// progress of one quest in [0, 1], with a short "3/16" description
export function progress(w, quest) {
  const g = quest.goal, parts = [];
  if (g.have) for (const [id, n] of Object.entries(g.have)) parts.push([Math.min(n, Math.floor((w.made && w.made[id]) || 0)), n, name(id)]);
  if (g.build) for (const [type, n] of Object.entries(g.build)) {
    let c = 0; for (const b of w.buildings) if (b.type === type && b.tier >= (g.minTier || 0)) c++;
    parts.push([Math.min(c, n), n, (g.minTier ? TIER_IDS[g.minTier] + ' ' : '') + name(type)]);
  }
  if (g.formed) { let c = 0; for (const b of w.buildings) if (b.type === 'ebf' && b.formed) c++; parts.push([Math.min(c, g.formed), g.formed, 'formed Electric Blast Furnace']); }
  const frac = parts.reduce((a, [h, n]) => a + h / n, 0) / parts.length;
  return { frac, parts };
}
// tick off finished quests; returns the newly finished ones
export function updateQuests(w, done) {
  const fresh = [];
  for (const x of Q) if (!done.has(x.id) && progress(w, x).frac >= 1) { done.add(x.id); fresh.push(x); }
  return fresh;
}
export const nextQuest = done => Q.find(x => !done.has(x.id)) || null;
