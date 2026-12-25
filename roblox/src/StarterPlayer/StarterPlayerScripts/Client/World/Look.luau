--!strict
-- Light, sky and air. Every planet has its own mood, and the change between them is smooth.

local Lighting = game:GetService("Lighting")
local RunService = game:GetService("RunService")
local TweenService = game:GetService("TweenService")
local Workspace = game:GetService("Workspace")

local Places = require("@game/ReplicatedStorage/Shared/Places")
local Planets = require("@game/ReplicatedStorage/Shared/Planets")
local Particles = require("./Particles")
local Parts = require("./Parts")

local rgb = Parts.rgb

local Look = {}

local function effect(class: string): any
	local found = Lighting:FindFirstChildOfClass(class)
	if not found then
		found = Instance.new(class :: any)
		found.Parent = Lighting
	end
	return found
end

local atmosphere: Atmosphere = effect("Atmosphere")
local sky: Sky = effect("Sky")
local color: ColorCorrectionEffect = effect("ColorCorrectionEffect")
local bloom: BloomEffect = effect("BloomEffect")
local rays: SunRaysEffect = effect("SunRaysEffect")
local blur: BlurEffect = effect("BlurEffect")
blur.Size = 0

-- a second colour layer for flashes and events
local flash = Instance.new("ColorCorrectionEffect")
flash.Name = "Flash"
flash.Parent = Lighting

local terrain = Workspace.Terrain
local clouds = terrain:FindFirstChildOfClass("Clouds") or Instance.new("Clouds")
clouds.Parent = terrain

local space = Instance.new("Folder")
space.Name = "Space"
space.Parent = Workspace

-- Things in the sky: balls as big as moons, some with rings.
-- { size, direction in degrees, height in degrees, colour, ring colour or false }
local BODIES: { { { any } } } = {
	{ { 420, 205, 24, 0xFFB38A, 0xFFE2B8 }, { 130, 150, 38, 0x9AD8FF, false } },
	{ { 560, 200, 20, 0x8A2F2F, false }, { 160, 255, 34, 0xFFC13D, 0xFF7A3D } },
	{ { 480, 160, 26, 0x6FA8FF, 0xD8F0FF }, { 140, 215, 40, 0xC9B8FF, false }, { 80, 120, 30, 0xFFFFFF, false } },
	{ { 520, 190, 22, 0xC77BD6, 0xFFE27A }, { 170, 130, 36, 0xFF9A6B, false } },
	{ { 620, 195, 24, 0x6B3FD0, 0xFF6BE8 }, { 190, 250, 34, 0x3FC9FF, false }, { 120, 140, 40, 0xFF5CA8, 0xFFFFFF } },
}
local DISTANCE = 1500

local spinning: { { part: BasePart, cf: CFrame, speed: number } } = {}

