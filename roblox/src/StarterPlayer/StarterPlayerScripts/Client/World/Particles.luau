--!strict
-- Particle effects by name. All textures ship with Roblox itself, so nothing has to be uploaded.

local Workspace = game:GetService("Workspace")

local Parts = require("./Parts")

local Particles = {}

local TEX = "rbxasset://textures/particles/"
Particles.DOT = TEX .. "explosion01_implosion_main.dds"
Particles.RING = TEX .. "explosion01_shockwave_main.dds"
Particles.STAR = TEX .. "sparkles_main.dds"
Particles.SMOKE = TEX .. "smoke_main.dds"
Particles.FIRE = TEX .. "fire_main.dds"

-- scales how many particles there are (1 = normal, less on slow devices)
Particles.amount = 1

local function numbers(...: number): NumberSequence
	local values = { ... }
	local keys = {}
	for i, v in values do
		table.insert(keys, NumberSequenceKeypoint.new((i - 1) / (#values - 1), v))
	end
	return NumberSequence.new(keys)
end
Particles.numbers = numbers

function Particles.colors(...: Color3): ColorSequence
	local values = { ... }
	if #values == 1 then
		return ColorSequence.new(values[1])
	end
	local keys = {}
	for i, v in values do
		table.insert(keys, ColorSequenceKeypoint.new((i - 1) / (#values - 1), v))
	end
	return ColorSequence.new(keys)
end

local rgb = Parts.rgb

type Preset = { [string]: any }
local presets: { [string]: Preset } = {
	smoke = {
		Texture = Particles.SMOKE, Rate = 5, Lifetime = NumberRange.new(1.6, 2.6), Speed = NumberRange.new(3, 5),
		Size = numbers(0.8, 3.2), Transparency = numbers(0.5, 0.75, 1), Color = Particles.colors(rgb(0x8A93A8), rgb(0x4A5068)),
		SpreadAngle = Vector2.new(12, 12), Rotation = NumberRange.new(0, 360), RotSpeed = NumberRange.new(-40, 40), LightEmission = 0,
	},
	steam = {
		Texture = Particles.SMOKE, Rate = 6, Lifetime = NumberRange.new(1.4, 2.4), Speed = NumberRange.new(4, 7),
		Size = numbers(1.2, 5), Transparency = numbers(0.55, 0.8, 1), Color = Particles.colors(rgb(0xFFFFFF)),
		SpreadAngle = Vector2.new(14, 14), Rotation = NumberRange.new(0, 360), RotSpeed = NumberRange.new(-30, 30), LightEmission = 0.2,
	},
	ember = {
		Texture = Particles.DOT, Rate = 9, Lifetime = NumberRange.new(0.8, 1.7), Speed = NumberRange.new(3, 7),
		Size = numbers(0.45, 0.1), Transparency = numbers(0, 0.2, 1), Color = Particles.colors(rgb(0xFFE27A), rgb(0xFF5A1F)),
		SpreadAngle = Vector2.new(35, 35), LightEmission = 1, Drag = 1.2,
	},
	flame = {
		Texture = Particles.FIRE, Rate = 16, Lifetime = NumberRange.new(0.4, 0.8), Speed = NumberRange.new(4, 7),
		Size = numbers(1.6, 0.4), Transparency = numbers(0.2, 0.5, 1), Color = Particles.colors(rgb(0xFFD27A), rgb(0xFF5A1F)),
		SpreadAngle = Vector2.new(8, 8), LightEmission = 1, Rotation = NumberRange.new(-20, 20),
	},
	spark = {
		Texture = Particles.STAR, Rate = 7, Lifetime = NumberRange.new(0.5, 1.1), Speed = NumberRange.new(2, 5),
		Size = numbers(0.7, 0), Transparency = numbers(0, 0.2, 1), Color = Particles.colors(rgb(0xFFFFFF)),
		SpreadAngle = Vector2.new(180, 180), LightEmission = 1, RotSpeed = NumberRange.new(-120, 120),
	},
	frost = {
		Texture = Particles.SMOKE, Rate = 6, Lifetime = NumberRange.new(1.2, 2), Speed = NumberRange.new(0.6, 1.6),
		Size = numbers(1, 3.4), Transparency = numbers(0.6, 0.8, 1), Color = Particles.colors(rgb(0xCFF6FF)),
		SpreadAngle = Vector2.new(70, 70), Acceleration = Vector3.new(0, -1.5, 0), LightEmission = 0.5,
	},
	bubble = {
		Texture = Particles.DOT, Rate = 8, Lifetime = NumberRange.new(0.9, 1.6), Speed = NumberRange.new(1.5, 3),
		Size = numbers(0.2, 0.55), Transparency = numbers(0.2, 0.4, 1), Color = Particles.colors(rgb(0xFFFFFF)),
		SpreadAngle = Vector2.new(10, 10), LightEmission = 0.8,
	},
	orbit = {
		Texture = Particles.DOT, Rate = 14, Lifetime = NumberRange.new(0.6, 1.2), Speed = NumberRange.new(-5, -2),
		Size = numbers(0.1, 0.7, 0), Transparency = numbers(1, 0.1, 1), Color = Particles.colors(rgb(0xFFFFFF)),
		SpreadAngle = Vector2.new(180, 180), LightEmission = 1,
	},
	fountain = {
		Texture = Particles.STAR, Rate = 34, Lifetime = NumberRange.new(1.3, 1.8), Speed = NumberRange.new(16, 20),
		Size = numbers(0.8, 0.5, 0), Transparency = numbers(0, 0.1, 1), Color = Particles.colors(rgb(0xFFFFFF)),
		SpreadAngle = Vector2.new(14, 14), Acceleration = Vector3.new(0, -26, 0), LightEmission = 1, RotSpeed = NumberRange.new(-200, 200),
	},
}

-- A new emitter. changes = properties to set differently.
function Particles.emitter(parent: Instance, name: string, changes: { [string]: any }?): ParticleEmitter
	local emitter = Instance.new("ParticleEmitter")
	for key, value in presets[name] do
		(emitter :: any)[key] = value
	end
	for key, value in changes or {} do
		(emitter :: any)[key] = value
	end
	Particles.scale(emitter)
	emitter.Name = name
	emitter.Parent = parent
	return emitter
end

-- Emitters remember their full rate, so the quality can change later.
function Particles.scale(emitter: ParticleEmitter)
	local full = emitter:GetAttribute("Full")
	if type(full) ~= "number" then
		full = emitter.Rate
		emitter:SetAttribute("Full", full)
	end
	emitter.Rate = full :: number * Particles.amount
end

function Particles.setAmount(amount: number)
	if amount == Particles.amount then
		return
	end
	Particles.amount = amount
	for _, inst in Workspace:GetDescendants() do
		if inst:IsA("ParticleEmitter") then
			Particles.scale(inst)
		end
	end
end

return Particles
