// Procedural art (all original). The world and buildings are drawn in a clean, mostly white style;
// items and machine emblems are 16x16 pixel icons in a blocky voxel-game style.
// Browser only (uses canvas). Kept free of three.js so the UI can use it too.
import { ITEMS, BT, TIER_COLORS, TIERDEF, MATS, CABLE_ITEM } from './data.js';
import { SPRITES, GLYPHS, GLYPH_COLORS, CHEST, CHEST_COLORS } from './sprites.js';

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

// ------------------------------------------------------------------ stone-style block textures (item icons only)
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
// ------------------------------------------------------------------ white world: ground under resources
// The ground is near-white; deposits are pale tiles with ore-like speckles (logs show a small log-top icon).
export const GROUND = [245, 246, 248];
const PALE = [247, 248, 250];
function fillNoise(p, c, r, amp = 0.025) {
  for (let y = 0; y < p.h; y++) for (let x = 0; x < p.w; x++) p.set(x, y, mul(c, 1 - amp + r() * amp * 2));
}
export function groundRes(id, v = 0) {
  return cached(`gr:${id}:${v}`, () => {
    const it = ITEMS[id], c = rgb(it.color), p = new Pix(16, 16), r = rnd(strSeed(id) + v * 7919);
    switch (it.tex) {
      case 'water': {
        fillNoise(p, [214, 231, 250], r, 0.012);
        for (let i = 0; i < 4; i++) {
          const x = Math.floor(r() * 12), y = 1 + Math.floor(r() * 14), n = 3 + Math.floor(r() * 3);
          for (let k = 0; k < n; k++) p.set((x + k) % 16, y, k === 0 ? WHITE : [174, 205, 242]);
        }
        break;
      }
      case 'oil': {
        fillNoise(p, [231, 228, 237], r, 0.015);
        for (let i = 0; i < 4; i++) {
          const x = 1 + Math.floor(r() * 13), y = 1 + Math.floor(r() * 13);
          for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) p.set(x + dx, y + dy, [52, 44, 62]);
          p.set(x, y, [118, 96, 150]);
        }
        break;
      }
      case 'sand': {
        fillNoise(p, [244, 237, 216], r, 0.015);
        for (let i = 0; i < 16; i++) p.set(Math.floor(r() * 16), Math.floor(r() * 16), r() < 0.5 ? [218, 202, 156] : [200, 182, 132]);
        break;
      }
      case 'log': { // a small log seen from above, on a pale green tile
        fillNoise(p, [229, 240, 223], r, 0.015);
        const O = [78, 54, 30], bark = [124, 88, 50], a = [210, 174, 116], b = [184, 146, 90];
        for (let y = 3; y <= 12; y++) for (let x = 3; x <= 12; x++) {
          const edge = x === 3 || x === 12 || y === 3 || y === 12;
          const corner = (x === 3 || x === 12) && (y === 3 || y === 12);
          if (corner) continue;
          const d = Math.max(Math.abs(x - 7.5), Math.abs(y - 7.5));
          p.set(x, y, edge ? O : d > 3.6 ? bark : Math.floor(d) % 2 ? a : b);
        }
        break;
      }
      default: { // ore: pale stone tinted by the ore, with speckle clusters
        fillNoise(p, mix(c, PALE, 0.84), r, 0.02);
        const pts = [[0, 0], [1, 0], [0, 1], [1, 1], [-1, 0], [0, -1]];
        for (let k = 0; k < 4; k++) {
          const cx = 2 + Math.floor(r() * 12), cy = 2 + Math.floor(r() * 12), n = 3 + Math.floor(r() * 3);
          for (let i = 0; i < n; i++) p.set(cx + pts[i][0], cy + pts[i][1], mul(c, 0.86 + r() * 0.22));
          p.set(cx, cy, mix(c, WHITE, 0.4));
          p.set(cx + 1, cy + 1, mul(c, 0.6));
        }
      }
    }
    return p.done();
  });
}

