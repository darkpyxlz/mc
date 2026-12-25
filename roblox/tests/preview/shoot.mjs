// Turns the files from tests/preview.luau into pictures.
// node tests/preview/shoot.mjs <folder> [names] [--scale 2] [--fonts folder] [--textures folder] [--clean] [--size 1920x1080]
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const { chromium } = require('playwright')

const args = process.argv.slice(2)
const option = (name, value) => { const i = args.indexOf('--' + name); if (i < 0) return value; return args.splice(i, 2)[1] }
const flag = (name) => { const i = args.indexOf('--' + name); if (i < 0) return false; args.splice(i, 1); return true }
const scale = Number(option('scale', 1)), fonts = option('fonts', ''), textures = option('textures', ''), size = option('size', ''), clean = flag('clean')
const folder = path.resolve(args[0]), here = path.dirname(new URL(import.meta.url).pathname)
const names = args[1] ? args[1].split(',') : fs.readdirSync(folder).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5))
const roots = { page: here, three: path.join(here, '../../../node_modules/three'), data: folder, fonts, tex: textures }
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.ttf': 'font/ttf', '.otf': 'font/otf' }
const server = http.createServer((request, response) => {
	const [, root, ...rest] = decodeURIComponent(new URL(request.url, 'http://x').pathname).split('/')
	const file = roots[root] && path.join(roots[root], ...rest)
	if (!file || !file.startsWith(path.resolve(roots[root])) || !fs.existsSync(file)) { response.writeHead(404); return response.end() }
	response.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' })
	fs.createReadStream(file).pipe(response)
})
await new Promise((done) => server.listen(0, '127.0.0.1', done))
const at = `http://127.0.0.1:${server.address().port}`
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
for (const name of names) {
	const view = size ? size.split('x').map(Number) : JSON.parse(fs.readFileSync(path.join(folder, name + '.json'), 'utf8')).view
	const page = await browser.newPage({ viewport: { width: view[0], height: view[1] }, deviceScaleFactor: scale })
	page.on('console', (m) => { if (m.type() !== 'log' && !/GPU stall|404/.test(m.text())) console.log(name, m.type(), m.text().slice(0, 600)) })
	let failed
	const broken = new Promise((done) => { failed = done })
	page.on('pageerror', (e) => { console.log(name, 'ERROR', (e.stack || e.message).slice(0, 900)); failed() })
	await page.goto(`${at}/page/page.html?data=${encodeURIComponent(name)}${clean ? '&clean=1' : ''}`)
	const ready = page.waitForFunction('window.ready', null, { timeout: 60000 }).catch((e) => console.log(name, 'not ready:', e.message.split('\n')[0]))
	await Promise.race([ready, broken])
	await page.screenshot({ path: path.join(folder, name + '.png') })
	await page.close()
}
await browser.close()
server.close()
