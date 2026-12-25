// Draws a picture of what a player sees, from the file tests/engine/dump.luau writes.
// This is a stand-in for Roblox's renderer: shapes, colours, positions and the interface are
// the game's own, but materials, light and glow are only close to the real thing.
import * as THREE from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js'

const query = new URLSearchParams(location.search)
const data = await (await fetch(`/data/${query.get('data')}.json`)).json()
// empty Lua tables arrive as objects
for (const key of ['parts', 'particles', 'beams', 'lights', 'billboards', 'surfaces', 'outlines', 'trails', 'gui', 'people']) if (!Array.isArray(data[key])) data[key] = []
if (!Array.isArray(data.light.cc)) data.light.cc = []
const listOf = (v) => (Array.isArray(v) ? v : [])
const W = innerWidth, H = innerHeight, DPR = devicePixelRatio
await Promise.all(['20px Fredoka', '500 20px Body', '700 20px Body', '20px Emoji'].map((f) => document.fonts.load(f, 'A🚀').catch(() => {})))

const rgb = (c) => new THREE.Color().setRGB(c[0] / 255, c[1] / 255, c[2] / 255, THREE.SRGBColorSpace)
const matrixOf = (m, sx = 1, sy = 1, sz = 1) => new THREE.Matrix4().set(m[3] * sx, m[4] * sy, m[5] * sz, m[0], m[6] * sx, m[7] * sy, m[8] * sz, m[1], m[9] * sx, m[10] * sy, m[11] * sz, m[2], 0, 0, 0, 1)
const cameraMatrix = (m) => matrixOf(m)

// Shapes ------------------------------------------------------------------------------------
const wedge = () => {
	// the slope goes up from the front (-Z) to the back (+Z)
	const g = new THREE.BufferGeometry()
	const a = [-0.5, -0.5, -0.5], b = [0.5, -0.5, -0.5], c = [0.5, -0.5, 0.5], d = [-0.5, -0.5, 0.5], e = [-0.5, 0.5, 0.5], f = [0.5, 0.5, 0.5]
	const tri = [a, b, c, a, c, d, d, c, f, d, f, e, b, a, e, b, e, f, a, d, e, b, f, c]
	g.setAttribute('position', new THREE.Float32BufferAttribute(tri.flat(), 3))
	g.computeVertexNormals()
	return g
}
const SHAPES = {
	Block: new THREE.BoxGeometry(1, 1, 1),
	Ball: new THREE.SphereGeometry(0.5, 32, 20),
	Cylinder: new THREE.CylinderGeometry(0.5, 0.5, 1, 32).rotateZ(-Math.PI / 2),
	Wedge: wedge(),
}
SHAPES.CornerWedge = SHAPES.Wedge

// Materials ------------------------------------------------------------------------------------
const NOISE = `
float h3(vec3 p){ p=fract(p*0.3183099+.1); p*=17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float n3(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.0-2.0*f);
 return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbm(vec3 p){ return n3(p)*.5+n3(p*2.1)*.28+n3(p*4.3)*.15+n3(p*9.1)*.07; }`
