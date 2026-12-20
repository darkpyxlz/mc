// Game content: voltage tiers, items, recipes, buildings. Pure data, no DOM.

export const TIER_IDS = ['ULV', 'LV', 'MV', 'HV', 'EV', 'IV', 'LuV', 'ZPM', 'UV', 'UHV', 'UEV', 'UIV', 'UXV', 'OpV', 'MAX'];
export const NT = TIER_IDS.length;
export const TI = Object.fromEntries(TIER_IDS.map((id, i) => [id, i]));
export const V = TIER_IDS.map((_, i) => 8 * 4 ** i);
// text/badge colour per tier
export const TIER_COLORS = ['#8c8c8c', '#d0d0d0', '#55d6e0', '#f2a93b', '#b06ae0', '#5070f0', '#ee82ee', '#ff5555', '#2ac0c0', '#c03030',
  '#60e060', '#30a030', '#f0e640', '#6080ff', '#ff4040'];
const tl = i => TIER_IDS[i].toLowerCase();

export function fmt(n) {
  const a = Math.abs(n);
  if (a >= 1e12) return (n / 1e12).toFixed(a >= 1e13 ? 0 : 1) + 'T';
  if (a >= 1e9) return (n / 1e9).toFixed(a >= 1e10 ? 0 : 1) + 'G';
  if (a >= 1e6) return (n / 1e6).toFixed(a >= 1e7 ? 0 : 1) + 'M';
  if (a >= 1e4) return (n / 1e3).toFixed(0) + 'k';
  if (a >= 1e3) return (n / 1e3).toFixed(1) + 'k';
  return String(Math.round(n));
}

// ------------------------------------------------------------------ items
export const ITEMS = {};
function addItem(id, name, color, shape, extra = {}) {
  if (ITEMS[id]) throw new Error('duplicate item ' + id);
  ITEMS[id] = { id, name, color, shape, ...extra };
}

// resources found on the ground (layer 0). dist = minimum distance from the hub where patches spawn
export const RESOURCES = [
  { id: 'coal', name: 'Coal', color: '#2e2e34', shape: 'lump', tex: 'ore', dist: 0, w: 10 },
  { id: 'iron_ore', name: 'Iron Ore', color: '#d8a88a', shape: 'ore', tex: 'ore', dist: 0, w: 10 },
  { id: 'copper_ore', name: 'Copper Ore', color: '#e5813e', shape: 'ore', tex: 'ore', dist: 0, w: 9 },
  { id: 'tin_ore', name: 'Cassiterite', color: '#e8ecf4', shape: 'ore', tex: 'ore', dist: 0, w: 7 },
  { id: 'sand', name: 'Sand', color: '#e6d59a', shape: 'block', tex: 'sand', dist: 0, w: 6 },
  { id: 'redstone_ore', name: 'Redstone Ore', color: '#e02a2a', shape: 'ore', tex: 'ore', dist: 0, w: 5 },
  { id: 'rubber_log', name: 'Rubber Log', color: '#7a5a35', shape: 'block', tex: 'log', dist: 0, w: 5 },
  { id: 'water', name: 'Water', color: '#3a78e0', shape: 'drop', tex: 'water', dist: 0, w: 4, fluid: true },
  { id: 'salt_ore', name: 'Rock Salt', color: '#f4f0ea', shape: 'ore', tex: 'ore', dist: 24, w: 5 },
  { id: 'galena_ore', name: 'Galena', color: '#8a7fb0', shape: 'ore', tex: 'ore', dist: 24, w: 4 },
  { id: 'bauxite_ore', name: 'Bauxite', color: '#c8603a', shape: 'ore', tex: 'ore', dist: 24, w: 6 },
  { id: 'pentlandite_ore', name: 'Pentlandite', color: '#c8b45a', shape: 'ore', tex: 'ore', dist: 30, w: 5 },
  { id: 'chromite_ore', name: 'Chromite', color: '#7a3a4a', shape: 'ore', tex: 'ore', dist: 30, w: 5 },
  { id: 'gold_ore', name: 'Gold Ore', color: '#f8d838', shape: 'ore', tex: 'ore', dist: 30, w: 4 },
  { id: 'crude_oil', name: 'Crude Oil', color: '#1c1a22', shape: 'drop', tex: 'oil', dist: 30, w: 5, fluid: true },
  { id: 'rutile_ore', name: 'Rutile', color: '#c07048', shape: 'ore', tex: 'ore', dist: 55, w: 5 },
  { id: 'scheelite_ore', name: 'Scheelite', color: '#e0c08a', shape: 'ore', tex: 'ore', dist: 55, w: 4 },
  { id: 'monazite_ore', name: 'Monazite', color: '#4f9a62', shape: 'ore', tex: 'ore', dist: 55, w: 4 },
  { id: 'sheldonite_ore', name: 'Sheldonite', color: '#e4e4b4', shape: 'ore', tex: 'ore', dist: 85, w: 4 },
  { id: 'uraninite_ore', name: 'Uraninite', color: '#40c040', shape: 'ore', tex: 'ore', dist: 85, w: 3 },
  { id: 'vanadium_magnetite_ore', name: 'Vanadium Magnetite', color: '#40406a', shape: 'ore', tex: 'ore', dist: 85, w: 3 },
  { id: 'barite_ore', name: 'Barite', color: '#ece8d8', shape: 'ore', tex: 'ore', dist: 85, w: 3 },
  { id: 'naquadah_ore', name: 'Naquadah Ore', color: '#1e5a2a', shape: 'ore', tex: 'ore', dist: 120, w: 3 },
];
export const RES = Object.fromEntries(RESOURCES.map(r => [r.id, r]));
for (const r of RESOURCES) addItem(r.id, r.name, r.color, r.shape, { tex: r.tex, resource: true, fluid: !!r.fluid });

// metals & materials: generate the forms we need
const FORM_NAME = {
  dust: n => `${n} Dust`, ingot: n => `${n} Ingot`, hot: n => `Hot ${n} Ingot`, plate: n => `${n} Plate`,
  rod: n => `${n} Rod`, magnet: n => `Magnetic ${n} Rod`, wire: n => `${n} Wire`, cable: n => `${n} Cable`,
};
export const MATS = {};
function mat(id, name, color, forms) {
  MATS[id] = { id, name, color };
  for (const f of forms) addItem(`${id}_${f}`, FORM_NAME[f](name), color, f, { mat: id });
}
mat('iron', 'Iron', '#cfcfd8', ['dust', 'ingot', 'plate', 'rod', 'magnet']);
mat('copper', 'Copper', '#ec8a44', ['dust', 'ingot', 'plate', 'wire', 'cable']);
mat('tin', 'Tin', '#eceff6', ['dust', 'ingot', 'wire', 'cable']);
mat('bronze', 'Bronze', '#e0a444', ['ingot', 'plate']);
mat('red_alloy', 'Red Alloy', '#d83434', ['ingot', 'wire']);
mat('steel', 'Steel', '#8a909c', ['dust', 'ingot', 'plate', 'rod', 'magnet']);
mat('lead', 'Lead', '#7a70a0', ['dust', 'ingot', 'plate']);
mat('gold', 'Gold', '#fad43c', ['dust', 'ingot', 'plate', 'wire', 'cable']);
mat('nickel', 'Nickel', '#d2d2a0', ['dust']);
mat('chrome', 'Chrome', '#f0d4e6', ['dust']);
mat('cupronickel', 'Cupronickel', '#e3b07a', ['ingot', 'wire']);
mat('kanthal', 'Kanthal', '#c8d8a0', ['dust', 'ingot', 'wire']);
mat('nichrome', 'Nichrome', '#dcc8dc', ['dust', 'ingot', 'wire']);
mat('aluminium', 'Aluminium', '#a8d8f8', ['dust', 'ingot', 'plate', 'rod', 'wire', 'cable']);
mat('stainless_steel', 'Stainless Steel', '#d4dcec', ['dust', 'ingot', 'plate', 'rod']);
mat('titanium', 'Titanium', '#dcaee6', ['hot', 'ingot', 'plate', 'rod']);
mat('neodymium', 'Neodymium', '#a2a2b2', ['dust', 'ingot', 'rod', 'magnet']);
mat('samarium', 'Samarium', '#dada98', ['dust', 'ingot', 'rod', 'magnet']);
mat('tungsten', 'Tungsten', '#45454f', ['dust']);
mat('tungstensteel', 'Tungstensteel', '#5c5c84', ['dust', 'hot', 'ingot', 'plate', 'rod', 'wire']);
mat('platinum', 'Platinum', '#f4f4cc', ['dust', 'ingot', 'plate', 'wire', 'cable']);
mat('palladium', 'Palladium', '#c8c8a8', ['dust']);
mat('rhodium', 'Rhodium', '#eabccc', ['dust']);
mat('iridium', 'Iridium', '#eeeefa', ['dust', 'ingot', 'wire', 'cable']);
mat('rhodium_plated_palladium', 'Rhodium-Plated Palladium', '#e6aac6', ['dust', 'hot', 'ingot', 'plate', 'rod']);
mat('naquadah', 'Naquadah', '#2f5236', ['dust']);
mat('enriched_naquadah', 'Enriched Naquadah', '#3e8a4a', ['dust']);
mat('naquadria', 'Naquadria', '#1c2e1c', ['dust']);
mat('naquadah_alloy', 'Naquadah Alloy', '#2c402e', ['dust', 'hot', 'ingot', 'plate', 'rod', 'wire']);
mat('vanadium', 'Vanadium', '#62627a', ['dust']);
mat('gallium', 'Gallium', '#dce4f4', ['dust']);
mat('vanadium_gallium', 'Vanadium-Gallium', '#8484a8', ['dust', 'hot', 'ingot', 'wire', 'cable']);
mat('darmstadtium', 'Darmstadtium', '#c8a454', ['dust', 'hot', 'ingot', 'plate', 'rod', 'wire']);
mat('yttrium', 'Yttrium', '#cedece', ['dust']);
mat('barium', 'Barium', '#acacbc', ['dust']);
mat('ybco', 'Yttrium Barium Cuprate', '#8a668a', ['dust', 'hot', 'ingot', 'wire', 'cable']);
mat('europium', 'Europium', '#eca6c6', ['dust', 'ingot', 'wire', 'cable']);
mat('plutonium', 'Plutonium', '#f44a4a', ['dust']);
mat('americium', 'Americium', '#cebef6', ['dust']);
mat('neutronium', 'Neutronium', '#f4f4f4', ['dust', 'hot', 'ingot', 'plate', 'rod', 'wire', 'cable']);
mat('stellarium', 'Stellarium', '#ffd860', ['ingot', 'plate', 'rod', 'wire', 'cable']);
mat('cosmium', 'Cosmium', '#7a58f0', ['ingot', 'plate', 'rod', 'wire', 'cable']);
mat('chronium', 'Chronium', '#44e6d6', ['ingot', 'plate', 'rod', 'wire', 'cable']);
mat('aetherium', 'Aetherium', '#f2a6ff', ['ingot', 'plate', 'rod', 'wire', 'cable']);
mat('omnium', 'Omnium', '#fffaf0', ['ingot', 'plate', 'rod']);

