--!strict
-- Borrows the camera and the screen for a scene: the launch, the tour to the rocket and photos.

local RunService = game:GetService("RunService")
local Workspace = game:GetService("Workspace")

local Build = require("./Build")
local Hud = require("./UI/Hud")
local Toasts = require("./UI/Toasts")
local Windows = require("./UI/Windows")

local Scene = {}

Scene.playing = false -- taps on the world do nothing during a scene

-- Hides everything else on the screen, or brings it back.
function Scene.clear(on: boolean)
	Scene.playing = on
	if on then
		Windows.close()
		Build.stop()
	end
	Hud.setVisible(not on)
	Toasts.hold(on)
end

-- Moves the camera until the function it returns is called.
-- shot(seconds since the start) tells where the camera is, and its field of view.
function Scene.film(shot: (number) -> (CFrame, number)): () -> ()
	local camera = Workspace.CurrentCamera
	local oldType, oldFov = camera.CameraType, camera.FieldOfView
	camera.CameraType = Enum.CameraType.Scriptable
	local started = os.clock()
	RunService:BindToRenderStep("SceneCamera", Enum.RenderPriority.Camera.Value, function()
		camera.CFrame, camera.FieldOfView = shot(os.clock() - started)
	end)
	return function()
		RunService:UnbindFromRenderStep("SceneCamera")
		camera.CameraType, camera.FieldOfView = oldType, oldFov
	end
end

return Scene
