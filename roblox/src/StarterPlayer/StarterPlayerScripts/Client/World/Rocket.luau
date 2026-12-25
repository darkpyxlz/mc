--!strict
-- The launch pad and its rocket. Stages that are still missing are shown as a hologram.

local TweenService = game:GetService("TweenService")

local Cosmetics = require("@game/ReplicatedStorage/Shared/Cosmetics")
local Places = require("@game/ReplicatedStorage/Shared/Places")
local Planets = require("@game/ReplicatedStorage/Shared/Planets")
local Audio = require("../Audio")
local Fx = require("./Fx")
local Particles = require("./Particles")
local Parts = require("./Parts")

local rgb = Parts.rgb
local WHITE = Color3.new(1, 1, 1)

local Rocket = {}
Rocket.__index = Rocket

type Piece = { part: Part, offset: CFrame, stage: number, color: Color3, material: Enum.Material, transparency: number }

function Rocket.new(parent: Instance, plot: CFrame, planet: number, done: { boolean }, launched: boolean, detail: number)
	local folder = Instance.new("Folder")
	folder.Name = "Rocket"
	local info = Planets.list[planet]
	local self = setmetatable({
		folder = folder,
		cf = plot * CFrame.new(0, 0, Places.PAD_Z),
		planet = planet,
		info = info.rocket,
		look = info.look,
		pieces = {} :: { Piece },
		done = {} :: { [number]: boolean },
		nozzles = {} :: { Part },
		flying = false,
		gone = launched,
		detail = detail,
		beacons = {} :: { Part },
	}, Rocket)
	self:pad()
	if not launched then
		self:assemble()
		for i in info.rocket.stages do
			self.done[i] = done[i] == true
		end
		self:paint()
	end
	folder.Parent = parent
	return self
end

export type Rocket = typeof(Rocket.new(nil :: any, CFrame.identity, 1, {}, false, 1))

function Rocket.pad(self: Rocket)
	local cf, folder = self.cf, self.folder
	local accent, dark = rgb(self.look.accent), rgb(0x141B36)
	local wide = Places.PAD_HALF * 2
	Parts.disc(folder, wide - 6, 0.5, cf * CFrame.new(0, 0.1, 0), dark)
	Parts.disc(folder, wide - 2, 0.4, cf * CFrame.new(0, 0.05, 0), accent, { material = "Neon" })
	Parts.disc(folder, 26, 1.6, cf * CFrame.new(0, 0.7, 0), rgb(0x55648A), { solid = true })
	Parts.disc(folder, 27.5, 0.5, cf * CFrame.new(0, 0.5, 0), rgb(0xFF7A3D), { material = "Neon" })
	-- warning stripes and lamps around the edge
	for i = 1, 16 do
		local a = i / 16 * math.pi * 2
		Parts.make(
			folder, "Block", Vector3.new(5, 0.3, 1.6),
			cf * CFrame.Angles(0, a, 0) * CFrame.new(23, 0.4, 0) * CFrame.Angles(0, 0.6, 0),
			if i % 2 == 0 then rgb(0xFFC83D) else dark
		)
		if i % 2 == 0 then
			local lamp = Parts.make(folder, "Ball", Vector3.one * 1.6, cf * CFrame.Angles(0, a, 0) * CFrame.new(30, 1.2, 0), rgb(0xFF4A4A), { material = "Neon" })
			table.insert(self.beacons, lamp)
		end
	end
	-- the tower that holds the rocket
	local h = self.info.height + 8
	local red = rgb(0xE8492F)
	local tower = cf * CFrame.new(-17, 0, 0)
	for x = -1, 1, 2 do
		for z = -1, 1, 2 do
			Parts.make(folder, "Block", Vector3.new(1.1, h, 1.1), tower * CFrame.new(x * 3, h / 2, z * 3), red, { solid = true, shadow = true })
		end
	end
	for y = 6, h, 8 do
		Parts.make(folder, "Block", Vector3.new(7, 0.8, 7), tower * CFrame.new(0, y, 0), dark)
		if self.detail > 0 then
			Parts.make(folder, "Block", Vector3.new(0.5, 9.4, 0.5), tower * CFrame.new(0, y + 4, 3) * CFrame.Angles(0, 0, 0.72), red)
			Parts.make(folder, "Block", Vector3.new(0.5, 9.4, 0.5), tower * CFrame.new(0, y + 4, -3) * CFrame.Angles(0, 0, -0.72), red)
			Parts.make(folder, "Block", Vector3.new(7.3, 0.3, 7.3), tower * CFrame.new(0, y + 0.4, 0), accent, { material = "Neon" })
		end
	end
	for i = 1, 2 do
		Parts.make(folder, "Block", Vector3.new(9, 1.4, 1.6), tower * CFrame.new(6.5, h * (0.3 + i * 0.24), 0), rgb(0xFFC83D))
	end
	local top = Parts.make(folder, "Ball", Vector3.one * 2.4, tower * CFrame.new(0, h + 1.6, 0), rgb(0xFF4A4A), { material = "Neon" })
	table.insert(self.beacons, top)
