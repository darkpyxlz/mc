// Procedural pixel art (all original): 16x16 block textures, item icons and building icons.
// Browser only (uses canvas). Kept free of three.js so the UI can use it too.
import { ITEMS, BT, TIER_COLORS, TIERDEF, MATS, CABLE_ITEM } from './data.js';
import { SPRITES, GLYPHS, GLYPH_COLORS } from './sprites.js';

export const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
export function rgb(hex) { const n = parseInt(hex.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
const cl = v => (v < 0 ? 0 : v > 255 ? 255 : Math.round(v));
export const mul = (c, f) => [cl(c[0] * f), cl(c[1] * f), cl(c[2] * f)];
export const mix = (a, b, t) => [cl(a[0] + (b[0] - a[0]) * t), cl(a[1] + (b[1] - a[1]) * t), cl(a[2] + (b[2] - a[2]) * t)];
export const css = c => `rgb(${c[0]},${c[1]},${c[2]})`;
const WHITE = [255, 255, 255];

function rnd(seed) {
  let s = (Math.imul(seed | 0, 2654435761) ^ 0x9e3779b9) >>> 0 || 1;
  return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}
function strSeed(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619); return h >>> 0; }

const CACHE = new Map();
function cached(k, f) { let v = CACHE.get(k); if (v === undefined) { v = f(); CACHE.set(k, v); } return v; }

class Pix {
  constructor(w, h) { this.w = w; this.h = h; this.c = canvas(w, h); this.x = this.c.getContext('2d'); this.img = this.x.createImageData(w, h); this.d = this.img.data; }
  set(x, y, c, a = 255) {
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    const i = (y * this.w + x) * 4, d = this.d;
    d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = a;
  }
  done() { this.x.putImageData(this.img, 0, 0); return this.c; }
}

// ------------------------------------------------------------------ ground tiles
const GRASS = [100, 164, 64];
export function grassTile(v) {
  return cached('grass' + v, () => {
    const p = new Pix(16, 16), r = rnd(1000 + v);
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
      const q = r();
      p.set(x, y, mul(GRASS, q < 0.12 ? 0.8 : q < 0.42 ? 0.9 : q < 0.86 ? 1 : 1.1));
    }
    if (v >= 4) { // a small flower seen from above
      const cx = 4 + Math.floor(r() * 8), cy = 4 + Math.floor(r() * 8);
      const petal = v === 4 ? [210, 40, 40] : v === 5 ? [240, 210, 50] : [150, 120, 230];
      const mid = v === 5 ? [250, 160, 40] : [250, 220, 80];
      for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) p.set(cx + dx, cy + dy, petal);
      p.set(cx, cy, mid);
    }
    return p.done();
  });
}
function stonePix(seed) {
  const p = new Pix(16, 16), r = rnd(seed), base = [126, 126, 128];
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
    const q = r();
    p.set(x, y, mul(base, q < 0.1 ? 0.76 : q < 0.36 ? 0.88 : q < 0.86 ? 1 : 1.1));
  }
  for (let i = 0; i < 5; i++) {
    const x = Math.floor(r() * 14), y = Math.floor(r() * 16);
    for (let k = 0; k < 2 + Math.floor(r() * 2); k++) p.set(x + k, y, mul(base, 0.72));
  }
  return p;
}
export function oreTile(id) {
  return cached('ore:' + id, () => {
    const seed = strSeed(id), p = stonePix(seed), r = rnd(seed + 7);
    const c = rgb(ITEMS[id].color);
    const pts = [[0, 0], [1, 0], [0, 1], [1, 1], [-1, 0], [0, -1]];
    for (let k = 0; k < 5; k++) {
      const cx = 1 + Math.floor(r() * 13), cy = 1 + Math.floor(r() * 13);
      const n = 3 + Math.floor(r() * 3);
      for (let i = 0; i < n; i++) p.set(cx + pts[i][0], cy + pts[i][1], mul(c, 0.82 + r() * 0.3));
      p.set(cx, cy, mix(c, WHITE, 0.38));
      p.set(cx + 1, cy + 1, mul(c, 0.58));
    }
    return p.done();
  });
}
export function sandTile() {
  return cached('sand', () => {
    const p = new Pix(16, 16), r = rnd(31), base = [219, 205, 158];
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
      const q = r();
      p.set(x, y, mul(base, q < 0.08 ? 0.82 : q < 0.4 ? 0.93 : q < 0.9 ? 1 : 1.05));
    }
    return p.done();
  });
}
export function waterTile() {
  return cached('water', () => {
    const p = new Pix(16, 16), r = rnd(41), base = [50, 98, 204];
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) p.set(x, y, mul(base, 0.9 + r() * 0.14));
    for (let i = 0; i < 7; i++) {
      const x = Math.floor(r() * 13), y = Math.floor(r() * 16), n = 2 + Math.floor(r() * 4);
      for (let k = 0; k < n; k++) p.set((x + k) % 16, y, mix(base, WHITE, 0.28));
    }
    return p.done();
  });
}
export function oilTile() {
  return cached('oil', () => {
    const p = new Pix(16, 16), r = rnd(51), base = [28, 25, 34];
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) p.set(x, y, mul(base, 0.8 + r() * 0.4));
    const sheen = [[96, 64, 130], [44, 96, 110], [120, 100, 60]];
    for (let i = 0; i < 10; i++) {
      const x = Math.floor(r() * 15), y = Math.floor(r() * 16), c = sheen[i % 3];
      p.set(x, y, c); p.set(x + 1, y, mul(c, 0.7));
    }
    return p.done();
  });
}
export function logTop() {
  return cached('logtop', () => {
    const p = new Pix(16, 16), r = rnd(61);
    const bark = [92, 66, 38], a = [196, 160, 104], b = [168, 132, 80];
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
      const d = Math.max(Math.abs(x - 7.5), Math.abs(y - 7.5));
      const c = d > 6.6 ? mul(bark, 0.85 + r() * 0.3) : (Math.floor(d) % 2 ? a : b);
      p.set(x, y, mul(c, 0.94 + r() * 0.1));
    }
    p.set(10, 5, [230, 150, 50]); p.set(11, 5, [200, 120, 40]); // rubber resin spot
    return p.done();
  });
}
export function barkTile() {
  return cached('bark', () => {
    const p = new Pix(16, 16), r = rnd(71), base = [104, 76, 44];
    for (let x = 0; x < 16; x++) {
      const col = x % 4 === 0 ? 0.7 : x % 4 === 2 ? 1.08 : 0.94;
      for (let y = 0; y < 16; y++) p.set(x, y, mul(base, col * (0.9 + r() * 0.18)));
    }
    return p.done();
  });
}
export function glassTile() {
  return cached('glass', () => {
    const p = new Pix(16, 16), fr = [226, 240, 246];
    for (let i = 0; i < 16; i++) { p.set(i, 0, fr); p.set(i, 15, fr); p.set(0, i, fr); p.set(15, i, fr); }
    for (const [x, y] of [[3, 2], [2, 3], [4, 2], [2, 4], [11, 12], [12, 11], [12, 12]]) p.set(x, y, WHITE);
    return p.done();
  });
}
export function groundTile(resId) {
  const it = ITEMS[resId];
  switch (it.tex) {
    case 'sand': return sandTile();
    case 'water': return waterTile();
    case 'oil': return oilTile();
    case 'log': return logTop();
    default: return oreTile(resId);
  }
}