const ROUGH = { Grass: [0.9, 0.55, 1.25], LeafyGrass: [0.9, 0.5, 1.3], Slate: [0.35, 0.6, 1.25], Rock: [0.3, 0.55, 1.3], Basalt: [0.4, 0.6, 1.35], Sandstone: [0.3, 0.7, 1.2], Sand: [0.7, 0.86, 1.1], Snow: [0.5, 0.92, 1.06], Glacier: [0.22, 0.7, 1.2], Ice: [0.2, 0.8, 1.15], Ground: [0.6, 0.6, 1.2], Concrete: [0.8, 0.85, 1.1], Limestone: [0.4, 0.8, 1.15], CrackedLava: [0.4, 0.4, 1.3] }
const materials = new Map()
function materialFor(name, transparency, reflect) {
	const key = `${name}|${transparency}|${reflect}`
	if (materials.has(key)) return materials.get(key)
	const opacity = 1 - transparency
	let m
	if (name === 'Neon') m = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.75, 1.75, 1.75) })
	else if (name === 'ForceField') m = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.1, 1.1, 1.1) })
	else {
		m = new THREE.MeshStandardMaterial({ roughness: 0.5, metalness: 0 })
		if (name === 'Metal' || name === 'Foil' || name === 'DiamondPlate') { m.metalness = 0.55; m.roughness = 0.38 }
		if (name === 'Glass') { m.roughness = 0.08; m.metalness = 0.1 }
		if (name === 'SmoothPlastic') { m.roughness = 0.42 }
		if (reflect) { m.metalness = Math.min(1, reflect); m.roughness = 0.15 }
		const rough = ROUGH[name]
		if (rough) {
			m.roughness = 0.95
			m.onBeforeCompile = (shader) => {
				shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt;').replace('#include <project_vertex>', '#include <project_vertex>\n{ vec4 q=vec4(transformed,1.0);\n#ifdef USE_INSTANCING\nq=instanceMatrix*q;\n#endif\nvAt=(modelMatrix*q).xyz; }')
				shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vAt;\n${NOISE}`).replace('#include <color_fragment>', `#include <color_fragment>\n diffuseColor.rgb *= mix(${rough[1].toFixed(2)},${rough[2].toFixed(2)},fbm(vAt*${rough[0].toFixed(2)}));`)
			}
			m.customProgramCacheKey = () => 'rough' + rough.join()
		}
	}
	if (name === 'ForceField') { m.transparent = true; m.opacity = 0.28; m.depthWrite = false; m.blending = THREE.AdditiveBlending; m.side = THREE.DoubleSide } else if (opacity < 0.99) { m.transparent = true; m.opacity = opacity; m.depthWrite = false }
	materials.set(key, m)
	return m
}

function addParts(scene, parts, shadows) {
	const groups = new Map()
	for (const p of parts) {
		const key = [p[0], p[6], Math.round(p[7] * 25) / 25, p[8], p[9]].join('|')
		if (!groups.has(key)) groups.set(key, [])
		groups.get(key).push(p)
	}
	for (const list of groups.values()) {
		const [shape, , , , , , material, , cast, reflect] = list[0]
		const t = Math.round(list[0][7] * 25) / 25
		const mesh = new THREE.InstancedMesh(SHAPES[shape] || SHAPES.Block, materialFor(material, t, reflect), list.length)
		list.forEach((p, i) => {
			let [, sx, sy, sz] = p
			if (shape === 'Ball') sx = sy = sz = Math.min(sx, sy, sz)
			if (shape === 'Cylinder') sy = sz = Math.min(sy, sz)
			mesh.setMatrixAt(i, matrixOf(p[4], sx, sy, sz))
			mesh.setColorAt(i, rgb(p[5]))
		})
		const solid = material !== 'Neon' && material !== 'ForceField' && t < 0.3
		mesh.castShadow = shadows && cast && solid
		mesh.receiveShadow = shadows && material !== 'Neon'
		mesh.frustumCulled = false
		scene.add(mesh)
	}
}

// Sprites: particles and beams --------------------------------------------------------------------
const loader = new THREE.TextureLoader()
const images = new Map()
async function image(url) {
	if (!images.has(url)) {
		images.set(url, (async () => {
			const name = url.replace(/^rbxasset:\/\/textures\//, '').replace(/\.dds$/, '.png')
			try {
				const texture = await loader.loadAsync('/tex/' + name)
				texture.wrapS = texture.wrapT = THREE.RepeatWrapping
				return texture
			} catch {
				// a soft dot
				const c = document.createElement('canvas'); c.width = c.height = 64
				const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32)
				r.addColorStop(0, '#fff'); r.addColorStop(0.4, 'rgba(255,255,255,.55)'); r.addColorStop(1, 'rgba(255,255,255,0)')
				g.fillStyle = r; g.fillRect(0, 0, 64, 64)
				const texture = new THREE.CanvasTexture(c)
				texture.wrapS = texture.wrapT = THREE.RepeatWrapping
				return texture
			}
		})())
	}
	return images.get(url)
}
const spriteMaterial = (texture) => new THREE.ShaderMaterial({
	uniforms: { map: { value: texture } }, transparent: true, depthWrite: false, side: THREE.DoubleSide,
	blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor,
	vertexShader: 'attribute vec4 tint; attribute float glow; varying vec4 vT; varying vec2 vU; varying float vG; void main(){ vT=tint; vU=uv; vG=glow; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.0); }',
	fragmentShader: 'uniform sampler2D map; varying vec4 vT; varying vec2 vU; varying float vG; void main(){ vec4 t=texture2D(map,vU); float a=t.a*vT.a; vec3 c=t.rgb*vT.rgb*a*mix(1.0,1.25,vG); gl_FragColor=vec4(c,a*(1.0-vG)); }',
})
class Quads {
	constructor() { this.p = []; this.u = []; this.c = []; this.g = []; this.i = [] }
	quad(points, uvs, tints, glow) {
		const n = this.p.length / 3
		points.forEach((q) => this.p.push(q.x, q.y, q.z))
		uvs.forEach((q) => this.u.push(q[0], q[1]))
		tints.forEach((q) => this.c.push(...q))
		this.g.push(glow, glow, glow, glow)
		this.i.push(n, n + 1, n + 2, n, n + 2, n + 3)
	}
	mesh(texture) {
		const g = new THREE.BufferGeometry()
		g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3))
		g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2))
		g.setAttribute('tint', new THREE.Float32BufferAttribute(this.c, 4))
		g.setAttribute('glow', new THREE.Float32BufferAttribute(this.g, 1))
		g.setIndex(this.i)
		const m = new THREE.Mesh(g, spriteMaterial(texture))
		m.frustumCulled = false
		return m
	}
}
const linear = (c, bright = 1) => { const q = rgb(c); return [q.r * bright, q.g * bright, q.b * bright] }

