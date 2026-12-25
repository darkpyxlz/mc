--!strict
-- Build mode: choosing what to do with the mouse, a finger or a gamepad, showing a preview
-- of it, and asking the server to make it real. The buttons are in UI/BuildBar.luau.

local ContextActionService = game:GetService("ContextActionService")
local RunService = game:GetService("RunService")
local UserInputService = game:GetService("UserInputService")
local Workspace = game:GetService("Workspace")

local Buildings = require("@game/ReplicatedStorage/Shared/Buildings")
local Factory = require("@game/ReplicatedStorage/Shared/Factory")
local Grid = require("@game/ReplicatedStorage/Shared/Grid")
local Places = require("@game/ReplicatedStorage/Shared/Places")
local Rules = require("@game/ReplicatedStorage/Shared/Rules")
local Audio = require("./Audio")
local BuildCamera = require("./BuildCamera")
local Net = require("./Net")
local State = require("./State")
local Fx = require("./World/Fx")
local Models = require("./World/Models")
local Parts = require("./World/Parts")
local World = require("./World/World")

local rgb = Parts.rgb
local CELL = Grid.CELL

type Cell = { x: number, z: number }
export type Row = {
	id: number?, t: string, x: number, y: number, z: number, r: number, mk: number,
	recipe: string?, item: string?, ch: number?,
}

local Build = {}

Build.open = false
-- "pick" (tap to look at things), "place", "delete", "area", "paste" (copies and blueprints), "move"
Build.tool = "pick"
Build.what = nil :: { t: string, mk: number, recipe: string?, item: string?, ch: number? }?
Build.turn = 0
Build.level = 0
Build.selected = {} :: { [number]: boolean } -- chosen buildings (area tool)
Build.info = { cost = 0, count = 0, ok = true, why = nil :: string?, enough = true }

-- filled in by the interface
Build.onChange = {} :: { () -> () }
Build.onInspect = nil :: ((number) -> ())?

local copied: { Row } = {} -- rows around 0,0 for paste and move
local cursor: Cell? = nil
local anchor: Cell? = nil -- where a drag started
local alongX: boolean? = nil -- which way an L-shaped drag goes first
local dragging = false
local marked: { [number]: boolean } = {} -- buildings under a delete stroke
local mkChoice: { [string]: number } = {} -- last used Mk of every building

local folder = Instance.new("Folder")
folder.Name = "BuildView"

local function changed()
	for _, f in Build.onChange do
		task.spawn(f)
	end
end

local function plotCFrame(): CFrame
	return Places.plot(State.plot)
end

local function factory(): Factory.Factory
	return (State.mine() :: State.Plot).factory
end

-- Preview --------------------------------------------------------------------------------------

type Ghost = { key: string, model: Model, offset: CFrame }

local good = Instance.new("Model")
good.Name = "Good"
good.Parent = folder
local bad = Instance.new("Model")
bad.Name = "Bad"
bad.Parent = folder
local ghosts: { Ghost } = {}

local function highlight(model: Model, color: number): Highlight
	local h = Instance.new("Highlight")
	h.FillColor = rgb(color)
	h.OutlineColor = rgb(color):Lerp(Color3.new(1, 1, 1), 0.5)
	h.FillTransparency = 0.55
	h.OutlineTransparency = 0
	h.DepthMode = Enum.HighlightDepthMode.AlwaysOnTop
	h.Adornee = model
	h.Parent = folder
	return h
end
local goodLight = highlight(good, 0x4DFFB0)
highlight(bad, 0xFF4A6E)

local function rowCFrame(row: Row): CFrame
	local x, y, z = Grid.center(Buildings.byId[row.t].size, row.x, row.y, row.z, row.r)
	return plotCFrame() * CFrame.new(x, y, z) * CFrame.Angles(0, -row.r * math.pi / 2, 0)
end

local function ghostModel(t: string, mk: number, simple: boolean): Model
	local def = Buildings.byId[t]
	local model: Model
	if t == "belt" or simple then
		model = Instance.new("Model")
		local w, d = def.size[1] * CELL, def.size[2] * CELL
		local tall = if t == "belt" then 0.8 else 5
		Parts.make(model, "Block", Vector3.new(w - 0.5, tall, d - 0.5), CFrame.new(0, tall / 2 + 0.2, 0), rgb(0x5CE1FF), { material = "Neon", transparency = 0.45 })
		if def.kind ~= "decor" then
			for side = -1, 1, 2 do
				Parts.make(
					model, "Block", Vector3.new(1.8, 0.3, 0.6),
					CFrame.new(w / 2 - 1.2, tall + 0.5, side * 0.52) * CFrame.Angles(0, side * math.pi / 4, 0), Color3.new(1, 1, 1), { material = "Neon" }
				)
			end
		end
	else
		model = Models.template(t, mk, 0x5CE1FF, true).model:Clone()
		-- a big arrow shows where things will come out
		if def.kind == "machine" or def.kind == "drill" or def.kind == "unloader" or def.kind == "warp_out" then
			local x = def.size[1] * CELL / 2 + 2
			for side = -1, 1, 2 do
				Parts.make(model, "Block", Vector3.new(2.6, 0.4, 0.8), CFrame.new(x, 1.4, side * 0.75) * CFrame.Angles(0, side * math.pi / 4, 0), rgb(0xFFE27A), { material = "Neon" })
			end
		end
		for _, part in model:GetChildren() do
			if part:IsA("BasePart") then
				part.Transparency = math.max(part.Transparency, 0.35)
			end
		end
	end
	-- turning happens around the middle of the building
	local root = Parts.make(model, "Block", Vector3.new(0.2, 0.2, 0.2), CFrame.identity, Color3.new(), { transparency = 1, name = "Middle" })
	model.PrimaryPart = root
	return model