// ------------------------------------------------------------------ machine blocks
const PANEL = [38, 38, 42], PANEL_D = [22, 22, 26], PANEL_L = [74, 74, 80];
const IRON = [196, 198, 206];
export function hullColor(t) { return rgb(MATS[TIERDEF[t].M].color); }
export function blockTint(type, tier) {
  const k = BT[type].kind;
  if (k === 'splitter' || k === 'filter' || k === 'trash') return IRON;
  return hullColor(tier);
}
export function blockHeight(type) {
  const k = BT[type].kind;
  if (k === 'splitter' || k === 'filter') return 0.5;
  if (k === 'trash') return 0.8;
  return 1;
}
function casingPix(tint, seed) {
  const p = new Pix(16, 16), r = rnd(seed);
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
    let f = 0.84 + r() * 0.08;
    if (x === 0 || y === 0 || x === 15 || y === 15) f = 0.5;
    else if (x === 1 || y === 1) f = 1.0;
    else if (x === 14 || y === 14) f = 0.64;
    p.set(x, y, mul(tint, f));
  }
  for (const [x, y] of [[3, 3], [12, 3], [3, 12], [12, 12]]) { p.set(x, y, mul(tint, 1.04)); p.set(x + 1, y + 1, mul(tint, 0.58)); }
  return p;
}
function drawGlyph(p, g, x0, y0) {
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
    const ch = g[y][x];
    if (ch !== '.') p.set(x0 + x, y0 + y, rgb(GLYPH_COLORS[ch]));
  }
}
function panel(p, ring) {
  for (let i = 2; i <= 13; i++) { p.set(i, 2, ring); p.set(i, 13, ring); p.set(2, i, ring); p.set(13, i, ring); }
  for (let y = 3; y <= 12; y++) for (let x = 3; x <= 12; x++) p.set(x, y, (y === 3 || x === 3) ? PANEL_D : (y === 12 || x === 12) ? PANEL_L : PANEL);
}
function arrowRight(p) {
  const A = [255, 206, 60];
  for (let y = 5; y <= 10; y++) p.set(13, y, A);
  for (let y = 6; y <= 9; y++) p.set(14, y, A);
  p.set(15, 7, A); p.set(15, 8, A);
}
const NO_ARROW = new Set(['trash', 'battery', 'bus_in']);
const GLYPH_HUB = ['..YYYY..', '.YNNNNY.', 'YNNNNNNY', 'YYYYYYYY', 'YNNSSNNY', 'YNNSSNNY', 'YNNNNNNY', 'YYYYYYYY'];