// ------------------------------------------------------------------ white machine blocks (32x32 faces)
export const FS = 32;
const BODY = [246, 247, 249], EDGE = [176, 184, 196], INK = [58, 64, 76], OUTLINE = [38, 42, 50];
export function hullColor(t) { return rgb(MATS[TIERDEF[t].M].color); }
const isLogi = type => { const k = BT[type].kind; return k === 'splitter' || k === 'filter' || k === 'trash'; };
export function blockHeight(type) {
  const k = BT[type].kind;
  if (k === 'splitter' || k === 'filter') return 0.5;
  if (k === 'trash') return 0.8;
  return 1;
}
// machine bodies are white with a faint tint of their hull material
export function bodyColor(type, tier) { return isLogi(type) ? BODY : mix(BODY, hullColor(tier), 0.1); }
const glyphColor = ch => GLYPH_COLORS[ch] && rgb(GLYPH_COLORS[ch]);
function rect(p, x0, y0, x1, y1, c) { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) p.set(x, y, c); }
function face(body, N = FS) { const p = new Pix(N, N); rect(p, 0, 0, N - 1, N - 1, EDGE); rect(p, 1, 1, N - 2, N - 2, body); return p; }
function ring(p, c, i0, w, N = FS) {
  const d = mul(c, 0.72);
  for (let k = 0; k < w; k++) {
    const a = i0 + k, b = N - 1 - a, col = k === 0 && w > 1 ? d : c;
    for (let i = a; i <= b; i++) { p.set(i, a, col); p.set(i, b, col); p.set(a, i, col); p.set(b, i, col); }
  }
}
// Pixel icon with a dark outline one icon-pixel wide and a little top light / bottom shade, scaled by s.
// rows: array of strings ('.' = empty); colorOf(ch) -> [r,g,b]. Covers (rows+2)*s pixels starting at x0,y0.
export function drawIcon(p, rows, colorOf, x0, y0, s, outline = OUTLINE) {
  const H = rows.length, W = rows[0].length;
  const on = (x, y) => x >= 0 && y >= 0 && x < W && y < H && rows[y][x] !== '.';
  for (let y = -1; y <= H; y++) for (let x = -1; x <= W; x++) {
    let c = null;
    if (on(x, y)) {
      c = colorOf(rows[y][x]);
      if (!c) continue;
    } else if (outline && (on(x - 1, y) || on(x + 1, y) || on(x, y - 1) || on(x, y + 1))) c = outline;
    if (!c) continue;
    const lit = on(x, y) && !on(x, y - 1), shade = on(x, y) && !on(x, y + 1);
    for (let sy = 0; sy < s; sy++) for (let sx = 0; sx < s; sx++) {
      let col = c;
      if (s > 1 && lit && sy === 0) col = mix(c, WHITE, 0.25);
      else if (s > 1 && shade && sy === s - 1) col = mul(c, 0.84);
      p.set(x0 + (x + 1) * s + sx, y0 + (y + 1) * s + sy, col);
    }
  }
}
function arrowR(p, N = FS) { // output marker on the +X edge of a top face
  for (let k = 0; k < 5; k++) for (let y = 11 + k; y <= 20 - k; y++) p.set(N - 6 + k, y, INK);
}
const NO_ARROW = new Set(['trash', 'battery', 'bus_in']);
const glyphOf = type => GLYPHS[type] || GLYPHS.assembler;

