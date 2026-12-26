--!strict
-- Island auras: effects around a whole island that players can wear like a hat.

local Fx = require("./Fx")
local Parts = require("./Parts")
local Particles = require("./Particles")

local rgb = Parts.rgb

export type Aura = { folder: Folder, step: (number, number) -> () }

local Aura = {}

type Style = (Folder, CFrame, Color3, Color3) -> (number, number) -> ()

local styles: { [string]: Style } = {}

function styles.fireflies(folder, cf, color)
	local cloud = Parts.make(folder, "Block", Vector3.new(230, 26, 230), cf * CFrame.new(0, 15, 0), color, { transparency = 1 })
	Particles.emitter(cloud, "spark", {
		Texture = Particles.DOT, Rate = 60, Lifetime = NumberRange.new(4, 7), Speed = NumberRange.new(1, 3), Size = Particles.numbers(0, 0.8, 0.6, 0),
		Color = Particles.colors(color), Shape = Enum.ParticleEmitterShape.Box, ShapeStyle = Enum.ParticleEmitterShapeStyle.Volume,
	})
	return function() end
end

function styles.rings(folder, cf, color, color2)
	local movers: { { part: BasePart, offset: CFrame, tilt: CFrame, speed: number } } = {}
	for ring = 0, 1 do
		local radius = 205 + ring * 16
		local n = 28
		for i = 1, n do
			local offset = CFrame.Angles(0, i / n * math.pi * 2, 0) * CFrame.new(radius, 0, 0)
			local part = Parts.make(folder, "Block", Vector3.new(2.4, 2.4, 2 * radius * math.tan(math.pi / n) * 0.7), cf, if (i + ring) % 2 == 0 then color else color2, { material = "Neon" })
			table.insert(movers, { part = part, offset = offset, tilt = CFrame.Angles(0.14 - ring * 0.3, 0, 0.1), speed = if ring == 0 then 0.12 else -0.09 })
		end
	end
	return function(_: number, t: number)
		local parts: { BasePart }, cfs: { CFrame } = {}, {}
		for i, m in movers do
			parts[i] = m.part
			cfs[i] = cf * CFrame.new(0, 8, 0) * m.tilt * CFrame.Angles(0, t * m.speed, 0) * m.offset
		end
		workspace:BulkMoveTo(parts, cfs, Enum.BulkMoveMode.FireCFrameChanged)
	end
end

function styles.storm(folder, cf, color, color2)
	for i = 1, 7 do
		local a = i / 7 * math.pi * 2
		local w = 70 + i % 3 * 22
		Parts.make(folder, "Ball", Vector3.one * w, cf * CFrame.new(math.cos(a) * 78, 120 + i % 2 * 10, math.sin(a) * 78), rgb(0x20284A), { transparency = 0.25 })
	end
	local nextBolt = 0
	return function(_: number, t: number)
		if t > nextBolt then
			nextBolt = t + 0.7 + math.random() * 2.2
			local a, far = math.random() * 6.28, math.random() * 110
			local ground = (cf * CFrame.new(math.cos(a) * far, 0, math.sin(a) * far)).Position
			Fx.lightning(ground + Vector3.new(math.random(-20, 20), 105, math.random(-20, 20)), ground, color)
			Fx.burst(ground, color2, 16, 26)
		end
	end
end

function styles.aurora(folder, cf, color, color2)
	local holder = Parts.make(folder, "Block", Vector3.one, cf, color, { transparency = 1 })
	for i = 0, 5 do
		local a = i / 6 * math.pi * 2
		local beam = Instance.new("Beam")
		beam.Attachment0 = Parts.attachment(holder, Vector3.new(math.cos(a) * 170, 84 + i % 2 * 16, math.sin(a) * 170))
		beam.Attachment1 = Parts.attachment(holder, Vector3.new(math.cos(a + 1.1) * 170, 84 + (i + 1) % 2 * 16, math.sin(a + 1.1) * 170))
		beam.CurveSize0, beam.CurveSize1 = 40, -40
		beam.Segments = 18
		beam.Width0, beam.Width1 = 46, 46
		beam.LightEmission = 1
		beam.LightInfluence = 0
		beam.Color = Particles.colors(color, color2, color)
		beam.Transparency = Particles.numbers(0.75, 0.45, 0.75)
		beam.Texture = "rbxasset://textures/gradient.png"
		beam.Parent = holder
	end
	return function() end
