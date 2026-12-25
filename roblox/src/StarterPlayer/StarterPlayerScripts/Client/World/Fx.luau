--!strict
-- Short effects: bursts, shockwaves, floating numbers and camera shake.

local RunService = game:GetService("RunService")
local TweenService = game:GetService("TweenService")
local Workspace = game:GetService("Workspace")

local State = require("../State")
local Particles = require("./Particles")
local Parts = require("./Parts")

local Fx = {}

local folder = Instance.new("Folder")
folder.Name = "Effects"
folder.Parent = Workspace

-- Invisible parts that effects are attached to. They are used again and again.
local anchors: { Part } = {}
local function anchor(position: Vector3, seconds: number): Part
	local part = table.remove(anchors)
	if not part then
		part = Parts.make(folder, "Block", Vector3.new(0.2, 0.2, 0.2), CFrame.identity, Color3.new(), { transparency = 1, name = "Anchor" })
	end
	local ready = part :: Part
	ready.CFrame = CFrame.new(position)
	task.delay(seconds, function()
		ready:ClearAllChildren()
		table.insert(anchors, ready)
	end)
	return ready
end

function Fx.near(position: Vector3, distance: number): boolean
	local camera = Workspace.CurrentCamera
	return camera ~= nil and (camera.CFrame.Position - position).Magnitude < distance
end

-- Sparks flying in all directions.
function Fx.burst(position: Vector3, color: Color3, count: number, speed: number?, size: number?)
	if not Fx.near(position, 420) then
		return
	end
	local at = anchor(position, 2)
	local s = size or 1
	local emitter = Particles.emitter(at, "spark", {
		Rate = 0,
		Texture = Particles.DOT,
		Color = Particles.colors(Color3.new(1, 1, 1), color, color),
		Speed = NumberRange.new((speed or 14) * 0.5, speed or 14),
		Lifetime = NumberRange.new(0.4, 1),
		Size = Particles.numbers(s, s * 0.7, 0),
		Drag = 3,
		Acceleration = Vector3.new(0, -12, 0),
	})
	emitter:Emit(math.max(1, math.floor(count * Particles.amount)))
end

-- A ring of light racing outwards along the ground.
function Fx.shockwave(position: Vector3, color: Color3, width: number, seconds: number?)
	if not Fx.near(position, 600) then
		return
	end
	local time = seconds or 0.6
	local ring = Parts.disc(folder, 1, 0.25, CFrame.new(position), color, { material = "Neon", transparency = 0.35 })
	local tween = TweenService:Create(ring, TweenInfo.new(time, Enum.EasingStyle.Quart, Enum.EasingDirection.Out), {
		Size = Vector3.new(0.1, width, width), Transparency = 1,
	})
	tween:Play()
	task.delay(time + 0.05, function()
		ring:Destroy()
	end)
end

-- A beam of light from the ground to the sky.
function Fx.pillar(position: Vector3, color: Color3, width: number, height: number, seconds: number)
	local part = Parts.disc(folder, width, height, CFrame.new(position + Vector3.new(0, height / 2, 0)), color, { material = "Neon", transparency = 0.25 })
	TweenService:Create(part, TweenInfo.new(seconds, Enum.EasingStyle.Quad, Enum.EasingDirection.Out), {
		Size = Vector3.new(height, 0.2, 0.2), Transparency = 1,
	}):Play()
	task.delay(seconds + 0.05, function()
		part:Destroy()
	end)
end

-- A line of light between two points, for lasers and lightning.
function Fx.line(from: Vector3, to: Vector3, color: Color3, width: number, seconds: number)
	local long = (to - from).Magnitude
	if long < 0.1 then
		return
	end
	local part = Parts.make(folder, "Block", Vector3.new(width, width, long), CFrame.lookAt((from + to) / 2, to), color, { material = "Neon" })
	TweenService:Create(part, TweenInfo.new(seconds), { Size = Vector3.new(0.05, 0.05, long), Transparency = 1 }):Play()
	task.delay(seconds + 0.05, function()
		part:Destroy()
	end)
