--!nocheck
-- Draws the game icon and the icons for passes, products and badges from the game's own models.
-- lune run tools/art.luau <folder> [name,name]   then   node tests/preview/shoot.mjs <folder>
-- (tools/art.sh does both and puts the pictures into store/)
local Engine = require("../tests/engine/engine")
local Dump = require("../tests/engine/dump")
local process = require("@lune/process")
local roblox = require("@lune/roblox")
Engine.quiet = true

local folder, only = process.args[1], process.args[2]
local CLIENT = "src/StarterPlayer/StarterPlayerScripts/Client/"
local V3, CF, UD = Engine.Vector3, Engine.CFrame, Engine.UDim2
local server = Engine.server(Engine.cloud(), { studio = true })
server:start("src/ServerScriptService/Server/Main.server.luau")
local client = server:join({ id = 1, name = "Ada", width = 512, height = 512, client = false })
Engine.run(1, 1 / 30)
local Config = client.require("src/ReplicatedStorage/Shared/Config.luau")
local Planets = client.require("src/ReplicatedStorage/Shared/Planets.luau")
local Places = client.require("src/ReplicatedStorage/Shared/Places.luau")
local Parts = client.require(CLIENT .. "World/Parts.luau")
local Models = client.require(CLIENT .. "World/Models.luau")
local ItemModels = client.require(CLIENT .. "World/ItemModels.luau")
local Rocket = client.require(CLIENT .. "World/Rocket.luau")
for _, child in client.service("Workspace"):GetChildren() do
	if child.ClassName == "Folder" or child.ClassName == "Model" then
		child:Destroy()
	end
end

local rgb = Parts.rgb
local WHITE, DARK = rgb(0xFFFFFF), rgb(0x0B1030)
local GOLD, GOLD2 = rgb(0xFFB31F), rgb(0xFFDD55)

-- Models --------------------------------------------------------------------------------------

local function block(m, w, h, d, x, y, z, color, material, turn, transparency)
	return Parts.make(m, "Block", V3.new(w, h, d), CF.new(x, y, z) * (turn or CF.new()), color, { material = material, transparency = transparency })
end
local function ball(m, w, x, y, z, color, material, transparency)
	return Parts.make(m, "Ball", V3.new(w, w, w), CF.new(x, y, z), color, { material = material, transparency = transparency })
end
local function disc(m, w, h, x, y, z, color, material, turn, transparency)
	return Parts.make(m, "Cylinder", V3.new(h, w, w), CF.new(x, y, z) * (turn or CF.new()) * Parts.UP, color, { material = material, transparency = transparency })
end
local FACE = CF.Angles(math.pi / 2, 0, 0) -- a disc that looks at the camera

local function coin(m, cf, size)
	local function part(w, h, color, material)
		Parts.make(m, "Cylinder", V3.new(h, w, w), cf * Parts.UP, color, { material = material })
	end
	part(size, size * 0.17, GOLD, "SmoothPlastic")
	part(size * 0.8, size * 0.2, GOLD2, "SmoothPlastic")
	Parts.make(m, "Block", V3.new(size * 0.34, size * 0.22, size * 0.34), cf * CF.Angles(0, math.pi / 4, 0), GOLD, {})
end
local function stack(m, x, z, count, size, seed)
	for i = 1, count do
		local r = math.sin(i * 12.9 + seed * 78.2) * 0.08 * size
		coin(m, CF.new(x + r, (i - 0.5) * size * 0.19, z + r * 0.7) * CF.Angles(0, i, 0), size)
	end
end
local function crystal(m, x, y, z, size, color, light, lean, turn)
	local cf = CF.new(x, y, z) * CF.Angles(0, 0, lean or 0) * CF.Angles(0, 0.62 + (turn or 0) * 0.15, 0)
	local wide = size * 0.4
	local function slice(w, h, at, c, material)
		Parts.make(m, "Block", V3.new(w, h, w), cf * CF.new(0, at, 0), c, { material = material })
	end
	slice(wide, size * 0.56, 0, color)
	-- pointed ends out of thin slices
	local n = 18
	for i = 1, n do
		local k = 1 - (i - 0.5) / n
		slice(wide * k, size * 0.3 / n * 1.05, size * (0.28 + 0.3 * (i - 0.5) / n), color:Lerp(light, 0.45))
		slice(wide * k, size * 0.16 / n * 1.05, -size * (0.28 + 0.16 * (i - 0.5) / n), color:Lerp(DARK, 0.15))
	end
	Parts.make(m, "Block", V3.new(wide * 0.16, size * 0.4, 0.04), cf * CF.new(-wide * 0.24, 0.02 * size, wide / 2), light, { material = "Neon" })
	Parts.make(m, "Block", V3.new(wide * 0.1, size * 0.16, 0.04), cf * CF.new(-wide * 0.02, size * 0.12, wide / 2), light, { material = "Neon" })
end
local BLUE, SKY = rgb(0x2FA8FF), rgb(0xE2FAFF)
-- a sparkle with four points
local function star(m, x, y, z, size, color)
	for i = 0, 1 do
		for k = 0, 9 do
			local w = (1 - k / 10) ^ 1.8
			block(m, size * 0.3 * w + size * 0.02, size * (0.25 + k * 0.085), 0.08, x, y, z, color, "Neon", CF.Angles(0, 0, i * math.pi / 2))
		end
	end
end
-- puts a model that was built around 0,0,0 into the picture
local function moveInto(m, model, cf, scale)
	for _, part in model:GetDescendants() do
		if part:IsA("BasePart") then
			local at = part.CFrame
			part.Size = part.Size * scale
			part.CFrame = cf * ((at - at.Position) + at.Position * scale)
			part.Parent = m
		end
	end
end
local function building(m, id, mk, cf, scale)
	local built = Models.build(id, mk, 0x39C6FF, false, CF.new(), false)
	moveInto(m, built.model, cf, scale)