async function addParticles(scene, camera, particles) {
	const right = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0), up = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 1)
	const eye = camera.position, groups = new Map()
	const sorted = particles.map((p) => ({ p, d: eye.distanceToSquared(new THREE.Vector3(p[1], p[2], p[3])) })).sort((a, b) => b.d - a.d)
	for (const { p } of sorted) {
		if (!groups.has(p[0])) groups.set(p[0], new Quads())
		const at = new THREE.Vector3(p[1], p[2], p[3]), a = p[5] * Math.PI / 180, s = p[4] / 2
		const x = right.clone().multiplyScalar(Math.cos(a)).addScaledVector(up, Math.sin(a)).multiplyScalar(s), y = up.clone().multiplyScalar(Math.cos(a)).addScaledVector(right, -Math.sin(a)).multiplyScalar(s)
		const tint = [...linear([p[6], p[7], p[8]], p[11] || 1), p[9]]
		groups.get(p[0]).quad([at.clone().sub(x).sub(y), at.clone().add(x).sub(y), at.clone().add(x).add(y), at.clone().sub(x).add(y)], [[0, 0], [1, 0], [1, 1], [0, 1]], [tint, tint, tint, tint], p[10])
	}
	for (const [url, quads] of groups) scene.add(quads.mesh(await image(url)))
}

async function addBeams(scene, camera, beams) {
	for (const b of beams) {
		const A = matrixOf(b.a), B = matrixOf(b.b)
		const p0 = new THREE.Vector3().setFromMatrixPosition(A), p3 = new THREE.Vector3().setFromMatrixPosition(B)
		const p1 = p0.clone().addScaledVector(new THREE.Vector3().setFromMatrixColumn(A, 0), b.c0), p2 = p3.clone().addScaledVector(new THREE.Vector3().setFromMatrixColumn(B, 0), -b.c1)
		const curve = new THREE.CubicBezierCurve3(p0, p1, p2, p3), n = Math.max(1, b.n, b.c0 || b.c1 ? 10 : 1), quads = new Quads()
		const length = Math.max(0.01, curve.getLength()), repeat = b.mode === 'Stretch' ? b.len : length / Math.max(0.01, b.len)
		const steps = Math.max(n, 10), sides = []
		for (let i = 0; i <= steps; i++) {
			const k = i / steps, at = curve.getPoint(k), dir = curve.getTangent(k), look = camera.position.clone().sub(at).normalize()
			const side = dir.clone().cross(look).normalize().multiplyScalar((b.w0 + (b.w1 - b.w0) * k) / 2)
			at.addScaledVector(look, b.z)
			const j = Math.min(9, Math.floor(k * 10)), f = k * 10 - j
			const mix = (a, c) => a + (c - a) * f
			const c0 = linear(b.c[j], b.bright), c1 = linear(b.c[j + 1], b.bright)
			sides.push([at.clone().add(side), at.clone().sub(side), k * repeat + b.off / Math.max(0.01, b.len), [mix(c0[0], c1[0]), mix(c0[1], c1[1]), mix(c0[2], c1[2]), mix(b.t[j], b.t[j + 1])]])
		}
		for (let i = 0; i < steps; i++) {
			const [a0, a1, u0, t0] = sides[i], [b0, b1, u1, t1] = sides[i + 1]
			quads.quad([a0, a1, b1, b0], [[u0, 0], [u0, 1], [u1, 1], [u1, 0]], [t0, t0, t1, t1], b.glow)
		}
		const texture = b.tex ? await image(b.tex) : white()
		scene.add(quads.mesh(texture))
	}
}
let whiteTexture
function white() {
	if (!whiteTexture) { whiteTexture = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); whiteTexture.needsUpdate = true }
	return whiteTexture
}