end

local function clearGhosts()
	for _, ghost in ghosts do
		ghost.model:Destroy()
	end
	ghosts = {}
end

-- Shows a list of buildings, green where they fit and red where they do not.
local function showGhosts(rows: { Row }, fits: { boolean })
	local simple = #rows > 40
	for i, row in rows do
		local key = `{row.t}/{row.mk}/{simple}`
		local ghost = ghosts[i]
		if not ghost or ghost.key ~= key then
			if ghost then
				ghost.model:Destroy()
			end
			ghost = { key = key, model = ghostModel(row.t, row.mk, simple), offset = CFrame.identity }
			ghosts[i] = ghost
		end
		ghost.model:PivotTo(rowCFrame(row))
		ghost.model.Parent = if fits[i] then good else bad
	end
	for i = #ghosts, #rows + 1, -1 do
		ghosts[i].model:Destroy()
		ghosts[i] = nil
	end
end

-- Buildings that were asked for but have not arrived yet stay visible as a ghost.
type Pending = { model: Model, until_: number }
local pending: { Pending } = {}
local function keepPending(rows: { Row }, fits: { boolean })
	if #rows > 60 then
		return
	end
	for i, row in rows do
		if fits[i] then
			local model = ghostModel(row.t, row.mk, true)
			model:PivotTo(rowCFrame(row))
			model.Parent = folder
			table.insert(pending, { model = model, until_ = os.clock() + 1.5 })
		end
	end
end
local function clearPending()
	for _, p in pending do
		p.model:Destroy()
	end
	pending = {}
end

-- Grid and range ---------------------------------------------------------------------------------

local gridFolder = Instance.new("Folder")
gridFolder.Name = "Grid"
gridFolder.Parent = folder
local gridKey = ""

local function drawGrid()
	local half = Grid.LAND[State.me.land]
	local key = `{half}/{Build.level}/{State.me.planet}`
	if key == gridKey then
		return
	end
	gridKey = key
	gridFolder:ClearAllChildren()
	local cf = plotCFrame() * CFrame.new(0, Build.level * Grid.LEVEL + 0.34, 0)
	local color = rgb(State.planet().look.accent):Lerp(Color3.new(1, 1, 1), 0.4)
	for i = -half, half do
		local strong = i % 5 == 0
		local options: Parts.Options = { material = "Neon", transparency = if strong then 0.55 else 0.82 }
		local wide = if strong then 0.16 else 0.09
		Parts.make(gridFolder, "Block", Vector3.new(wide, 0.05, half * 2 * CELL), cf * CFrame.new(i * CELL, 0, 0), color, options)
		Parts.make(gridFolder, "Block", Vector3.new(half * 2 * CELL, 0.05, wide), cf * CFrame.new(0, 0, i * CELL), color, options)
	end
	if Build.level > 0 then
		-- a glass floor, so it is clear which level is being built on
		Parts.make(gridFolder, "Block", Vector3.new(half * 2 * CELL, 0.1, half * 2 * CELL), cf * CFrame.new(0, -0.2, 0), color, { material = "Neon", transparency = 0.93 })
	end
end

local rangeFolder = Instance.new("Folder")
rangeFolder.Name = "Range"
rangeFolder.Parent = folder
local rangeKey = ""

-- squares that show how far pylons and beacons reach
local function drawRanges(rows: { Row })
	local def = if Build.what then Buildings.byId[Build.what.t] else nil
	local wanted: { { number } } = {}
	local kind = if Build.tool == "place" and def then def.kind else ""
	local power = def ~= nil and (kind == "pylon" or (def.power or 0) > 0 or def.supply ~= nil or kind == "battery")
	if power or kind == "beacon" then
		local show = if kind == "beacon" then "beacon" else "pylon"
		for _, entity in factory().list do
			if entity.def.kind == show and #wanted < 40 then
				table.insert(wanted, { entity.x, entity.z, entity.def.size[1], entity.def.range :: number, 0 })
			end
		end
		if kind == show then
			for _, row in rows do
				if #wanted < 60 then
					table.insert(wanted, { row.x, row.z, (def :: any).size[1], (def :: any).range, 1 })
				end
			end
		end
	end
	local key = ""
	for _, w in wanted do
		key ..= table.concat(w, ",") .. ";"
	end
	if key == rangeKey then
		return
	end
	rangeKey = key
	rangeFolder:ClearAllChildren()
	local color = if kind == "beacon" then rgb(0xFFC83D) else rgb(0xFFE27A)
	for i, w in wanted do
		local size = (w[3] + w[4] * 2) * CELL
		local cf = plotCFrame() * CFrame.new((w[1] + w[3] / 2) * CELL, Build.level * Grid.LEVEL + 0.4 + i * 0.004, (w[2] + w[3] / 2) * CELL)
		Parts.make(rangeFolder, "Block", Vector3.new(size, 0.05, size), cf, color, { material = "Neon", transparency = if w[5] == 1 then 0.8 else 0.9 })
	end
end