local function buildSpace(index: number)
	space:ClearAllChildren()
	spinning = {}
	local middle = Vector3.new(0, Places.HEIGHT, 0)
	for _, row in BODIES[index] do
		local size, yaw, pitch = row[1], math.rad(row[2]), math.rad(row[3])
		local cf = CFrame.new(middle) * CFrame.Angles(0, yaw, 0) * CFrame.Angles(pitch, 0, 0) * CFrame.new(0, 0, -DISTANCE - size)
		local tint = rgb(row[4])
		Parts.make(space, "Ball", Vector3.one * size, cf, tint, { material = "SmoothPlastic" })
		-- a thin glowing edge, like air around a planet
		Parts.make(space, "Ball", Vector3.one * size * 1.04, cf, tint:Lerp(Color3.new(1, 1, 1), 0.4), { material = "Neon", transparency = 0.86 })
		if row[5] then
			local tilt = cf * CFrame.Angles(0.45, 0, 0.3)
			for i, width in { 1.7, 2.05, 2.3 } do
				local ringPart = Parts.disc(space, size * width, size * 0.012, tilt * CFrame.new(0, i * size * 0.004, 0), rgb(row[5]), {
					material = "Neon", transparency = 0.55 + i * 0.12,
				})
				table.insert(spinning, { part = ringPart, cf = ringPart.CFrame, speed = 0.01 })
			end
		end
	end
	-- ribbons of light over the cold and dark planets
	if index == 3 or index == 5 then
		local look = Planets.list[index].look
		local holder = Parts.make(space, "Block", Vector3.one, CFrame.new(middle), rgb(0), { transparency = 1 })
		for i = 0, 4 do
			local a = math.rad(130 + i * 26)
			local from = Vector3.new(math.sin(a) * 700, 330 + i % 2 * 70, math.cos(a) * 700)
			local to = from + Vector3.new(math.cos(a) * 520, 60, -math.sin(a) * 520)
			local beam = Instance.new("Beam")
			beam.Attachment0 = Parts.attachment(holder, from)
			beam.Attachment1 = Parts.attachment(holder, to)
			beam.CurveSize0 = 180
			beam.CurveSize1 = -180
			beam.Segments = 24
			beam.Width0 = 150
			beam.Width1 = 190
			beam.FaceCamera = false
			beam.LightEmission = 1
			beam.LightInfluence = 0
			beam.Color = Particles.colors(rgb(look.accent), rgb(look.accent2), rgb(look.accent))
			beam.Transparency = Particles.numbers(1, 0.72, 0.8, 0.7, 1)
			beam.Texture = "rbxasset://textures/gradient.png"
			beam.TextureMode = Enum.TextureMode.Stretch
			beam.Parent = holder
		end
	end
end

-- Air: pollen, embers, snow, sand or sparks drifting around the camera -------------------

local air = Parts.make(nil, "Block", Vector3.new(120, 60, 120), CFrame.new(), rgb(0), { transparency = 1, name = "Air" })
local airKinds: { [string]: { [string]: any } } = {
	pollen = {
		Texture = Particles.DOT, Rate = 16, Size = Particles.numbers(0, 0.35, 0), Lifetime = NumberRange.new(5, 8), Speed = NumberRange.new(0.5, 1.5),
		Color = Particles.colors(rgb(0xFFF6B8), rgb(0xB8FFD0)), LightEmission = 0.9, Transparency = Particles.numbers(1, 0.3, 1),
	},
	ember = {
		Texture = Particles.DOT, Rate = 34, Size = Particles.numbers(0, 0.45, 0), Lifetime = NumberRange.new(4, 7), Speed = NumberRange.new(2, 5),
		Color = Particles.colors(rgb(0xFFD27A), rgb(0xFF4A1F)), LightEmission = 1, Acceleration = Vector3.new(0.5, 1.4, 0), Transparency = Particles.numbers(0.8, 0, 1),
	},
	snow = {
		Texture = Particles.DOT, Rate = 70, Size = Particles.numbers(0.4, 0.4), Lifetime = NumberRange.new(6, 9), Speed = NumberRange.new(1, 2),
		Color = Particles.colors(rgb(0xFFFFFF)), LightEmission = 0.5, Acceleration = Vector3.new(0.6, -2.4, 0.3), Transparency = Particles.numbers(1, 0.1, 0.2, 1),
	},
	sand = {
		Texture = Particles.DOT, Rate = 30, Size = Particles.numbers(0, 0.3, 0), Lifetime = NumberRange.new(3, 5), Speed = NumberRange.new(3, 7),
		Color = Particles.colors(rgb(0xFFE2A0), rgb(0xFFC060)), LightEmission = 0.5, Acceleration = Vector3.new(5, 0.2, 2), Transparency = Particles.numbers(1, 0.3, 1),
	},
	void = {
		Texture = Particles.STAR, Rate = 24, Size = Particles.numbers(0, 0.8, 0), Lifetime = NumberRange.new(4, 7), Speed = NumberRange.new(0.5, 2),
		Color = Particles.colors(rgb(0xE0B0FF), rgb(0xFF6BE8), rgb(0x6BD6FF)), LightEmission = 1, Transparency = Particles.numbers(1, 0.1, 1),
		RotSpeed = NumberRange.new(-60, 60),
	},
}

