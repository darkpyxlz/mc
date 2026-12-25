--!strict
-- The solid ground of the world: plaza, islands, bridges and spawn points.
-- Everything that is only there to look good is made by each player's own device.

local Workspace = game:GetService("Workspace")

local Places = require("@game/ReplicatedStorage/Shared/Places")

local Plots = {}

local folder = Instance.new("Folder")
folder.Name = "Islands"
folder.Parent = Workspace

local owners: { [number]: Player } = {}
local built: { [number]: Model } = {}

local function part(parent: Instance, name: string, size: Vector3, cf: CFrame, color: number, material: Enum.Material): Part
	local p = Instance.new("Part")
	p.Name = name
	p.Anchored = true
	p.Size = size
	p.CFrame = cf
	p.Color = Color3.fromHex(string.format("%06X", color))
	p.Material = material
	p.TopSurface = Enum.SurfaceType.Smooth
	p.BottomSurface = Enum.SurfaceType.Smooth
	p.Parent = parent
	return p
end

local FLAT = CFrame.Angles(0, 0, math.pi / 2) -- turns a cylinder so its flat side is up

function Plots.buildPlaza()
	local model = Instance.new("Model")
	model.Name = "Plaza"
	local middle = CFrame.new(0, Places.HEIGHT, 0)
	local size = Places.PLAZA_RADIUS * 2
	local ground = part(model, "Ground", Vector3.new(8, size, size), middle * CFrame.new(0, -4, 0) * FLAT, 0x2B3358, Enum.Material.Slate)
	ground.Shape = Enum.PartType.Cylinder
	model.Parent = Workspace
end

-- Makes the ground of an island the first time somebody needs it.
local function build(index: number): Model
	local model = Instance.new("Model")
	model.Name = tostring(index)
	model:SetAttribute("Index", index)
	local middle = Places.plot(index)
	local half = Places.ISLAND_HALF

	part(model, "Ground", Vector3.new(half * 2, 8, half * 2), middle * CFrame.new(0, -4, 0), 0x57C84D, Enum.Material.Grass)

	local pad = part(
		model,
		"Pad",
		Vector3.new(8, Places.PAD_HALF * 2, Places.PAD_HALF * 2),
		middle * CFrame.new(0, -4, Places.PAD_Z) * FLAT,
		0x3B4A63,
		Enum.Material.Metal
	)
	pad.Shape = Enum.PartType.Cylinder
	local gapStart, gapEnd = half, -Places.PAD_Z - Places.PAD_HALF
	part(
		model,
		"PadBridge",
		Vector3.new(Places.BRIDGE_HALF * 2, 1.5, gapEnd - gapStart + 12),
		middle * CFrame.new(0, -0.75, -(gapStart + gapEnd) / 2),
		0x3B4A63,
		Enum.Material.Metal
	)

	-- a bridge to the plaza, for the inner ring
	if Places.radius(index) < 500 then
		local length = Places.radius(index) - half - Places.PLAZA_RADIUS + 6
		part(
			model,
			"Bridge",
			Vector3.new(Places.BRIDGE_HALF * 2, 1.5, length),
			middle * CFrame.new(0, -0.75, half + length / 2 - 2),
			0x3B4A63,
			Enum.Material.Metal
		)
	end

	local spawnPoint = Instance.new("SpawnLocation")
	spawnPoint.Name = "Spawn"
	spawnPoint.Anchored = true
	spawnPoint.CanCollide = false
	spawnPoint.CanQuery = false
	spawnPoint.CanTouch = false
	spawnPoint.Transparency = 1
	spawnPoint.Neutral = true
	spawnPoint.Duration = 0
	spawnPoint.Size = Vector3.new(6, 1, 6)
	spawnPoint.CFrame = middle * CFrame.new(Places.SPAWN) * CFrame.new(0, -2.5, 0)
	spawnPoint.Parent = model

	model.Parent = folder
	return model
end

-- Gives a player the first free island. Returns nil when the server is full.
function Plots.claim(player: Player): number?
	for index = 1, Places.PLOTS do
		if not owners[index] then
			owners[index] = player
			if not built[index] then
				built[index] = build(index)
			end
			return index
		end
	end
	return nil
end

function Plots.spawnPoint(index: number): SpawnLocation
	return (built[index] :: any).Spawn
end

function Plots.release(index: number)
	owners[index] = nil
end

function Plots.spawnCFrame(index: number): CFrame
	-- looking at the Core
	return Places.plot(index) * CFrame.new(Places.SPAWN)
end

return Plots