end

function Fx.lightning(from: Vector3, to: Vector3, color: Color3)
	local last = from
	for i = 1, 5 do
		local point = from:Lerp(to, i / 5)
		if i < 5 then
			point += Vector3.new(math.random() * 6 - 3, math.random() * 4 - 2, math.random() * 6 - 3)
		end
		Fx.line(last, point, color, 0.5, 0.25)
		last = point
	end
end

-- Text that floats up from a place in the world.
local popups = 0
function Fx.popup(position: Vector3, text: string, color: Color3, size: number?)
	if popups > 24 or not Fx.near(position, 260) then
		return
	end
	popups += 1
	local at = Parts.make(folder, "Block", Vector3.new(0.2, 0.2, 0.2), CFrame.new(position), color, { transparency = 1 })
	local gui = Instance.new("BillboardGui")
	gui.Size = UDim2.fromOffset(240, 50)
	gui.AlwaysOnTop = true
	gui.LightInfluence = 0
	gui.Adornee = at
	gui.Parent = at
	local label = Instance.new("TextLabel")
	label.BackgroundTransparency = 1
	label.Size = UDim2.fromScale(1, 1)
	label.Font = Enum.Font.FredokaOne
	label.Text = text
	label.TextColor3 = color
	label.TextSize = (size or 24) * 0.4
	label.Parent = gui
	local stroke = Instance.new("UIStroke")
	stroke.Thickness = 2.5
	stroke.Color = Color3.fromRGB(10, 14, 34)
	stroke.Parent = label
	TweenService:Create(label, TweenInfo.new(0.22, Enum.EasingStyle.Back), { TextSize = size or 24 }):Play()
	TweenService:Create(at, TweenInfo.new(1.3, Enum.EasingStyle.Quad), { CFrame = CFrame.new(position + Vector3.new(0, 7, 0)) }):Play()
	task.delay(0.85, function()
		TweenService:Create(label, TweenInfo.new(0.45), { TextTransparency = 1 }):Play()
		TweenService:Create(stroke, TweenInfo.new(0.45), { Transparency = 1 }):Play()
	end)
	task.delay(1.35, function()
		popups -= 1
		at:Destroy()
	end)
end

-- Camera shake --------------------------------------------------------------------------------

local shake = 0

function Fx.shake(amount: number)
	if State.setting("shake", true) then
		shake = math.max(shake, amount)
	end
end

-- Controllers and phones vibrate: "click" is a tap, "bump" a hit, "boom" an explosion.
local RUMBLES: { [string]: Enum.HapticEffectType } = {
	click = Enum.HapticEffectType.UIClick, bump = Enum.HapticEffectType.GameplayCollision, boom = Enum.HapticEffectType.GameplayExplosion,
}
local rumbles: { [string]: HapticEffect } = {}
function Fx.rumble(kind: string)
	if not State.setting("rumble", true) then
		return
	end
	local effect = rumbles[kind]
	if not effect then
		effect = Instance.new("HapticEffect")
		effect.Name = `Rumble_{kind}`
		effect.Type = RUMBLES[kind]
		effect.Parent = folder
		rumbles[kind] = effect
	end
	effect:Play()
end

function Fx.start()
	RunService:BindToRenderStep("Shake", Enum.RenderPriority.Camera.Value + 5, function(dt: number)
		if shake > 0.01 then
			local camera = Workspace.CurrentCamera
			local t = os.clock() * 34
			camera.CFrame *= CFrame.new(math.sin(t) * shake * 0.5, math.sin(t * 1.3 + 1) * shake * 0.5, 0)
				* CFrame.Angles(math.sin(t * 0.9) * shake * 0.008, math.sin(t * 1.1 + 2) * shake * 0.008, 0)
			shake *= math.exp(-dt * 4.5)
		end
	end)
end

return Fx
