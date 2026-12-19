// Entry point: input handling, fixed-rate simulation loop, saving, sound.
import { World, LAYERS, DIRS } from './world.js';
import { step, TPS } from './sim.js';
import { BT, CATEGORIES, tierRange, isTiered, buildCost, HULL, NT, ITEMS } from './data.js';
import { Renderer } from './render.js';
import { UI, esc } from './ui.js';

const SAVE_KEY = 'gregfactory3d_v2';
const CLICKABLE = new Set(['machine', 'generator', 'drill', 'pump', 'filter', 'bus_out', 'bus_in', 'transformer', 'battery', 'pipe', 'tank']);
const G = (window.GF = { w: null, r: null, ui: null, tool: null, cat: 'logistics', tierOf: {}, sound: true, shadows: true, view2d: false, lastDir: 0, hover: null, paused: false });

// ------------------------------------------------------------ game-state helpers used by the UI
G.tierFor = type => { const [a, b] = tierRange(type); return Math.max(a, Math.min(b, G.tierOf[type] ?? a)); };
G.questsDone = new Set();
G.maxTier = () => { let m = 0; for (let t = 0; t < NT; t++) if (G.w.seen.has(HULL[t])) m = t; return m; };
G.topTier = type => { const [a, b] = tierRange(type); return Math.min(b, Math.max(a, G.maxTier() + 1)); };
G.unlocked = (type, t) => !isTiered(type) && BT[type].kind !== 'generator' ? true : t <= G.maxTier() + 1;
G.afford = (type, t) => {
  let n = Infinity;
  for (const [k, v] of Object.entries(buildCost(type, t))) n = Math.min(n, Math.floor(G.w.count(k) / v));
  return n;
};
G.selectTool = (type, tier) => {
  if (G.tool && G.tool.type === type && tier === undefined) G.tool = null;
  else {
    if (tier !== undefined) G.tierOf[type] = tier;
    G.tool = { type, tier: G.tierFor(type), dir: G.tool ? G.tool.dir : G.lastDir };
    const cat = CATEGORIES.find(c => c.types.includes(type));
    if (cat) G.cat = cat.id;
  }
  G.ui.renderAll();
};
G.setTier = t => {
  if (!G.tool) return;
  const [a] = tierRange(G.tool.type);
  G.tierOf[G.tool.type] = Math.max(a, Math.min(G.topTier(G.tool.type), t));
  G.tool.tier = G.tierFor(G.tool.type);
  G.ui.renderAll();
};
G.setCat = id => { G.cat = id; G.ui.renderAll(); };
G.setLayer = L => { G.r.setLayer(L); G.ui.renderLayers(); G.ui.renderToolInfo(); };
G.setShadows = on => { G.shadows = !!on; G.r.setShadows(G.shadows); };
G.setView2D = on => { G.view2d = !!on; G.r.setView2D(G.view2d); if (G.ui) G.ui.renderLayers(); };
G.removeBuilding = b => {
  if (!b || b.kind === 'hub' || !G.w.buildings.has(b)) return;
  G.w.remove(b, { refund: true });
  G.r.poof(b.x, b.y, b.z);
  sfx('remove');
  if (G.ui.sel === b) G.ui.close();
};

