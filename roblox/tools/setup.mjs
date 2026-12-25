#!/usr/bin/env node
// Sets up your game on Roblox with your own Open Cloud API key. Optional: SETUP.md explains how to do the same by hand.
//
//   ROBLOX_API_KEY=... node tools/setup.mjs --universe 123 --place 456 --user 789 shop settings pictures publish
//
// Steps (choose any):
//   shop      creates the passes and products that do not exist yet, with name, price, text and icon
//   badges    creates the badges that do not exist yet (5 a day are free; it stops before anything costs Robux)
//   settings  sets the description, 8 players per server and the devices   (--private 100 sets the private server price)
//   pictures  uploads the game icon and the thumbnails                     (needs --user, or --group for a group's game)
//   publish   builds the place with your IDs and publishes it              (needs rojo, https://rojo.space)
//
// Options: --dry shows what would happen and changes nothing
//
// It never spends Robux, never makes the game public, and never saves your key. New IDs are written into
// src/ReplicatedStorage/Shared/Config.luau straight away, so it is safe to run again.

import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const HOME = join(dirname(fileURLToPath(import.meta.url)), '..')
const CONFIG = process.env.ROBLOX_CONFIG || join(HOME, 'src/ReplicatedStorage/Shared/Config.luau')
const BASE = (process.env.ROBLOX_API_BASE || 'https://apis.roblox.com').replace(/\/$/, '')
const STEPS = ['shop', 'badges', 'settings', 'pictures', 'publish']

class Stop extends Error {}
const stop = (message) => {
	throw new Stop(message)
}
const wait = (ms) => new Promise((done) => setTimeout(done, ms * Number(process.env.ROBLOX_WAIT_SCALE ?? 1))) // the test waits less

// What to do -----------------------------------------------------------------------------------

const options = {}
const steps = []
const args = process.argv.slice(2)
for (let i = 0; i < args.length; i++) {
	const word = args[i]
	if (word === '--dry') options.dry = true
	else if (['--universe', '--place', '--user', '--group', '--private'].includes(word)) {
		const value = args[++i]
		if (!/^\d+$/.test(value ?? '')) stopNow(`${word} needs a number.`)
		options[word.slice(2)] = value
	} else if (STEPS.includes(word)) steps.push(word)
	else stopNow(`I do not know "${word}". Steps: ${STEPS.join(', ')}.`)
}
function stopNow(message) {
	console.error(message)
	process.exit(1)
}

// Roblox ---------------------------------------------------------------------------------------

const key = process.env.ROBLOX_API_KEY
const HELP = {
	401: 'The key was not accepted. Check that you copied all of it and that it has not expired.',
	403: 'The key is not allowed to do this. Add the permission from SETUP.md for this game.',
	404: 'Roblox cannot find that game. Check the universe and place IDs.',
}

async function call(method, path, body, headers = {}) {
	for (let attempt = 1; ; attempt++) {
		const answer = await fetch(`${BASE}${path}`, { method, body, headers: { 'x-api-key': key, ...headers }, signal: AbortSignal.timeout(120000) }).catch((problem) =>
			stop(`${method} ${path}: no answer (${problem.cause?.code ?? problem.message}). Nothing is retried on its own, because it may have worked: check your dashboard first.`),
		)
		const text = await answer.text()
		// "too many requests" means nothing was done, so asking again is safe
		if (answer.status === 429 && attempt < 6) {
			await wait(1000 * 2 ** (attempt - 1))
			continue
		}
		if (!answer.ok) {
			const problem = new Stop(`${method} ${path}: ${answer.status}. ${HELP[answer.status] ?? ''} Roblox says: ${text.slice(0, 400)}`)
			problem.status = answer.status
			problem.text = text
			throw problem
		}
		return text ? JSON.parse(text) : {}
	}
}
function form(fields, fileField, file, type = 'image/png') {
	const data = new FormData()
	for (const [name, value] of Object.entries(fields)) data.append(name, String(value))
	if (file) data.append(fileField, new Blob([readFileSync(file)], { type }), basename(file))
	return data
}
const json = (value) => [JSON.stringify(value), { 'Content-Type': 'application/json' }]
async function finished(operation) {
	const path = operation.path ?? `operations/${operation.operationId}`
	for (let i = 0; i < 90; i++) {
		if (operation.done) {
			if (operation.error) stop(`Roblox refused the upload: ${operation.error.message ?? JSON.stringify(operation.error)}`)
			return operation.response
		}
		await wait(2000)
		operation = await call('GET', `/assets/v1/${path}`)
	}
	stop('Roblox is still working on the upload after 3 minutes. Look at your dashboard in a while.')
}

// Config.luau ----------------------------------------------------------------------------------

