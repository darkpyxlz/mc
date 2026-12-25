--!strict
-- The jetpack, name tags above players, and the little mining drone.

local Players = game:GetService("Players")
local RunService = game:GetService("RunService")
local UserInputService = game:GetService("UserInputService")
local Workspace = game:GetService("Workspace")

local Grid = require("@game/ReplicatedStorage/Shared/Grid")
local Places = require("@game/ReplicatedStorage/Shared/Places")
local Rewards = require("@game/ReplicatedStorage/Shared/Rewards")
local Audio = require("./Audio")
local Build = require("./Build")
local Mining = require("./Mining")
local State = require("./State")
local Fx = require("./World/Fx")
local Particles = require("./World/Particles")
local Parts = require("./World/Parts")

local rgb = Parts.rgb

local Movement = {}

-- Jetpack ----------------------------------------------------------------------------------

local flames: { ParticleEmitter } = {}
local pack: Model? = nil
local airborne = 0

local function wear(character: Model)
	if pack then
		pack:Destroy()
		pack = nil
	end
	flames = {}
	if not State.me.passes.jetpack then
		return
	end
	local torso = (character:FindFirstChild("UpperTorso") or character:FindFirstChild("Torso")) :: BasePart?
	if not torso then
		return
	end
	local model = Instance.new("Model")
	model.Name = "Jetpack"
	local function piece(shape: string, size: Vector3, offset: CFrame, color: Color3, material: string?): Part
		local part = Parts.make(model, shape, size, torso.CFrame * offset, color, { material = material })
		part.Anchored = false
		part.Massless = true
		local weld = Instance.new("WeldConstraint")
		weld.Part0, weld.Part1 = torso, part
		weld.Parent = part
		return part
	end
	piece("Block", Vector3.new(1.1, 1.3, 0.5), CFrame.new(0, 0, 0.75), rgb(0x1C2440))
	piece("Block", Vector3.new(0.5, 0.5, 0.2), CFrame.new(0, 0.2, 1.05), rgb(0x5CE1FF), "Neon")
	for side = -1, 1, 2 do
		piece("Cylinder", Vector3.new(1.5, 0.6, 0.6), CFrame.new(side * 0.72, 0, 0.8) * Parts.UP, rgb(0xFF7A3D))
		local nozzle = piece("Cylinder", Vector3.new(0.3, 0.45, 0.45), CFrame.new(side * 0.72, -0.85, 0.8) * Parts.UP, rgb(0x9FB0CF), "Metal")
		local flame = Particles.emitter(nozzle, "flame", {
			Texture = Particles.DOT, Rate = 60, Size = Particles.numbers(0.9, 0.2), Speed = NumberRange.new(14, 20), Lifetime = NumberRange.new(0.15, 0.3),
			EmissionDirection = Enum.NormalId.Left, Enabled = false,
		})
		table.insert(flames, flame)
	end
	model.Parent = character
	pack = model
end

local function fly(dt: number)
	local character = State.player.Character
	local root = if character then character.PrimaryPart else nil
	local humanoid = if character then character:FindFirstChildOfClass("Humanoid") else nil
	if not root or not humanoid or not pack or Build.open then
		return
	end
	local grounded = humanoid.FloorMaterial ~= Enum.Material.Air
	airborne = if grounded then 0 else airborne + dt
	local held = humanoid.Jump or UserInputService:IsKeyDown(Enum.KeyCode.Space) or UserInputService:IsKeyDown(Enum.KeyCode.ButtonA)
	local on = held and airborne > 0.25 and humanoid.Health > 0
	if on then
		local v = root.AssemblyLinearVelocity
		local high = root.Position.Y > Places.HEIGHT + 150
		root.AssemblyLinearVelocity = Vector3.new(v.X, math.min(if high then 0 else 42, v.Y + dt * 260), v.Z)
	end
	for _, flame in flames do
		flame.Enabled = on
	end
end

-- Name tags -----------------------------------------------------------------------------------

local function tag(player: Player)
	local character = player.Character
	local head = character and character:WaitForChild("Head", 8)
	if not head or not head:IsA("BasePart") then
		return
	end
	local old = head:FindFirstChild("Tag")
	if old then
		old:Destroy()
	end
	local level: number = tonumber(player:GetAttribute("Level")) or 1
	local vip = player:GetAttribute("Vip") == true
	local title, color = Rewards.title(level)
	local gui = Instance.new("BillboardGui")
	gui.Name = "Tag"
	gui.Size = UDim2.fromOffset(200, 54)
	gui.StudsOffsetWorldSpace = Vector3.new(0, 2.6, 0)
	gui.MaxDistance = 110
	gui.LightInfluence = 0
	gui.Enabled = State.setting("names", true)
	local function line(text: string, size: number, y: number, tint: Color3)
		local label = Instance.new("TextLabel")
		label.BackgroundTransparency = 1
		label.Size = UDim2.new(1, 0, 0, size + 4)
		label.Position = UDim2.fromOffset(0, y)
		label.Font = Enum.Font.FredokaOne
		label.TextSize = size
		label.TextColor3 = tint
		label.Text = text
		label.Parent = gui
		local stroke = Instance.new("UIStroke")
		stroke.Thickness = 2
		stroke.Color = rgb(0x0B1026)
		stroke.Parent = label
	end
	line(`Lv {level}  {title}`, 16, 0, rgb(color))
	line((if vip then "👑 " else "") .. player.DisplayName, 21, 20, if vip then rgb(0xFFD24A) else Color3.new(1, 1, 1))
	gui.Parent = head
