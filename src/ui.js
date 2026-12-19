// DOM interface in a clean white style: hotbar, tooltips, panels (storage, codex, machine, guide, settings), minimap, toasts.
import { ITEMS, BT, TIER_IDS, TIER_COLORS, V, fmt, RECIPES, MADE_BY, USED_IN, BUILT_WITH, CATEGORIES, tierRange, buildCost, isTiered, GUIDE, COILS, isFluid } from './data.js';
import { LAYERS, devCap, trIn, trOut, isPowerDevice, pipeRate, pipeCap, tankCap } from './world.js';
import { drillTicks, drillEut, busInterval, busCost, busFluid, pumpRate, candidates, TPS } from './sim.js';
import * as ART from './art.js';
import { QUESTS, QUEST_TIERS, progress, updateQuests, nextQuest } from './quests.js';

const $ = (s, r = document) => r.querySelector(s);
export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const tc = t => TIER_COLORS[t];
// tier colours are bright; on white we need a darker 'ink' for text and a readable label colour on a tier chip
const lin = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
const lum = c => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
const INK = TIER_COLORS.map(h => { let c = ART.rgb(h); while (1.05 / (lum(c) + 0.05) < 4.2) c = ART.mul(c, 0.9); return ART.css(c); });
const ON_TIER = TIER_COLORS.map(h => (lum(ART.rgb(h)) > 0.3 ? '#1f2328' : '#ffffff'));
const ink = t => INK[t];
const ITEM_ORDER = Object.fromEntries(Object.keys(ITEMS).map((k, i) => [k, i]));
const fmtN = n => (n >= 1e4 ? fmt(n) : String(n));
const fmtL = n => (n >= 1e4 ? fmt(n) : n >= 1e3 ? +(n / 1e3).toFixed(1) + 'k' : String(Math.round(n))) + 'L'; // fluids are counted in litres
const amt = (id, n) => (isFluid(id) ? fmtL(n) : fmt(n));
const kelvin = n => n.toLocaleString('en-US') + ' K';
const DIRLESS = new Set(['cable', 'pipe', 'tank', 'coil', 'casing', 'pump', 'battery']);
let A = null;

export function icon(id, size = 32) {
  const i = A.index[id] ?? 0, c = i % A.cols, r = Math.floor(i / A.cols);
  return `<i class="ic" style="width:${size}px;height:${size}px;background-size:${A.cols * size}px ${A.rows * size}px;background-position:-${c * size}px -${r * size}px"></i>`;
}
export function slot(id, n, o = {}) {
  const fl = isFluid(id);
  const cnt = n == null || (n === 1 && !o.one && !fl) ? '' : `<span class="n${o.red ? ' red' : ''}${fl ? ' fl' : ''}">${fl ? fmtL(n) : fmtN(n)}</span>`;
  return `<div class="slot${o.cls ? ' ' + o.cls : ''}" data-item="${id}"${o.attrs || ''}>${icon(id)}${cnt}</div>`;
}
export function bname(type, tier) {
  const d = BT[type];
  if (d.tierName) return d.tierName(tier);
  return d.free || d.kind === 'generator' || d.kind === 'hub' || d.kind === 'casing' || d.nopower ? d.name : `${TIER_IDS[tier]} ${d.name}`;
}
const tierLabel = t => `<b class="tb" style="background:${tc(t)};color:${ON_TIER[t]}">${TIER_IDS[t]}</b>`;
const STATUS = { work: ['Working', 'g'], nopower: ['No power', 'red'], blocked: ['Output blocked', 'y'], full: ['Energy buffer full', 'y'], idle: ['Idle: waiting for inputs', 'd'], nostruct: ['Structure incomplete', 'red'], noheat: ['Coils not hot enough for this recipe', 'red'] };
const GUIDE_TITLES = ['Getting started', 'ULV: bronze, hulls and the first steel', 'LV: fluids, rubber and circuits', 'MV: the Electric Blast Furnace', 'HV: stainless steel and chips', 'EV: titanium', 'IV: tungstensteel and nuclear power', 'LuV to MAX'];
const CONTROLS = [
  ['Left click', 'Place the selected building, or open a machine'], ['Left drag', 'Draw belts and cables (with a tool) or move the view'],
  ['Right click / drag', 'Remove buildings (fully refunded)'], ['Middle drag / Alt+drag', 'Rotate the camera'], ['Mouse wheel', 'Zoom'],
  ['WASD / arrows', 'Move the camera'], ['R / Shift+R', 'Rotate the tool, or the hovered building'], ['Q', 'Copy the hovered building'],
  ['1-9, 0', 'Pick a building from the current tab'], [`Shift+1-${CATEGORIES.length}`, 'Switch tab'], ['[ and ]', 'Lower / raise the tier'],
  ['Tab / Shift+Tab', 'Next / previous layer'], ['V', 'Switch between the 3D view and the flat 2D view'], ['E', 'Hub storage'], ['C', 'Codex'], ['G', 'This guide'], ['J', 'Quest book'], ['H', 'Jump back to the Hub'], ['Esc', 'Cancel tool / close'],
];

export class UI {
  constructor(G) {
    this.G = G;
    A = ART.itemAtlas();
    document.documentElement.style.setProperty('--atlas', `url(${A.url})`);
    this.el = {
      panel: $('#panel'), tip: $('#tip'), toasts: $('#toasts'), hotbar: $('#hotbar'), tabs: $('#tabs'), tiers: $('#tiers'),
      toolinfo: $('#toolinfo'), info: $('#info'), layers: $('#layers'), minimap: $('#minimap'),
    };
    this.panel = null;
    this.sel = null;
    this.uiTip = null;
    this.worldTipHTML = null;
    this.mx = 0; this.my = 0;
    this.n = 0;
    this.bind();
    this.renderAll();
    setInterval(() => this.tick(), 250);
  }

