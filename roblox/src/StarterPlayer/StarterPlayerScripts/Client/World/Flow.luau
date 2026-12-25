--!strict
-- Items gliding along the belts. The client runs its own copy of the factory, so it knows
-- what leaves every machine and where it is going without asking the server.

local Factory = require("@game/ReplicatedStorage/Shared/Factory")
local Grid = require("@game/ReplicatedStorage/Shared/Grid")
local Items = require("@game/ReplicatedStorage/Shared/Items")
local ItemModels = require("./ItemModels")

local Flow = {}
Flow.__index = Flow

type Track = { points: { Vector3 }, lengths: { number }, jumps: { [number]: boolean }, long: number }
type Stream = { item: string, track: Track?, rate: number, clock: number, seen: number }
type Rider = { part: Part, item: string, track: Track, dist: number, segment: number, start: number, lift: number, turn: CFrame }

local SPEED = 22 -- studs per second
local TOP = 0.75 -- height of the belt surface

-- limits for everything on screen together
Flow.cap = 420
local total = 0

local pool: { [string]: { Part } } = {}
local kinds: { [string]: { lift: number, turn: CFrame } } = {}

function Flow.new(parent: Instance, cf: CFrame, factory: Factory.Factory)
	local folder = Instance.new("Folder")
	folder.Name = "Items"
	folder.Parent = parent
	return setmetatable({
		folder = folder,
		cf = cf,
		factory = factory,
		streams = {} :: { [string]: Stream },
		riders = {} :: { Rider },
		tracks = {} :: { [string]: Track | false },
		rev = -1,
		clock = 0,
		top = Grid.LEVELS - 1, -- highest level that is visible
	}, Flow)
end

export type Flow = typeof(Flow.new(nil :: any, CFrame.identity, nil :: any))

local function pointOf(key: number): (Vector3, number, number, number)
	local x, y, z = Grid.unkey(key)
	local px, py, pz = Grid.cellCenter(x, y, z)
	return Vector3.new(px, py + TOP, pz), x, y, z
end

