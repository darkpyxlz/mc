--!strict
-- The dock at the edge of an island where the scout ships stand, take off and come home.

local Places = require("@game/ReplicatedStorage/Shared/Places")
local Scouts = require("@game/ReplicatedStorage/Shared/Scouts")
local Audio = require("../Audio")
local Particles = require("./Particles")
local Parts = require("./Parts")

local rgb = Parts.rgb

local Dock = {}
Dock.__index = Dock

Dock.PADS = { 50, 76, 102 } -- how far to the side each ship stands
Dock.Z = Places.ISLAND_HALF + 17
local FLIGHT = 3.4 -- seconds a take-off or a landing takes
local COLORS = { 0x39C6FF, 0xFF6BD6, 0xFFC83D }

type Ship = {
	home: CFrame,
	parts: { BasePart },
	offsets: { CFrame },
	folder: Folder,
	flame: ParticleEmitter,
	gift: BillboardGui,
	trip: string,
	back: number, -- server time
	left: number, -- clock when we saw it leave, 0 = we did not
	shown: number, -- how far it is on its way in the picture, 0 = parked, 1 = gone
}

-- a little saucer
local function build(folder: Folder, home: CFrame, color: Color3, fine: boolean): ({ BasePart }, { CFrame })
	local parts: { BasePart }, offsets: { CFrame } = {}, {}
	local function add(shape: string, size: Vector3, offset: CFrame, tint: Color3, options: Parts.Options?): BasePart
		local part = Parts.make(folder, shape, size, home * offset, tint, options)
		table.insert(parts, part)
		table.insert(offsets, offset)
		return part
	end
	local function disc(width: number, height: number, y: number, tint: Color3, options: Parts.Options?)
		add("Cylinder", Vector3.new(height, width, width), CFrame.new(0, y, 0) * Parts.UP, tint, options)
	end
	local white, grey, dark = rgb(0xF3F6FF), rgb(0xC3CCE6), rgb(0x2A3558)
	add("Block", Vector3.one, CFrame.new(0, 2.6, 0), dark, { transparency = 1 }) -- effects hang on this one
	disc(8, 1, 2, grey)
	disc(12.6, 1, 2.9, white, { shadow = fine })
	disc(13.2, 0.4, 2.9, color, { material = "Neon" })
	disc(8.4, 1, 3.8, white)
	disc(6.4, 0.5, 4.5, color, { material = "Neon", transparency = 0.2 })
	add("Ball", Vector3.one * 5.6, CFrame.new(0, 4.4, 0), rgb(0x9BE8FF), { material = "Glass", transparency = 0.35 })
	for i = 1, 3 do
		local turn = CFrame.Angles(0, i / 3 * math.pi * 2, 0)
		add("Block", Vector3.new(0.7, 2, 0.7), turn * CFrame.new(3.2, 1, 0) * CFrame.Angles(0, 0, 0.25), dark)
	end
	if fine then
		-- the pilot: two eyes behind the glass
		add("Ball", Vector3.one * 2.6, CFrame.new(0, 5, 0), color)
		for side = -1, 1, 2 do
			add("Ball", Vector3.one * 0.7, CFrame.new(side * 0.6, 5.3, -1.1), rgb(0x10142A))
		end
		for i = 1, 8 do
			add("Ball", Vector3.one * 0.9, CFrame.Angles(0, i / 8 * math.pi * 2, 0) * CFrame.new(5.4, 2.4, 0), if i % 2 == 0 then color else white, { material = "Neon" })
		end
	end
	return parts, offsets
end