end
local function drone(m, cf, size, eye)
	local function p(shape, sx, sy, sz, at, color, material, transparency)
		Parts.make(m, shape, V3.new(sx, sy, sz) * size, CF.new(cf.Position) * (cf - cf.Position) * CF.new(at * size), color, { material = material, transparency = transparency })
	end
	p("Ball", 2, 2, 2, V3.new(0, 0, 0), rgb(0xEDF2FF))
	p("Ball", 1.05, 1.05, 1.05, V3.new(0, 0.05, 0.62), rgb(0x141B36))
	p("Ball", 0.8, 0.8, 0.8, V3.new(0, 0.05, 0.86), eye, "Neon")
	p("Ball", 0.26, 0.26, 0.26, V3.new(0.16, 0.22, 1.2), WHITE, "Neon")
	for side = -1, 1, 2 do
		p("Block", 1.1, 0.22, 0.3, V3.new(side * 1.2, 0.5, 0), rgb(0x55648A))
		p("Cylinder", 0.5, 0.36, 0.36, V3.new(side * 1.72, 0.62, 0), rgb(0x55648A))
		Parts.make(m, "Cylinder", V3.new(0.1, 1.9, 1.9) * size, cf * CF.new(V3.new(side * 1.72, 0.95, 0) * size) * Parts.UP, rgb(0x5CE1FF), { material = "Neon", transparency = 0.35 })
	end
end
local function island(m, y, wide, planet)
	local look = Planets.list[planet].look
	local ground, cliff = rgb(look.ground), rgb(look.cliff)
	disc(m, wide, 0.5, 0, y, 0, ground)
	disc(m, wide * 1.02, 0.12, 0, y - 0.22, 0, rgb(look.accent), "Neon")
	for i, k in { 0.9, 0.72, 0.52, 0.32, 0.16 } do
		disc(m, wide * k, wide * 0.115, (i % 2 - 0.5) * 0.2, y - 0.2 - (i - 0.5) * wide * 0.11, 0, cliff:Lerp(DARK, i * 0.08))
	end
end
local function tree(m, x, y, z, s)
	disc(m, 0.3 * s, 1.2 * s, x, y + 0.6 * s, z, rgb(0x7A4A2B))
	ball(m, 1.4 * s, x, y + 1.6 * s, z, rgb(0x3FC04A))
	ball(m, 1 * s, x - 0.5 * s, y + 1.3 * s, z + 0.3 * s, rgb(0x5BDB5F))
	ball(m, 1 * s, x + 0.5 * s, y + 1.4 * s, z + 0.2 * s, rgb(0x2FA53C))
end
local function rocket(m, planet)
	local hidden = Engine.make("Folder", client)
	local built = Rocket.new(hidden, CF.new(0, 0, -Places.PAD_Z), planet, { true, true, true, true, true }, false, 1)
	for _, piece in built.pieces do
		piece.part.Parent = m
	end
	-- fire under the engines
	local tall, w = Planets.list[planet].rocket.height, Planets.list[planet].rocket.height * 0.17
	for i, row in { { 1, 0xFF6A1F }, { 0.8, 0xFFB02E }, { 0.55, 0xFFF0B0 } } do
		for k = 0, 5 do
			ball(m, w * row[1] * (1 - k * 0.13), 0, 4 - k * w * 0.42 * (1.15 - i * 0.12), i * 0.05, rgb(row[2]), "Neon", if i == 1 then 0.35 else 0.05)
		end
	end
	return tall
end

-- Layout ----------------------------------------------------------------------------------------

local screen = Engine.make("ScreenGui", client)
screen.Name = "Art"
screen.IgnoreGuiInset = true
screen.Parent = client.localPlayer:FindFirstChild("PlayerGui")

local function make(class, props, parent)
	local inst = Engine.make(class, client)
	for key, value in props do
		inst[key] = value
	end
	inst.Parent = parent
	return inst
end
local ColorSequence, NumberSequence = roblox.ColorSequence, roblox.NumberSequence
local ColorKey, NumberKey = roblox.ColorSequenceKeypoint, roblox.NumberSequenceKeypoint
local Font = Engine.Enum.Font

local function label(parent, text, size, x, y, color, stroke)
	local title = make("TextLabel", {
		BackgroundTransparency = 1, AnchorPoint = Engine.Vector2.new(0.5, 0.5), Position = UD.fromOffset(x, y), Size = UD.fromOffset(460, size * 1.3),
		Font = Font.FredokaOne, TextSize = size, Text = text, TextColor3 = color or WHITE, ZIndex = 9,
	}, parent)
	make("UIStroke", { Thickness = stroke or size * 0.09, Color = DARK }, title)
	return title
end

