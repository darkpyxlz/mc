--!strict
-- Where everything is in the world. Islands float in a ring around the plaza.
-- On an island +Z points at the plaza, and the rocket stands beyond the -Z side.

local Places = {}

Places.HEIGHT = 200 -- ground level of the islands and the plaza
Places.FALL = 90 -- anyone below this height is brought back
Places.PLAZA_RADIUS = 92
Places.ISLAND_HALF = 134 -- half the width of an island
Places.CORE_HALF = 8
Places.PAD_Z = -186 -- rocket pad, relative to the middle of the island
Places.PAD_HALF = 34
Places.SPAWN = Vector3.new(0, 3, 54) -- relative to the middle of the island: the first ore and the Core are in view
Places.BRIDGE_HALF = 7

local RINGS = { { count = 8, radius = 440 }, { count = 16, radius = 860 } }
Places.PLOTS = 24

-- the middle of an island, facing away from the plaza
function Places.plot(index: number): CFrame
	local left = index - 1
	for _, ring in RINGS do
		if left < ring.count then
			local angle = left / ring.count * math.pi * 2
			local spot = Vector3.new(math.sin(angle) * ring.radius, Places.HEIGHT, math.cos(angle) * ring.radius)
			local middle = Vector3.new(0, Places.HEIGHT, 0)
			return CFrame.lookAt(spot, spot + (spot - middle))
		end
		left -= ring.count
	end
	error(`there is no plot {index}`)
end

function Places.radius(index: number): number
	return if index <= RINGS[1].count then RINGS[1].radius else RINGS[2].radius
end

-- where visitors stand on the plaza when they come from this island
function Places.plazaSpawn(index: number): CFrame
	local out = Places.plot(index).Position - Vector3.new(0, Places.HEIGHT, 0)
	local spot = out.Unit * 34 + Vector3.new(0, Places.HEIGHT + 3, 0)
	return CFrame.lookAt(spot, Vector3.new(0, Places.HEIGHT + 3, 0))
end

return Places