end

-- Builds every piece of the rocket, stage by stage.
function Rocket.assemble(self: Rocket)
	local info, look = self.info, self.look
	local H = info.height
	local w = H * 0.17 -- width of the body
	local stages: { [string]: number } = {}
	for i, stage in info.stages do
		stages[stage.name] = i
	end
	local hull = stages.Hull
	local engines = stages.Engines
	local fuel = stages.Fuel
	local brain = stages.Guidance or stages.Avionics or stages["Star Mind"] or stages["Heat Shield"]
	local body, trim = rgb(info.color), rgb(info.trim)
	local accent = rgb(look.accent)
	local dark = body:Lerp(rgb(0x0B0E1A), 0.65)
	local floor = 5 -- the rocket stands on its fins

	local function piece(stage: number, shape: string, size: Vector3, offset: CFrame, color: Color3, material: string?, transparency: number?)
		local part = Parts.make(self.folder, shape, size, self.cf * offset, color, { material = material, transparency = transparency, shadow = true })
		table.insert(self.pieces, {
			part = part, offset = offset, stage = stage, color = color, material = part.Material, transparency = transparency or 0,
		})
		return part
	end
	local function disc(stage: number, width: number, h: number, y: number, color: Color3, material: string?, x: number?, z: number?)
		return piece(stage, "Cylinder", Vector3.new(h, width, width), CFrame.new(x or 0, y, z or 0) * Parts.UP, color, material)
	end

	-- hull: three sections, a stepped nose and four fins
	local long = H * 0.6
	disc(hull, w, long, floor + H * 0.12 + long / 2, body)
	disc(hull, w * 1.06, H * 0.05, floor + H * 0.15, trim)
	disc(hull, w * 1.04, H * 0.03, floor + H * 0.45, trim)
	local y = floor + H * 0.12 + long
	for i, k in { 0.94, 0.82, 0.66, 0.46, 0.24 } do
		local h = H * 0.045
		disc(hull, w * k, h * 1.02, y + h / 2, if i >= 4 then trim else body)
		y += h
	end
	disc(hull, w * 0.07, H * 0.06, y + H * 0.03, trim, "Neon")
	for i = 0, 3 do
		local turn = CFrame.Angles(0, i * math.pi / 2 + math.pi / 4, 0)
		piece(hull, "Block", Vector3.new(0.9, H * 0.17, w * 0.85), turn * CFrame.new(0, floor + H * 0.09, w * 0.72) * CFrame.Angles(-0.42, 0, 0), trim)
		piece(hull, "Block", Vector3.new(1.2, H * 0.09, 1.4), turn * CFrame.new(0, H * 0.045, w * 1.05), dark)
	end

	-- engines
	local bells = if self.planet >= 4 then 5 elseif self.planet >= 2 then 4 else 3
	for i = 1, bells do
		local a = i / bells * math.pi * 2
		local far = w * 0.27
		local x, z = math.cos(a) * far, math.sin(a) * far
		disc(engines, w * 0.3, H * 0.05, floor + H * 0.095, dark, "Metal", x, z)
		disc(engines, w * 0.42, H * 0.04, floor + H * 0.055, rgb(0x9FB0CF), "Metal", x, z)
		local glow = disc(engines, w * 0.34, 0.5, floor + H * 0.034, rgb(info.flame), "Neon", x, z)
		table.insert(self.nozzles, glow)
	end
	disc(engines, w * 0.96, H * 0.03, floor + H * 0.115, rgb(0x55648A), "Metal")

	-- fuel: two side tanks
	for side = -1, 1, 2 do
		local z = side * w * 0.78
		local tank = H * 0.36
		disc(fuel, w * 0.5, tank, floor + H * 0.1 + tank / 2, body:Lerp(WHITE, 0.25), nil, 0, z)
		disc(fuel, w * 0.53, H * 0.02, floor + H * 0.2, rgb(info.flame), "Neon", 0, z)
		disc(fuel, w * 0.53, H * 0.02, floor + H * 0.36, rgb(info.flame), "Neon", 0, z)
		disc(fuel, w * 0.36, H * 0.035, floor + H * 0.1 + tank + H * 0.016, trim, nil, 0, z)
		disc(fuel, w * 0.18, H * 0.03, floor + H * 0.1 + tank + H * 0.045, trim, nil, 0, z)
	end

	-- the clever part: windows and antennas (or heat tiles)
	if stages["Heat Shield"] then
		for i = 0, 11 do
			local turn = CFrame.Angles(0, i / 12 * math.pi * 2, 0)
			piece(stages["Heat Shield"], "Block", Vector3.new(w * 0.24, H * 0.12, 0.7), turn * CFrame.new(0, floor + H * 0.22, w * 0.5), rgb(0x1A1216))
			piece(stages["Heat Shield"], "Block", Vector3.new(w * 0.24, 0.5, 0.9), turn * CFrame.new(0, floor + H * 0.285, w * 0.5), rgb(0xFF5A36), "Neon")
		end
	elseif brain then
		local window = floor + H * 0.63
		disc(brain, w * 1.05, H * 0.035, window, dark)
		for i = 0, 5 do
			local turn = CFrame.Angles(0, i / 6 * math.pi * 2, 0)
			piece(brain, "Block", Vector3.new(w * 0.26, H * 0.022, 0.5), turn * CFrame.new(0, window, w * 0.52), accent, "Neon")
		end
		piece(brain, "Block", Vector3.new(0.3, H * 0.09, 0.3), CFrame.new(w * 0.52, window + H * 0.06, 0), rgb(0x9FB0CF))
		piece(brain, "Ball", Vector3.one * 1.1, CFrame.new(w * 0.52, window + H * 0.11, 0), accent, "Neon")
	end
	if stages.Power then
		for i = 0, 2 do
			disc(stages.Power, w * 1.05, H * 0.018, floor + H * (0.52 + i * 0.04), rgb(0xFFB52E), "Neon")
		end
	end
	if stages.Lasers then
		for i = 0, 3 do
			local turn = CFrame.Angles(0, i * math.pi / 2, 0)
			piece(stages.Lasers, "Cylinder", Vector3.new(H * 0.14, w * 0.14, w * 0.14), turn * CFrame.new(0, floor + H * 0.52, w * 0.56) * Parts.UP, dark, "Metal")
			piece(stages.Lasers, "Ball", Vector3.one * w * 0.17, turn * CFrame.new(0, floor + H * 0.6, w * 0.56), rgb(0xFF3D6E), "Neon")
		end
	end
	if stages["Warp Rings"] then
		for r = 0, 1 do
			for i = 0, 15 do
				local turn = CFrame.Angles(0, i / 16 * math.pi * 2, 0)
				local radius = w * (0.95 - r * 0.14)
				piece(
					stages["Warp Rings"], "Block", Vector3.new(2 * radius * math.tan(math.pi / 16) * 1.02, 1.1, 1.1),
					turn * CFrame.new(0, floor + H * (0.5 + r * 0.2), radius), if i % 2 == 0 then rgb(0xFF7AF2) else dark, if i % 2 == 0 then "Neon" else nil
				)
			end
		end
	end