-- a coloured disc with rays, a glow and a model in front of it
local function icon(name, hex, draw, view, texts)
	if only and not table.find(string.split(only, ","), name) then
		return
	end
	screen:ClearAllChildren()
	local color = rgb(hex)
	local back = make("Frame", { Size = UD.fromOffset(512, 512), BackgroundColor3 = WHITE, BorderSizePixel = 0 }, screen)
	make("UIGradient", {
		Rotation = 90,
		Color = if view.square
			then ColorSequence.new({ ColorKey.new(0, rgb(0x1B1464)), ColorKey.new(0.45, rgb(0x6A2FE0)), ColorKey.new(0.8, rgb(0xFF5CB8)), ColorKey.new(1, rgb(0xFFB45C)) })
			else ColorSequence.new({ ColorKey.new(0, color:Lerp(DARK, 0.25)), ColorKey.new(0.55, color:Lerp(DARK, 0.6)), ColorKey.new(1, DARK) }),
	}, back)
	for i = 1, 12 do
		local a = math.rad(i * 30 + 8)
		local ray = make("Frame", {
			AnchorPoint = Engine.Vector2.new(0.5, 0.5), Position = UD.fromOffset(256 + math.sin(a) * 200, 250 - math.cos(a) * 200), Size = UD.fromOffset(46, 400),
			Rotation = i * 30 + 8, BackgroundColor3 = color:Lerp(WHITE, 0.35), BorderSizePixel = 0,
		}, back)
		make("UIGradient", { Rotation = 90, Transparency = NumberSequence.new({ NumberKey.new(0, 1), NumberKey.new(0.5, 0.86), NumberKey.new(1, 0.72) }) }, ray)
	end
	-- a soft glow out of many thin discs
	for i = 1, 22 do
		local size = 470 - i * 19
		local dot = make("Frame", {
			AnchorPoint = Engine.Vector2.new(0.5, 0.5), Position = UD.fromOffset(256, 246), Size = UD.fromOffset(size, size), BackgroundColor3 = color:Lerp(WHITE, 0.3 + i * 0.012),
			BackgroundTransparency = 0.955, BorderSizePixel = 0,
		}, back)
		make("UICorner", { CornerRadius = roblox.UDim.new(0.5, 0) }, dot)
	end
	local port = make("ViewportFrame", {
		Size = UD.fromOffset(512, 512), BackgroundTransparency = 1, Ambient = rgb(0xB4BEE0), LightColor = rgb(0xFFF6E8), LightDirection = V3.new(-0.55, -0.9, -0.75), ZIndex = 3,
	}, back)
	local camera = make("Camera", { FieldOfView = view.fov or 28, CFrame = CF.lookAt(view.from, view.to or V3.new(0, 0, 0)) }, port)
	port.CurrentCamera = camera
	local model = make("Model", {}, port)
	draw(model)
	if view.square then
		Dump.write(client, `{folder}/{name}.json`, { seconds = 0.03 })
		return
	end
	-- the ring that follows the round edge
	local ring = make("Frame", { AnchorPoint = Engine.Vector2.new(0.5, 0.5), Position = UD.fromOffset(256, 256), Size = UD.fromOffset(488, 488), BackgroundTransparency = 1, ZIndex = 5 }, back)
	make("UICorner", { CornerRadius = roblox.UDim.new(0.5, 0) }, ring)
	local edge = make("UIStroke", { Thickness = 11, Color = WHITE }, ring)
	make("UIGradient", { Rotation = 45, Color = ColorSequence.new({ ColorKey.new(0, color:Lerp(WHITE, 0.55)), ColorKey.new(0.5, color), ColorKey.new(1, color:Lerp(rgb(0xFF6BD6), 0.5)) }) }, edge)
	for _, row in texts or {} do
		label(back, row[1], row[2], row[3], row[4], row[5] and rgb(row[5]))
	end
	Dump.write(client, `{folder}/{name}.json`, { seconds = 0.03 })
end

-- Game passes ---------------------------------------------------------------------------------------

local P, D = Config.passes, Config.products
icon("pass_double_credits", P.double_credits.color, function(m)
	stack(m, -1.7, -0.3, 6, 2, 1)
	stack(m, 1.7, -0.4, 8, 2, 2)
	stack(m, 0, 0.5, 4, 2, 3)
	coin(m, CF.new(-0.1, 2.1, 0.2) * CF.Angles(math.pi / 2 - 0.25, 0, 0.35), 2.7)
end, { from = V3.new(0, 4.6, 13.5), to = V3.new(0, 1, 0) }, { { "2x", 170, 256, 362 } })

icon("pass_vip", P.vip.color, function(m)
	for i = 1, 16 do
		local turn = CF.Angles(0, i / 16 * math.pi * 2, 0)
		Parts.make(m, "Block", V3.new(0.86, 1, 0.3), turn * CF.new(0, 0, 2), GOLD, {})
		Parts.make(m, "Block", V3.new(0.9, 0.2, 0.42), turn * CF.new(0, -0.45, 2), GOLD2, {})
	end
	for i = 0, 7 do
		local turn = CF.Angles(0, i / 8 * math.pi * 2, 0)
		local tall = if i % 2 == 0 then 1 else 0.62
		Parts.make(m, "Block", V3.new(0.95 * tall, 0.95 * tall, 0.26), turn * CF.new(0, 0.55 + tall * 0.25, 2) * CF.Angles(0, 0, math.pi / 4), GOLD, {})
		Parts.make(m, "Block", V3.new(0.3, 1.5 * tall, 0.24), turn * CF.new(0, 0.65 + tall * 0.55, 2), GOLD, {})
		Parts.make(m, "Ball", V3.new(0.52, 0.52, 0.52) * (0.6 + tall * 0.4), turn * CF.new(0, 0.75 + tall * 1.3, 2), if i % 2 == 0 then rgb(0xFF5CC8) else rgb(0x5CE1FF), { material = "Neon" })
		Parts.make(m, "Block", V3.new(0.42, 0.42, 0.2), turn * CF.new(0, 0.05, 2.14) * CF.Angles(0, 0, math.pi / 4), if i % 2 == 0 then rgb(0x5CE1FF) else rgb(0xFF5CC8), { material = "Neon" })
	end
end, { from = V3.new(0, 4.2, 12.5), to = V3.new(0, 0.55, 0) }, { { "VIP", 104, 256, 400 } })

icon("pass_builder_drones", P.builder_drones.color, function(m)
	building(m, "assembler", 3, CF.new(0, -2.3, 0) * CF.Angles(0, 0.5, 0), 0.34)
	drone(m, CF.new(-1.75, 1.75, 0.3) * CF.Angles(0.35, 0.55, 0), 0.85, rgb(0x5CE1FF))
	drone(m, CF.new(1.85, 2.35, -0.6) * CF.Angles(0.35, -0.5, 0), 0.68, rgb(0xFFC83D))
	for _, row in { { -1.35, 1.45, -0.45, -1.1, 0x5CE1FF }, { 1.6, 2.15, 0.75, -1.1, 0xFFC83D } } do
		local a, b = V3.new(row[1], row[2], 0.6), V3.new(row[3], row[4], 1)
		Parts.make(m, "Block", V3.new(0.13, 0.13, (a - b).Magnitude), CF.lookAt((a + b) / 2, b), rgb(row[5]), { material = "Neon" })
		ball(m, 0.42, b.X, b.Y, b.Z, WHITE, "Neon")
	end
end, { from = V3.new(0, 3.2, 15), to = V3.new(0, 0.05, 0) })