function topFace(type, tier) {
  const d = BT[type], logi = isLogi(type), p = face(bodyColor(type, tier));
  ring(p, logi ? [168, 176, 188] : rgb(TIER_COLORS[tier]), 2, logi ? 1 : 2);
  drawIcon(p, glyphOf(type), glyphColor, 6, 6, 2);
  if (!NO_ARROW.has(d.kind)) arrowR(p);
  return p;
}
function stripe(p, c) { rect(p, 1, 4, FS - 2, 4, mul(c, 0.72)); rect(p, 1, 5, FS - 2, 6, c); }
function sideFace(type, tier) {
  const d = BT[type], body = bodyColor(type, tier), p = face(body);
  rect(p, 1, FS - 4, FS - 2, FS - 2, mul(body, 0.94));
  if (d.kind === 'trash') { drawIcon(p, glyphOf(type), glyphColor, 6, 8, 2); return p; }
  if (isLogi(type)) return p;
  stripe(p, rgb(TIER_COLORS[tier]));
  for (const y of [12, 16, 20]) { rect(p, 9, y, 22, y, mul(body, 0.8)); rect(p, 9, y + 1, 22, y + 1, WHITE); }
  return p;
}
function frontFace(type, tier) {
  const d = BT[type], body = bodyColor(type, tier), p = face(body);
  rect(p, 1, FS - 4, FS - 2, FS - 2, mul(body, 0.94));
  if (isLogi(type)) {
    if (d.kind === 'trash') drawIcon(p, glyphOf(type), glyphColor, 6, 8, 2);
    else { rect(p, 10, 18, 21, 26, OUTLINE); rect(p, 11, 19, 20, 25, [86, 94, 108]); }
    return p;
  }
  stripe(p, rgb(TIER_COLORS[tier]));
  drawIcon(p, glyphOf(type), glyphColor, 6, 8, 2);
  return p;
}
// 128x32 atlas: side | top | front | bottom
export function blockAtlas(type, tier) {
  return cached(`blk:${type}:${tier}`, () => {
    const c = canvas(FS * 4, FS), x = c.getContext('2d');
    x.drawImage(sideFace(type, tier).done(), 0, 0);
    x.drawImage(topFace(type, tier).done(), FS, 0);
    x.drawImage(frontFace(type, tier).done(), FS * 2, 0);
    x.drawImage(face(mul(bodyColor(type, tier), 0.88)).done(), FS * 3, 0);
    return c;
  });
}

// hull items keep a metal look (they are item icons, not buildings)
const PANEL = [38, 38, 42], PANEL_D = [22, 22, 26], PANEL_L = [74, 74, 80];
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
function panel(p, ring) {
  for (let i = 2; i <= 13; i++) { p.set(i, 2, ring); p.set(i, 13, ring); p.set(2, i, ring); p.set(13, i, ring); }
  for (let y = 3; y <= 12; y++) for (let x = 3; x <= 12; x++) p.set(x, y, (y === 3 || x === 3) ? PANEL_D : (y === 12 || x === 12) ? PANEL_L : PANEL);
}
export function hullTop(t) {
  return cached('hulltop' + t, () => { const p = casingPix(hullColor(t), 11); panel(p, rgb(TIER_COLORS[t])); return p.done(); });
}
export function casingTex(tint, seed = 13) { return cached(`cas:${tint}:${seed}`, () => casingPix(tint, seed).done()); }

