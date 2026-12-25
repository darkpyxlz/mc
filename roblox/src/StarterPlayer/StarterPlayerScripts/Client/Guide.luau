--!strict
-- Shows what to do next: a bouncing arrow in the world with a trail from the character, or a
-- pulsing ring around a button. It follows the "guide" text of the current quest:
--   ore:<item>   panel:<window>   build:<building>   surge

local RunService = game:GetService("RunService")
local Workspace = game:GetService("Workspace")

local Buildings = require("@game/ReplicatedStorage/Shared/Buildings")
local Grid = require("@game/ReplicatedStorage/Shared/Grid")
local Places = require("@game/ReplicatedStorage/Shared/Places")
local Rules = require("@game/ReplicatedStorage/Shared/Rules")
local Build = require("./Build")
local State = require("./State")
local BuildBar = require("./UI/BuildBar")
local Hud = require("./UI/Hud")
local Kit = require("./UI/Kit")
local Windows = require("./UI/Windows")
local Parts = require("./World/Parts")

local rgb = Parts.rgb
local C = Kit.colors

local Guide = {}

local from: Attachment? = nil
local ring: any = nil
local ringScale: any = nil
local label: any = nil

-- The closest ore of a kind on the land the player owns, preferring places without a drill.
local function oreSpot(item: string): Vector3?
	local plot = State.mine()
	if not plot then
		return nil
	end
	local best: Vector3?, bestAt = nil, math.huge
	for _, patch in State.planet().patches do
		if patch.ore == item and patch.land <= plot.info.land and not patch.node then
			local x, z = patch.x + patch.w / 2, patch.z + patch.d / 2
			local far = math.abs(x) + math.abs(z)
			local free = false
			for i = 0, patch.w - 1 do
				for j = 0, patch.d - 1 do
					if not plot.factory.cells[Grid.key(patch.x + i, 0, patch.z + j)] then
						free = true
					end
				end
			end
			if not free then
				far += 1000
			end
			if far < bestAt then
				best, bestAt = Vector3.new(x * Grid.CELL, 0, z * Grid.CELL), far
			end
		end
	end
	return if best then (Places.plot(State.plot) * CFrame.new(best)).Position else nil
end

-- What to point at: a place in the world, an object on the screen, and a word for the ring.
function Guide.target(): (Vector3?, any, string?)
	local quest = State.quest()
	if not quest or not quest.guide or not State.setting("hints", true) or State.me.rocket.launched then
		return nil, nil, nil
	end
	local kind, what = string.match(quest.guide, "^(%w+):?(.*)$")
	if kind == "ore" and what then
		return oreSpot(what), nil, nil
	elseif kind == "build" and what then
		local def = Buildings.byId[what]
		if not Rules.unlocked(State.me, what) then
			return nil, if Windows.current then nil else Hud.buttons.research, "Research it"
		elseif not Build.open then
			return nil, if Windows.current then nil else Hud.buttons.build, "Build"
		elseif not Build.what or Build.what.t ~= what then
			if BuildBar.category ~= def.category then
				return nil, BuildBar.tabs[def.category].root, "Open"
			end
			return nil, BuildBar.cards[what], "Pick"
		elseif def.kind == "drill" and quest.what == "drill" then
			return oreSpot("iron_ore"), nil, nil
		end
	elseif kind == "panel" and what then
		if Windows.current then
			return nil, nil, nil
		end
		return nil, Hud.buttons[what], "Open"
	elseif kind == "surge" and State.me.surge >= 100 and not Windows.current and not Build.open then
		return nil, Hud.buttons.surge, "Surge!"
	end
	return nil, nil, nil
end