icon("pass_night_shift", P.night_shift.color, function(m)
	-- a crescent out of balls: big in the middle, small at the tips
	for i = 0, 90 do
		local k = i / 90
		local a = math.rad(48 + k * 264)
		local s = 0.25 + math.sin(k * math.pi) ^ 0.75 * 1.55
		local r = 2.3 - s * 0.22
		ball(m, s, math.cos(a) * r + 0.1, math.sin(a) * r + 0.3, -1, rgb(0xFFDF7E), "Neon")
		ball(m, s * 0.8, math.cos(a) * r + 0.02, math.sin(a) * r + 0.38, -0.8, rgb(0xFFEDB0), "Neon")
	end
	building(m, "smelter", 2, CF.new(1.05, -2.1, 1.2) * CF.Angles(0, -0.45, 0), 0.3)
	star(m, 1.5, 2.2, 0, 0.8, rgb(0xFFF6CC))
	star(m, 2.6, 0.9, 0, 0.5, rgb(0xC9E6FF))
	star(m, 0.75, 0.95, 0, 0.42, rgb(0xFFF6CC))
	for i = 0, 2 do
		ball(m, 0.36 + i * 0.2, 1.05 + i * 0.12, 0.05 + i * 0.42, 1, rgb(0xDDE6FF), nil, 0.12 + i * 0.2)
	end
end, { from = V3.new(0, 1.2, 15), to = V3.new(0, 0.1, 0) })

icon("pass_mining_drone", P.mining_drone.color, function(m)
	drone(m, CF.new(-0.8, 1.35, 0.2) * CF.Angles(0.45, 0.5, 0), 1.15, rgb(0x6BFF9E))
	local ore = ItemModels.icon("copper_ore")
	moveInto(m, ore, CF.new(1.55, -1.75, 0.6) * CF.Angles(0, 0.4, 0), 1.25)
	local a, b = V3.new(-0.1, 0.8, 1.3), V3.new(1.35, -1.15, 1.5)
	Parts.make(m, "Block", V3.new(0.17, 0.17, (a - b).Magnitude), CF.lookAt((a + b) / 2, b), rgb(0x6BFF9E), { material = "Neon" })
	ball(m, 0.62, b.X, b.Y, b.Z, WHITE, "Neon")
	for i, p in { { 2.3, -0.4 }, { 0.65, -0.55 }, { 2.7, -1.1 }, { 1.7, 0.15 } } do
		block(m, 0.24, 0.24, 0.24, p[1], p[2], 1.6, rgb(0xFFB26B), nil, CF.Angles(i, i * 2, 0))
	end
end, { from = V3.new(0.1, 1.6, 17.5), to = V3.new(0.1, -0.1, 0) })

icon("pass_mega_island", P.mega_island.color, function(m)
	island(m, 0, 6.4, 1)
	tree(m, -2.1, 0.25, 0.4, 0.85)
	tree(m, 2.2, 0.25, -0.7, 1)
	tree(m, -1, 0.25, -1.9, 0.7)
	building(m, "drill", 5, CF.new(0.35, 0.25, 0.55) * CF.Angles(0, -0.5, 0), 0.22)
	building(m, "smelter", 4, CF.new(-0.4, 0.25, -0.75) * CF.Angles(0, 0.4, 0), 0.17)
	for i, p in { { 1.6, 1.4 }, { 2.05, 1 }, { -1.3, 1.9 } } do
		crystal(m, p[1], 0.55, p[2], 0.7, BLUE, SKY, (i - 2) * 0.25, i)
	end
end, { from = V3.new(0, 5.2, 15.5), to = V3.new(0, -0.35, 0) })

icon("pass_jetpack", P.jetpack.color, function(m)
	local turn = CF.Angles(0, 0.45, 0.12)
	local function p(shape, w, h, d, x, y, z, color, material, transparency)
		Parts.make(m, shape, if shape == "Cylinder" then V3.new(h, w, w) else V3.new(w, h, d), turn * CF.new(x, y, z) * (if shape == "Cylinder" then Parts.UP else CF.new()), color, { material = material, transparency = transparency })
	end
	p("Block", 2, 2.5, 0.95, 0, 0.9, 0, rgb(0x1C2440))
	p("Block", 1.7, 0.18, 1.05, 0, 1.7, 0, rgb(0x55648A))
	p("Block", 1.7, 0.18, 1.05, 0, 0.1, 0, rgb(0x55648A))
	p("Block", 1, 1, 0.3, 0, 0.95, 0.45, rgb(0x5CE1FF), "Neon")
	p("Block", 0.5, 0.5, 0.36, 0, 0.95, 0.5, WHITE, "Neon")
	for side = -1, 1, 2 do
		p("Cylinder", 1.15, 2.6, 0, side * 1.45, 0.9, 0.1, rgb(0xFF7A3D))
		p("Ball", 1.15, 1.15, 1.15, side * 1.45, 2.2, 0.1, rgb(0xFFB26B))
		p("Cylinder", 1.22, 0.24, 0, side * 1.45, 1.5, 0.1, WHITE)
		p("Cylinder", 0.85, 0.5, 0, side * 1.45, -0.6, 0.1, rgb(0x9FB0CF), "Metal")
		for i, row in { { 0.95, 0xFF6A1F, 0.3 }, { 0.72, 0xFFB02E, 0.05 }, { 0.42, 0xFFF6CC, 0 } } do
			for k = 0, 4 do
				p("Ball", row[1] * (1 - k * 0.15), row[1] * (1 - k * 0.15), row[1] * (1 - k * 0.15), side * 1.45, -1.05 - k * 0.42 * (1.1 - i * 0.15), 0.1 + i * 0.06, rgb(row[2]), "Neon", row[3])
			end
		end
	end
end, { from = V3.new(0, 1.2, 14), to = V3.new(0, 0, 0) })

-- Products --------------------------------------------------------------------------------------------