// simple dusts / misc solids
const dust = (id, name, color) => addItem(id, name, color, 'dust');
dust('coal_dust', 'Coal Dust', '#2a2a2e');
dust('redstone', 'Redstone', '#e82e2e');
dust('wood_pulp', 'Wood Pulp', '#b48a52');
dust('raw_rubber', 'Raw Rubber Dust', '#e8da8e');
dust('salt_dust', 'Salt', '#f4f4f0');
dust('sodium_dust', 'Sodium Dust', '#c8d0f8');
dust('silicon_dust', 'Silicon Dust', '#5a5a6e');
dust('galena_dust', 'Galena Dust', '#8a7fb0');
dust('bauxite_dust', 'Bauxite Dust', '#c8603a');
dust('pentlandite_dust', 'Pentlandite Dust', '#c8b45a');
dust('chromite_dust', 'Chromite Dust', '#7a3a4a');
dust('rutile_dust', 'Rutile Dust', '#c07048');
dust('scheelite_dust', 'Scheelite Dust', '#e0c08a');
dust('tungstic_acid_dust', 'Tungstic Acid', '#c8c040');
dust('calcium_chloride_dust', 'Calcium Chloride', '#f0f0f8');
dust('monazite_dust', 'Monazite Dust', '#4f9a62');
dust('sheldonite_dust', 'Sheldonite Dust', '#e4e4b4');
dust('pgm_sludge', 'Platinum Group Sludge', '#8a8a62');
dust('uraninite_dust', 'Uraninite Dust', '#40c040');
dust('uranium235_dust', 'Uranium-235 Dust', '#5af05a');
dust('uranium238_dust', 'Uranium-238 Dust', '#2e8a2e');
dust('vanadium_magnetite_dust', 'Vanadium Magnetite Dust', '#40406a');
dust('barite_dust', 'Barite Dust', '#ece8d8');
dust('raw_naquadah_dust', 'Raw Naquadah Dust', '#1e5a2a');

// Fluids travel in pipes, never on belts. Amounts are in litres (L).
const liquid = (id, name, color) => addItem(id, name, color, 'drop', { fluid: true });
const gas = (id, name, color) => addItem(id, name, color, 'gas', { fluid: true });
liquid('diesel', 'Diesel', '#e6c640'); liquid('naphtha', 'Naphtha', '#ece676'); gas('refinery_gas', 'Refinery Gas', '#c8c8e8');
gas('methane', 'Methane', '#f2a6e6'); gas('air', 'Air', '#b8e0f4'); gas('nitrogen', 'Nitrogen', '#66c8e6');
gas('oxygen', 'Oxygen', '#86b6ff'); gas('hydrogen', 'Hydrogen', '#5a5aff'); gas('chlorine', 'Chlorine', '#b6e050');
gas('ethylene', 'Ethylene', '#c8c8d0'); liquid('benzene', 'Benzene', '#5a4834'); gas('butadiene', 'Butadiene', '#a6866a');
liquid('styrene', 'Styrene', '#c6a686'); gas('ammonia', 'Ammonia', '#4656a6'); liquid('nitric_acid', 'Nitric Acid', '#d6e686');
liquid('hydrochloric_acid', 'Hydrochloric Acid', '#a6c6a6'); liquid('aqua_regia', 'Aqua Regia', '#e6a646');
liquid('titanium_tetrachloride', 'Titanium Tetrachloride', '#d646d6'); liquid('cetane_diesel', 'Cetane-Boosted Diesel', '#cee646');
gas('deuterium', 'Deuterium', '#a6a6ff'); gas('tritium', 'Tritium', '#ff6666'); liquid('growth_medium', 'Sterilized Growth Medium', '#a6e666');
liquid('uu_matter', 'UU-Matter', '#a626c6'); liquid('spacetime_condensate', 'Spacetime Condensate', '#3626a6'); liquid('aether_flux', 'Aether Flux', '#ffb6ff');
const plasma = (id, name, color) => addItem(id, name, color, 'plasma', { fluid: true });
plasma('helium_plasma', 'Helium Plasma', '#ffe686'); plasma('nickel_plasma', 'Nickel Plasma', '#86ff86');
plasma('americium_plasma', 'Americium Plasma', '#c686ff'); plasma('quark_gluon_plasma', 'Quark-Gluon Plasma', '#ff4686');
export const isFluid = id => !!(ITEMS[id] && ITEMS[id].fluid);

const sheet = (id, name, color) => addItem(id, name, color, 'sheet');
sheet('rubber_sheet', 'Rubber Sheet', '#2e2e34'); sheet('polyethylene_sheet', 'Polyethylene Sheet', '#f0f0f0');
sheet('silicone_sheet', 'Silicone Rubber Sheet', '#d4d4e0'); sheet('epoxy_sheet', 'Epoxy Sheet', '#ceb466');
sheet('sbr_sheet', 'Styrene-Butadiene Rubber Sheet', '#3e3424'); sheet('pbi_sheet', 'Polybenzimidazole Sheet', '#56565a');

addItem('glass', 'Glass', '#c6eaf4', 'block', { tex: 'glass' });
addItem('glass_lens', 'Glass Lens', '#c6eaf4', 'lens');
addItem('diamond', 'Diamond', '#9af4ee', 'gem');
addItem('diamond_lens', 'Diamond Lens', '#9af4ee', 'lens');
addItem('sapphire', 'Sapphire', '#3456e6', 'gem');
addItem('sapphire_lens', 'Sapphire Lens', '#3456e6', 'lens');
addItem('quantum_crystal', 'Quantum Crystal', '#e646ff', 'gem');
addItem('quantum_lens', 'Quantum Lens', '#e646ff', 'lens');
addItem('micro_singularity', 'Micro Singularity', '#14121c', 'gem');
addItem('silicon_boule', 'Monocrystalline Silicon Boule', '#56566a', 'boule');
addItem('silicon_wafer', 'Silicon Wafer', '#6e6e86', 'wafer');
addItem('uranium_fuel_rod', 'Uranium Fuel Rod', '#46d646', 'fuelrod');
addItem('depleted_fuel_rod', 'Depleted Fuel Rod', '#5a6e5a', 'fuelrod');
addItem('naquadah_fuel_rod', 'Naquadah Fuel Rod', '#2ec65a', 'fuelrod');
addItem('depleted_naquadah_rod', 'Depleted Naquadah Rod', '#344634', 'fuelrod');