function Dock.new(parent: Instance, cf: CFrame, fleet: { { any } }, accent: number, mine: boolean)
	local folder = Instance.new("Folder")
	folder.Name = "Dock"
	local self = setmetatable({ folder = folder, cf = cf, mine = mine, ships = {} :: { Ship } }, Dock)

	local middle = cf * CFrame.new(Dock.PADS[2], 0, Dock.Z)
	Parts.make(folder, "Block", Vector3.new(84, 2, 36), middle * CFrame.new(0, -1.1, -2), rgb(0x2A3558), { solid = true })
	Parts.make(folder, "Block", Vector3.new(84.8, 0.5, 36.8), middle * CFrame.new(0, -1, -2), rgb(accent), { material = "Neon" })
	Parts.make(folder, "Block", Vector3.new(60, 8, 22), middle * CFrame.new(0, -6, -2), rgb(0x1C2650))
	for i, x in Dock.PADS do
		local pad = cf * CFrame.new(x, 0, Dock.Z)
		local color = rgb(COLORS[i])
		Parts.disc(folder, 21, 0.3, pad * CFrame.new(0, -0.05, 0), color, { material = "Neon", transparency = if fleet[i] then 0 else 0.6 })
		Parts.disc(folder, 19.4, 0.36, pad * CFrame.new(0, -0.03, 0), rgb(0x141B36))
		Parts.make(folder, "Block", Vector3.new(6, 0.1, 1), pad * CFrame.new(0, 0.16, 0), color, { material = "Neon", transparency = 0.3 })
		Parts.make(folder, "Block", Vector3.new(1, 0.1, 6), pad * CFrame.new(0, 0.16, 0), color, { material = "Neon", transparency = 0.3 })
	end
	folder.Parent = parent
	self:set(fleet)
	return self
end

export type Dock = typeof(Dock.new(nil :: any, CFrame.identity, {}, 0, false))

-- The ships of this island: { trip or "", back } for each one that has joined.
function Dock.set(self: Dock, fleet: { { any } })
	for i, row in fleet do
		local ship = self.ships[i]
		if not ship then
			local folder = Instance.new("Folder")
			folder.Name = Scouts.ships[i].name
			local home = self.cf * CFrame.new(Dock.PADS[i], 0.2, Dock.Z) * CFrame.Angles(0, math.pi, 0)
			local parts, offsets = build(folder, home, rgb(COLORS[i]), self.mine)
			local flame = Particles.emitter(parts[1], "ember", {
				Enabled = false, Rate = 60, EmissionDirection = Enum.NormalId.Bottom, Speed = NumberRange.new(16, 26), Size = Particles.numbers(1.6, 0.3),
				Color = Particles.colors(rgb(0xFFFFFF), rgb(COLORS[i])),
			})
			local gift = Instance.new("BillboardGui")
			gift.Size = UDim2.fromScale(6, 6)
			gift.StudsOffsetWorldSpace = Vector3.new(0, 9, 0)
			gift.LightInfluence = 0
			gift.MaxDistance = 400
			gift.Enabled = false
			gift.Parent = parts[1]
			local label = Instance.new("TextLabel")
			label.BackgroundTransparency = 1
			label.Size = UDim2.fromScale(1, 1)
			label.TextScaled = true
			label.Text = "🎁"
			label.Parent = gift
			folder.Parent = self.folder
			ship = {
				home = home, parts = parts, offsets = offsets, folder = folder, flame = flame, gift = gift,
				-- one that is away already when we get here is not seen leaving
				trip = row[1], back = row[2], left = 0, shown = 0,
			}
			self.ships[i] = ship
		elseif row[1] ~= "" and row[2] ~= ship.back then
			ship.left = os.clock()
			if self.mine then
				Audio.play("whoosh", ship.parts[1] :: Part, 0.8)
			end
		end
		ship.trip, ship.back = row[1], row[2]
	end
end

-- now = the time on the server
function Dock.step(self: Dock, now: number)
	for _, ship in self.ships do
		local away = 0
		if ship.trip ~= "" and ship.back > now then
			local rising = if ship.left > 0 then (os.clock() - ship.left) / FLIGHT else 1
			away = math.min(1, rising, (ship.back - now) / FLIGHT)
		end
		if away ~= ship.shown then
			if ship.shown == 1 and self.mine then
				Audio.play("whoosh", ship.parts[1] :: Part, 0.7)
			end
			ship.shown = away
			ship.folder.Parent = if away >= 1 then nil else self.folder
			ship.flame.Enabled = away > 0 and away < 1
			-- straight up first, then off into the distance
			local up = away * away * (3 - 2 * away)
			local far = away ^ 4
			local cf = ship.home * CFrame.new(far * 420, up * 46 + far * 190, -far * 260) * CFrame.Angles(-far * 0.5, up * 7, -far * 0.6)
			local cfs: { CFrame } = {}
			for k, offset in ship.offsets do
				cfs[k] = cf * offset
			end
			workspace:BulkMoveTo(ship.parts, cfs, Enum.BulkMoveMode.FireCFrameChanged)
		end
		ship.gift.Enabled = self.mine and ship.trip ~= "" and away == 0
	end
end

return Dock