-- Marks buildings that are chosen or about to be deleted.
local marks: { [number]: SelectionBox } = {}
local function drawMarks(ids: { [number]: boolean }, color: Color3)
	for id, box in marks do
		if not ids[id] then
			if box.Adornee then
				(box.Adornee :: Instance):Destroy()
			end
			box:Destroy()
			marks[id] = nil
		end
	end
	for id in ids do
		local entity = factory().byId[id]
		if entity and not marks[id] then
			local w, d = Grid.dims(entity.def.size, entity.r)
			local x, y, z = Grid.center(entity.def.size, entity.x, entity.y, entity.z, entity.r)
			local tall = if entity.def.kind == "belt" then 1.4 else math.max(3, Models.template(entity.t, 1, 0x39C6FF, true).height + 0.6)
			local block = Parts.make(
				folder, "Block", Vector3.new(w * CELL - 0.2, tall, d * CELL - 0.2),
				plotCFrame() * CFrame.new(x, y + tall / 2, z), color, { material = "Neon", transparency = 0.72 }
			)
			local box = Instance.new("SelectionBox")
			box.LineThickness = 0.09
			box.Color3 = color
			box.Adornee = block
			box.Parent = block
			marks[id] = box
		elseif marks[id] then
			marks[id].Color3 = color
			;(marks[id].Adornee :: any).Color = color
		end
	end
end

local areaPart: Part? = nil
local function drawArea(show: boolean)
	local a, b = anchor, cursor
	if not show or not a or not b then
		if areaPart then
			areaPart:Destroy()
			areaPart = nil
		end
		return
	end
	local x0, x1 = math.min(a.x, b.x), math.max(a.x, b.x) + 1
	local z0, z1 = math.min(a.z, b.z), math.max(a.z, b.z) + 1
	local part = areaPart or Parts.make(folder, "Block", Vector3.one, CFrame.identity, rgb(0x5CE1FF), { material = "Neon", transparency = 0.8 })
	areaPart = part
	part.Color = if Build.tool == "delete" then rgb(0xFF4A6E) else rgb(0x5CE1FF)
	part.Size = Vector3.new((x1 - x0) * CELL, 6, (z1 - z0) * CELL)
	part.CFrame = plotCFrame() * CFrame.new((x0 + x1) / 2 * CELL, Build.level * Grid.LEVEL + 3, (z0 + z1) / 2 * CELL)
end

-- What the current tool would do ----------------------------------------------------------------------

local function sign(n: number): number
	return if n > 0 then 1 elseif n < 0 then -1 else 0
end

local function dirOf(dx: number, dz: number): number
	return if dx > 0 then 0 elseif dz > 0 then 1 elseif dx < 0 then 2 else 3
end

-- cells of an L-shaped line, with the direction each one points in
local function path(a: Cell, b: Cell): { { number } }
	local out: { { number } } = {}
	local x, z = a.x, a.z
	local dx, dz = sign(b.x - a.x), sign(b.z - a.z)
	local first = if alongX == nil then math.abs(b.x - a.x) >= math.abs(b.z - a.z) else alongX
	local last = Build.turn
	local function go(horizontal: boolean)
		if horizontal and dx ~= 0 then
			last = dirOf(dx, 0)
			while x ~= b.x do
				table.insert(out, { x, z, last })
				x += dx
			end
		elseif not horizontal and dz ~= 0 then
			last = dirOf(0, dz)
			while z ~= b.z do
				table.insert(out, { x, z, last })
				z += dz
			end
		end
	end
	go(first)
	go(not first)
	table.insert(out, { x, z, last })
	return out
end

-- top-left cell so that the building sits under the cursor
local function corner(t: string, r: number, x: number, z: number): (number, number)
	local w, d = Grid.dims(Buildings.byId[t].size, r)
	return x - (w - 1) // 2, z - (d - 1) // 2
end

-- Machines turn themselves to fit the belts around them until somebody presses Rotate.
local turned = false -- turned by hand since this building was chosen
local TURNS: { [string]: boolean } = { drill = true, machine = true }

local function fitting(t: string, x: number, z: number): number
	local def = Buildings.byId[t]
	if turned or not TURNS[def.kind] then
		return Build.turn
	end
	local cells, y = factory().cells, Build.level
	-- with nothing around, the front looks towards the Core
	local best = if math.abs(x + 0.5) >= math.abs(z + 0.5) then (if x < 0 then 0 else 2) else (if z < 0 then 1 else 3)
	local most = 0
	for r = 0, 3 do
		local cx, cz = corner(t, r, x, z)
		local score = 0
		for dir = 0, 3 do
			local comes, goes = false, false
			for _, cell in Grid.edge(def.size, cx, cz, r, dir) do
				local e = cells[Grid.key(cell[1], y, cell[2])]
				if Grid.isCore(cell[1], cell[2]) then
					goes = true
				elseif e and e.def.kind == "belt" and e.r == (dir + 2) % 4 then
					comes = true -- this belt ends here
				elseif e and e.def.category == "Belts" then
					goes = true
				end
			end
			if dir == r then
				score += if comes then -5 elseif goes then 4 else 0
			elseif comes then
				score += if dir == (r + 2) % 4 then 2 else 1
			end
		end
		if score > most then
			best, most = r, score
		end
	end
	return best
end

