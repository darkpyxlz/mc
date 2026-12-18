// Hand-made pixel-art templates (original art). 16x16 item sprites and 8x8 machine glyphs.
// Item palette:  . transparent | O outline D dark B base L light H highlight (from the item colour)
//  K black k dark-grey W white w light-grey g grey S steel s dark-steel Y gold y dark-gold C copper c dark-copper
//  G pcb-green q light-green R red r dark-red U blue v dark-blue T tier t tier-dark u tier-light
//  A glass a glass-dark F fluid f fluid-dark l fluid-light E glow N brown n dark-brown

export const SPRITES = {
  ingot: [
    '................', '................', '................', '................',
    '................', '....OOOOOOOO....', '...OHHHHHHHHO...', '..OHLLLLLLLLLO..',
    '.OLLLLLLLLLLLBO.', '.OBBBBBBBBBBBDO.', '.OBBBBBBBBBBBDO.', '.ODDDDDDDDDDDDO.',
    '..OOOOOOOOOOOO..', '................', '................', '................'],
  dust: [
    '................', '................', '................', '................',
    '................', '................', '......OOOO......', '.....OLHHLO.....',
    '....OLHLLBBO....', '...OBLLBBBDBO...', '..OBBLBBBDBBDO..', '..OBBBBDBBBDDO..',
    '.OBDBBBBBDDBDDO.', '.ODDDDDDDDDDDDO.', '..OOOOOOOOOOOO..', '................'],
  plate: [
    '................', '................', '..OOOOOOOOOOOO..', '..OHHHHHHHHHLO..',
    '..OHLLLLLLLLBO..', '..OHLBBBBBBLBO..', '..OHLBBBBBBLBO..', '..OHLBBBBBBLBO..',
    '..OHLBBBBBBLBO..', '..OHLBBBBBBLBO..', '..OHLBBBBBBLBO..', '..OHLLLLLLLLBO..',
    '..OLBBBBBBBBDO..', '..ODDDDDDDDDDO..', '..OOOOOOOOOOOO..', '................'],
  rod: [
    '................', '.............OO.', '............OHLO', '...........OHLDO',
    '..........OHLDO.', '.........OHLDO..', '........OHLDO...', '.......OHLDO....',
    '......OHLDO.....', '.....OHLDO......', '....OHLDO.......', '...OHLDO........',
    '..OHLDO.........', '.OBLDO..........', '.ODDO...........', '..OO............'],
  magnet: [
    '................', '.............OO.', '............ORRO', '...........ORRrO',
    '..........ORRrO.', '.........OHLDO..', '........OHLDO...', '.......OHLDO....',
    '......OHLDO.....', '.....OHLDO......', '....OHLDO.......', '...OUUvO........',
    '..OUUvO.........', '.OUUvO..........', '.OvvO...........', '..OO............'],
  wire: [
    '................', '................', '...........OO...', '..........OHLO..',
    '.........OHLO.O.', '........OHLO.OLO', '.......OHLO.OHLO', '......OHLO.OHLO.',
    '.....OHLO.OHLO..', '....OHLO.OHLO...', '...OHLO.OHLO....', '..OBLO.OHLO.....',
    '..ODO.OBLO......', '...O..ODO.......', '.......O........', '................'],
  cable: [
    '................', '................', '...........OOO..', '..........OHLBO.',
    '.........OkKKO..', '........OkKKO...', '.......OkKKO....', '......OkKKO.....',
    '.....OkKKO......', '....OkKKO.......', '...OkKKO........', '..OBKKO.........',
    '.OLBDO..........', '.OBDO...........', '..OO............', '................'],
  gem: [
    '................', '................', '................', '....OOOOOOOO....',
    '...OHHLLLLLBO...', '..OHLHLLLLBBDO..', '..OOOOOOOOOOOO..', '..OLLBBBBBBBDO..',
    '...OLBBBBBBDO...', '....OLBBBBDO....', '.....OLBBDO.....', '......OBDO......',
    '.......OO.......', '................', '................', '................'],
  lump: [
    '................', '................', '................', '.....OOOO.......',
    '....OBLLBOO.....', '...OBLHLBBLO....', '..OBBLLBBDBO....', '..OBDBBBBBBDO...',
    '..OBBBBBDBBBO...', '...OBBDBBBBDO...', '...ODBBBBDDO....', '....OODDDOO.....',
    '......OOO.......', '................', '................', '................'],
  cell: [
    '................', '......OOOO......', '.....OSSSsO.....', '.....OOOOOO.....',
    '....OAAAAAaO....', '...OAWAAAAAaO...', '...OAlFFFFFaO...', '...OAFFFFFFaO...',
    '...OAFlFFFfaO...', '...OAFFFFFfaO...', '...OAFFFFffaO...', '...OAfFFfffaO...',
    '...OaffffffaO...', '....OaaaaaaO....', '.....OOOOOO.....', '................'],
  plasma: [
    '................', '......OOOO......', '.....OSSSsO.....', '.....OOOOOO.....',
    '....OAAAAAaO....', '...OAWAAAAAaO...', '...OAlFEFFFaO...', '...OAFFFlFEaO...',
    '...OAEFlEFFaO...', '...OAFFFFlFaO...', '...OAFlFEFfaO...', '...OAfFFFffaO...',
    '...OaffffffaO...', '....OaaaaaaO....', '.....OOOOOO.....', '................'],
  board: [
    '................', '................', '................', '..OOOOOOOOOOOO..',
    '..OLLLLLLLLLLO..', '..OLBYYYYBYYBO..', '..OLBYBBYBYBBO..', '..OLBYBBYYYBBO..',
    '..OLBYBBBBBBBO..', '..OLBYYYYYYBBO..', '..OLBBBBBBYBBO..', '..OLBYYYBBYBBO..',
    '..ODDDDDDDDDDO..', '..OOOOOOOOOOOO..', '................', '................'],
  chip: [
    '................', '................', '................', '................',
    '....Y.Y.Y.Y.....', '...OOOOOOOOO....', '...OkkkkkkkO....', '...OkTTTTTKO....',
    '...OkTuuTtKO....', '...OkTTTTtKO....', '...OKKKKKKKO....', '...OOOOOOOOO....',
    '....Y.Y.Y.Y.....', '................', '................', '................'],
  circuit: [
    '................', '..OOOOOOOOOOOO..', '..OqqqqqqqqqqO..', '..OqGYYYYYYGqO..',
    '..OqYOOOOOOYGO..', '..OqYOTTTTOYGO..', '..OqYOTuTtOYGO..', '..OqYOTTttOYGO..',
    '..OqYOOOOOOYGO..', '..OqGYYYYYYGGO..', '..OqGGkGGkGGGO..', '..OGGGGGGGGGGO..',
    '..OOOOOOOOOOOO..', '...Y.Y.Y.Y.Y....', '................', '................'],
  tube: [
    '................', '......OOOO......', '.....OAAAAO.....', '....OAWAAAaO....',
    '....OAAEAAaO....', '....OAAEAAaO....', '....OAEEEAaO....', '....OAAEAAaO....',
    '....OAAAAAaO....', '....OSSSSSsO....', '....OsSSSSsO....', '.....OOOOOO.....',
    '......Y..Y......', '......Y..Y......', '................', '................'],
  motor: [
    '................', '................', '....OOOOOOOO....', '...OuuuuuuuuO...',
    '..OTCCCCCCCCtO..', '..OTCcCcCcCctO..', '..OTCCCCCCCCtOO.', '..OTCcCcCcCctSSO',
    '..OTCCCCCCCCtOO.', '..OTCcCcCcCctO..', '..OTCCCCCCCCtO..', '...OttttttttO...',
    '....OOOOOOOO....', '................', '................', '................'],
  piston: [
    '................', '..OOOOOOOOOOOO..', '..OWwwwwwwwwsO..', '..OssssssssssO..',
    '..OOOOOOOOOOOO..', '......OSsO......', '......OSsO......', '...OOOOOOOOOO...',
    '...OuuuuuuuuO...', '...OTTTTTTTtO...', '...OTkkkkkTtO...', '...OTkTTTkTtO...',
    '...OTkkkkkTtO...', '...OTTTTTTTtO...', '...OttttttttO...', '...OOOOOOOOOO...'],
  pump: [
    '................', '................', '...OOOOOOOOOO...', '...OuuuuuuuuO...',
    '...OTTkkkkTtO...', '...OTkSSSSktO...', 'OOOOTkSssSktOOOO', 'OSSSTkSssSktSSSO',
    'OsssTkSSSSktsssO', 'OOOOTTkkkkTtOOOO', '...OTTTTTTTtO...', '...OttttttttO...',
    '...OOOOOOOOOO...', '................', '................', '................'],
  conveyor: [
    '................', '................', '................', '...OOOOOOOOOO...',
    '..OkkkkkkkkkkO..', '.OkKKKKKKKKKKkO.', '.OkKuKKuKKuKKkO.', '.OKSsKKSsKKSsKO.',
    '.OkKuKKuKKuKKkO.', '.OkKKKKKKKKKKkO.', '..OkkkkkkkkkkO..', '...OOOOOOOOOO...',
    '................', '................', '................', '................'],
  robot_arm: [
    '................', '...........OO.O.', '..........OSsOSO', '.........OSsO.O.',
    '........OTtO....', '.......OTtO.....', '......OTtO......', '.....OSsO.......',
    '....OSssO.......', '....OTtTO.......', '.....OTtO.......', '.....OTtO.......',
    '...OOOOOOOO.....', '...OuuuuuuO.....', '...OTTTTTtO.....', '...OOOOOOOO.....'],
  emitter: [
    '................', '......OOOO......', '.....OWuuTO.....', '.....OuuTtO.....',
    '......OTtO......', '......OSsO......', '......OSsO......', '.....OSSssO.....',
    '.....OTTTtO.....', '....OTTkTTtO....', '....OTTTTTtO....', '...OuuuuuuuuO...',
    '...OTTTTTTTtO...', '...OttttttttO...', '...OOOOOOOOOO...', '................'],
  field_gen: [
    '................', '................', '..OOOOOOOOOOOO..', '..OSs......sSO..',
    '..Os..OOOO..sO..', '..O..OuWuuO..O..', '..O.OuWuuuTO.O..', '..O.OuuuuTTO.O..',
    '..O.OuuuTTtO.O..', '..O..OuTTtO..O..', '..Os..OOOO..sO..', '..OSs......sSO..',
    '..OOOOOOOOOOOO..', '................', '................', '................'],
  sheet: [
    '................', '................', '................', '...OOOOOOOOOO...',
    '..OLLLLLLLLLLO..', '..OLBBBBBBBBBO..', '..OLBBBBBBBBBO..', '..OLBBBBBBBBBO..',
    '..OLBBBBBBBBBO..', '..OLBBBBBBBBBO..', '..OLBBBBBBBBDO..', '..ODDDDDDDDDDO..',
    '...OOOOOOOOOO...', '................', '................', '................'],
  lens: [
    '................', '................', '................', '.....OOOOOO.....',
    '....OHHLLLBO....', '...OHLLBBBBDO...', '...OHLBBBBBDO...', '...OLBBBBBBDO...',
    '...OLBBBBBDDO...', '...OBBBBBDDDO...', '....OBBDDDDO....', '.....OOOOOO.....',
    '................', '................', '................', '................'],
  boule: [
    '................', '......OOOO......', '.....OHLLBO.....', '.....OHLBBO.....',
    '....OHLBBBDO....', '....OHLBBBDO....', '....OHLBBBDO....', '....OHLBBBDO....',
    '....OHLBBBDO....', '....OHLBBBDO....', '....OHLBBBDO....', '.....OLBBDO.....',
    '......OOOO......', '................', '................', '................'],
  wafer: [
    '................', '................', '................', '................',
    '....OOOOOOOO....', '...OHLLLLLLBO...', '..OHLYLYLYLBDO..', '..OLLLLLLLLBDO..',
    '..OLYLYLYLYBDO..', '..OBBBBBBBBBDO..', '...ODDDDDDDDO...', '....OOOOOOOO....',
    '................', '................', '................', '................'],
  fuelrod: [
    '................', '......OOOO......', '.....OSSSsO.....', '.....OOOOOO.....',
    '.....OAFlaO.....', '.....OAFFaO.....', '.....OAFlaO.....', '.....OAFFaO.....',
    '.....OAFlaO.....', '.....OAFFaO.....', '.....OAFlaO.....', '.....OAFFaO.....',
    '.....OOOOOO.....', '.....OSSSsO.....', '......OOOO......', '................'],
};
SPRITES.hot = SPRITES.ingot;

