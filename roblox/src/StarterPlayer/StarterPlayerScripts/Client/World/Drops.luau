--!strict
-- Falling stars. They land on your island, and whoever owns it can pick them up.

local TweenService = game:GetService("TweenService")
local Workspace = game:GetService("Workspace")

local Format = require("@game/ReplicatedStorage/Shared/Format")
local Places = require("@game/ReplicatedStorage/Shared/Places")
local Audio = require("../Audio")
local Net = require("../Net")
local State = require("../State")
local Fx = require("./Fx")
local Particles = require("./Particles")
local Parts = require("./Parts")

local rgb = Parts.rgb
local FALL = 1.6 -- seconds in the air

type Drop = {
	id: number,
	kind: string,
	spot: Vector3,
	from: Vector3,
	lands: number,
	ends: number,
	folder: Folder,
	rock: Part,
	landed: boolean,
	asked: boolean,
}

local Drops = {}

local drops: { [number]: Drop } = {}
local folder = Instance.new("Folder")
folder.Name = "Drops"

-- color of each kind: main, light
local COLORS: { [string]: { number } } = { meteor = { 0xFF8A3D, 0xFFE27A }, flux = { 0x8F7BFF, 0xC9B8FF } }

function Drops.words(reward: any): string
	local parts = {}
	if reward.credits then
		table.insert(parts, `+{Format.credits(reward.credits)}`)
	end
	if reward.flux and reward.flux > 0 then
		table.insert(parts, `+{reward.flux} Flux`)
	end
	return table.concat(parts, "  ")
end

local function add(info: any)
	local plot = Places.plot(State.plot)
	local spot = (plot * CFrame.new(info.x, 0.6, info.z)).Position
	local tint = COLORS[info.kind] or COLORS.meteor
	local own = Instance.new("Folder")
	own.Name = "Drop"
	local rock = Parts.make(own, "Block", Vector3.one * 2.6, CFrame.new(spot + Vector3.new(0, 900, 0)), rgb(tint[2]), { material = "Neon" })
	local a0, a1 = Parts.attachment(rock, Vector3.new(0, 1.4, 0)), Parts.attachment(rock, Vector3.new(0, -1.4, 0))
	local trail = Instance.new("Trail")
	trail.Attachment0, trail.Attachment1 = a0, a1
	trail.Color = Particles.colors(rgb(tint[2]), rgb(tint[1]))
	trail.Transparency = Particles.numbers(0, 1)
	trail.LightEmission = 1
	trail.Lifetime = 0.6
	trail.WidthScale = Particles.numbers(1, 0)
	trail.FaceCamera = true
	trail.Parent = rock
	Particles.emitter(rock, "ember", { Rate = 40, Size = Particles.numbers(1.6, 0), Color = Particles.colors(rgb(tint[2]), rgb(tint[1])) })
	own.Parent = folder
	drops[info.id] = {
		id = info.id,
		kind = info.kind,
		spot = spot,
		from = spot + Vector3.new(math.random(-90, 90), 220, math.random(-90, 90)),
		lands = info.lands,
		ends = info.ends,
		folder = own,
		rock = rock,
		landed = false,
		asked = false,
	}
end

local function vanish(drop: Drop)
	drops[drop.id] = nil
	drop.folder:Destroy()
end

local function reward(drop: Drop, result: any)
	local tint = rgb((COLORS[drop.kind] or COLORS.meteor)[2])
	Fx.burst(drop.spot + Vector3.new(0, 2, 0), tint, 30, 30, 1.2)
	Fx.shockwave(drop.spot, tint, 26, 0.5)
	Fx.popup(drop.spot + Vector3.new(0, 4, 0), Drops.words(result.reward), tint, 30)
	Audio.play("reward", nil, 1.15)
end

function Drops.catch(drop: Drop)
	if drop.asked or not drop.landed then
		return
	end
	drop.asked = true
	Net.send("catch", { drop.id }, function(result)
		reward(drop, result)
		vanish(drop)
	end, function()
		drop.asked = false
	end)
end

-- Catches a landed star the ray points at. Returns true if there was one.
function Drops.click(ray: Ray): boolean
	for _, drop in drops do
		if drop.landed then
			local middle = drop.spot + Vector3.new(0, 2, 0)
			local along = (middle - ray.Origin):Dot(ray.Direction.Unit)
			if along > 0 and (ray.Origin + ray.Direction.Unit * along - middle).Magnitude < 5 then
				Drops.catch(drop)
				return true
			end
		end
	end
	return false
end

-- the closest star that has landed, for the guide arrow
function Drops.nearest(): Vector3?
	for _, drop in drops do
		if drop.landed then
			return drop.spot
		end
	end
	return nil
end

local function land(drop: Drop)
	drop.landed = true
	local tint = COLORS[drop.kind] or COLORS.meteor
	local color = rgb(tint[1])
	Audio.play("impact", drop.rock)
	Fx.shockwave(drop.spot, color, 40, 0.7)
	Fx.burst(drop.spot, color, 40, 42, 1.4)
	Fx.shake(0.35)
	Fx.rumble("bump")
	drop.rock:ClearAllChildren()
	drop.rock.Size = Vector3.new(2, 3.4, 2)
	-- a column of light shows where it is
	local column = Parts.disc(drop.folder, 2.4, 70, CFrame.new(drop.spot + Vector3.new(0, 35, 0)), rgb(tint[2]), { material = "Neon", transparency = 0.65 })
	TweenService:Create(column, TweenInfo.new(0.9, Enum.EasingStyle.Sine, Enum.EasingDirection.InOut, -1, true), { Transparency = 0.85 }):Play()
	Parts.disc(drop.folder, 9, 0.3, CFrame.new(drop.spot), color, { material = "Neon", transparency = 0.4 })
	Particles.emitter(drop.rock, "spark", { Rate = 16, Color = Particles.colors(rgb(tint[2])) })
	local light = Instance.new("PointLight")
	light.Color = color
	light.Range = 24
	light.Brightness = 3
	light.Parent = drop.rock
end

function Drops.start()
	folder.Parent = Workspace
	Net.on("drop", add)
	Net.on("caught", function(id: number, result: any)
		local drop = drops[id]
		if drop then
			reward(drop, result)
			vanish(drop)
		end
	end)
end

function Drops.clear()
	for _, drop in table.clone(drops) do
		vanish(drop)
	end
end

function Drops.step(t: number)
	if not next(drops) then
		return
	end
	local now = State.now()
	local character = State.player.Character
	local root = if character then character.PrimaryPart else nil
	for _, drop in table.clone(drops) do
		if now > drop.ends then
			vanish(drop)
		elseif not drop.landed then
			local left = (drop.lands - now) / FALL
			if left <= 0 then
				land(drop)
			elseif left <= 1 then
				drop.rock.CFrame = CFrame.new(drop.spot:Lerp(drop.from, left)) * CFrame.Angles(t * 9, t * 7, 0)
			end
		else
			drop.rock.CFrame = CFrame.new(drop.spot + Vector3.new(0, 2.6 + math.sin(t * 3) * 0.5, 0)) * CFrame.Angles(0, t * 2, 0.35)
			if root and (root.Position - drop.spot).Magnitude < 9 then
				Drops.catch(drop)
			end
		end
	end
end

return Drops