end

-- Finished stages look solid, the rest is a hologram.
function Rocket.paint(self: Rocket)
	local ghost = rgb(self.look.accent2)
	for _, piece in self.pieces do
		local part = piece.part
		if self.done[piece.stage] then
			part.Material = piece.material
			part.Color = piece.color
			part.Transparency = piece.transparency
			part.CanCollide = true
		else
			part.Material = Enum.Material.ForceField
			part.Color = ghost
			part.Transparency = 0.25
			part.CanCollide = false
		end
	end
end

function Rocket.setDone(self: Rocket, done: { boolean }, celebrate: boolean)
	for i in self.info.stages do
		if done[i] and not self.done[i] then
			self.done[i] = true
			if celebrate then
				local middle = self.cf.Position + Vector3.new(0, self.info.height / 2, 0)
				Fx.shockwave(self.cf.Position + Vector3.new(0, 2, 0), rgb(self.look.accent), 90, 1)
				Fx.pillar(self.cf.Position, rgb(self.look.accent), 26, 160, 1.4)
				Fx.burst(middle, rgb(self.look.accent), 60, 40, 1.6)
				Fx.shake(0.6)
				Fx.rumble("bump")
				for _, piece in self.pieces do
					if piece.stage == i then
						piece.part.Material = Enum.Material.Neon
						piece.part.Color = WHITE
						piece.part.Transparency = 0
						TweenService:Create(piece.part, TweenInfo.new(1.2, Enum.EasingStyle.Quad, Enum.EasingDirection.In), { Color = piece.color }):Play()
					end
				end
				task.delay(1.25, function()
					if not self.flying then
						self:paint()
					end
				end)
			end
		end
	end
	if not celebrate then
		self:paint()
	end
end

-- Moves every piece. lift = height above the pad.
function Rocket.move(self: Rocket, lift: number, wobble: number)
	local parts: { BasePart }, cfs: { CFrame } = {}, {}
	local base = self.cf * CFrame.new(0, lift, 0) * CFrame.Angles(math.sin(wobble * 3) * 0.004, 0, math.cos(wobble * 2.3) * 0.004)
	for i, piece in self.pieces do
		parts[i] = piece.part
		cfs[i] = base * piece.offset
	end
	workspace:BulkMoveTo(parts, cfs, Enum.BulkMoveMode.FireCFrameChanged)