// ------------------------------------------------------------ saving
G.save = () => {
  try {
    localStorage.setItem(SAVE_KEY, G.w.serialize({ cam: G.r.cam, layer: G.r.layer, tierOf: G.tierOf, sound: G.sound, shadows: G.shadows, cat: G.cat, view2d: G.view2d, quests: [...G.questsDone] }));
    return true;
  } catch (e) { console.warn('save failed', e); return false; }
};
function applyExtra(e) {
  if (e.cam) Object.assign(G.r.cam, e.cam);
  G.r.setLayer(e.layer || 0);
  G.tierOf = e.tierOf || {};
  if (e.sound != null) G.sound = e.sound;
  if (e.shadows != null) G.setShadows(e.shadows);
  if (e.view2d != null) G.setView2D(e.view2d);
  G.questsDone = new Set(e.quests || []);
  if (e.cat && CATEGORIES.some(c => c.id === e.cat)) G.cat = e.cat;
}
function setWorld(w) { G.w = w; G.r.setWorld(w); G.tool = null; }
G.newGame = () => {
  const w = new World((Math.random() * 2 ** 31) | 0);
  w.events.length = 0;
  setWorld(w);
  Object.assign(G.r.cam, { x: 2, z: 2, yaw: 0, pitch: 0.98, dist: 26 });
  G.r.setLayer(0);
  G.save();
  G.ui.renderAll();
};
G.importSave = text => {
  try {
    const { world, extra } = World.deserialize(text);
    setWorld(world);
    applyExtra(extra);
    G.ui.close(); G.ui.renderAll();
    G.ui.toast('Save imported.');
    G.save();
  } catch (e) { G.ui.toast('Could not import that file: ' + esc(e.message), 'bad'); }
};
G.exportSave = () => {
  const blob = new Blob([G.w.serialize({ cam: G.r.cam, layer: G.r.layer, tierOf: G.tierOf })], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'gregfactory-save.json';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
};

// ------------------------------------------------------------ sound (tiny synthesized effects)
let ac = null;
function sfx(kind) {
  if (!G.sound) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === 'suspended') ac.resume();
    const t = ac.currentTime, g = ac.createGain();
    g.connect(ac.destination);
    if (kind === 'boom') {
      const len = ac.sampleRate * 0.9, buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 2.5;
      const s = ac.createBufferSource(), f = ac.createBiquadFilter();
      f.type = 'lowpass'; f.frequency.value = 700;
      s.buffer = buf; s.connect(f); f.connect(g);
      g.gain.value = 0.5;
      s.start(t);
      return;
    }
    const o = ac.createOscillator();
    const [type, f0, f1, vol, dur] = { place: ['triangle', 420, 260, 0.12, 0.07], remove: ['triangle', 220, 120, 0.12, 0.08], rotate: ['square', 660, 660, 0.03, 0.04], deny: ['square', 150, 110, 0.05, 0.12] }[kind] || ['sine', 440, 440, 0.05, 0.05];
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    o.connect(g);
    o.start(t); o.stop(t + dur + 0.02);
  } catch { /* audio not available */ }
}

// ------------------------------------------------------------ input
const input = { mx: 0, my: 0, over: false, drag: null, keys: new Set(), tipT: 0, tipCell: null };

