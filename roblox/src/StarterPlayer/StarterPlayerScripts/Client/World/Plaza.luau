--!strict
-- The plaza in the middle of the world: the Nova with little planets around it, and the
-- leaderboards. The Nova grows while everybody on the server charges it.

local Format = require("@game/ReplicatedStorage/Shared/Format")
local Places = require("@game/ReplicatedStorage/Shared/Places")
local Planets = require("@game/ReplicatedStorage/Shared/Planets")
local State = require("../State")
local Fx = require("./Fx")
local Particles = require("./Particles")
local Parts = require("./Parts")

local rgb = Parts.rgb

local Plaza = {}

local SUN = CFrame.new(0, 26, 0)
local sun: Part, glow: Part, light: PointLight, sparks: ParticleEmitter, gauge: TextLabel
local size = 9 -- of the Nova in the picture, it follows the charge smoothly
local flare = 0 -- how much bigger it is right after a burst

local movers: { { part: BasePart, offset: CFrame, speed: number, tilt: CFrame } } = {}
local center = CFrame.new(0, Places.HEIGHT, 0)

local BOARDS = {
	{ kind = "earned", title = "RICHEST ENGINEERS", color = 0xFFC83D },
	{ kind = "launches", title = "MOST LAUNCHES", color = 0xFF6A2B },
	{ kind = "cores", title = "STAR CORES", color = 0xA88BFF },
	{ kind = "nova", title = "NOVA HELPERS THIS WEEK", color = 0xFFE27A },
}
local lists: { [string]: Frame } = {}

local function text(parent: Instance, content: string, size: UDim2, position: UDim2, color: Color3, align: Enum.TextXAlignment, bold: boolean): TextLabel
	local label = Instance.new("TextLabel")
	label.BackgroundTransparency = 1
	label.Size = size
	label.Position = position
	label.Font = if bold then Enum.Font.FredokaOne else Enum.Font.GothamBold
	label.TextColor3 = color
	label.TextXAlignment = align
	label.TextScaled = true
	label.Text = content
	label.Parent = parent
	return label
end

local function board(folder: Instance, angle: number, info: any)
	local color = rgb(info.color)
	local cf = center * CFrame.Angles(0, angle, 0) * CFrame.new(0, 0, -76) * CFrame.Angles(0, math.pi, 0)
	local function box(w: number, h: number, d: number, x: number, y: number, z: number, tint: Color3, options: Parts.Options?)
		return Parts.make(folder, "Block", Vector3.new(w, h, d), cf * CFrame.new(x, y, z), tint, options)
	end
	box(34, 2, 8, 0, 1, 1.5, rgb(0x141B36), { solid = true })
	box(34.6, 0.5, 8.6, 0, 1.2, 1.5, color, { material = "Neon" })
	box(2, 31, 2, -15.5, 16, 1.8, rgb(0xEDF2FF), { solid = true })
	box(2, 31, 2, 15.5, 16, 1.8, rgb(0xEDF2FF), { solid = true })
	box(31.4, 27.4, 0.8, 0, 18, 0.7, color, { material = "Neon" })
	local screen = box(30, 26, 1, 0, 18, 0, rgb(0x0B1026), { solid = true })
	Parts.make(folder, "Ball", Vector3.one * 4, cf * CFrame.new(0, 34, 1.8), color, { material = "Neon" })

	local gui = Instance.new("SurfaceGui")
	gui.Face = Enum.NormalId.Front
	gui.SizingMode = Enum.SurfaceGuiSizingMode.PixelsPerStud
	gui.PixelsPerStud = 24
	gui.LightInfluence = 0
	gui.Brightness = 1.4
	gui.MaxDistance = 260
	gui.Parent = screen
	text(gui, info.title, UDim2.fromScale(0.92, 0.1), UDim2.fromScale(0.04, 0.025), color, Enum.TextXAlignment.Center, true)
	local list = Instance.new("Frame")
	list.BackgroundTransparency = 1
	list.Size = UDim2.fromScale(0.92, 0.84)
	list.Position = UDim2.fromScale(0.04, 0.14)
	list.Parent = gui
	lists[info.kind] = list
end

local MEDALS = { "🥇", "🥈", "🥉" }