end

Rocket.COUNTDOWN = 5

-- The whole launch: engines warm up, five seconds later the rocket leaves. Yields until it is gone.
-- each(height, seconds) runs every frame, for the camera.
function Rocket.launch(self: Rocket, flameId: string, each: ((number, number) -> ())?)
	if self.flying or self.gone then
		return
	end
	self.flying = true
	for i in self.info.stages do
		self.done[i] = true
	end
	self:paint()
	local flame = Cosmetics.byId[flameId] or Cosmetics.byId.flame_classic
	local tint, tint2 = rgb(flame.color), rgb(flame.color2 or flame.color)
	if flame.id == "flame_classic" then
		tint = rgb(self.info.flame)
	end
	local color = Particles.colors(WHITE, tint2, tint, tint)
	if flame.rainbow then
		color = Particles.colors(rgb(0xFF5C5C), rgb(0xFFD24A), rgb(0x5CFF7A), rgb(0x5C9BFF), rgb(0xC46BFF))
	end

	local plumes: { ParticleEmitter } = {}
	local smokes: { ParticleEmitter } = {}
	local s = self.info.height / 46
	for _, nozzle in self.nozzles do
		table.insert(plumes, Particles.emitter(nozzle, "flame", {
			Texture = Particles.DOT, Rate = 90, Lifetime = NumberRange.new(0.5, 0.9), Speed = NumberRange.new(40, 60), EmissionDirection = Enum.NormalId.Left,
			Size = Particles.numbers(5 * s, 7 * s, 1), Color = color, SpreadAngle = Vector2.new(5, 5), Enabled = false, LightEmission = 1, Brightness = 2,
		}))
	end
	local vent = Parts.disc(self.folder, 30, 0.4, self.cf * CFrame.new(0, 1.8, 0), WHITE, { transparency = 1 })
	table.insert(smokes, Particles.emitter(vent, "steam", {
		Rate = 60, Speed = NumberRange.new(26, 44), Size = Particles.numbers(8, 26), Lifetime = NumberRange.new(2, 3.6), Drag = 1.4,
		SpreadAngle = Vector2.new(85, 85), EmissionDirection = Enum.NormalId.Right, Enabled = false, Transparency = Particles.numbers(0.3, 0.6, 1),
	}))
	local light = Instance.new("PointLight")
	light.Color = tint
	light.Range = 60
	light.Brightness = 0
	light.Parent = self.nozzles[1]

	local roar: Sound? = nil
	local started = os.clock()
	local lit, left = false, false
	local lift = 0
	while true do
		local dt = task.wait()
		local t = os.clock() - started
		if t > Rocket.COUNTDOWN - 2 and not lit then
			lit = true
			roar = Audio.loop("rocket", self.nozzles[1])
			Fx.rumble("bump")
			Audio.play("ignition", self.nozzles[1])
			for _, emitter in smokes do
				emitter.Enabled = true
			end
		end
		if t > Rocket.COUNTDOWN - 0.8 then
			for _, emitter in plumes do
				emitter.Enabled = true
			end
			light.Brightness = 6
			Fx.shake(math.clamp(1.8 - lift / 300, 0.2, 1.8))
		end
		if t > Rocket.COUNTDOWN then
			if not left then
				left = true
				Audio.play("boom", self.nozzles[1])
				Fx.rumble("boom")
				Fx.shockwave(self.cf.Position + Vector3.new(0, 2, 0), tint, 240, 1.6)
			end
			local fly = t - Rocket.COUNTDOWN
			lift = 3 * fly ^ 2 + 1.1 * fly ^ 3
			self:move(lift, t)
			if fly > 3 then
				for _, emitter in smokes do
					emitter.Enabled = false
				end
			end
		elseif lit then
			self:move(math.random() * 0.12, t)
		end
		if each then
			each(lift, t)
		end
		if lift > 1500 or dt > 5 then
			break
		end
	end
	self.gone = true
	self.flying = false
	if roar then
		roar:Destroy()
	end
	for _, piece in self.pieces do
		piece.part:Destroy()
	end
	self.pieces = {}
	self.nozzles = {}
	task.delay(4, function()
		vent:Destroy()
	end)
end

function Rocket.step(self: Rocket, t: number)
	-- blinking lamps; faster while the engines burn
	local on = t * (if self.flying then 5 else 1) % 1 < 0.5
	for i, lamp in self.beacons do
		lamp.Transparency = if on == (i % 2 == 0) then 0 else 0.7
	end
end

return Rocket