function cellsBetween(a, b, f) { // Manhattan walk from a (exclusive) to b (inclusive); f(x, y, dir)
  let { x, y } = a, guard = 0;
  while ((x !== b.x || y !== b.y) && guard++ < 400) {
    const dx = b.x - x, dy = b.y - y;
    const [mx, my] = Math.abs(dx) >= Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)];
    const dir = DIRS.findIndex(v => v[0] === mx && v[1] === my);
    f(x, y, dir, x + mx, y + my);
    x += mx; y += my;
  }
}
function placeAt(x, y, dir, d) {
  const t = G.tool, L = G.r.layer;
  const res = G.w.canPlace(t.type, t.tier, x, y, L, dir);
  if (!res.ok) {
    if (!d.warned && res.reason !== 'Space occupied') {
      d.warned = true;
      sfx('deny');
      if (res.missing) G.ui.toast(`<div><div class="tt">Missing materials</div>${res.missing.map(([k, n]) => `${n} × ${esc(ITEMS[k].name)}`).join(', ')}</div>`, 'bad');
      else G.ui.toast(esc(res.reason), 'bad', 2500);
    }
    return;
  }
  const b = G.w.place(t.type, t.tier, x, y, L, dir);
  if (b && !res.rotateOnly) { G.r.poof(x, y, L); sfx('place'); }
}
function dragPlace(cell) {
  const d = input.drag, t = G.tool;
  if (!t) return;
  if (!d.last) { placeAt(cell.x, cell.y, t.dir, d); d.last = cell; return; }
  const belt = BT[t.type].kind === 'belt';
  cellsBetween(d.last, cell, (x, y, dir, nx, ny) => {
    if (belt) {
      t.dir = dir; G.lastDir = dir;
      const prev = G.w.get(x, y, G.r.layer);
      if (prev && prev.kind === 'belt' && prev.dir !== dir) { prev.dir = dir; G.w.changed(prev); }
    }
    placeAt(nx, ny, t.dir, d);
  });
  d.last = cell;
  if (belt) G.ui.renderToolInfo();
}
function deleteAt(x, y) { const b = G.w.get(x, y, G.r.layer); if (b) G.removeBuilding(b); }
function rotate(n) {
  if (G.tool) { G.tool.dir = (G.tool.dir + n) % 4; G.lastDir = G.tool.dir; G.ui.renderToolInfo(); sfx('rotate'); return; }
  const c = G.hover, b = c && G.w.get(c.x, c.y, G.r.layer);
  if (b && b.kind !== 'hub') { b.dir = (b.dir + n) % 4; G.w.changed(b); sfx('rotate'); }
}
function pipette() {
  const c = G.hover, b = c && G.w.get(c.x, c.y, G.r.layer);
  if (!b || b.kind === 'hub') { G.tool = null; G.ui.renderAll(); return; }
  G.tierOf[b.type] = b.tier;
  G.tool = { type: b.type, tier: G.tierFor(b.type), dir: b.dir };
  G.lastDir = b.dir;
  const cat = CATEGORIES.find(c2 => c2.types.includes(b.type));
  if (cat) G.cat = cat.id;
  G.ui.renderAll();
}
function clickSelect(x, y) {
  const c = G.r.pick(x, y);
  if (!c) return;
  const b = G.w.get(c.x, c.y, G.r.layer);
  if (!b) return;
  if (b.kind === 'hub') G.ui.open('storage');
  else if (CLICKABLE.has(b.kind)) G.ui.open('machine', b);
  else if (b.kind === 'coil' || b.kind === 'casing') {
    if (b.owner && G.w.buildings.has(b.owner)) G.ui.open('machine', b.owner);
    else G.ui.toast('This block is not part of an Electric Blast Furnace yet.');
  }
}

