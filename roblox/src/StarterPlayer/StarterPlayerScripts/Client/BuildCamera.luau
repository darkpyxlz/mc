--!strict
-- The camera used while building: it floats above the island and has nothing to do with the
-- character. Two views: tilted (3D) and straight down (2D).

local GuiService = game:GetService("GuiService")
local RunService = game:GetService("RunService")
local UserInputService = game:GetService("UserInputService")
local Workspace = game:GetService("Workspace")

local Grid = require("@game/ReplicatedStorage/Shared/Grid")
local Places = require("@game/ReplicatedStorage/Shared/Places")
local State = require("./State")

local BuildCamera = {}

BuildCamera.active = false
BuildCamera.topDown = false

-- where the camera should be; the picture follows smoothly. x and z are on the island.
local goal = { x = 0, z = 0, yaw = 0, pitch = 0.95, far = 80 }
local at = { x = 0, z = 0, yaw = 0, pitch = 0.95, far = 80 }
local level = 0
local height = 0
local rotating = false

local MIN_FAR, MAX_FAR = 26, 260

local function controls(on: boolean)
	-- the character stands still while building
	pcall(function()
		local scripts = State.player:FindFirstChild("PlayerScripts") :: any
		local module = scripts and scripts:FindFirstChild("PlayerModule")
		if module then
			local moves = (require :: any)(module):GetControls()
			if on then
				moves:Enable()
			else
				moves:Disable()
			end
		end
	end)
	pcall(function()
		GuiService.TouchControlsEnabled = on
	end)
end

local function clampGoal()
	local half = Places.ISLAND_HALF
	goal.x = math.clamp(goal.x, -half, half)
	goal.z = math.clamp(goal.z, -half, half)
	goal.far = math.clamp(goal.far, MIN_FAR, MAX_FAR)
	if not BuildCamera.topDown then
		goal.pitch = math.clamp(goal.pitch, 0.35, 1.45)
	end
end

-- Moves over the ground. right and up are in studs on the screen.
function BuildCamera.pan(right: number, up: number)
	local s, c = math.sin(goal.yaw), math.cos(goal.yaw)
	goal.x += c * right - s * up
	goal.z += -s * right - c * up
	clampGoal()
end

-- Drags the ground along with the mouse or finger, in pixels.
function BuildCamera.drag(dx: number, dy: number)
	local camera = Workspace.CurrentCamera
	local perPixel = 2 * math.tan(math.rad(camera.FieldOfView / 2)) * at.far / math.max(1, camera.ViewportSize.Y)
	BuildCamera.pan(-dx * perPixel, dy * perPixel / math.max(0.5, math.sin(at.pitch)))
	-- dragging must feel stuck to the finger
	at.x, at.z = goal.x, goal.z
end

function BuildCamera.turn(yaw: number, pitch: number)
	goal.yaw += yaw
	if not BuildCamera.topDown then
		goal.pitch += pitch
	end
	clampGoal()
end

function BuildCamera.zoom(factor: number)
	goal.far *= factor
	clampGoal()
end

function BuildCamera.setTopDown(on: boolean)
	BuildCamera.topDown = on
	if on then
		goal.pitch = math.pi / 2 - 0.001
		goal.yaw = math.round(goal.yaw / (math.pi / 2)) * (math.pi / 2)
	else
		goal.pitch = 0.95
	end
end

function BuildCamera.setLevel(y: number)
	level = y
end

function BuildCamera.lookAt(x: number, z: number, far: number?)
	goal.x, goal.z = x, z
	if far then
		goal.far = far
	end
	clampGoal()
end

local function cframe(): CFrame
	local focus = Places.plot(State.plot) * CFrame.new(at.x, height, at.z)
	return focus * CFrame.Angles(0, at.yaw, 0) * CFrame.Angles(-at.pitch, 0, 0) * CFrame.new(0, 0, at.far)
end

