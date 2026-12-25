--!strict
-- Sound and music asset IDs. All of them are free audio published by Roblox, Pro Sound
-- Effects or APM Music in the Creator Store. Swap any ID for your own.
-- { id, volume, speed, random pitch range }

local Sounds = {}

Sounds.effects = {
	click = { 15675059323, 0.5, 1, 0.05 },
	hover = { 15675032796, 0.25, 1.1, 0.05 },
	open = { 15675028888, 0.35, 1.15, 0.05 },
	close = { 15675012262, 0.35, 1, 0.05 },
	place = { 9116785204, 0.6, 1.1, 0.15 },
	belt = { 15675032796, 0.5, 1.4, 0.2 },
	remove = { 15675075163, 0.5, 1, 0.1 },
	error = { 17208353912, 0.45, 1, 0 },
	coin = { 127645268874265, 0.4, 1, 0.15 },
	cash = { 9113728625, 0.5, 1, 0.05 },
	purchase = { 17208380755, 0.7, 1, 0 },
	reward = { 17208361335, 0.6, 1, 0 },
	levelup = { 9119447936, 0.7, 1, 0 },
	unlock = { 9116395085, 0.7, 1, 0 },
	upgrade = { 9119816710, 0.5, 1.2, 0.1 },
	mine1 = { 9118628772, 0.6, 1, 0.15 },
	mine2 = { 9118622391, 0.6, 1, 0.15 },
	mine3 = { 9118629282, 0.6, 1, 0.15 },
	crit = { 9125869504, 0.7, 1.1, 0.1 },
	surge = { 9119816710, 0.8, 1, 0 },
	surge_end = { 9117869243, 0.5, 1, 0 },
	zap = { 9114277402, 0.35, 1, 0.2 },
	countdown = { 9117060347, 0.8, 1, 0 },
	ignition = { 9125579343, 1, 0.8, 0 },
	whoosh = { 12222095, 1, 1, 0 },
	boom = { 9125484367, 1, 1, 0 },
	cheer = { 9112766176, 0.5, 1, 0 },
	meteor = { 9114428537, 0.7, 1, 0.1 },
	impact = { 9114362114, 0.8, 1, 0.1 },
	teleport = { 9117297453, 0.5, 1.3, 0.05 },
	stage = { 9125644775, 0.7, 1, 0 },
	event = { 15675043410, 0.8, 1, 0 },
} :: { [string]: { number } }

-- looping sounds
Sounds.loops = {
	rocket = { 9119413402, 1, 0.8 },
	factory = { 9113910422, 0.12, 1 },
	wind = { 9114057128, 0.12, 1 },
} :: { [string]: { number } }

Sounds.music = {
	verdant = { 9046862941, 9046863253 },
	cinder = { 9045937895, 9038252619 },
	glacia = { 9045935780, 1844634116 },
	auric = { 9040296745, 1836594385 },
	nyx = { 1842960025, 9046476113 },
	launch = { 9047876673 },
} :: { [string]: { number } }

return Sounds