// ------------------------------------------------------------- tier table
// M = hull metal, C = cable metal, ins = cable insulation, lens, mag = magnet material, gen = generator id
export const TIERDEF = [
  { M: 'bronze', C: 'red_alloy', circuit: 'vacuum_tube', cname: 'Vacuum Tube', gen: 'coal_boiler' },
  { M: 'steel', C: 'tin', ins: 'rubber_sheet', lens: 'glass_lens', mag: 'iron', circuit: 'electronic_circuit', cname: 'Electronic Circuit', board: 'resin_board', bname: 'Resin Circuit Board', chip: 'resistor', chname: 'Resistor', gen: 'steam_turbine' },
  { M: 'aluminium', C: 'copper', ins: 'rubber_sheet', lens: 'glass_lens', mag: 'steel', circuit: 'good_circuit', cname: 'Good Electronic Circuit', board: 'phenolic_board', bname: 'Phenolic Circuit Board', chip: 'transistor', chname: 'Transistor', gen: 'combustion_generator' },
  { M: 'stainless_steel', C: 'gold', ins: 'rubber_sheet', lens: 'glass_lens', mag: 'steel', circuit: 'advanced_circuit', cname: 'Advanced Circuit', board: 'plastic_board', bname: 'Plastic Circuit Board', chip: 'logic_chip', chname: 'Integrated Logic Chip', gen: 'gas_turbine' },
  { M: 'titanium', C: 'aluminium', ins: 'silicone_sheet', lens: 'diamond_lens', mag: 'neodymium', circuit: 'nanoprocessor', cname: 'Nanoprocessor', board: 'epoxy_board', bname: 'Epoxy Circuit Board', chip: 'nano_cpu', chname: 'Nano CPU Chip', gen: 'large_combustion_engine' },
  { M: 'tungstensteel', C: 'platinum', ins: 'silicone_sheet', lens: 'diamond_lens', mag: 'neodymium', circuit: 'quantum_processor', cname: 'Quantum Processor', board: 'fiber_board', bname: 'Fiber-Reinforced Board', chip: 'qbit_cpu', chname: 'QBit CPU Chip', gen: 'nuclear_reactor' },
  { M: 'rhodium_plated_palladium', C: 'iridium', ins: 'sbr_sheet', lens: 'sapphire_lens', mag: 'samarium', circuit: 'crystal_processor', cname: 'Crystal Processor', board: 'multilayer_board', bname: 'Multilayer Fiber Board', chip: 'crystal_chip', chname: 'Crystal CPU Chip', gen: 'naquadah_reactor' },
  { M: 'naquadah_alloy', C: 'vanadium_gallium', ins: 'sbr_sheet', lens: 'sapphire_lens', mag: 'samarium', circuit: 'wetware_processor', cname: 'Wetware Processor', board: 'wetware_board', bname: 'Wetware Circuit Board', chip: 'neuro_unit', chname: 'Neuro Processing Unit', gen: 'plasma_turbine' },
  { M: 'darmstadtium', C: 'ybco', ins: 'sbr_sheet', lens: 'sapphire_lens', mag: 'samarium', circuit: 'bioware_processor', cname: 'Bioware Processor', board: 'bio_board', bname: 'Bioware Circuit Board', chip: 'bio_unit', chname: 'Bio Processing Unit', gen: 'large_plasma_turbine' },
  { M: 'neutronium', C: 'europium', ins: 'pbi_sheet', lens: 'quantum_lens', mag: 'samarium', circuit: 'optical_processor', cname: 'Optical Processor', board: 'optical_board', bname: 'Optical Circuit Board', chip: 'optical_soc', chname: 'Optical SoC', gen: 'hyper_plasma_turbine' },
  { M: 'stellarium', C: 'neutronium', ins: 'pbi_sheet', lens: 'quantum_lens', mag: 'samarium', circuit: 'stellar_processor', cname: 'Stellar Processor', board: 'stellar_board', bname: 'Stellar Circuit Board', chip: 'stellar_chip', chname: 'Stellar Chip', gen: 'quark_reactor', fuel: 'quark_gluon_plasma' },
  { M: 'cosmium', C: 'stellarium', ins: 'pbi_sheet', lens: 'quantum_lens', mag: 'samarium', circuit: 'cosmic_processor', cname: 'Cosmic Processor', board: 'cosmic_board', bname: 'Cosmic Circuit Board', chip: 'cosmic_chip', chname: 'Cosmic Chip', gen: 'spacetime_engine', fuel: 'spacetime_condensate' },
  { M: 'chronium', C: 'cosmium', ins: 'pbi_sheet', lens: 'quantum_lens', mag: 'samarium', circuit: 'chronal_processor', cname: 'Chronal Processor', board: 'chronal_board', bname: 'Chronal Circuit Board', chip: 'chronal_chip', chname: 'Chronal Chip', gen: 'singularity_engine', fuel: 'micro_singularity' },
  { M: 'aetherium', C: 'chronium', ins: 'pbi_sheet', lens: 'quantum_lens', mag: 'samarium', circuit: 'aether_processor', cname: 'Aether Processor', board: 'aether_board', bname: 'Aether Circuit Board', chip: 'aether_chip', chname: 'Aether Chip', gen: 'aether_dynamo', fuel: 'aether_flux' },
  { M: 'omnium', C: 'aetherium', ins: 'pbi_sheet', lens: 'quantum_lens', mag: 'samarium', circuit: 'omni_processor', cname: 'Omni Processor', board: 'omni_board', bname: 'Omni Circuit Board', chip: 'omni_chip', chname: 'Omni Chip', gen: 'eternity_core' },
];
export const HULL = TIER_IDS.map((_, i) => `hull_${tl(i)}`);
export const CABLE_ITEM = TIERDEF.map((d, i) => (i === 0 ? 'red_alloy_wire' : `${d.C}_cable`));
export const CIRCUIT = TIERDEF.map(d => d.circuit);
export const PLATE = TIERDEF.map(d => `${d.M}_plate`);
export const COMPONENTS = ['motor', 'piston', 'pump', 'conveyor', 'robot_arm', 'emitter', 'field_gen'];
const COMP_NAMES = { motor: 'Electric Motor', piston: 'Electric Piston', pump: 'Electric Pump', conveyor: 'Conveyor Module', robot_arm: 'Robot Arm', emitter: 'Emitter', field_gen: 'Field Generator' };
export const compItem = (c, t) => `${c}_${tl(t)}`;

const BOARD_COLORS = ['', '#8a5a2e', '#c69a52', '#3e8a3e', '#c6b03e', '#5a7a46', '#3e6a6a', '#6a3e8a', '#8a3e5a', '#3e5a8a', '#b08a2e', '#4a2e8a', '#2e8a8a', '#a64ea6', '#e6e6e6'];
for (let t = 0; t < NT; t++) {
  const d = TIERDEF[t], T = TIER_IDS[t];
  addItem(HULL[t], `${T} Machine Hull`, MATS[d.M].color, 'hull', { tier: t });
  if (t === 0) addItem(d.circuit, d.cname, '#c6eaf4', 'tube', { tier: 0 });
  else {
    addItem(d.circuit, d.cname, TIER_COLORS[t], 'circuit', { tier: t });
    addItem(d.board, d.bname, BOARD_COLORS[t], 'board', { tier: t });
    addItem(d.chip, d.chname, TIER_COLORS[t], 'chip', { tier: t });
    for (const c of COMPONENTS) addItem(compItem(c, t), `${T} ${COMP_NAMES[c]}`, TIER_COLORS[t], c, { tier: t });
  }
}

// ---------------------------------------------------------------- recipes
export const RECIPES = [];
export const RECIPE_BY_KEY = new Map(); // stable recipe names for save files (list positions move when recipes are added)
// "2 iron_dust + water": fluids are counted in buckets of 1000 L unless written in litres ("250L water")
function parse(s) {
  const o = {};
  if (!s) return o;
  for (const part of s.split('+')) {
    const p = part.trim();
    if (!p) continue;
    const m = p.match(/^(\d+)(L?)\s+(\S+)$/);
    const [n, lit, id] = m ? [+m[1], m[2], m[3]] : [1, '', p];
    o[id] = (o[id] || 0) + (lit || !isFluid(id) ? n : n * 1000);
  }
  return o;
}
function R(m, tier, eut, secs, ins, outs, cat) {
  const t = typeof tier === 'number' ? tier : TI[tier];
  const r = { id: RECIPES.length, key: `${m}:${ins}>${outs}`, m, tier: t, eut: Math.round(eut), ticks: Math.max(1, Math.round(secs * 20)), i: parse(ins), o: parse(outs), c: cat ? parse(cat) : null };
  RECIPES.push(r);
  RECIPE_BY_KEY.set(r.key, r);
  return RECIPES[RECIPES.length - 1];
}
const eu = (t, f) => Math.max(2, Math.round(V[t] * f)); // recipe EU/t as a fraction of tier voltage

