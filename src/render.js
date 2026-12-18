// three.js renderer: Minecraft-like voxel look. Grid x -> X, grid y -> Z, layer z -> Y (1 block per layer).
import * as THREE from 'three';
import { BT, TIER_COLORS, ITEMS } from './data.js';
import { LAYERS, DIRS, D6, isPowerDevice, devCap } from './world.js';
import { BELT_SPEED, SPACING, LIFT_TICKS } from './sim.js';
import * as ART from './art.js';

const SKY = '#9cc4ff';
const BLOCK_KINDS = new Set(['machine', 'generator', 'drill', 'splitter', 'filter', 'trash', 'bus_in', 'bus_out', 'transformer', 'battery']);
const LED_KINDS = new Set(['machine', 'generator', 'drill', 'bus_in', 'bus_out', 'battery']);
const COL = s => new THREE.Color(s);
const STATUS_COL = { work: COL('#4cff4c'), nopower: COL('#ff3030'), blocked: COL('#ffc21a'), full: COL('#ffc21a'), idle: COL('#3c3c44'), over: COL('#ff40ff'), off: COL('#1c1c20') };
const TIER_COL = TIER_COLORS.map(COL);
const UP = new THREE.Vector3(0, 1, 0);
const WHITE = COL('#ffffff'), BAD = COL('#ff5050');
const CHUNK_R = 7;