// ------------------------------------------------------------------ logistics (32x32)
export function beltTop() {
  return cached('belttop', () => {
    const p = new Pix(32, 32), C = [146, 156, 170];
    rect(p, 0, 0, 31, 31, [216, 221, 228]);
    rect(p, 0, 0, 31, 0, [150, 158, 171]); rect(p, 0, 1, 31, 2, [178, 186, 197]);
    rect(p, 0, 29, 31, 30, [178, 186, 197]); rect(p, 0, 31, 31, 31, [150, 158, 171]);
    for (const x0 of [3, 19]) for (let k = 0; k < 7; k++) for (let t = 0; t < 3; t++) { p.set(x0 + k + t, 9 + k, C); p.set(x0 + k + t, 22 - k, C); }
    return p.done();
  });
}
export function beltSide() { // only the bottom 4 rows show on the thin belt
  return cached('beltside', () => {
    const p = new Pix(32, 32);
    rect(p, 0, 0, 31, 31, [196, 203, 212]);
    rect(p, 0, 28, 31, 28, [232, 235, 240]);
    rect(p, 0, 29, 31, 31, [178, 186, 197]);
    return p.done();
  });
}
// 96x32: side | top | bottom.  White frame and glass (the clear middle is cut out by alphaTest)
export function liftAtlas(up) {
  return cached('lift' + up, () => {
    const S = 32, fr = [238, 241, 245], frD = [168, 176, 189], glint = [198, 222, 246];
    const side = new Pix(S, S);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      if (x <= 2 || x >= S - 3 || y <= 1 || y >= S - 2) side.set(x, y, x === 0 || x === S - 1 || y === 0 || y === S - 1 ? frD : fr);
    }
    for (const [x, y] of [[6, 5], [7, 6], [8, 7], [6, 6], [7, 7], [24, 24], [25, 25]]) side.set(x, y, glint);
    for (let k = 0; k < 6; k++) for (let t = 0; t < 3; t++) {
      const y = up ? 10 + k + t : 21 - k - t;
      side.set(15 - k, y, INK); side.set(16 + k, y, INK);
    }
    const top = new Pix(S, S);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      if (x <= 2 || y <= 2 || x >= S - 3 || y >= S - 3) top.set(x, y, x === 0 || y === 0 || x === S - 1 || y === S - 1 ? frD : fr);
    }
    arrowR(top);
    const c = canvas(S * 3, S), x = c.getContext('2d');
    x.drawImage(side.done(), 0, 0); x.drawImage(top.done(), S, 0); x.drawImage(face(fr).done(), S * 2, 0);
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
const chestColor = ch => CHEST_COLORS[ch] && rgb(CHEST_COLORS[ch]);
export function hubSide() {
  return cached('hubside', () => {
    const p = face(BODY);
    rect(p, 1, FS - 4, FS - 2, FS - 2, mul(BODY, 0.94));
    for (const [x, y] of [[4, 4], [27, 4], [4, 23], [27, 23]]) { p.set(x, y, EDGE); p.set(x + 1, y + 1, WHITE); }
    return p.done();
  });
}
export function hubTop() { // 96x96 over the 3x3 top
  return cached('hubtop', () => {
    const p = face(BODY, 96);
    ring(p, [218, 170, 60], 6, 2, 96);
    drawIcon(p, CHEST, chestColor, 21, 21, 3, null);
    return p.done();
  });
}
// thin lines on every tile edge (the lines sit on both texture borders so repeats meet as one line)
export function gridTex() {
  return cached('grid', () => {
    const p = new Pix(64, 64), L = [60, 70, 86];
    for (let i = 0; i < 64; i++) { p.set(i, 0, L); p.set(i, 63, L); p.set(0, i, L); p.set(63, i, L); }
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

// ------------------------------------------------------------------ isometric item icons (ores, blocks, hulls)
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

// Building icons: the building seen from above on a 48x48 tile, with its pixel emblem.
export const BICON = 48;
function tile(body, N = BICON) {
  const p = face(body, N);
  for (const [x, y] of [[0, 0], [N - 1, 0], [0, N - 1], [N - 1, N - 1]]) p.set(x, y, WHITE, 0);
  for (const [x, y] of [[1, 1], [N - 2, 1], [1, N - 2], [N - 2, N - 2]]) p.set(x, y, EDGE);
  return p;
}
export function buildingIcon(type, tier) {
  return cached(`bicon:${type}:${tier}`, () => {
    const d = BT[type], N = BICON;
    const c = canvas(N, N), x = c.getContext('2d');
    x.imageSmoothingEnabled = false;
    if (d.kind === 'belt' || d.kind === 'lift' || d.kind === 'cable' || d.kind === 'hub') {
      x.drawImage(tile(BODY).done(), 0, 0);
      if (d.kind === 'belt') x.drawImage(beltTop(), 8, 8);
      else if (d.kind === 'lift') x.drawImage(liftAtlas(!!d.up), 0, 0, 32, 32, 8, 8, 32, 32);
      else if (d.kind === 'cable') x.drawImage(itemIcon(CABLE_ITEM[tier]), 8, 8);
      else { const p = new Pix(N, N); drawIcon(p, CHEST, chestColor, 6, 6, 2, null); x.drawImage(p.done(), 0, 0); }
    } else {
      const logi = isLogi(type), p = tile(bodyColor(type, tier));
      ring(p, logi ? [168, 176, 188] : rgb(TIER_COLORS[tier]), 3, logi ? 1 : 2, N);
      drawIcon(p, glyphOf(type), glyphColor, 9, 9, 3);
      x.drawImage(p.done(), 0, 0);
    }
    return c.toDataURL();
  });
}

// progress arrow for recipe views (original drawing)
export function arrowURL(fill = false) {
  return cached('arrow' + fill, () => {
    const p = new Pix(22, 15), c = fill ? [9, 105, 218] : [208, 215, 222];
    for (let y = 6; y <= 8; y++) for (let x = 0; x <= 13; x++) p.set(x, y, c);
    for (let k = 0; k < 8; k++) for (let y = 7 - (7 - k); y <= 7 + (7 - k); y++) p.set(14 + k, y, c);
    return p.done().toDataURL();
  });
}
