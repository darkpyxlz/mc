// Checks tools/setup.mjs against a pretend Roblox made from the documented formats. Nothing leaves this computer.
// node tests/setup.mjs
import { execFile } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const HOME = join(dirname(fileURLToPath(import.meta.url)), '..')
const KEY = 'test-key-that-must-never-be-printed'
const rojo = [process.env.ROJO, '/opt/rbxtools/bin/rojo'].find((file) => file && existsSync(file)) ?? 'rojo'
const folder = mkdtempSync(join(tmpdir(), 'setup-test-'))
const config = join(folder, 'Config.luau')
const original = readFileSync(join(HOME, 'src/ReplicatedStorage/Shared/Config.luau'), 'utf8').replace(/\bid = \d+/g, 'id = 0')

let checks = 0
let failed = 0
const check = (ok, what) => {
	checks++
	if (!ok) {
		failed++
		console.log('  FAIL', what)
	}
}

// Pretend Roblox ---------------------------------------------------------------------------------

const roblox = { next: 7001, passes: [], products: [], badges: [], assets: {}, log: [], slow: 0, free: 5, status: 0, operations: {} }
const server = createServer(async (request, response) => {
	const chunks = []
	for await (const chunk of request) chunks.push(chunk)
	const url = new URL(request.url, 'http://x')
	const path = url.pathname
	const answer = (status, value) => {
		response.writeHead(status, { 'content-type': 'application/json' })
		response.end(value === undefined ? '' : JSON.stringify(value))
	}
	const type = request.headers['content-type'] ?? ''
	const data = type.startsWith('multipart/form-data') ? await new Response(Buffer.concat(chunks), { headers: { 'content-type': type } }).formData() : null
	const json = type === 'application/json' ? JSON.parse(Buffer.concat(chunks).toString()) : null
	roblox.log.push({ method: request.method, path, query: url.searchParams, data, json })
	if (request.headers['x-api-key'] !== KEY) return answer(401, { message: 'Invalid API Key' })
	if (roblox.status) return answer(roblox.status, { message: 'no' })
	if (roblox.slow > 0) {
		roblox.slow--
		return answer(429, { message: 'Too many requests' })
	}
	const image = async (field) => {
		const file = data.get(field)
		if (!file) return false
		const bytes = Buffer.from(await file.arrayBuffer())
		return bytes.subarray(1, 4).toString() === 'PNG' && bytes.length < 5e6
	}
	const list = (rows, name, size = 5) => {
		const from = Number(url.searchParams.get('pageToken') ?? 0)
		return answer(200, { [name]: rows.slice(from, from + size), nextPageToken: from + size < rows.length ? String(from + size) : '' })
	}
	for (const [base, rows, name, id] of [
		['/game-passes/v1/universes/11/game-passes', roblox.passes, 'gamePasses', 'gamePassId'],
		['/developer-products/v2/universes/11/developer-products', roblox.products, 'developerProducts', 'productId'],
	]) {
		if (path === `${base}/creator` && request.method === 'GET') return list(rows, name)
		if (path === base && request.method === 'POST') {
			if (!data?.get('name')) return answer(400, { errorMessage: 'name' })
			const row = { [id]: roblox.next++, name: data.get('name'), description: data.get('description'), price: Number(data.get('price')), sale: data.get('isForSale'), icon: await image('imageFile') }
			rows.push(row)
			return answer(200, row)
		}
	}
	if (path === '/legacy-badges/v1/universes/11/badges' && request.method === 'POST') {
		if (roblox.free < 1) return answer(400, { errors: [{ code: 18, message: 'Expected badge cost is different from the actual badge cost.' }] })
		roblox.free--
		const row = { id: roblox.next++, name: data.get('name'), cost: data.get('expectedCost'), icon: await image('files'), from: data.get('paymentSourceType') }
		roblox.badges.push(row)
		return answer(200, row)
	}
	if (path === '/assets/v1/assets' || path === '/assets/v1/assets/22') {
		const wish = JSON.parse(data.get('request'))
		const id = `op-${roblox.next++}`
		const file = data.get('fileContent')
		const bytes = file ? Buffer.from(await file.arrayBuffer()) : null
		let result
		if (path.endsWith('/22')) {
			roblox.assets.place = { ...roblox.assets.place, ...wish, bytes: bytes ?? roblox.assets.place?.bytes }
			result = { path: 'assets/22', assetId: '22', revisionId: '3', isPublished: wish.published === true }
		} else {
			const number = String(roblox.next++)
			roblox.assets[number] = { ...wish, bytes }
			result = { path: `assets/${number}`, assetId: number, moderationResult: { moderationState: 'Reviewing' } }
		}
		roblox.operations[id] = { left: 2, result }
		return answer(200, { path: `operations/${id}` })
	}
	const operation = roblox.operations[path.replace('/assets/v1/operations/', '')]
	if (operation && request.method === 'GET') {
		operation.left--
		return answer(200, operation.left > 0 ? { path: path.slice(11), done: false } : { path: path.slice(11), done: true, response: operation.result })
	}
	if (path === '/cloud/v2/universes/11/places/22' && request.method === 'PATCH') {
		roblox.place = { ...json, mask: url.searchParams.get('updateMask') }
		return answer(200, json)
	}
	if (path === '/cloud/v2/universes/11' && request.method === 'PATCH') {
		roblox.game = { ...json, mask: url.searchParams.get('updateMask') }
		return answer(200, json)
	}
	answer(404, { message: 'not found' })
})
await new Promise((done) => server.listen(0, '127.0.0.1', done))

