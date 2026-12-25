--!strict
-- Island coordinates. x and z run from -32 to 31, y is the level (0 = ground, 1 and 2 = up).
-- The Core covers x and z from -2 to 1 on every level.
-- Rotation: 0 faces +X, 1 faces +Z, 2 faces -X, 3 faces -Z.

local Grid = {}

Grid.CELL = 4 -- studs per cell
Grid.LEVEL = 8 -- studs per level
Grid.LEVELS = 3
Grid.DX = { [0] = 1, 0, -1, 0 }
Grid.DZ = { [0] = 0, 1, 0, -1 }
Grid.CORE_MIN = -2
Grid.CORE_MAX = 1

-- half the width of the buildable square at each land level
Grid.LAND = { 10, 14, 18, 22, 26, 30 } :: { number }

function Grid.key(x: number, y: number, z: number): number
	return (x + 32) + (z + 32) * 64 + y * 4096
end

function Grid.unkey(key: number): (number, number, number)
	local y = key // 4096
	local rest = key - y * 4096
	local z = rest // 64
	return rest - z * 64 - 32, y, z - 32
end

-- width and depth after rotation
function Grid.dims(size: { number }, r: number): (number, number)
	if r % 2 == 0 then
		return size[1], size[2]
	end
	return size[2], size[1]
end

function Grid.isCore(x: number, z: number): boolean
	return x >= Grid.CORE_MIN and x <= Grid.CORE_MAX and z >= Grid.CORE_MIN and z <= Grid.CORE_MAX
end

function Grid.inside(land: number, x: number, z: number): boolean
	local half = Grid.LAND[land]
	return x >= -half and x < half and z >= -half and z < half
end

-- all cells covered by a building: list of keys
function Grid.cells(size: { number }, layers: number, x: number, y: number, z: number, r: number): { number }
	local w, d = Grid.dims(size, r)
	local out = table.create(w * d * layers) :: { number }
	for ly = 0, layers - 1 do
		for dz = 0, d - 1 do
			for dx = 0, w - 1 do
				table.insert(out, Grid.key(x + dx, y + ly, z + dz))
			end
		end
	end
	return out
end

-- the row of cells just past the side facing direction dir: list of { x, z }
function Grid.edge(size: { number }, x: number, z: number, r: number, dir: number): { { number } }
	local w, d = Grid.dims(size, r)
	local out: { { number } } = {}
	if dir == 0 then
		for i = 0, d - 1 do
			table.insert(out, { x + w, z + i })
		end
	elseif dir == 2 then
		for i = 0, d - 1 do
			table.insert(out, { x - 1, z + i })
		end
	elseif dir == 1 then
		for i = 0, w - 1 do
			table.insert(out, { x + i, z + d })
		end
	else
		for i = 0, w - 1 do
			table.insert(out, { x + i, z - 1 })
		end
	end
	return out
end

-- centre of a building in studs, relative to the middle of the island at ground height
function Grid.center(size: { number }, x: number, y: number, z: number, r: number): (number, number, number)
	local w, d = Grid.dims(size, r)
	return (x + w / 2) * Grid.CELL, y * Grid.LEVEL, (z + d / 2) * Grid.CELL
end

function Grid.cellCenter(x: number, y: number, z: number): (number, number, number)
	return (x + 0.5) * Grid.CELL, y * Grid.LEVEL, (z + 0.5) * Grid.CELL
end

-- studs (relative to the island middle) to cell
function Grid.toCell(sx: number, sz: number): (number, number)
	return math.floor(sx / Grid.CELL), math.floor(sz / Grid.CELL)
end

return Grid