// Interface painter -------------------------------------------------------------------------------------
const css = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`
function shapeOf(ctx, x, y, w, h, r) {
	ctx.beginPath()
	ctx.roundRect(x, y, Math.max(0, w), Math.max(0, h), Math.max(0, Math.min(r, w / 2, h / 2)))
}
function fillOf(ctx, color, alpha, g, x, y, w, h) {
	if (!g) return css(color, alpha)
	const a = g.rot * Math.PI / 180, cx = x + w / 2, cy = y + h / 2
	const len = Math.abs(w / 2 * Math.cos(a)) + Math.abs(h / 2 * Math.sin(a))
	const fill = ctx.createLinearGradient(cx - Math.cos(a) * len, cy - Math.sin(a) * len, cx + Math.cos(a) * len, cy + Math.sin(a) * len)
	const stops = [...new Set([...g.c.map((k) => k[0]), ...g.a.map((k) => k[0])])].sort((p, q) => p - q)
	const value = (keys, t, f) => { let i = 0; while (i < keys.length - 1 && keys[i + 1][0] < t) i++; const p = keys[i], q = keys[Math.min(i + 1, keys.length - 1)]; const k = q[0] > p[0] ? Math.min(1, Math.max(0, (t - p[0]) / (q[0] - p[0]))) : 0; return f(p[1], q[1], k) }
	for (const t of stops) {
		const c = value(g.c, t, (p, q, k) => p.map((v, i) => v + (q[i] - v) * k)), al = value(g.a, t, (p, q, k) => p + (q - p) * k)
		fill.addColorStop(Math.min(1, Math.max(0, t)), css(c.map((v, i) => Math.round(v * color[i] / 255)), alpha * al))
	}
	return fill
}
const FONT = { FredokaOne: ['', 'Fredoka', 0.974, 0.236], GothamMedium: ['500', 'Body', 0.96, 0.24], Gotham: ['500', 'Body', 0.96, 0.24], GothamBold: ['700', 'Body', 0.96, 0.24], GothamBlack: ['700', 'Body', 0.96, 0.24] }
function paint(ctx, node) {
	const { x, y, w, h } = node, r = node.r || 0
	ctx.save()
	if (node.o !== undefined) ctx.globalAlpha *= node.o
	if (node.rot) { ctx.translate(x + w / 2, y + h / 2); ctx.rotate(node.rot * Math.PI / 180); ctx.translate(-x - w / 2, -y - h / 2) }
	if (node.ba) { shapeOf(ctx, x, y, w, h, r); ctx.fillStyle = fillOf(ctx, node.bg, node.ba, node.g, x, y, w, h); ctx.fill() }
	if (node.img && node.img[0]) {
		const picture = pictures.get(node.img[0])
		if (picture) { ctx.save(); shapeOf(ctx, x, y, w, h, r); ctx.clip(); ctx.globalAlpha *= node.img[2]; ctx.drawImage(picture, x, y, w, h); ctx.restore() }
	}
	if (node.vp) {
		const canvas = viewport(node.vp, w, h)
		ctx.save(); ctx.globalAlpha *= node.vp.a; ctx.drawImage(canvas, x, y, w, h); ctx.restore()
	}
	if (node.s && node.s.a > 0) {
		const t = node.s.w
		shapeOf(ctx, x - t / 2, y - t / 2, w + t, h + t, r ? r + t / 2 : 0)
		ctx.lineWidth = t; ctx.strokeStyle = fillOf(ctx, node.s.c, node.s.a, node.s.g, x, y, w, h); ctx.stroke()
	}
	if (node.t && node.t.a > 0) {
		const t = node.t, [weight, family, up, down] = FONT[t.f] || FONT.GothamMedium, em = t.size / (up + down)
		ctx.font = `${weight} ${em}px ${family}, Emoji`
		ctx.textBaseline = 'alphabetic'
		ctx.textAlign = { Left: 'left', Center: 'center', Right: 'right' }[t.ax]
		const tx = t.ax === 'Left' ? t.x : t.ax === 'Right' ? t.x + t.w : t.x + t.w / 2, high = t.l.length * t.size
		let ty = t.ay === 'Top' ? t.y : t.ay === 'Bottom' ? t.y + t.h - high : t.y + (t.h - high) / 2
		if (t.cut) { ctx.save(); ctx.beginPath(); ctx.rect(t.x, t.y - 4, t.w, t.h + 8); ctx.clip() }
		for (const line of t.l) {
			const base = ty + up * em
			if (node.ts && node.ts.a > 0) { ctx.lineJoin = 'round'; ctx.lineWidth = node.ts.w * 2; ctx.strokeStyle = fillOf(ctx, node.ts.c, node.ts.a * t.a, node.ts.g, x, y, w, h); ctx.strokeText(line, tx, base) }
			ctx.fillStyle = fillOf(ctx, t.c, t.a, node.ba ? null : node.g, x, y, w, h); ctx.fillText(line, tx, base)
			ty += t.size
		}
		if (t.cut) ctx.restore()
	}
	// only a CanvasGroup (node.o) cuts its content to round corners
	if (node.clip) { if (node.o !== undefined) shapeOf(ctx, x, y, w, h, r); else { ctx.beginPath(); ctx.rect(x, y, w, h) } ctx.clip() }
	for (const child of listOf(node.k)) paint(ctx, child)
	if (node.bar) {
		const [from, part, wide, color] = node.bar
		ctx.fillStyle = css(color); shapeOf(ctx, x + w - wide, y + from * h, wide, part * h, wide / 2); ctx.fill()
	}
	ctx.restore()
}
const pictures = new Map()
async function loadPictures(nodes) {
	for (const node of listOf(nodes)) {
		if (node.img && node.img[0] && !pictures.has(node.img[0])) {
			const texture = await image(node.img[0]); pictures.set(node.img[0], texture.image)
		}
		await loadPictures(node.k)
	}
}

// Small 3D pictures inside the interface
let small
function viewport(vp, w, h) {
	small ||= new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true })
	small.setPixelRatio(DPR * 1.5); small.setSize(Math.max(1, w), Math.max(1, h)); small.setClearColor(0, 0)
	const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(vp.fov, w / h, 0.05, 500)
	camera.matrixAutoUpdate = false; camera.matrix.copy(cameraMatrix(vp.cam)); camera.matrixWorldNeedsUpdate = true
	scene.add(new THREE.AmbientLight(rgb(vp.ambient), 2.2))
	const sun = new THREE.DirectionalLight(rgb(vp.light), 2.6); sun.position.set(-vp.dir[0], -vp.dir[1], -vp.dir[2]).multiplyScalar(10); scene.add(sun)
	addParts(scene, listOf(vp.parts), false)
	small.render(scene, camera)
	const copy = document.createElement('canvas'); copy.width = small.domElement.width; copy.height = small.domElement.height
	copy.getContext('2d').drawImage(small.domElement, 0, 0)
	return copy
}

// The world -------------------------------------------------------------------------------------------------
const light = data.light, air = light.air || { color: [200, 220, 255], decay: [100, 120, 160], density: 0.3, haze: 1, start: 0, glare: 0 }
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true })
renderer.setPixelRatio(DPR); renderer.setSize(W, H)
renderer.shadowMap.enabled = light.shadows; renderer.shadowMap.type = THREE.PCFShadowMap
document.body.appendChild(renderer.domElement)

const scene = new THREE.Scene()
const camera = new THREE.PerspectiveCamera(data.fov, W / H, 0.5, 9000)
camera.matrixAutoUpdate = false; camera.matrix.copy(cameraMatrix(data.cam)); camera.matrixWorldNeedsUpdate = true
camera.updateMatrixWorld(true); camera.position.setFromMatrixPosition(camera.matrix)

// haze grows after the start distance
const thick = air.density * 0.0011
THREE.ShaderChunk.fog_pars_fragment = '#ifdef USE_FOG\nuniform vec3 fogColor; varying float vFogDepth; uniform float fogNear; uniform float fogFar;\n#endif'
THREE.ShaderChunk.fog_fragment = `#ifdef USE_FOG\n gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, (1.0-exp(-${thick.toFixed(6)}*max(0.0,vFogDepth-${(air.start || 0).toFixed(1)})))*${Math.min(1, 0.75 + air.haze * 0.1).toFixed(3)});\n#endif`
const clock = light.ClockTime, sunAngle = (clock - 6) / 12 * Math.PI
const sunDir = new THREE.Vector3(Math.cos(sunAngle) * 0.9, Math.sin(sunAngle), 0.42).normalize()
const day = THREE.MathUtils.smoothstep(sunDir.y, -0.12, 0.3), dusk = Math.max(0, 1 - Math.abs(sunDir.y) / 0.42)
const airColor = rgb(air.color), night = new THREE.Color(0x070a20)
const horizon = airColor.clone().lerp(new THREE.Color(0xffb070), dusk * 0.25).multiplyScalar(0.25 + day * 0.75).lerp(night, (1 - day) * 0.35)
scene.fog = new THREE.Fog(horizon.clone(), 1, 1e6)
const sky = new THREE.Mesh(new THREE.SphereGeometry(7000, 48, 24), new THREE.ShaderMaterial({
	side: THREE.BackSide, depthWrite: false, fog: false,
	uniforms: {
		low: { value: horizon }, high: { value: new THREE.Color(0x2a6fd0).lerp(rgb(air.decay), 0.45).multiplyScalar(0.12 + day * 0.88).lerp(night, 1 - day) },
		sun: { value: sunDir }, sunColor: { value: rgb(air.color).lerp(new THREE.Color(1, 0.95, 0.8), 0.6) }, stars: { value: 1 - day }, day: { value: day },
		cover: { value: light.clouds ? light.clouds[0] : 0 }, thick: { value: light.clouds ? light.clouds[1] : 0 }, cloud: { value: light.clouds ? rgb(light.clouds[2]).multiplyScalar(0.3 + day * 0.7) : new THREE.Color(1, 1, 1) },
	},
	vertexShader: 'varying vec3 vD; void main(){ vD=normalize(position); vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.0); gl_Position=p.xyww; }',
	fragmentShader: `uniform vec3 low,high,sun,sunColor,cloud; uniform float stars,day,cover,thick; varying vec3 vD; ${NOISE}
	void main(){ vec3 d=normalize(vD); float up=max(d.y,0.0); vec3 c=mix(low,high,pow(smoothstep(0.0,0.75,up),0.62));
	float s=max(dot(d,sun),0.0); c+=sunColor*(pow(s,900.0)*6.0*day+pow(s,24.0)*0.22*day);
	vec3 cell=floor(d*190.0); float star=step(0.9965,h3(cell+7.0)); vec3 f=fract(d*190.0)-0.5; c+=star*stars*smoothstep(0.35,0.0,length(f))*vec3(1.0,0.95,1.0)*2.0*smoothstep(0.02,0.2,d.y);
	if(d.y>0.015){ vec3 q=d/(d.y+0.09)*1.7; float n=fbm(vec3(q.x,1.7,q.z)*1.1)*1.05; float a=smoothstep(1.0-cover*0.92,1.12-cover*0.55,n+0.28)*smoothstep(0.015,0.2,d.y)*(0.35+thick*0.9); c=mix(c,cloud*(0.75+0.35*n),clamp(a,0.0,0.9)); }
	gl_FragColor=vec4(c,1.0); }`,
}))
sky.renderOrder = -10; sky.frustumCulled = false
scene.add(sky)