// --- ore processing (Macerator) ---
const MAC = [
  ['iron_ore', '2 iron_dust', 0], ['copper_ore', '2 copper_dust', 0], ['tin_ore', '2 tin_dust', 0], ['gold_ore', '2 gold_dust', 0],
  ['redstone_ore', '4 redstone', 0], ['coal', 'coal_dust', 0], ['rubber_log', '4 wood_pulp', 0], ['salt_ore', '2 salt_dust', 0],
  ['galena_ore', '2 galena_dust', 0], ['bauxite_ore', '2 bauxite_dust', 0], ['pentlandite_ore', '2 pentlandite_dust', 0],
  ['chromite_ore', '2 chromite_dust', 0], ['rutile_ore', '2 rutile_dust', 1], ['scheelite_ore', '2 scheelite_dust', 1],
  ['monazite_ore', '2 monazite_dust', 1], ['sheldonite_ore', '2 sheldonite_dust', 2], ['uraninite_ore', '2 uraninite_dust', 2],
  ['vanadium_magnetite_ore', '2 vanadium_magnetite_dust', 2], ['barite_ore', '2 barite_dust', 2], ['naquadah_ore', '2 raw_naquadah_dust', 3],
  ['steel_ingot', 'steel_dust', 0], ['copper_ingot', 'copper_dust', 0],
];
for (const [i, o, t] of MAC) R('macerator', t, t ? eu(t, 0.25) : 2, 2.5, i, o);

// --- furnace ---
for (const m of ['iron', 'copper', 'tin', 'gold']) R('furnace', 0, 4, 2, `${m}_ore`, `${m}_ingot`);
for (const m of ['iron', 'copper', 'tin', 'gold', 'lead']) R('furnace', 0, 4, 1.5, `${m}_dust`, `${m}_ingot`);
R('furnace', 0, 4, 2, 'sand', 'glass');

// --- alloy smelter ---
R('alloy_smelter', 0, 4, 3, '3 copper_ingot + tin_ingot', '4 bronze_ingot');
R('alloy_smelter', 0, 4, 3, '3 copper_dust + tin_dust', '4 bronze_ingot');
R('alloy_smelter', 0, 4, 2, 'copper_ingot + 4 redstone', 'red_alloy_ingot');
R('alloy_smelter', 1, 16, 4, 'copper_dust + nickel_dust', '2 cupronickel_ingot');

// --- forge hammer / bender / lathe / wiremill / polarizer ---
for (const m of ['iron', 'copper', 'bronze', 'steel', 'lead', 'gold']) R('forge_hammer', 0, 4, 2, `3 ${m}_ingot`, `2 ${m}_plate`);
const BEND = [['iron', 0], ['copper', 0], ['bronze', 0], ['steel', 0], ['lead', 0], ['gold', 0], ['aluminium', 1], ['stainless_steel', 2],
  ['titanium', 3], ['tungstensteel', 4], ['platinum', 4], ['rhodium_plated_palladium', 5], ['naquadah_alloy', 6], ['darmstadtium', 7],
  ['neutronium', 8], ['stellarium', 9], ['cosmium', 10], ['chronium', 11], ['aetherium', 12], ['omnium', 13]];
for (const [m, t] of BEND) R('bender', t, t ? eu(t, 0.25) : 4, 1.5, `${m}_ingot`, `${m}_plate`);
const LATHE = [['iron', 0], ['steel', 0], ['aluminium', 1], ['stainless_steel', 2], ['titanium', 3], ['neodymium', 3], ['tungstensteel', 4],
  ['samarium', 4], ['rhodium_plated_palladium', 5], ['naquadah_alloy', 6], ['darmstadtium', 7], ['neutronium', 8], ['stellarium', 9],
  ['cosmium', 10], ['chronium', 11], ['aetherium', 12], ['omnium', 13]];
for (const [m, t] of LATHE) R('lathe', t, t ? eu(t, 0.25) : 4, 2, `${m}_ingot`, `2 ${m}_rod`);
R('lathe', 0, 4, 3, 'glass', 'glass_lens');
R('lathe', 3, eu(3, 0.25), 4, 'diamond', 'diamond_lens');
R('lathe', 5, eu(5, 0.25), 4, 'sapphire', 'sapphire_lens');
R('lathe', 7, eu(7, 0.25), 4, 'quantum_crystal', 'quantum_lens');
const WIRE = [['red_alloy', 0], ['copper', 0], ['tin', 0], ['gold', 0], ['aluminium', 1], ['platinum', 4], ['iridium', 5], ['vanadium_gallium', 6],
  ['ybco', 7], ['europium', 8], ['neutronium', 8], ['stellarium', 9], ['cosmium', 10], ['chronium', 11], ['aetherium', 12],
  ['cupronickel', 1], ['kanthal', 2], ['nichrome', 3], ['tungstensteel', 4], ['naquadah_alloy', 6], ['darmstadtium', 7]];
for (const [m, t] of WIRE) R('wiremill', t, t ? eu(t, 0.25) : 2, 1.5, `${m}_ingot`, `2 ${m}_wire`);
for (const [m, t] of [['iron', 0], ['steel', 1], ['neodymium', 3], ['samarium', 5]]) R('polarizer', t, t ? eu(t, 0.25) : 4, 2, `${m}_rod`, `${m}_magnet`);

// --- extraction & compression ---
R('extractor', 0, 2, 2, 'rubber_log', '2 raw_rubber');
R('compressor', 0, 2, 2, '2 raw_rubber', 'rubber_sheet');

// --- blast furnaces ---
// The Primitive Blast Furnace makes early steel without power. Everything hotter needs the Electric Blast Furnace,
// a multiblock whose heating coils set its heat (in kelvin). Each recipe needs a minimum heat.
R('blast_furnace', 0, 0, 8, 'iron_ingot + 2 coal', 'steel_ingot');
const EBF = (t, eut, secs, ins, outs, heat) => { R('ebf', t, eut, secs, ins, outs).heat = heat; };
EBF(1, 30, 4, 'iron_dust + oxygen', 'steel_ingot', 1000);
EBF(1, 30, 8, 'aluminium_dust', 'aluminium_ingot', 1700);
EBF(2, 120, 8, 'stainless_steel_dust', 'stainless_steel_ingot', 1700);
EBF(2, 120, 15, '8 silicon_dust', 'silicon_boule', 1700);
EBF(2, 120, 6, 'kanthal_dust', 'kanthal_ingot', 1800);
EBF(3, 480, 8, 'nichrome_dust', 'nichrome_ingot', 2700);
EBF(3, 480, 10, 'titanium_tetrachloride + 4 sodium_dust', 'titanium_hot + 4 salt_dust', 1900);
EBF(3, 480, 8, 'neodymium_dust', 'neodymium_ingot', 1300);
EBF(4, 1920, 12, 'tungstensteel_dust', 'tungstensteel_hot', 3000);
EBF(4, 1920, 8, 'platinum_dust', 'platinum_ingot', 2000);
EBF(4, 1920, 8, 'samarium_dust', 'samarium_ingot', 1400);
EBF(5, 7680, 12, 'rhodium_plated_palladium_dust', 'rhodium_plated_palladium_hot', 4500);
EBF(5, 7680, 10, 'iridium_dust', 'iridium_ingot', 4400);
EBF(6, 30720, 15, 'naquadah_alloy_dust', 'naquadah_alloy_hot', 5400);
EBF(6, 30720, 15, 'vanadium_gallium_dust', 'vanadium_gallium_hot', 4500);
EBF(7, 122880, 15, 'darmstadtium_dust', 'darmstadtium_hot', 7200);
EBF(7, 122880, 15, 'ybco_dust', 'ybco_hot', 6000);
EBF(7, 122880, 10, 'europium_dust', 'europium_ingot', 5000);
EBF(8, 491520, 20, 'neutronium_dust', 'neutronium_hot', 9000);
// heating coils, one grade per voltage tier (index = tier)
export const COILS = [null,
  { mat: 'cupronickel', heat: 1800 }, { mat: 'kanthal', heat: 2700 }, { mat: 'nichrome', heat: 3600 }, { mat: 'tungstensteel', heat: 4500 },
  { mat: 'iridium', heat: 5400 }, { mat: 'naquadah_alloy', heat: 7200 }, { mat: 'darmstadtium', heat: 9000 }, { mat: 'neutronium', heat: 10800 }];

// --- vacuum freezer ---
for (const [m, t] of [['titanium', 3], ['tungstensteel', 4], ['rhodium_plated_palladium', 5], ['naquadah_alloy', 6], ['vanadium_gallium', 6],
  ['darmstadtium', 7], ['ybco', 7], ['neutronium', 8]]) R('vacuum_freezer', t, eu(t, 0.25), 5, `${m}_hot`, `${m}_ingot`);