  // ------------------------------------------------------------ plumbing
  set(el, html) { if (el && el._h !== html) { el._h = html; el.innerHTML = html; } }
  bind() {
    const G = this.G;
    document.addEventListener('mouseover', e => {
      const el = e.target.closest?.('[data-item],[data-bld],[data-tipx]');
      if (!el) { if (this.uiTip) { this.uiTip = null; if (!this.worldTipHTML) this.hideTip(); } return; }
      this.uiTip = el;
      this.showTip(this.tipFor(el), e.clientX, e.clientY);
    });
    document.addEventListener('mousemove', e => {
      this.mx = e.clientX; this.my = e.clientY;
      if (!this.el.tip.classList.contains('hidden')) this.placeTip(e.clientX, e.clientY);
    });
    $('#menu').addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b) this.toggle(b.dataset.open); });
    this.el.info.addEventListener('click', e => { if (e.target.closest('[data-open]')) this.toggle('quests'); });
    this.el.tabs.addEventListener('click', e => { const t = e.target.closest('[data-cat]'); if (t) G.setCat(t.dataset.cat); });
    this.el.hotbar.addEventListener('click', e => { const s = e.target.closest('[data-sel]'); if (s) G.selectTool(s.dataset.sel); });
    this.el.tiers.addEventListener('click', e => { const s = e.target.closest('[data-tiersel]'); if (s) G.setTier(+s.dataset.tiersel); });
    this.el.layers.addEventListener('click', e => {
      if (e.target.closest('[data-view]')) return G.setView2D(!G.view2d);
      const s = e.target.closest('[data-layer]');
      if (s) G.setLayer(+s.dataset.layer);
    });
    this.el.panel.addEventListener('click', e => this.onPanelClick(e));
    this.el.panel.addEventListener('input', e => this.onPanelInput(e));
    this.el.minimap.addEventListener('mousedown', e => {
      const r = this.el.minimap.getBoundingClientRect(), N = this.el.minimap.width;
      G.r.cam.x += Math.round(((e.clientX - r.left) / r.width - 0.5) * N);
      G.r.cam.z += Math.round(((e.clientY - r.top) / r.height - 0.5) * N);
      this.drawMinimap();
    });
  }
  tipFor(el) {
    const d = el.dataset;
    let h = '';
    if (d.item) h = this.itemTip(d.item);
    else if (d.bld) h = this.buildTip(d.bld, d.tier != null ? +d.tier : this.G.tierFor(d.bld));
    if (d.tipx) h += h ? `<div class="ts y">${d.tipx}</div>` : `<div class="tl">${d.tipx}</div>`;
    return h;
  }
  showTip(html, x, y) {
    const t = this.el.tip;
    if (t._h !== html) { t._h = html; t.innerHTML = html; }
    t.classList.remove('hidden');
    this.placeTip(x, y);
  }
  placeTip(x, y) {
    const t = this.el.tip, w = t.offsetWidth, h = t.offsetHeight;
    let px = x + 18, py = y - h - 6;
    if (py < 4) py = y + 22;
    if (px + w > innerWidth - 4) px = Math.max(4, x - w - 18);
    t.style.left = px + 'px'; t.style.top = py + 'px';
  }
  hideTip() { this.el.tip.classList.add('hidden'); }
  setWorldTip(html) {
    this.worldTipHTML = html;
    if (this.uiTip) return;
    if (html) this.showTip(html, this.mx, this.my); else this.hideTip();
  }

  // ------------------------------------------------------------ tooltips
  itemTip(id) {
    const it = ITEMS[id];
    if (!it) return esc(id);
    let h = `<div class="tt" style="color:${it.tier != null ? tc(it.tier) : '#fff'}">${esc(it.name)}</div><div class="ts">In storage: <span style="color:#fff">${amt(id, this.G.w.count(id))}</span></div>`;
    if (it.resource) h += it.fluid ? '<div class="ts">Pumped by a Pump placed on its deposit</div>' : '<div class="ts">Mined by a Drill placed on its deposit</div>';
    if (it.fluid) h += '<div class="ts">Fluid: moves through pipes, not belts</div>';
    const mb = MADE_BY[id];
    if (mb) h += `<div class="ts">Made in: ${[...new Set(mb.map(r => BT[r.m].name))].slice(0, 3).join(', ')}</div>`;
    return h;
  }
  buildTip(type, tier) {
    const d = BT[type], w = this.G.w;
    let h = `<div class="tt" style="color:${d.free ? '#fff' : tc(tier)}">${esc(bname(type, tier))}</div>`;
    const cost = Object.entries(buildCost(type, tier));
    if (cost.length) h += cost.map(([k, n]) => `<div class="costl${w.count(k) < n ? ' red' : ''}">${icon(k, 16)} ${n} × ${esc(ITEMS[k].name)} <span class="ts">(have ${fmt(w.count(k))})</span></div>`).join('');
    else h += '<div class="ts g">Free to build</div>';
    h += this.bstats(type, tier);
    if (d.desc) h += `<div class="tl" style="margin-top:3px">${esc(d.desc)}</div>`;
    if (!this.G.unlocked(type, tier)) h += '<div class="red">Needs a machine hull of the tier below first</div>';
    return h;
  }
  bstats(type, t) {
    const d = BT[type];
    switch (d.kind) {
      case 'machine':
        if (d.nopower) return '<div class="ts g">Needs no power</div>';
        return `<div class="ts">Takes up to ${fmt(V[t])} V (${TIER_IDS[t]}) · runs recipes up to ${TIER_IDS[t]} (lower ones overclocked)</div>${d.multi ? '<div class="ts y">Multiblock: 18 casings and 8 coils in a 3x3x3 block behind it</div>' : ''}`;
      case 'pipe': return `<div class="ts">${fmt(pipeRate(t) * TPS)} L/s through each connection · holds ${fmt(pipeCap(t))} L</div>`;
      case 'tank': return `<div class="ts">Holds ${fmt(tankCap(t))} L · ${fmt(4 * pipeRate(t) * TPS)} L/s through each connection</div>`;
      case 'pump': return `<div class="ts">${fmt(pumpRate(t) * TPS)} L/s · ${t ? `uses ${fmt(drillEut(t))} EU/t` : 'needs no power'}</div>`;
      case 'coil': return `<div class="ts">Heat: ${kelvin(COILS[t].heat)} (a furnace runs at its coolest coil)</div>`;
      case 'generator': return `<div class="ts g">Produces ${fmt(V[t])} EU/t at ${TIER_IDS[t]} voltage</div>`;
      case 'drill': return `<div class="ts">${(TPS / drillTicks(t)).toFixed(2)} items/s · ${t ? `uses ${fmt(drillEut(t))} EU/t` : 'needs no power'}</div>`;
      case 'cable': return `<div class="ts">Carries up to ${fmt(V[t])} V (${TIER_IDS[t]})</div>`;
      case 'battery': return `<div class="ts">Stores ${fmt(V[t] * 2400)} EU · ${TIER_IDS[t]} voltage</div>`;
      case 'transformer': return `<div class="ts">Converts between ${TIER_IDS[t]} and ${TIER_IDS[t - 1]}</div>`;
      case 'bus_out': case 'bus_in': return `<div class="ts">${(TPS / busInterval(t)).toFixed(1)} items/s or ${fmt(busFluid(t) * TPS)} L/s of fluid · ${fmt(busCost(t))} EU per item or 1000 L</div>`;
      default: return '';
    }
  }
  worldTip(x, y) {
    const G = this.G, w = G.w, L = G.r.layer, b = w.get(x, y, L);
    if (!b) {
      if (L === 0) { const r = w.resourceAt(x, y); if (r) return `<div class="tt">${esc(ITEMS[r].name)} deposit</div><div class="ts">${isFluid(r) ? 'Place a Pump here to pump it' : 'Place a Drill here to mine it'}</div>`; }
      return null;
    }
    const d = BT[b.type];
    let h = `<div class="tt" style="color:${d.free || b.kind === 'hub' ? '#fff' : tc(b.tier)}">${esc(bname(b.type, b.tier))}</div>`;
    const st = () => { const [t, c] = b.overvolt ? ['Overvoltage! Refusing power', 'lp'] : STATUS[b.status] || STATUS.idle; return `<div class="${c}">${t}</div>`; };
    const en = () => `<div class="ts">Energy: ${fmt(b.energy)} / ${fmt(devCap(b))} EU</div>`;
    const names = o => Object.keys(o).map(k => esc(ITEMS[k].name)).join(', ');
    switch (b.kind) {
      case 'hub': { const s = this.storageSum(); h += `<div class="ts">Storage: ${fmt(s.n)} items in ${s.k} kinds${s.f ? `, ${s.f} fluids` : ''}</div><div class="ts y">Click to open</div>`; break; }
      case 'pipe': case 'tank': {
        w.ensureFluidNets();
        const n = b.net;
        h += n && n.fluid ? `<div class="tl">${esc(ITEMS[n.fluid].name)}: ${fmt(n.amt)} / ${fmt(n.cap)} L</div>` : '<div class="tl">Empty</div>';
        h += `<div class="ts">${n ? n.members.length : 1} pipes and tanks in this network</div><div class="ts y">Click to choose its fluid</div>`;
        break;
      }
      case 'pump': { const r = w.resourceAt(b.x, b.y); h += st() + `<div class="tl">Pumping: ${r && isFluid(r) ? esc(ITEMS[r].name) : 'nothing'} · ${fmt(pumpRate(b.tier) * TPS)} L/s</div>` + (b.tier ? en() : ''); break; }
      case 'coil': case 'casing':
        if (b.kind === 'coil') h += `<div class="tl">${kelvin(COILS[b.tier].heat)}</div>`;
        h += b.owner ? `<div class="ts">Part of an Electric Blast Furnace${b.owner.formed ? '' : ' (incomplete)'}</div><div class="ts y">Click to open the furnace</div>` : '<div class="ts">Not part of a furnace</div>';
        break;
      case 'belt': if (b.items.length) h += `<div class="ts">Carrying: ${b.items.map(i => esc(ITEMS[i.it].name)).join(', ')}</div>`; break;
      case 'lift': h += `<div class="ts">Moves items to layer ${b.outZ + 1}, output facing ${'ESWN'[b.dir]}</div>`; break;
      case 'filter': h += `<div class="ts">Filter: ${b.item ? esc(ITEMS[b.item].name) : 'none'} · click to set</div>`; break;
      case 'cable': {
        h += `<div class="ts">Max voltage: ${fmt(V[b.tier])} V</div>`;
        const n = b.net;
        if (n) h += `<div class="tl">Network: ${n.gens.length} generators, ${n.sinks.length} consumers, ${n.bats.length} batteries, ${n.trIn.length + n.trOut.length} transformer links</div><div class="tl">Voltage: ${n.vt >= 0 ? `<b style="color:${tc(n.vt)}">${TIER_IDS[n.vt]}</b>` : 'none'} · supply ${fmt(n.supply)} · demand ${fmt(n.demand)} EU/t</div>`;
        break;
      }
      case 'machine':
        h += st();
        if (d.multi) h += b.formed ? `<div class="ts">Heat: ${kelvin(b.heat)}</div>` : `<div class="ts">${b.missing ? b.missing.length : 26} structure blocks missing</div>`;
        if (b.rec) h += `<div class="tl">Making: ${names(b.rec.o)} (${Math.floor((100 * b.prog) / b.ticksEff)}%)</div>`;
        if (b.lock != null) h += `<div class="ts">Locked to: ${names(RECIPES[b.lock].o)}</div>`;
        h += en() + '<div class="ts y">Click to configure</div>';
        break;
      case 'generator':
        h += st() + (b.rec ? `<div class="tl">Burning: ${names(b.rec.i) || 'nothing'}</div>` : '') + `<div class="ts g">+${fmt(V[b.tier])} EU/t</div>` + en();
        break;
      case 'drill': { const r = w.resourceAt(b.x, b.y); h += st() + `<div class="tl">Mining: ${r ? esc(ITEMS[r].name) : 'nothing'} · ${(TPS / drillTicks(b.tier)).toFixed(2)}/s</div>` + (b.tier ? en() : ''); break; }
      case 'battery': h += en(); break;
      case 'transformer': h += `<div class="tl">${b.up ? 'Step-up' : 'Step-down'}: in ${TIER_IDS[trIn(b)]}, out ${TIER_IDS[trOut(b)]} on the arrow side</div>` + en(); break;
      case 'bus_out': h += st() + `<div class="tl">Exporting: ${b.item ? esc(ITEMS[b.item].name) + (isFluid(b.item) ? ' into the pipes around it' : '') : 'nothing, click to set'}</div>` + en(); break;
      case 'bus_in': h += st() + en(); break;
    }
    return h;
  }

  // ------------------------------------------------------------ HUD
  renderAll() { this.renderLayers(); this.renderTabs(); this.renderHotbar(); this.renderTiers(); this.renderToolInfo(); this.renderInfo(); }
  storageSum() {
    let k = 0, n = 0, f = 0;
    for (const [id, v] of Object.entries(this.G.w.storage)) if (v > 0) { if (isFluid(id)) f++; else { k++; n += v; } }
    return { k, n, f };
  }
  renderLayers() {
    const G = this.G, L = G.r.layer;
    let h = `<button class="btn small view${G.view2d ? ' on' : ''}" data-view="1" data-tipx="${G.view2d ? 'Back to the 3D view' : 'Flat top-down view of the current layer, north up'} [V]">${G.view2d ? '2D view: on' : '2D view'}</button>`;
    for (let z = LAYERS - 1; z >= 0; z--) h += `<button class="btn small${z === L ? ' on' : ''}" data-layer="${z}" data-tipx="${z === 0 ? 'Ground layer: deposits are here, so drills go here' : `Layer ${z + 1}: build above the ground and move items with lifts`} [Tab]"><span class="ln">${z + 1}</span>${z === 0 ? 'Ground' : `Layer ${z + 1}`}</button>`;
    this.set(this.el.layers, h);
  }
  renderTabs() {
    const rep = { logistics: ['belt', 0], fluids: ['pipe', 1], power: ['cable', 1], basic: ['furnace', 0], advanced: ['centrifuge', 1], multi: ['ebf', 1], generators: ['coal_boiler', 0] };
    this.set(this.el.tabs, CATEGORIES.map((c, i) => `<div class="tab${c.id === this.G.cat ? ' on' : ''}" data-cat="${c.id}" data-tipx="${c.name} [Shift+${i + 1}]"><img src="${ART.buildingIcon(...rep[c.id])}"><span>${c.name}</span></div>`).join(''));
  }
  renderHotbar() {
    const G = this.G, cat = CATEGORIES.find(c => c.id === G.cat);
    this.set(this.el.hotbar, cat.types.map((type, i) => {
      const t = G.tierFor(type), n = G.afford(type, t), locked = !G.unlocked(type, t);
      return `<div class="hslot${G.tool && G.tool.type === type ? ' on' : ''}${locked ? ' locked' : ''}" data-sel="${type}" data-bld="${type}" data-tier="${t}"><img src="${ART.buildingIcon(type, t)}"><span class="k">${i < 10 ? (i + 1) % 10 : ''}</span>${n === Infinity ? '' : `<span class="n${n ? '' : ' red'}">${n > 999 ? '999+' : n}</span>`}</div>`;
    }).join(''));
  }
  renderTiers() {
    const G = this.G, tool = G.tool;
    if (!tool || !isTiered(tool.type)) return this.set(this.el.tiers, '');
    const top = G.topTier(tool.type), [a] = tierRange(tool.type);
    let h = '';
    for (let t = a; t <= top; t++) {
      const on = t === tool.tier;
      h += `<div class="tier${on ? ' on' : ''}${G.afford(tool.type, t) ? '' : ' poor'}" data-tiersel="${t}" data-bld="${tool.type}" data-tier="${t}" style="${on ? `background:${tc(t)};color:${ON_TIER[t]};border-color:${ink(t)}` : `color:${ink(t)};box-shadow:inset 3px 0 0 ${tc(t)}`}">${TIER_IDS[t]}</div>`;
    }
    this.set(this.el.tiers, h);
  }
  renderToolInfo() {
    const G = this.G, tool = G.tool;
    if (!tool) return this.set(this.el.toolinfo, '<div class="hint">Pick a building below (keys 1-9) · click a machine to configure it · <b>G</b> opens the guide</div>');
    const d = BT[tool.type];
    const cost = Object.entries(buildCost(tool.type, tool.tier));
    const costH = cost.length ? `<div class="cost">${cost.map(([k, n]) => slot(k, n, { red: G.w.count(k) < n, one: true })).join('')}</div>` : '';
    const where = DIRLESS.has(d.kind) ? '' : d.multi ? `· front faces ${'ESWN'[tool.dir]}, the structure goes behind it ` : `· output faces ${'ESWN'[tool.dir]} `;
    this.set(this.el.toolinfo, `<div><b>${esc(bname(tool.type, tool.tier))}</b> <span class="d">${where}· layer ${G.r.layer + 1}</span></div>${costH}<div class="keys">R rotate · [ ] tier · Q copy · right-click remove · Tab layer · Esc cancel</div>`);
  }
  questLine() {
    const x = nextQuest(this.G.questsDone);
    if (!x) return '<div class="qline" data-open="quests"><span class="k">Quest</span>All done!</div>';
    const p = progress(this.G.w, x);
    return `<div class="qline" data-open="quests" data-tipx="${esc(x.text)} [J]"><span class="k">Next</span><b>${esc(x.title)}</b> <span class="muted">${Math.round(p.frac * 100)}%</span></div>`;
  }
  renderInfo() {
    const w = this.G.w, { k: kinds, n: total } = this.storageSum();
    let gen = 0, use = 0;
    for (const n of w.nets) { gen += n.supply || 0; use += n.used || 0; }
    const mt = this.G.maxTier();
    this.set(this.el.info, `<div><span class="k">Hub</span><b>${fmt(total)}</b> items · ${kinds} kinds</div><div><span class="k">Power</span><b class="g">${fmt(use)}</b> / ${fmt(gen)} EU/t</div><div><span class="k">Tier</span>${tierLabel(mt)} · ${w.buildings.size - 1} buildings</div>${this.questLine()}`);
  }
  tick() {
    this.n++;
    this.renderHotbar(); this.renderTiers(); this.renderToolInfo(); this.renderInfo();
    if (this.panel === 'machine') this.updateMachine();
    if (this.n % 8 === 0) this.checkQuests();
    if (this.panel === 'storage' && this.n % 4 === 0) this.renderStorageGrid();
    if (this.n % 2 === 0) this.drawMinimap();
    if (this.uiTip && !document.body.contains(this.uiTip)) this.uiTip = document.elementFromPoint(this.mx, this.my)?.closest?.('[data-item],[data-bld],[data-tipx]') || null;
    if (this.uiTip) this.showTip(this.tipFor(this.uiTip), this.mx, this.my);
  }

  // ------------------------------------------------------------ toasts
  toast(html, cls = '', ms = 4500) {
    const t = document.createElement('div');
    t.className = 'toast ' + cls;
    t.innerHTML = html;
    this.el.toasts.appendChild(t);
    while (this.el.toasts.children.length > 4) this.el.toasts.firstChild.remove();
    setTimeout(() => t.remove(), ms);
  }
  toastItems(ids) {
    this.toast(`${ids.slice(0, 5).map(id => icon(id)).join('')}<div><div class="tt">New item${ids.length > 1 ? 's' : ''}!</div>${esc(ITEMS[ids[0]].name)}${ids.length > 1 ? ` and ${ids.length - 1} more` : ''}</div>`);
  }

  // ------------------------------------------------------------ minimap
  drawMinimap() {
    const c = this.el.minimap, x = c.getContext('2d'), N = c.width, h = N >> 1;
    const G = this.G, w = G.w, L = G.r.layer;
    const cx = Math.round(G.r.cam.x), cy = Math.round(G.r.cam.z);
    const img = this.mapImg || (this.mapImg = x.createImageData(N, N)), d = img.data;
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const gx = cx - h + i, gy = cy - h + j;
      let col = null;
      for (let z = L; z >= 0 && !col; z--) { const b = w.get(gx, gy, z); if (b) col = mapColor(b, z < L); }
      if (!col) { const r = w.resourceAt(gx, gy); col = r ? resColor(r) : GROUND; }
      const o = (j * N + i) * 4;
      d[o] = col[0]; d[o + 1] = col[1]; d[o + 2] = col[2]; d[o + 3] = 255;
    }
    x.putImageData(img, 0, 0);
    x.fillStyle = '#0969da';
    x.fillRect(h - 3, h, 7, 1); x.fillRect(h, h - 3, 1, 7);
  }

  // ------------------------------------------------------------ panels
  toggle(name, arg) { if (this.panel === name) this.close(); else this.open(name, arg); }
  open(name, arg) {
    this.panel = name;
    const p = this.el.panel;
    p.className = name === 'machine' || name === 'settings' ? 'narrow' : '';
    p._h = null;
    this.uiTip = null; this.hideTip();
    if (name !== 'machine') this.sel = null;
    switch (name) {
      case 'storage': this.openStorage(); break;
      case 'codex': this.openCodex(arg); break;
      case 'guide': this.openGuide(arg); break;
      case 'quests': this.openQuests(); break;
      case 'settings': this.openSettings(); break;
      case 'machine': this.openMachine(arg); break;
    }
  }
  close() { this.panel = null; this.sel = null; const p = this.el.panel; p.className = 'hidden'; p.innerHTML = ''; p._h = null; this.uiTip = null; this.hideTip(); }
  header(title, img) { return `<div class="ph">${img ? `<img src="${img}">` : ''}<span>${title}</span><span class="sp"></span><button class="btn small" data-close data-tipx="Close [Esc]">X</button></div>`; }

  openStorage() {
    this.stq = '';
    this.el.panel.innerHTML = this.header('Hub Storage') + '<div class="row" style="margin-bottom:6px"><input class="txtbox" data-search="storage" placeholder="Search..." style="flex:1"><span class="muted" id="stsum"></span></div><div class="pb"><div class="inset"><div class="slots storage" id="stgrid"></div></div><p class="muted">Click an item to see its recipes. Everything delivered to the Hub by belt, pipe or Import Bus lands here, and buildings are paid from here. Fluids are counted in litres (L).</p></div>';
    this.renderStorageGrid();
  }
  renderStorageGrid() {
    const g = $('#stgrid');
    if (!g) return;
    const w = this.G.w, q = this.stq;
    const ids = Object.keys(w.storage).filter(k => w.storage[k] > 0 && ITEMS[k] && (!q || ITEMS[k].name.toLowerCase().includes(q))).sort((a, b) => ITEM_ORDER[a] - ITEM_ORDER[b]);
    this.set(g, ids.map(k => slot(k, w.storage[k], { one: true })).join('') || '<span class="none">Nothing here yet.</span>');
    const s = $('#stsum');
    if (s) s.textContent = `${ids.length} kinds`;
  }

  openCodex(id) {
    this.codexSel = id || this.codexSel || 'iron_ore';
    this.cxq = '';
    this.el.panel.innerHTML = this.header('Codex') + '<div class="codex"><div class="left"><input class="txtbox" data-search="codex" placeholder="Search items..."><div class="inset grid" id="cxgrid"></div></div><div class="right pb" id="cxdet"></div></div>';
    this.renderCodexGrid();
    this.renderCodexDetail();
  }
  renderCodexGrid() {
    const q = this.cxq;
    const ids = Object.keys(ITEMS).filter(k => !q || ITEMS[k].name.toLowerCase().includes(q));
    $('#cxgrid').innerHTML = ids.map(k => slot(k, null, { cls: k === this.codexSel ? 'on' : '', attrs: ' data-cx="1"' })).join('') || '<span class="none">No match.</span>';
  }
  selectCodex(id) {
    this.codexSel = id;
    const g = $('#cxgrid');
    if (g) {
      for (const s of g.querySelectorAll('.slot.on')) s.classList.remove('on');
      const n = g.querySelector(`[data-item="${id}"]`);
      if (n) { n.classList.add('on'); n.scrollIntoView({ block: 'nearest' }); }
    }
    this.renderCodexDetail();
  }
  renderCodexDetail() {
    const id = this.codexSel, it = ITEMS[id], w = this.G.w;
    const made = MADE_BY[id] || [], used = USED_IN[id] || [], built = BUILT_WITH[id] || [];
    let h = `<div class="big">${slot(id, null)}<div><div class="lbl">${esc(it.name)} ${it.tier != null ? tierLabel(it.tier) : ''}</div><div class="muted">In storage: ${fmt(w.count(id))}</div></div></div>`;
    if (it.resource) h += it.fluid ? '<p class="muted">Found as a deposit on the ground (layer 1). Place a Pump on it and pipe it away.</p>' : '<p class="muted">Found as a deposit on the ground (layer 1). Place a Drill on it and belt the output away.</p>';
    else if (it.fluid) h += '<p class="muted">A fluid: it moves through pipes, not belts. Machines take it from the pipes they touch and push their fluid outputs into empty pipes.</p>';
    h += `<div class="sec">Made by (${made.length})</div>` + (made.map(r => this.recipeRow(r)).join('') || '<div class="none">Not crafted: mine it from a deposit.</div>');
    h += `<div class="sec">Used in (${used.length})</div>` + (used.slice(0, 60).map(r => this.recipeRow(r)).join('') || '<div class="none">Not used in any recipe.</div>');
    if (used.length > 60) h += `<div class="none">...and ${used.length - 60} more</div>`;
    if (built.length) h += `<div class="sec">Used to build (click one to select it)</div><div class="blds">${built.slice(0, 120).map(([t, tier]) => `<img src="${ART.buildingIcon(t, tier)}" data-bld="${t}" data-tier="${tier}" data-pickb="1">`).join('')}</div>`;
    const el = $('#cxdet');
    el.innerHTML = h;
    el.scrollTop = 0;
  }
  recipeRow(r, o = {}) {
    const ins = Object.entries(r.i).map(([k, n]) => slot(k, n)).join('');
    const cat = r.c ? Object.entries(r.c).map(([k, n]) => slot(k, n, { cls: 'cat', attrs: ' data-tipx="Catalyst: stays in the machine and is not used up"' })).join('') : '';
    const outs = Object.entries(r.o).map(([k, n]) => slot(k, n)).join('');
    const mt = Math.max(r.tier, tierRange(r.m)[0]);
    const eu = r.eut < 0 ? `<span class="gen">+${fmt(-r.eut)} EU/t</span>` : r.eut === 0 ? 'no power' : `${fmt(r.eut)} EU/t`;
    const heat = r.heat ? ` · <span class="${o.heat != null && r.heat > o.heat ? 'red' : 'heat'}" data-tipx="Needs coils at least this hot">${kelvin(r.heat)}</span>` : '';
    return `<div class="rec${o.cls ? ' ' + o.cls : ''}"${o.attrs || ''}><div class="ri">${ins}${cat}${ins || cat ? '' : '<span class="none">no input</span>'}</div><div class="rm"><div class="mi"><img class="b" src="${ART.buildingIcon(r.m, mt)}" data-bld="${r.m}" data-tier="${mt}"><img class="arr" src="${ART.arrowURL()}"></div><div class="rt">${tierLabel(r.tier)} ${eu} · ${+(r.ticks / TPS).toFixed(2)}s${heat}</div></div><div class="ro">${outs || '<span class="none">power only</span>'}</div></div>`;
  }

  openMachine(b) {
    if (this.sel !== b) this.coilT = null;
    this.sel = b;
    const d = BT[b.type];
    let h = this.header(`<span class="lbl">${esc(bname(b.type, b.tier))}</span>${d.free ? '' : tierLabel(b.tier)}`, ART.buildingIcon(b.type, b.tier));
    h += '<div class="mstat" id="mstat"></div>';
    if (b.kind === 'machine' || b.kind === 'generator') {
      h += `<div class="proc"><div class="inset"><div class="slots" id="mbuf"></div></div><div class="parr"><img src="${ART.arrowURL()}"><div class="fill" id="mfill"><img src="${ART.arrowURL(true)}"></div></div><div class="inset"><div class="slots" id="mout"></div></div></div>`;
      if (d.multi) h += '<div id="mebf"></div>';
      h += `<div class="row" style="margin-bottom:4px"><span class="sec" style="margin:0">${b.kind === 'generator' ? 'Fuels' : 'Recipes'}</span><span class="muted">click one to lock the machine to it</span><input class="txtbox" data-search="recipes" placeholder="Search..." style="flex:1;min-width:120px"></div><div class="pb" id="mrec" style="max-height:42vh"></div>`;
    } else if (b.kind === 'filter' || b.kind === 'bus_out') {
      h += `<div class="row" style="margin:8px 0 4px"><span class="sec" style="margin:0">${b.kind === 'filter' ? 'Item that goes forward' : 'Item to pull from the Hub'}</span><input class="txtbox" data-search="picker" placeholder="Search..." style="flex:1"><button class="btn small" data-act="clearpick">Clear</button></div><div class="inset picker" id="mpick"></div>`;
    } else if (b.kind === 'transformer') {
      h += `<div class="row" style="margin-top:8px"><button class="btn" data-act="trmode">Switch to ${b.up ? 'step-down' : 'step-up'}</button></div><p class="muted">Step-down takes ${TIER_IDS[b.tier]} on every side and puts out ${TIER_IDS[b.tier - 1]} on the arrow side. Step-up does the reverse. Keep the two sides on separate cables.</p>`;
    } else if (b.kind === 'pipe' || b.kind === 'tank') {
      h += `<div id="mnet"></div><div class="row" style="margin:8px 0 4px"><span class="sec" style="margin:0">Fluid for this network</span><input class="txtbox" data-search="picker" placeholder="Search..." style="flex:1"><button class="btn small" data-act="netempty" data-tipx="Send the fluid inside to the Hub and let any fluid in">Empty</button></div><div class="inset picker" id="mpick"></div><p class="muted">A network is all the pipes and tanks joined together, on any layer. It holds one fluid. Machines pull their fluid inputs from it and push fluid outputs into a network that already holds that fluid, or else into an empty one. Pipes that touch the Hub drain into storage. Changing the fluid sends what is inside to the Hub.</p>`;
    } else if (b.kind === 'pump') {
      const r = this.G.w.resourceAt(b.x, b.y);
      h += `<div class="row" style="margin-top:8px">${r ? slot(r, null) : ''}<span>Pumping <b>${r ? esc(ITEMS[r].name) : 'nothing'}</b> at ${fmt(pumpRate(b.tier) * TPS)} L/s${b.tier ? `, using ${fmt(drillEut(b.tier))} EU/t` : ', with no power'}, into the pipes it touches (including the one above it).</span></div>`;
    } else if (b.kind === 'drill') {
      const r = this.G.w.resourceAt(b.x, b.y);
      h += `<div class="row" style="margin-top:8px">${r ? slot(r, null) : ''}<span>Mining <b>${r ? esc(ITEMS[r].name) : 'nothing'}</b> at ${(TPS / drillTicks(b.tier)).toFixed(2)} items/s${b.tier ? `, using ${fmt(drillEut(b.tier))} EU/t` : ''}.</span></div>`;
    } else if (b.kind === 'bus_in') {
      h += '<p class="muted">Every item that enters this bus is sent straight to Hub storage. It needs power for each item.</p>';
    } else if (b.kind === 'battery') {
      h += `<p class="muted">Charges from surplus power and discharges at ${TIER_IDS[b.tier]} voltage when demand is higher than supply.</p>`;
    }
    h += '<div class="row" style="margin-top:8px"><span style="flex:1"></span><button class="btn small red" data-act="pickup" data-tipx="Remove it and get its materials back">Pick up</button></div>';
    this.el.panel.innerHTML = h;
    this.rq = ''; this.pq = '';
    this.renderRecipes();
    this.renderPicker();
    this.updateMachine();
  }
  renderRecipes() {
    const b = this.sel, el = $('#mrec');
    if (!el || !b) return;
    const q = this.rq;
    const list = candidates(b.type, b.tier).filter(r => !q || [...Object.keys(r.i), ...Object.keys(r.o)].some(k => ITEMS[k].name.toLowerCase().includes(q)));
    let h = `<div class="rec click${b.lock == null ? ' sel' : ''}" data-act="lock" data-id=""><div class="ri"></div><div class="rm"><b>Automatic</b><div class="rt">runs whichever recipe's inputs arrive</div></div><div class="ro"></div></div>`;
    const heat = BT[b.type].multi ? b.heat || 0 : null;
    h += list.map(r => this.recipeRow(r, { cls: 'click' + (b.lock === r.id ? ' sel' : ''), attrs: ` data-act="lock" data-id="${r.id}"`, heat })).join('');
    const hidden = (BT[b.type] && candidates(b.type, 99).length) - candidates(b.type, b.tier).length;
    if (hidden > 0 && !q) h += `<div class="none">${hidden} more recipes need a higher-tier machine (see the Codex).</div>`;
    el.innerHTML = h;
  }
  renderPicker() {
    const b = this.sel, el = $('#mpick');
    if (!el || !b) return;
    const w = this.G.w, q = this.pq, net = b.kind === 'pipe' || b.kind === 'tank';
    if (net) w.ensureFluidNets();
    const cur = net ? b.net && b.net.fluid : b.item;
    let ids = b.kind === 'bus_out' ? Object.keys(w.storage).filter(k => w.storage[k] > 0) : net ? [...w.seen].filter(isFluid) : [...w.seen].filter(k => !isFluid(k));
    if (cur && !ids.includes(cur)) ids.push(cur);
    ids = ids.filter(k => ITEMS[k] && (!q || ITEMS[k].name.toLowerCase().includes(q))).sort((a, c) => ITEM_ORDER[a] - ITEM_ORDER[c]);
    el.innerHTML = ids.map(k => slot(k, b.kind === 'bus_out' ? w.count(k) : null, { cls: k === cur ? 'on' : '', attrs: ` data-act="${net ? 'netfluid' : 'pick'}" data-id="${k}"`, one: true })).join('') || `<span class="none">${net ? 'No fluids found yet: pump some water first.' : 'No items yet.'}</span>`;
  }
  updateMachine() {
    const b = this.sel, G = this.G;
    if (!b || !G.w.buildings.has(b)) { this.close(); return; }
    const st = $('#mstat');
    if (!st) return;
    const [txt, cls] = b.overvolt ? ['Overvoltage: refusing power', 'lp'] : STATUS[b.status] || STATUS.idle;
    let h = b.kind === 'battery' || b.kind === 'transformer' || b.kind === 'pipe' || b.kind === 'tank' ? '' : `<span class="dark ${cls}">${txt}</span>`;
    if (isPowerDevice(b)) {
      const cap = devCap(b), f = Math.max(0, Math.min(1, b.energy / cap));
      h += `<div class="ebar${b.kind === 'battery' ? ' bat' : ''}"><div style="width:${(f * 100).toFixed(1)}%"></div></div><span>${fmt(b.energy)} / ${fmt(cap)} EU</span>`;
    }
    if (b.kind === 'machine' && b.rec) h += `<span>${fmt(b.eutEff)} EU/t${b.tier > b.rec.tier ? ` <span class="muted">(overclocked ${2 ** (b.tier - b.rec.tier)}x faster)</span>` : ''}</span>`;
    if (b.kind === 'generator') h += `<span class="gen">+${fmt(V[b.tier])} EU/t while burning</span>`;
    if (b.kind === 'bus_out') h += `<span>${b.item ? esc(ITEMS[b.item].name) : 'No item chosen'}</span>`;
    if (b.kind === 'transformer') h += `<span class="dark">${b.up ? 'Step-up' : 'Step-down'}: ${tierLabel(trIn(b))} in, ${tierLabel(trOut(b))} out</span>`;
    this.set(st, h);
    if (b.kind === 'pipe' || b.kind === 'tank') this.updateNet(b);
    if (BT[b.type].multi) this.updateStructure(b);
    if (b.buf) {
      const bufH = Object.entries(b.buf).filter(([, n]) => n > 0).map(([k, n]) => slot(k, n, { one: true })).join('');
      this.set($('#mbuf'), bufH || '<div class="slot empty"></div>');
      const outs = {};
      for (const k of b.out) outs[k] = (outs[k] || 0) + 1;
      if (b.fout) for (const [k, n] of Object.entries(b.fout)) if (n > 0) outs[k] = n;
      this.set($('#mout'), Object.entries(outs).map(([k, n]) => slot(k, n)).join('') || '<div class="slot empty"></div>');
      const f = $('#mfill');
      if (f) f.style.width = (b.rec ? Math.min(1, b.prog / b.ticksEff) * 44 : 0) + 'px';
    }
  }

  updateNet(b) {
    const el = $('#mnet'), w = this.G.w;
    if (!el) return;
    w.ensureFluidNets();
    const n = b.net;
    if (!n) return this.set(el, '');
    const f = n.cap > 0 ? Math.max(0, Math.min(1, n.amt / n.cap)) : 0, col = n.fluid ? ITEMS[n.fluid].color : '#d0d7de';
    const rate = b.kind === 'tank' ? 4 * pipeRate(b.tier) : pipeRate(b.tier);
    this.set(el, `<div class="row" style="margin-top:8px">${n.fluid ? slot(n.fluid, n.amt, { one: true }) : '<div class="slot empty"></div>'}<div style="flex:1"><div><b>${n.fluid ? esc(ITEMS[n.fluid].name) : 'Empty'}</b> · ${fmt(n.amt)} / ${fmt(n.cap)} L</div><div class="ebar fl"><div style="width:${(f * 100).toFixed(1)}%;background:${col}"></div></div><div class="muted">${n.members.length} pipes and tanks · this ${b.kind} moves ${fmt(rate * TPS)} L/s through each side</div></div></div>`);
  }
  // Electric Blast Furnace: heat, what the structure still needs, and a button that builds it from storage
  updateStructure(b) {
    const el = $('#mebf'), G = this.G, w = G.w;
    if (!el) return;
    w.checkStructure(b);
    const top = COILS.length - 1;
    if (this.coilT == null) this.coilT = b.coils.length ? Math.max(...b.coils.map(c => c.tier)) : Math.min(top, Math.max(1, G.tierFor('coil')));
    const ct = this.coilT;
    let h = '<div class="sec">Structure</div>';
    if (b.formed) h += `<div class="row"><span class="g"><b>Formed</b></span><span>Heat <b>${kelvin(b.heat)}</b> from ${b.coils.length} ${esc(BT.coil.tierName(Math.min(...b.coils.map(c => c.tier))))}s${b.coils.some(c => c.tier !== b.coils[0].tier) ? ' (the coolest coil counts)' : ''}</span></div>`;
    else {
      const cost = w.structureCost(b, ct), short = Object.entries(cost).some(([k, n]) => w.count(k) < n);
      h += `<div class="red">${b.missing.length} of 26 blocks missing${b.wrong.length ? `, ${b.wrong.length} in the way (shown in red)` : ''}</div>`;
      h += `<p class="muted">The furnace fills the 3x3x3 space behind its front: casings on the bottom and top layers, a ring of 8 coils in the middle with the centre left empty. The outlines in the world show what is missing.</p>`;
      if (b.missing.some(c => c.part === 'coil')) h += `<div class="row"><span>Coils:</span><button class="btn small" data-act="coilt" data-id="-1"${ct <= 1 ? ' disabled' : ''}>&lt;</button><b>${esc(BT.coil.tierName(ct))}</b><span class="muted">${kelvin(COILS[ct].heat)}</span><button class="btn small" data-act="coilt" data-id="1"${ct >= top ? ' disabled' : ''}>&gt;</button></div>`;
      h += `<div class="row"><div class="cost">${Object.entries(cost).map(([k, n]) => slot(k, n, { red: w.count(k) < n, one: true })).join('')}</div><button class="btn${short || b.wrong.length ? '' : ' on'}" data-act="buildstruct">Build missing blocks</button></div>`;
    }
    this.set(el, h);
  }

  // ------------------------------------------------------------ quest book
  checkQuests() {
    const done = this.G.questsDone;
    const fresh = updateQuests(this.G.w, done);
    if (fresh.length) this.toast(`<div><div class="tt">Quest${fresh.length > 1 ? 's' : ''} complete!</div>${fresh.slice(0, 3).map(x => esc(x.title)).join(', ')}${fresh.length > 3 ? ` and ${fresh.length - 3} more` : ''}</div>`, 'quest');
    if (this.panel === 'quests' && this.n % 16 === 0) this.openQuests(true);
  }
  questGoals(x) {
    return progress(this.G.w, x).parts.map(([h, n, label]) => `<span class="qg${h >= n ? ' ok' : ''}">${h}/${n} ${esc(label)}</span>`).join('');
  }
  openQuests(refresh) {
    const done = this.G.questsDone, next = nextQuest(done);
    const sc = refresh && this.el.panel.querySelector('.pb') ? this.el.panel.querySelector('.pb').scrollTop : null;
    let h = this.header('Quest book') + `<div class="pb"><p class="muted">${done.size} of ${QUESTS.length} quests done. Quests tick themselves off when your factory has delivered the items to the Hub (the starter kit does not count) or the buildings are placed. The next one is also shown under the Hub info on the left.</p>`;
    for (const t of QUEST_TIERS) {
      const list = QUESTS.filter(x => x.tier === t), n = list.filter(x => done.has(x.id)).length;
      const open = next && next.tier === t;
      h += `<details class="qch"${open ? ' open' : ''}><summary>${tierLabel(t)} <span class="muted">${n}/${list.length}</span>${n === list.length ? ' <span class="g">✓</span>' : ''}</summary>`;
      for (const x of list) {
        const ok = done.has(x.id), p = ok ? 1 : progress(this.G.w, x).frac;
        h += `<div class="quest${ok ? ' done' : ''}${x === next ? ' next' : ''}"><div class="qt">${ok ? '✓ ' : x === next ? '➜ ' : ''}${esc(x.title)}</div><div class="qx">${esc(x.text)}</div>`
          + (ok ? '' : `<div class="qgs">${this.questGoals(x)}</div><div class="qbar"><i style="width:${Math.round(p * 100)}%"></i></div>`) + `</div>`;
      }
      h += `</details>`;
    }
    this.el.panel.innerHTML = h + `</div>`;
    if (sc != null) this.el.panel.querySelector('.pb').scrollTop = sc;
  }

  openGuide() {
    const steps = GUIDE.map((g, i) => `<div class="sec">${i + 1}. ${GUIDE_TITLES[i] || ''}</div><p>${g}</p>`).join('');
    const vt = TIER_IDS.map((t, i) => `<tr><td>${tierLabel(i)}</td><td>${fmt(V[i])} V</td><td class="muted">${esc(BT[[...Object.keys(BT)].find(k => BT[k].kind === 'generator' && BT[k].minTier === i)]?.name || '')}</td></tr>`).join('');
    this.el.panel.innerHTML = this.header('Guide') + `<div class="pb">
      <p><b>Build a factory that climbs the voltage tiers from ULV to MAX.</b> The Hub in the middle is your storage: belt items into it, and every building you place is paid for from it. You start with a kit of ULV machines.</p>
      <div class="sec">Layers</div><p>The world has ${LAYERS} layers. Layer 1 is the ground, where drills mine deposits. Use <b>Tab</b> (<b>Shift+Tab</b> goes down) or the buttons on the left to build on layers 2 to ${LAYERS} above it. <b>Lifts</b> carry items up or down one layer, and <b>cables</b> and <b>pipes</b> connect to whatever is directly above and below them, so you can run power and fluids on another layer. The layers below the one you are on show through frosted floors, and fade more the deeper they are.</p>
      <div class="sec">2D view</div><p>If the 3D view is hard to follow, press <b>V</b> (or the <b>2D view</b> button on the left) to look straight down at the current layer, with north always up. Everything works the same; press V again to go back to 3D. Lifts show a dot on top if they go up and a cross if they go down.</p>
      <div class="sec">Fluids</div><p>Water, oil, gases and plasma are fluids, counted in litres. They never ride belts: <b>Pumps</b> on water or oil deposits fill the <b>Pipes</b> they touch, pipes carry them to machines, and <b>Tanks</b> store them. A joined group of pipes and tanks holds one fluid, and a pipe that would mix two fluids cannot be placed. Pipes touching the Hub fill its storage; an <b>Export Bus</b> set to a fluid puts it back into the pipes around it.</p>
      <div class="sec">Electric Blast Furnace</div><p>A multiblock: its controller has a 3x3x3 structure behind it, with 18 <b>Heat-Proof Casings</b> and a ring of 8 <b>Heating Coils</b>. Its heat is that of its coolest coil, and each recipe needs a minimum heat. Every 900 K above that makes it 10% faster. Click the controller to see the structure and build what is missing in one go.</p>
      <div class="sec">Power</div><p>Generators feed cables, and cables feed every machine they touch. A network runs at the voltage of its best generator. A cable or machine with a lower tier than that voltage <b>burns or explodes</b> (you can turn this off in Settings), so use <b>Transformers</b> to step power down, and <b>Battery Buffers</b> to store it. Higher-tier machines run lower-tier recipes faster (overclocking) but use more power.</p>
      ${steps}
      <div class="sec">Controls</div><div class="keys2">${CONTROLS.map(([k, v]) => `<div><kbd>${k}</kbd> ${v}</div>`).join('')}</div>
      <div class="sec">Voltage tiers</div><table class="vt">${vt}</table>
    </div>`;
  }
  openSettings() {
    const G = this.G, w = G.w;
    this.el.panel.innerHTML = this.header('Settings') + `<div class="pb">
      <div class="sec">Gameplay</div>
      <div class="row"><button class="btn${w.settings.hazards ? ' on' : ''}" data-act="hazards">Overvoltage explosions: ${w.settings.hazards ? 'ON' : 'OFF'}</button></div>
      <p class="muted">ON follows GregTech rules: a cable carrying a higher voltage than its tier burns, and a machine fed a higher voltage than its tier explodes. OFF: they only refuse the power.</p>
      <div class="sec">Sound and graphics</div><div class="row"><button class="btn${G.sound ? ' on' : ''}" data-act="sound">Sound: ${G.sound ? 'ON' : 'OFF'}</button><button class="btn${G.shadows ? ' on' : ''}" data-act="shadows">Shadows: ${G.shadows ? 'ON' : 'OFF'}</button></div>
      <p class="muted">Turn shadows off if the game runs slowly.</p>
      <div class="sec">Saves</div><p class="muted">The game saves in this browser every 15 seconds and when you leave.</p>
      <div class="row"><button class="btn" data-act="save">Save now</button><button class="btn" data-act="export">Export save file</button><button class="btn" data-act="import">Import save file</button><input type="file" id="impfile" accept=".json,application/json" class="hidden"></div>
      <div class="sec">World</div><div class="row"><button class="btn red" data-act="new">Start a new world</button></div>
    </div>`;
    $('#impfile').addEventListener('change', e => { const f = e.target.files[0]; if (f) f.text().then(t => G.importSave(t)); });
  }

  onPanelInput(e) {
    const s = e.target.dataset.search;
    if (!s) return;
    const q = e.target.value.trim().toLowerCase();
    if (s === 'storage') { this.stq = q; this.renderStorageGrid(); }
    else if (s === 'codex') { this.cxq = q; this.renderCodexGrid(); }
    else if (s === 'recipes') { this.rq = q; this.renderRecipes(); }
    else if (s === 'picker') { this.pq = q; this.renderPicker(); }
  }
  onPanelClick(e) {
    const G = this.G, t = e.target;
    if (t.closest('[data-close]')) return this.close();
    const act = t.closest('[data-act]');
    if (act) return this.action(act.dataset.act, act.dataset.id);
    const cx = t.closest('[data-cx]');
    if (cx) return this.selectCodex(cx.dataset.item);
    const pb = t.closest('[data-pickb]');
    if (pb) { G.selectTool(pb.dataset.bld, +pb.dataset.tier); this.close(); return; }
    const it = t.closest('[data-item]');
    if (it) { if (this.panel === 'codex') this.selectCodex(it.dataset.item); else this.open('codex', it.dataset.item); return; }
    const bl = t.closest('[data-bld]');
    if (bl && this.panel === 'codex') { G.selectTool(bl.dataset.bld, +bl.dataset.tier); this.close(); }
  }
  action(act, id) {
    const b = this.sel, G = this.G, w = G.w;
    switch (act) {
      case 'netfluid': w.setNetFluid(b, id); this.renderPicker(); this.updateMachine(); break;
      case 'netempty': w.setNetFluid(b, null); this.renderPicker(); this.updateMachine(); break;
      case 'coilt': this.coilT = Math.max(1, Math.min(COILS.length - 1, (this.coilT || 1) + +id)); this.updateMachine(); break;
      case 'buildstruct': {
        const r = w.buildStructure(b, this.coilT || 1);
        if (r.ok) { if (r.placed) { G.r.poof(b.x, b.y, b.z + 1); this.toast(`Built ${r.placed} blocks. The furnace is ${b.formed ? `formed at ${kelvin(b.heat)}` : 'still incomplete'}.`); } }
        else if (r.missing) this.toast(`<div><div class="tt">Missing materials</div>${r.missing.map(([k, n]) => `${amt(k, n)} × ${esc(ITEMS[k].name)}`).join(', ')}</div>`, 'bad');
        else this.toast(esc(r.reason), 'bad');
        this.updateMachine(); this.renderRecipes();
        break;
      }
      case 'lock': {
        const nl = id === '' || id == null ? null : +id;
        if (b.lock !== nl) {
          b.lock = nl;
          if (nl != null) { // hand back buffered items the locked recipe cannot use
            const r = RECIPES[nl];
            for (const k of Object.keys(b.buf)) if (!r.i[k] && !(r.c && r.c[k])) { w.give(k, b.buf[k]); delete b.buf[k]; }
          }
        }
        this.renderRecipes(); this.updateMachine();
        break;
      }
      case 'pick': b.item = id; this.renderPicker(); this.updateMachine(); break;
      case 'clearpick': b.item = null; this.renderPicker(); this.updateMachine(); break;
      case 'trmode': b.up = !b.up; w.changed(b); this.openMachine(b); break;
      case 'pickup': G.removeBuilding(b); this.close(); break;
      case 'hazards': w.settings.hazards = !w.settings.hazards; this.openSettings(); break;
      case 'sound': G.sound = !G.sound; this.openSettings(); break;
      case 'shadows': G.setShadows(!G.shadows); this.openSettings(); break;
      case 'save': this.toast(G.save() ? 'Game saved.' : 'Could not save (storage blocked?)'); break;
      case 'export': G.exportSave(); break;
      case 'import': $('#impfile').click(); break;
      case 'new': if (confirm('Start a new world? Your current factory will be lost.')) { G.newGame(); this.close(); } break;
    }
  }
}

