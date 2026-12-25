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