// --- centrifuge ---
R('centrifuge', 1, 16, 8, '5 air', '4 nitrogen + oxygen');
R('centrifuge', 1, 16, 4, 'refinery_gas', 'methane');
R('centrifuge', 1, 16, 6, '4 galena_dust', '3 lead_dust');
R('centrifuge', 1, 16, 6, '2 pentlandite_dust', 'nickel_dust + iron_dust');
R('centrifuge', 3, 120, 10, '8 hydrogen', 'deuterium');
R('centrifuge', 3, 120, 8, '2 vanadium_magnetite_dust', 'vanadium_dust + iron_dust');
R('centrifuge', 4, 480, 10, '4 deuterium', 'tritium');
R('centrifuge', 4, 480, 10, '6 pgm_sludge', '2 platinum_dust + 2 palladium_dust + rhodium_dust + iridium_dust');
R('centrifuge', 4, 480, 20, '4 uraninite_dust', 'uranium235_dust + 3 uranium238_dust');
R('centrifuge', 5, 1920, 15, '8 raw_naquadah_dust', '4 naquadah_dust + 2 enriched_naquadah_dust + naquadria_dust');
R('centrifuge', 5, 1920, 10, 'depleted_fuel_rod', 'plutonium_dust + lead_dust');
R('centrifuge', 6, 7680, 10, 'depleted_naquadah_rod', 'naquadria_dust + tungstensteel_dust');

// --- electrolyzer ---
R('electrolyzer', 1, 30, 6, '4 sand', 'silicon_dust + oxygen');
R('electrolyzer', 1, 30, 4, '2 salt_dust', 'sodium_dust + chlorine');
R('electrolyzer', 1, 30, 4, '3 water', '2 hydrogen + oxygen');
R('electrolyzer', 1, 30, 8, '6 bauxite_dust', '3 aluminium_dust + gallium_dust + rutile_dust');
R('electrolyzer', 2, 120, 8, '3 chromite_dust', 'chrome_dust + iron_dust + oxygen');
R('electrolyzer', 3, 480, 10, '4 monazite_dust', 'neodymium_dust + samarium_dust + yttrium_dust + europium_dust');
R('electrolyzer', 3, 120, 6, '2 barite_dust', 'barium_dust');
R('electrolyzer', 4, 480, 8, 'tungstic_acid_dust', 'tungsten_dust + oxygen');
R('electrolyzer', 4, 480, 4, 'calcium_chloride_dust', 'chlorine');

// --- mixer ---
R('mixer', 2, 30, 8, '4 iron_dust + nickel_dust + chrome_dust', '6 stainless_steel_dust');
R('mixer', 2, 120, 6, 'iron_dust + aluminium_dust + chrome_dust', '3 kanthal_dust');
R('mixer', 3, 480, 6, '4 nickel_dust + chrome_dust', '5 nichrome_dust');
R('mixer', 3, 120, 4, '2 diesel + nitric_acid', '2 cetane_diesel');
R('mixer', 3, 120, 4, 'nitric_acid + 3 hydrochloric_acid', '2 aqua_regia');
R('mixer', 4, 480, 5, 'tungsten_dust + steel_dust', '2 tungstensteel_dust');
R('mixer', 5, 1920, 6, '3 palladium_dust + rhodium_dust', '4 rhodium_plated_palladium_dust');
R('mixer', 6, 7680, 8, '2 naquadah_dust + iridium_dust', '3 naquadah_alloy_dust');
R('mixer', 6, 7680, 8, '3 vanadium_dust + gallium_dust', '4 vanadium_gallium_dust');
R('mixer', 7, 30720, 8, 'yttrium_dust + 2 barium_dust + 3 copper_dust + oxygen', '6 ybco_dust');

// --- chemical reactor ---
R('chemical_reactor', 1, 30, 5, '4 wood_pulp + coal_dust + copper_plate', 'phenolic_board');
R('chemical_reactor', 1, 30, 3, 'hydrogen + chlorine', '2 hydrochloric_acid');
R('chemical_reactor', 2, 120, 5, '2 naphtha + water', 'ethylene + benzene');
R('chemical_reactor', 2, 120, 4, 'ethylene + oxygen', '2 polyethylene_sheet');
R('chemical_reactor', 2, 120, 5, 'polyethylene_sheet + 2 copper_plate', 'plastic_board');
R('chemical_reactor', 2, 120, 4, 'nitrogen + 3 hydrogen', 'ammonia');
R('chemical_reactor', 2, 120, 4, 'ammonia + 2 oxygen', 'nitric_acid');
R('chemical_reactor', 2, 120, 6, 'silicon_dust + methane + chlorine', '2 silicone_sheet');
R('chemical_reactor', 3, 480, 6, 'benzene + chlorine + oxygen', 'epoxy_sheet');
R('chemical_reactor', 3, 480, 5, 'epoxy_sheet + gold_plate', 'epoxy_board');
R('chemical_reactor', 3, 480, 8, 'rutile_dust + 2 coal_dust + 4 chlorine', 'titanium_tetrachloride');
R('chemical_reactor', 3, 480, 5, '2 naphtha + hydrogen', 'butadiene + ethylene');
R('chemical_reactor', 3, 480, 5, 'benzene + ethylene', 'styrene');
R('chemical_reactor', 4, 1920, 8, '2 scheelite_dust + 4 hydrochloric_acid', 'tungstic_acid_dust + calcium_chloride_dust');
R('chemical_reactor', 4, 1920, 8, '2 sheldonite_dust + aqua_regia', '2 pgm_sludge + nickel_dust');
R('chemical_reactor', 4, 1920, 6, 'styrene + 3 butadiene', '2 sbr_sheet');
R('chemical_reactor', 5, 7680, 8, '4 wood_pulp + water + salt_dust', 'growth_medium');
R('chemical_reactor', 6, 30720, 8, '2 benzene + ammonia', 'pbi_sheet');

// --- oil, gas, cutting, engraving, implosion ---
R('distillery', 1, 30, 8, '2 crude_oil', 'diesel + naphtha + refinery_gas');
R('gas_collector', 1, 16, 5, '', 'air');
R('cutter', 2, 30, 8, 'silicon_boule', '8 silicon_wafer');
R('laser_engraver', 2, 120, 6, 'silicon_wafer', '2 logic_chip', 'glass_lens');
R('laser_engraver', 3, 480, 6, '2 silicon_wafer', 'nano_cpu', 'diamond_lens');
R('laser_engraver', 4, 1920, 8, '2 silicon_wafer + gallium_dust', 'qbit_cpu', 'diamond_lens');
R('laser_engraver', 5, 7680, 8, '2 silicon_wafer + europium_dust', 'crystal_chip', 'sapphire_lens');
R('laser_engraver', 8, 491520, 10, '4 silicon_wafer + 2 europium_dust', 'optical_soc', 'quantum_lens');
R('implosion_compressor', 3, 120, 4, '4 coal_dust', 'diamond');
R('implosion_compressor', 5, 1920, 4, '2 aluminium_dust + 3 oxygen', 'sapphire');
R('implosion_compressor', 7, 30720, 6, '2 sapphire + naquadria_dust', 'quantum_crystal');

// --- assembler: hand-written parts ---
R('assembler', 0, 4, 4, '8 bronze_plate + 2 red_alloy_wire', 'hull_ulv');
R('assembler', 0, 4, 3, 'glass + 2 copper_wire + red_alloy_wire', 'vacuum_tube');
R('assembler', 0, 4, 3, '2 wood_pulp + raw_rubber + copper_plate', 'resin_board');
R('assembler', 0, 4, 3, 'coal_dust + 2 copper_wire + raw_rubber', '2 resistor');
R('assembler', 1, 16, 3, 'silicon_dust + 2 tin_wire', '4 transistor');
R('assembler', 4, 1920, 6, 'epoxy_board + 4 glass', 'fiber_board');
R('assembler', 4, 1920, 6, 'uranium235_dust + 3 uranium238_dust + 2 lead_plate', 'uranium_fuel_rod');
R('assembler', 5, 7680, 8, '2 fiber_board + platinum_plate', 'multilayer_board');
R('assembler', 5, 7680, 8, '2 enriched_naquadah_dust + tungstensteel_plate', 'naquadah_fuel_rod');
R('assembler', 6, 30720, 8, 'multilayer_board + 2 growth_medium', 'wetware_board');
R('assembler', 6, 30720, 10, '2 crystal_chip + 2 growth_medium', 'neuro_unit');
R('assembler', 7, 122880, 10, 'wetware_board + 4 growth_medium + naquadah_alloy_plate', 'bio_board');
R('assembler', 7, 122880, 10, '2 neuro_unit + 2 growth_medium + naquadria_dust', 'bio_unit');
R('assembler', 8, 491520, 10, 'bio_board + quantum_crystal + 8 glass', 'optical_board');

