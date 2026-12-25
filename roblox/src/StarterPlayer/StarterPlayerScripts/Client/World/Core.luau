--!strict
-- The Core: the glowing heart of an island. Everything a factory makes ends up in here.

local Particles = require("./Particles")
local Parts = require("./Parts")

local rgb = Parts.rgb

local Core = {}
Core.__index = Core

type Mover = { part: BasePart, offset: CFrame, speed: number, tilt: CFrame, middle: CFrame }

local function ring(self: any, y: number, radius: number, n: number, thick: number, color: Color3, speed: number, tilt: CFrame, gaps: boolean)
	local long = 2 * radius * math.tan(math.pi / n) * (if gaps then 0.62 else 1.02)
	for i = 1, n do
		local a = i / n * math.pi * 2
		local offset = CFrame.Angles(0, a, 0) * CFrame.new(radius, 0, 0)
		local middle = CFrame.new(0, y, 0)
		local part = Parts.make(self.folder, "Block", Vector3.new(thick, thick, long), self.cf * middle * tilt * offset, color, { material = "Neon" })
		table.insert(self.movers, { part = part, offset = offset, speed = speed, tilt = tilt, middle = middle })
	end
end

function Core.new(parent: Instance, cf: CFrame, accent: number, accent2: number, detail: number)
	local folder = Instance.new("Folder")
	folder.Name = "Core"
	local self = setmetatable({
		folder = folder,
		cf = cf,
		movers = {} :: { Mover },
		orb = nil :: any,
		column = nil :: any,
		light = nil :: any,
		pulse = 0,
		color = rgb(accent),
		sparks = nil :: any,
	}, Core)

	local dark, white = rgb(0x141B36), rgb(0xEDF2FF)
	local a, a2 = rgb(accent), rgb(accent2)
	local function box(w: number, h: number, d: number, x: number, y: number, z: number, color: Color3, options: Parts.Options?, turn: CFrame?): Part
		return Parts.make(folder, "Block", Vector3.new(w, h, d), cf * CFrame.new(x, y, z) * (turn or CFrame.identity), color, options)
	end

	-- floor and the three rings of intakes, one for each building level
	box(15.9, 0.6, 15.9, 0, 0.35, 0, dark, { solid = true })
	for level = 0, 2 do
		local y = level * 8
		box(15.6, 0.7, 15.6, 0, y + 0.9, 0, white, { solid = true, shadow = true })
		box(16, 0.3, 16, 0, y + 0.55, 0, a, { material = "Neon" })
		box(13.4, 4.2, 13.4, 0, y + 3.2, 0, dark, { solid = true })
		box(15.2, 1.4, 15.2, 0, y + 5.9, 0, white, { solid = true })
		if detail > 0 then
			-- glowing slots that swallow the items
			for side = 0, 3 do
				local turn = CFrame.Angles(0, side * math.pi / 2, 0)
				for i = -1.5, 1.5 do
					Parts.make(folder, "Block", Vector3.new(2.6, 2.8, 0.3), cf * CFrame.new(0, y + 2.7, 0) * turn * CFrame.new(i * 3.9, 0, 6.75), a2:Lerp(dark, 0.25), { material = "Neon" })
				end
			end
		end
	end
	self.column = Parts.disc(folder, 11, 4, cf * CFrame.new(0, 25.4, 0), a, { material = "Neon", transparency = 0.2 })
	for x = -1, 1, 2 do
		for z = -1, 1, 2 do
			box(2.2, 26, 2.2, x * 7.2, 13, z * 7.2, white, { solid = true, shadow = true })
			box(0.7, 24, 0.7, x * 8.15, 13, z * 8.15, a, { material = "Neon" }, CFrame.Angles(0, math.pi / 4, 0))
			box(1.6, 9, 1.6, x * 6.1, 29, z * 6.1, dark, nil, CFrame.Angles(z * -0.35, 0, x * 0.35))
			box(0.8, 7, 0.8, x * 5.2, 31.2, z * 5.2, a2, { material = "Neon" }, CFrame.Angles(z * -0.35, 0, x * 0.35))
		end
	end

	-- the star in the middle
	self.orb = Parts.make(folder, "Ball", Vector3.one * 7, cf * CFrame.new(0, 34, 0), a:Lerp(Color3.new(1, 1, 1), 0.35), { material = "Neon" })
	Parts.disc(folder, 1.6, 420, cf * CFrame.new(0, 244, 0), a, { material = "Neon", transparency = 0.6 })
	Parts.disc(folder, 0.5, 420, cf * CFrame.new(0, 244, 0), Color3.new(1, 1, 1), { material = "Neon", transparency = 0.2 })
	if detail > 0 then
		Parts.make(folder, "Ball", Vector3.one * 9.4, cf * CFrame.new(0, 34, 0), a2, { material = "ForceField" })
		ring(self, 34, 7.4, 14, 0.7, a2, 1.1, CFrame.Angles(0.5, 0, 0.2), false)
		ring(self, 34, 9.2, 10, 0.5, Color3.new(1, 1, 1), -0.7, CFrame.Angles(-0.35, 0, 0.45), true)
		for level = 0, 2 do
			ring(self, level * 8 + 7.3, 9.4, 12, 0.45, if level % 2 == 0 then a else a2, if level % 2 == 0 then 0.6 else -0.6, CFrame.identity, true)
		end
		local light = Instance.new("PointLight")
		light.Color = a
		light.Range = 56
		light.Brightness = 1.1
		light.Parent = self.orb
		self.light = light
		self.sparks = Particles.emitter(self.orb, "orbit", {
			Rate = 18, Size = Particles.numbers(0.2, 1.1, 0), Speed = NumberRange.new(-9, -5), Color = Particles.colors(Color3.new(1, 1, 1), a),
		})
	end
	folder.Parent = parent
	return self
end

export type Core = typeof(Core.new(nil :: any, CFrame.identity, 0, 0, 1))

-- Lights up for a moment, when something was sold.
function Core.beat(self: Core, strength: number)
	self.pulse = math.min(1.4, self.pulse + strength)
end

function Core.step(self: Core, dt: number, t: number)
	if #self.movers == 0 then
		return
	end
	local parts: { BasePart }, cfs: { CFrame } = {}, {}
	for i, m in self.movers do
		parts[i] = m.part
		cfs[i] = self.cf * m.middle * m.tilt * CFrame.Angles(0, t * m.speed, 0) * m.offset
	end
	table.insert(parts, self.orb)
	table.insert(cfs, self.cf * CFrame.new(0, 34 + math.sin(t * 1.4) * 0.6, 0) * CFrame.Angles(0, t * 0.5, 0))
	workspace:BulkMoveTo(parts, cfs, Enum.BulkMoveMode.FireCFrameChanged)
	if self.pulse > 0.01 then
		self.pulse *= math.exp(-dt * 5)
		self.orb.Size = Vector3.one * (7 + self.pulse * 1.6)
		if self.light then
			self.light.Brightness = 1.1 + self.pulse * 2
		end
	end
end

return Core
