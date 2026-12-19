// three.js renderer: a clean, mostly white world with pixel-icon details.
// Grid x -> X, grid y -> Z, layer z -> Y (1 block per layer).
import * as THREE from 'three';
import { BT, TIER_COLORS, ITEMS } from './data.js';
import { LAYERS, DIRS, D6, isPowerDevice, isFluidDevice, devCap, ebfCells } from './world.js';
import { BELT_SPEED, SPACING, LIFT_TICKS } from './sim.js';
import * as ART from './art.js';

const SKY = '#eef1f5';
const SUN_DIR = new THREE.Vector3(-0.55, 0.75, 0.5).normalize(); // from the south-west, so shadows fall where the camera sees them
const BLOCK_KINDS = new Set(['machine', 'generator', 'drill', 'pump', 'splitter', 'filter', 'trash', 'bus_in', 'bus_out', 'transformer', 'battery', 'casing', 'coil']);
const LED_KINDS = new Set(['machine', 'generator', 'drill', 'pump', 'bus_in', 'bus_out', 'battery']);
const isPipe = b => b && (b.kind === 'pipe' || b.kind === 'tank');
const COL = s => new THREE.Color(s);
const STATUS_COL = { work: COL('#2fd24f'), nopower: COL('#ff3030'), blocked: COL('#ffb81a'), full: COL('#ffb81a'), idle: COL('#9aa3ae'), over: COL('#e040ff'), off: COL('#5a6270'), nostruct: COL('#ff6a1a'), noheat: COL('#ff6a1a') };
const HOT = new THREE.Color(1.5, 0.78, 0.42), WHITE3 = new THREE.Color(1, 1, 1);
const STRUCT_COL = { casing: COL('#9fb4d0'), coil: COL('#f0a050'), bad: COL('#ff4a3a') };
const TIER_COL = TIER_COLORS.map(COL);
const CABLE_COL = TIER_COLORS.map(c => COL(c).multiplyScalar(0.86));
const PIPE_COL = TIER_COLORS.map((c, t) => COL(ART.css(ART.hullColor(t))).lerp(COL('#ffffff'), 0.25));
const FLUID_COL = new Map();
const fluidCol = id => { let c = FLUID_COL.get(id); if (!c) { c = COL(ITEMS[id] ? ITEMS[id].color : '#3a78e0'); FLUID_COL.set(id, c); } return c; };
const UP = new THREE.Vector3(0, 1, 0);
const GOOD = COL('#8fbaff'), BAD = COL('#ff5a5a');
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
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFShadowMap;
    this.maxAniso = Math.min(8, r.capabilities.getMaxAnisotropy());
    const scene = this.scene = new THREE.Scene();
    scene.background = COL(SKY);
    scene.fog = new THREE.Fog(COL(SKY), 40, 120);
    this.persp = this.camera = new THREE.PerspectiveCamera(42, 1, 0.1, 600);
    this.ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 400);
    this.ortho.up.set(0, 0, -1); // 2D view: north (-y on the grid) is up on screen
    this.view2d = false;
    this.cam = { x: 0, z: 3, yaw: 0, pitch: 0.98, dist: 24, ty: 0 };
    this.layer = 0;
    this.time = 0;
    // soft, slightly cool fill light plus a warm sun that casts the shadows
    scene.add(new THREE.AmbientLight(0xf2f5ff, 2.0));
    const sun = this.sun = new THREE.DirectionalLight(0xfffaf2, 1.6);
    sun.position.copy(SUN_DIR);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.bias = -0.0004;
    sun.shadow.normalBias = 0.03;
    sun.shadow.radius = 2.5;
    scene.add(sun, sun.target);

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
    const F = ART.FS, one = [0, 0, F, F];
    this.beltGeo = uvBox(1, 0.125, 0.92, [one, one, one, one, one, one], F, F, 0.125, 0);
    for (const gr of this.beltGeo.groups) gr.materialIndex = gr.materialIndex === 2 ? 1 : 0;
    const LR = [one, one, [F, 0, F, F], [2 * F, 0, F, F], one, one];
    this.liftGeo = uvBox(0.86, 1, 0.86, LR, 3 * F, F);
    this.liftMats = [false, true].map(up => new THREE.MeshLambertMaterial({ map: tex(ART.liftAtlas(up)), alphaTest: 0.5, side: THREE.DoubleSide }));
    this.cableMat = new THREE.MeshLambertMaterial({ map: tex(ART.cableTex()) });
    this.pipeMat = new THREE.MeshLambertMaterial({ map: tex(ART.pipeTex()) });
    this.tankGeo = uvBox(0.92, 0.98, 0.92, LR, 3 * F, F);
    this.tankMats = new Map();
    this.fluidMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
    // see-through boxes showing where a blast furnace's casings and coils go
    this.structMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.38, depthWrite: false });
    this.structMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.94, 0.94, 0.94), this.structMat, 32);
    this.structMesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(32 * 3).fill(1), 3);
    this.structMesh.count = 0;
    this.structMesh.frustumCulled = false;
    this.structMesh.renderOrder = 4;
    scene.add(this.structMesh);
    this.unitBox = new THREE.BoxGeometry(1, 1, 1);
    this.ledGeo = new THREE.BoxGeometry(0.14, 0.05, 0.14);
    this.ledMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const hs = tex(ART.hubSide(), { repeat: true, mip: true }), ht = tex(ART.hubTop(), { mip: true });
    this.hubMats = [new THREE.MeshLambertMaterial({ map: hs }), new THREE.MeshLambertMaterial({ map: ht })];
    this.hubH = -1;

    // tile grid on the current layer, and frosted floors that fade the layers below when building higher up
    const gt = new THREE.CanvasTexture(ART.gridTex());
    gt.colorSpace = THREE.SRGBColorSpace;
    gt.wrapS = gt.wrapT = THREE.RepeatWrapping;
    gt.anisotropy = this.maxAniso;
    gt.repeat.set(240, 240);
    const plane = new THREE.PlaneGeometry(240, 240).rotateX(-Math.PI / 2);
    this.gridMat = new THREE.MeshBasicMaterial({ map: gt, transparent: true, opacity: 0.14, depthWrite: false, fog: true });
    this.grid = new THREE.Mesh(plane, this.gridMat);
    this.grid.renderOrder = 2;
    scene.add(this.grid);
    // one frosted floor on top of every layer above the ground. The one under the current layer is the
    // strongest; each one further down adds a thin haze, so deeper layers fade a little more each step.
    this.frosts = [];
    for (let z = 1; z < LAYERS; z++) {
      const f = new THREE.Mesh(plane, new THREE.MeshBasicMaterial({ color: 0xf7f9fc, transparent: true, opacity: 0.62, depthWrite: false, fog: true }));
      f.renderOrder = 1;
      f.visible = false;
      this.frosts.push(f);
      scene.add(f);
    }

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
    this.sel = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)), new THREE.LineBasicMaterial({ color: 0x0969da, transparent: true, opacity: 0.9 }));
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
    this.persp.aspect = w / Math.max(1, h);
    this.persp.updateProjectionMatrix();
    this.orthoKey = null;
  }
  // 2D mode: the same world seen straight down with no perspective, north always up
  setView2D(on) {
    this.view2d = !!on;
    this.camera = this.view2d ? this.ortho : this.persp;
    this.orthoKey = null;
    this.setShadows(this.shadowsOn);
  }

  // ------------------------------------------------------------ camera
  pan(dx, dz) { // in camera-relative world units
    const yaw = this.view2d ? 0 : this.cam.yaw, s = Math.sin(yaw), c = Math.cos(yaw);
    this.cam.x += dx * c + dz * s;
    this.cam.z += -dx * s + dz * c;
  }
  orthoHalf() { return this.cam.dist * 0.5; }
  panPixels(px, py) {
    const h = this.canvas.clientHeight || 1;
    if (this.view2d) { const k = (2 * this.orthoHalf()) / h; this.pan(-px * k, -py * k); return; }
    const k = (2 * this.cam.dist * Math.tan((this.persp.fov * Math.PI) / 360)) / h;
    this.pan(-px * k, -py * k / Math.sin(this.cam.pitch));
  }
  zoom(f) { this.cam.dist = Math.max(6, Math.min(70, this.cam.dist * f)); }
  orbit(dy, dp) { if (this.view2d) return; this.cam.yaw += dy; this.cam.pitch = Math.max(0.42, Math.min(1.5, this.cam.pitch + dp)); }
  updateCamera(dt) {
    const c = this.cam;
    c.ty += (this.layer - c.ty) * Math.min(1, dt * 8);
    let fwd = c.dist * 0.35, yaw = c.yaw;
    if (this.view2d) {
      const half = this.orthoHalf(), asp = this.persp.aspect, o = this.ortho, k = half + ':' + asp;
      if (this.orthoKey !== k) {
        this.orthoKey = k;
        Object.assign(o, { left: -half * asp, right: half * asp, top: half, bottom: -half });
        o.updateProjectionMatrix();
      }
      o.position.set(c.x, c.ty + 200, c.z);
      o.lookAt(c.x, c.ty, c.z);
      this.scene.fog.near = 1e4; this.scene.fog.far = 2e4; // no haze when looking straight down
      fwd = 0; yaw = 0;
    } else {
      const cp = Math.cos(c.pitch), sp = Math.sin(c.pitch);
      this.camera.position.set(c.x + Math.sin(c.yaw) * cp * c.dist, c.ty + sp * c.dist, c.z + Math.cos(c.yaw) * cp * c.dist);
      this.camera.lookAt(c.x, c.ty, c.z);
      const far = Math.min(c.dist * 3.2 + 30, CHUNK_R * 16 + 8);
      this.scene.fog.far = far;
      this.scene.fog.near = Math.min(c.dist * 1.3, far * 0.6);
    }
    // the shadow map covers the area around the view centre, shifted toward the far side of the screen
    const sh = this.sun.shadow, S = Math.ceil(Math.min(90, c.dist * 1.15 + 8));
    if (sh.camera.right !== S) {
      Object.assign(sh.camera, { left: -S, right: S, top: S, bottom: -S, near: 1, far: 260 });
      sh.camera.updateProjectionMatrix();
    }
    const step = (2 * S) / sh.mapSize.x;
    const tx = Math.round((c.x - Math.sin(yaw) * fwd) / step) * step, tz = Math.round((c.z - Math.cos(yaw) * fwd) / step) * step;
    this.sun.target.position.set(tx, 0, tz);
    this.sun.position.set(tx, 0, tz).addScaledVector(SUN_DIR, 120);
  }
  // shadows are left out in the 2D view: seen from straight above, the shadow of something on a higher layer
  // lands beside it on the ground, which only confuses
  setShadows(on) { this.shadowsOn = on !== false; this.sun.castShadow = this.shadowsOn && !this.view2d; }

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
      case 'pipe': return 0.7;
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
    x.fillStyle = ART.css(ART.GROUND);
    x.fillRect(0, 0, 256, 256);
    for (let j = 0; j < 16; j++) for (let i = 0; i < 16; i++) {
      const gx = cx * 16 + i, gy = cy * 16 + j;
      const res = this.w.resourceAt(gx, gy);
      if (!res) continue;
      let h = Math.imul(gx, 73856093) ^ Math.imul(gy, 19349663);
      h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
      x.drawImage(ART.groundRes(res, h % 4), i * 16, j * 16);
    }
    const t = tex(c, { mip: true });
    t.anisotropy = this.maxAniso;
    const m = new THREE.Mesh(this.chunkGeo, new THREE.MeshLambertMaterial({ map: t }));
    m.position.set(cx * 16 + 7.5, 0, cy * 16 + 7.5);
    m.receiveShadow = true;
    this.scene.add(m);
    this.chunks.set(cx + ',' + cy, m);
  }

  // ------------------------------------------------------------ static buildings
  blockGeo(h) {
    const k = 'blk' + h;
    const F = ART.FS, side = [0, 0, F, F];
    if (!this.geos.has(k)) this.geos.set(k, uvBox(1, h, 1, [[2 * F, 0, F, F], side, [F, 0, F, F], [3 * F, 0, F, F], side, side], 4 * F, F, h));
    return this.geos.get(k);
  }
  tankMat(t) {
    if (!this.tankMats.has(t)) this.tankMats.set(t, new THREE.MeshLambertMaterial({ map: tex(ART.tankAtlas(t)), alphaTest: 0.5, side: THREE.DoubleSide }));
    return this.tankMats.get(t);
  }
  blockTexture(type, tier) {
    const k = type + '|' + tier;
    if (!this.mats.has(k)) this.mats.set(k, new THREE.MeshLambertMaterial({ map: tex(ART.blockAtlas(type, tier), { mip: true }) }));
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
      mesh.castShadow = mesh.receiveShadow = key !== 'leds';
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
    const plugs = [], groups = new Map(), belts = [], lifts = [[], []], cables = [], leds = [], routers = [], liftList = [], pipes = [], tanks = [];
    for (const b of w.buildings) {
      if (b.kind === 'hub') continue;
      if (b.kind === 'lift') {
        const segs = [b.z, b.outZ].filter(z => z <= L);
        for (const z of segs) lifts[BT[b.type].up ? 1 : 0].push([b, z]);
        if (segs.length) liftList.push(b);
        continue;
      }
      if (b.kind === 'cable' && b.z === L + 1) plugs.push(b);
      if (b.z > L) continue;
      if (b.kind === 'belt') belts.push(b);
      else if (b.kind === 'cable') cables.push(b);
      else if (b.kind === 'pipe') pipes.push(b);
      else if (b.kind === 'tank') tanks.push(b);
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
    const coils = [];
    for (const [k, list] of groups) {
      const [type, tier] = k.split('|');
      const h = ART.blockHeight(type), isCoil = BT[type].kind === 'coil';
      const mesh = this.getInst('b:' + k, this.blockGeo(h), this.blockTexture(type, +tier), list.length, isCoil);
      list.forEach((b, i) => setM(mesh, i, b.x, b.z + h / 2, b.y, b.dir));
      fin(mesh, list.length);
      if (isCoil) coils.push([mesh, list]);
    }
    {
      // pipes: a node coloured by the fluid inside, and arms in the pipe's metal to every pipe, tank or fluid machine around it
      let arms = 0;
      const conn = [];
      for (const c of pipes) {
        const list = [];
        for (const [dx, dy, dz] of D6) {
          const n = w.get(c.x + dx, c.y + dy, c.z + dz);
          if (n && (isPipe(n) || isFluidDevice(n))) list.push([dx, dy, dz]);
        }
        conn.push(list);
        arms += list.length;
      }
      const nodes = this.getInst('pnode', this.unitBox, this.pipeMat, pipes.length, true);
      const armM = this.getInst('parm', this.unitBox, this.pipeMat, arms, true);
      let a = 0;
      pipes.forEach((c, i) => {
        setM(nodes, i, c.x, c.z + 0.5, c.y, 0, 0.42, 0.42, 0.42);
        for (const [dx, dy, dz] of conn[i]) {
          setM(armM, a, c.x + dx * 0.35, c.z + 0.5 + dz * 0.35, c.y + dy * 0.35, 0, dx ? 0.3 : 0.28, dz ? 0.3 : 0.28, dy ? 0.3 : 0.28);
          armM.setColorAt(a++, PIPE_COL[c.tier]);
        }
      });
      fin(nodes, pipes.length); fin(armM, arms);
      this.pipeNodes = nodes;
      // tanks: a glass case per tier, with a fluid column inside that rises and falls
      const byTier = new Map();
      for (const t of tanks) { if (!byTier.has(t.tier)) byTier.set(t.tier, []); byTier.get(t.tier).push(t); }
      for (const [t, list] of byTier) {
        const mesh = this.getInst('tank' + t, this.tankGeo, this.tankMat(t), list.length);
        list.forEach((b, i) => setM(mesh, i, b.x, b.z + 0.49, b.y, b.dir));
        fin(mesh, list.length);
      }
      this.tankFluid = this.getInst('tankfluid', this.unitBox, this.fluidMat, tanks.length, true);
      this.tankFluid.count = tanks.length;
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
        const col = CABLE_COL[c.tier];
        setM(nodes, i, c.x, c.z + 0.5, c.y, 0, 0.3, 0.3, 0.3);
        nodes.setColorAt(i, col);
        for (const [dx, dy, dz] of conn[i]) {
          if (dz < 0) { // reach right down to the top of what it powers on the layer below
            const below = w.get(c.x, c.y, c.z - 1), top = c.z - 1 + (below ? this.heightOf(below) : 1);
            const lo = Math.min(top, c.z + 0.5), len = c.z + 0.5 - lo;
            setM(armM, a, c.x, lo + len / 2, c.y, 0, 0.24, Math.max(0.05, len), 0.24);
          } else setM(armM, a, c.x + dx * 0.33, c.z + 0.5 + dz * 0.33, c.y + dy * 0.33, 0, dx ? 0.34 : 0.24, dz ? 0.34 : 0.24, dy ? 0.34 : 0.24);
          armM.setColorAt(a++, col);
        }
      });
      fin(nodes, cables.length); fin(armM, arms);
    }
    { // plugs: a cable on the hidden layer just above powers what is under it, so show a stub on top
      const list = plugs.filter(c => { const n = w.get(c.x, c.y, c.z - 1); return n && (n.kind === 'cable' || isPowerDevice(n)); });
      const pm = this.getInst('cplug', this.unitBox, this.cableMat, list.length, true);
      list.forEach((c, i) => {
        const n = w.get(c.x, c.y, c.z - 1), top = n.z + this.heightOf(n);
        setM(pm, i, c.x, top + 0.18, c.y, 0, 0.22, 0.36, 0.22);
        pm.setColorAt(i, CABLE_COL[c.tier]);
      });
      fin(pm, list.length);
    }
    {
      const mesh = this.getInst('leds', this.ledGeo, this.ledMat, leds.length, true);
      leds.forEach((b, i) => setM(mesh, i, b.x - 0.36, b.z + ART.blockHeight(b.type) + 0.02, b.y - 0.36, 0));
      fin(mesh, leds.length);
      this.ledMesh = mesh;
    }
    for (const e of this.inst.values()) if (!e.used) e.mesh.count = 0;
    this.vis = { belts, lifts: liftList, routers, leds, pipes, tanks, coils };
    this.updateFluids(true);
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
    this.hub.castShadow = this.hub.receiveShadow = true;
    this.hub.position.set(0, H / 2, 0);
    this.scene.add(this.hub);
  }

  // ------------------------------------------------------------ per-frame dynamic content
  updateFluids(force = false) {
    this.fluidT = (this.fluidT || 0) + 1;
    if (!force && this.fluidT % 4) return; // fluids change slowly: every fourth frame is enough
    const { pipes, tanks } = this.vis, nodes = this.pipeNodes, tf = this.tankFluid;
    const net = b => b.net || { fluid: b.fl, amt: b.amt || 0, cap: 1 };
    if (nodes && pipes) {
      // a network keeps its fluid's colour while empty, just paler, so pipes do not flicker as machines drain them
      const c = this._fc || (this._fc = new THREE.Color());
      pipes.forEach((p, i) => {
        const n = net(p);
        if (!n.fluid) { nodes.setColorAt(i, PIPE_COL[p.tier]); return; }
        c.copy(fluidCol(n.fluid));
        if (n.amt <= 1) c.lerp(PIPE_COL[p.tier], 0.55);
        nodes.setColorAt(i, c);
      });
      if (nodes.instanceColor) nodes.instanceColor.needsUpdate = true;
    }
    if (tf && tanks) {
      const m4 = this._m4 || (this._m4 = new THREE.Matrix4()), pos = new THREE.Vector3(), scl = new THREE.Vector3(), q = new THREE.Quaternion();
      tanks.forEach((t, i) => {
        const n = net(t), f = n.fluid && n.cap > 0 ? Math.max(0, Math.min(1, n.amt / n.cap)) : 0, h = Math.max(0.001, f * 0.9);
        pos.set(t.x, t.z + 0.03 + h / 2, t.y); scl.set(0.82, h, 0.82);
        tf.setMatrixAt(i, m4.compose(pos, q, scl));
        tf.setColorAt(i, n.fluid ? fluidCol(n.fluid) : WHITE3);
      });
      tf.instanceMatrix.needsUpdate = true;
      if (tf.instanceColor) tf.instanceColor.needsUpdate = true;
    }
  }
  // translucent boxes where a blast furnace still needs casings (blue-grey) and coils (orange); red where something is in the way
  setStructure(cells) {
    const m = this.structMesh;
    if (!cells || !cells.length) { m.count = 0; return; }
    const m4 = new THREE.Matrix4(), pos = new THREE.Vector3(), scl = new THREE.Vector3(1, 1, 1), q = new THREE.Quaternion();
    let n = 0;
    for (const c of cells) {
      if (n >= 32) break;
      m.setMatrixAt(n, m4.compose(pos.set(c.x, c.z + 0.5, c.y), q, scl));
      m.setColorAt(n++, STRUCT_COL[c.state] || STRUCT_COL.casing);
    }
    m.count = n;
    m.instanceMatrix.needsUpdate = true;
    m.instanceColor.needsUpdate = true;
  }
  // cells of a blast furnace that still need a block, or hold the wrong one
  structureCells(b) {
    const out = [];
    for (const c of ebfCells(b)) {
      if (c.z >= LAYERS) { out.push({ ...c, state: 'bad' }); continue; }
      const o = this.w.get(c.x, c.y, c.z);
      if (c.part === 'empty') { if (o) out.push({ ...c, state: 'bad' }); continue; }
      if (!o) out.push({ ...c, state: c.part });
      else if (o.kind !== c.part && o !== b) out.push({ ...c, state: 'bad' });
    }
    return out;
  }
  updateLeds() {
    const mesh = this.ledMesh;
    if (this.vis.coils) for (const [cm, list] of this.vis.coils) {
      list.forEach((c, i) => cm.setColorAt(i, c.owner && c.owner.status === 'work' ? HOT : WHITE3));
      if (cm.instanceColor) cm.instanceColor.needsUpdate = true;
    }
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
    for (let i = 0; i < 46; i++) this.spawn(cx, cy, cz, { spread: 0.9, v: 4, vy: 1.2, vyr: 2.5, g: -2.5, life: 1.2, size: 0.35, grow: 1.4, c0: [1, 0.78, 0.3], c1: [0.3, 0.3, 0.33] });
    for (let i = 0; i < 20; i++) this.spawn(cx, cy, cz, { spread: 0.6, v: 1, vy: 0.5, life: 2.2, size: 0.6, grow: 1.6, c0: [0.5, 0.52, 0.56], c1: [0.68, 0.7, 0.74], a: 0.8 });
  }
  poof(x, y, z, color = [0.62, 0.66, 0.72]) {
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
        this.spawn(b.x + 0.15, b.z + 1.05, b.y + 0.15, { spread: 0.3, v: 0.15, vy: 0.5, vyr: 0.3, life: 2.4, size: 0.22, grow: 0.5, c0: [0.58, 0.6, 0.64], c1: [0.76, 0.78, 0.82], a: 0.65 });
      } else if (b.type === 'ebf' && Math.random() < 0.3) {
        this.spawn(b.x + DIRS[b.dir][0] * -2, Math.min(b.z + 3, this.layer + 1) + 0.05, b.y + DIRS[b.dir][1] * -2, { spread: 0.8, v: 0.2, vy: 0.7, vyr: 0.4, life: 2.6, size: 0.3, grow: 0.7, c0: [0.62, 0.6, 0.6], c1: [0.8, 0.8, 0.82], a: 0.6 });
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
    s.material.color.set(mode === 'delete' ? 0xe5352b : 0x0969da);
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
    } else if (d.kind === 'pipe') {
      o = new THREE.Mesh(this.unitBox, new THREE.MeshLambertMaterial({ map: this.pipeMat.map, transparent: true, opacity: 0.75, depthWrite: false }));
      o.scale.set(0.42, 0.42, 0.42); o.userData.y = 0.5;
    } else if (d.kind === 'tank') {
      o = new THREE.Mesh(this.tankGeo, new THREE.MeshLambertMaterial({ map: this.tankMat(tier).map, transparent: true, opacity: 0.7, alphaTest: 0.5, depthWrite: false, side: THREE.DoubleSide }));
      o.userData.y = 0.49;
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
    const k = BT[tool.type].kind, col = k === 'cable' && ok ? TIER_COL[tool.tier] : k === 'pipe' && ok ? PIPE_COL[tool.tier] : ok ? GOOD : BAD;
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
    this.updateFluids();
    this.updateItems(alpha);
    this.ambientFx(dt);
    this.updateParticles(dt);
    const up = this.layer > 0;
    this.gridMat.opacity = up ? 0.3 : showGrid ? 0.2 : 0.11;
    this.grid.position.set(Math.round(this.cam.x) + 0.5, this.layer + 0.004, Math.round(this.cam.z) + 0.5);
    for (let i = 0; i < this.frosts.length; i++) {
      const f = this.frosts[i], z = i + 1;
      f.visible = z <= this.layer;
      if (!f.visible) continue;
      f.material.opacity = z === this.layer ? 0.62 : 0.3;
      f.position.set(this.grid.position.x, z + 0.002, this.grid.position.z);
    }
    this.r.render(this.scene, this.camera);
  }
}
