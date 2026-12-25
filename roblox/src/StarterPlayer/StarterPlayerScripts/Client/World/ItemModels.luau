--!strict
-- How items look: one part each while they ride a belt, and small models for icons and drops.

local Items = require("@game/ReplicatedStorage/Shared/Items")
local Parts = require("./Parts")

local ItemModels = {}

local rgb = Parts.rgb

-- { shape, size, material } for items on belts
local BELT: { [string]: { any } } = {
	ore = { "Block", Vector3.new(1.5, 1.3, 1.5), "Slate" },
	crystal = { "Block", Vector3.new(1, 1.9, 1), "Neon" },
	ingot = { "Block", Vector3.new(1.9, 0.8, 1.1), "Metal" },
	pane = { "Block", Vector3.new(1.7, 1.7, 0.35), "Glass" },
	plate = { "Block", Vector3.new(1.9, 0.35, 1.9), "Metal" },
	gear = { "Cylinder", Vector3.new(0.6, 1.9, 1.9), "Metal" },
	coil = { "Cylinder", Vector3.new(1.4, 1.4, 1.4), "Metal" },
	beam = { "Block", Vector3.new(2.6, 0.8, 0.8), "Metal" },
	board = { "Block", Vector3.new(1.9, 0.4, 1.5), "SmoothPlastic" },
	motor = { "Cylinder", Vector3.new(1.9, 1.3, 1.3), "SmoothPlastic" },
	pellet = { "Ball", Vector3.new(1.3, 1.3, 1.3), "SmoothPlastic" },
	chip = { "Block", Vector3.new(1.5, 0.45, 1.5), "SmoothPlastic" },
	panel = { "Block", Vector3.new(2, 0.5, 2), "SmoothPlastic" },
	engine = { "Cylinder", Vector3.new(2, 1.6, 1.6), "Metal" },
	device = { "Block", Vector3.new(1.6, 1.5, 1.6), "SmoothPlastic" },
	cell = { "Cylinder", Vector3.new(1.8, 1.2, 1.2), "SmoothPlastic" },
	tile = { "Block", Vector3.new(1.7, 0.5, 1.7), "SmoothPlastic" },
	core = { "Ball", Vector3.new(1.8, 1.8, 1.8), "Neon" },
	ring = { "Cylinder", Vector3.new(0.6, 2, 2), "Neon" },
	rod = { "Cylinder", Vector3.new(2.3, 0.8, 0.8), "Neon" },
	lens = { "Cylinder", Vector3.new(0.4, 1.8, 1.8), "Glass" },
	powder = { "Ball", Vector3.new(1.2, 1.2, 1.2), "Neon" },
	fluid = { "Ball", Vector3.new(1.5, 1.5, 1.5), "Neon" },
}

-- how a shape is turned while lying on a belt
local TURN: { [string]: CFrame } = {
	gear = Parts.UP, coil = Parts.UP, ring = Parts.UP, lens = Parts.UP,
	crystal = CFrame.Angles(0.3, 0.6, 0.2), ore = CFrame.Angles(0.2, 0.5, 0.15),
}

-- A part for the belt. Height of its middle above the belt and its turn are returned too.
function ItemModels.belt(id: string): (Part, number, CFrame)
	local item = Items.byId[id]
	local row = BELT[item.shape]
	local size: Vector3 = row[2]
	-- things that glow use their bright colour
	local color = if row[3] == "Neon" then rgb(item.accent or item.color):Lerp(rgb(item.color), 0.45) else rgb(item.color)
	local part = Parts.make(nil, row[1], size, CFrame.identity, color, { material = row[3], transparency = if row[3] == "Glass" then 0.25 else 0 })
	part.Name = id
	local turn = TURN[item.shape] or CFrame.identity
	local up = turn:VectorToWorldSpace(size)
	return part, math.max(0.4, math.abs(up.Y) / 2), turn
end

-- Icons ------------------------------------------------------------------------------------
-- About 2 studs wide, around 0,0,0.

type Draw = (Instance, Color3, Color3) -> ()

local function box(m: Instance, w: number, h: number, d: number, x: number, y: number, z: number, c: Color3, look: string?, turn: CFrame?)
	Parts.make(m, "Block", Vector3.new(w, h, d), CFrame.new(x, y, z) * (turn or CFrame.identity), c, { material = look, transparency = if look == "Glass" then 0.35 else 0 })
end
local function ball(m: Instance, w: number, x: number, y: number, z: number, c: Color3, look: string?)
	Parts.make(m, "Ball", Vector3.one * w, CFrame.new(x, y, z), c, { material = look, transparency = if look == "Glass" then 0.5 else 0 })