// --- circuits ---
R('assembler', 0, 8, 6, 'resin_board + 2 resistor + vacuum_tube + 2 tin_wire', 'electronic_circuit');
R('assembler', 1, 30, 8, 'phenolic_board + 2 transistor + electronic_circuit + 2 copper_wire', 'good_circuit');
R('assembler', 2, 120, 8, 'plastic_board + 2 logic_chip + good_circuit + 2 gold_wire', 'advanced_circuit');
R('circuit_assembler', 3, 480, 8, 'epoxy_board + 2 nano_cpu + advanced_circuit + 2 aluminium_wire', 'nanoprocessor');
R('circuit_assembler', 4, 1920, 8, 'fiber_board + 2 qbit_cpu + nanoprocessor + 2 platinum_wire', 'quantum_processor');
R('circuit_assembler', 5, 7680, 8, 'multilayer_board + 2 crystal_chip + quantum_processor + 2 iridium_wire', 'crystal_processor');
R('circuit_assembler', 6, 30720, 10, 'wetware_board + 2 neuro_unit + crystal_processor + 2 vanadium_gallium_wire', 'wetware_processor');
R('circuit_assembler', 7, 122880, 10, 'bio_board + 2 bio_unit + wetware_processor + 2 ybco_wire', 'bioware_processor');
R('circuit_assembler', 8, 491520, 10, 'optical_board + 2 optical_soc + bioware_processor + 2 europium_wire', 'optical_processor');

// --- fusion, mass fabrication, stellar forge ---
R('fusion_reactor', 6, 30720, 4, 'deuterium + tritium', 'helium_plasma');
R('fusion_reactor', 7, 61440, 8, 'nickel_dust + 2 deuterium', 'nickel_plasma');
R('fusion_reactor', 7, 61440, 8, 'naquadria_dust + rhodium_dust', 'darmstadtium_dust');
R('fusion_reactor', 7, 61440, 8, 'plutonium_dust + 4 deuterium', 'americium_dust');
R('fusion_reactor', 8, 245760, 10, 'americium_dust + naquadria_dust', 'neutronium_dust');
R('fusion_reactor', 8, 245760, 8, 'americium_dust + 2 tritium', 'americium_plasma');
R('mass_fabricator', 8, 400000, 10, '', 'uu_matter');
R('stellar_forge', 9, 1500000, 10, 'neutronium_ingot + 2 uu_matter + americium_plasma', 'stellarium_ingot');
R('stellar_forge', 9, 1500000, 10, '2 uu_matter + americium_plasma', 'quark_gluon_plasma');
R('stellar_forge', 10, 6000000, 10, 'stellarium_ingot + 4 uu_matter + quark_gluon_plasma', 'cosmium_ingot');
R('stellar_forge', 10, 6000000, 10, '2 quark_gluon_plasma + 4 uu_matter', 'spacetime_condensate');
R('stellar_forge', 11, 24000000, 10, 'cosmium_ingot + 8 uu_matter + spacetime_condensate', 'chronium_ingot');
R('stellar_forge', 11, 24000000, 10, '2 spacetime_condensate + 8 uu_matter', 'micro_singularity');
R('stellar_forge', 12, 96000000, 10, 'chronium_ingot + 16 uu_matter + micro_singularity', 'aetherium_ingot');
R('stellar_forge', 12, 96000000, 10, '2 micro_singularity + 16 uu_matter', 'aether_flux');
R('stellar_forge', 13, 384000000, 10, 'aetherium_ingot + 32 uu_matter + aether_flux', 'omnium_ingot');

// --- per-tier templates: hulls, cables, components (made one tier below), UEV+ circuits ---
for (let t = 1; t < NT; t++) {
  const d = TIERDEF[t], p = t - 1, e = eu(p, 0.5), T = tl(t);
  const plate = `${d.M}_plate`, rod = `${d.M}_rod`, wire = `${d.C}_wire`, cab = CABLE_ITEM[t], mag = `${d.mag}_magnet`;
  R('assembler', p, e, 1.5, `${wire} + ${d.ins}`, cab);
  R('assembler', p, e, 5, `8 ${plate} + 2 ${cab}`, HULL[t]);
  R('assembler', p, e, 4, `2 ${rod} + ${mag} + 4 ${wire} + 2 ${cab}`, `motor_${T}`);
  R('assembler', p, e, 4, `3 ${plate} + 2 ${rod} + motor_${T} + 2 ${cab}`, `piston_${T}`);
  R('assembler', p, e, 4, `motor_${T} + 2 ${plate} + 2 ${d.ins} + ${cab}`, `pump_${T}`);
  R('assembler', p, e, 4, `2 motor_${T} + 6 ${d.ins} + ${cab}`, `conveyor_${T}`);
  R('assembler', p, e, 5, `2 motor_${T} + piston_${T} + ${d.circuit} + 2 ${rod} + 3 ${cab}`, `robot_arm_${T}`);
  R('assembler', p, e, 5, `${d.lens} + 2 ${d.circuit} + 4 ${rod} + 2 ${cab}`, `emitter_${T}`);
  R('assembler', p, e, 6, `2 emitter_${T} + 2 ${d.circuit} + 4 ${plate} + 4 ${wire}`, `field_gen_${T}`);
  if (t >= 10) { // invented tiers beyond UHV
    const pd = TIERDEF[p];
    R('assembler', p, e, 8, `${pd.board} + 2 ${plate} + uu_matter`, d.board);
    R('laser_engraver', p, eu(p, 0.75), 8, `2 ${pd.chip} + 2 uu_matter`, d.chip, 'quantum_lens');
    R('circuit_assembler', p, eu(p, 0.75), 10, `${d.board} + 2 ${d.chip} + ${pd.circuit} + 2 ${wire}`, d.circuit);
  }
}

// --- generator fuels (negative EU/t = produces) ---
export const GENERATORS = [
  ['coal_boiler', 'Coal Boiler'], ['steam_turbine', 'Steam Turbine'], ['combustion_generator', 'Combustion Generator'],
  ['gas_turbine', 'Gas Turbine'], ['large_combustion_engine', 'Large Combustion Engine'], ['nuclear_reactor', 'Nuclear Reactor'],
  ['naquadah_reactor', 'Naquadah Reactor'], ['plasma_turbine', 'Plasma Turbine'], ['large_plasma_turbine', 'Large Plasma Turbine'],
  ['hyper_plasma_turbine', 'Hyper Plasma Turbine'], ['quark_reactor', 'Quark Reactor'], ['spacetime_engine', 'Spacetime Engine'],
  ['singularity_engine', 'Singularity Engine'], ['aether_dynamo', 'Aether Dynamo'], ['eternity_core', 'Eternity Core'],
];
function G(gen, secs, ins, outs) {
  const t = GENERATORS.findIndex(g => g[0] === gen);
  R(gen, t, -V[t], secs, ins, outs || '');
}
G('coal_boiler', 20, 'coal'); G('coal_boiler', 8, 'rubber_log'); G('coal_boiler', 10, 'coal_dust');
G('steam_turbine', 12, 'coal + water');
G('combustion_generator', 15, 'diesel'); G('combustion_generator', 40, 'cetane_diesel');
G('gas_turbine', 15, 'methane'); G('gas_turbine', 4, 'refinery_gas');
G('large_combustion_engine', 15, 'cetane_diesel'); G('large_combustion_engine', 4, 'diesel');
G('nuclear_reactor', 60, 'uranium_fuel_rod', 'depleted_fuel_rod');
G('naquadah_reactor', 60, 'naquadah_fuel_rod', 'depleted_naquadah_rod');
G('plasma_turbine', 15, 'helium_plasma');
G('large_plasma_turbine', 15, 'nickel_plasma'); G('large_plasma_turbine', 4, 'helium_plasma');
G('hyper_plasma_turbine', 15, 'americium_plasma');
G('quark_reactor', 20, 'quark_gluon_plasma');
G('spacetime_engine', 20, 'spacetime_condensate');
G('singularity_engine', 20, 'micro_singularity');
G('aether_dynamo', 20, 'aether_flux');
G('eternity_core', 1, '');

