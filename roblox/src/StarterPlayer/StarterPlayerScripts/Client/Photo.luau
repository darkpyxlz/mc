--!strict
-- Photo mode: nothing on the screen but the factory, a camera that can fly around it, and a
-- button that saves the picture in Roblox's own gallery.

local CaptureService = game:GetService("CaptureService")
local GuiService = game:GetService("GuiService")
local RunService = game:GetService("RunService")
local UserInputService = game:GetService("UserInputService")

local Places = require("@game/ReplicatedStorage/Shared/Places")
local Audio = require("./Audio")
local Scene = require("./Scene")
local State = require("./State")
local Kit = require("./UI/Kit")
local Toasts = require("./UI/Toasts")
local Look = require("./World/Look")

local C = Kit.colors
local new = Kit.new

local Photo = {}

-- the island closest to the player
local function island(): CFrame
	local character = State.player.Character
	local at = if character then character:GetPivot().Position else Vector3.zero
	local best, least = Places.plot(State.plot), math.huge
	for index in State.plots do
		local cf = Places.plot(index)
		local far = (cf.Position - at).Magnitude
		if far < least then
			best, least = cf, far
		end
	end
	return best
end

function Photo.start()
	if Scene.playing then
		return
	end
	Scene.clear(true)
	local layer = Kit.screen("Photo", 46)
	local gui = layer.Parent :: ScreenGui
	local bar = new("Frame", {
		Name = "Bar", AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -18), Size = UDim2.fromOffset(500, 74), BackgroundColor3 = C.panel, BackgroundTransparency = 0.15,
		_corner = 37, _stroke = { C.cyan, 2, 0.2 }, _list = { "x", 10, "center", "center" }, Parent = layer,
	})
	local release: (() -> ())? = nil
	local keys: RBXScriptConnection

	local fly: Kit.Button
	fly = Kit.button({ Name = "Fly", text = "Fly around", icon = "🛸", size = 16, color = C.blue, Size = UDim2.fromOffset(156, 52), LayoutOrder = 1, Parent = bar, on = function()
		if release then
			release()
			release = nil
		else
			local middle = island()
			release = Scene.film(function(t: number): (CFrame, number)
				local eye = middle * CFrame.Angles(0, 0.5 + t * 0.12, 0) * CFrame.new(0, 74 + math.sin(t * 0.21) * 22, 168)
				return CFrame.lookAt(eye.Position, middle.Position + Vector3.new(0, 8, 0)), 60
			end)
		end
		fly:set(nil, if release then C.green else C.blue)
	end })
	local function close()
		keys:Disconnect()
		if release then
			release()
		end
		gui:Destroy()
		GuiService.SelectedObject = nil
		Scene.clear(false)
	end
	Kit.button({ Name = "Take", text = "Photo", icon = "📸", size = 20, color = C.pink, Size = UDim2.fromOffset(160, 56), LayoutOrder = 2, Parent = bar, sound = "click", on = function()
		bar.Visible = false
		-- let the bar go away before the picture is taken
		RunService.RenderStepped:Wait()
		RunService.RenderStepped:Wait()
		local ok = pcall(function()
			CaptureService:CaptureScreenshot(function(picture: string)
				bar.Visible = true
				Audio.play("unlock")
				if not Toasts.calm() then
					Look.flash(Color3.new(1, 1, 1), 0.5, 0.4)
				end
				CaptureService:PromptSaveCapturesToGallery({ picture }, function() end)
			end)
		end)
		if not ok then
			bar.Visible = true
			Audio.play("error")
		end
	end })
	Kit.button({ Name = "Done", text = "Done", size = 16, color = C.grey, Size = UDim2.fromOffset(110, 52), LayoutOrder = 3, Parent = bar, sound = "close", on = close })
	keys = UserInputService.InputBegan:Connect(function(input: InputObject)
		if input.KeyCode == Enum.KeyCode.ButtonB then
			close()
		end
	end)
	if State.gamepad then
		GuiService:Select(bar)
	end
end

return Photo