// 64x16 atlas: side | top | front | bottom
export function blockAtlas(type, tier) {
  return cached(`blk:${type}:${tier}`, () => {
    const d = BT[type];
    const tint = blockTint(type, tier);
    const glyph = GLYPHS[type] || GLYPHS.assembler;
    const logi = d.kind === 'splitter' || d.kind === 'filter' || d.kind === 'trash';
    const ring = logi ? [92, 92, 98] : rgb(TIER_COLORS[tier]);
    const side = casingPix(tint, 13);
    if (d.kind === 'trash') drawGlyph(side, glyph, 4, 4);
    else if (!logi) for (const y of [5, 8, 11]) for (let x = 4; x <= 11; x++) { side.set(x, y, mul(tint, 0.34)); side.set(x, y + 1, mul(tint, 1.02)); }
    const top = casingPix(tint, 11);
    panel(top, ring);
    drawGlyph(top, glyph, 4, 4);
    if (!NO_ARROW.has(d.kind)) arrowRight(top);
    const front = casingPix(tint, 12);
    if (logi) { if (d.kind !== 'trash') for (let y = 9; y <= 12; y++) for (let x = 5; x <= 10; x++) front.set(x, y, PANEL); }
    else { panel(front, [232, 140, 40]); drawGlyph(front, glyph, 4, 4); }
    const bottom = casingPix(mul(tint, 0.75), 14);
    const c = canvas(64, 16), x = c.getContext('2d');
    x.drawImage(side.done(), 0, 0); x.drawImage(top.done(), 16, 0); x.drawImage(front.done(), 32, 0); x.drawImage(bottom.done(), 48, 0);
    return c;
  });
}
export function hullTop(t) {
  return cached('hulltop' + t, () => { const p = casingPix(hullColor(t), 11); panel(p, rgb(TIER_COLORS[t])); return p.done(); });
}
export function casingTex(tint, seed = 13) { return cached(`cas:${tint}:${seed}`, () => casingPix(tint, seed).done()); }