function tex(c, o = {}) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = o.raw ? THREE.NoColorSpace : THREE.SRGBColorSpace;
  t.magFilter = THREE.NearestFilter;
  t.minFilter = o.mip ? THREE.NearestMipmapLinearFilter : THREE.NearestFilter;
  t.generateMipmaps = !!o.mip;
  if (o.repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
// Box with per-face UV rects (in pixels of an atlas AW x AH). Faces: px(front) nx py(top) ny(bottom) pz nz.
function uvBox(sx, sy, sz, rects, AW, AH, sideFrac = 1, e = 0.2) {
  const g = new THREE.BoxGeometry(sx, sy, sz);
  const uv = g.attributes.uv;
  for (let f = 0; f < 6; f++) {
    const [x0, y0, w, h] = rects[f];
    const frac = f === 2 || f === 3 ? 1 : sideFrac;
    for (let k = 0; k < 4; k++) {
      const i = f * 4 + k, u = uv.getX(i), v = uv.getY(i);
      const px = x0 + e + u * (w - 2 * e);
      const py = y0 + h - e - v * (frac * h - 2 * e);
      uv.setXY(i, px / AW, 1 - py / AH);
    }
  }
  return g;
}

const ITEM_VS = `
attribute vec3 iPos;
attribute vec2 iUv;
uniform vec2 cell;
uniform float size;
varying vec2 vUv;
#include <fog_pars_vertex>
void main() {
  vUv = iUv + uv * cell;
  vec4 mvPosition = modelViewMatrix * vec4(iPos, 1.0);
  mvPosition.xy += position.xy * size;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`;
const ITEM_FS = `
uniform sampler2D map;
varying vec2 vUv;
#include <fog_pars_fragment>
void main() {
  vec4 c = texture2D(map, vUv);
  if (c.a < 0.5) discard;
  gl_FragColor = vec4(c.rgb, 1.0);
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;
const PART_VS = `
attribute vec3 iPos;
attribute vec4 iCol;
attribute float iSize;
varying vec2 vUv;
varying vec4 vCol;
void main() {
  vUv = uv; vCol = iCol;
  vec4 mv = modelViewMatrix * vec4(iPos, 1.0);
  mv.xy += position.xy * iSize;
  gl_Position = projectionMatrix * mv;
}`;
const PART_FS = `
uniform sampler2D map;
varying vec2 vUv;
varying vec4 vCol;
void main() {
  vec4 t = texture2D(map, vUv);
  if (t.a < 0.5) discard;
  gl_FragColor = vec4(t.rgb * vCol.rgb, vCol.a);
}`;

// growable instanced attribute buffers for billboards
class Billboards {
  constructor(scene, material, attrs, cap = 512) {
    this.attrs = attrs; this.material = material; this.scene = scene; this.n = 0;
    this.base = new THREE.PlaneGeometry(1, 1);
    this.alloc(cap);
  }
  alloc(cap) {
    const old = this.mesh;
    const g = new THREE.InstancedBufferGeometry();
    g.index = this.base.index;
    g.setAttribute('position', this.base.attributes.position);
    g.setAttribute('uv', this.base.attributes.uv);
    this.buf = {};
    for (const [name, size] of Object.entries(this.attrs)) {
      const a = new THREE.InstancedBufferAttribute(new Float32Array(cap * size), size);
      a.setUsage(THREE.DynamicDrawUsage);
      if (old) a.array.set(old.geometry.attributes[name].array.subarray(0, Math.min(old.geometry.attributes[name].array.length, cap * size)));
      g.setAttribute(name, a);
      this.buf[name] = a;
    }
    g.instanceCount = 0;
    const mesh = new THREE.Mesh(g, this.material);
    mesh.frustumCulled = false;
    if (old) { this.scene.remove(old); old.geometry.dispose(); mesh.renderOrder = old.renderOrder; }
    this.scene.add(mesh);
    this.mesh = mesh; this.cap = cap;
  }
  ensure(n) { if (n > this.cap) { let c = this.cap; while (c < n) c *= 2; this.alloc(c); } }
  commit(n) {
    this.mesh.geometry.instanceCount = n;
    for (const a of Object.values(this.buf)) { a.needsUpdate = true; }
  }
}

export class Renderer {
  constructor(canvasEl) {
    this.canvas = canvasEl;
    const r = this.r = new THREE.WebGLRenderer({ canvas: canvasEl, antialias: true, powerPreference: 'high-performance' });
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.maxAniso = Math.min(8, r.capabilities.getMaxAnisotropy());
    const scene = this.scene = new THREE.Scene();
    scene.background = COL(SKY);
    scene.fog = new THREE.Fog(COL(SKY), 40, 120);
    this.camera = new THREE.PerspectiveCamera(42, 1, 0.1, 600);
    this.cam = { x: 0, z: 3, yaw: 0, pitch: 0.98, dist: 24, ty: 0 };
    this.layer = 0;
    this.time = 0;
    scene.add(new THREE.AmbientLight(0xffffff, 1.73));
    const sun = new THREE.DirectionalLight(0xffffff, 1.72);
    sun.position.set(0.35, 1, 0.6);
    scene.add(sun);

    this.chunkGeo = new THREE.PlaneGeometry(16, 16).rotateX(-Math.PI / 2);
    this.chunks = new Map();
    this.inst = new Map();
    this.geos = new Map();
    this.mats = new Map();
    this.builtRev = -1; this.builtLayer = -1;
    this.vis = { belts: [], lifts: [], routers: [], leds: [], machines: [] };

    // shared textures / materials
    this.beltTopTex = tex(ART.beltTop(), { repeat: true });
    this.beltMats = [new THREE.MeshLambertMaterial({ map: tex(ART.beltSide()) }), new THREE.MeshLambertMaterial({ map: this.beltTopTex })];
    this.beltGeo = uvBox(1, 0.125, 0.92, [[0, 0, 16, 16], [0, 0, 16, 16], [0, 0, 16, 16], [0, 0, 16, 16], [0, 0, 16, 16], [0, 0, 16, 16]], 16, 16, 0.125, 0);
    for (const gr of this.beltGeo.groups) gr.materialIndex = gr.materialIndex === 2 ? 1 : 0;
    const LR = [[0, 0, 16, 16], [0, 0, 16, 16], [16, 0, 16, 16], [32, 0, 16, 16], [0, 0, 16, 16], [0, 0, 16, 16]];
    this.liftGeo = uvBox(0.86, 1, 0.86, LR, 48, 16);
    this.liftMats = [false, true].map(up => new THREE.MeshLambertMaterial({ map: tex(ART.liftAtlas(up)), alphaTest: 0.5, side: THREE.DoubleSide }));
    this.cableMat = new THREE.MeshLambertMaterial({ map: tex(ART.cableTex()) });
    this.unitBox = new THREE.BoxGeometry(1, 1, 1);
    this.ledGeo = new THREE.BoxGeometry(0.14, 0.05, 0.14);
    this.ledMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const hs = tex(ART.hubSide(), { repeat: true }), ht = tex(ART.hubTop());
    this.hubMats = [new THREE.MeshLambertMaterial({ map: hs }), new THREE.MeshLambertMaterial({ map: ht })];
    this.hubH = -1;

    // grid (building plane of the current layer)
    const gt = tex(ART.gridTex(), { repeat: true });
    gt.repeat.set(240, 240);
    this.grid = new THREE.Mesh(new THREE.PlaneGeometry(240, 240).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: gt, transparent: true, depthWrite: false, fog: true }));
    this.grid.renderOrder = 2;
    scene.add(this.grid);

    // items (billboards from the icon atlas)
    const atlas = ART.itemAtlas();
    this.atlas = atlas;
    const at = tex(atlas.canvas);
    this.itemMat = new THREE.ShaderMaterial({
      uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { map: { value: null }, cell: { value: new THREE.Vector2(1 / atlas.cols, 1 / atlas.rows) }, size: { value: 0.42 } }]),
      vertexShader: ITEM_VS, fragmentShader: ITEM_FS, fog: true,
    });
    this.itemMat.uniforms.map.value = at;
    this.items = new Billboards(scene, this.itemMat, { iPos: 3, iUv: 2 }, 1024);
    this.partMat = new THREE.ShaderMaterial({
      uniforms: { map: { value: tex(ART.smokeTex(), { raw: true }) } },
      vertexShader: PART_VS, fragmentShader: PART_FS, transparent: true, depthWrite: false,
    });
    this.partsBB = new Billboards(scene, this.partMat, { iPos: 3, iCol: 4, iSize: 1 }, 256);
    this.partsBB.mesh.renderOrder = 5;
    this.parts = [];

    // hover outline + ghost
    this.sel = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)), new THREE.LineBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.8 }));
    this.sel.visible = false;
    scene.add(this.sel);
    this.ghosts = new Map();
    this.ghost = null;
    this.fxTimer = 0;
    this.raycaster = new THREE.Raycaster();
  }

  setWorld(w) {
    this.w = w;
    for (const c of this.chunks.values()) { this.scene.remove(c); c.material.map.dispose(); c.material.dispose(); }
    this.chunks.clear();
    this.builtRev = -1;
    this.parts.length = 0;
  }
  setLayer(L) { this.layer = Math.max(0, Math.min(LAYERS - 1, L)); }

  resize() {
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight;
    this.r.setSize(w, h, false);
    this.camera.aspect = w / Math.max(1, h);
    this.camera.updateProjectionMatrix();
  }

  // ------------------------------------------------------------ camera
  pan(dx, dz) { // in camera-relative world units
    const s = Math.sin(this.cam.yaw), c = Math.cos(this.cam.yaw);
    this.cam.x += dx * c + dz * s;
    this.cam.z += -dx * s + dz * c;
  }
  panPixels(px, py) {
    const h = this.canvas.clientHeight || 1;
    const k = (2 * this.cam.dist * Math.tan((this.camera.fov * Math.PI) / 360)) / h;
    this.pan(-px * k, -py * k / Math.sin(this.cam.pitch));
  }
  zoom(f) { this.cam.dist = Math.max(6, Math.min(70, this.cam.dist * f)); }
  orbit(dy, dp) { this.cam.yaw += dy; this.cam.pitch = Math.max(0.42, Math.min(1.5, this.cam.pitch + dp)); }
  updateCamera(dt) {
    const c = this.cam;
    c.ty += (this.layer - c.ty) * Math.min(1, dt * 8);
    const cp = Math.cos(c.pitch), sp = Math.sin(c.pitch);
    this.camera.position.set(c.x + Math.sin(c.yaw) * cp * c.dist, c.ty + sp * c.dist, c.z + Math.cos(c.yaw) * cp * c.dist);
    this.camera.lookAt(c.x, c.ty, c.z);
    const far = Math.min(c.dist * 3.2 + 30, CHUNK_R * 16 + 8);
    this.scene.fog.far = far;
    this.scene.fog.near = Math.min(c.dist * 1.3, far * 0.6);
  }

  // ------------------------------------------------------------ picking
  ray(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    const v = new THREE.Vector2(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
    this.raycaster.setFromCamera(v, this.camera);
    return this.raycaster.ray;
  }
  // cell under the cursor on the current layer; prefers the block whose top/side the ray hits first
  pick(clientX, clientY) {
    const ray = this.ray(clientX, clientY), L = this.layer;
    const o = ray.origin, d = ray.direction;
    if (d.y >= -1e-4) return null;
    const t0 = (L + 1 - o.y) / d.y, t1 = (L - o.y) / d.y;
    const steps = Math.max(4, Math.ceil((t1 - t0) * 20));
    for (let i = 0; i <= steps; i++) {
      const t = t0 + ((t1 - t0) * i) / steps;
      const x = o.x + d.x * t, y = o.y + d.y * t, z = o.z + d.z * t;
      const cx = Math.round(x), cy = Math.round(z);
      const b = this.w.get(cx, cy, L);
      if (b && y - L <= this.heightOf(b) + 1e-3) return { x: cx, y: cy };
    }
    return { x: Math.round(o.x + d.x * t1), y: Math.round(o.z + d.z * t1) };
  }
  project(x, y, z) { // grid position -> client pixel coordinates
    const v = new THREE.Vector3(x, z, y).project(this.camera);
    const r = this.canvas.getBoundingClientRect();
    return { x: r.left + ((v.x + 1) / 2) * r.width, y: r.top + ((1 - v.y) / 2) * r.height };
  }
  groundPoint(clientX, clientY) {
    const ray = this.ray(clientX, clientY);
    if (ray.direction.y >= -1e-4) return null;
    const t = (this.layer - ray.origin.y) / ray.direction.y;
    return { x: ray.origin.x + ray.direction.x * t, z: ray.origin.z + ray.direction.z * t };
  }
  heightOf(b) {
    switch (b.kind) {
      case 'hub': case 'lift': return 1;
      case 'belt': return 0.14;
      case 'cable': return 0.66;
      default: return ART.blockHeight(b.type);
    }
  }

  // ------------------------------------------------------------ ground chunks
  updateChunks() {
    const c = this.cam;
    const R = Math.min(CHUNK_R, Math.ceil(this.scene.fog.far / 16) + 1);
    const ccx = Math.floor(c.x / 16), ccy = Math.floor(c.z / 16);
    const need = [];
    for (let i = -R; i <= R; i++) for (let j = -R; j <= R; j++) {
      const k = (ccx + i) + ',' + (ccy + j);
      if (!this.chunks.has(k) && i * i + j * j <= R * R + 1) need.push([i * i + j * j, ccx + i, ccy + j]);
    }
    need.sort((a, b) => a[0] - b[0]);
    for (let n = 0; n < Math.min(3, need.length); n++) this.makeChunk(need[n][1], need[n][2]);
    if (this.chunks.size > (2 * R + 5) ** 2) {
      for (const [k, m] of this.chunks) {
        const [x, y] = k.split(',').map(Number);
        if (Math.abs(x - ccx) > R + 2 || Math.abs(y - ccy) > R + 2) { this.scene.remove(m); m.material.map.dispose(); m.material.dispose(); this.chunks.delete(k); }
      }
    }
  }
  makeChunk(cx, cy) {
    const c = ART.canvas(256, 256), x = c.getContext('2d');
    for (let j = 0; j < 16; j++) for (let i = 0; i < 16; i++) {
      const gx = cx * 16 + i, gy = cy * 16 + j;
      const res = this.w.resourceAt(gx, gy);
      let img;
      if (res) img = ART.groundTile(res);
      else {
        let h = Math.imul(gx, 73856093) ^ Math.imul(gy, 19349663);
        h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
        const q = h % 100;
        img = ART.grassTile(q < 2 ? 4 : q < 4 ? 5 : q < 5 ? 6 : h % 4);
      }
      x.drawImage(img, i * 16, j * 16);
    }
    const t = tex(c, { mip: true });
    t.anisotropy = this.maxAniso;
    const m = new THREE.Mesh(this.chunkGeo, new THREE.MeshLambertMaterial({ map: t }));
    m.position.set(cx * 16 + 7.5, 0, cy * 16 + 7.5);
    this.scene.add(m);
    this.chunks.set(cx + ',' + cy, m);
  }

  // ------------------------------------------------------------ static buildings
  blockGeo(h) {
    const k = 'blk' + h;
    if (!this.geos.has(k)) this.geos.set(k, uvBox(1, h, 1, [[32, 0, 16, 16], [0, 0, 16, 16], [16, 0, 16, 16], [48, 0, 16, 16], [0, 0, 16, 16], [0, 0, 16, 16]], 64, 16, h));
    return this.geos.get(k);
  }
  blockTexture(type, tier) {
    const k = type + '|' + tier;
    if (!this.mats.has(k)) this.mats.set(k, new THREE.MeshLambertMaterial({ map: tex(ART.blockAtlas(type, tier)) }));
    return this.mats.get(k);
  }
  getInst(key, geo, mat, n, colors = false) {
    let e = this.inst.get(key);
    if (!e || e.cap < n) {
      if (e) { this.scene.remove(e.mesh); e.mesh.dispose(); }
      let cap = 16;
      while (cap < n) cap *= 2;
      const mesh = new THREE.InstancedMesh(geo, mat, cap);
      mesh.frustumCulled = false;
      if (colors) mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3).fill(1), 3);
      this.scene.add(mesh);
      e = { mesh, cap };
      this.inst.set(key, e);
    }
    e.used = true;
    return e.mesh;
  }
  rebuild() {
    const w = this.w, L = this.layer;
    this.builtRev = w.rev; this.builtLayer = L;
    for (const e of this.inst.values()) e.used = false;
    const groups = new Map(), belts = [], lifts = [[], []], cables = [], leds = [], routers = [], liftList = [];
    for (const b of w.buildings) {
      if (b.kind === 'hub') continue;
      if (b.kind === 'lift') {
        const segs = [b.z, b.outZ].filter(z => z <= L);
        for (const z of segs) lifts[BT[b.type].up ? 1 : 0].push([b, z]);
        if (segs.length) liftList.push(b);
        continue;
      }
      if (b.z > L) continue;
      if (b.kind === 'belt') belts.push(b);
      else if (b.kind === 'cable') cables.push(b);
      else if (BLOCK_KINDS.has(b.kind)) {
        const k = b.type + '|' + b.tier;
        if (!groups.has(k)) groups.set(k, []);
        groups.get(k).push(b);
        if (LED_KINDS.has(b.kind)) leds.push(b);
        if (b.kind === 'splitter' || b.kind === 'filter') routers.push(b);
      }
    }
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), pos = new THREE.Vector3(), scl = new THREE.Vector3();
    const setM = (mesh, i, x, y, z, dir, sx = 1, sy = 1, sz = 1) => {
      q.setFromAxisAngle(UP, (-dir * Math.PI) / 2); pos.set(x, y, z); scl.set(sx, sy, sz);
      mesh.setMatrixAt(i, m4.compose(pos, q, scl));
    };
    const fin = (mesh, n) => { mesh.count = n; mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true; };
    for (const [k, list] of groups) {
      const [type, tier] = k.split('|');
      const h = ART.blockHeight(type);
      const mesh = this.getInst('b:' + k, this.blockGeo(h), this.blockTexture(type, +tier), list.length);
      list.forEach((b, i) => setM(mesh, i, b.x, b.z + h / 2, b.y, b.dir));
      fin(mesh, list.length);
    }
    {
      const mesh = this.getInst('belts', this.beltGeo, this.beltMats, belts.length);
      belts.forEach((b, i) => setM(mesh, i, b.x, b.z + 0.0625, b.y, b.dir));
      fin(mesh, belts.length);
    }
    for (let u = 0; u < 2; u++) {
      const mesh = this.getInst('lift' + u, this.liftGeo, this.liftMats[u], lifts[u].length);
      lifts[u].forEach(([b, z], i) => setM(mesh, i, b.x, z + 0.5, b.y, b.dir));
      fin(mesh, lifts[u].length);
    }
    {
      let arms = 0;
      const conn = [];
      for (const c of cables) {
        const list = [];
        for (const [dx, dy, dz] of D6) {
          const n = w.get(c.x + dx, c.y + dy, c.z + dz);
          if (n && (n.kind === 'cable' || isPowerDevice(n))) list.push([dx, dy, dz]);
        }
        conn.push(list);
        arms += list.length;
      }
      const nodes = this.getInst('cnode', this.unitBox, this.cableMat, cables.length, true);
      const armM = this.getInst('carm', this.unitBox, this.cableMat, arms, true);
      let a = 0;
      cables.forEach((c, i) => {
        const col = TIER_COL[c.tier];
        setM(nodes, i, c.x, c.z + 0.5, c.y, 0, 0.3, 0.3, 0.3);
        nodes.setColorAt(i, col);
        for (const [dx, dy, dz] of conn[i]) {
          setM(armM, a, c.x + dx * 0.33, c.z + 0.5 + dz * 0.33, c.y + dy * 0.33, 0, dx ? 0.34 : 0.24, dz ? 0.34 : 0.24, dy ? 0.34 : 0.24);
          armM.setColorAt(a++, col);
        }
      });
      fin(nodes, cables.length); fin(armM, arms);
    }
    {
      const mesh = this.getInst('leds', this.ledGeo, this.ledMat, leds.length, true);
      leds.forEach((b, i) => setM(mesh, i, b.x - 0.3, b.z + ART.blockHeight(b.type) + 0.02, b.y - 0.3, 0));
      fin(mesh, leds.length);
      this.ledMesh = mesh;
    }
    for (const e of this.inst.values()) if (!e.used) e.mesh.count = 0;
    this.vis = { belts, lifts: liftList, routers, leds };
    this.updateHub();
  }
  updateHub() {
    const H = Math.min(LAYERS, this.layer + 1);
    if (H === this.hubH) return;
    this.hubH = H;
    if (this.hub) { this.scene.remove(this.hub); this.hub.geometry.dispose(); }
    const g = new THREE.BoxGeometry(3, H, 3);
    const uv = g.attributes.uv;
    for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) {
      const i = f * 4 + k;
      if (f === 2) continue;
      uv.setXY(i, uv.getX(i) * 3, uv.getY(i) * (f === 3 ? 3 : H));
    }
    for (const gr of g.groups) gr.materialIndex = gr.materialIndex === 2 ? 1 : 0;
    this.hub = new THREE.Mesh(g, this.hubMats);
    this.hub.position.set(0, H / 2, 0);
    this.scene.add(this.hub);
  }

  // ------------------------------------------------------------ per-frame dynamic content
  updateLeds() {
    const mesh = this.ledMesh;
    if (!mesh) return;
    const blink = Math.floor(this.time * 3) % 2 === 0;
    const tmp = this._tc || (this._tc = new THREE.Color());
    this.vis.leds.forEach((b, i) => {
      let c;
      if (b.overvolt) c = blink ? STATUS_COL.over : STATUS_COL.off;
      else if (b.kind === 'battery') { const f = Math.max(0, Math.min(1, b.energy / devCap(b))); c = tmp.setRGB(1 - f, 0.25 + 0.75 * f, 0.2); }
      else if (b.status === 'nopower') c = blink ? STATUS_COL.nopower : STATUS_COL.off;
      else c = STATUS_COL[b.status] || STATUS_COL.idle;
      mesh.setColorAt(i, c);
    });
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }
  updateItems(alpha) {
    const A = this.atlas, idx = A.index, cols = A.cols, rows = A.rows, L = this.layer;
    const bb = this.items;
    let n = 0;
    const add = (it, x, y, z) => {
      if (n >= bb.cap) bb.ensure(n + 1);
      const P = bb.buf.iPos.array, U = bb.buf.iUv.array;
      const i = idx[it] ?? 0;
      P[n * 3] = x; P[n * 3 + 1] = y; P[n * 3 + 2] = z;
      U[n * 2] = (i % cols) / cols; U[n * 2 + 1] = 1 - (Math.floor(i / cols) + 1) / rows;
      n++;
    };
    for (const b of this.vis.belts) {
      const its = b.items;
      if (!its.length) continue;
      const [dx, dy] = DIRS[b.dir];
      for (let i = 0; i < its.length; i++) {
        const it = its[i];
        const lim = i === 0 ? 1 : its[i - 1].p - SPACING;
        const p = Math.max(it.p, Math.min(lim, it.p + alpha * BELT_SPEED));
        add(it.it, b.x + dx * (p - 0.5), b.z + 0.36, b.y + dy * (p - 0.5));
      }
    }
    for (const b of this.vis.lifts) {
      for (const q of b.q) {
        const f = Math.min(1, (q.t + alpha) / LIFT_TICKS);
        const y = b.z + 0.42 + (b.outZ - b.z) * f;
        if (y < L + 1) add(q.it, b.x, y, b.y);
      }
    }
    for (const b of this.vis.routers) if (b.held) add(b.held, b.x, b.z + 0.72, b.y);
    bb.commit(n);
  }

  // ------------------------------------------------------------ particles
  spawn(x, y, z, o = {}) {
    if (this.parts.length > 3000) return;
    const s = o.spread ?? 0.3;
    this.parts.push({
      x: x + (Math.random() - 0.5) * s, y: y + (Math.random() - 0.5) * s * 0.6, z: z + (Math.random() - 0.5) * s,
      vx: (Math.random() - 0.5) * (o.v ?? 1), vy: (o.vy ?? 0.6) + Math.random() * (o.vyr ?? 0.6), vz: (Math.random() - 0.5) * (o.v ?? 1),
      g: o.g ?? 0, life: 0, max: (o.life ?? 1) * (0.7 + Math.random() * 0.6), s0: o.size ?? 0.3, s1: o.grow ?? 0.6,
      c0: o.c0 || [1, 1, 1], c1: o.c1 || [0.5, 0.5, 0.5], a: o.a ?? 0.9,
    });
  }
  explode(x, y, z, kind = 'explode') {
    const cx = x, cy = z + 0.5, cz = y;
    if (kind === 'burn') {
      for (let i = 0; i < 14; i++) this.spawn(cx, cy, cz, { v: 0.6, vy: 0.4, life: 1.2, size: 0.18, grow: 0.5, c0: [1, 0.6, 0.2], c1: [0.15, 0.15, 0.15] });
      return;
    }
    for (let i = 0; i < 46; i++) this.spawn(cx, cy, cz, { spread: 0.9, v: 4, vy: 1.2, vyr: 2.5, g: -2.5, life: 1.2, size: 0.35, grow: 1.4, c0: [1, 0.95, 0.7], c1: [0.32, 0.32, 0.34] });
    for (let i = 0; i < 20; i++) this.spawn(cx, cy, cz, { spread: 0.6, v: 1, vy: 0.5, life: 2.2, size: 0.6, grow: 1.6, c0: [0.85, 0.85, 0.85], c1: [0.5, 0.5, 0.52], a: 0.75 });
  }
  poof(x, y, z, color = [0.85, 0.85, 0.85]) {
    for (let i = 0; i < 8; i++) this.spawn(x, z + 0.4, y, { spread: 0.8, v: 1.2, vy: 0.4, life: 0.5, size: 0.16, grow: 0.15, c0: color, c1: color, a: 0.9 });
  }
  ambientFx(dt) {
    this.fxTimer += dt;
    if (this.fxTimer < 0.15) return;
    this.fxTimer = 0;
    const c = this.cam, R2 = (c.dist * 1.6) ** 2;
    for (const b of this.vis.leds) {
      if (b.status !== 'work' || (b.x - c.x) ** 2 + (b.y - c.z) ** 2 > R2) continue;
      if (b.kind === 'generator' && Math.random() < 0.35) {
        this.spawn(b.x + 0.15, b.z + 1.05, b.y + 0.15, { spread: 0.3, v: 0.15, vy: 0.5, vyr: 0.3, life: 2.4, size: 0.22, grow: 0.5, c0: [0.75, 0.75, 0.75], c1: [0.45, 0.45, 0.47], a: 0.7 });
      } else if (b.kind === 'drill' && Math.random() < 0.25) {
        const res = this.w.resourceAt(b.x, b.y);
        const col = res ? ART.rgb(ITEMS[res].color).map(v => v / 255) : [0.6, 0.5, 0.4];
        this.spawn(b.x, b.z + 0.1, b.y, { spread: 1.1, v: 0.6, vy: 0.6, g: -3, life: 0.6, size: 0.1, grow: 0, c0: col, c1: col });
      }
    }
  }
  updateParticles(dt) {
    const P = this.parts, bb = this.partsBB;
    bb.ensure(P.length);
    let n = 0;
    for (let i = P.length - 1; i >= 0; i--) {
      const p = P[i];
      p.life += dt;
      if (p.life >= p.max) { P[i] = P[P.length - 1]; P.pop(); continue; }
      p.vy += p.g * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      p.vx *= 1 - dt * 1.5; p.vz *= 1 - dt * 1.5;
      if (p.y < 0.05) { p.y = 0.05; p.vy = 0; }
      const f = p.life / p.max;
      const pos = bb.buf.iPos.array, col = bb.buf.iCol.array, sz = bb.buf.iSize.array;
      pos[n * 3] = p.x; pos[n * 3 + 1] = p.y; pos[n * 3 + 2] = p.z;
      col[n * 4] = p.c0[0] + (p.c1[0] - p.c0[0]) * f; col[n * 4 + 1] = p.c0[1] + (p.c1[1] - p.c0[1]) * f;
      col[n * 4 + 2] = p.c0[2] + (p.c1[2] - p.c0[2]) * f; col[n * 4 + 3] = p.a * (1 - f * f);
      sz[n] = p.s0 + p.s1 * f;
      n++;
    }
    bb.commit(n);
  }

  // ------------------------------------------------------------ hover outline & ghost preview
  setHover(cell, mode) { // mode: null | 'select' | 'delete'
    const s = this.sel;
    if (!cell || !mode) { s.visible = false; return; }
    const L = this.layer;
    const b = this.w.get(cell.x, cell.y, L);
    s.visible = true;
    s.material.color.set(mode === 'delete' ? 0xff2020 : 0x000000);
    if (b && b.kind === 'hub') { const H = this.hubH; s.position.set(0, H / 2, 0); s.scale.set(3.02, H + 0.02, 3.02); return; }
    if (b && b.kind === 'lift') {
      const lo = Math.min(b.z, b.outZ), hi = Math.min(Math.max(b.z, b.outZ), L);
      s.position.set(b.x, (lo + hi + 1) / 2, b.y); s.scale.set(0.9, hi - lo + 1.02, 0.9); return;
    }
    const h = b ? this.heightOf(b) : 0.02;
    const yb = b && b.kind === 'cable' ? L + 0.33 : L;
    const hh = b && b.kind === 'cable' ? 0.34 : h;
    s.position.set(cell.x, yb + hh / 2, cell.y);
    s.scale.set(1.01, hh + 0.01, 1.01);
  }
  makeGhost(type, tier) {
    const k = type + '|' + tier;
    if (this.ghosts.has(k)) return this.ghosts.get(k);
    const d = BT[type];
    const gm = map => new THREE.MeshLambertMaterial({ map, transparent: true, opacity: 0.6, depthWrite: false });
    let o;
    if (d.kind === 'belt') { o = new THREE.Mesh(this.beltGeo, this.beltMats.map(m => gm(m.map))); o.userData.y = 0.0625; }
    else if (d.kind === 'lift') {
      o = new THREE.Group();
      const m = new THREE.MeshLambertMaterial({ map: this.liftMats[d.up ? 1 : 0].map, transparent: true, opacity: 0.7, alphaTest: 0.5, depthWrite: false, side: THREE.DoubleSide });
      const a = new THREE.Mesh(this.liftGeo, m), b = new THREE.Mesh(this.liftGeo, m);
      b.position.y = d.up ? 1 : -1;
      o.add(a, b);
      o.userData.y = 0.5;
    } else if (d.kind === 'cable') {
      o = new THREE.Mesh(this.unitBox, new THREE.MeshLambertMaterial({ map: this.cableMat.map, color: TIER_COL[tier], transparent: true, opacity: 0.75, depthWrite: false }));
      o.scale.set(0.3, 0.3, 0.3); o.userData.y = 0.5;
    } else {
      const h = ART.blockHeight(type);
      o = new THREE.Mesh(this.blockGeo(h), gm(this.blockTexture(type, tier).map));
      o.userData.y = h / 2;
    }
    o.renderOrder = 3;
    o.visible = false;
    this.scene.add(o);
    this.ghosts.set(k, o);
    return o;
  }
  setGhost(tool, cell, ok) {
    if (this.ghost && (!tool || this.ghost !== this.ghosts.get(tool.type + '|' + tool.tier))) this.ghost.visible = false;
    if (!tool || !cell) { if (this.ghost) this.ghost.visible = false; this.ghost = null; return; }
    const g = this.ghost = this.makeGhost(tool.type, tool.tier);
    g.visible = true;
    g.position.set(cell.x, this.layer + g.userData.y, cell.y);
    g.rotation.y = (-tool.dir * Math.PI) / 2;
    const col = BT[tool.type].kind === 'cable' && ok ? TIER_COL[tool.tier] : ok ? WHITE : BAD;
    g.traverse(m => { if (m.material) for (const mm of [].concat(m.material)) mm.color.copy(col); });
  }

  // ------------------------------------------------------------ frame
  render(alpha, dt, showGrid) {
    this.time += dt;
    this.updateCamera(dt);
    this.updateChunks();
    if (this.w.rev !== this.builtRev || this.layer !== this.builtLayer) this.rebuild();
    this.beltTopTex.offset.x = -((this.time * BELT_SPEED * 20) % 1);
    this.updateLeds();
    this.updateItems(alpha);
    this.ambientFx(dt);
    this.updateParticles(dt);
    this.grid.visible = showGrid || this.layer > 0;
    this.grid.position.set(Math.round(this.cam.x) + 0.5, this.layer + 0.003, Math.round(this.cam.z) + 0.5);
    this.r.render(this.scene, this.camera);
  }
}