local function refresh()
	for _, info in BOARDS do
		local list = lists[info.kind]
		if list then
			list:ClearAllChildren()
			local rows = State.boards[info.kind] or {}
			if #rows == 0 then
				text(list, "Be the first on this board!", UDim2.fromScale(0.9, 0.09), UDim2.fromScale(0.05, 0.4), rgb(0x9FB0CF), Enum.TextXAlignment.Center, false)
			end
			for i = 1, math.min(10, #rows) do
				local row = rows[i]
				local mine = row.id == State.player.UserId
				local back = Instance.new("Frame")
				back.BackgroundColor3 = if mine then rgb(info.color) else rgb(0x1C2650)
				back.BackgroundTransparency = if mine then 0.55 elseif i % 2 == 0 then 0.75 else 0.45
				back.BorderSizePixel = 0
				back.Size = UDim2.fromScale(1, 0.088)
				back.Position = UDim2.fromScale(0, (i - 1) * 0.1)
				back.Parent = list
				local corner = Instance.new("UICorner")
				corner.CornerRadius = UDim.new(0.3, 0)
				corner.Parent = back
				text(back, MEDALS[i] or tostring(i), UDim2.fromScale(0.1, 0.8), UDim2.fromScale(0.02, 0.1), Color3.new(1, 1, 1), Enum.TextXAlignment.Center, true)
				text(back, row.name, UDim2.fromScale(0.54, 0.62), UDim2.fromScale(0.14, 0.19), Color3.new(1, 1, 1), Enum.TextXAlignment.Left, false)
				local value = if info.kind == "earned" then Format.credits(row.value) else Format.short(row.value)
				text(back, value, UDim2.fromScale(0.27, 0.66), UDim2.fromScale(0.7, 0.17), rgb(info.color), Enum.TextXAlignment.Right, true)
			end
		end
	end
end

function Plaza.start()
	local folder = Instance.new("Folder")
	folder.Name = "PlazaView"
	local radius = Places.PLAZA_RADIUS
	local cyan, violet, pink = rgb(0x39C6FF), rgb(0x8F7BFF), rgb(0xFF6BD6)

	-- floor pattern
	Parts.disc(folder, radius * 2 + 2, 1, center * CFrame.new(0, -0.6, 0), cyan, { material = "Neon" })
	Parts.disc(folder, radius * 2 - 6, 0.3, center * CFrame.new(0, 0, 0), rgb(0x141B36))
	for i, ring in { { 130, violet }, { 126, rgb(0x1C2650) }, { 74, pink }, { 71, rgb(0x141B36) }, { 34, cyan }, { 32, rgb(0x1C2650) } } do
		Parts.disc(folder, ring[1] :: number, 0.32 + i * 0.02, center, ring[2] :: Color3, { material = if i % 2 == 1 then "Neon" else nil })
	end
	for i = 1, 16 do
		local a = i / 16 * math.pi * 2 + math.pi / 16
		Parts.make(folder, "Block", Vector3.new(0.8, 0.5, 20), center * CFrame.Angles(0, a, 0) * CFrame.new(0, 0.1, 50), if i % 2 == 0 then cyan else violet, { material = "Neon" })
	end
	-- the underside
	local w = radius * 2
	for i = 1, 5 do
		w *= 0.8
		Parts.disc(folder, w, 12 + i * 3, center * CFrame.new(0, -4 - i * 12, 0), rgb(0x1B2347):Lerp(rgb(0x05060C), i * 0.12))
		Parts.disc(folder, w + 1, 0.8, center * CFrame.new(0, -4 - i * 12 - 6, 0), if i % 2 == 0 then violet else cyan, { material = "Neon", transparency = 0.2 })
	end
	-- lamps between the bridges
	for i = 1, 8 do
		local spot = center * CFrame.Angles(0, (i - 0.5) / 8 * math.pi * 2, 0) * CFrame.new(0, 0, radius - 6)
		Parts.make(folder, "Block", Vector3.new(2, 14, 2), spot * CFrame.new(0, 7, 0), rgb(0xEDF2FF), { solid = true, shadow = true })
		Parts.make(folder, "Block", Vector3.new(0.6, 12, 2.3), spot * CFrame.new(0, 7, 0), cyan, { material = "Neon" })
		Parts.make(folder, "Ball", Vector3.one * 4, spot * CFrame.new(0, 16, 0), if i % 2 == 0 then cyan else pink, { material = "Neon" })
	end

	-- the Nova with five little planets around it
	Parts.disc(folder, 26, 1.6, center * CFrame.new(0, 0.8, 0), rgb(0xEDF2FF), { solid = true })
	Parts.disc(folder, 27, 0.6, center * CFrame.new(0, 0.7, 0), cyan, { material = "Neon" })
	Parts.disc(folder, 18, 1.2, center * CFrame.new(0, 2, 0), rgb(0x141B36), { solid = true })
	local cone = Parts.disc(folder, 14, 0.4, center * CFrame.new(0, 2.8, 0), cyan, { material = "Neon" })
	Particles.emitter(cone, "spark", { Rate = 26, EmissionDirection = Enum.NormalId.Right, SpreadAngle = Vector2.new(30, 30), Speed = NumberRange.new(6, 14), Lifetime = NumberRange.new(1, 2), Color = Particles.colors(cyan, violet) })
	sun = Parts.make(folder, "Ball", Vector3.one * size, center * SUN, rgb(0xFFD27A), { material = "Neon" })
	light = Instance.new("PointLight")
	light.Color = rgb(0xFFD27A)
	light.Range = 60
	light.Brightness = 3
	light.Parent = sun
	glow = Parts.make(folder, "Ball", Vector3.one * 12, center * SUN, rgb(0xFF8A3D), { material = "ForceField" })
	sparks = Particles.emitter(sun, "ember", { Rate = 40, SpreadAngle = Vector2.new(180, 180), Speed = NumberRange.new(6, 14), Size = Particles.numbers(1, 0.2) })
	local sign = Instance.new("BillboardGui")
	sign.Name = "Gauge"
	sign.Size = UDim2.fromScale(34, 8)
	sign.StudsOffsetWorldSpace = Vector3.new(0, 17, 0)
	sign.LightInfluence = 0
	sign.MaxDistance = 520
	sign.Parent = sun
	gauge = text(sign, "", UDim2.fromScale(1, 1), UDim2.fromScale(0, 0), rgb(0xFFE88A), Enum.TextXAlignment.Center, true)
	local edge = Instance.new("UIStroke")
	edge.Thickness = 3
	edge.Color = rgb(0x4A1F00)
	edge.Parent = gauge
	for i, planet in Planets.list do
		local far = 9 + i * 4.6
		local tilt = CFrame.Angles(0.12 * (i % 3 - 1), 0, 0.1 * (i % 2 * 2 - 1))
		-- the path as a thin dotted ring
		for k = 1, 24 do
			local a = k / 24 * math.pi * 2
			Parts.make(folder, "Block", Vector3.new(0.2, 0.2, far * 0.16), center * SUN * tilt * CFrame.Angles(0, a, 0) * CFrame.new(far, 0, 0), rgb(planet.look.accent), { material = "Neon", transparency = 0.5 })
		end
		local ball: BasePart = Parts.make(folder, "Ball", Vector3.one * (2.4 + i * 0.5), center, rgb(planet.look.ground):Lerp(rgb(planet.look.accent), 0.4), { material = "Neon" })
		table.insert(movers, { part = ball, offset = CFrame.new(far, 0, 0), speed = 0.5 / i ^ 0.6, tilt = tilt })
	end

	-- boards face the middle
	for i, info in BOARDS do
		board(folder, (i * 2 - 0.5) / 8 * math.pi * 2, info)
	end
	folder.Parent = workspace
	refresh()
	State.on({ "boards" }, refresh)
end

-- The Nova is full: a wave of light that can be seen from every island.
function Plaza.burst()
	flare = 1
	local spot = (center * SUN).Position
	local gold = rgb(0xFFE27A)
	Fx.pillar(center.Position, gold, 46, 620, 2.6)
	Fx.shockwave(spot, gold, 700, 2)
	Fx.shockwave(center.Position + Vector3.new(0, 1, 0), rgb(0xFF8A3D), 420, 1.5)
	Fx.burst(spot, gold, 120, 90, 2.4)
	Fx.shake(0.8)
end

function Plaza.step(t: number, dt: number)
	for _, m in movers do
		m.part.CFrame = center * SUN * m.tilt * CFrame.Angles(0, t * m.speed, 0) * m.offset
	end
	local full = State.novaFull()
	size += (9 + full * 8 - size) * math.min(1, dt * 2)
	flare = math.max(0, flare - dt / 1.6)
	-- it trembles when it is nearly full
	local now = size + flare * 26 + math.sin(t * (2 + full * 9)) * (0.15 + full * 0.35)
	sun.Size = Vector3.one * now
	glow.Size = Vector3.one * (now * 1.25 + 1)
	light.Brightness = 2 + full * 4 + flare * 8
	sparks.Speed = NumberRange.new(5 + full * 8, 12 + full * 18)
	gauge.Text = `NOVA {math.floor(full * 100)}%`
end

return Plaza