end

function styles.blackhole(folder, cf, color, color2)
	local spot = cf * CFrame.new(0, 150, 0) * CFrame.Angles(0.35, 0, 0.2)
	Parts.make(folder, "Ball", Vector3.one * 34, spot, rgb(0x020106), {})
	Parts.make(folder, "Ball", Vector3.one * 37, spot, color, { material = "Neon", transparency = 0.7 })
	local discs = {}
	for i = 1, 3 do
		table.insert(discs, Parts.disc(folder, 54 + i * 24, 0.8 - i * 0.2, spot, if i == 2 then color else color2, { material = "Neon", transparency = 0.25 + i * 0.18 }))
	end
	local dust = Parts.make(folder, "Ball", Vector3.one * 70, spot, color2, { transparency = 1 })
	Particles.emitter(dust, "orbit", {
		Rate = 60, Speed = NumberRange.new(-30, -18), Lifetime = NumberRange.new(1, 1.7), Size = Particles.numbers(0.4, 2.4, 0),
		Color = Particles.colors(color2, Color3.new(1, 1, 1)), Shape = Enum.ParticleEmitterShape.Sphere,
	})
	return function(_: number, t: number)
		for i, disc in discs do
			disc.CFrame = spot * CFrame.Angles(math.sin(t * 0.7 + i) * 0.05, 0, math.cos(t * 0.6 + i) * 0.05) * Parts.UP
		end
	end
end

-- comets chasing each other around the island
function styles.comets(folder, cf, color, color2)
	local TAIL = 7
	local parts: { BasePart } = {}
	local comets = {}
	for i = 1, 5 do
		table.insert(comets, {
			tilt = CFrame.Angles((i % 3 - 1) * 0.16, 0, (i % 2 - 0.5) * 0.3), radius = 176 + i % 3 * 16, height = 40 + i * 11, start = i * 1.7, speed = 0.42 - i * 0.03,
		})
		for k = 1, TAIL do
			table.insert(parts, Parts.make(folder, "Ball", Vector3.one * (6.4 - k * 0.72), cf, if k == 1 then color2 else color, { material = "Neon", transparency = (k - 1) * 0.12 }))
		end
	end
	return function(_: number, t: number)
		local cfs: { CFrame } = {}
		for _, comet in comets do
			for k = 1, TAIL do
				local a = comet.start + t * comet.speed - (k - 1) * 0.026
				table.insert(cfs, cf * CFrame.new(0, comet.height, 0) * comet.tilt * CFrame.new(math.cos(a) * comet.radius, 0, -math.sin(a) * comet.radius))
			end
		end
		workspace:BulkMoveTo(parts, cfs, Enum.BulkMoveMode.FireCFrameChanged)
	end
end