end
local function disc(m: Instance, w: number, h: number, x: number, y: number, z: number, c: Color3, look: string?, turn: CFrame?)
	Parts.make(m, "Cylinder", Vector3.new(h, w, w), CFrame.new(x, y, z) * (turn or CFrame.identity) * Parts.UP, c, {
		material = look, transparency = if look == "Glass" then 0.35 else 0,
	})
end

local DARK = rgb(0x1C2440)
local GREY = rgb(0xB8C4DC)
local TILT = CFrame.Angles(math.rad(90), 0, 0)

local draw: { [string]: Draw } = {
	ore = function(m, c, a)
		box(m, 1.3, 1.1, 1.2, -0.25, -0.1, 0, c, nil, CFrame.Angles(0.3, 0.5, 0.2))
		box(m, 0.9, 0.8, 0.9, 0.6, -0.25, 0.35, c:Lerp(DARK, 0.2), nil, CFrame.Angles(0.8, 0.2, 0.5))
		box(m, 0.7, 0.6, 0.7, 0.25, 0.5, -0.1, c:Lerp(Color3.new(1, 1, 1), 0.15), nil, CFrame.Angles(0.4, 1, 0.3))
		box(m, 0.35, 0.35, 0.35, -0.4, 0.35, 0.55, a, "Neon", CFrame.Angles(0.5, 0.5, 0))
		box(m, 0.3, 0.3, 0.3, 0.75, 0.05, 0.75, a, "Neon", CFrame.Angles(0.2, 0.9, 0))
	end,
	crystal = function(m, c, a)
		box(m, 0.65, 1.9, 0.65, 0, 0.1, 0, a, "Neon", CFrame.Angles(0, 0.78, 0.12))
		box(m, 0.5, 1.2, 0.5, 0.55, -0.25, 0.1, c, "Neon", CFrame.Angles(0, 0.4, -0.45))
		box(m, 0.5, 1.1, 0.5, -0.55, -0.3, 0.15, c, "Neon", CFrame.Angles(0, 0.9, 0.5))
	end,
	fluid = function(m, c, a)
		ball(m, 1.6, 0, -0.2, 0, c, "Neon")
		box(m, 0.8, 0.8, 0.8, 0, 0.62, 0, c, "Neon", CFrame.Angles(0, 0.78, 0) * CFrame.Angles(0.78, 0, 0.62))
		ball(m, 0.45, -0.35, 0.1, 0.65, a, "Neon")
	end,
	ingot = function(m, c, a)
		box(m, 2, 0.5, 1.1, 0, -0.2, 0, c)
		box(m, 1.7, 0.45, 0.8, 0, 0.2, 0, c:Lerp(a, 0.35))
		box(m, 1, 0.1, 0.35, 0, 0.45, 0, a, "Neon")
	end,
	pane = function(m, c, a)
		box(m, 1.8, 1.8, 0.15, 0, 0, 0, c, "Glass")
		box(m, 2, 0.18, 0.25, 0, 0.95, 0, a)
		box(m, 2, 0.18, 0.25, 0, -0.95, 0, a)
		box(m, 0.18, 2, 0.25, 0.95, 0, 0, a)
		box(m, 0.18, 2, 0.25, -0.95, 0, 0, a)
		box(m, 0.2, 1.3, 0.2, -0.3, 0.1, 0.1, Color3.new(1, 1, 1), "Neon", CFrame.Angles(0, 0, -0.6))
	end,
	plate = function(m, c, a)
		box(m, 1.9, 0.3, 1.9, 0, 0, 0, c)
		for x = -1, 1, 2 do
			for z = -1, 1, 2 do
				disc(m, 0.35, 0.2, x * 0.65, 0.2, z * 0.65, a)
			end
		end
		box(m, 0.8, 0.08, 0.8, 0, 0.18, 0, c:Lerp(a, 0.6))
	end,
	gear = function(m, c, a)
		disc(m, 1.5, 0.5, 0, 0, 0, c)
		for i = 0, 3 do
			box(m, 2.1, 0.45, 0.42, 0, 0, 0, c, nil, CFrame.Angles(0, i * math.pi / 4, 0))
		end
		disc(m, 0.75, 0.56, 0, 0.02, 0, a, "Neon")
		disc(m, 0.4, 0.6, 0, 0.03, 0, DARK)
	end,
	coil = function(m, c, a)
		disc(m, 1, 1.4, 0, 0, 0, DARK)
		for i = -2, 2 do
			disc(m, 1.45, 0.2, 0, i * 0.26, 0, if i % 2 == 0 then c else a)
		end
		disc(m, 1.75, 0.18, 0, 0.75, 0, GREY)
		disc(m, 1.75, 0.18, 0, -0.75, 0, GREY)
	end,
	beam = function(m, c, a)
		local turn = CFrame.Angles(0, 0.5, 0.25)
		Parts.make(m, "Block", Vector3.new(2.3, 0.25, 0.9), turn * CFrame.new(0, 0.42, 0), c)
		Parts.make(m, "Block", Vector3.new(2.3, 0.25, 0.9), turn * CFrame.new(0, -0.42, 0), c)
		Parts.make(m, "Block", Vector3.new(2.3, 0.7, 0.25), turn, c:Lerp(DARK, 0.25))
		Parts.make(m, "Block", Vector3.new(1.5, 0.14, 0.3), turn, a, { material = "Neon" })
	end,
	board = function(m, c, a)
		box(m, 2, 0.2, 1.6, 0, 0, 0, c)
		box(m, 0.7, 0.25, 0.7, -0.35, 0.2, 0.1, DARK)
		box(m, 1.4, 0.06, 0.1, 0.1, 0.13, 0.62, a, "Neon")
		box(m, 0.1, 0.06, 0.9, 0.45, 0.13, 0.1, a, "Neon")
		box(m, 0.5, 0.06, 0.1, 0.65, 0.13, -0.4, a, "Neon")
		box(m, 0.35, 0.3, 0.35, 0.7, 0.2, 0.3, GREY)
	end,
	motor = function(m, c, a)
		Parts.make(m, "Cylinder", Vector3.new(1.4, 1.3, 1.3), CFrame.Angles(0, 0.4, 0), c)
		Parts.make(m, "Cylinder", Vector3.new(0.3, 1.45, 1.45), CFrame.Angles(0, 0.4, 0) * CFrame.new(-0.5, 0, 0), a)
		Parts.make(m, "Cylinder", Vector3.new(2.3, 0.35, 0.35), CFrame.Angles(0, 0.4, 0) * CFrame.new(0.15, 0, 0), GREY)
		box(m, 1.1, 0.3, 1, 0, -0.75, 0, DARK, nil, CFrame.Angles(0, 0.4, 0))
	end,
	pellet = function(m, c, a)
		ball(m, 0.95, -0.4, -0.25, 0.1, c)
		ball(m, 0.95, 0.45, -0.25, 0.2, c:Lerp(a, 0.4))
		ball(m, 0.95, 0.02, 0.45, 0, c:Lerp(a, 0.2))
		ball(m, 0.7, 0.1, -0.35, 0.75, a)
	end,
	chip = function(m, c, a)
		for i = -1, 1 do
			box(m, 2.1, 0.12, 0.2, 0, -0.05, i * 0.5, GREY)
			box(m, 0.2, 0.12, 2.1, i * 0.5, -0.05, 0, GREY)
		end
		box(m, 1.6, 0.35, 1.6, 0, 0, 0, c)
		box(m, 0.8, 0.1, 0.8, 0, 0.2, 0, a, "Neon")
		box(m, 0.4, 0.12, 0.4, 0, 0.22, 0, c)
	end,
	panel = function(m, c, a)
		box(m, 1.9, 0.35, 1.9, 0, 0, 0, c)
		box(m, 1.5, 0.2, 1.5, 0, 0.15, 0, c:Lerp(Color3.new(1, 1, 1), 0.2))
		box(m, 1.9, 0.1, 0.32, 0, 0.24, 0.4, a, "Neon")
		box(m, 0.5, 0.1, 0.32, -0.6, 0.24, -0.4, a, "Neon")
	end,
	engine = function(m, c, a)
		disc(m, 0.9, 0.7, 0, 0.75, 0, DARK)
		disc(m, 1.2, 0.5, 0, 0.3, 0, c)
		disc(m, 1.5, 0.45, 0, -0.1, 0, c:Lerp(Color3.new(1, 1, 1), 0.15))
		disc(m, 1.8, 0.4, 0, -0.45, 0, c)
		disc(m, 1.4, 0.3, 0, -0.75, 0, a, "Neon")
		disc(m, 0.8, 0.4, 0, -0.95, 0, Color3.new(1, 1, 1), "Neon")
	end,
	device = function(m, c, a)
		box(m, 1.5, 1.3, 1.3, 0, -0.1, 0, c)
		box(m, 1.1, 0.75, 0.1, 0, 0, 0.67, a, "Neon")
		box(m, 0.1, 0.75, 0.9, 0.77, 0, 0, a, "Neon")
		box(m, 0.12, 0.7, 0.12, -0.45, 0.8, -0.3, GREY)
		ball(m, 0.32, -0.45, 1.15, -0.3, a, "Neon")
	end,
	cell = function(m, c, a)
		disc(m, 1.1, 1.5, 0, -0.1, 0, c)
		disc(m, 1.16, 0.45, 0, 0, 0, a, "Neon")
		disc(m, 0.5, 0.3, 0, 0.8, 0, GREY)
		disc(m, 1.16, 0.15, 0, -0.75, 0, GREY)
	end,
	tile = function(m, c, a)
		box(m, 1.6, 0.35, 1.6, 0, -0.1, 0, c)
		box(m, 1.2, 0.2, 1.2, 0, 0.12, 0, c:Lerp(a, 0.4))
		box(m, 0.5, 0.1, 0.5, 0, 0.24, 0, a, "Neon")
	end,
	core = function(m, c, a)
		ball(m, 1.35, 0, 0, 0, a, "Neon")
		for i = 0, 2 do
			local turn = ({ CFrame.identity, CFrame.Angles(math.pi / 2, 0, 0), CFrame.Angles(0, 0, math.pi / 2) })[i + 1]
			Parts.make(m, "Block", Vector3.new(0.3, 1.9, 0.3), turn, c:Lerp(GREY, 0.3))
		end
		box(m, 1, 1, 1, 0, 0, 0, c, nil, CFrame.Angles(0.6, 0.78, 0))
		ball(m, 0.6, 0.1, 0.1, 0.65, Color3.new(1, 1, 1), "Neon")
	end,
	ring = function(m, c, a)
		for i = 1, 12 do
			local angle = i / 12 * math.pi * 2
			Parts.make(
				m,
				"Block",
				Vector3.new(0.45, 0.5, 0.5),
				CFrame.new(math.cos(angle) * 0.8, math.sin(angle) * 0.8, 0) * CFrame.Angles(0, 0, angle),
				if i % 2 == 0 then a else c,
				{ material = if i % 2 == 0 then "Neon" else nil }
			)
		end
	end,
	rod = function(m, c, a)
		for i = -1, 1 do
			disc(m, 0.42, 1.8, i * 0.5, 0, i % 2 * 0.2, a, "Neon", CFrame.Angles(0, 0, 0.15))
			disc(m, 0.52, 0.3, i * 0.5 + 0.13, -0.8, i % 2 * 0.2, c, nil, CFrame.Angles(0, 0, 0.15))
			disc(m, 0.52, 0.3, i * 0.5 - 0.13, 0.8, i % 2 * 0.2, c, nil, CFrame.Angles(0, 0, 0.15))
		end
	end,
	lens = function(m, c, a)
		disc(m, 1.7, 0.2, 0, 0, 0, c, "Glass", TILT)
		for i = 1, 14 do
			local angle = i / 14 * math.pi * 2
			Parts.make(m, "Block", Vector3.new(0.22, 0.42, 0.35), CFrame.new(math.cos(angle) * 0.9, math.sin(angle) * 0.9, 0) * CFrame.Angles(0, 0, angle), a)
		end
		box(m, 0.18, 0.9, 0.1, -0.25, 0.15, 0.15, Color3.new(1, 1, 1), "Neon", CFrame.Angles(0, 0, -0.6))
	end,
	powder = function(m, c, a)
		disc(m, 1.8, 0.4, 0, -0.55, 0, c:Lerp(DARK, 0.25))
		disc(m, 1.3, 0.4, 0, -0.25, 0, c:Lerp(DARK, 0.12))
		disc(m, 0.8, 0.45, 0, 0.1, 0, c)
		ball(m, 0.32, 0.45, 0.55, 0.2, a, "Neon")
		ball(m, 0.22, -0.4, 0.75, 0.1, a, "Neon")
		ball(m, 0.26, -0.55, 0.2, 0.5, a, "Neon")
	end,
}

local icons: { [string]: Model } = {}

-- A fresh model of an item, about 2 studs big and centred on 0,0,0.
function ItemModels.icon(id: string): Model
	local model = icons[id]
	if not model then
		local item = Items.byId[id]
		model = Instance.new("Model")
		model.Name = id
		draw[item.shape](model, rgb(item.color), rgb(item.accent or item.color))
		icons[id] = model
	end
	return model:Clone()
end

return ItemModels