// -------------------------------------------------------------- buildings
// kind: belt | lift | splitter | filter | trash | bus_in | bus_out | cable | transformer | battery | machine | drill | generator | hub
//       | pipe | tank | pump | casing | coil
export const BT = {};
function B(type, def) { BT[type] = { type, ...def }; }
B('belt', { name: 'Conveyor Belt', cat: 'logistics', kind: 'belt', free: true, desc: 'Moves items forward instantly, like an item pipe: an item crosses the whole line in one tick. Accepts items from the back and both sides. If the end of the line is full, items wait there, with no limit. Drag to draw a line.' });
B('lift_up', { name: 'Lift (Up)', cat: 'logistics', kind: 'lift', up: true, free: true, desc: 'Takes items in on this layer and outputs them one layer up, in the arrow direction, instantly. 2 blocks tall.' });
B('lift_down', { name: 'Lift (Down)', cat: 'logistics', kind: 'lift', up: false, free: true, desc: 'Takes items in on this layer and outputs them one layer down, in the arrow direction, instantly. 2 blocks tall.' });
B('splitter', { name: 'Splitter', cat: 'logistics', kind: 'splitter', free: true, desc: 'Takes items from the back and sends each one on at once, to the front, left or right: wherever it is needed most (a machine short of it, or the Hub until it holds a stack, then a machine with room for a reserve, then storage). Never sends an item down a branch that cannot use it.' });
B('filter', { name: 'Filter', cat: 'logistics', kind: 'filter', free: true, desc: 'Items matching the filter go forward, everything else to whichever side needs it most. Click it (no tool selected) to choose the item.' });
B('trash', { name: 'Trash Can', cat: 'logistics', kind: 'trash', free: true, desc: 'Voids every item it receives.' });
B('export_bus', { name: 'Export Bus', cat: 'logistics', kind: 'bus_out', minTier: 1, comps: { conveyor: 1, robot_arm: 1 }, circ: 1, cab: 1, desc: 'Wirelessly pulls the chosen item out of Hub storage and pushes it forward. Set it to a fluid and it fills the pipes around it instead. Works anywhere. Needs power. Faster at higher tiers.' });
B('import_bus', { name: 'Import Bus', cat: 'logistics', kind: 'bus_in', minTier: 1, comps: { conveyor: 1, field_gen: 1 }, circ: 1, cab: 1, desc: 'Wirelessly sends every item it receives, and the fluid in the pipes around it, into Hub storage. Works anywhere. Needs power.' });
B('cable', { name: 'Cable', cat: 'power', kind: 'cable', minTier: 0, desc: 'Carries EU. Connects to cables and machines on all 6 sides, including the layers above and below. Burns if it carries a higher voltage than its tier.' });
B('transformer', { name: 'Transformer', cat: 'power', kind: 'transformer', minTier: 1, desc: 'Step-down: takes tier power on every side and outputs one tier lower on the arrow side. Click it to switch to step-up.' });
B('battery_buffer', { name: 'Battery Buffer', cat: 'power', kind: 'battery', minTier: 0, desc: 'Stores surplus EU and releases it when demand is higher than supply. Emits power at its own tier.' });
B('pipe', { name: 'Pipe', cat: 'fluids', kind: 'pipe', minTier: 0, tierName: t => `${MATS[TIERDEF[t].M].name} Pipe`, desc: 'Carries one fluid. Connects to pipes, tanks, pumps and machines on all 6 sides, including the layers above and below. Higher tiers move more fluid per second. Pipes touching the Hub fill its storage.' });
B('fluid_tank', { name: 'Fluid Tank', cat: 'fluids', kind: 'tank', minTier: 0, desc: 'Stores a large amount of one fluid. It joins the pipes and tanks it touches, so stacked tanks and pipes share their fluid.' });

const MACH = [
  // type, name, cat, minTier, comps, circ, cab
  ['drill', 'Drill', 'basic', 0, { motor: 1, piston: 1 }, 1, 2, 'Mines the resource below it (layer 1 only). ULV drills need no power; higher tiers need power but mine faster.'],
  ['furnace', 'Electric Furnace', 'basic', 0, {}, 2, 4],
  ['macerator', 'Macerator', 'basic', 0, { piston: 1, motor: 1 }, 2, 2],
  ['alloy_smelter', 'Alloy Smelter', 'basic', 0, {}, 2, 4],
  ['forge_hammer', 'Forge Hammer', 'basic', 0, { piston: 1 }, 1, 2],
  ['compressor', 'Compressor', 'basic', 0, { piston: 2 }, 1, 2],
  ['extractor', 'Extractor', 'basic', 0, { piston: 1, pump: 1 }, 1, 2],
  ['wiremill', 'Wiremill', 'basic', 0, { motor: 2 }, 1, 2],
  ['assembler', 'Assembler', 'basic', 0, { robot_arm: 2, conveyor: 2 }, 2, 2],
  ['blast_furnace', 'Primitive Blast Furnace', 'basic', 0, {}, 3, 4, 'Burns coal to turn iron ingots into steel. Needs no power. Hotter metals need the Electric Blast Furnace multiblock.'],
  ['bender', 'Bending Machine', 'basic', 0, { piston: 2, motor: 2 }, 2, 2],
  ['lathe', 'Lathe', 'basic', 0, { motor: 1, piston: 1 }, 1, 2],
  ['polarizer', 'Polarizer', 'basic', 0, {}, 1, 4],
  ['centrifuge', 'Centrifuge', 'advanced', 1, { motor: 2 }, 2, 2],
  ['electrolyzer', 'Electrolyzer', 'advanced', 1, {}, 2, 4],
  ['mixer', 'Mixer', 'advanced', 1, { motor: 1 }, 2, 2],
  ['chemical_reactor', 'Chemical Reactor', 'advanced', 1, { motor: 1, pump: 1 }, 2, 2],
  ['distillery', 'Distillation Tower', 'advanced', 1, { pump: 2 }, 2, 2],
  ['gas_collector', 'Gas Collector', 'advanced', 1, { pump: 2 }, 1, 2, 'Collects Air from the atmosphere. Needs no input.'],
  ['cutter', 'Cutting Machine', 'advanced', 2, { motor: 1, conveyor: 1 }, 2, 2],
  ['laser_engraver', 'Laser Engraver', 'advanced', 2, { emitter: 2, piston: 2 }, 2, 2, 'Lenses are catalysts: they stay inside and are not used up.'],
  ['circuit_assembler', 'Circuit Assembler', 'advanced', 3, { robot_arm: 2, emitter: 1, conveyor: 2 }, 2, 2],
  ['vacuum_freezer', 'Vacuum Freezer', 'advanced', 3, { pump: 3 }, 3, 2],
  ['implosion_compressor', 'Implosion Compressor', 'advanced', 3, { piston: 2 }, 3, 2],
  ['fusion_reactor', 'Fusion Reactor', 'advanced', 6, { field_gen: 2, pump: 2 }, 4, 4],
  ['mass_fabricator', 'Mass Fabricator', 'advanced', 8, { field_gen: 2 }, 4, 4, 'Condenses raw EU into UU-Matter.'],
  ['stellar_forge', 'Stellar Forge', 'advanced', 9, { field_gen: 4, emitter: 2 }, 4, 4],
];
for (const [type, name, cat, minTier, comps, circ, cab, desc] of MACH) {
  B(type, { name, cat, kind: type === 'drill' ? 'drill' : 'machine', minTier, comps, circ, cab, desc: desc || '' });
}
BT.drill.ulvCost = { hull_ulv: 1, iron_plate: 4, bronze_plate: 2 };
BT.drill.desc = 'Mines the ore below it (layer 1 only). Fluids need a Pump instead. ULV drills need no power; higher tiers need power but mine faster.';
Object.assign(BT.blast_furnace, { maxTier: 0, nopower: true });
B('fluid_pump', { name: 'Pump', cat: 'fluids', kind: 'pump', minTier: 0, comps: { pump: 1, motor: 1 }, circ: 1, cab: 2, ulvCost: { hull_ulv: 1, bronze_plate: 4, glass: 2 },
  desc: 'Pumps the fluid below it (Water or Crude Oil, layer 1 only) into the pipes around it. ULV pumps need no power; higher tiers need power but pump faster.' });
B('ebf', { name: 'Electric Blast Furnace', cat: 'multi', kind: 'machine', multi: 'ebf', minTier: 1, comps: {}, circ: 3, cab: 4,
  desc: 'Multiblock. Needs a 3x3x3 structure behind it: Heat-Proof Casings on its own layer and two layers up, and a ring of 8 Heating Coils on the layer in between, with the centre left empty. The coils set its heat. Click it to see the structure and build what is missing.' });
B('heat_casing', { name: 'Heat-Proof Casing', cat: 'multi', kind: 'casing', minTier: 0, maxTier: 0, desc: 'Structure block for the Electric Blast Furnace (18 per furnace).' });
B('coil', { name: 'Heating Coil', cat: 'multi', kind: 'coil', minTier: 1, maxTier: COILS.length - 1, tierName: t => `${MATS[COILS[t].mat].name} Coil`,
  desc: 'Structure block for the Electric Blast Furnace (8 per furnace). The furnace is as hot as its weakest coil.' });
const GEN_COMPS = [{}, { motor: 2 }, { piston: 2, motor: 1 }, { motor: 2 }, { piston: 4, motor: 2 }, { pump: 4 }, { field_gen: 1, pump: 2 },
  { motor: 4, pump: 2 }, { motor: 4, pump: 4 }, { motor: 4, field_gen: 2 }, { field_gen: 4 }, { field_gen: 4 }, { field_gen: 4 }, { field_gen: 4 }, { field_gen: 8 }];