function bindInput(canvas) {
  canvas.addEventListener('contextmenu', e => e.preventDefault());
  canvas.addEventListener('pointerdown', e => {
    canvas.focus({ preventScroll: true });
    if (document.activeElement && document.activeElement.tagName === 'INPUT') document.activeElement.blur();
    try { canvas.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    input.mx = e.clientX; input.my = e.clientY; input.over = true;
    if (e.button === 1 || (e.button === 0 && e.altKey)) { input.drag = { mode: 'orbit' }; e.preventDefault(); return; }
    const cell = G.r.pick(e.clientX, e.clientY);
    if (e.button === 2) { input.drag = { mode: 'delete', last: cell }; if (cell) deleteAt(cell.x, cell.y); return; }
    if (e.button !== 0) return;
    if (G.tool) { input.drag = { mode: 'place', last: null, warned: false }; if (cell) dragPlace(cell); }
    else input.drag = { mode: 'pan', sx: e.clientX, sy: e.clientY };
  });
  canvas.addEventListener('pointermove', e => {
    const dx = e.clientX - input.mx, dy = e.clientY - input.my;
    input.mx = e.clientX; input.my = e.clientY; input.over = true;
    const d = input.drag;
    if (!d) return;
    if (d.mode === 'orbit') G.r.orbit(-dx * 0.008, dy * 0.006);
    else if (d.mode === 'pan') G.r.panPixels(dx, dy);
    else {
      const cell = G.r.pick(e.clientX, e.clientY);
      if (!cell) return;
      if (d.mode === 'place') dragPlace(cell);
      else if (d.mode === 'delete') {
        if (!d.last) { deleteAt(cell.x, cell.y); d.last = cell; return; }
        cellsBetween(d.last, cell, (x, y, dir, nx, ny) => deleteAt(nx, ny));
        d.last = cell;
      }
    }
  });
  const end = e => {
    const d = input.drag;
    input.drag = null;
    if (d && d.mode === 'pan' && Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 6) clickSelect(e.clientX, e.clientY);
  };
  canvas.addEventListener('pointerup', end);
  canvas.addEventListener('pointercancel', () => { input.drag = null; });
  canvas.addEventListener('pointerleave', () => { if (!input.drag) input.over = false; });
  canvas.addEventListener('wheel', e => { e.preventDefault(); G.r.zoom(Math.exp(Math.sign(e.deltaY) * Math.min(1, Math.abs(e.deltaY) / 100) * 0.15)); }, { passive: false });

  window.addEventListener('keydown', e => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) { if (e.key === 'Escape') e.target.blur(); return; }
    if (e.ctrlKey || e.metaKey) { if (e.code === 'KeyS') { e.preventDefault(); G.ui.toast(G.save() ? 'Game saved.' : 'Could not save.'); } return; }
    input.keys.add(e.code);
    const c = e.code;
    if (c === 'Tab') { e.preventDefault(); G.setLayer((G.r.layer + (e.shiftKey ? LAYERS - 1 : 1)) % LAYERS); return; }
    if (c === 'PageUp') return G.setLayer(G.r.layer + 1);
    if (c === 'PageDown') return G.setLayer(G.r.layer - 1);
    if (/^Digit\d$/.test(c)) {
      const n = +c[5];
      if (e.shiftKey) { const cat = CATEGORIES[n - 1]; if (cat) G.setCat(cat.id); }
      else { const cat = CATEGORIES.find(k => k.id === G.cat), type = cat.types[(n + 9) % 10]; if (type) G.selectTool(type); }
      return;
    }
    switch (c) {
      case 'KeyR': rotate(e.shiftKey ? 3 : 1); break;
      case 'KeyQ': pipette(); break;
      case 'BracketLeft': if (G.tool) G.setTier(G.tool.tier - 1); break;
      case 'BracketRight': if (G.tool) G.setTier(G.tool.tier + 1); break;
      case 'KeyE': case 'KeyI': G.ui.toggle('storage'); break;
      case 'KeyC': G.ui.toggle('codex'); break;
      case 'KeyG': G.ui.toggle('guide'); break;
      case 'KeyJ': G.ui.toggle('quests'); break;
      case 'KeyH': Object.assign(G.r.cam, { x: 0, z: 2 }); break;
      case 'KeyV': G.setView2D(!G.view2d); break;
      case 'Delete': case 'KeyX': if (G.hover) deleteAt(G.hover.x, G.hover.y); break;
      case 'Escape':
        if (G.ui.panel) G.ui.close();
        else if (G.tool) { G.tool = null; G.ui.renderAll(); }
        break;
    }
  });
  window.addEventListener('keyup', e => input.keys.delete(e.code));
  window.addEventListener('blur', () => { input.keys.clear(); input.drag = null; });
}

function keyPan(dt) {
  const k = input.keys;
  let x = 0, z = 0;
  if (k.has('KeyW') || k.has('ArrowUp')) z -= 1;
  if (k.has('KeyS') || k.has('ArrowDown')) z += 1;
  if (k.has('KeyA') || k.has('ArrowLeft')) x -= 1;
  if (k.has('KeyD') || k.has('ArrowRight')) x += 1;
  if (x || z) {
    const s = (G.r.cam.dist * 0.9 + 6) * dt * (k.has('ShiftLeft') || k.has('ShiftRight') ? 2.5 : 1);
    G.r.pan(x * s, z * s);
  }
}

