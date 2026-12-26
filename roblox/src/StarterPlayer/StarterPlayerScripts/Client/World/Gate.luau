--!strict
-- The gate where the bridge reaches an island. It shows whose factory this is and how many
-- hearts it has.

local Places = require("@game/ReplicatedStorage/Shared/Places")
local Fx = require("./Fx")
local Parts = require("./Parts")

local rgb = Parts.rgb
local PINK = rgb(0xFF6BD6)

local Gate = {}
Gate.__index = Gate

function Gate.new(parent: Instance, cf: CFrame, name: string, hearts: number, accent: number)
	local folder = Instance.new("Folder")
	folder.Name = "Gate"
	local at = cf * CFrame.new(0, 0, Places.ISLAND_HALF + 4)
	local self = setmetatable({ folder = folder, cf = at, labels = {} :: { TextLabel } }, Gate)
	for side = -1, 1, 2 do
		local post = at * CFrame.new(side * 9.4, 0, 0)
		Parts.make(folder, "Block", Vector3.new(4.4, 2, 5), post * CFrame.new(0, -0.9, 0), rgb(0x2A3558), { solid = true })
		Parts.make(folder, "Block", Vector3.new(2, 17, 2), post * CFrame.new(0, 8.5, 0), rgb(0xEDF2FF), { solid = true, shadow = true })
		Parts.make(folder, "Block", Vector3.new(0.6, 15, 2.2), post * CFrame.new(0, 8.5, 0), rgb(accent), { material = "Neon" })
		Parts.make(folder, "Ball", Vector3.one * 2.6, post * CFrame.new(0, 21.6, 0), PINK, { material = "Neon" })
	end
	Parts.make(folder, "Block", Vector3.new(24, 6.6, 1.2), at * CFrame.new(0, 17.2, 0), rgb(accent), { material = "Neon" })
	local sign = Parts.make(folder, "Block", Vector3.new(23.2, 5.8, 1.6), at * CFrame.new(0, 17.2, 0), rgb(0x0B1026))
	for _, face in { Enum.NormalId.Front, Enum.NormalId.Back } do
		local gui = Instance.new("SurfaceGui")
		gui.Name = face.Name
		gui.Face = face
		gui.SizingMode = Enum.SurfaceGuiSizingMode.PixelsPerStud
		gui.PixelsPerStud = 24
		gui.LightInfluence = 0
		gui.MaxDistance = 330
		gui.Parent = sign
		local function line(text: string, y: number, tall: number, color: Color3): TextLabel
			local label = Instance.new("TextLabel")
			label.BackgroundTransparency = 1
			label.Position = UDim2.fromScale(0.04, y)
			label.Size = UDim2.fromScale(0.92, tall)
			label.Font = Enum.Font.FredokaOne
			label.TextScaled = true
			label.TextColor3 = color
			label.Text = text
			label.Parent = gui
			return label
		end
		line(name, 0.08, 0.46, Color3.new(1, 1, 1))
		table.insert(self.labels, line("", 0.58, 0.34, rgb(0xFFB3E6)))
	end
	folder.Parent = parent
	self:set(hearts)
	return self
end

export type Gate = typeof(Gate.new(nil :: any, CFrame.identity, "", 0, 0))

function Gate.set(self: Gate, hearts: number)
	for _, label in self.labels do
		label.Text = `💖 {hearts}`
	end
end

-- Somebody has just given a heart.
function Gate.love(self: Gate, hearts: number)
	self:set(hearts)
	local spot = (self.cf * CFrame.new(0, 14, 0)).Position
	Fx.burst(spot, PINK, 40, 24)
	Fx.shockwave((self.cf * CFrame.new(0, 0.5, 0)).Position, PINK, 70, 0.9)
	for i = 1, 7 do
		task.delay(i * 0.12, function()
			Fx.popup(spot + Vector3.new(math.random(-11, 11), math.random(-6, 2), math.random(-5, 5)), "💖", PINK, math.random(26, 44))
		end)
	end
end

return Gate