const around = new THREE.PMREMGenerator(renderer)
const skyScene = new THREE.Scene(); skyScene.add(sky.clone()); scene.environment = around.fromScene(skyScene, 0, 1, 20000).texture
scene.environmentIntensity = 0.42
const ambient = rgb(light.OutdoorAmbient).lerp(rgb(light.Ambient), 0.35)
scene.add(new THREE.HemisphereLight(ambient.clone().lerp(airColor, 0.2), ambient.clone().multiplyScalar(0.55), 1.25))
const sun = new THREE.DirectionalLight(new THREE.Color(1, 0.96, 0.88).lerp(rgb(air.color), 0.3), light.Brightness * (day > 0.05 ? 1.05 : 0.45))
const focus = camera.position.clone().add(new THREE.Vector3(0, 0, -1).applyMatrix4(new THREE.Matrix4().extractRotation(camera.matrix)).multiplyScalar(110)); focus.y = Math.min(focus.y, 220)
const shine = day > 0.05 ? sunDir : new THREE.Vector3(-0.35, 0.8, 0.45).normalize()
sun.position.copy(focus).addScaledVector(shine, 600); sun.target.position.copy(focus); scene.add(sun, sun.target)
sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.6
Object.assign(sun.shadow.camera, { left: -230, right: 230, top: 230, bottom: -230, near: 10, far: 1500 })