local function makeTrack(cells: { number }): Track?
	if #cells < 2 then
		return nil
	end
	local points: { Vector3 } = {}
	local jumps: { [number]: boolean } = {}
	local first, fx, _, fz = pointOf(cells[1])
	local _, sx, _, sz = pointOf(cells[2])
	-- start at the edge of the machine
	local back = Vector3.new(math.clamp(fx - sx, -1, 1), 0, math.clamp(fz - sz, -1, 1)) * (Grid.CELL / 2)
	table.insert(points, first + back)
	table.insert(points, first)
	local last, lx, ly, lz = first, fx, 0, fz
	_, lx, ly, lz = pointOf(cells[1])
	for i = 2, #cells do
		local point, x, y, z = pointOf(cells[i])
		if math.abs(x - lx) + math.abs(z - lz) > 1 then
			-- a warp: vanish here, appear there
			jumps[#points] = true
			table.insert(points, point)
		else
			if y ~= ly then
				table.insert(points, Vector3.new(last.X, point.Y, last.Z))
			end
			if i == #cells then
				-- stop at the edge of the destination
				local edge = Vector3.new(last.X, point.Y, last.Z)
				table.insert(points, edge:Lerp(point, 0.5))
			else
				table.insert(points, point)
			end
		end
		last, lx, ly, lz = point, x, y, z
	end
	-- drop points in the middle of straight lines
	local slim, slimJumps = { points[1] }, {}
	for i = 2, #points do
		local a, b, c = slim[#slim], points[i], points[i + 1]
		if c and not jumps[i - 1] and not jumps[i] and (b - a):Cross(c - b).Magnitude < 0.01 and (b - a):Dot(c - b) > 0 then
			continue
		end
		if jumps[i - 1] then
			slimJumps[#slim] = true
		end
		table.insert(slim, b)
	end
	local lengths, long = {}, 0
	for i = 1, #slim - 1 do
		lengths[i] = if slimJumps[i] then 0 else (slim[i + 1] - slim[i]).Magnitude
		long += lengths[i]
	end
	return { points = slim, lengths = lengths, jumps = slimJumps, long = long }
end

local function trackFor(self: Flow, source: number, sink: number, item: string): Track?
	local key = `{source}>{sink}>{item}`
	local track = self.tracks[key]
	if track == nil then
		self.tracks[key] = false
		local entity = self.factory.byId[source]
		if entity then
			for _, path in self.factory:trace(entity, item) do
				self.tracks[`{source}>{path.sink}>{item}`] = makeTrack(path.cells) or false
			end
		end
		track = self.tracks[key]
	end
	return if track then track else nil
end

-- Called after the factory copy ran for some seconds.
function Flow.feed(self: Flow, seconds: number, now: number)
	if self.rev ~= self.factory.rev then
		self.rev = self.factory.rev
		self.tracks = {}
		for _, stream in self.streams do
			stream.track = nil
		end
	end
	for _, row in self.factory:takeFlows() do
		local source, sink, item, n = row[1], row[2], row[3], row[4]
		if not Items.byId[item].fluid then
			local key = `{source}>{sink}>{item}`
			local stream: Stream = self.streams[key] or { item = item, track = nil :: Track?, rate = 0, clock = 0.9, seen = now }
			self.streams[key] = stream
			stream.seen = now
			stream.rate += (n / seconds - stream.rate) * 0.4
			if not stream.track then
				stream.track = trackFor(self, source, sink, item)
			end
		end
	end
	for key, stream in self.streams do
		if now - stream.seen > seconds * 1.5 then
			stream.rate *= 0.6
			if now - stream.seen > 6 then
				self.streams[key] = nil
			end
		end
	end
end

local function take(item: string): Part
	local list = pool[item]
	if list and #list > 0 then
		return table.remove(list) :: Part
	end
	local part, lift, turn = ItemModels.belt(item)
	kinds[item] = { lift = lift, turn = turn }
	return part
end

local function giveBack(rider: Rider)
	total -= 1
	rider.part.Parent = nil
	pool[rider.item] = pool[rider.item] or {}
	table.insert(pool[rider.item], rider.part)
end

function Flow.clear(self: Flow)
	for _, rider in self.riders do
		giveBack(rider)
	end
	self.riders = {}
	self.streams = {}
end

function Flow.destroy(self: Flow)
	self:clear()
	self.folder:Destroy()
end

-- Moves everything. show = false when nobody is close enough to see it.
function Flow.step(self: Flow, dt: number, show: boolean)
	if not show then
		if #self.riders > 0 then
			self:clear()
		end
		return
	end
	for _, stream in self.streams do
		local track = stream.track
		if track and stream.rate > 0.02 then
			-- at most one item every 5 studs, or they would melt together
			stream.clock += dt * math.min(stream.rate, 4)
			if stream.clock >= 1 then
				stream.clock = math.min(stream.clock - 1, 1)
				if total < Flow.cap then
					total += 1
					local part = take(stream.item)
					local kind = kinds[stream.item]
					part.CFrame = self.cf * CFrame.new(0, -500, 0)
					part.Parent = self.folder
					table.insert(self.riders, {
						part = part, item = stream.item, track = track, dist = 0, segment = 1, start = 0, lift = kind.lift, turn = kind.turn,
					})
				end
			end
		end
	end
	local parts: { BasePart }, cfs: { CFrame } = {}, {}
	local riders = self.riders
	local n = #riders
	local i = 1
	while i <= n do
		local rider = riders[i]
		local track = rider.track
		rider.dist += SPEED * dt
		while rider.segment <= #track.lengths and rider.dist > rider.start + track.lengths[rider.segment] do
			rider.start += track.lengths[rider.segment]
			rider.segment += 1
		end
		if rider.segment > #track.lengths then
			giveBack(rider)
			riders[i] = riders[n]
			riders[n] = nil
			n -= 1
		else
			local a, b = track.points[rider.segment], track.points[rider.segment + 1]
			local along = (rider.dist - rider.start) / math.max(track.lengths[rider.segment], 0.01)
			local spot = a:Lerp(b, along)
			if spot.Y > self.top * Grid.LEVEL + 6 then
				spot -= Vector3.new(0, 900, 0) -- on a hidden level
			end
			local dir = b - a
			local face = if math.abs(dir.Y) > 0.1 then CFrame.identity else CFrame.Angles(0, math.atan2(-dir.Z, dir.X), 0)
			table.insert(parts, rider.part)
			table.insert(cfs, self.cf * CFrame.new(spot.X, spot.Y + rider.lift, spot.Z) * face * rider.turn)
			i += 1
		end
	end
	if #parts > 0 then
		workspace:BulkMoveTo(parts, cfs, Enum.BulkMoveMode.FireCFrameChanged)
	end
end

return Flow