// Machine glyphs (8x8) shown on the top/front panel of each block.
// . transparent  K black W white w light-grey g grey R red r dark-red O orange Y yellow y dark-yellow
// G green D dark-green B blue b dark-blue C cyan P purple p pink M magenta N brown S steel s dark-steel E glow
export const GLYPHS = {
  drill: ['.SSSSSS.', '..SSSS..', '..SwsS..', '...ws...', '..SwsS..', '...ws...', '...ws...', '....s...'],
  furnace: ['...R....', '...RR...', '..ROR...', '..ROOR..', '.ROYOR..', '.ROYYOR.', '.ROYYOR.', '..RRRR..'],
  macerator: ['WgWgWgWg', 'gSSSSSSg', 'SsSsSsSs', '........', '........', 'sSsSsSsS', 'gSSSSSSg', 'gWgWgWgW'],
  alloy_smelter: ['........', 'OO....ww', 'OOO..www', '.OO...ww', '..RRRR..', '.ROYYOR.', '.ROOOOR.', '..RRRR..'],
  forge_hammer: ['.SSSSS..', '.SwwwS..', '.SSSSS..', '...N....', '...N....', '...N....', 'gggggggg', 'ssssssss'],
  compressor: ['..WWW...', '...W....', '........', 'SSSSSSSS', 'ssssssss', '........', '...W....', '..WWW...'],
  extractor: ['...Y....', '...Y....', '..YYY...', '..YEY...', '.YYEYY..', '.YYYYY..', '..YYY...', '........'],
  wiremill: ['..OOOO..', '.ONNNNO.', 'ONSSSSNO', 'ONS..SNO', 'ONS..SNO', 'ONSSSSNO', '.ONNNNO.', '..OOOO..'],
  assembler: ['...ww...', '.w.ww.w.', '..wwww..', 'wwwKKwww', 'wwwKKwww', '..wwww..', '.w.ww.w.', '...ww...'],
  blast_furnace: ['gggggggg', 'g.R..R.g', 'gROROROg', 'gOYOYOYg', 'gYEYEYEg', 'gOYOYOYg', 'gROROROg', 'gggggggg'],
  bender: ['SS......', 'SS......', 'SS......', 'SS......', 'SS......', 'SSS.....', '.SSSSSSS', '..SSSSSS'],
  lathe: ['........', 's......s', 'sSSSSSSs', 'SwwwwwwS', 'SwwwwwwS', 'sSSSSSSs', 's......s', '........'],
  polarizer: ['RR....BB', 'RR....BB', 'RR....BB', 'RR....BB', 'RRr..bBB', '.RRrbBB.', '..RRBB..', '........'],
  centrifuge: ['..gggg..', '.gWWWWg.', 'gWw..wWg', 'gW.KK.Wg', 'gW.KK.Wg', 'gWw..wWg', '.gWWWWg.', '..gggg..'],
  electrolyzer: ['S..YY..S', 'S..Y...S', 'S.YY...S', 'S.YYYY.S', 'SBBBYBBS', 'SBBYBBBS', 'SBBBBBBS', 'SSSSSSSS'],
  mixer: ['S......S', 'S..ww..S', 'S..ww..S', 'SB.ww.BS', 'SBwwwwBS', 'SBBwwBBS', 'SBBBBBBS', 'SSSSSSSS'],
  chemical_reactor: ['...ww...', '...ww...', '...ww...', '..wGGw..', '.wGGGGw.', 'wGGDGGGw', 'wGGGGDGw', '.wwwwww.'],
  distillery: ['..SSSS..', '..SYYS..', '..SSSS..', '..SOOS..', '..SSSS..', '..SNNS..', '..SSSS..', '..SKKS..'],
  gas_collector: ['...ww...', 'w..ww..w', 'ww.ww.ww', '.wwKKww.', '.wwKKww.', 'ww.ww.ww', 'w..ww..w', '...ww...'],
  cutter: ['..W.W...', '.WSSSSW.', 'WSSssSSW', '.SsKKsS.', '.SsKKsS.', 'WSSssSSW', '.WSSSSW.', '...W.W..'],
  laser_engraver: ['..SSSS..', '..SssS..', '...RR...', '...RR...', '...RR...', '...RR...', '..RERR..', 'gggggggg'],
  circuit_assembler: ['Y.Y.Y.Y.', 'KKKKKKKK', 'KGGGGGGK', 'KGYYYYGK', 'KGYKKYGK', 'KGGGGGGK', 'KKKKKKKK', '.Y.Y.Y.Y'],
  vacuum_freezer: ['...C....', '.C.C.C..', '..CCC...', 'CCCWCCC.', '..CCC...', '.C.C.C..', '...C....', '........'],
  implosion_compressor: ['O..R..O.', '.O.R.O..', '..ORO...', 'RRRYRRR.', '..ORO...', '.O.R.O..', 'O..R..O.', '........'],
  fusion_reactor: ['..pppp..', '.pMMMMp.', 'pMp..pMp', 'pM.EE.Mp', 'pM.EE.Mp', 'pMp..pMp', '.pMMMMp.', '..pppp..'],
  mass_fabricator: ['..PPPP..', '.PMMMMP.', 'PMMpMMMP', 'PMpWpMMP', 'PMMpMMMP', 'PMMMMMMP', '.PMMMMP.', '..PPPP..'],
  stellar_forge: ['...Y....', '...Y....', '.YYEYY..', 'YYEWEYY.', '.YYEYY..', '..Y.Y...', '.Y...Y..', '........'],
  coal_boiler: ['gggggggg', 'g......g', 'g.R..R.g', 'gROROROg', 'gOYOYOYg', 'gKgKKgKg', 'gKKKKKKg', 'gggggggg'],
  steam_turbine: ['...w....', 'w..w..w.', '.w.w.w..', '..wKw...', 'wwKKKww.', '..wKw...', '.w.w.w..', 'w..w..w.'],
  combustion_generator: ['SSSSSSSS', 'S..R...S', 'S.ROR..S', 'S.RYR..S', 'SSSSSSSS', '...SS...', '..SSSS..', '..ssss..'],
  gas_turbine: ['...B....', 'B..B..B.', '.B.B.B..', '..BCB...', 'BBCWCBB.', '..BCB...', '.B.B.B..', 'B..B..B.'],
  large_combustion_engine: ['RRRRRRRR', 'ROYOOYOR', 'RYEYYEYR', 'RRRRRRRR', 'SsSsSsSs', 'sSsSsSsS', 'SsSsSsSs', 'sSsSsSsS'],
  nuclear_reactor: ['..YYYY..', '.YKKKKY.', 'YKY..YKY', 'YKYKKYKY', 'YKKKKKKY', 'YKK..KKY', '.YKYYKY.', '..YYYY..'],
  naquadah_reactor: ['...G....', '..GDG...', '.GDEDG..', '.GDEDG..', '.GDDDG..', '.GDEDG..', '..GDG...', '...G....'],
  plasma_turbine: ['..YYY...', '.Y...Y..', 'Y..YY.Y.', 'Y.Y..YY.', 'Y.Y.Y.Y.', 'Y..Y..Y.', '.Y...Y..', '..YYY...'],
  large_plasma_turbine: ['..GGG...', '.G...G..', 'G..GG.G.', 'G.G..GG.', 'G.G.G.G.', 'G..G..G.', '.G...G..', '..GGG...'],
  hyper_plasma_turbine: ['..PPP...', '.P...P..', 'P..PP.P.', 'P.P..PP.', 'P.P.P.P.', 'P..P..P.', '.P...P..', '..PPP...'],
  quark_reactor: ['..pppp..', '.pMWMMp.', 'pMMMMWMp', 'pMWMMMMp', 'pMMMWMMp', 'pWMMMMMp', '.pMMWMp.', '..pppp..'],
  spacetime_engine: ['bbbbbbbb', 'bBBBBBBb', 'bBbbbbBb', 'bBbBBbBb', 'bBbBWbBb', 'bBbbbbBb', 'bBBBBBBb', 'bbbbbbbb'],
  singularity_engine: ['..pppp..', '.pPPPPp.', 'pPPKKPPp', 'pPKKKKPp', 'pPKKKKPp', 'pPPKKPPp', '.pPPPPp.', '..pppp..'],
  aether_dynamo: ['...pp...', '..pMMp..', '.pMWWMp.', 'pMWEEWMp', 'pMWEEWMp', '.pMWWMp.', '..pMMp..', '...pp...'],
  eternity_core: ['........', '.WW..WW.', 'W..WW..W', 'W..WW..W', '.WW..WW.', '........', 'YYYYYYYY', '........'],
  export_bus: ['...G....', '...GG...', 'GGGGGG..', 'GGGGGGG.', 'GGGGGG..', '...GG...', '...G....', '........'],
  import_bus: ['....B...', '...BB...', '..BBBBBB', '.BBBBBBB', '..BBBBBB', '...BB...', '....B...', '........'],
  battery_buffer: ['...gg...', '.gggggg.', '.gGGGGg.', '.gGGGGg.', '.gYYYYg.', '.gYYYYg.', '.gYYYYg.', '.gggggg.'],
  transformer: ['OO....OO', 'ON....ON', 'OO.SS.OO', 'ON.SS.ON', 'OO.SS.OO', 'ON.SS.ON', 'OO....OO', 'ss....ss'],
  splitter: ['...WW...', '..WWWW..', '...WW...', 'W..WW..W', 'WWWWWWWW', 'W..WW..W', '...WW...', '...WW...'],
  filter: ['WWWWWWWW', '.WWWWWW.', '..WWWW..', '...WW...', '...WW...', '...WW...', '...WW...', '........'],
  trash: ['.gggggg.', 'gggggggg', '.wgwgwg.', '.wgwgwg.', '.wgwgwg.', '.wgwgwg.', '.wgwgwg.', '..gggg..'],
};
export const GLYPH_COLORS = {
  K: '#151517', W: '#ffffff', w: '#c8c8cc', g: '#8a8a90', R: '#e03a2a', r: '#8a1e14', O: '#f08a2a', Y: '#f6d43a', y: '#a8842a',
  G: '#46c04a', D: '#1e7a26', B: '#3a6ae8', b: '#1e2e8a', C: '#5ae6f0', P: '#a050e6', p: '#e070c0', M: '#e040e0', N: '#8a5a30',
  S: '#b4b6c0', s: '#6c6e7a', E: '#fff6c0',
};

// Hub emblem: a storage chest (16x16, original drawing). O outline, H/L/D light/mid/dark wood, S/s latch.
export const CHEST = [
  '................', '.OOOOOOOOOOOOOO.', '.OHHHHHHHHHHHHO.', '.OLLLDLLLLLDLLO.', '.OLLLLLLLLLLLLO.',
  '.ODDDDDDDDDDDDO.', '.OOOOOOSSOOOOOO.', '.OLLLLOSsOLLLLO.', '.OLDLLLOOLLLDLO.', '.OLLLLLLLLLLLLO.',
  '.OLLLLDLLLLLLLO.', '.OLLLLLLLLLDLLO.', '.ODDDDDDDDDDDDO.', '.OOOOOOOOOOOOOO.', '................', '................'];
export const CHEST_COLORS = { O: '#3a2412', H: '#e2ad66', L: '#ba8144', D: '#8c5c2c', S: '#dfe3ea', s: '#8a909c' };