-- The end of a new belt bends into the Core or a machine next to it.
local function bend(rows: { Row })
	local last = rows[#rows]
	if #rows < 2 then
		return
	end
	local cells = factory().cells
	local function look(dir: number): (boolean, Factory.Entity?)
		local x, z = last.x + Grid.DX[dir], last.z + Grid.DZ[dir]
		return Grid.isCore(x, z), cells[Grid.key(x, last.y, z)]
	end
	local core, ahead = look(last.r)
	if core or ahead then
		return
	end
	local machine: number? = nil
	for _, dir in { (last.r + 1) % 4, (last.r + 3) % 4 } do
		local isCore, e = look(dir)
		if isCore then
			last.r = dir
			return
		elseif e and (e.def.fuel or (e.def.kind == "machine" and e.r ~= (dir + 2) % 4)) then
			machine = dir -- a side that is not where its own items come out
		end
	end
	if machine then
		last.r = machine
	end
end

local function plan(): { Row }
	local rows: { Row } = {}
	if not cursor then
		return rows
	end
	if Build.tool == "place" and Build.what then
		local what = Build.what
		local def = Buildings.byId[what.t]
		local at = if dragging and anchor then anchor else cursor
		Build.turn = fitting(what.t, at.x, at.z)
		local function row(x: number, z: number, r: number): Row
			return { t = what.t, x = x, y = Build.level, z = z, r = r, mk = what.mk, recipe = what.recipe, item = what.item, ch = what.ch }
		end
		if dragging and anchor and (def.kind == "belt" or def.kind == "pipe") then
			for _, c in path(anchor, cursor) do
				table.insert(rows, row(c[1], c[2], if def.kind == "belt" then c[3] else 0))
			end
			if def.kind == "belt" then
				bend(rows)
			end
		elseif dragging and anchor and not State.touch then
			-- a straight row of machines
			local w, d = Grid.dims(def.size, Build.turn)
			local dx, dz = cursor.x - anchor.x, cursor.z - anchor.z
			local n, sx, sz
			if math.abs(dx) >= math.abs(dz) then
				n, sx, sz = math.abs(dx) // w, sign(dx) * w, 0
			else
				n, sx, sz = math.abs(dz) // d, 0, sign(dz) * d
			end
			local x, z = corner(what.t, Build.turn, anchor.x, anchor.z)
			for i = 0, math.min(n, 60) do
				table.insert(rows, row(x + sx * i, z + sz * i, Build.turn))
			end
		else
			local x, z = corner(what.t, Build.turn, cursor.x, cursor.z)
			table.insert(rows, row(x, z, Build.turn))
		end
	elseif Build.tool == "paste" or Build.tool == "move" then
		for _, c in copied do
			local new = table.clone(c)
			new.x += cursor.x
			new.z += cursor.z
			new.y += Build.level
			table.insert(rows, new)
		end
	end
	return rows
end

-- belts, splitters and friends can be swapped by building over them
local function swaps(a: Buildings.Building, b: Buildings.Building): boolean
	return a.category == "Belts" and b.category == "Belts" and (a.layers or 1) == 1 and (b.layers or 1) == 1
end

-- Checks every row. Returns which ones fit, and fills in Build.info.
local function check(rows: { Row }): { boolean }
	local f = factory()
	local fits: { boolean } = {}
	local info = Build.info
	info.cost, info.count, info.ok, info.why, info.enough = 0, 0, false, nil, true
	local ignore: { [number]: boolean } = {}
	if Build.tool == "move" then
		for _, row in rows do
			if row.id then
				ignore[row.id] = true
			end
		end
	end
	local taken: { [number]: boolean } = {}
	local flux = 0
	for i, row in rows do
		local def = Buildings.byId[row.t]
		local ok, why = false, nil :: string?
		if row.y >= Grid.LEVELS then
			why = "Too high"
		elseif math.abs(row.x + 0.5) > 32 or math.abs(row.z + 0.5) > 32 then
			why = "Outside your land"
		elseif row.y > 0 and not State.me.research.elevation then
			why = "Research Sky Decks first"
		elseif Build.tool == "paste" and not Rules.unlocked(State.me, row.t) then
			why = `{def.name} is not researched yet`
		else
			local old = f.cells[Grid.key(row.x, row.y, row.z)]
			local skip = ignore
			local quiet = false
			if Build.tool ~= "move" and old and swaps(old.def, def) then
				if (old.t == row.t and old.r == row.r and old.item == row.item) or (old.def.kind ~= "belt" and def.kind == "belt") then
					quiet = true
				end
				skip = { [old.id] = true }
			end
			ok, why = f:canPlace(row.t, row.x, row.y, row.z, row.r, skip)
			if quiet then
				ok, why = false, nil
			end
			if ok then
				for _, key in Grid.cells(def.size, def.layers or 1, row.x, row.y, row.z, row.r) do
					if taken[key] then
						ok, why = false, "Something is in the way"
					end
				end
			end
		end
		fits[i] = ok
		if ok then
			for _, key in Grid.cells(def.size, def.layers or 1, row.x, row.y, row.z, row.r) do
				taken[key] = true
			end
			info.count += 1
			info.ok = true
			if Build.tool ~= "move" then
				if def.flux then
					flux += def.flux
				else
					info.cost += State.cost(row.t, row.mk)
				end
			end
		elseif why then
			info.why = info.why or why
		end
	end
	info.enough = info.cost <= State.me.credits and flux <= State.me.flux
	if Build.tool == "move" and info.count < #rows then
		-- moving is all or nothing
		info.ok = false
		for i in fits do
			fits[i] = false
		end
	end
	return fits
end

local lastSign = ""
local lastRows: { Row } = {}
local lastFits: { boolean } = {}

-- Draws everything for the current tool. force = something other than the cursor changed.
local function refresh(force: boolean?)
	if not Build.open then
		return
	end
	local c = cursor
	local sig = `{Build.tool}{if c then `{c.x},{c.z}` else "-"}{Build.level}{Build.turn}{dragging}{factory().rev}{if anchor then `{anchor.x},{anchor.z}` else ""}`
	if sig == lastSign and not force then
		return
	end
	lastSign = sig
	drawGrid()
	if Build.tool == "place" or Build.tool == "paste" or Build.tool == "move" then
		lastRows = plan()
		lastFits = check(lastRows)
		showGhosts(lastRows, lastFits)
		goodLight.FillColor = if Build.info.enough then rgb(0x4DFFB0) else rgb(0xFFC83D)
		drawRanges(lastRows)
	else
		lastRows, lastFits = {}, {}
		clearGhosts()
		drawRanges({})
	end
	drawArea(dragging and Build.tool == "area")
	changed()
end
Build.refresh = refresh

-- Tools ------------------------------------------------------------------------------------------------

local function stopDrag()
	dragging = false
	anchor = nil
	alongX = nil
	marked = {}
end

function Build.setTool(tool: string)
	stopDrag()
	Build.tool = tool
	if tool ~= "area" then
		Build.selected = {}
	end
	if tool ~= "place" then
		Build.what = nil
	end
	drawMarks(Build.selected, rgb(0x5CE1FF))
	refresh(true)
end

-- Starts placing a building.
function Build.choose(t: string, mk: number?, recipe: string?, item: string?, ch: number?)
	local def = Buildings.byId[t]
	local best = 1
	for level = 1, def.maxMk or 1 do
		if Rules.mkOpen(State.me, level) then
			best = level
		end
	end
	local use = math.clamp(mk or mkChoice[t] or 1, 1, best)
	Build.setTool("place")
	Build.what = { t = t, mk = use, recipe = recipe, item = item, ch = ch }
	turned = false
	if def.groundOnly and Build.level > 0 then
		Build.setLevel(0)
	end
	refresh(true)
end

-- Builds new machines at a higher Mk straight away.
function Build.setMk(mk: number)
	local what = Build.what
	if what then
		what.mk = mk
		mkChoice[what.t] = mk
		refresh(true)
	end
end

function Build.rotate(back: boolean?)
	local by = if back then 3 else 1
	if Build.tool == "paste" or Build.tool == "move" then
		for _, row in copied do
			local w, d = Grid.dims(Buildings.byId[row.t].size, row.r)
			-- a quarter turn around the cell under the cursor
			for _ = 1, by do
				local x, z = row.x, row.z
				row.x, row.z = -(z + d - 1), x
				w, d = d, w
			end
			row.r = (row.r + by) % 4
		end
	else
		Build.turn = (Build.turn + by) % 4
		turned = true
	end
	Audio.play("belt", nil, 0.9)
	refresh(true)
end

function Build.setLevel(level: number)
	local top = if State.me.research.elevation then Grid.LEVELS - 1 else 0
	local new = math.clamp(level, 0, top)
	if level > top and top == 0 then
		Net.refused("Research Sky Decks to build higher")
	end
	if new ~= Build.level then
		Build.level = new
		BuildCamera.setLevel(new)
		World.setTop(if Build.open then new else Grid.LEVELS - 1)
		Audio.play("open", nil, 1 + new * 0.1)
	end
	refresh(true)
end

-- Copies buildings so they can be placed again. ids in a set.
local function pickUp(ids: { [number]: boolean }): { Row }
	local rows: { Row } = {}
	local x0 = 999
	local x1 = -999
	local z0 = 999
	local z1 = -999
	local y0 = 999
	for id in ids do
		local e = factory().byId[id]
		if e then
			local w, d = Grid.dims(e.def.size, e.r)
			x0 = math.min(x0, e.x)
			x1 = math.max(x1, e.x + w - 1)
			z0 = math.min(z0, e.z)
			z1 = math.max(z1, e.z + d - 1)
			y0 = math.min(y0, e.y)
			table.insert(rows, { id = id, t = e.t, x = e.x, y = e.y, z = e.z, r = e.r, mk = e.mk, recipe = e.recipe, item = e.item, ch = e.ch })
		end
	end
	local mx, mz = (x0 + x1) // 2, (z0 + z1) // 2
	for _, row in rows do
		row.x -= mx
		row.z -= mz
		row.y -= y0
	end
	-- cheap things last, so that machines are bought before belts when money is short
	table.sort(rows, function(a: Row, b: Row): boolean
		local p, q = Buildings.byId[a.t].cost, Buildings.byId[b.t].cost
		if p ~= q then
			return p > q
		elseif a.x ~= b.x then
			return a.x < b.x
		end
		return a.z < b.z
	end)
	return rows
end

function Build.copy(ids: { [number]: boolean })
	local rows = pickUp(ids)
	if #rows == 0 then
		return
	end
	for _, row in rows do
		row.id = nil
	end
	Build.setTool("paste")
	copied = rows
	refresh(true)
end

function Build.move(ids: { [number]: boolean })
	local rows = pickUp(ids)
	if #rows == 0 then
		return
	end
	if #rows > 500 then
		Net.refused("Select up to 500 buildings")
		return
	end
	local level = math.huge
	for id in ids do
		local e = factory().byId[id]
		if e then
			level = math.min(level, e.y)
		end
	end
	Build.setTool("move")
	Build.setLevel(level)
	copied = rows
	refresh(true)
end

-- Places a saved blueprint.
function Build.paste(text: string)
	local rows: { Row } = {}
	for _, row in Factory.decode(text) do
		table.insert(rows, row :: any)
	end
	if #rows == 0 then
		return
	end
	Build.start()
	Build.setTool("paste")
	copied = rows
	refresh(true)
end

-- text of the chosen buildings, for saving a blueprint
function Build.encode(ids: { [number]: boolean }): string
	return Factory.encodeList(pickUp(ids))
end

-- Copies the type and settings of one building (like a colour picker).
function Build.pipette(entity: Factory.Entity)
	Build.choose(entity.t, entity.mk, entity.recipe, entity.item, entity.ch)
	Build.turn = entity.r
	turned = true
	refresh(true)
end

function Build.delete(ids: { number })
	if #ids == 0 then
		return
	end
	Audio.play("remove")
	Net.send("remove", { ids })
end

function Build.undo()
	Net.send("undo", nil, function()
		Audio.play("belt", nil, 0.7)
	end)
end

local function setOf(entity: Factory.Entity?): { [number]: boolean }
	return if entity then { [entity.id] = true } else {}
end

-- Input ----------------------------------------------------------------------------------------------------

local pointer: Ray? = nil
local travelled = 0 -- pixels since the button went down

local function entityAt(): Factory.Entity?
	return if pointer then World.pick(pointer, Build.level) else nil
end

local function inArea(): { [number]: boolean }
	local out: { [number]: boolean } = {}
	if anchor and cursor then
		local x0, x1 = math.min(anchor.x, cursor.x), math.max(anchor.x, cursor.x)
		local z0, z1 = math.min(anchor.z, cursor.z), math.max(anchor.z, cursor.z)
		for _, e in factory().list do
			local w, d = Grid.dims(e.def.size, e.r)
			if e.y <= Build.level and e.x <= x1 and e.x + w - 1 >= x0 and e.z <= z1 and e.z + d - 1 >= z0 then
				out[e.id] = true
			end
		end
	end
	return out
end

local function aim(ray: Ray)
	pointer = ray
	local x, z = World.cell(ray, Build.level)
	if x and z then
		cursor = { x = math.clamp(x, -33, 32), z = math.clamp(z, -33, 32) }
		if anchor and cursor then
			local dx, dz = math.abs(cursor.x - anchor.x), math.abs(cursor.z - anchor.z)
			if dx + dz == 0 then
				alongX = nil
			elseif alongX == nil then
				alongX = dx >= dz
			end
		end
	end
	if Build.tool == "delete" then
		local entity = entityAt()
		if dragging and entity then
			marked[entity.id] = true
		end
		local show = table.clone(marked)
		if entity then
			show[entity.id] = true
		end
		drawMarks(show, rgb(0xFF4A6E))
	elseif Build.tool == "area" and dragging then
		drawMarks(inArea(), rgb(0x5CE1FF))
	elseif Build.tool == "pick" and not State.touch then
		drawMarks(setOf(entityAt()), Color3.new(1, 1, 1))
	end
	refresh()
end

local function press()
	if not cursor then
		return
	end
	anchor = { x = cursor.x, z = cursor.z }
	alongX = nil
	dragging = true
	travelled = 0
	marked = {}
	if Build.tool == "delete" then
		local entity = entityAt()
		if entity then
			marked[entity.id] = true
		end
	end
	refresh(true)
end

local function commit()
	local rows: { Row } = {}
	for i, row in lastRows do
		if lastFits[i] then
			table.insert(rows, row)
		end
	end
	if #rows == 0 then
		if Build.info.why then
			Net.refused(Build.info.why)
			Audio.play("error")
		end
		return
	end
	if Build.tool == "move" then
		local moves = {}
		for _, row in rows do
			table.insert(moves, { id = row.id, x = row.x, y = row.y, z = row.z, r = row.r })
		end
		Audio.play("place")
		Net.send("move", { moves })
		Build.setTool("pick")
		return
	end
	if not Build.info.enough and Build.info.count == 1 then
		Net.refused("Not enough credits")
		Audio.play("error")
		return
	end
	local belts = Buildings.byId[rows[1].t].kind == "belt"
	Audio.play(if belts then "belt" else "place")
	keepPending(lastRows, lastFits)
	if Build.tool == "place" and rows[1].t == "belt" then
		Build.turn = rows[#rows].r
	end
	Net.send("place", { rows }, function(result)
		clearPending()
		if result.why then
			Net.refused(result.why)
		end
		if not belts then
			Fx.shake(0.12)
		end
		Fx.rumble("click")
	end, clearPending)
end

local function release()
	if not dragging then
		return
	end
	local tool = Build.tool
	if tool == "place" or tool == "paste" or tool == "move" then
		refresh(true)
		commit()
	elseif tool == "delete" then
		local ids = {}
		for id in marked do
			table.insert(ids, id)
		end
		Build.delete(ids)
		drawMarks({}, rgb(0xFF4A6E))
	elseif tool == "area" then
		Build.selected = inArea()
		drawMarks(Build.selected, rgb(0x5CE1FF))
	elseif tool == "pick" and travelled < 10 then
		local entity = entityAt()
		if entity and Build.onInspect then
			Build.onInspect(entity.id)
		end
	end
	stopDrag()
	refresh(true)
end

local function cancel()
	if dragging then
		stopDrag()
		if Build.tool == "delete" then
			drawMarks({}, rgb(0xFF4A6E))
		end
		refresh(true)
	elseif Build.tool ~= "pick" then
		Build.setTool("pick")
	else
		Build.stop()
	end
end
Build.cancel = cancel

-- Fingers: one draws, two move the camera.
local fingers: { [InputObject]: Vector2 } = {}
local fingerCount = 0
local panning = false -- one finger moves the camera when there is nothing to draw

local function flat(p: Vector3): Vector2
	return Vector2.new(p.X, p.Y)
end

local function screenRay(p: Vector3): Ray
	return Workspace.CurrentCamera:ScreenPointToRay(p.X, p.Y)
end

local function touchBegan(input: InputObject)
	fingers[input] = flat(input.Position)
	fingerCount += 1
	if fingerCount == 1 then
		panning = Build.tool == "pick"
		aim(screenRay(input.Position))
		press()
	elseif fingerCount == 2 then
		-- a second finger means: this was about the camera
		stopDrag()
		panning = false
		refresh(true)
	end
end

local function touchMoved(input: InputObject)
	local before = fingers[input]
	if not before then
		return
	end
	local now = flat(input.Position)
	if fingerCount == 1 then
		travelled += (now - before).Magnitude
		if panning then
			BuildCamera.drag(now.X - before.X, now.Y - before.Y)
		else
			aim(screenRay(input.Position))
		end
	elseif fingerCount == 2 then
		local other: Vector2? = nil
		for finger, p in fingers do
			if finger ~= input then
				other = p
			end
		end
		if other then
			local a, b = before - other, now - other
			BuildCamera.drag((now.X - before.X) / 2, (now.Y - before.Y) / 2)
			if a.Magnitude > 20 and b.Magnitude > 20 then
				BuildCamera.zoom(a.Magnitude / b.Magnitude)
				local turn = math.atan2(b.Y, b.X) - math.atan2(a.Y, a.X)
				if math.abs(turn) < 1 then
					BuildCamera.turn(turn, 0)
				end
			end
		end
	end
	fingers[input] = now
end

local function touchEnded(input: InputObject)
	if not fingers[input] then
		return
	end
	fingers[input] = nil
	fingerCount -= 1
	if fingerCount == 0 and dragging then
		if panning and travelled > 14 then
			stopDrag()
			refresh(true)
		else
			release()
		end
	end
end

local NUMBERS = {
	Enum.KeyCode.One, Enum.KeyCode.Two, Enum.KeyCode.Three, Enum.KeyCode.Four, Enum.KeyCode.Five,
	Enum.KeyCode.Six, Enum.KeyCode.Seven, Enum.KeyCode.Eight, Enum.KeyCode.Nine,
}
Build.onNumber = nil :: ((number) -> ())? -- the interface knows what is in each slot
Build.onStep = nil :: ((number) -> ())? -- the next or previous building
Build.onKind = nil :: ((number) -> ())? -- the next or previous kind of buildings
Build.onTools = nil :: (() -> ())? -- into the buttons
Build.covered = nil :: (() -> boolean)? -- is the player busy with a window or a button?

local function copyHere()
	local entity = entityAt()
	if entity then
		Build.pipette(entity)
	end
	return entity ~= nil
end

local function keyDown(key: Enum.KeyCode)
	if key == Enum.KeyCode.R or key == Enum.KeyCode.ButtonX then
		local entity = entityAt()
		if Build.tool == "pick" and entity then
			Net.send("rotate", { entity.id })
		else
			Build.rotate(UserInputService:IsKeyDown(Enum.KeyCode.LeftShift))
		end
	elseif key == Enum.KeyCode.Escape or key == Enum.KeyCode.ButtonB then
		cancel()
	elseif key == Enum.KeyCode.X or key == Enum.KeyCode.Delete or key == Enum.KeyCode.Backspace or key == Enum.KeyCode.ButtonY then
		if next(Build.selected) then
			local ids = {}
			for id in Build.selected do
				table.insert(ids, id)
			end
			Build.delete(ids)
			Build.setTool("pick")
		else
			Build.setTool(if Build.tool == "delete" then "pick" else "delete")
		end
	elseif key == Enum.KeyCode.C then
		if next(Build.selected) then
			Build.copy(Build.selected)
		elseif not copyHere() then
			Build.setTool("area")
		end
	elseif key == Enum.KeyCode.M then
		local entity = entityAt()
		if next(Build.selected) then
			Build.move(Build.selected)
		elseif entity then
			Build.move(setOf(entity))
		end
	elseif key == Enum.KeyCode.F then
		Build.setTool("area")
	elseif key == Enum.KeyCode.Z or key == Enum.KeyCode.DPadLeft then
		Build.undo()
	elseif key == Enum.KeyCode.DPadRight then
		copyHere()
	elseif key == Enum.KeyCode.ButtonL1 or key == Enum.KeyCode.ButtonR1 then
		if Build.onStep then
			Build.onStep(if key == Enum.KeyCode.ButtonR1 then 1 else -1)
		end
	elseif key == Enum.KeyCode.ButtonL2 or key == Enum.KeyCode.ButtonR2 then
		if Build.onKind then
			Build.onKind(if key == Enum.KeyCode.ButtonR2 then 1 else -1)
		end
	elseif key == Enum.KeyCode.ButtonL3 then
		if Build.onTools then
			Build.onTools()
		end
	elseif key == Enum.KeyCode.E or key == Enum.KeyCode.DPadUp then
		Build.setLevel(Build.level + 1)
	elseif key == Enum.KeyCode.Q or key == Enum.KeyCode.DPadDown then
		Build.setLevel(Build.level - 1)
	elseif key == Enum.KeyCode.T or key == Enum.KeyCode.ButtonR3 then
		Build.toggleView()
	else
		local i = table.find(NUMBERS, key)
		if i and Build.onNumber then
			Build.onNumber(i)
		end
	end
end

function Build.toggleView()
	BuildCamera.setTopDown(not BuildCamera.topDown)
	State.me.settings.topDown = BuildCamera.topDown
	Net.send("settings", { { topDown = BuildCamera.topDown } })
	changed()
end

-- Opening and closing ------------------------------------------------------------------------------------------

-- The buttons of a controller. Roblox's camera listens to some of them too, so they are claimed
-- while building.
local PAD = {
	Enum.KeyCode.ButtonA, Enum.KeyCode.ButtonB, Enum.KeyCode.ButtonX, Enum.KeyCode.ButtonY, Enum.KeyCode.ButtonL1, Enum.KeyCode.ButtonR1,
	Enum.KeyCode.ButtonL2, Enum.KeyCode.ButtonR2, Enum.KeyCode.ButtonL3, Enum.KeyCode.ButtonR3,
	Enum.KeyCode.DPadUp, Enum.KeyCode.DPadDown, Enum.KeyCode.DPadLeft, Enum.KeyCode.DPadRight,
}
local function padButton(_: string, state: Enum.UserInputState, input: InputObject): Enum.ContextActionResult
	if input.KeyCode == Enum.KeyCode.ButtonA and (state == Enum.UserInputState.End or state == Enum.UserInputState.Cancel) then
		release()
	elseif Build.covered and Build.covered() then
		return Enum.ContextActionResult.Pass
	elseif state == Enum.UserInputState.Begin then
		if input.KeyCode == Enum.KeyCode.ButtonA then
			press()
		else
			keyDown(input.KeyCode)
		end
	end
	return Enum.ContextActionResult.Sink
end

function Build.start()
	if Build.open or not State.mine() then
		return
	end
	Build.open = true
	ContextActionService:BindActionAtPriority("Build", padButton, false, Enum.ContextActionPriority.High.Value, table.unpack(PAD))
	Build.tool = "pick"
	folder.Parent = Workspace
	gridKey, rangeKey, lastSign = "", "", ""
	BuildCamera.open()
	BuildCamera.setLevel(Build.level)
	World.setTop(Build.level)
	Audio.play("open")
	refresh(true)
end

function Build.stop()
	if not Build.open then
		return
	end
	Build.setTool("pick")
	Build.open = false
	ContextActionService:UnbindAction("Build")
	drawMarks({}, rgb(0))
	clearGhosts()
	clearPending()
	folder.Parent = nil
	fingers = {}
	fingerCount = 0
	BuildCamera.close()
	World.setTop(Grid.LEVELS - 1)
	Audio.play("close")
	changed()
end

function Build.toggle()
	if Build.open then
		Build.stop()
	else
		Build.start()
	end
end

-- the ground at the cursor, for the price tag
function Build.cursorSpot(): Vector3?
	if not cursor then
		return nil
	end
	local x, y, z = Grid.cellCenter(cursor.x, Build.level, cursor.z)
	return (plotCFrame() * CFrame.new(x, y, z)).Position
end

function Build.init()
	UserInputService.InputBegan:Connect(function(input: InputObject, taken: boolean)
		if not Build.open or taken or (Build.covered and Build.covered()) then
			return
		end
		local kind = input.UserInputType
		if kind == Enum.UserInputType.MouseButton1 then
			press()
		elseif kind == Enum.UserInputType.MouseButton2 then
			BuildCamera.startTurning()
		elseif kind == Enum.UserInputType.Touch then
			touchBegan(input)
		elseif kind == Enum.UserInputType.Keyboard then
			keyDown(input.KeyCode)
		end
	end)
	UserInputService.InputChanged:Connect(function(input: InputObject, taken: boolean)
		if not Build.open then
			return
		end
		if input.UserInputType == Enum.UserInputType.MouseWheel and not taken then
			BuildCamera.zoom(if input.Position.Z > 0 then 0.86 else 1.16)
		elseif input.UserInputType == Enum.UserInputType.Touch then
			touchMoved(input)
		end
	end)
	local pressedAt = 0
	UserInputService.InputEnded:Connect(function(input: InputObject)
		if not Build.open then
			return
		end
		local kind = input.UserInputType
		if kind == Enum.UserInputType.MouseButton1 then
			release()
		elseif kind == Enum.UserInputType.MouseButton2 then
			BuildCamera.stopTurning()
			-- a quick right click puts the tool away
			if os.clock() - pressedAt < 0.2 then
				cancel()
			end
		elseif kind == Enum.UserInputType.Touch then
			touchEnded(input)
		end
	end)
	UserInputService.InputBegan:Connect(function(input: InputObject)
		if input.UserInputType == Enum.UserInputType.MouseButton2 then
			pressedAt = os.clock()
		end
	end)
	local before = Vector2.zero
	RunService.RenderStepped:Connect(function()
		if not Build.open then
			return
		end
		-- the mouse stays over the world while the camera moves, so look every frame
		if not State.touch then
			local camera = Workspace.CurrentCamera
			if State.gamepad then
				aim(camera:ViewportPointToRay(camera.ViewportSize.X / 2, camera.ViewportSize.Y / 2))
			else
				local mouse = UserInputService:GetMouseLocation()
				aim(camera:ViewportPointToRay(mouse.X, mouse.Y))
				if dragging and Build.tool == "pick" then
					-- dragging empty ground moves the view
					travelled += (mouse - before).Magnitude
					if travelled > 10 then
						BuildCamera.drag(mouse.X - before.X, mouse.Y - before.Y)
					end
				end
				before = mouse
			end
		end
		for i = #pending, 1, -1 do
			if os.clock() > pending[i].until_ then
				pending[i].model:Destroy()
				table.remove(pending, i)
			end
		end
	end)
	-- the preview depends on the factory, the land and the money
	State.on({ "layout", "land", "planet" }, function()
		if Build.open then
			for id in Build.selected do
				if not factory().byId[id] then
					Build.selected[id] = nil
				end
			end
			if Build.tool == "area" then
				drawMarks(Build.selected, rgb(0x5CE1FF))
			end
			refresh(true)
		end
	end)
	State.on({ "plot" }, function(index: any)
		if index == State.plot then
			gridKey = ""
			Build.stop()
		end
	end)
end

return Build