addParts(scene, data.parts, true)
// people: a simple figure in work clothes
for (const [cf, id, hidden] of data.people || []) {
	if (hidden > 0.9) continue
	const base = matrixOf(cf), parts = []
	const add = (shape, sx, sy, sz, x, y, z, color, material = 'SmoothPlastic') => {
		const e = base.clone().multiply(new THREE.Matrix4().makeTranslation(x, y, z)).elements
		parts.push([shape, sx, sy, sz, [e[12], e[13], e[14], e[0], e[4], e[8], e[1], e[5], e[9], e[2], e[6], e[10]], color, material, 0, true, 0])
	}
	const suit = [[255, 138, 61], [61, 155, 255], [143, 123, 255], [53, 214, 127]][id % 4]
	add('Block', 2, 2, 1, 0, 0, 0, suit); add('Block', 1, 2, 1, -1.5, 0, 0, [255, 205, 160]); add('Block', 1, 2, 1, 1.5, 0, 0, [255, 205, 160])
	add('Block', 0.96, 2, 1, -0.5, -2, 0, [45, 58, 110]); add('Block', 0.96, 2, 1, 0.5, -2, 0, [45, 58, 110])
	add('Block', 1.2, 1.15, 1.2, 0, 1.65, 0, [255, 205, 160]); add('Cylinder', 0.35, 1.6, 1.6, 0, 2.2, 0, [255, 216, 74])
	parts[parts.length - 1][4] = (() => { const e = base.clone().multiply(new THREE.Matrix4().makeTranslation(0, 2.25, 0)).multiply(new THREE.Matrix4().makeRotationZ(Math.PI / 2)).elements; return [e[12], e[13], e[14], e[0], e[4], e[8], e[1], e[5], e[9], e[2], e[6], e[10]] })()
	add('Block', 2.05, 0.3, 1.05, 0, -0.3, 0, [255, 255, 255])
	addParts(scene, parts, true)
}
// the brightest lights near the camera
const near = (data.lights || []).map((l) => ({ l, d: camera.position.distanceTo(new THREE.Vector3(l[0], l[1], l[2])) / (l[3] * l[4]) })).sort((a, b) => a.d - b.d).slice(0, 18)
for (const { l } of near) {
	const p = new THREE.PointLight(rgb(l[5]), l[4] * l[3] * 0.24, l[3], 1); p.position.set(l[0], l[1], l[2]); scene.add(p)
}
// signs
for (const s of data.surfaces || []) {
	const c = document.createElement('canvas'), k = Math.min(1, 1600 / s.w); c.width = s.w * k; c.height = s.h * k
	const g = c.getContext('2d'); g.scale(k, k); await loadPictures(s.k); for (const node of listOf(s.k)) paint(g, node)
	const texture = new THREE.CanvasTexture(c); texture.colorSpace = THREE.SRGBColorSpace; texture.anisotropy = 8
	const side = s.face === 'Left' || s.face === 'Right'
	const mesh = new THREE.Mesh(new THREE.PlaneGeometry(side ? s.size[2] : s.size[0], s.size[1]), new THREE.MeshBasicMaterial({ map: texture, transparent: true, color: new THREE.Color(s.bright, s.bright, s.bright) }))
	const turn = { Front: Math.PI, Back: 0, Right: Math.PI / 2, Left: -Math.PI / 2 }[s.face] ?? 0
	mesh.matrixAutoUpdate = false
	const out = side ? s.size[0] / 2 : s.size[2] / 2
	mesh.matrix.copy(matrixOf(s.cf)).multiply(new THREE.Matrix4().makeRotationY(turn)).multiply(new THREE.Matrix4().makeTranslation(0, 0, out + 0.05)); scene.add(mesh)
}
await addBeams(scene, camera, data.beams)
await addParticles(scene, camera, data.particles)
// outlines
for (const o of data.outlines || []) {
	if (o.parts) {
		for (const p of listOf(o.parts)) {
			const m = new THREE.Mesh(SHAPES[p[0]] || SHAPES.Block, new THREE.MeshBasicMaterial({ color: rgb(o.fill), transparent: true, opacity: o.fa, depthTest: false, depthWrite: false }))
			m.matrixAutoUpdate = false; m.matrix.copy(matrixOf(p[4], p[1], p[2], p[3])); m.renderOrder = 5; scene.add(m)
			const e = new THREE.LineSegments(new THREE.EdgesGeometry(SHAPES[p[0]] || SHAPES.Block, 40), new THREE.LineBasicMaterial({ color: rgb(o.line), transparent: true, opacity: o.la * 0.5, depthTest: false }))
			e.matrixAutoUpdate = false; e.matrix.copy(m.matrix); e.renderOrder = 6; scene.add(e)
		}
	} else {
		const e = new THREE.LineSegments(new THREE.EdgesGeometry(SHAPES.Block), new THREE.LineBasicMaterial({ color: rgb(o.line) }))
		e.matrixAutoUpdate = false; e.matrix.copy(matrixOf(o.box[0], o.box[1], o.box[2], o.box[3])); scene.add(e)
	}
}

