--!nocheck
-- Writes what a player would see to a JSON file: parts, beams, particles, lights and the
-- whole interface with its real layout. tests/preview draws it.
local fs = require("@lune/fs")
local roblox = require("@lune/roblox")
local serde = require("@lune/serde")
local Engine = require("./engine")

local V3, CF = roblox.Vector3, roblox.CFrame
local data = Engine.data
local get = Engine.solver.get

local Dump = {}

local function round(v, n)
	local k = 10 ^ (n or 3)
	return math.floor(v * k + 0.5) / k
end
local function color(c)
	return { math.clamp(math.floor(c.R * 255 + 0.5), 0, 255), math.clamp(math.floor(c.G * 255 + 0.5), 0, 255), math.clamp(math.floor(c.B * 255 + 0.5), 0, 255) }
end
local function at(sequence, t)
	-- value of a NumberSequence or ColorSequence
	local keys = sequence.Keypoints
	if t <= keys[1].Time then
		return keys[1].Value
	end
	for i = 2, #keys do
		local a, b = keys[i - 1], keys[i]
		if t <= b.Time then
			local k = if b.Time > a.Time then (t - a.Time) / (b.Time - a.Time) else 1
			if type(a.Value) == "number" then
				return a.Value + (b.Value - a.Value) * k
			end
			return a.Value:Lerp(b.Value, k)
		end
	end
	return keys[#keys].Value
end
local function cframe(cf)
	local n = { cf:GetComponents() }
	for i, v in n do
		n[i] = round(v, 4)
	end
	return n
end

-- Parts -----------------------------------------------------------------------------------

local function partRow(d)
	local size, p = get(d, "Size"), d.props
	local shape = get(d, "Shape")
	shape = if d.class.name == "WedgePart" then "Wedge" elseif d.class.name == "CornerWedgePart" then "CornerWedge" elseif shape then shape.Name else "Block"
	local t = get(d, "Transparency")
	local ltm = p.LocalTransparencyModifier or 0
	t = 1 - (1 - t) * (1 - ltm)
	local c = color(get(d, "Color"))
	return {
		shape, round(size.X), round(size.Y), round(size.Z), cframe(d.cf or CF.new()), c, get(d, "Material").Name, round(t, 2),
		get(d, "CastShadow") ~= false, get(d, "Reflectance") or 0,
	}, t
end

local function partsOf(root)
	local rows = {}
	for _, inst in root:GetDescendants() do
		local d = data(inst)
		if d.class.isA.BasePart and d.class.name ~= "Terrain" then
			local row, t = partRow(d)
			if t < 0.995 then
				table.insert(rows, row)
			end
		end
	end
	return rows
end

-- Interface ------------------------------------------------------------------------------------

local function gradientRow(d)
	local colors, alphas = {}, {}
	for _, key in get(d, "Color").Keypoints do
		table.insert(colors, { round(key.Time), color(key.Value) })
	end
	for _, key in get(d, "Transparency").Keypoints do
		table.insert(alphas, { round(key.Time), round(1 - key.Value) })
	end
	return { rot = get(d, "Rotation") or 0, c = colors, a = alphas }
end

local function childOf(d, class)
	for _, child in d.children do
		if data(child).class.name == class then
			return data(child)
		end
	end
	return nil
end

local function guiRow(d)
	local r = d.rect
	local s = r.s
	local row = { n = d.name, x = round(r.x, 2), y = round(r.y, 2), w = round(r.w, 2), h = round(r.h, 2) }
	local alpha = 1 - get(d, "BackgroundTransparency")
	if alpha > 0 then
		row.bg = color(get(d, "BackgroundColor3"))
		row.ba = round(alpha)
	end
	local corner, gradient = childOf(d, "UICorner"), childOf(d, "UIGradient")
	if corner then
		local c = get(corner, "CornerRadius")
		row.r = round(math.min(c.Offset * s + c.Scale * math.min(r.w, r.h), r.w / 2, r.h / 2), 2)
	end
	if gradient and get(gradient, "Enabled") ~= false then
		row.g = gradientRow(gradient)
	end
	for _, child in d.children do
		local c = data(child)
		if c.class.name == "UIStroke" and get(c, "Enabled") ~= false then
			local onText = get(c, "ApplyStrokeMode").Name == "Contextual" and d.class.isA.GuiObject and (d.props.Text ~= nil)
			local inner = childOf(c, "UIGradient")
			local stroke = { c = color(get(c, "Color")), w = round(get(c, "Thickness") * s, 2), a = round(1 - get(c, "Transparency")), g = if inner then gradientRow(inner) else nil }
			if onText then
				row.ts = stroke
			else
				row.s = stroke
			end
		end
	end
	if r.text and (d.props.Text or "") ~= "" or (d.class.name == "TextBox") then
		local t = r.text
		local text = d.props.Text or ""
		local c = get(d, "TextColor3")
		if text == "" then
			text, c = get(d, "PlaceholderText") or "", get(d, "PlaceholderColor3") or c
		end
		row.t = {
			l = t.lines, size = round(t.size, 2), f = t.font, c = color(c), a = round(1 - get(d, "TextTransparency")),
			ax = get(d, "TextXAlignment").Name, ay = get(d, "TextYAlignment").Name, x = round(t.x, 2), y = round(t.y, 2), w = round(t.rw, 2), h = round(t.rh, 2),
			cut = if (get(d, "TextTruncate") or { Name = "None" }).Name ~= "None" then true else nil,
		}
	end
	if d.class.name == "ImageLabel" or d.class.name == "ImageButton" then
		row.img = { get(d, "Image"), color(get(d, "ImageColor3")), round(1 - get(d, "ImageTransparency")) }
	end
	if get(d, "Rotation") ~= 0 then
		row.rot = get(d, "Rotation")
	end
	if get(d, "ClipsDescendants") then
		row.clip = true
	end
	if d.class.name == "CanvasGroup" then
		row.o = round(1 - (get(d, "GroupTransparency") or 0))
	end
	if d.class.name == "ScrollingFrame" and r.canvasH > r.h + 1 then
		row.bar = { round(r.scrollY / r.canvasH), round(r.h / r.canvasH), round((get(d, "ScrollBarThickness") or 12) * s), color(get(d, "ScrollBarImageColor3")) }
	end
	if d.class.name == "ViewportFrame" then
		local camera = get(d, "CurrentCamera")
		if camera then
			local light = get(d, "LightDirection")
			row.vp = {
				cam = cframe(get(data(camera), "CFrame")), fov = get(data(camera), "FieldOfView"),
				ambient = color(get(d, "Ambient")), light = color(get(d, "LightColor")), dir = { light.X, light.Y, light.Z },
				a = round(1 - (get(d, "ImageTransparency") or 0)), tint = color(get(d, "ImageColor3")), parts = partsOf(d.self),
			}
		end
	end
	return row
end

local function guiTree(d)
	local list = {}
	for i, child in d.children do
		local c = data(child)
		if c.class.isA.GuiObject and get(c, "Visible") and c.rect then
			c.self = child
			local row = guiRow(c)
			row.k = guiTree(c)
			if #row.k == 0 then
				row.k = nil
			end
			table.insert(list, { row, get(c, "ZIndex") or 1, i })
		end
	end
	table.sort(list, function(a, b)
		return if a[2] == b[2] then a[3] < b[3] else a[2] < b[2]
	end)
	local out = {}
	for i, item in list do
		out[i] = item[1]
	end
	return out
end

-- Particles ---------------------------------------------------------------------------------------
-- The engine only knows that an emitter exists. This plays the emitters for a while and
-- works out where the particles are at the end.

local FACES = { Top = V3.new(0, 1, 0), Bottom = V3.new(0, -1, 0), Front = V3.new(0, 0, -1), Back = V3.new(0, 0, 1), Right = V3.new(1, 0, 0), Left = V3.new(-1, 0, 0) }

local function baseOf(d)
	local parent = d.parent
	if not parent then
		return nil
	end
	local p = data(parent)
	if p.class.isA.Attachment then
		return Engine.attachmentCFrame(parent), nil
	elseif p.class.isA.BasePart then
		return p.cf or CF.new(), get(p, "Size")
	end
	return nil
end

function Dump.particles(client, seconds, step)
	local emitters = {}
	local start = Engine.now
	local workspace = client.service("Workspace")
	local function scan()
		for _, inst in workspace:GetDescendants() do
			if inst.ClassName == "ParticleEmitter" and not emitters[inst] then
				emitters[inst] = {}
			end
		end
	end
	scan()
	local steps = math.max(1, math.ceil(seconds / step))
	for i = 1, steps do
		if i % 15 == 0 then
			scan()
		end
		for inst, track in emitters do
			local d = data(inst)
			if d.parent then
				local base, size = baseOf(d)
				table.insert(track, { Engine.now, base, size, get(d, "Enabled") ~= false and base ~= nil, get(d, "Rate"), get(d, "TimeScale") or 1 })
			end
		end
		Engine.step(step)
	end
	local now = Engine.now
	local random = roblox.Random and roblox.Random.new(1) or nil
	local function rnd(a, b)
		return a + (b - a) * math.random()
	end
	local out = {}
	local camera = client.camera.CFrame.Position
	for inst, track in emitters do
		local d = data(inst)
		if #track == 0 or not inst:IsDescendantOf(workspace) then
			continue
		end
		local life, speed = get(d, "Lifetime"), get(d, "Speed")
		local sizes, alphas, colors = get(d, "Size"), get(d, "Transparency"), get(d, "Color")
		local face = FACES[get(d, "EmissionDirection").Name]
		local spread, pull, drag = get(d, "SpreadAngle"), get(d, "Acceleration"), get(d, "Drag") or 0
		local rot, turn = get(d, "Rotation"), get(d, "RotSpeed")
		local texture, glow = get(d, "Texture"), get(d, "LightEmission")
		local locked = get(d, "LockedToPart")
		local function spawnAt(born, base, size)
			local age, lasts = now - born, rnd(life.Min, life.Max)
			if age < 0 or age > lasts or not base then
				return
			end
			local offset = V3.new(0, 0, 0)
			if size then
				if get(d, "ShapeStyle").Name == "Volume" then
					offset = V3.new(rnd(-0.5, 0.5) * size.X, rnd(-0.5, 0.5) * size.Y, rnd(-0.5, 0.5) * size.Z)
				end
				if get(d, "ShapeStyle").Name ~= "Volume" or not d.props.Shape then
					-- from the face it points to
					offset = V3.new(
						if face.X ~= 0 then face.X * size.X / 2 else rnd(-0.5, 0.5) * size.X,
						if face.Y ~= 0 then face.Y * size.Y / 2 else rnd(-0.5, 0.5) * size.Y,
						if face.Z ~= 0 then face.Z * size.Z / 2 else rnd(-0.5, 0.5) * size.Z
					)
				end
			end
			-- turn the direction by the spread around two axes across it
			local side = if math.abs(face.Y) > 0.5 then V3.new(1, 0, 0) else V3.new(0, 1, 0)
			local other = face:Cross(side)
			local ax, ay = math.rad(rnd(-spread.X, spread.X)), math.rad(rnd(-spread.Y, spread.Y))
			local dir = CF.fromAxisAngle(side, ax) * (CF.fromAxisAngle(other, ay) * face)
			local v = rnd(speed.Min, speed.Max)
			local gone = if drag > 0 then (1 - 2 ^ (-drag * age)) / (drag * math.log(2)) else age
			local from = if locked then (track[#track][2] or base) else base
			local p = from * offset + from:VectorToWorldSpace(dir) * v * gone + pull * (age * age / 2)
			local k = age / lasts
			local width, alpha = at(sizes, k), 1 - at(alphas, k)
			if width < 0.02 or alpha < 0.01 or (p - camera).Magnitude > 2500 then
				return
			end
			local c = color(at(colors, k))
			table.insert(out, {
				texture, round(p.X, 2), round(p.Y, 2), round(p.Z, 2), round(width, 2), round(rnd(rot.Min, rot.Max) + rnd(turn.Min, turn.Max) * age, 1),
				c[1], c[2], c[3], round(alpha), round(glow, 2), round(get(d, "Brightness") or 1, 2),
			})
		end
		-- before the recording started everything was as in its first moment
		local first = track[1]
		if first[4] then
			local n = first[5] * life.Max
			for _ = 1, math.floor(n + math.random()) do
				spawnAt(first[1] - math.random() * life.Max, first[2], first[3])
			end
		end
		local owed = math.random()
		for _, row in track do
			if row[4] then
				owed += row[5] * step
				while owed >= 1 do
					owed -= 1
					spawnAt(row[1] + math.random() * step, row[2], row[3])
				end
			end
		end
		for _, burst in d.bursts or {} do
			local _, size = baseOf(d)
			for _ = 1, burst[2] do
				spawnAt(burst[1], burst[3], size)
			end
		end
	end
	return out, now - start
end

-- Everything -----------------------------------------------------------------------------------------

-- options: seconds (how long to play the particles), gui (false = without the interface), signs (false = without
-- floating texts),
-- camera = { cframe, fov } to look from somewhere else
function Dump.write(client, path, options)
	options = options or {}
	local particles = Dump.particles(client, options.seconds or 1.5, 1 / 30)
	local workspace, lighting = client.service("Workspace"), client.service("Lighting")
	local camera = client.camera
	local view = camera.ViewportSize
	local cam, fov = camera.CFrame, camera.FieldOfView
	if options.camera then
		cam, fov = options.camera[1], options.camera[2] or fov
	end
	local out = {
		view = { view.X, view.Y }, cam = cframe(cam), fov = fov, parts = partsOf(workspace), particles = particles,
		beams = {}, lights = {}, billboards = {}, surfaces = {}, outlines = {}, trails = {}, gui = {}, light = {},
	}
	-- characters keep a simple figure
	out.people = {}
	for _, player in client.service("Players"):GetPlayers() do
		local character = player.Character
		local root = character and character:FindFirstChild("HumanoidRootPart")
		if root then
			table.insert(out.people, { cframe(root.CFrame), player.UserId, root.LocalTransparencyModifier or 0 })
		end
	end
	for _, inst in workspace:GetDescendants() do
		local d = data(inst)
		local class = d.class.name
		if class == "Beam" and get(d, "Enabled") ~= false and d.props.Attachment0 and d.props.Attachment1 then
			local a, b = Engine.attachmentCFrame(d.props.Attachment0), Engine.attachmentCFrame(d.props.Attachment1)
			local colors, alphas = {}, {}
			for i = 0, 10 do
				table.insert(colors, color(at(get(d, "Color"), i / 10)))
				table.insert(alphas, round(1 - at(get(d, "Transparency"), i / 10)))
			end
			table.insert(out.beams, {
				a = cframe(a), b = cframe(b), c0 = get(d, "CurveSize0"), c1 = get(d, "CurveSize1"), w0 = get(d, "Width0"), w1 = get(d, "Width1"),
				n = get(d, "Segments"), c = colors, t = alphas, tex = get(d, "Texture") or "", len = get(d, "TextureLength"), mode = get(d, "TextureMode").Name,
				off = -(get(d, "TextureSpeed") or 0) * Engine.now, glow = get(d, "LightEmission"), face = get(d, "FaceCamera") == true, z = get(d, "ZOffset") or 0,
				bright = get(d, "Brightness") or 1,
			})
		elseif class == "PointLight" and get(d, "Enabled") ~= false and d.parent then
			local p = data(d.parent)
			local cf = if p.class.isA.Attachment then Engine.attachmentCFrame(d.parent) else p.cf
			if cf and get(d, "Brightness") > 0 then
				table.insert(out.lights, { round(cf.X, 1), round(cf.Y, 1), round(cf.Z, 1), get(d, "Range"), get(d, "Brightness"), color(get(d, "Color")) })
			end
		elseif class == "Highlight" and get(d, "Enabled") ~= false then
			local target = d.props.Adornee or d.parent
			if target then
				table.insert(out.outlines, {
					parts = partsOf(target), fill = color(get(d, "FillColor")), fa = round(1 - get(d, "FillTransparency")), line = color(get(d, "OutlineColor")),
					la = round(1 - get(d, "OutlineTransparency")),
				})
			end
		elseif class == "SelectionBox" and get(d, "Visible") ~= false and d.props.Adornee then
			local target = data(d.props.Adornee)
			local cf, size = target.cf, get(target, "Size")
			if cf and size then
				table.insert(out.outlines, { box = { cframe(cf), size.X, size.Y, size.Z }, line = color(get(d, "Color3")), w = get(d, "LineThickness") })
			end
		elseif class == "BillboardGui" and get(d, "Enabled") ~= false and options.signs ~= false then
			local on = d.props.Adornee or d.parent
			local p = data(on)
			local cf = if p.class.isA.Attachment then Engine.attachmentCFrame(on) elseif p.class.isA.BasePart then p.cf elseif p.class.isA.Model then on:GetPivot() else nil
			if cf then
				local offset = get(d, "StudsOffset") or V3.new(0, 0, 0)
				local world = get(d, "StudsOffsetWorldSpace") or V3.new(0, 0, 0)
				local p0 = cf.Position + world + cam.RightVector * offset.X + cam.UpVector * offset.Y - cam.LookVector * offset.Z
				local rel = cam:PointToObjectSpace(p0)
				local far = get(d, "MaxDistance") or math.huge
				local depth = -rel.Z
				if depth > 0.5 and (far == 0 or (p0 - cam.Position).Magnitude < far) then
					local perStud = view.Y / (2 * math.tan(math.rad(fov) / 2) * depth)
					local size = get(d, "Size")
					local w, h = size.X.Scale * perStud + size.X.Offset, size.Y.Scale * perStud + size.Y.Offset
					local x, y = view.X / 2 + rel.X * perStud, view.Y / 2 - rel.Y * perStud
					local so = get(d, "SizeOffset")
					if so then
						x, y = x + so.X * w, y - so.Y * h
					end
					if w > 2 and h > 2 and x > -w and x < view.X + w and y > -h and y < view.Y + h then
						Engine.solver.run(inst, x - w / 2, y - h / 2, w, h)
						table.insert(out.billboards, {
							k = guiTree(d), p = { round(p0.X), round(p0.Y), round(p0.Z) }, top = get(d, "AlwaysOnTop") == true, d = round(depth, 1),
							bright = if get(d, "LightInfluence") == 0 then 1 else 0.8,
						})
					end
				end
			end
		elseif class == "SurfaceGui" and get(d, "Enabled") ~= false then
			local on = d.props.Adornee or d.parent
			local p = data(on)
			if p.class.isA.BasePart then
				local size, face = get(p, "Size"), get(d, "Face").Name
				local per = if get(d, "SizingMode").Name == "PixelsPerStud" then get(d, "PixelsPerStud") else 50
				local w, h = size.X, size.Y
				if face == "Left" or face == "Right" then
					w = size.Z
				elseif face == "Top" or face == "Bottom" then
					w, h = size.X, size.Z
				end
				Engine.solver.run(inst, 0, 0, w * per, h * per)
				table.insert(out.surfaces, { cf = cframe(p.cf), size = { size.X, size.Y, size.Z }, face = face, w = w * per, h = h * per, k = guiTree(d), bright = get(d, "Brightness") or 1 })
			end
		elseif class == "Trail" and d.points then
			table.insert(out.trails, d.points)
		end
	end
	-- light and air
	local l = out.light
	for _, key in { "Ambient", "OutdoorAmbient" } do
		l[key] = color(lighting[key])
	end
	l.Brightness, l.ClockTime, l.Exposure, l.shadows = lighting.Brightness, lighting.ClockTime, lighting.ExposureCompensation, lighting.GlobalShadows ~= false
	l.lat = lighting.GeographicLatitude
	l.cc = {}
	for _, child in lighting:GetChildren() do
		local d = data(child)
		if d.class.name == "Atmosphere" then
			l.air = { color = color(child.Color), decay = color(child.Decay), density = child.Density, haze = child.Haze, glare = child.Glare, offset = child.Offset, start = child.StartDistance or 0 }
		elseif d.class.name == "ColorCorrectionEffect" and child.Enabled then
			table.insert(l.cc, { tint = color(child.TintColor), contrast = child.Contrast, saturation = child.Saturation, brightness = child.Brightness })
		elseif d.class.name == "BloomEffect" then
			l.bloom = { child.Intensity, child.Size, child.Threshold }
		elseif d.class.name == "BlurEffect" then
			l.blur = child.Size
		elseif d.class.name == "Sky" then
			l.stars = child.StarCount
			l.sun = child.SunAngularSize
			l.moon = child.MoonAngularSize
		end
	end
	local clouds = workspace.Terrain:FindFirstChildOfClass("Clouds")
	if clouds then
		l.clouds = { clouds.Cover, clouds.Density, color(clouds.Color) }
	end
	-- the interface
	if options.gui ~= false then
		local screens = {}
		for i, gui in client.localPlayer:FindFirstChild("PlayerGui"):GetChildren() do
			local d = data(gui)
			if d.class.name == "ScreenGui" and gui.Enabled then
				Engine.rect(gui)
				table.insert(screens, { gui.DisplayOrder, i, { n = gui.Name, k = guiTree(d) } })
			end
		end
		table.sort(screens, function(a, b)
			return if a[1] == b[1] then a[2] < b[2] else a[1] < b[1]
		end)
		for _, row in screens do
			table.insert(out.gui, row[3])
		end
	end
	fs.writeFile(path, serde.encode("json", out))
	return out
end

return Dump