local function makeArrow(): Model
	local model = Instance.new("Model")
	model.Name = "GuideArrow"
	local color = rgb(0xFFD84A)
	Parts.make(model, "Cylinder", Vector3.new(4.4, 1.5, 1.5), CFrame.new(0, 4.4, 0) * Parts.UP, color, { material = "Neon" })
	-- a cone out of slices
	for i = 0, 6 do
		Parts.disc(model, 0.5 + i * 0.62, 0.42, CFrame.new(0, 0.2 + i * 0.36, 0), color, { material = "Neon" })
	end
	model.WorldPivot = CFrame.identity
	return model
end

function Guide.start()
	local folder = Instance.new("Folder")
	folder.Name = "Guide"
	folder.Parent = Workspace
	local shape = makeArrow()
	local tip = Parts.make(folder, "Ball", Vector3.one * 0.2, CFrame.identity, rgb(0xFFD84A), { transparency = 1 })
	local to = Parts.attachment(tip)

	local trail = Instance.new("Beam")
	trail.Texture = "rbxasset://textures/gradient.png"
	trail.TextureLength = 5
	trail.TextureSpeed = 2.4
	trail.TextureMode = Enum.TextureMode.Static
	trail.Width0, trail.Width1 = 1.1, 1.1
	trail.LightEmission = 1
	trail.LightInfluence = 0
	trail.FaceCamera = true
	trail.Color = ColorSequence.new(rgb(0xFFE88A))
	trail.Transparency = NumberSequence.new(0.35)
	trail.Attachment1 = to
	trail.Enabled = false
	trail.Parent = folder

	local layer = Kit.screen("Guide", 30)
	layer.Interactable = false
	ring = Kit.new("Frame", {
		Name = "Ring", BackgroundTransparency = 1, AnchorPoint = Vector2.new(0.5, 0.5), Visible = false, _corner = 20, _stroke = { C.yellow, 5, 0 }, Parent = layer,
	})
	ringScale = Kit.new("UIScale", { Parent = ring })
	label = Kit.title("👇", 40, { Size = UDim2.fromOffset(120, 60), AnchorPoint = Vector2.new(0.5, 1), Visible = false, Parent = layer })

	local dressed: Model? = nil
	RunService.RenderStepped:Connect(function()
		local t = os.clock()
		local spot, button = Guide.target()

		-- in the world
		if spot then
			shape.Parent = folder
			local bob = math.abs(math.sin(t * 3.4)) * 2
			shape:PivotTo(CFrame.new(spot + Vector3.new(0, 5 + bob, 0)) * CFrame.Angles(0, t * 2, 0))
			tip.CFrame = CFrame.new(spot + Vector3.new(0, 2, 0))
			local character = State.player.Character
			local root = if character then character.PrimaryPart else nil
			if character and root and dressed ~= character then
				dressed = character
				from = Parts.attachment(root, Vector3.new(0, -2, 0))
			end
			trail.Attachment0 = from
			trail.Enabled = root ~= nil and not Build.open and (root.Position - spot).Magnitude > 14
		else
			shape.Parent = nil
			trail.Enabled = false
		end

		-- on the screen
		local shown = button ~= nil and button.AbsoluteSize.X > 0 and button.Visible
		ring.Visible = shown
		label.Visible = shown
		if shown then
			local s = Kit.scale
			local size, at = button.AbsoluteSize, button.AbsolutePosition - layer.AbsolutePosition
			ring.Size = UDim2.fromOffset(size.X / s + 12, size.Y / s + 12)
			ring.Position = UDim2.fromOffset((at.X + size.X / 2) / s, (at.Y + size.Y / 2) / s)
			ringScale.Scale = 1 + math.abs(math.sin(t * 4)) * 0.08
			-- the hand points down from above, or up from below when there is no room
			local above = at.Y / s > 76
			local bob = math.abs(math.sin(t * 4)) * 10
			label.Text = if above then "👇" else "👆"
			label.Position = UDim2.fromOffset((at.X + size.X / 2) / s, if above then at.Y / s - 8 - bob else (at.Y + size.Y) / s + 68 + bob)
		end
	end)
end

return Guide