end

local function watch(player: Player)
	local function again()
		task.spawn(tag, player)
	end
	player.CharacterAdded:Connect(again)
	player:GetAttributeChangedSignal("Level"):Connect(again)
	player:GetAttributeChangedSignal("Vip"):Connect(again)
	if player.Character then
		again()
	end
end

-- The mining drone -----------------------------------------------------------------------------------

local drone: { part: Part, eye: Part, wing1: Part, wing2: Part, spot: Vector3 }? = nil
local shotAt = 0

local function makeDrone()
	if drone or not State.me.passes.mining_drone then
		return
	end
	local folder = Instance.new("Folder")
	folder.Name = "Drone"
	folder.Parent = Workspace
	local at = Places.plot(State.plot) * CFrame.new(0, 12, 20)
	local body = Parts.make(folder, "Ball", Vector3.one * 2, at, rgb(0xEDF2FF), { shadow = true })
	Particles.emitter(body, "spark", { Rate = 6, Size = Particles.numbers(0.4, 0), Color = Particles.colors(rgb(0x6BFF9E)) })
	drone = {
		part = body,
		eye = Parts.make(folder, "Ball", Vector3.one * 0.9, at, rgb(0x6BFF9E), { material = "Neon" }),
		wing1 = Parts.disc(folder, 1.6, 0.15, at, rgb(0x5CE1FF), { material = "Neon", transparency = 0.4 }),
		wing2 = Parts.disc(folder, 1.6, 0.15, at, rgb(0x5CE1FF), { material = "Neon", transparency = 0.4 }),
		spot = at.Position,
	}
end

local function flyDrone(dt: number, t: number)
	local d = drone
	if not d then
		return
	end
	local character = State.player.Character
	local root = if character then character.PrimaryPart else nil
	local plot = Places.plot(State.plot)
	local goal = if root and (root.Position - plot.Position).Magnitude < 180
		then (root.CFrame * CFrame.new(3.4, 3.6, 2)).Position
		else (plot * CFrame.new(math.sin(t * 0.4) * 24, 14, math.cos(t * 0.4) * 24)).Position
	d.spot = d.spot:Lerp(goal, 1 - math.exp(-dt * 4))
	local bob = Vector3.new(0, math.sin(t * 3) * 0.3, 0)
	-- it looks at the rock it is working on
	local patch = State.planet().patches[1]
	local x, _, z = Grid.cellCenter(patch.x + 1, 0, patch.z + 1)
	local rock = (plot * CFrame.new(x, 1, z)).Position
	local cf = CFrame.lookAt(d.spot + bob, rock)
	d.part.CFrame = cf
	d.eye.CFrame = cf * CFrame.new(0, 0.1, -0.75)
	d.wing1.CFrame = cf * CFrame.new(-1.5, 0.7, 0) * Parts.UP
	d.wing2.CFrame = cf * CFrame.new(1.5, 0.7, 0) * Parts.UP
	if t - shotAt > 2 and (d.spot - rock).Magnitude < 160 and not State.me.rocket.launched then
		shotAt = t
		Fx.line(cf.Position, rock, Mining.laserColor(), 0.3, 0.3)
		Fx.burst(rock, rgb(0x6BFF9E), 5, 14, 0.6)
	end
end

function Movement.start()
	for _, player in Players:GetPlayers() do
		watch(player)
	end
	Players.PlayerAdded:Connect(watch)
	local player = State.player
	local function dress()
		local character = player.Character
		if character then
			character:WaitForChild("HumanoidRootPart", 10)
			wear(character)
		end
	end
	player.CharacterAdded:Connect(function()
		task.wait(0.2)
		dress()
		Build.stop()
		Audio.play("teleport")
	end)
	State.on({ "passes" }, function()
		dress()
		makeDrone()
	end)
	State.on({ "settings" }, function()
		for _, other in Players:GetPlayers() do
			local character = other.Character
			local head = character and character:FindFirstChild("Head")
			local gui = head and head:FindFirstChild("Tag")
			if gui and gui:IsA("BillboardGui") then
				gui.Enabled = State.setting("names", true)
			end
		end
	end)
	task.spawn(dress)
	makeDrone()
	RunService.Heartbeat:Connect(function(dt: number)
		fly(dt)
		flyDrone(dt, os.clock())
	end)
end

return Movement