// ------------------------------------------------------------------ logistics
export function beltTop() {
  return cached('belttop', () => {
    const p = new Pix(16, 16), r = rnd(81), base = [60, 60, 66];
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) p.set(x, y, mul(base, 0.9 + r() * 0.16));
    for (let x = 0; x < 16; x++) {
      p.set(x, 0, [150, 150, 158]); p.set(x, 15, [150, 150, 158]);
      p.set(x, 1, [98, 98, 106]); p.set(x, 14, [98, 98, 106]);
      if (x % 4 === 1) { p.set(x, 0, [200, 200, 206]); p.set(x, 15, [200, 200, 206]); }
    }
    const C = [214, 214, 220];
    for (const x0 of [1, 9]) for (let k = 0; k < 4; k++) for (let t = 0; t < 2; t++) { p.set(x0 + k + t, 4 + k, C); p.set(x0 + k + t, 11 - k, C); }
    return p.done();
  });
}
export function beltSide() {
  return cached('beltside', () => {
    const p = new Pix(16, 16), r = rnd(91), base = [118, 118, 126];
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) p.set(x, y, mul(base, (y > 11 ? 0.7 : 1) * (0.9 + r() * 0.14)));
    for (let x = 1; x < 16; x += 4) p.set(x, 6, [190, 190, 198]);
    return p.done();
  });
}
// 48x16: side | top | bottom.  Glass with a frame, transparent middle
export function liftAtlas(up) {
  return cached('lift' + up, () => {
    const fr = [186, 188, 198], frD = [120, 122, 132], A = [255, 206, 60];
    const side = new Pix(16, 16);
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
      if (x <= 1 || x >= 14) side.set(x, y, x === 1 || x === 14 ? frD : fr);
    }
    for (const [x, y] of [[3, 2], [4, 3], [5, 4], [3, 3]]) side.set(x, y, WHITE, 230);
    // chevron arrow in the middle
    for (let k = 0; k < 4; k++) for (let t = 0; t < 2; t++) {
      const y = up ? 5 + k + t : 10 - k - t;
      side.set(7 - k, y, A); side.set(8 + k, y, A);
    }
    const top = new Pix(16, 16);
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
      const e = x <= 1 || y <= 1 || x >= 14 || y >= 14;
      if (e) top.set(x, y, (x === 0 || y === 0 || x === 15 || y === 15) ? frD : fr);
    }
    arrowRight(top);
    const bottom = casingPix(fr, 3);
    const c = canvas(48, 16), x = c.getContext('2d');
    x.drawImage(side.done(), 0, 0); x.drawImage(top.done(), 16, 0); x.drawImage(bottom.done(), 32, 0);
    return c;
  });
}
export function cableTex() {
  return cached('cable', () => {
    const p = new Pix(16, 16), r = rnd(101);
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
      const edge = x === 0 || y === 0 || x === 15 || y === 15;
      p.set(x, y, mul([236, 236, 236], edge ? 0.6 : y < 4 ? 1.02 + r() * 0.04 : 0.88 + r() * 0.08));
    }
    return p.done();
  });
}
function planksPix(seed) {
  const p = new Pix(16, 16), r = rnd(seed), base = [170, 126, 76];
  for (let pl = 0; pl < 4; pl++) {
    const f = 0.9 + r() * 0.14;
    for (let y = pl * 4; y < pl * 4 + 4; y++) for (let x = 0; x < 16; x++) {
      let g = f * (0.94 + r() * 0.08);
      if (y === pl * 4 + 3) g *= 0.68;
      p.set(x, y, mul(base, g));
    }
    const nx = Math.floor(r() * 12) + 2;
    p.set(nx, pl * 4 + 1, mul(base, 0.6));
  }
  const dark = [88, 60, 34], iron = [150, 150, 158];
  for (let i = 0; i < 16; i++) { p.set(i, 0, dark); p.set(i, 15, dark); p.set(0, i, dark); p.set(15, i, dark); }
  for (const [x, y] of [[0, 0], [14, 0], [0, 14], [14, 14]]) { p.set(x, y, iron); p.set(x + 1, y, iron); p.set(x, y + 1, iron); p.set(x + 1, y + 1, mul(iron, 0.7)); }
  return p;
}
export function hubSide() { return cached('hubside', () => planksPix(111).done()); }
export function hubTop() {
  return cached('hubtop', () => {
    const c = canvas(48, 48), x = c.getContext('2d');
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) x.drawImage(planksPix(120 + i * 3 + j).done(), i * 16, j * 16);
    const p = planksPix(130);
    panel(p, [240, 200, 60]);
    drawGlyph(p, GLYPH_HUB, 4, 4);
    x.drawImage(p.done(), 16, 16);
    return c;
  });
}
export function gridTex() {
  return cached('grid', () => {
    const p = new Pix(16, 16);
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
      if (x === 0 || y === 0) p.set(x, y, WHITE, 90);
      else p.set(x, y, [190, 225, 255], 26);
    }
    return p.done();
  });
}
export function smokeTex() {
  return cached('smoke', () => {
    const p = new Pix(8, 8), r = rnd(141);
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      const d = Math.hypot(x - 3.5, y - 3.5);
      if (d < 3.6 - r() * 0.8) p.set(x, y, mul(WHITE, 0.8 + r() * 0.2));
    }
    return p.done();
  });
}