local function setAir(kind: string)
	air:ClearAllChildren()
	local emitter = Instance.new("ParticleEmitter")
	for key, value in airKinds[kind] do
		(emitter :: any)[key] = value
	end
	emitter.Rate *= Particles.amount
	emitter.Shape = Enum.ParticleEmitterShape.Box
	emitter.ShapeStyle = Enum.ParticleEmitterShapeStyle.Volume
	emitter.SpreadAngle = Vector2.new(180, 180)
	emitter.Parent = air
end

-- Changing the mood -------------------------------------------------------------------------

Look.planet = 0

function Look.apply(index: number, seconds: number)
	if Look.planet == index then
		return
	end
	Look.planet = index
	local look = Planets.list[index].look
	local info = TweenInfo.new(seconds, Enum.EasingStyle.Sine, Enum.EasingDirection.InOut)
	local function to(target: Instance, goals: { [string]: any })
		if seconds <= 0 then
			for key, value in goals do
				(target :: any)[key] = value
			end
		else
			TweenService:Create(target, info, goals):Play()
		end
	end
	Lighting.EnvironmentDiffuseScale = 1
	Lighting.EnvironmentSpecularScale = 1
	Lighting.GlobalShadows = true
	Lighting.GeographicLatitude = 28
	to(Lighting, {
		Ambient = rgb(look.ambient),
		OutdoorAmbient = rgb(look.outdoor),
		Brightness = look.brightness,
		ClockTime = look.clock,
		ExposureCompensation = if index == 5 then 0.35 else 0.05,
	})
	to(atmosphere, {
		Color = rgb(look.fogColor),
		Decay = rgb(look.decay),
		Density = look.density * 0.75,
		Haze = look.haze * 0.7,
		Glare = look.glare,
		Offset = 0.1,
		StartDistance = 320,
	})
	to(color, { TintColor = rgb(look.tint), Contrast = look.contrast, Saturation = look.saturation })
	to(bloom, { Intensity = look.bloom, Size = 34, Threshold = 1.35 })
	rays.Intensity = 0.05
	rays.Spread = 0.7
	sky.StarCount = look.stars
	sky.CelestialBodiesShown = true
	sky.SunAngularSize = 16
	sky.MoonAngularSize = 14
	clouds.Cover = ({ 0.55, 0.72, 0.62, 0.45, 0.5 })[index]
	clouds.Density = ({ 0.35, 0.6, 0.4, 0.3, 0.45 })[index]
	clouds.Color = rgb(({ 0xFFFFFF, 0x7A3A2A, 0xE8F6FF, 0xFFE0B0, 0x6B4AA8 })[index])
	buildSpace(index)
	setAir(look.particles)
end

-- A short wash of colour over the whole screen.
function Look.flash(tint: Color3, strength: number, seconds: number)
	flash.TintColor = tint
	flash.Brightness = strength
	TweenService:Create(flash, TweenInfo.new(seconds, Enum.EasingStyle.Quad), { TintColor = Color3.new(1, 1, 1), Brightness = 0 }):Play()
end

-- A lasting tint for events. nil takes it away again.
function Look.tint(tint: Color3?)
	TweenService:Create(flash, TweenInfo.new(2), { TintColor = tint or Color3.new(1, 1, 1) }):Play()
end

function Look.blur(size: number)
	TweenService:Create(blur, TweenInfo.new(0.25), { Size = size }):Play()
end

function Look.start()
	air.Parent = Workspace
	local t = 0
	RunService.RenderStepped:Connect(function(dt: number)
		local camera = Workspace.CurrentCamera
		if camera then
			air.CFrame = CFrame.new(camera.CFrame.Position + camera.CFrame.LookVector * 30)
		end
		t += dt
		for _, row in spinning do
			row.part.CFrame = row.cf * CFrame.Angles(t * row.speed, 0, 0)
		end
	end)
end

return Look