function run(words, env = {}) {
	const from = roblox.log.length
	return new Promise((done) =>
		execFile(
			process.execPath,
			[join(HOME, 'tools/setup.mjs'), ...words],
			{ env: { ...process.env, ROBLOX_API_BASE: `http://127.0.0.1:${server.address().port}`, ROBLOX_CONFIG: config, ROBLOX_API_KEY: KEY, ROBLOX_WAIT_SCALE: '0.005', ROJO: rojo, ...env } },
			(error, out, err) => {
				const text = out + err
				check(!text.includes(KEY), 'the key is never printed')
				done({ code: error?.code ?? 0, text, calls: roblox.log.slice(from) })
			},
		),
	)
}
const ids = (name) => {
	const text = readFileSync(config, 'utf8')
	const part = text.slice(text.indexOf(`Config.${name} = {`), text.indexOf('\n}', text.indexOf(`Config.${name} = {`)))
	return Object.fromEntries([...part.matchAll(/\n\t(\w+) = \{\s*id = (\d+)[\s\S]*?name = "([^"]+)"/g)].map((m) => [m[3], Number(m[2])]))
}
const GAME = ['--universe', '11', '--place', '22']

// Checks --------------------------------------------------------------------------------------------

writeFileSync(config, original)
let r = await run([...GAME, '--user', '33', 'shop', 'badges', 'settings', 'pictures', 'publish', '--dry'])
check(r.code === 0, `dry run works: ${r.text}`)
check(r.calls.every((c) => c.method === 'GET'), 'a dry run changes nothing on Roblox')
check(readFileSync(config, 'utf8') === original, 'a dry run changes nothing in Config')
r = await run([...GAME, 'shop', '--dry'], { ROBLOX_API_KEY: '' })
check(r.code === 0 && r.calls.length === 0 && r.text.includes('2x Credits'), 'a dry run works without a key')

r = await run([...GAME, 'shop'], { ROBLOX_API_KEY: '' })
check(r.code === 1 && r.text.includes('ROBLOX_API_KEY') && r.calls.length === 0, 'asks for a key')
r = await run([...GAME, 'shop'], { ROBLOX_API_KEY: 'wrong' })
check(r.code === 1 && r.text.includes('401'), 'explains a wrong key')
roblox.status = 403
r = await run([...GAME, 'shop'])
check(r.code === 1 && r.text.includes('permission'), 'explains a missing permission')
roblox.status = 0
r = await run(['shop'])
check(r.code === 1 && r.text.includes('--universe'), 'asks for the universe')
r = await run([...GAME, 'everything'])
check(r.code === 1 && r.text.includes('everything'), 'refuses unknown words')
check(readFileSync(config, 'utf8') === original && roblox.passes.length === 0, 'nothing happened so far')

// one pass exists already, and Roblox is busy at first
roblox.passes.push({ gamePassId: 555, name: 'Jetpack' })
roblox.slow = 2
r = await run([...GAME, 'shop'])
check(r.code === 0, `the shop step works: ${r.text}`)
check(roblox.passes.length === 7, `7 passes (${roblox.passes.length})`)
check(roblox.products.length === 10, `10 products (${roblox.products.length})`)
let passes = ids('passes')
let products = ids('products')
check(passes.Jetpack === 555, 'finds a pass that exists already')
for (const row of roblox.passes) check(passes[row.name] === row.gamePassId, `pass ID of ${row.name}`)
for (const row of roblox.products) check(products[row.name] === row.productId, `product ID of ${row.name}`)
for (const row of [...roblox.passes.slice(1), ...roblox.products]) check(row.icon && row.price > 0 && row.description && row.sale === 'true', `${row.name} has an icon, a price and a text`)
check(roblox.passes.find((p) => p.name === '2x Credits').price === 399, 'the price comes from Config')
check(readFileSync(config, 'utf8').replace(/\bid = \d+/g, 'id = 0') === original, 'only the IDs changed in Config')

let before = roblox.next
r = await run([...GAME, 'shop'])
check(r.code === 0 && roblox.next === before, 'running it again creates nothing')
// IDs lost from Config: they are found by name, over several pages
writeFileSync(config, original)
r = await run([...GAME, 'shop'])
check(r.code === 0 && roblox.next === before && JSON.stringify(ids('products')) === JSON.stringify(products), 'finds everything by name')

r = await run([...GAME, 'badges'])
check(r.code === 0 && roblox.badges.length === 5 && r.text.includes('tomorrow'), `stops after the 5 free badges: ${r.text}`)
roblox.free = 5
r = await run([...GAME, 'badges'])
check(r.code === 0 && roblox.badges.length === 10, 'makes five more badges the next day')
roblox.free = 5
r = await run([...GAME, 'badges'])
check(r.code === 0 && roblox.badges.length === 11, 'and the last one on the third day')
const badges = ids('badges')
for (const row of roblox.badges) check(badges[row.name] === row.id && row.cost === '0' && row.icon && row.from === '1', `badge ${row.name}`)

r = await run([...GAME, 'settings', '--private', '100'])
check(r.code === 0 && roblox.place.serverSize === 8 && roblox.place.mask === 'description,serverSize', 'saves the server size')
check(roblox.place.description.length > 200 && roblox.place.description.length <= 1000, `the description fits (${roblox.place.description.length})`)
check(roblox.game.privateServerPriceRobux === 100 && roblox.game.mask.includes('privateServerPriceRobux') && roblox.game.consoleEnabled === true, 'saves the devices and the price')
await run([...GAME, 'settings'])
check(!roblox.game.mask.includes('private'), 'leaves the private server price alone when not asked')

r = await run([...GAME, 'pictures'])
check(r.code === 1 && r.text.includes('--user'), 'asks who owns the pictures')
r = await run([...GAME, '--user', '33', 'pictures'])
check(r.code === 0, `the pictures step works: ${r.text}`)
const place = roblox.assets.place ?? {}
check(/^assets\/\d+$/.test(place.icon ?? ''), 'sets the icon')
check(place.previews?.length >= 3 && place.previews.every((p) => roblox.assets[p.asset.slice(7)] && p.altText.length > 10), 'sets the thumbnails with a text for each')
const picture = roblox.assets[place.icon?.slice(7)]
check(picture?.creationContext.creator.userId === '33' && picture.creationContext.expectedPrice === 0 && picture.creationContext.assetPrivacy === 'OpenUse', 'uploads as the user, for free')

r = await run([...GAME, 'publish'])
check(r.code === 0 && r.text.includes('published version 3'), `publishes: ${r.text}`)
check(roblox.assets.place?.published === true && roblox.assets.place.bytes?.subarray(0, 8).toString() === '<roblox!', 'sends a real place file')
r = await run([...GAME, 'publish'], { ROJO: '/nowhere/rojo' })
check(r.code === 1 && r.text.includes('Studio'), 'explains what to do without rojo')

server.close()
rmSync(folder, { recursive: true, force: true })
console.log(failed ? `setup: ${failed} of ${checks} checks failed` : `setup: ${checks} checks passed`)
process.exit(failed ? 1 : 0)