local function gift(m, s, color, ribbon)
	block(m, 2.6 * s, 1.9 * s, 2.6 * s, 0, 0.95 * s, 0, color)
	block(m, 2.9 * s, 0.6 * s, 2.9 * s, 0, 2.05 * s, 0, color:Lerp(WHITE, 0.2))
	for _, t in { 0, math.pi / 2 } do
		block(m, 0.55 * s, 1.92 * s, 2.64 * s, 0, 0.95 * s, 0, ribbon, nil, CF.Angles(0, t, 0))
		block(m, 0.55 * s, 0.62 * s, 2.94 * s, 0, 2.05 * s, 0, ribbon, nil, CF.Angles(0, t, 0))
	end
	for side = -1, 1, 2 do
		block(m, 1 * s, 0.55 * s, 0.4 * s, side * 0.6 * s, 2.72 * s, 0, ribbon, nil, CF.Angles(0, 0, side * 0.5))
	end
	ball(m, 0.6 * s, 0, 2.6 * s, 0, ribbon:Lerp(WHITE, 0.3))
end
icon("product_starter", D.starter.color, function(m)
	local g = make("Model", {}, m)
	gift(g, 1, rgb(0xFF4FA8), GOLD2)
	for _, part in g:GetDescendants() do
		part.CFrame = CF.new(0, -1.9, -0.5) * CF.Angles(0, 0.55, 0) * part.CFrame
	end
	crystal(m, -1.9, -1, 1.4, 1.7, BLUE, SKY, 0.25, 0.4)
	crystal(m, -2.6, -1.4, 1, 1.05, BLUE, SKY, 0.5, 1)
	stack(m, 2.1, 1.3, 4, 1.35, 5)
	for _, part in m:GetChildren() do
		if part.ClassName ~= "Model" and part.Position.X > 1 then
			part.CFrame = part.CFrame + V3.new(0, -1.9, 0)
		end
	end
end, { from = V3.new(0, 3.4, 14), to = V3.new(0, -0.2, 0) })

icon("product_flux_1", 0x3C9DFF, function(m)
	crystal(m, 0, 0.1, 0, 3.6, BLUE, SKY, 0.12, 0.7)
	crystal(m, 1.35, -0.9, 0.2, 1.7, BLUE, SKY, -0.45, 0.2)
	crystal(m, -1.3, -0.95, 0.3, 1.5, BLUE, SKY, 0.5, 1.2)
end, { from = V3.new(0, 1.4, 14) }, { { "100", 92, 256, 410 } })
icon("product_flux_2", 0x3C9DFF, function(m)
	for _, c in { { 0, 0.4, -0.5, 3.6, 0.05 }, { -1.5, -0.1, 0, 2.7, 0.4 }, { 1.55, 0, 0, 2.8, -0.35 }, { -0.7, -0.8, 1, 1.9, 0.3 }, { 0.9, -0.85, 1, 1.8, -0.25 }, { 2.5, -0.95, 0.3, 1.5, -0.6 }, { -2.4, -1, 0.3, 1.4, 0.65 } } do
		crystal(m, c[1], c[2], c[3], c[4], BLUE, SKY, c[5], c[1] * 2)
	end
end, { from = V3.new(0, 1.4, 14.5) }, { { "480", 92, 256, 410 } })
local function crate(m, color, band)
	block(m, 4.6, 2, 3, 0, -1.4, 0, color)
	for x = -1, 1, 2 do
		block(m, 0.4, 2.2, 3.2, x * 2.1, -1.35, 0, band)
	end
	block(m, 4.8, 0.35, 3.2, 0, -0.5, 0, band)
	block(m, 4.8, 0.35, 3.2, 0, -2.3, 0, band)
end
icon("product_flux_3", 0x7B62FF, function(m)
	crate(m, rgb(0x8A5A3A), rgb(0xD39A5C))
	for i = 1, 11 do
		crystal(m, math.sin(i * 2.4) * 1.55, 0.1 + math.sin(i * 1.7) * 0.35 + (if i % 3 == 0 then 0.5 else 0), math.cos(i * 2.4) * 0.8, 1.7 + math.sin(i) * 0.35, BLUE, SKY, math.sin(i * 5) * 0.45, i)
	end
end, { from = V3.new(0, 3.4, 15), to = V3.new(0, -0.25, 0) }, { { "1,250", 84, 256, 416 } })
icon("product_flux_4", 0xFFB52E, function(m)
	crate(m, rgb(0x2C3A66), GOLD)
	-- the open lid of a treasure chest
	block(m, 4.8, 2.2, 0.5, 0, 0.75, -1.75, rgb(0x2C3A66), nil, CF.Angles(-0.35, 0, 0))
	block(m, 5, 0.35, 0.6, 0, 1.75, -2.1, GOLD, nil, CF.Angles(-0.35, 0, 0))
	block(m, 0.9, 0.9, 0.3, 0, -1.2, 1.6, GOLD2, nil, CF.Angles(0, 0, math.pi / 4))
	for i = 1, 14 do
		crystal(m, math.sin(i * 2.4) * 1.75, 0.2 + math.sin(i * 1.7) * 0.4 + (if i % 3 == 0 then 0.7 else 0), math.cos(i * 2.4) * 0.8, 1.9 + math.sin(i) * 0.4, BLUE, SKY, math.sin(i * 5) * 0.5, i)
	end
	coin(m, CF.new(-2.5, -1.9, 2) * CF.Angles(1.2, 0, 0.3), 1.2)
	coin(m, CF.new(2.4, -1.95, 2.1) * CF.Angles(1.2, 0, -0.3), 1.2)
end, { from = V3.new(0, 3.4, 16), to = V3.new(0, -0.15, 0) }, { { "3,200", 84, 256, 416 } })