function updateHover(now) {
  const d = input.drag;
  const cell = input.over && (!d || d.mode === 'place' || d.mode === 'delete') ? G.r.pick(input.mx, input.my) : null;
  G.hover = cell;
  const t = G.tool;
  let tipExtra = '';
  if (t && cell && (!d || d.mode === 'place')) {
    const res = G.w.canPlace(t.type, t.tier, cell.x, cell.y, G.r.layer, t.dir);
    G.r.setGhost(t, cell, res.ok);
    G.r.setHover(null);
    if (!res.ok) tipExtra = `<div class="red">${esc(res.reason)}</div>`;
  } else {
    G.r.setGhost(null);
    G.r.setHover(cell, d && d.mode === 'delete' ? 'delete' : cell ? 'select' : null);
  }
  // blast furnace outlines: where the structure of the furnace being placed, opened or hovered still needs blocks
  let fb = null;
  if (t && BT[t.type].multi && cell && (!d || d.mode === 'place')) fb = { x: cell.x, y: cell.y, z: G.r.layer, dir: t.dir };
  else if (G.ui.panel === 'machine' && G.ui.sel && BT[G.ui.sel.type].multi) fb = G.ui.sel;
  else if (!t && cell) { const h = G.w.get(cell.x, cell.y, G.r.layer); if (h && BT[h.type].multi) fb = h; else if (h && h.owner) fb = h.owner; }
  G.r.setStructure(fb ? G.r.structureCells(fb) : null);
  // world tooltip, throttled
  const same = cell && input.tipCell && cell.x === input.tipCell.x && cell.y === input.tipCell.y;
  if (!same || now - input.tipT > 150) {
    input.tipT = now; input.tipCell = cell;
    const html = cell && (!d || d.mode === 'place') ? (G.ui.worldTip(cell.x, cell.y) || '') + tipExtra : '';
    G.ui.setWorldTip(html || null);
  }
}

// ------------------------------------------------------------ events from the simulation
function processEvents() {
  const ev = G.w.events;
  if (!ev.length) return;
  const seen = [], bad = [];
  for (const e of ev) {
    if (e.type === 'seen') seen.push(e.item);
    else if (e.type === 'explode' || e.type === 'burn') { G.r.explode(e.x, e.y, e.z, e.type); bad.push(e); }
  }
  ev.length = 0;
  if (seen.length) G.ui.toastItems(seen);
  if (bad.length) {
    sfx('boom');
    const n = bad.length;
    G.ui.toast(`<div><div class="tt red">${bad.some(b => b.type === 'explode') ? 'Explosion!' : 'Cable burned!'}</div>${esc(bad[0].msg)}${n > 1 ? ` (+${n - 1} more)` : ''}<div class="muted">Use a cable and machines rated for the voltage, or a Transformer. Hazards can be turned off in Settings.</div></div>`, 'bad', 7000);
  }
}

// ------------------------------------------------------------ boot
function boot() {
  const canvas = document.getElementById('view');
  try { G.r = new Renderer(canvas); } catch (e) {
    document.getElementById('err').classList.remove('hidden');
    document.getElementById('err').textContent = 'Could not start WebGL: ' + e.message;
    return;
  }
  let loaded = null;
  try { const s = localStorage.getItem(SAVE_KEY); if (s) loaded = World.deserialize(s); } catch (e) { console.warn('could not load save', e); }
  if (loaded) { setWorld(loaded.world); applyExtra(loaded.extra); }
  else { const w = new World((Math.random() * 2 ** 31) | 0); w.events.length = 0; setWorld(w); Object.assign(G.r.cam, { x: 2, z: 2 }); }
  G.ui = new UI(G);
  bindInput(canvas);
  const resize = () => G.r.resize();
  window.addEventListener('resize', resize);
  resize();
  if (!loaded) G.ui.open('guide');
  setInterval(G.save, 15000);
  window.addEventListener('beforeunload', G.save);
  document.addEventListener('visibilitychange', () => { if (document.hidden) G.save(); });

  let last = performance.now(), acc = 0;
  const frame = now => {
    requestAnimationFrame(frame);
    const dt = Math.min(0.25, Math.max(0, (now - last) / 1000));
    last = now;
    if (!G.paused) {
      acc += dt;
      let n = 0;
      while (acc >= 1 / TPS && n < 10) { step(G.w); acc -= 1 / TPS; n++; }
      if (n === 10) acc = 0;
    }
    processEvents();
    keyPan(dt);
    updateHover(now);
    G.r.render(Math.min(1, acc * TPS), dt, !!G.tool);
  };
  requestAnimationFrame(frame);
}

window.addEventListener('error', e => {
  const el = document.getElementById('err');
  if (el) { el.classList.remove('hidden'); el.textContent = 'Error: ' + (e.message || e.error); }
});
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