-- fire bowls around the island, and embers in the air
function styles.embers(folder, cf, color, color2)
	for i = 1, 8 do
		local spot = cf * CFrame.Angles(0, (i - 0.5) / 8 * math.pi * 2, 0) * CFrame.new(158, -6, 0)
		Parts.disc(folder, 9, 3, spot, rgb(0x2A2F45))
		Parts.disc(folder, 11, 1, spot * CFrame.new(0, 1.6, 0), rgb(0x55648A))
		local coals = Parts.disc(folder, 9, 1, spot * CFrame.new(0, 1.9, 0), color, { material = "Neon" })
		Particles.emitter(coals, "flame", {
			EmissionDirection = Enum.NormalId.Right, Rate = 14, Speed = NumberRange.new(10, 16), Size = Particles.numbers(6, 1.4), Lifetime = NumberRange.new(0.6, 1.1),
			Color = Particles.colors(color2, color),
		})
	end
	local cloud = Parts.make(folder, "Block", Vector3.new(250, 4, 250), cf * CFrame.new(0, 3, 0), color, { transparency = 1 })
	Particles.emitter(cloud, "ember", {
		Rate = 55, Lifetime = NumberRange.new(4, 7), Speed = NumberRange.new(5, 11), Size = Particles.numbers(0.9, 0.7, 0), Drag = 0.2, SpreadAngle = Vector2.new(20, 20),
		Color = Particles.colors(color2, color), Shape = Enum.ParticleEmitterShape.Box, ShapeStyle = Enum.ParticleEmitterShapeStyle.Volume,
	})
	return function() end
end

-- big crystals that turn slowly in the air
function styles.crystals(folder, cf, color, color2)
	local parts: { BasePart } = {}
	local places: { { cf: CFrame, phase: number, spin: number } } = {}
	for i = 1, 14 do
		local a = i / 14 * math.pi * 2
		local tall = 16 + i % 4 * 5
		local spot = cf * CFrame.Angles(0, a, 0) * CFrame.new(166 + i % 3 * 12, 14 + i % 5 * 9, 0)
		local tint = if i % 2 == 0 then color else color2
		-- two blocks standing on their corners make one crystal with a bright heart
		for k = 0, 1 do
			local w = if k == 0 then tall * 0.34 else tall * 0.2
			table.insert(parts, Parts.make(folder, "Block", Vector3.new(w, tall * (1 - k * 0.3), w), spot, tint, { material = if k == 0 then "Glass" else "Neon", transparency = if k == 0 then 0.35 else 0 }))
			table.insert(places, { cf = spot * CFrame.Angles(0.18, 0, 0.14), phase = i, spin = if i % 2 == 0 then 0.3 else -0.24 })
		end
	end
	return function(_: number, t: number)
		local cfs: { CFrame } = {}
		for i, place in places do
			cfs[i] = place.cf * CFrame.new(0, math.sin(t * 0.6 + place.phase) * 3, 0) * CFrame.Angles(0, t * place.spin, 0)
		end
		workspace:BulkMoveTo(parts, cfs, Enum.BulkMoveMode.FireCFrameChanged)
	end
end

-- petals drifting down over the whole island
function styles.petals(folder, cf, color, color2)
	local sky = Parts.make(folder, "Block", Vector3.new(270, 6, 270), cf * CFrame.new(0, 74, 0), color, { transparency = 1 })
	for i, tint in { color, Color3.new(1, 1, 1):Lerp(color, 0.35), color2 } do
		Particles.emitter(sky, "spark", {
			Texture = Particles.DOT, Rate = if i == 3 then 10 else 26, Lifetime = NumberRange.new(9, 13), Speed = NumberRange.new(5, 8), EmissionDirection = Enum.NormalId.Bottom,
			SpreadAngle = Vector2.new(12, 12), Size = Particles.numbers(0, 1.5, 1.5, 0), Color = Particles.colors(tint), LightEmission = 0.4, Squash = Particles.numbers(0.8, -0.8, 0.8),
			RotSpeed = NumberRange.new(-90, 90), Acceleration = Vector3.new(0.5, 0, 0.3), Shape = Enum.ParticleEmitterShape.Box, ShapeStyle = Enum.ParticleEmitterShapeStyle.Volume,
		})
	end
	return function() end
end

-- Returns nil for "none".
function Aura.new(parent: Instance, cf: CFrame, style: string, color: number, color2: number): Aura?
	local make = styles[style]
	if not make then
		return nil
	end
	local folder = Instance.new("Folder")
	folder.Name = "Aura"
	local step = make(folder, cf, rgb(color), rgb(color2))
	folder.Parent = parent
	return { folder = folder, step = step }
end

return Aura