local function step(dt: number)
	-- keyboard and gamepad
	if not UserInputService:GetFocusedTextBox() then
		local right, up = 0, 0
		local function key(code: Enum.KeyCode): number
			return if UserInputService:IsKeyDown(code) then 1 else 0
		end
		right += math.max(key(Enum.KeyCode.D), key(Enum.KeyCode.Right)) - math.max(key(Enum.KeyCode.A), key(Enum.KeyCode.Left))
		up += math.max(key(Enum.KeyCode.W), key(Enum.KeyCode.Up)) - math.max(key(Enum.KeyCode.S), key(Enum.KeyCode.Down))
		-- while a button is selected, the stick goes from button to button instead
		if State.gamepad and not GuiService.SelectedObject then
			for _, input in UserInputService:GetGamepadState(Enum.UserInputType.Gamepad1) do
				local p = (input :: any).Position
				if (input :: any).KeyCode == Enum.KeyCode.Thumbstick1 and p.Magnitude > 0.15 then
					-- pushing it a little moves slowly, to aim at one cell
					right += p.X * p.Magnitude
					up += p.Y * p.Magnitude
				elseif (input :: any).KeyCode == Enum.KeyCode.Thumbstick2 and p.Magnitude > 0.2 then
					BuildCamera.turn(-p.X * dt * 2, 0)
					BuildCamera.zoom(1 - p.Y * dt * 1.5)
				end
			end
		end
		if right ~= 0 or up ~= 0 then
			local fast = if UserInputService:IsKeyDown(Enum.KeyCode.LeftShift) then 2.2 else 1
			local speed = (18 + at.far * 0.75) * dt * fast
			BuildCamera.pan(right * speed, up * speed)
		end
	end
	if rotating then
		local delta = UserInputService:GetMouseDelta()
		BuildCamera.turn(-delta.X * 0.008, delta.Y * 0.006)
	end
	local k = 1 - math.exp(-dt * 14)
	at.x += (goal.x - at.x) * k
	at.z += (goal.z - at.z) * k
	at.yaw += (goal.yaw - at.yaw) * k
	at.pitch += (goal.pitch - at.pitch) * k
	at.far += (goal.far - at.far) * k
	height += (level * Grid.LEVEL - height) * k
	Workspace.CurrentCamera.CFrame = cframe()
	Workspace.CurrentCamera.Focus = Places.plot(State.plot) * CFrame.new(at.x, height, at.z)
end

function BuildCamera.open()
	if BuildCamera.active then
		return
	end
	BuildCamera.active = true
	local plot = Places.plot(State.plot)
	local character = State.player.Character
	local root = if character then character.PrimaryPart else nil
	local spot = if root then plot:PointToObjectSpace(root.Position) else Vector3.zero
	local half = Grid.LAND[State.me.land] * Grid.CELL
	goal.x = math.clamp(spot.X, -half, half)
	goal.z = math.clamp(spot.Z, -half, half) - 12
	-- keep looking the way the player was looking
	local ahead = plot:VectorToObjectSpace(Workspace.CurrentCamera.CFrame.LookVector)
	goal.yaw = math.atan2(-ahead.X, -ahead.Z)
	goal.far = math.clamp(goal.far, 60, 120)
	BuildCamera.setTopDown(State.setting("topDown", false))
	-- start from where the camera is now
	local eye = plot:PointToObjectSpace(Workspace.CurrentCamera.CFrame.Position)
	at.x, at.z, at.yaw = goal.x, goal.z, goal.yaw
	at.pitch = 0.5
	at.far = math.clamp((eye - Vector3.new(goal.x, 0, goal.z)).Magnitude, 20, 160)
	Workspace.CurrentCamera.CameraType = Enum.CameraType.Scriptable
	controls(false)
	RunService:BindToRenderStep("BuildCamera", Enum.RenderPriority.Camera.Value + 1, step)
end

function BuildCamera.close()
	if not BuildCamera.active then
		return
	end
	BuildCamera.active = false
	BuildCamera.stopTurning()
	RunService:UnbindFromRenderStep("BuildCamera")
	Workspace.CurrentCamera.CameraType = Enum.CameraType.Custom
	controls(true)
end

function BuildCamera.startTurning()
	rotating = true
	UserInputService.MouseBehavior = Enum.MouseBehavior.LockCurrentPosition
end

function BuildCamera.stopTurning()
	if rotating then
		rotating = false
		UserInputService.MouseBehavior = Enum.MouseBehavior.Default
	end
end

function BuildCamera.yaw(): number
	return at.yaw
end

return BuildCamera
