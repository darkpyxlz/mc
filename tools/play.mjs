import { w, makeBus, addMachine, addDrill, run, say, report, mile, bridge, maxTier, built, T } from './playbot.mjs';
import { BT, ITEMS, HULL, TIER_IDS } from '../src/data.js';
const t0 = Date.now();
say(`new game, seed ${w.seed}`);
// --- build queue: each job runs once the Hub can pay for it
const queue = [];
const job = (name, f) => queue.push({ name, f, tries: 0 });
const M = (bus, type, out, tier = 0) => job(`${type} ${out || ''}`, () => addMachine(bus, type, tier, out, 0, 1e9, type === 'coal_boiler' ? 'coal_boiler' : undefined));
const Dr = (bus, res) => job(`drill ${res}`, () => addDrill(bus, res));
function work() { while (queue.length) { const j = queue[0]; if (j.f()) { queue.shift(); continue; } j.tries++; break; } }

// lay out every bus first, so drill belts never cut through a future bus
const N = makeBus('north', [0, -1], 1, 12);
const S = makeBus('south', [0, 1], 3, 13);
// Phase 1: ULV basics
const W = makeBus('west', [-1, 0], 0, 5);
for (const [t, o] of [['coal_boiler', 'coal'], ['furnace', 'iron_ingot'], ['blast_furnace', 'steel_ingot'], ['forge_hammer', 'iron_plate'], ['forge_hammer', 'steel_plate']]) M(W, t, o);
const E = makeBus('east', [1, 0], 2, 9);
for (const [t, o] of [['coal_boiler', 'coal'], ['coal_boiler', 'coal'], ['furnace', 'copper_ingot'], ['furnace', 'copper_ingot'], ['furnace', 'tin_ingot'], ['macerator', 'redstone'],
  ['alloy_smelter', 'bronze_ingot'], ['alloy_smelter', 'red_alloy_ingot'], ['forge_hammer', 'bronze_plate'], ['wiremill', 'red_alloy_wire'], ['assembler', 'hull_ulv']]) M(E, t, o);
for (const r of ['coal', 'iron_ore']) Dr(W, r);
for (const r of ['coal', 'copper_ore', 'copper_ore', 'tin_ore', 'redstone_ore']) Dr(E, r);
work();
// Phase 2: LV parts. North bus = electronics, south bus = mechanical; the north bus bridges into the south one.
job('bridge', () => bridge(N, S));
for (const [t, o] of [['coal_boiler', 'coal'], ['coal_boiler', 'coal'], ['extractor', 'raw_rubber'], ['macerator', 'wood_pulp'], ['macerator', 'coal_dust'], ['macerator', 'redstone'],
  ['furnace', 'copper_ingot'], ['furnace', 'copper_ingot'], ['furnace', 'tin_ingot'], ['furnace', 'glass'], ['alloy_smelter', 'red_alloy_ingot'], ['compressor', 'rubber_sheet'],
  ['forge_hammer', 'copper_plate'], ['wiremill', 'copper_wire'], ['wiremill', 'tin_wire'], ['wiremill', 'red_alloy_wire'],
  ['assembler', 'resin_board'], ['assembler', 'resistor'], ['assembler', 'vacuum_tube'], ['assembler', 'tin_cable'], ['assembler', 'electronic_circuit'], ['coal_boiler', 'coal']]) M(N, t, o);
for (const r of ['coal', 'rubber_log', 'copper_ore', 'copper_ore', 'tin_ore', 'sand', 'redstone_ore']) Dr(N, r);
for (const [t, o] of [['coal_boiler', 'coal'], ['coal_boiler', 'coal'], ['furnace', 'iron_ingot'], ['furnace', 'iron_ingot'], ['blast_furnace', 'steel_ingot'], ['blast_furnace', 'steel_ingot'],
  ['blast_furnace', 'steel_ingot'], ['blast_furnace', 'steel_ingot'], ['blast_furnace', 'steel_ingot'], ['furnace', 'tin_ingot'], ['extractor', 'raw_rubber'], ['compressor', 'rubber_sheet'], ['lathe', 'steel_rod'], ['forge_hammer', 'steel_plate'], ['lathe', 'iron_rod'],
  ['polarizer', 'iron_magnet'], ['wiremill', 'tin_wire'], ['assembler', 'tin_cable'], ['assembler', 'motor_lv'], ['assembler', 'piston_lv'], ['assembler', 'conveyor_lv'],
  ['assembler', 'robot_arm_lv'], ['assembler', 'hull_lv'], ['coal_boiler', 'coal']]) M(S, t, o);
for (const r of ['coal', 'coal', 'iron_ore', 'iron_ore', 'tin_ore', 'rubber_log']) Dr(S, r);

const goals = [['hull_ulv', 'ULV hull'], ['electronic_circuit', 'first Electronic Circuit'], ['motor_lv', 'first LV Motor'], ['robot_arm_lv', 'first LV Robot Arm'], ['conveyor_lv', 'first LV Conveyor'], ['hull_lv', 'first LV Machine Hull (MV unlocked)']];
let lastQ = -1;
for (let min = 1; min <= (+process.env.MINUTES || 480); min++) {
  run(60); work();
  for (const [id, t] of goals) mile(id, t);
  if (queue.length !== lastQ && queue.length && queue[0].tries > 0 && queue[0].tries % 30 === 1) say(`  waiting to afford: ${queue[0].name} (${queue.length} jobs queued)`);
  if (min % 60 === 0) report();
  if (!queue.length && w.count('hull_lv') >= 1 && w.count('robot_arm_lv') >= 2) { say('phase 2 done'); break; }
}
report();
console.log('queue left:', queue.map(j => j.name).join(' | '));
console.log('real seconds', (Date.now() - t0) / 1000);
import { writeFileSync } from 'node:fs';
writeFileSync(process.env.SAVE || 'playthrough.save.json', w.serialize({}));
writeFileSync(process.env.LOG || 'playthrough.log', (await import('./playbot.mjs')).log.join('\n'));