let source = readFileSync(CONFIG, 'utf8')
function section(name) {
	const start = source.indexOf(`Config.${name} = {`)
	const end = source.indexOf('\n}', start)
	if (start < 0 || end < 0) stop(`Config.${name} is missing from ${CONFIG}.`)
	const text = source.slice(start, end)
	const entries = []
	for (const found of text.matchAll(/\n\t(\w+) = \{\s*id = (\d+)([\s\S]*?)(?=\n\t\w+ = \{|\n\t--|$)/g)) {
		const [, id, number, rest] = found
		const word = (field) => rest.match(new RegExp(`\\b${field} = "((?:[^"\\\\]|\\\\.)*)"`))?.[1].replace(/\\(.)/g, '$1')
		entries.push({ key: id, id: Number(number), name: word('name'), desc: word('desc'), robux: Number(rest.match(/\brobux = (\d+)/)?.[1]) })
	}
	const all = text.match(/\bid = \d+/g)?.length ?? 0
	const bad = entries.find((e) => !e.name || !e.desc || (name !== 'badges' && !e.robux))
	if (all !== entries.length || bad) stop(`I cannot read Config.${name}${bad ? ` (${bad.key})` : ''}. Each entry needs an id, a name, a desc and a price.`)
	return entries
}
function writeId(name, entry, id) {
	if (!Number.isSafeInteger(Number(id)) || Number(id) <= 0) stop(`Roblox gave no ID for "${entry.name}".`)
	source = readFileSync(CONFIG, 'utf8')
	const start = source.indexOf(`Config.${name} = {`)
	const at = source.slice(start).search(new RegExp(`\\n\\t${entry.key} = \\{\\s*id = \\d+`))
	if (at < 0) stop(`${entry.key} is missing from Config.${name}. Its ID is ${id}: please add it yourself.`)
	source = source.slice(0, start + at) + source.slice(start + at).replace(/id = \d+/, `id = ${id}`)
	writeFileSync(CONFIG, source)
}

// Steps ----------------------------------------------------------------------------------------

const icon = (kind, id) => {
	const file = join(HOME, 'store/icons', `${kind}_${id}.png`)
	return existsSync(file) ? file : undefined
}
async function existing(path, list) {
	const found = []
	let token = ''
	do {
		const page = await call('GET', `${path}?pageSize=50${token ? `&pageToken=${encodeURIComponent(token)}` : ''}`)
		found.push(...(page[list] ?? []))
		token = page.nextPageToken
	} while (token)
	return found
}

async function makeAll(name, kind, path, list, idField) {
	const known = options.dry && !key ? [] : await existing(`${path}/creator`, list)
	for (const entry of section(name)) {
		const line = `${kind.padEnd(8)}${entry.name.padEnd(22)}${String(entry.robux).padStart(4)} Robux  `
		if (entry.id) {
			console.log(`${line}already in Config (${entry.id})`)
			continue
		}
		const same = known.find((one) => one.name === entry.name)
		if (same) {
			if (!options.dry) writeId(name, entry, same[idField])
			console.log(`${line}found on Roblox (${same[idField]})`)
			continue
		}
		if (options.dry) {
			console.log(`${line}would be created${icon(kind, entry.key) ? ' with its icon' : ' without an icon'}`)
			continue
		}
		const fields = { name: entry.name, description: entry.desc, isForSale: true, price: entry.robux }
		const made = await call('POST', path, form(fields, 'imageFile', icon(kind, entry.key)))
		writeId(name, entry, made[idField])
		console.log(`${line}created (${made[idField]})`)
		await wait(400) // Roblox allows 3 a second
	}
}

const todo = {
	async shop() {
		const u = options.universe
		await makeAll('passes', 'pass', `/game-passes/v1/universes/${u}/game-passes`, 'gamePasses', 'gamePassId')
		await makeAll('products', 'product', `/developer-products/v2/universes/${u}/developer-products`, 'developerProducts', 'productId')
	},

	async badges() {
		for (const entry of section('badges')) {
			const line = `badge   ${entry.name.padEnd(22)}`
			if (entry.id) {
				console.log(`${line}already in Config (${entry.id})`)
				continue
			}
			if (options.dry) {
				console.log(`${line}would be created if it is free`)
				continue
			}
			const fields = { name: entry.name, description: entry.desc, paymentSourceType: options.group ? 2 : 1, expectedCost: 0, isActive: true, idempotencyKey: crypto.randomUUID() }
			try {
				const made = await call('POST', `/legacy-badges/v1/universes/${options.universe}/badges`, form(fields, 'files', icon('badge', entry.key)))
				writeId('badges', entry, made.id)
				console.log(`${line}created (${made.id})`)
			} catch (problem) {
				// 18 = "expected cost is different": the free badges of today are used up
				if (problem.status === 400 && /"code"\s*:\s*18\b/.test(problem.text ?? '')) {
					console.log(`${line}not made: today's 5 free badges are used up. Run this step again tomorrow.`)
					return
				}
				throw problem
			}
			await wait(700)
		}
	},

	async settings() {
		if (!options.place) stop('The settings step needs --place.')
		const description = readFileSync(join(HOME, 'store/description.txt'), 'utf8').trim()
		const place = { description, serverSize: 8 }
		const game = { desktopEnabled: true, mobileEnabled: true, tabletEnabled: true, consoleEnabled: true, vrEnabled: false }
		if (options.private) game.privateServerPriceRobux = Number(options.private)
		if (options.dry) {
			console.log('settings', JSON.stringify({ ...place, description: `${description.slice(0, 40)}...`, ...game }))
			return
		}
		const u = options.universe
		await call('PATCH', `/cloud/v2/universes/${u}/places/${options.place}?updateMask=${Object.keys(place).join(',')}`, ...json(place))
		await call('PATCH', `/cloud/v2/universes/${u}?updateMask=${Object.keys(game).join(',')}`, ...json(game))
		console.log('settings saved: description, 8 players per server, devices' + (options.private ? `, private servers for ${options.private} Robux` : ''))
	},

	async pictures() {
		if (!options.place || !(options.user || options.group)) stop('The pictures step needs --place, and --user (your user ID) or --group.')
		const creator = options.group ? { groupId: options.group } : { userId: options.user }
		const folder = join(HOME, 'store')
		const thumbnails = readdirSync(folder).filter((file) => /^thumbnail.*\.(png|jpg)$/.test(file)).sort()
		if (options.dry) {
			console.log(`pictures would be uploaded: icon.png, ${thumbnails.join(', ')}`)
			return
		}
		async function upload(file, name) {
			const request = {
				assetType: 'Image',
				displayName: name,
				description: 'Picture for the game page',
				creationContext: { creator, expectedPrice: 0, assetPrivacy: 'OpenUse' },
			}
			const data = form({ request: JSON.stringify(request) }, 'fileContent', join(folder, file), file.endsWith('.png') ? 'image/png' : 'image/jpeg')
			const made = await finished(await call('POST', '/assets/v1/assets', data))
			console.log(`uploaded ${file} (${made.assetId}, ${made.moderationResult?.moderationState ?? 'waiting for review'})`)
			return `assets/${made.assetId}`
		}
		const page = `/assets/v1/assets/${options.place}`
		const main = await upload('icon.png', 'Game icon')
		await finished(await call('PATCH', `${page}?updateMask=icon`, form({ request: JSON.stringify({ assetId: options.place, icon: main }) })))
		const alt = JSON.parse(readFileSync(join(folder, 'thumbnails.json'), 'utf8'))
		const previews = []
		for (const file of thumbnails) previews.push({ asset: await upload(file, 'Thumbnail'), altText: alt[file] ?? 'Starlift Factory' })
		await finished(await call('PATCH', `${page}?updateMask=previews`, form({ request: JSON.stringify({ assetId: options.place, previews }) })))
		console.log(`icon and ${previews.length} thumbnails are on the game page`)
	},

	async publish() {
		if (!options.place) stop('The publish step needs --place.')
		const rojo = process.env.ROJO || 'rojo'
		const folder = mkdtempSync(join(tmpdir(), 'starlift-'))
		const file = join(folder, 'StarliftFactory.rbxl')
		try {
			try {
				execFileSync(rojo, ['build', HOME, '-o', file], { stdio: ['ignore', 'ignore', 'inherit'] })
			} catch (problem) {
				stop(
					problem.code === 'ENOENT'
						? 'The publish step needs rojo (https://rojo.space). Without it: open the place in Studio, paste the new Config into ReplicatedStorage > Shared > Config, and publish there.'
						: 'rojo could not build the place.',
				)
			}
			const missing = ['passes', 'products'].flatMap((name) => section(name).filter((e) => !e.id && e.key !== 'ad_reward')).map((e) => e.name)
			if (missing.length) console.log(`note: without an ID, so hidden in the game: ${missing.join(', ')}`)
			if (options.dry) {
				console.log(`the place builds (${Math.round(readFileSync(file).length / 1024)} KB) and would be published`)
				return
			}
			const request = { assetId: options.place, assetType: 'Place', published: true }
			const done = await finished(
				await call('PATCH', `/assets/v1/assets/${options.place}`, form({ request: JSON.stringify(request) }, 'fileContent', file, 'application/octet-stream')),
			)
			if (done.isPublished === false) stop('Roblox saved the place but did not publish it. Publish it from Studio or the dashboard.')
			console.log(`published version ${done.revisionId}`)
		} finally {
			rmSync(folder, { recursive: true, force: true })
		}
	},
}

try {
	if (!steps.length) stop(`Say what to do: ${STEPS.join(', ')}. The top of this file explains them.`)
	if (!options.universe) stop('--universe is missing. Creator Dashboard > your game > ... > Copy Universe ID.')
	if (!key && !options.dry) stop('Put your API key in the environment variable ROBLOX_API_KEY. SETUP.md explains how to make one.')
	for (const step of STEPS.filter((one) => steps.includes(one))) await todo[step]() // always in a sensible order
	if (!options.dry && (steps.includes('shop') || steps.includes('badges')) && !steps.includes('publish')) {
		console.log('\nThe IDs are in Config.luau. Publish the game again so that it uses them.')
	}
} catch (problem) {
	if (!(problem instanceof Stop)) throw problem
	console.error(`\n${problem.message}`)
	process.exit(1)
}