GENERATORS.forEach(([type, name], t) => B(type, {
  name, cat: 'generators', kind: 'generator', minTier: t, maxTier: t, comps: GEN_COMPS[t], circ: t ? Math.min(8, 1 + (t >> 2)) : 0, cab: 2,
  desc: t === 14 ? 'Endgame: produces MAX voltage power forever without fuel.' : `Burns fuel to produce ${fmt(V[t])} EU/t at ${TIER_IDS[t]}.`,
}));
BT.coal_boiler.ulvCost = { hull_ulv: 1, iron_plate: 6 };
B('hub', { name: 'Hub', cat: 'none', kind: 'hub', desc: 'Central storage. Every item delivered here is stored, and you build with what is stored.' });

export const CATEGORIES = [
  { id: 'logistics', name: 'Logistics', types: ['belt', 'lift_up', 'lift_down', 'splitter', 'filter', 'trash', 'export_bus', 'import_bus'] },
  { id: 'fluids', name: 'Fluids', types: ['pipe', 'fluid_tank', 'fluid_pump'] },
  { id: 'power', name: 'Power', types: ['cable', 'transformer', 'battery_buffer'] },
  { id: 'basic', name: 'Machines', types: MACH.filter(m => m[2] === 'basic').map(m => m[0]) },
  { id: 'advanced', name: 'Advanced', types: MACH.filter(m => m[2] === 'advanced').map(m => m[0]) },
  { id: 'multi', name: 'Multiblock', types: ['ebf', 'heat_casing', 'coil'] },
  { id: 'generators', name: 'Generators', types: GENERATORS.map(g => g[0]) },
];

export function tierRange(type) {
  const d = BT[type];
  if (d.free) return [0, 0];
  return [d.minTier ?? 0, d.maxTier ?? NT - 1];
}
export const isTiered = type => { const [a, b] = tierRange(type); return b > a; };

export function buildCost(type, t) {
  const d = BT[type];
  if (!d || d.free || d.kind === 'hub') return {};
  if (d.kind === 'cable') return { [CABLE_ITEM[t]]: 1 };
  if (d.kind === 'transformer') {
    const c = { [HULL[t - 1]]: 1, [CABLE_ITEM[t]]: 1 };
    c[CABLE_ITEM[t - 1]] = (c[CABLE_ITEM[t - 1]] || 0) + 4;
    return c;
  }
  if (d.kind === 'battery') return t === 0 ? { hull_ulv: 1, red_alloy_wire: 4, bronze_plate: 4 } : { [HULL[t]]: 1, [CABLE_ITEM[t]]: 4, [PLATE[t]]: 4 };
  if (d.kind === 'pipe') return { [PLATE[t]]: 1 };
  if (d.kind === 'tank') return { [PLATE[t]]: 6, glass: 2 };
  if (d.kind === 'casing') return { steel_plate: 4 };
  if (d.kind === 'coil') return { [`${COILS[t].mat}_wire`]: 8, [PLATE[t]]: 2 };
  const nComp = Object.values(d.comps || {}).reduce((a, b) => a + b, 0);
  if (t === 0) return d.ulvCost ? { ...d.ulvCost } : { hull_ulv: 1, bronze_plate: 2 + 2 * nComp };
  const c = { [HULL[t]]: 1 };
  if (d.circ) c[CIRCUIT[t]] = d.circ;
  if (d.cab) c[CABLE_ITEM[t]] = (c[CABLE_ITEM[t]] || 0) + d.cab;
  for (const [k, n] of Object.entries(d.comps || {})) c[compItem(k, t)] = n;
  return c;
}

// ------------------------------------------------------------ recipe index
export const BY_MACHINE = {};
export const MADE_BY = {};
export const USED_IN = {};
for (const r of RECIPES) {
  (BY_MACHINE[r.m] ||= []).push(r);
  for (const k of Object.keys(r.o)) (MADE_BY[k] ||= []).push(r);
  for (const k of [...Object.keys(r.i), ...Object.keys(r.c || {})]) (USED_IN[k] ||= []).push(r);
}
// most specific recipes first so that e.g. "wafer + gallium" wins over "wafer"
for (const list of Object.values(BY_MACHINE)) {
  list.sort((a, b) => (Object.keys(b.i).length + Object.keys(b.c || {}).length) - (Object.keys(a.i).length + Object.keys(a.c || {}).length) || a.tier - b.tier);
}
// machines with at least one fluid in a recipe connect to pipes
export const FLUID_USERS = new Set();
for (const r of RECIPES) if ([...Object.keys(r.i), ...Object.keys(r.o)].some(isFluid)) FLUID_USERS.add(r.m);
// which buildings use an item in their construction
export const BUILT_WITH = {};
for (const type of Object.keys(BT)) {
  const [a, b] = tierRange(type);
  for (let t = a; t <= b; t++) for (const k of Object.keys(buildCost(type, t))) (BUILT_WITH[k] ||= []).push([type, t]);
}

// ---------------------------------------------------------------- start kit
export const STARTER = { drill: 8, coal_boiler: 3, furnace: 3, macerator: 1, alloy_smelter: 2, forge_hammer: 2, wiremill: 2, assembler: 2, extractor: 1, compressor: 1, blast_furnace: 1, lathe: 1, polarizer: 1, fluid_pump: 1, pipe: 12 };
export function starterKit() {
  const kit = { red_alloy_wire: 80, hull_ulv: 4, bronze_plate: 24 };
  for (const [type, n] of Object.entries(STARTER)) {
    const t = tierRange(type)[0];
    for (const [k, c] of Object.entries(buildCost(type, t))) kit[k] = (kit[k] || 0) + c * n;
  }
  return kit;
}

// ------------------------------------------------------------------ guide
export const GUIDE = [
  'Drills on <b>Coal</b> feed a <b>Coal Boiler</b> by belt. Lay <b>ULV cable</b> from the boiler to your machines. Cables also link straight up and down between layers, so a cable on layer 2 powers the machine right under it (a little plug shows on the machine). Machines, generators and batteries that touch also share power with no cable between them. Drills that mine iron, copper and tin go to <b>Electric Furnaces</b>, then belt the ingots into the <b>Hub</b>. Everything in the Hub is storage, and building spends it.',
  'Bronze: an <b>Alloy Smelter</b> takes 3 copper + 1 tin. Plates come from the <b>Forge Hammer</b>. Red alloy is copper + 4 redstone, made into wire by the <b>Wiremill</b>. An <b>Assembler</b> turns 8 bronze plates + 2 red alloy wire into a <b>ULV Machine Hull</b> for more machines. The <b>Primitive Blast Furnace</b> needs no power: it turns an iron ingot + 2 coal into <b>steel</b>.',
  '<b>Fluids</b>: put a <b>Pump</b> on water and run <b>Pipes</b> to the machines that use it. A pipe network carries one fluid; click a pipe to see it, choose its fluid or empty it. Pipes touching the Hub fill its storage. <b>Rubber</b>: Extractor (rubber log), then Compressor. <b>Tin Cable</b> = tin wire + rubber sheet. Electronic Circuit = resin board + 2 resistors + vacuum tube + 2 tin wire. Then make LV motors, pistons, arms and the <b>LV Hull</b> (8 steel plates + 2 tin cable). The <b>Steam Turbine</b> burns coal + water.',
  '<b>Electric Blast Furnace</b>: centrifuge pentlandite for nickel, make cupronickel in an LV Alloy Smelter, draw it into wire and make <b>Cupronickel Coils</b>. Place the furnace on layer 1 to 3, then click it: it shows the 3x3x3 structure behind it and can build the missing casings and coils. It reaches 1,800 K, enough for <b>aluminium</b> (1,700 K). Electrolyzing sand gives silicon. Pump <b>Crude Oil</b> and distill it into diesel for the Combustion Generator. <b>Export Buses</b> pull items and fluids out of the Hub anywhere.',
  'HV: Stainless steel = Mixer (4 iron + nickel + chrome dust), then the Electric Blast Furnace. <b>Kanthal Coils</b> (iron + aluminium + chrome) reach 2,700 K. Chips: silicon boule, then Cutter, then Laser Engraver (with a glass lens). Plastic comes from ethylene (crack naphtha with water).',
  'EV: Titanium = rutile + coal dust + chlorine into TiCl₄, a fluid. Blast it with sodium at 1,900 K, then cool the hot ingot in the Vacuum Freezer. <b>Nichrome Coils</b> reach 3,600 K. Neodymium magnets come from monazite.',
  'IV: Tungstensteel (3,000 K) = scheelite + HCl into tungstic acid, then Electrolyzer, Mixer with steel dust, Blast Furnace and Vacuum Freezer. Platinum comes from sheldonite and aqua regia. The Nuclear Reactor burns uranium fuel rods.',
  'LuV+: Rhodium-plated palladium, iridium cables, Naquadah Reactors, and better coils for hotter metals, up to neutronium at 9,000 K. The Fusion Reactor makes plasma for Plasma Turbines. Neutronium is fused from americium + naquadria. The Mass Fabricator turns EU into UU-Matter. The Stellar Forge makes exotic metals up to <b>Omnium</b>. Final goal: build the <b>Eternity Core</b>.',
];