// ------------------------------------------------------------------ isometric icons
function crop(c, i, w = 16) { const o = canvas(w, w); o.getContext('2d').drawImage(c, i * w, 0, w, w, 0, 0, w, w); return o; }
// left = south face, right = east face (front side of a building), h = height fraction
function iso(x, top, left, right, h = 1) {
  x.imageSmoothingEnabled = false;
  const dy = 16 * (1 - h), sh = 16 * h;
  const face = (img, a, b, c, d, e, f, dark, sy, sH) => {
    x.save();
    x.setTransform(a, b, c, d, e, f);
    x.drawImage(img, 0, sy, 16, sH, 0, 0, 16, sH);
    if (dark) { x.globalCompositeOperation = 'source-atop'; x.fillStyle = `rgba(0,0,0,${dark})`; x.fillRect(0, 0, 16, sH); }
    x.restore();
  };
  face(left, 1, 0.5, 0, 1, 0, 8 + dy, 0.22, 16 - sh, sh);
  face(right, 1, -0.5, 0, 1, 16, 16 + dy, 0.4, 16 - sh, sh);
  face(top, 1, 0.5, -1, 0.5, 16, dy, 0, 0, 16);
}

// ------------------------------------------------------------------ item icons
function palette(it) {
  const c = rgb(it.color);
  const base = it.shape === 'hot' ? mix(c, [255, 120, 30], 0.6) : c;
  const T = it.tier != null ? rgb(TIER_COLORS[it.tier]) : c;
  return {
    O: mul(base, 0.42), D: mul(base, 0.72), B: base, L: mix(base, WHITE, 0.3), H: mix(base, WHITE, 0.62),
    K: [22, 22, 26], k: [62, 62, 68], W: WHITE, w: [200, 200, 206], g: [138, 138, 144], S: [184, 186, 196], s: [110, 112, 124],
    Y: [246, 210, 58], y: [170, 132, 40], C: [232, 136, 66], c: [150, 76, 36], G: [44, 132, 58], q: [96, 186, 108],
    R: [218, 56, 40], r: [130, 28, 20], U: [60, 106, 230], v: [30, 44, 136], A: [206, 234, 246], a: [140, 184, 206],
    F: base, f: mul(base, 0.72), l: mix(base, WHITE, 0.35), E: mix(base, WHITE, 0.75), N: [138, 90, 48], n: [92, 58, 30],
    T, t: mul(T, 0.62), u: mix(T, WHITE, 0.45),
  };
}
export function itemIcon(id) {
  return cached('icon:' + id, () => {
    const it = ITEMS[id];
    const c = canvas(32, 32), x = c.getContext('2d');
    x.imageSmoothingEnabled = false;
    if (!it) return c;
    if (it.shape === 'ore') { const t = oreTile(id); iso(x, t, t, t); return c; }
    if (it.shape === 'block') {
      if (it.tex === 'log') iso(x, logTop(), barkTile(), barkTile());
      else if (it.tex === 'glass') iso(x, glassTile(), glassTile(), glassTile());
      else { const t = sandTile(); iso(x, t, t, t); }
      return c;
    }
    if (it.shape === 'hull') { const s = casingTex(hullColor(it.tier)); iso(x, hullTop(it.tier), s, s); return c; }
    const sp = SPRITES[it.shape];
    const p = new Pix(16, 16);
    if (!sp) { for (let y = 4; y < 12; y++) for (let xx = 4; xx < 12; xx++) p.set(xx, y, rgb(it.color)); }
    else {
      const pal = palette(it);
      for (let y = 0; y < 16; y++) {
        const row = sp[y];
        for (let xx = 0; xx < 16; xx++) { const ch = row[xx]; if (ch !== '.' && pal[ch]) p.set(xx, y, pal[ch]); }
      }
    }
    x.drawImage(p.done(), 0, 0, 32, 32);
    return c;
  });
}

