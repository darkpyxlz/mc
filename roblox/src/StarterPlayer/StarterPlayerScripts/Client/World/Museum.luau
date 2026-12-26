--!strict
-- The museum walk: a plinth for every set of relics, along the bridge to the plaza. Its five
-- lamps show what was found, and a complete set shines into the sky.

local Places = require("@game/ReplicatedStorage/Shared/Places")
local Relics = require("@game/ReplicatedStorage/Shared/Relics")
local Fx = require("./Fx")
local Particles = require("./Particles")
local Parts = require("./Parts")

local rgb = Parts.rgb

local Museum = {}
Museum.__index = Museum

type Emblem = { part: Part, cf: CFrame, phase: number }

function Museum.new(parent: Instance, cf: CFrame, packed: string, mine: boolean)
	local folder = Instance.new("Folder")
	folder.Name = "Museum"
	local self = setmetatable({
		folder = folder,
		cf = cf,
		mine = mine,
		found = Relics.unpack(packed),
		plinths = {} :: { [string]: Folder },
		emblems = {} :: { [string]: Emblem },
	}, Museum)
	for i in Relics.sets do
		self:plinth(i)
	end
	folder.Parent = parent
	return self
end

export type Museum = typeof(Museum.new(nil :: any, CFrame.identity, "", false))

-- four on each side of the bridge, starting at the island
function Museum.spot(self: Museum, i: number): CFrame
	local side = if i % 2 == 1 then -1 else 1
	return self.cf * CFrame.new(side * 12.4, 0, Places.ISLAND_HALF + 22 + (i - 1) // 2 * 19) * CFrame.Angles(0, side * math.pi / 2, 0)
end

-- Draws one plinth, facing the bridge. Other people's islands only show sets that were started.
function Museum.plinth(self: Museum, i: number)
	local set = Relics.sets[i]
	local old = self.plinths[set.id]
	if old then
		old:Destroy()
		self.emblems[set.id] = nil
	end
	local count = Relics.count(self.found, set)
	if count == 0 and not self.mine then
		return
	end
	local stars = Relics.stars(self.found, set)
	local folder = Instance.new("Folder")
	folder.Name = set.id
	local cf = self:spot(i)
	local color, white, dark = rgb(set.color), rgb(0xEDF2FF), rgb(0x1C2650)
	Parts.disc(folder, 11, 1.4, cf * CFrame.new(0, -0.7, 0), rgb(0x2A3558), { solid = true })
	Parts.disc(folder, 11.6, 0.4, cf * CFrame.new(0, -0.5, 0), color, { material = "Neon", transparency = if count > 0 then 0 else 0.6 })
	Parts.make(folder, "Block", Vector3.new(4.8, 0.8, 4.8), cf * CFrame.new(0, 0.4, 0), dark, { solid = true })
	Parts.make(folder, "Block", Vector3.new(3.6, 4.4, 3.6), cf * CFrame.new(0, 3, 0), white, { solid = true, shadow = self.mine })
	Parts.make(folder, "Block", Vector3.new(4.6, 0.7, 4.6), cf * CFrame.new(0, 5.5, 0), dark)
	Parts.make(folder, "Block", Vector3.new(4.7, 0.25, 4.7), cf * CFrame.new(0, 5.1, 0), color, { material = "Neon" })
	for n, relic in set.relics do
		local has = self.found[relic.id] or 0
		Parts.make(
			folder, "Ball", Vector3.one * (if has > 1 then 0.95 else 0.75), cf * CFrame.new((n - 3) * 0.72, 4, -1.85),
			if has >= Relics.STARS then rgb(0xFFF3C4) elseif has > 0 then color else rgb(0x4A5478), { material = if has > 0 then "Neon" else "SmoothPlastic" }
		)
	end

	-- the emblem floats above it
	local at = cf * CFrame.new(0, 9, 0)
	local holder = Parts.make(folder, "Ball", Vector3.one, at, color, { transparency = 1 })
	local gui = Instance.new("BillboardGui")
	gui.Size = UDim2.fromScale(5.4, 5.4)
	gui.LightInfluence = 0
	gui.MaxDistance = 260
	gui.Adornee = holder
	gui.Parent = holder
	local label = Instance.new("TextLabel")
	label.BackgroundTransparency = 1
	label.Size = UDim2.fromScale(1, 1)
	label.TextScaled = true
	label.Font = Enum.Font.FredokaOne
	label.Text = if count > 0 then set.icon else "❔"
	label.TextTransparency = if count > 0 then 0 else 0.35
	label.Parent = gui
	if stars > 0 then
		Parts.disc(folder, 3 + stars, 90, cf * CFrame.new(0, 50, 0), color, { material = "Neon", transparency = 0.78 })
		Particles.emitter(holder, "spark", { Rate = 5 + stars * 3, Color = Particles.colors(rgb(0xFFFFFF), color), Speed = NumberRange.new(4, 8) })
	end
	folder.Parent = self.folder
	self.plinths[set.id] = folder
	self.emblems[set.id] = { part = holder, cf = at, phase = i }
end

-- New relics came in.
function Museum.set(self: Museum, packed: string)
	local before = self.found
	self.found = Relics.unpack(packed)
	for i, set in Relics.sets do
		local more, complete = false, Relics.stars(self.found, set) > Relics.stars(before, set)
		for _, relic in set.relics do
			more = more or self.found[relic.id] ~= before[relic.id]
		end
		if more then
			self:plinth(i)
			local spot = (self:spot(i) * CFrame.new(0, 9, 0)).Position
			Fx.burst(spot, rgb(set.color), if complete then 60 else 24, 26)
			if complete then
				Fx.pillar(spot, rgb(set.color), 16, 200, 1.6)
				Fx.shockwave(spot - Vector3.new(0, 8, 0), rgb(set.color), 60, 1)
			end
		end
	end
end

function Museum.step(self: Museum, now: number)
	for _, emblem in self.emblems do
		emblem.part.CFrame = emblem.cf + Vector3.new(0, math.sin(now * 1.3 + emblem.phase) * 0.5, 0)
	end
end

return Museum