local function clock(m, hours)
	disc(m, 4.6, 0.5, 0, 0.55, 0, rgb(0x1C2440), nil, FACE)
	disc(m, 4.1, 0.6, 0, 0.55, 0, rgb(0xF4F8FF), nil, FACE)
	for i = 1, 12 do
		local a = i / 12 * math.pi * 2
		block(m, if i % 3 == 0 then 0.28 else 0.16, if i % 3 == 0 then 0.55 else 0.32, 0.2, math.sin(a) * 1.66, 0.55 + math.cos(a) * 1.66, 0.3, rgb(0x2C3A66), nil, CF.Angles(0, 0, -a))
	end
	local function hand(a, long, w, color)
		block(m, w, long, 0.16, math.sin(a) * long * 0.42, 0.55 + math.cos(a) * long * 0.42, 0.42, color, nil, CF.Angles(0, 0, -a))
	end
	hand(0, 1.5, 0.22, rgb(0x1C2440))
	hand(hours / 12 * math.pi * 2, 1.1, 0.3, rgb(0xFF5C5C))
	disc(m, 0.5, 0.3, 0, 0.55, 0.45, rgb(0xFF5C5C), nil, FACE)
	-- two arrows: fast forward
	for i = 0, 1 do
		for k = 0, 39 do
			block(m, 0.04, 1.5 * (1 - k / 40), 0.3, 0.95 + i * 0.85 + k * 0.026, -1.15, 1.1 + i * 0.05, if i == 0 then rgb(0x3BE07E) else rgb(0xA8FFC8), "Neon")
		end
	end
end
for i, hours in { 1, 4, 12 } do
	icon(`product_warp_{i}`, if i == 3 then 0xFFB52E else 0x35C96F, function(m)
		clock(m, hours)
	end, { from = V3.new(-1.5, 1.8, 14), to = V3.new(0.15, 0.05, 0) }, { { `{hours}h`, 118, 196, 402 } })
end