let ATLAS = null;
export function itemAtlas() {
  if (ATLAS) return ATLAS;
  const ids = Object.keys(ITEMS), cols = 32, S = 32;
  const rows = Math.ceil(ids.length / cols);
  const c = canvas(cols * S, rows * S), x = c.getContext('2d');
  x.imageSmoothingEnabled = false;
  const index = {};
  ids.forEach((id, i) => { index[id] = i; x.drawImage(itemIcon(id), (i % cols) * S, Math.floor(i / cols) * S); });
  ATLAS = { canvas: c, cols, rows, size: S, index, url: c.toDataURL() };
  return ATLAS;
}

export function buildingIcon(type, tier) {
  return cached(`bicon:${type}:${tier}`, () => {
    const d = BT[type];
    const c = canvas(32, 32), x = c.getContext('2d');
    x.imageSmoothingEnabled = false;
    switch (d.kind) {
      case 'belt': iso(x, beltTop(), beltSide(), beltSide(), 0.25); break;
      case 'lift': { const a = liftAtlas(!!d.up); const s = crop(a, 0); iso(x, crop(a, 1), s, s); break; }
      case 'cable': x.drawImage(itemIcon(CABLE_ITEM[tier]), 0, 0); break;
      case 'hub': iso(x, crop(hubTop(), 1, 16), hubSide(), hubSide()); break;
      default: { const a = blockAtlas(type, tier); iso(x, crop(a, 1), crop(a, 0), crop(a, 2), blockHeight(type)); }
    }
    return c.toDataURL();
  });
}

// progress arrow for recipe views (Minecraft-furnace-like, original drawing)
export function arrowURL(fill = false) {
  return cached('arrow' + fill, () => {
    const p = new Pix(22, 15), c = fill ? [255, 255, 255] : [139, 139, 139];
    for (let y = 6; y <= 8; y++) for (let x = 0; x <= 13; x++) p.set(x, y, c);
    for (let k = 0; k < 8; k++) for (let y = 7 - (7 - k); y <= 7 + (7 - k); y++) p.set(14 + k, y, c);
    return p.done().toDataURL();
  });
}