const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(W * DPR, H * DPR, { type: THREE.HalfFloatType, samples: 4 }))
composer.addPass(new RenderPass(scene, camera))
const bloom = light.bloom || [0.6, 24, 1]
composer.addPass(new UnrealBloomPass(new THREE.Vector2(W, H), bloom[0] * 0.62, 0.55, Math.max(0.85, bloom[2] * 0.78)))
const look = { t: new THREE.Vector3(1, 1, 1), c: 0, s: 0, b: 0 }
for (const c of light.cc) { look.t.multiply(new THREE.Vector3(c.tint[0] / 255, c.tint[1] / 255, c.tint[2] / 255)); look.c += c.contrast; look.s += c.saturation; look.b += c.brightness }
composer.addPass(new ShaderPass({
	uniforms: { tDiffuse: { value: null }, tint: { value: look.t }, k: { value: new THREE.Vector4(look.c, look.s, look.b, 2 ** light.Exposure) } },
	vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.0,1.0); }',
	fragmentShader: `uniform sampler2D tDiffuse; uniform vec3 tint; uniform vec4 k; varying vec2 vUv;
	vec3 aces(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14),0.0,1.0); }
	void main(){ vec3 c=texture2D(tDiffuse,vUv).rgb*k.w*0.86; c=aces(c); c=pow(c,vec3(1.0/2.2)); c*=tint; c+=k.z; c=(c-0.5)*(1.0+k.x)+0.5; float g=dot(c,vec3(0.299,0.587,0.114)); c=mix(vec3(g),c,1.0+k.y); gl_FragColor=vec4(clamp(c,0.0,1.0),1.0); }`,
}))
composer.render()
if (light.blur > 1) renderer.domElement.style.filter = `blur(${light.blur * 0.4}px)`

// signs in the air, then the interface ------------------------------------------------------------------------------
const over = document.createElement('canvas'); over.width = W * DPR; over.height = H * DPR; over.style.width = W + 'px'; over.style.height = H + 'px'
document.body.appendChild(over)
const ctx = over.getContext('2d'); ctx.scale(DPR * W / data.view[0], DPR * H / data.view[1])
if (!query.get('clean')) {
	const ray = new THREE.Raycaster()
	const solids = scene.children.filter((m) => m.isInstancedMesh && !m.material.transparent)
	for (const b of (data.billboards || []).sort((p, q) => q.d - p.d)) {
		const at = new THREE.Vector3(...b.p), dir = at.clone().sub(camera.position), far = dir.length()
		if (!b.top) {
			ray.set(camera.position, dir.normalize()); ray.far = far - 1.5
			if (ray.intersectObjects(solids, false).length) continue
		}
		await loadPictures(b.k); for (const node of listOf(b.k)) paint(ctx, node)
	}
	for (const g of data.gui) { await loadPictures(g.k); for (const node of listOf(g.k)) paint(ctx, node) }
}
window.ready = 'done'