// ------------------------------------------------------------ minimap colours
const GROUND = [243, 245, 248];
const resCache = {};
function resColor(r) {
  if (resCache[r]) return resCache[r];
  const it = ITEMS[r], c = ART.rgb(it.color);
  let v;
  switch (it.tex) {
    case 'water': v = [176, 208, 244]; break;
    case 'oil': v = [120, 110, 136]; break;
    case 'sand': v = [232, 220, 184]; break;
    case 'log': v = [176, 206, 160]; break;
    default: v = ART.mix(c, GROUND, 0.45);
  }
  return (resCache[r] = v);
}
function mapColor(b, dim) {
  let c;
  switch (b.kind) {
    case 'hub': c = [31, 35, 40]; break;
    case 'belt': c = [140, 150, 164]; break;
    case 'lift': c = [9, 105, 218]; break;
    case 'cable': c = ART.mul(ART.rgb(TIER_COLORS[b.tier]), 0.85); break;
    case 'pipe': case 'tank': { const f = b.net ? b.net.fluid : b.fl; c = f ? ART.rgb(ITEMS[f].color) : [150, 156, 168]; break; }
    case 'coil': c = [232, 140, 60]; break;
    case 'casing': c = [172, 178, 190]; break;
    case 'splitter': case 'filter': case 'trash': c = [110, 119, 132]; break;
    default: c = ART.mix(ART.rgb(TIER_COLORS[b.tier]), [70, 78, 90], 0.45);
  }
  return dim ? ART.mix(c, GROUND, 0.55) : c;
}