icon("product_server_boost", D.server_boost.color, function(m)
	-- a party popper
	local cf = CF.new(-1.5, -1.6, 0) * CF.Angles(0, 0, -0.75)
	for k = 0, 11 do
		Parts.make(m, "Cylinder", V3.new(0.26, 0.25 + k * 0.17, 0.25 + k * 0.17), cf * CF.new(0, k * 0.25, 0) * Parts.UP, if k // 2 % 2 == 0 then rgb(0xFFC83D) else rgb(0xFF5CC8), {})
	end
	local colors = { 0xFF5CC8, 0x5CE1FF, 0xFFDD55, 0x6BFF9E, 0xB48CFF, 0xFFFFFF }
	for i = 1, 46 do
		local a = 0.75 + math.sin(i * 7.3) * 0.75
		local far = 1.2 + (i * 0.618 % 1) * 3.6
		local x, y = 0.35 + math.sin(a) * far * 0.95, 0.1 + math.cos(a) * far * 0.85
		if i % 3 == 0 then
			ball(m, 0.26, x - 0.3, y - 0.2, math.sin(i) * 1.2, rgb(colors[i % 6 + 1]), "Neon")
		else
			block(m, 0.34, 0.2, 0.08, x - 0.3, y - 0.2, math.sin(i) * 1.2, rgb(colors[i % 6 + 1]), nil, CF.Angles(i, i * 2, i * 3))
		end
	end
end, { from = V3.new(0, 0.8, 14.5), to = V3.new(0.1, 0.35, 0) }, { { "2x", 120, 335, 395 } })

icon("product_ad_reward", D.ad_reward.color, function(m)
	block(m, 5, 3.4, 0.5, 0, 0.5, 0, rgb(0x1C2440))
	block(m, 4.5, 2.9, 0.56, 0, 0.5, 0, rgb(0x2F6BFF), "Neon")
	block(m, 0.5, 0.9, 0.4, 0, -1.6, -0.1, rgb(0x55648A))
	block(m, 2.4, 0.3, 1, 0, -2, 0, rgb(0x55648A))
	for k = 0, 43 do
		block(m, 0.045, 1.8 * (1 - k / 44), 0.3, -0.65 + k * 0.036, 0.5, 0.35, WHITE, "Neon")
	end
end, { from = V3.new(2.4, 1.6, 15), to = V3.new(0, 0, 0) })

-- Badges -----------------------------------------------------------------------------------------------

icon("badge_welcome", 0x39C6FF, function(m)
	-- a hard hat
	local yellow = rgb(0xFFC52E)
	for k = 0, 15 do
		local h = k / 16
		disc(m, 4.1 * math.sqrt(1 - h * h), 0.16, 0, h * 2, 0, yellow:Lerp(WHITE, h * 0.12))
	end
	disc(m, 5.1, 0.2, 0, -0.05, 0.35, rgb(0xFFB31F))
	disc(m, 4.3, 0.24, 0, 0.12, 0, rgb(0xE89A12))
	for _, x in { 0, -0.85, 0.85 } do
		for k = 0, 14 do
			local a = k / 14 * math.pi
			local r = 2.03 * math.sqrt(math.max(0, 1 - (x / 2.2) ^ 2))
			block(m, 0.34, 0.3, 0.52, x, math.sin(a) * r + 0.02, math.cos(a) * r, rgb(0xFFE07A), nil, CF.Angles(math.pi / 2 - a, 0, 0))
		end
	end
	disc(m, 0.95, 0.4, 0, 0.85, 1.85, rgb(0x5CE1FF), "Neon", CF.Angles(1.15, 0, 0))
	star(m, 2.6, 2, 0, 0.8, WHITE)
	star(m, -2.7, 1.6, 0, 0.55, rgb(0xFFF6CC))
end, { from = V3.new(0, 3.2, 15), to = V3.new(0, 0.55, 0) })

local tilt = CF.Angles(0, 0, -0.42)
for planet, name in { "badge_first_launch", "badge_cinder", "badge_glacia", "badge_auric", "badge_nyx" } do
	local look = Planets.list[planet].look
	local tall = Planets.list[planet].rocket.height
	icon(name, ({ 0x3BD16F, 0xFF5A2E, 0x5CB8FF, 0xFFB52E, 0xD98CFF })[planet], function(m)
		rocket(m, planet)
		for _, part in m:GetDescendants() do
			part.CFrame = tilt * CF.new(0, -tall * 0.42, 0) * CF.Angles(0, 0.5, 0) * part.CFrame
		end
		for i = 1, 7 do
			local a = i * 2.4
			star(m, math.cos(a) * tall * 0.62, math.sin(a) * tall * 0.52, -tall * 0.3, tall * (0.05 + i % 3 * 0.02), if i % 2 == 0 then WHITE else rgb(look.accent))
		end
	end, { from = V3.new(0, tall * 0.1, tall * 3.1), to = V3.new(0, 0, 0) })
end

icon("badge_meteor", 0xFF7A3D, function(m)
	local dir = V3.new(0.72, 0.69, -0.1)
	for k = 0, 26 do
		local p = V3.new(-1.2, -1.15, 0) + dir * (k * 0.19)
		ball(m, 2.1 * (1 - k / 29), p.X, p.Y, p.Z - 0.2, rgb(0xFF6A1F):Lerp(rgb(0xFFDD55), k / 26), "Neon", 0.25 + k / 60)
	end
	local rock = CF.new(-1.25, -1.2, 0.6)
	for i, p in { { 0, 0, 0, 2 }, { 0.5, 0.35, 0.4, 1.2 }, { -0.5, -0.3, 0.45, 1.25 }, { 0.35, -0.55, 0.4, 1.1 }, { -0.45, 0.55, 0.3, 1.1 } } do
		Parts.make(m, "Block", V3.new(p[4], p[4], p[4]) * 0.86, rock * CF.new(p[1], p[2], p[3]) * CF.Angles(i, i * 1.7, i * 0.6), rgb(if i % 2 == 0 then 0x6A4B5C else 0x54394A), { material = "Slate" })
	end
	for i, p in { { -1.5, -0.7 }, { -0.8, -1.6 }, { -1.9, -1.6 } } do
		ball(m, 0.42, p[1], p[2], 1.75, rgb(0xFFE07A), "Neon")
	end
	star(m, -2.2, 1.7, 0, 0.7, WHITE)
	star(m, 2.3, -1.4, 0, 0.6, rgb(0xFFF6CC))
end, { from = V3.new(0, 0, 14) })

icon("badge_millionaire", 0xFFC83D, function(m)
	for i, p in { { 0, 0, 12 }, { -1.9, 0.3, 8 }, { 1.9, 0.2, 9 }, { -0.95, 1.6, 5 }, { 1.05, 1.6, 4 } } do
		stack(m, p[1], p[2], p[3], 1.75, i)
	end
	star(m, -2, 4, 0, 0.8, WHITE)
	star(m, 2.2, 4.1, 0, 0.6, WHITE)
end, { from = V3.new(0, 6, 15.5), to = V3.new(0, 1.35, 0) }, { { "1M", 128, 256, 380 } })

icon("badge_voyager", 0x5C7CFF, function(m)
	-- a compass that points at a star
	local face = CF.Angles(-0.12, 0.1, 0)
	local function flat(w, h, z, color, material)
		disc(m, w, h, 0, -0.25, z, color, material, face * FACE)
	end
	flat(5.3, 0.5, -0.3, GOLD)
	flat(4.7, 0.54, -0.28, GOLD2)
	flat(4.3, 0.58, -0.26, rgb(0x16225A))
	flat(3.5, 0.6, -0.25, rgb(0x20308A))
	for i = 0, 11 do
		local a = i / 12 * math.pi * 2
		local at = face * V3.new(math.sin(a) * 1.92, math.cos(a) * 1.92, 0.08)
		ball(m, if i % 3 == 0 then 0.34 else 0.18, at.X, at.Y - 0.25, at.Z, if i % 3 == 0 then WHITE else rgb(0x8FD8FF), "Neon")
	end
	for k = 0, 15 do
		local w = 0.95 * (1 - k / 16)
		for side = -1, 1, 2 do
			local turn = face * CF.Angles(0, 0, -0.62)
			local at = turn * V3.new(0, side * (0.05 + k * 0.105), 0.32)
			block(m, w, 0.11, 0.2, at.X, at.Y - 0.25, at.Z, if side == 1 then rgb(0xFF4B5C) else WHITE, "Neon", turn)
		end
	end
	disc(m, 0.62, 0.3, 0, -0.25, 0.45, GOLD2, nil, face * FACE)
	star(m, 2.05, 2.15, 0.9, 1.15, rgb(0xFFF1A8))
	star(m, -2.6, 1.9, 0, 0.5, WHITE)
	star(m, 2.7, -1.9, 0, 0.45, WHITE)
end, { from = V3.new(0, 0, 14.6), to = V3.new(0, 0, 0) })

icon("badge_curator", 0xE39A3B, function(m)
	-- a small museum with something shining in it
	local stone, shade = rgb(0xF7F2E6), rgb(0xD9CDB4)
	for i = 0, 2 do
		block(m, 5.6 - i * 0.45, 0.28, 3.4 - i * 0.4, 0, -2.1 + i * 0.28, 0, if i % 2 == 0 then shade else stone)
	end
	block(m, 4.2, 2.7, 0.3, 0, -0.1, -1.1, rgb(0x3A2A55))
	for _, x in { -1.95, -0.98, 0.98, 1.95 } do
		disc(m, 0.52, 2.5, x, -0.12, 0.85, stone)
		block(m, 0.72, 0.2, 0.72, x, -1.32, 0.85, shade)
		block(m, 0.72, 0.2, 0.72, x, 1.1, 0.85, shade)
	end
	block(m, 5, 0.42, 3, 0, 1.4, 0, stone)
	for k = 0, 13 do
		block(m, 5.2 * (1 - k / 14), 0.1, 2.9, 0, 1.68 + k * 0.095, 0, if k == 0 then shade else stone)
	end
	disc(m, 0.62, 0.2, 0, 2.02, 1.42, GOLD, "Neon", FACE)
	block(m, 0.9, 0.7, 0.9, 0, -1.1, 0.7, rgb(0x5B4A7A))
	crystal(m, 0, 0.05, 0.9, 1.5, rgb(0x7A4DFF), rgb(0xF0E2FF), 0, 1)
	star(m, 0.62, 0.62, 1.9, 0.42, WHITE)
	star(m, -2.7, 2.3, 0, 0.65, WHITE)
	star(m, 2.75, 2.5, 0, 0.5, rgb(0xFFF6CC))
end, { from = V3.new(1.9, 1.2, 18.4), to = V3.new(0, 0.15, 0) })

icon("badge_nova", 0xFFB02E, function(m)
	-- one star, and everybody who charged it
	for i = 0, 11 do
		local a = i / 12 * math.pi * 2
		for k = 0, 9 do
			local w = (if i % 2 == 0 then 0.5 else 0.34) * (1 - k / 10)
			local r = 1.35 + k * (if i % 2 == 0 then 0.155 else 0.09)
			block(m, w, 0.18, 0.1, math.sin(a) * r, math.cos(a) * r, -0.5, rgb(0xFFF6CC), "Neon", CF.Angles(0, 0, -a))
		end
	end
	ball(m, 2.7, 0, 0, 0, rgb(0xFFE27A), "Neon")
	ball(m, 2.1, 0, 0, 0.7, rgb(0xFFF8DC), "Neon")
	for i, color in { 0xFF5C8A, 0x5CE1FF, 0x7CFF6B, 0xD98CFF, 0xFF7A3D, 0x3F8CFF } do
		local a = (i - 0.5) / 6 * math.pi * 2
		local x, y = math.sin(a) * 2.42, math.cos(a) * 2.42
		ball(m, 0.92, x, y, 0.9, rgb(color))
		for side = -1, 1, 2 do
			ball(m, 0.17, x + side * 0.16, y + 0.08, 1.36, DARK)
		end
		for k = -3, 3 do
			local b = k * 0.33
			ball(m, 0.085, x + math.sin(b) * 0.25, y + 0.02 - math.cos(b) * 0.25, 1.38, DARK)
		end
	end
end, { from = V3.new(0, 0, 14.6), to = V3.new(0, 0, 0) })

-- The game icon -------------------------------------------------------------------------------------------

icon("icon", 0x7A4DFF, function(m)
	-- a planet with a ring, far behind
	ball(m, 4.2, -3.7, 3.3, -9, rgb(0xFF7AC8))
	for i, row in { { 7.8, 0xFFC4E6 }, { 6.9, 0xFFE9F6 }, { 5.9, 0xFFA6DA } } do
		disc(m, row[1], 0.04 + i * 0.02, -3.7, 3.3, -9, rgb(row[2]), "Neon", CF.Angles(0.42, 0, -0.5))
	end
	ball(m, 1.3, 4.9, 1.1, -8, rgb(0x5CE1FF), "Neon", 0.1)
	-- the island with a small factory
	local land = make("Model", {}, nil)
	island(land, 0, 7.4, 1)
	tree(land, -3, 0.25, 0.3, 0.95)
	tree(land, 3.05, 0.25, 0.2, 0.85)
	tree(land, 2.5, 0.25, -1.4, 0.7)
	building(land, "smelter", 4, CF.new(-1.75, 0.25, 0.95) * CF.Angles(0, 0.5, 0), 0.24)
	building(land, "drill", 5, CF.new(1.85, 0.25, 1.05) * CF.Angles(0, -0.5, 0), 0.25)
	for i, p in { { -0.7, 2.5, 0.8 }, { -0.25, 2.75, 0.6 }, { 0.75, 2.6, 0.9 }, { 2.8, 1.5, 0.7 }, { -2.7, 1.9, 0.65 } } do
		crystal(land, p[1], 0.6, p[2], p[3], BLUE, SKY, (i % 3 - 1) * 0.3, i)
	end
	moveInto(m, land, CF.new(0, -1.95, 0) * CF.Angles(0.1, 0, 0), 0.86)
	-- the rocket, its fire and the smoke
	local ship = make("Model", {}, nil)
	local tall = rocket(ship, 1)
	local lean = CF.new(0.72, 0.8, 2.4) * CF.Angles(0, 0, -0.32) * CF.Angles(0, 0.5, 0)
	moveInto(m, ship, lean * CF.new(0, -1.2, 0), 3.75 / tall)
	local function fire(k: number)
		return (lean * CF.new(0, -1.1 - k * 1.85, 0)).Position
	end
	for i, row in { { 0.95, 0xFF6A1F, 0 }, { 0.72, 0xFF9A2E, 0 }, { 0.5, 0xFFD24A, 0 }, { 0.27, 0xFFFBE6, 0 } } do
		for k = 0, 24 do
			local t = k / 24
			local at = fire(t * (1.12 - i * 0.12))
			local wide = row[1] * (1 - t ^ 1.3 * 0.72) * (0.72 + math.sin(math.min(1, t * 5) * math.pi / 2) * 0.28)
			ball(m, wide, at.X, at.Y, at.Z + (0.95 - row[1]) * 0.5 + i * 0.08, rgb(row[2]), "Neon", row[3])
		end
	end
	local ground = fire(1)
	for i = 1, 30 do
		local a = i * 2.39996
		local r = 0.35 + (i / 30) ^ 0.7 * 1.9
		local s = 0.88 - i * 0.012 + math.sin(i * 5) * 0.12
		ball(m, s, ground.X - 0.1 + math.cos(a) * r, ground.Y - 0.05 + math.sin(a * 1.7) * 0.2 - r * 0.05, 1.2 + math.sin(a) * r * 0.5, rgb(0xFFFFFF):Lerp(rgb(0xFFB85C), math.max(0, 0.8 - r * 0.6)), nil, if i % 3 == 0 then 0.25 else 0.05)
	end
	for i, p in { { -0.75, 3.2, 0.5 }, { 3.35, 3, 0.6 }, { 3.5, -0.5, 0.4 }, { -3.4, 0.2, 0.5 }, { -1.5, 1.1, 0.35 }, { 3, 1.9, 0.3 } } do
		star(m, p[1], p[2], -1, p[3], if i % 2 == 0 then WHITE else rgb(0xCFF6FF))
	end
end, { from = V3.new(0, 1.2, 16), to = V3.new(0, 0, 0), square = true })
