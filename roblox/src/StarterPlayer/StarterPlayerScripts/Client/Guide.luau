--!strict
-- Shows what to do next: a bouncing arrow in the world with a trail from the character, or a
-- pulsing ring around a button. It follows the "guide" text of the current quest:
--   ore:<item>   panel:<window>   build:<building>   surge

local RunService = game:GetService("RunService")
local Workspace = game:GetService("Workspace")

local Buildings = require("@game/ReplicatedStorage/Shared/Buildings")
local Items = require("@game/ReplicatedStorage/Shared/Items")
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
-- near = closest to this place instead of the Core.
local function oreSpot(item: string, near: Vector3?): Vector3?
	local plot = State.mine()
	if not plot then
		return nil
	end
	local middle = if near then Places.plot(State.plot):PointToObjectSpace(near) / Grid.CELL else Vector3.zero
	local best: Vector3?, bestAt = nil, math.huge
	for _, patch in State.planet().patches do
		if patch.ore == item and patch.land <= plot.info.land and not patch.node then
			local x, z = patch.x + patch.w / 2, patch.z + patch.d / 2
			local far = math.abs(x - middle.X) + math.abs(z - middle.Z)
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

local function name(item: string): string
	local found = Items.byId[item]
	return if found then found.name else item
end

-- More help with the first quests, for somebody who does not get on. Where the words depend on
-- it: for fingers, for a mouse and for a controller.
local TIPS: { string | { string } } = {
	{ "Follow the arrow to the glowing rocks and tap them.", "Walk to the glowing rocks with W A S D, then click them.", "Walk to the glowing rocks, then press R2." },
	{ "Tap BUILD, then Drill, then tap the iron rocks.", "Press B, click the Drill, then click the iron rocks.", "Press Y, choose the Drill, then press A on the iron rocks." },
	{ "Pick the Belt and drag with your finger from the Drill to the Core.", "Pick the Belt, hold the mouse button and drag from the Drill to the Core.", "Pick the Belt, then hold A and move from the Drill to the Core." },
	"Delete a piece of the belt, put a Smelter in the gap, and join its arrows to the belts.",
	"Money is short? Break rocks by hand, that pays right away.",
	"Copper ore is the orange patch. Build Drill, Belt, Smelter and Belt to the Core once more.",
	"Open Research and choose Splitters. The ingots that reach the Core count by themselves.",
	"Put the Splitter in the middle of a belt. It shares what comes in between its other sides.",
}
local PATIENCE = 25 -- seconds without getting on before a tip shows

-- Watches the first quests and shows a tip when nothing happens for a while.
local function watch()
	local last, since = "", os.clock()
	while State.me.stats.launches == 0 and State.me.quests[1] <= #TIPS do
		local index = State.me.quests[1]
		local now = `{index}/{State.me.questValue}`
		if now ~= last then
			last, since = now, os.clock()
		end
		local tip: any = TIPS[index]
		local words = if type(tip) == "string" then tip elseif tip then tip[if State.touch then 1 elseif State.gamepad then 3 else 2] else nil
		Hud.tip(if os.clock() - since > PATIENCE and State.setting("hints", true) then words else nil)
		task.wait(1)
	end
	Hud.tip(nil)
end

-- What to point at: a place in the world, an object on the screen, and a word for it.
function Guide.target(): (Vector3?, any, string?)
	local quest = State.quest()
	if not quest or not quest.guide or not State.setting("hints", true) or State.me.rocket.launched or not Hud.visible() then
		return nil, nil, nil
	end
	local kind, what = string.match(quest.guide, "^(%w+):?(.*)$")
	if kind == "ore" and what then
		local character = State.player.Character
		local root = if character then character.PrimaryPart else nil
		return oreSpot(what, if quest.kind == "mine" and root then root.Position else nil), nil, name(what)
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
			return oreSpot("iron_ore"), nil, "Iron Ore"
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
	local color, edge = rgb(0xFFD84A), rgb(0xFF9A2F)
	Parts.make(model, "Cylinder", Vector3.new(7, 2.6, 2.6), CFrame.new(0, 9, 0) * Parts.UP, color, { material = "Neon" })
	-- a cone out of slices
	for i = 0, 7 do
		Parts.disc(model, 0.8 + i * 1.02, 0.76, CFrame.new(0, 0.4 + i * 0.72, 0), if i == 7 then edge else color, { material = "Neon" })
	end
	model.WorldPivot = CFrame.identity
	return model
end

-- the sign above the arrow: what it is, and how far
local function makeSign(parent: BasePart): (BillboardGui, TextLabel)
	local gui = Instance.new("BillboardGui")
	gui.Name = "Sign"
	gui.Size = UDim2.fromOffset(200, 48)
	gui.StudsOffsetWorldSpace = Vector3.new(0, 19, 0)
	gui.AlwaysOnTop = true
	gui.LightInfluence = 0
	gui.MaxDistance = 1000
	gui.Parent = parent
	local text = Kit.title("", 20, { Size = UDim2.fromScale(1, 1), TextColor3 = 0xFFE88A, Parent = gui })
	return gui, text
end

function Guide.start()
	local folder = Instance.new("Folder")
	folder.Name = "Guide"
	folder.Parent = Workspace
	local shape = makeArrow()
	local tip = Parts.make(folder, "Ball", Vector3.one * 0.2, CFrame.identity, rgb(0xFFD84A), { transparency = 1 })
	local to = Parts.attachment(tip)
	local sign, signText = makeSign(tip)

	local trail = Instance.new("Beam")
	trail.Texture = "rbxasset://textures/gradient.png"
	trail.TextureLength = 7
	trail.TextureSpeed = 1.6
	trail.TextureMode = Enum.TextureMode.Static
	trail.Width0, trail.Width1 = 1.6, 1.6
	trail.LightEmission = 0.6
	trail.LightInfluence = 0
	trail.FaceCamera = true
	trail.Color = ColorSequence.new(rgb(0xFFE88A), rgb(0xFF9A2F))
	trail.Transparency = NumberSequence.new(0.15)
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

	task.spawn(watch)

	local dressed: Model? = nil
	local spot: Vector3?, button: any, word: string? = nil, nil, nil
	local looked = 0
	RunService.RenderStepped:Connect(function()
		local t = os.clock()
		if t - looked > 0.15 then
			looked = t
			spot, button, word = Guide.target()
		end

		-- in the world
		if spot then
			shape.Parent = folder
			local bob = math.abs(math.sin(t * 3.4)) * 3
			-- smaller from above, where it would cover what it points at
			local size = if Build.open then 0.5 else 1
			if shape:GetScale() ~= size then
				shape:ScaleTo(size)
			end
			shape:PivotTo(CFrame.new(spot + Vector3.new(0, 4 + bob * size, 0)) * CFrame.Angles(0, t * 2, 0))
			tip.CFrame = CFrame.new(spot + Vector3.new(0, 1.5, 0))
			local character = State.player.Character
			local root = if character then character.PrimaryPart else nil
			if character and root and dressed ~= character then
				dressed = character
				from = Parts.attachment(root, Vector3.new(0, -2, 0))
			end
			local far = if root then (root.Position - spot).Magnitude else 0
			trail.Attachment0 = from
			trail.Enabled = root ~= nil and not Build.open and far > 14
			sign.Enabled = true
			signText.Text = if far > 14 then `{word or ""} · {math.floor(far)} m` else word or ""
		else
			shape.Parent = nil
			trail.Enabled = false
			sign.Enabled = false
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
