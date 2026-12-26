--!nocheck
-- A small stand-in for Roblox, so the real server and client scripts can run in tests.
--
-- Classes, properties, types and default values come from Roblox's public API dump, and
-- anything that would be an error in Roblox is an error here: unknown members, wrong types,
-- read-only properties, and tables that lose data when they are sent or saved.
-- It has no physics and draws nothing. dump.luau can export what a client built, for previews.

local fs = require("@lune/fs")
local luau = require("@lune/luau")
local roblox = require("@lune/roblox")
local serde = require("@lune/serde")

local Engine = {}

local API = serde.decode("json", fs.readFile("tests/engine/api.json"))
local V3, V2, CF, C3 = roblox.Vector3, roblox.Vector2, roblox.CFrame, roblox.Color3
local UDim, UDim2 = roblox.UDim, roblox.UDim2

Engine.errors = {} -- every error raised by game code
Engine.warnings = {}
Engine.quiet = false

-- Enums ------------------------------------------------------------------------------

local EnumItemMeta = {}
EnumItemMeta.__index = function(self, key)
	error(`{key} is not a valid member of EnumItem`, 2)
end
EnumItemMeta.__tostring = function(self)
	return `Enum.{rawget(self, "EnumTypeName")}.{rawget(self, "Name")}`
end
local EnumTypeMeta = {}
EnumTypeMeta.__index = function(self, key)
	error(`{key} is not a valid member of "Enum.{rawget(self, "_name")}"`, 2)
end
local Enum = setmetatable({}, {
	__index = function(self, name)
		local items = API.enums[name]
		if not items then
			error(`{name} is not a valid member of "Enum"`, 2)
		end
		local t = { _name = name }
		local list = {}
		for key, value in items do
			local item = setmetatable({ Name = key, Value = value, EnumTypeName = name }, EnumItemMeta)
			rawset(item, "EnumType", t)
			t[key] = item
			table.insert(list, item)
		end
		table.sort(list, function(a, b)
			return a.Value < b.Value
		end)
		t.GetEnumItems = function()
			return table.clone(list)
		end
		setmetatable(t, EnumTypeMeta)
		rawset(self, name, t)
		return t
	end,
})
Engine.Enum = Enum
Engine.CFrame, Engine.Vector3, Engine.Vector2, Engine.UDim2 = CF, V3, V2, UDim2

-- Small datatypes Lune does not have ------------------------------------------------------

local TweenInfoMeta = { __type = "TweenInfo" }
TweenInfoMeta.__index = TweenInfoMeta
local TweenInfo = {
	new = function(time, style, direction, count, reverses, delay)
		return setmetatable({
			Time = time or 1,
			EasingStyle = style or Enum.EasingStyle.Quad,
			EasingDirection = direction or Enum.EasingDirection.Out,
			RepeatCount = count or 0,
			Reverses = reverses or false,
			DelayTime = delay or 0,
		}, TweenInfoMeta)
	end,
}
local FontMeta = { __type = "Font" }
FontMeta.__index = FontMeta
local Font = {
	new = function(family, weight, style)
		assert(type(family) == "string", "Font.new needs a family")
		return setmetatable({ Family = family, Weight = weight or Enum.FontWeight.Regular, Style = style or Enum.FontStyle.Normal }, FontMeta)
	end,
}
Font.fromEnum = function(item)
	return Font.new(`rbxasset://fonts/families/{item.Name}.json`)
end
Font.fromName = function(name, weight, style)
	return Font.new(`rbxasset://fonts/families/{name}.json`, weight, style)
end
local ParamsMeta = { __type = "RaycastParams" }
local RaycastParams = {
	new = function()
		return setmetatable({ FilterDescendantsInstances = {}, FilterType = Enum.RaycastFilterType.Exclude }, ParamsMeta)
	end,
}
local RandomMeta = { __type = "Random" }
RandomMeta.__index = RandomMeta
local Random = {
	new = function(seed)
		return setmetatable({ s = (seed or os.time()) % 2147483647 + 1 }, RandomMeta)
	end,
}
function RandomMeta:NextNumber(a, b)
	self.s = (self.s * 48271) % 2147483647
	local v = self.s / 2147483647
	return if a then a + (b - a) * v else v
end
function RandomMeta:NextInteger(a, b)
	return math.min(b, math.floor(self:NextNumber(a, b + 1)))
end
function RandomMeta:Clone()
	return setmetatable({ s = self.s }, RandomMeta)
end

-- Time -------------------------------------------------------------------------------------
-- One clock for everything. Threads that wait are kept in a heap.

Engine.now = 0
local START = 1.75e9
local heap, seq = {}, 0
local deferred = {}
local cancelled = setmetatable({}, { __mode = "k" })

local function before(a, b)
	return a.at < b.at or (a.at == b.at and a.seq < b.seq)
end
local function heapPush(entry)
	local i = #heap + 1
	heap[i] = entry
	while i > 1 do
		local up = i // 2
		if not before(heap[i], heap[up]) then
			break
		end
		heap[i], heap[up] = heap[up], heap[i]
		i = up
	end
end
local function heapPop()
	local top = heap[1]
	local last = table.remove(heap)
	if #heap > 0 then
		heap[1] = last
		local i = 1
		while true do
			local l, r, m = i * 2, i * 2 + 1, i
			if heap[l] and before(heap[l], heap[m]) then
				m = l
			end
			if heap[r] and before(heap[r], heap[m]) then
				m = r
			end
			if m == i then
				break
			end
			heap[i], heap[m] = heap[m], heap[i]
			i = m
		end
	end
	return top
end

local function report(thread, message)
	local text = `{message}\n{debug.traceback(thread)}`
	table.insert(Engine.errors, text)
	if not Engine.quiet then
		print("ERROR " .. text)
	end
end

local function resume(thread, ...)
	if cancelled[thread] then
		return
	end
	local result = table.pack(coroutine.resume(thread, ...))
	if not result[1] then
		report(thread, result[2])
	end
end

local function toThread(f)
	return if type(f) == "thread" then f else coroutine.create(f)
end

local task = {}
function task.spawn(f, ...)
	local thread = toThread(f)
	resume(thread, ...)
	return thread
end
function task.defer(f, ...)
	local thread = toThread(f)
	table.insert(deferred, { thread = thread, args = table.pack(...) })
	return thread
end
function task.delay(seconds, f, ...)
	local thread = toThread(f)
	seq += 1
	heapPush({ at = Engine.now + math.max(0, seconds or 0), seq = seq, thread = thread, args = table.pack(...) })
	return thread
end
function task.wait(seconds)
	local thread = coroutine.running()
	local from = Engine.now
	seq += 1
	-- a wait always lasts at least one frame
	heapPush({ at = Engine.now + math.max(1 / 60, seconds or 0), seq = seq, thread = thread, args = { n = 0 } })
	coroutine.yield()
	return Engine.now - from
end
function task.cancel(thread)
	cancelled[thread] = true
end
Engine.task = task

local function drain()
	local rounds = 0
	while #deferred > 0 do
		local list = deferred
		deferred = {}
		rounds += 1
		if rounds > 80 then
			error("events keep firing each other without end")
		end
		for _, entry in list do
			resume(entry.thread, table.unpack(entry.args, 1, entry.args.n))
		end
	end
end
Engine.drain = drain

-- Signals ------------------------------------------------------------------------------------

local ConnectionMeta = { __type = "RBXScriptConnection" }
ConnectionMeta.__index = ConnectionMeta
function ConnectionMeta:Disconnect()
	self.Connected = false
	local list = self._signal._list
	local i = table.find(list, self)
	if i then
		table.remove(list, i)
	end
end
local SignalMeta = { __type = "RBXScriptSignal" }
SignalMeta.__index = SignalMeta
local function newSignal(name)
	return setmetatable({ _list = {}, _name = name, _instant = false }, SignalMeta)
end
function SignalMeta:Connect(f)
	assert(type(f) == "function", "Attempt to connect failed: Passed value is not a function")
	local connection = setmetatable({ Connected = true, _signal = self, _f = f }, ConnectionMeta)
	table.insert(self._list, connection)
	return connection
end
function SignalMeta:Once(f)
	local connection
	connection = self:Connect(function(...)
		connection:Disconnect()
		f(...)
	end)
	return connection
end
function SignalMeta:Wait()
	local thread = coroutine.running()
	self:Once(function(...)
		resume(thread, ...)
	end)
	return coroutine.yield()
end
function SignalMeta:_fire(...)
	for _, connection in table.clone(self._list) do
		if connection.Connected then
			if self._instant then
				task.spawn(connection._f, ...)
			else
				local args = table.pack(...)
				task.defer(function()
					if connection.Connected then
						connection._f(table.unpack(args, 1, args.n))
					end
				end)
			end
		end
	end
end

-- Classes --------------------------------------------------------------------------------------

local parseNumber = function(text)
	if text == "INF" then
		return math.huge
	elseif text == "-INF" then
		return -math.huge
	end
	return tonumber(text) or 0
end
local function numbers(text)
	local out = {}
	for word in string.gmatch(text, "[%-%w%.]+") do
		table.insert(out, parseNumber(word))
	end
	return out
end

local function parseDefault(kind, category, text)
	if category == "E" then
		local items = API.enums[kind]
		return if items and items[text] then Enum[kind][text] else nil
	elseif kind == "bool" then
		return text == "true"
	elseif kind == "string" or kind == "ContentId" then
		return text
	elseif kind == "float" or kind == "double" or kind == "int" or kind == "int64" then
		return parseNumber(text)
	end
	local n = numbers(text)
	if kind == "Vector3" then
		return V3.new(n[1], n[2], n[3])
	elseif kind == "Vector2" then
		return V2.new(n[1], n[2])
	elseif kind == "UDim" then
		return UDim.new(n[1], n[2])
	elseif kind == "UDim2" then
		return UDim2.new(n[1], n[2], n[3], n[4])
	elseif kind == "Color3" then
		return C3.new(n[1], n[2], n[3])
	elseif kind == "CFrame" then
		return CF.new(table.unpack(n))
	elseif kind == "NumberRange" then
		return roblox.NumberRange.new(n[1], n[2])
	elseif kind == "Rect" then
		return roblox.Rect.new(n[1], n[2], n[3], n[4])
	elseif kind == "NumberSequence" then
		local keys = {}
		for i = 1, #n - 2, 3 do
			table.insert(keys, roblox.NumberSequenceKeypoint.new(n[i], n[i + 1], n[i + 2]))
		end
		return roblox.NumberSequence.new(keys)
	elseif kind == "ColorSequence" then
		local keys = {}
		for i = 1, #n - 4, 5 do
			table.insert(keys, roblox.ColorSequenceKeypoint.new(n[i], C3.new(n[i + 1], n[i + 2], n[i + 3])))
		end
		return roblox.ColorSequence.new(keys)
	end
	return nil
end

-- Roblox's API file has no defaults for classes that cannot be created, so here they are.
local GREY = C3.fromRGB(163, 162, 165)
local DEFAULTS = {
	GuiObject = {
		Active = false, AnchorPoint = V2.new(0, 0), AutomaticSize = Enum.AutomaticSize.None, BackgroundColor3 = GREY, BackgroundTransparency = 0,
		BorderSizePixel = 1, ClipsDescendants = false, Interactable = true, LayoutOrder = 0, Position = UDim2.new(0, 0, 0, 0), Rotation = 0,
		Size = UDim2.new(0, 0, 0, 0), Visible = true, ZIndex = 1,
	},
	GuiButton = { Active = true, AutoButtonColor = true, Modal = false, Selectable = true },
	TextBox = { Active = true },
	ScrollingFrame = { Active = true, ClipsDescendants = true },
	CanvasGroup = { ClipsDescendants = true },
	LayerCollector = { Enabled = true, ResetOnSpawn = true, ZIndexBehavior = Enum.ZIndexBehavior.Global },
	UIGridStyleLayout = {
		FillDirection = Enum.FillDirection.Horizontal, HorizontalAlignment = Enum.HorizontalAlignment.Left,
		VerticalAlignment = Enum.VerticalAlignment.Top, SortOrder = Enum.SortOrder.Name,
	},
	UIListLayout = { FillDirection = Enum.FillDirection.Vertical },
	BasePart = {
		Anchored = false, CanCollide = true, CanQuery = true, CanTouch = true, CastShadow = true, Color = GREY, Material = Enum.Material.Plastic,
		Reflectance = 0, Size = V3.new(4, 1.2, 2), Transparency = 0, LocalTransparencyModifier = 0, Massless = false,
	},
	Light = { Brightness = 1, Color = C3.new(1, 1, 1), Enabled = true, Shadows = false },
	PostEffect = { Enabled = true },
}

local classes = {}
local function classOf(name)
	local class = classes[name]
	if class then
		return class
	end
	local raw = API.classes[name]
	if not raw then
		return nil
	end
	local up = if API.classes[raw.super] then classOf(raw.super) else nil
	class = {
		name = name,
		make = raw.make,
		isA = if up then table.clone(up.isA) else { Object = true },
		props = if up then table.clone(up.props) else {},
		methods = if up then table.clone(up.methods) else {},
		events = if up then table.clone(up.events) else {},
		callbacks = if up then table.clone(up.callbacks) else {},
		impl = {},
		up = up,
	}
	class.isA[name] = true
	for key, info in raw.p do
		class.props[key] = {
			name = key, kind = info[1], category = info[2],
			readOnly = string.find(info[3], "r") ~= nil, old = string.find(info[3], "d") ~= nil,
			default = if info[4] then parseDefault(info[1], info[2], info[4]) else nil,
		}
	end
	for key, value in DEFAULTS[name] or {} do
		local info = table.clone(class.props[key])
		info.default = value
		class.props[key] = info
	end
	for key, flags in raw.m do
		class.methods[key] = flags
	end
	for _, key in raw.e do
		class.events[key] = true
	end
	for _, key in raw.c do
		class.callbacks[key] = true
	end
	classes[name] = class
	return class
end

local METHODS = {} -- class name -> method name -> function
local GETTERS = {} -- class name -> property -> function
local SETTERS = {}

local function lookup(where, class, key)
	while class do
		local set = where[class.name]
		if set and set[key] then
			return set[key]
		end
		class = class.up
	end
	return nil
end

local InstanceMeta = { __type = "Instance" }

local function data(inst)
	return rawget(inst, "_d")
end

local function typeofValue(v)
	local meta = if type(v) == "table" then getmetatable(v) else nil
	if type(meta) == "table" then
		if meta == EnumItemMeta then
			return "EnumItem"
		elseif meta.__type then
			return meta.__type
		end
	end
	return typeof(v)
end
Engine.typeof = typeofValue

local GOOD = {
	float = "number", double = "number", int = "number", int64 = "number", bool = "boolean", User = "number",
}

local function checkType(class, info, value)
	local kind, got = info.kind, typeofValue(value)
	local ok
	if info.category == "E" then
		ok = got == "EnumItem" and value.EnumTypeName == kind
	elseif info.category == "C" then
		ok = value == nil or (got == "Instance" and data(value).class.isA[kind])
	elseif kind == "string" then
		ok = got == "string" or got == "number"
	elseif kind == "ContentId" or kind == "Content" then
		ok = got == "string"
	elseif GOOD[kind] then
		ok = got == GOOD[kind] and (got ~= "number" or value == value)
	elseif kind == "PhysicalProperties" then
		ok = value == nil or got == kind
	else
		ok = got == kind
	end
	if not ok then
		error(`{class.name}.{info.name} needs {kind}, got {got} ({tostring(value)})`, 3)
	end
end

local fireChanged, onSet, onParent, onDestroy

local function signalOf(inst, key)
	local d = data(inst)
	local signal = d.signals[key]
	if not signal then
		signal = newSignal(key)
		d.signals[key] = signal
	end
	return signal
end
local function fire(inst, key, ...)
	local signal = data(inst).signals[key]
	if signal then
		signal:_fire(...)
	end
end
Engine.fire = fire

InstanceMeta.__index = function(self, key)
	local d = rawget(self, "_d")
	local value = d.props[key]
	if value ~= nil then
		return value
	end
	local class = d.class
	local info = class.props[key]
	if info then
		local get = lookup(GETTERS, class, key)
		if get then
			return get(self, d)
		end
		if key == "Parent" then
			return d.parent
		elseif key == "Name" then
			return d.name
		elseif key == "ClassName" then
			return class.name
		end
		return info.default
	end
	if class.methods[key] then
		local method = lookup(METHODS, class, key)
		if not method then
			error(`the test engine has no {class.name}:{key}()`, 2)
		end
		return method
	end
	if class.events[key] or key == "Changed" then
		return signalOf(self, key)
	end
	if class.callbacks[key] then
		return d.callbacks[key]
	end
	for _, child in d.children do
		if data(child).name == key then
			return child
		end
	end
	error(`{key} is not a valid member of {class.name} "{d.name}"`, 2)
end

local function setParent(inst, parent)
	local d = data(inst)
	if d.dead then
		error(`The Parent property of {d.name} is locked`, 3)
	end
	if d.parent == parent then
		return
	end
	if parent == inst or (parent and typeofValue(parent) ~= "Instance") then
		error("Attempt to set Parent to something that cannot be a parent", 3)
	end
	local old = d.parent
	if old then
		local list = data(old).children
		local i = table.find(list, inst)
		if i then
			table.remove(list, i)
		end
		d.parent = nil
		fire(old, "ChildRemoved", inst)
	end
	d.parent = parent
	if parent then
		table.insert(data(parent).children, inst)
		fire(parent, "ChildAdded", inst)
		local up = parent
		while up do
			fire(up, "DescendantAdded", inst)
			up = data(up).parent
		end
	end
	fire(inst, "AncestryChanged", inst, parent)
	fireChanged(inst, "Parent")
	onParent(inst, old)
end

fireChanged = function(inst, key)
	local d = data(inst)
	local signal = d.signals["$" .. key]
	if signal then
		signal:_fire()
	end
	if d.signals.Changed then
		if d.class.isA.ValueBase then
			-- values tell what they are now, and only when it changes
			if key == "Value" then
				d.signals.Changed:_fire(inst.Value)
			end
		else
			d.signals.Changed:_fire(key)
		end
	end
end

Engine.sets = 0
local function setProperty(inst, key, value, force)
	Engine.sets += 1
	local d = data(inst)
	local class = d.class
	local info = class.props[key]
	if info.readOnly and not force then
		error(`Unable to assign property {key}. Property is read only`, 3)
	end
	if key == "Parent" then
		return setParent(inst, value)
	end
	if not force then
		if info.old and not (key == "Font") then
			table.insert(Engine.warnings, `deprecated: {class.name}.{key}`)
		end
		checkType(class, info, value)
	end
	if key == "Name" then
		d.name = tostring(value)
	else
		if info.kind == "int" then
			value = math.floor(value)
		end
		local set = lookup(SETTERS, class, key)
		if set then
			if set(inst, d, value) then
				fireChanged(inst, key)
				return onSet(inst, key, value)
			end
		end
		if d.props[key] == value and value ~= nil then
			return
		end
		d.props[key] = value
	end
	fireChanged(inst, key)
	onSet(inst, key, value)
end
Engine.set = function(inst, key, value)
	setProperty(inst, key, value, true)
end

InstanceMeta.__newindex = function(self, key, value)
	local d = rawget(self, "_d")
	local class = d.class
	if class.props[key] then
		setProperty(self, key, value)
	elseif class.callbacks[key] then
		d.callbacks[key] = value
	else
		error(`{key} is not a valid member of {class.name} "{d.name}"`, 2)
	end
end
InstanceMeta.__tostring = function(self)
	return data(self).name
end

Engine.count = 0
local function make(className, realm)
	local class = classOf(className)
	assert(class, `class {className} is not in the test API file`)
	Engine.count += 1
	return setmetatable({
		_d = {
			class = class, name = className, props = {}, children = {}, parent = nil, signals = {}, callbacks = {},
			attributes = {}, tags = {}, realm = realm,
		},
	}, InstanceMeta)
end
Engine.make = make
Engine.data = data

-- Instance methods ---------------------------------------------------------------------------

local I = {}
METHODS.Instance = I
METHODS.Object = I
function I:IsA(name)
	return data(self).class.isA[name] == true
end
function I:GetChildren()
	return table.clone(data(self).children)
end
function I:GetDescendants()
	local out = {}
	local function walk(inst)
		for _, child in data(inst).children do
			table.insert(out, child)
			walk(child)
		end
	end
	walk(self)
	return out
end
function I:FindFirstChild(name, deep)
	assert(type(name) == "string", "FindFirstChild needs a name")
	for _, child in data(self).children do
		if data(child).name == name then
			return child
		end
	end
	if deep then
		for _, child in data(self).children do
			local found = I.FindFirstChild(child, name, true)
			if found then
				return found
			end
		end
	end
	return nil
end
function I:FindFirstChildOfClass(name)
	for _, child in data(self).children do
		if data(child).class.name == name then
			return child
		end
	end
	return nil
end
function I:FindFirstChildWhichIsA(name, deep)
	for _, child in data(self).children do
		if data(child).class.isA[name] then
			return child
		end
	end
	if deep then
		for _, child in data(self).children do
			local found = I.FindFirstChildWhichIsA(child, name, true)
			if found then
				return found
			end
		end
	end
	return nil
end
function I:FindFirstAncestorOfClass(name)
	local up = data(self).parent
	while up and data(up).class.name ~= name do
		up = data(up).parent
	end
	return up
end
function I:FindFirstAncestorWhichIsA(name)
	local up = data(self).parent
	while up and not data(up).class.isA[name] do
		up = data(up).parent
	end
	return up
end
function I:FindFirstAncestor(name)
	local up = data(self).parent
	while up and data(up).name ~= name do
		up = data(up).parent
	end
	return up
end
function I:WaitForChild(name, timeout)
	local found = I.FindFirstChild(self, name)
	local waited = 0
	while not found do
		waited += task.wait(0.05)
		if timeout and waited >= timeout then
			return nil
		elseif waited > 30 then
			error(`Infinite yield possible on {I.GetFullName(self)}:WaitForChild("{name}")`, 2)
		end
		found = I.FindFirstChild(self, name)
	end
	return found
end
function I:IsDescendantOf(other)
	local up = data(self).parent
	while up do
		if up == other then
			return true
		end
		up = data(up).parent
	end
	return other == nil
end
function I:IsAncestorOf(other)
	return I.IsDescendantOf(other, self)
end
function I:GetFullName()
	local d = data(self)
	return if d.parent then I.GetFullName(d.parent) .. "." .. d.name else d.name
end
function I:Destroy()
	local d = data(self)
	if d.dead then
		return
	end
	fire(self, "Destroying")
	if d.parent then
		setParent(self, nil)
	end
	onDestroy(self)
	d.dead = true
	for _, child in table.clone(d.children) do
		I.Destroy(child)
	end
	for _, signal in d.signals do
		for _, connection in table.clone(signal._list) do
			if signal._name ~= "Destroying" then
				connection:Disconnect()
			end
		end
	end
	Engine.count -= 1
end
function I:ClearAllChildren()
	for _, child in table.clone(data(self).children) do
		I.Destroy(child)
	end
end
function I:Clone()
	local map = {}
	local function copy(inst)
		local d = data(inst)
		local new = make(d.class.name, d.realm)
		local n = data(new)
		n.name = d.name
		n.props = table.clone(d.props)
		n.attributes = table.clone(d.attributes)
		n.tags = table.clone(d.tags)
		n.cf, n.pivot = d.cf, d.pivot
		map[inst] = new
		for _, child in d.children do
			local c = copy(child)
			data(c).parent = new
			table.insert(n.children, c)
		end
		return new
	end
	local result = copy(self)
	-- references inside the copy point at the copies
	for _, new in map do
		for key, value in data(new).props do
			if type(value) == "table" and map[value] then
				data(new).props[key] = map[value]
			end
		end
	end
	return result
end
local ATTRIBUTES = {
	string = true, boolean = true, number = true, Vector3 = true, Vector2 = true, Color3 = true, UDim2 = true, CFrame = true,
}
function I:SetAttribute(name, value)
	if value ~= nil and not ATTRIBUTES[typeofValue(value)] then
		error(`{typeofValue(value)} is not a supported attribute type`, 2)
	end
	local d = data(self)
	if d.attributes[name] == value then
		return
	end
	d.attributes[name] = value
	fire(self, "AttributeChanged", name)
	fire(self, "@" .. name)
	onSet(self, "@" .. name, value)
end
function I:GetAttribute(name)
	return data(self).attributes[name]
end
function I:GetAttributes()
	return table.clone(data(self).attributes)
end
function I:GetPropertyChangedSignal(name)
	assert(data(self).class.props[name], `{name} is not a property of {data(self).class.name}`)
	return signalOf(self, "$" .. name)
end
function I:GetAttributeChangedSignal(name)
	return signalOf(self, "@" .. name)
end
function I:AddTag(tag)
	data(self).tags[tag] = true
end
function I:HasTag(tag)
	return data(self).tags[tag] == true
end
function I:RemoveTag(tag)
	data(self).tags[tag] = nil
end

-- Parts ------------------------------------------------------------------------------------------

local IDENTITY = CF.new()
GETTERS.BasePart = {
	CFrame = function(_, d)
		return d.cf or IDENTITY
	end,
	Position = function(_, d)
		return (d.cf or IDENTITY).Position
	end,
	Orientation = function(_, d)
		local x, y, z = (d.cf or IDENTITY):ToOrientation()
		return V3.new(math.deg(x), math.deg(y), math.deg(z))
	end,
	AssemblyLinearVelocity = function(_, d)
		return d.velocity or V3.zero
	end,
	AssemblyMass = function(_, d)
		return 15
	end,
	Mass = function()
		return 15
	end,
}
SETTERS.BasePart = {
	CFrame = function(_, d, value)
		local p = value.Position
		if p.X ~= p.X or p.Y ~= p.Y or p.Z ~= p.Z then
			error("CFrame is not a number", 4)
		end
		d.cf = value
		return true
	end,
	Position = function(_, d, value)
		d.cf = (d.cf or IDENTITY).Rotation + value
		return true
	end,
	Orientation = function(_, d, value)
		d.cf = CF.new((d.cf or IDENTITY).Position)
			* CF.fromOrientation(math.rad(value.X), math.rad(value.Y), math.rad(value.Z))
		return true
	end,
	AssemblyLinearVelocity = function(_, d, value)
		d.velocity = value
		return true
	end,
	Size = function(_, d, value)
		if value.X <= 0 or value.Y <= 0 or value.Z <= 0 or value.X > 2048 or value.Y > 2048 or value.Z > 2048 then
			error(`part size {tostring(value)} is outside what Roblox allows`, 4)
		end
		return false
	end,
}
METHODS.PVInstance = {}
function METHODS.PVInstance:GetPivot()
	local d = data(self)
	if d.class.isA.BasePart then
		return d.cf or IDENTITY
	end
	local primary = d.props.PrimaryPart
	if primary then
		return data(primary).cf or IDENTITY
	end
	if d.pivot then
		return d.pivot
	end
	-- the middle of all parts
	local low, high
	for _, inst in I.GetDescendants(self) do
		if data(inst).class.isA.BasePart then
			local at = (data(inst).cf or IDENTITY).Position
			low, high = if low then low:Min(at) else at, if high then high:Max(at) else at
		end
	end
	return if low then CF.new((low + high) / 2) else IDENTITY
end
SETTERS.Model = {
	WorldPivot = function(_, d, value)
		d.pivot = value
		return true
	end,
}
GETTERS.Model = {
	WorldPivot = function(self)
		return METHODS.PVInstance.GetPivot(self)
	end,
}
function METHODS.PVInstance:PivotTo(cf)
	assert(typeofValue(cf) == "CFrame", "PivotTo needs a CFrame")
	local d = data(self)
	if d.class.isA.BasePart then
		self.CFrame = cf
		return
	end
	local move = cf * METHODS.PVInstance.GetPivot(self):Inverse()
	d.pivot = cf
	for _, inst in I.GetDescendants(self) do
		if data(inst).class.isA.BasePart then
			inst.CFrame = move * inst.CFrame
		end
	end
end
METHODS.Model = {
	GetScale = function(self)
		return data(self).scale or 1
	end,
	ScaleTo = function(self, scale)
		assert(scale > 0, "a scale must be above 0")
		local d = data(self)
		local change = scale / (d.scale or 1)
		d.scale = scale
		local pivot = METHODS.PVInstance.GetPivot(self)
		for _, inst in I.GetDescendants(self) do
			if data(inst).class.isA.BasePart then
				inst.Size *= change
				local offset = pivot:Inverse() * inst.CFrame
				inst.CFrame = pivot * CF.new(offset.Position * change) * offset.Rotation
			end
		end
	end,
	GetExtentsSize = function(self)
		local size = V3.new(1, 1, 1)
		for _, inst in I.GetDescendants(self) do
			if data(inst).class.isA.BasePart then
				size = size:Max(inst.Size)
			end
		end
		return size
	end,
}
local function worldOf(attachment)
	local d = data(attachment)
	local own = d.props.CFrame or IDENTITY
	local parent = d.parent
	if parent and data(parent).class.isA.BasePart then
		return (data(parent).cf or IDENTITY) * own
	end
	return own
end
Engine.attachmentCFrame = worldOf
GETTERS.Attachment = {
	WorldCFrame = function(self)
		return worldOf(self)
	end,
	WorldPosition = function(self)
		return worldOf(self).Position
	end,
	Position = function(_, d)
		return (d.props.CFrame or IDENTITY).Position
	end,
}
SETTERS.Attachment = {
	Position = function(_, d, value)
		d.props.CFrame = (d.props.CFrame or IDENTITY).Rotation + value
		return true
	end,
	WorldPosition = function(self, d, value)
		local parent = d.parent
		local base = if parent then data(parent).cf or IDENTITY else IDENTITY
		d.props.CFrame = (d.props.CFrame or IDENTITY).Rotation + base:PointToObjectSpace(value)
		return true
	end,
	WorldCFrame = function(self, d, value)
		local parent = d.parent
		local base = if parent then data(parent).cf or IDENTITY else IDENTITY
		d.props.CFrame = base:ToObjectSpace(value)
		return true
	end,
}
METHODS.ParticleEmitter = {
	Emit = function(self, n)
		assert(n == nil or type(n) == "number", "Emit needs a number")
		-- remembered for pictures
		local d = data(self)
		d.bursts = d.bursts or {}
		local parent = d.parent
		local base = if not parent then IDENTITY elseif data(parent).class.isA.Attachment then worldOf(parent) else data(parent).cf or IDENTITY
		table.insert(d.bursts, { Engine.now, n or 16, base })
		if #d.bursts > 20 then
			table.remove(d.bursts, 1)
		end
	end,
	Clear = function() end,
}
METHODS.Beam = { SetTextureOffset = function() end }
METHODS.Trail = { Clear = function() end }

-- Camera ----------------------------------------------------------------------------------------------

METHODS.Camera = {}
local function halfTan(camera)
	return math.tan(math.rad(camera.FieldOfView) / 2)
end
function METHODS.Camera:ViewportPointToRay(x, y, depth)
	local size = self.ViewportSize
	local t = halfTan(self)
	local dx = (x / size.X * 2 - 1) * t * size.X / size.Y
	local dy = (1 - y / size.Y * 2) * t
	local cf = self.CFrame
	local dir = cf:VectorToWorldSpace(V3.new(dx, dy, -1)).Unit
	return { Origin = cf.Position + dir * (depth or 0), Direction = dir }
end
METHODS.Camera.ScreenPointToRay = function(self, x, y, depth)
	return METHODS.Camera.ViewportPointToRay(self, x, y + 58, depth)
end
function METHODS.Camera:WorldToViewportPoint(point)
	local size = self.ViewportSize
	local t = halfTan(self)
	local p = self.CFrame:PointToObjectSpace(point)
	local z = -p.Z
	local x = (p.X / (math.max(z, 0.001) * t * size.X / size.Y) + 1) / 2 * size.X
	local y = (1 - p.Y / (math.max(z, 0.001) * t)) / 2 * size.Y
	return V3.new(x, y, z), z > 0 and x >= 0 and x <= size.X and y >= 0 and y <= size.Y
end
METHODS.Camera.WorldToScreenPoint = function(self, point)
	local v, on = METHODS.Camera.WorldToViewportPoint(self, point)
	return V3.new(v.X, v.Y - 58, v.Z), on
end

-- Gui: real sizes and positions, worked out when somebody asks for them (at most once a frame).

local solver = require("./layout").make(data)
Engine.solver = solver

local function screenOf(inst)
	local up = inst
	while up and not data(up).class.isA.LayerCollector do
		up = data(up).parent
	end
	return up
end

-- Lays out the screen an object is in. Returns the object's rectangle in pixels, or nil.
local function rectOf(inst, fresh)
	local gui = screenOf(inst)
	if not gui then
		return nil
	end
	local g = data(gui)
	if fresh or g.solvedAt ~= Engine.now then
		g.solvedAt = Engine.now
		local camera = g.realm and g.realm.camera
		local view = if camera then camera.ViewportSize else V2.new(1280, 720)
		if g.class.name == "ScreenGui" then
			local insets = (g.props.ScreenInsets or Enum.ScreenInsets.CoreUISafeInsets).Name
			local notch = if insets == "None" then 0 else (g.realm and g.realm.notch or 0)
			local top = if insets == "CoreUISafeInsets" and not g.props.IgnoreGuiInset then 58 else 0
			solver.run(gui, notch, top, view.X - notch * 2, view.Y - top)
		else
			local size = g.props.Size
			solver.run(gui, 0, 0, if size and typeofValue(size) == "UDim2" then size.X.Offset + size.X.Scale * 20 else 200, if size and typeofValue(size) == "UDim2" then size.Y.Offset + size.Y.Scale * 20 else 100)
		end
	end
	local d = data(inst)
	-- objects that are not shown keep no place
	local up = inst
	while up and up ~= gui do
		if data(up).props.Visible == false then
			return nil
		end
		up = data(up).parent
	end
	return d.rect
end
Engine.rect = function(inst)
	return rectOf(inst, true)
end

GETTERS.GuiBase2d = {
	AbsoluteSize = function(inst)
		local rect = rectOf(inst)
		return if rect then V2.new(rect.w, rect.h) else V2.new(0, 0)
	end,
	-- counted from below Roblox's top bar
	AbsolutePosition = function(inst)
		local rect = rectOf(inst)
		return if rect then V2.new(rect.x, rect.y - 58) else V2.new(0, 0)
	end,
}
GETTERS.ScrollingFrame = {
	AbsoluteCanvasSize = function(inst)
		local rect = rectOf(inst)
		return if rect then V2.new(rect.canvasW, rect.canvasH) else V2.new(0, 0)
	end,
	AbsoluteWindowSize = function(inst)
		local rect = rectOf(inst)
		return if rect then V2.new(rect.windowW, rect.h) else V2.new(0, 0)
	end,
}
GETTERS.TextLabel = {
	TextBounds = function(inst)
		local rect = rectOf(inst)
		return if rect and rect.text then V2.new(rect.text.w, rect.text.h) else V2.new(0, 0)
	end,
	TextFits = function(inst)
		local rect = rectOf(inst)
		return not rect or not rect.text or (rect.text.w <= rect.text.rw + 1 and rect.text.h <= rect.text.rh + 1)
	end,
}
GETTERS.TextButton = GETTERS.TextLabel
GETTERS.TextBox = GETTERS.TextLabel

-- Every button that is not hidden, with its place. Buttons that are scrolled out of view count too.
function Engine.buttons(client)
	local list = {}
	local function search(inst)
		for _, child in data(inst).children do
			local c = data(child)
			if c.class.isA.GuiObject and child.Visible then
				if c.class.isA.GuiButton and child.Interactable ~= false then
					list[child] = c.rect
				end
				search(child)
			end
		end
	end
	for _, gui in client.localPlayer:FindFirstChild("PlayerGui"):GetChildren() do
		if data(gui).class.name == "ScreenGui" and gui.Enabled then
			rectOf(gui, true)
			search(gui)
		end
	end
	return list
end

-- scrolls the list around an object until it can be seen
function Engine.reveal(inst)
	local scroller = inst:FindFirstAncestorWhichIsA("ScrollingFrame")
	if scroller then
		local r, s = Engine.rect(inst), Engine.rect(scroller)
		local at = scroller.CanvasPosition
		local dx, dy = 0, 0
		if r.y + r.h > s.y + s.h then dy = r.y + r.h - s.y - s.h + 6 elseif r.y < s.y then dy = r.y - s.y - 6 end
		if r.x + r.w > s.x + s.w then dx = r.x + r.w - s.x - s.w + 6 elseif r.x < s.x then dx = r.x - s.x - 6 end
		if dx ~= 0 or dy ~= 0 then
			scroller.CanvasPosition = V2.new(math.max(0, at.X + dx), math.max(0, at.Y + dy))
		end
	end
end

-- The object a click at this place on the screen reaches: the one on top that takes input.
function Engine.guiAt(client, x, y)
	local screens = {}
	for i, gui in client.localPlayer:FindFirstChild("PlayerGui"):GetChildren() do
		if data(gui).class.name == "ScreenGui" and gui.Enabled then
			rectOf(gui, true)
			table.insert(screens, { gui, gui.DisplayOrder, i })
		end
	end
	table.sort(screens, function(a, b)
		return if a[2] == b[2] then a[3] > b[3] else a[2] > b[2]
	end)
	local function search(inst, clip)
		local d = data(inst)
		local rows = {}
		for i, child in d.children do
			local c = data(child)
			if c.class.isA.GuiObject and child.Visible and child.Interactable ~= false then
				table.insert(rows, { child, child.ZIndex, i })
			end
		end
		table.sort(rows, function(a, b)
			return if a[2] == b[2] then a[3] > b[3] else a[2] > b[2]
		end)
		for _, row in rows do
			local child = row[1]
			local r = data(child).rect
			local inner = clip
			if child.ClipsDescendants then
				inner = { math.max(clip[1], r.x), math.max(clip[2], r.y), math.min(clip[3], r.x + r.w), math.min(clip[4], r.y + r.h) }
			end
			local hit = search(child, inner)
			if hit then
				return hit
			end
			local inside = x >= math.max(clip[1], r.x) and x <= math.min(clip[3], r.x + r.w) and y >= math.max(clip[2], r.y) and y <= math.min(clip[4], r.y + r.h)
			if inside and (data(child).class.isA.GuiButton or child.Active or data(child).class.isA.TextBox) then
				return child
			end
		end
		return nil
	end
	for _, row in screens do
		local gui = row[1]
		local hit = search(gui, { 0, 0, 99999, 99999 })
		if hit then
			return hit
		end
	end
	return nil
end

METHODS.GuiObject = {
	TweenPosition = function()
		error("use TweenService")
	end,
}
METHODS.TextBox = {
	CaptureFocus = function(self)
		fire(self, "Focused")
	end,
	ReleaseFocus = function(self, enter)
		fire(self, "FocusLost", enter == true, nil)
	end,
	IsFocused = function()
		return false
	end,
}

-- Sending data -----------------------------------------------------------------------------------------------
-- Roblox loses data in tables that mix lists and names, or lists with holes. Here that is an error.

local PLAIN = { string = true, number = true, boolean = true, ["nil"] = true, buffer = true }
local function checkTable(t, path)
	if getmetatable(t) then
		error(`{path}: tables with metatables cannot be sent`)
	end
	local count, max, names = 0, 0, false
	for key in t do
		if type(key) == "number" then
			if key % 1 ~= 0 or key < 1 then
				error(`{path}: key {key} is lost when sent`)
			end
			count += 1
			max = math.max(max, key)
		elseif type(key) == "string" then
			names = true
		else
			error(`{path}: a {type(key)} key cannot be sent`)
		end
	end
	if names and count > 0 then
		error(`{path}: mixes a list with named fields, which loses data`)
	elseif max ~= count then
		error(`{path}: a list with holes ({count} of {max}) loses data`)
	end
end
-- mapInstance turns an instance of one side into the matching one on the other side
local function copyForSending(value, path, mapInstance, saving)
	local kind = typeofValue(value)
	if PLAIN[kind] then
		if saving and kind == "number" and (value ~= value or math.abs(value) == math.huge) then
			error(`{path}: {value} cannot be saved`)
		end
		return value
	elseif kind == "table" then
		checkTable(value, path)
		local out = {}
		for key, v in value do
			out[key] = copyForSending(v, `{path}.{key}`, mapInstance, saving)
		end
		return out
	elseif saving then
		error(`{path}: a {kind} cannot be saved`)
	elseif kind == "Instance" then
		return mapInstance(value)
	elseif kind == "function" or kind == "thread" then
		error(`{path}: a {kind} cannot be sent`)
	end
	return value
end
Engine.copyForSending = copyForSending

-- rough size of a message in bytes, to keep an eye on traffic
local function weigh(value)
	local kind = typeofValue(value)
	if kind == "table" then
		local n = 2
		for key, v in value do
			n += weigh(v) + (if type(key) == "string" then #key + 1 else 0)
		end
		return n
	elseif kind == "string" then
		return #value + 2
	elseif kind == "boolean" or kind == "nil" then
		return 1
	end
	return 9
end

-- Realms: one server or one client ---------------------------------------------------------------------------

-- all scripts are read before anything runs: reading a file would pause the calling thread
local modules = {}
local function readAll(folder)
	for _, name in fs.readDir(folder) do
		local path = `{folder}/{name}`
		if fs.isDir(path) then
			readAll(path)
		elseif string.match(name, "%.luau$") then
			modules[path] = fs.readFile(path)
		end
	end
end
readAll("src")
function Engine.source(path)
	return modules[path] or error(`there is no module {path}`)
end

local function newRealm(kind, server)
	local realm = { kind = kind, server = server, cache = {}, services = {} }
	local game = make("DataModel", realm)
	data(game).name = "Game"
	realm.game = game

	function realm.service(name)
		local service = realm.services[name]
		if not service then
			if not API.classes[name] then
				error(`{name} is not a valid Service name`, 3)
			end
			service = make(name, realm)
			realm.services[name] = service
			data(service).parent = game
			table.insert(data(game).children, service)
		end
		return service
	end

	local env = {
		game = game, workspace = realm.service("Workspace"), Enum = Enum, task = task,
		Vector3 = V3, Vector2 = V2, CFrame = CF, Color3 = C3, UDim = UDim, UDim2 = UDim2, Rect = roblox.Rect,
		NumberRange = roblox.NumberRange, NumberSequence = roblox.NumberSequence,
		NumberSequenceKeypoint = roblox.NumberSequenceKeypoint, ColorSequence = roblox.ColorSequence,
		ColorSequenceKeypoint = roblox.ColorSequenceKeypoint, PhysicalProperties = roblox.PhysicalProperties,
		BrickColor = roblox.BrickColor, TweenInfo = TweenInfo, Font = Font, RaycastParams = RaycastParams, Random = Random,
		Content = {
			fromUri = function(uri)
				assert(type(uri) == "string", "string expected")
				return { Uri = uri }
			end,
		},
		DateTime = {
			fromUnixTimestamp = function(seconds)
				return {
					UnixTimestamp = seconds,
					ToIsoDate = function()
						return os.date("!%Y-%m-%dT%H:%M:%SZ", seconds)
					end,
				}
			end,
		},
		typeof = typeofValue,
		Instance = {
			new = function(name, parent)
				local class = classOf(name)
				if not class or not class.make then
					error(`Unable to create an Instance of type "{name}"`, 2)
				end
				local inst = make(name, realm)
				if parent then
					inst.Parent = parent
				end
				return inst
			end,
		},
		os = {
			time = function()
				return math.floor(START + Engine.now + (realm.offset or 0))
			end,
			clock = function()
				return Engine.now
			end,
			date = os.date,
			difftime = os.difftime,
		},
		time = function()
			return Engine.now
		end,
		warn = function(...)
			local words = {}
			for _, v in { ... } do
				table.insert(words, tostring(v))
			end
			local text = table.concat(words, " ")
			table.insert(Engine.warnings, text)
			if not Engine.quiet then
				print("WARN " .. text)
			end
		end,
		print = print,
	}
	env._G = {}
	realm.env = env

	local function resolve(from, name)
		local path
		if string.sub(name, 1, 6) == "@game/" then
			path = "src/" .. string.sub(name, 7)
		else
			local dir = string.match(from, "^(.*)/[^/]*$")
			while true do
				if string.sub(name, 1, 2) == "./" then
					name = string.sub(name, 3)
				elseif string.sub(name, 1, 3) == "../" then
					name = string.sub(name, 4)
					dir = string.match(dir, "^(.*)/[^/]*$")
				else
					break
				end
			end
			path = `{dir}/{name}`
		end
		return path .. ".luau"
	end

	function realm.load(path, scriptInstance)
		local chunkEnv = table.clone(env)
		chunkEnv.script = scriptInstance
		chunkEnv.require = function(name)
			return realm.require(resolve(path, name))
		end
		local f = luau.load(Engine.source(path), { debugName = path, environment = chunkEnv, codegenEnabled = true })
		return f
	end
	function realm.require(path)
		local found = realm.cache[path]
		if found == nil then
			realm.cache[path] = "loading"
			found = realm.load(path)()
			assert(found ~= nil, `{path} did not return anything`)
			realm.cache[path] = found
		end
		if found == "loading" then
			error(`{path} is required in a circle`, 3)
		end
		return found
	end
	return realm
end

-- Copying the server's world to clients -------------------------------------------------------------------------

local SHARED = { Workspace = true, Players = true, ReplicatedStorage = true, Lighting = true }

local function rootOf(inst)
	local top = inst
	while data(top).parent do
		if data(data(top).parent).class.name == "DataModel" then
			return top
		end
		top = data(top).parent
	end
	return nil
end

local function mirror(client, inst)
	local map = client.map
	local d = data(inst)
	local twin = map[inst]
	if not twin then
		twin = make(d.class.name, client)
		map[inst] = twin
		client.back[twin] = inst
		local t = data(twin)
		t.name = d.name
		t.cf = d.cf
		t.attributes = table.clone(d.attributes)
		for key, value in d.props do
			if type(value) == "table" and getmetatable(value) == InstanceMeta then
				value = map[value]
			end
			t.props[key] = value
		end
	end
	local parent = map[d.parent]
	if parent and data(twin).parent ~= parent then
		setParent(twin, parent)
	end
	for _, child in d.children do
		mirror(client, child)
	end
	-- references to its own children, which did not exist a moment ago
	for key, value in d.props do
		if type(value) == "table" and getmetatable(value) == InstanceMeta and data(twin).props[key] == nil then
			data(twin).props[key] = map[value]
		end
	end
	return twin
end

onParent = function(inst, old)
	local realm = data(inst).realm
	if not realm or realm.kind ~= "server" then
		return
	end
	local top = rootOf(inst)
	local shared = top and SHARED[data(top).class.name]
	for _, client in realm.clients do
		if shared then
			if client.map[data(inst).parent] then
				mirror(client, inst)
			end
		elseif client.map[inst] then
			local twin = client.map[inst]
			client.map[inst] = nil
			if not data(twin).dead then
				I.Destroy(twin)
			end
		end
	end
end
onSet = function(inst, key, value)
	local realm = data(inst).realm
	if not realm or realm.kind ~= "server" then
		return
	end
	for _, client in realm.clients do
		local twin = client.map[inst]
		if twin and not data(twin).dead then
			if string.sub(key, 1, 1) == "@" then
				I.SetAttribute(twin, string.sub(key, 2), value)
			else
				-- every client has its own copy of the object
				local own = if typeofValue(value) == "Instance" then client.map[value] else value
				setProperty(twin, key, own, true)
				if key == "Character" and own then
					fire(twin, "CharacterAdded", own)
				end
			end
		end
	end
end
onDestroy = function(inst)
	local realm = data(inst).realm
	if realm and realm.kind == "server" then
		for _, client in realm.clients do
			client.map[inst] = nil
		end
	end
end

-- Services ----------------------------------------------------------------------------------------------------------

METHODS.DataModel = {
	GetService = function(self, name)
		return data(self).realm.service(name)
	end,
	FindService = function(self, name)
		return data(self).realm.service(name)
	end,
	IsLoaded = function()
		return true
	end,
	BindToClose = function(self, f)
		table.insert(data(self).realm.onClose, f)
	end,
}
METHODS.RunService = {
	IsStudio = function(self)
		return data(self).realm.studio == true
	end,
	IsServer = function(self)
		return data(self).realm.kind == "server"
	end,
	IsClient = function(self)
		return data(self).realm.kind == "client"
	end,
	IsRunning = function()
		return true
	end,
	BindToRenderStep = function(self, name, priority, f)
		data(self).realm.bound[name] = { priority = priority, f = f }
	end,
	UnbindFromRenderStep = function(self, name)
		data(self).realm.bound[name] = nil
	end,
}
METHODS.Workspace = {
	GetServerTimeNow = function()
		return START + Engine.now
	end,
	BulkMoveTo = function(self, parts, cframes, mode)
		assert(#parts == #cframes, "BulkMoveTo needs as many parts as CFrames")
		for i, part in parts do
			local d = data(part)
			assert(d.class.isA.BasePart, "BulkMoveTo needs parts")
			d.cf = cframes[i]
		end
		Engine.moved = (Engine.moved or 0) + #parts
	end,
	Raycast = function(self, origin, direction, params)
		return nil
	end,
}
METHODS.WorldRoot = METHODS.Workspace
GETTERS.Workspace = {
	CurrentCamera = function(_, d)
		return d.realm.camera
	end,
	Terrain = function(_, d)
		if not d.realm.terrain then
			d.realm.terrain = make("Terrain", d.realm)
			data(d.realm.terrain).parent = d.realm.service("Workspace")
		end
		return d.realm.terrain
	end,
	DistributedGameTime = function()
		return Engine.now
	end,
}
METHODS.Players = {
	GetPlayers = function(self)
		local out = {}
		for _, child in data(self).children do
			if data(child).class.name == "Player" then
				table.insert(out, child)
			end
		end
		return out
	end,
	GetPlayerByUserId = function(self, id)
		for _, player in self:GetPlayers() do
			if player.UserId == id then
				return player
			end
		end
		return nil
	end,
	GetPlayerFromCharacter = function(self, character)
		for _, player in self:GetPlayers() do
			if player.Character == character then
				return player
			end
		end
		return nil
	end,
	GetUserThumbnailAsync = function(_, id)
		task.wait(0.1)
		return "rbxasset://textures/whiteCircle.png", true
	end,
}
METHODS.Player = {
	Kick = function(self, message)
		local realm = data(self).realm
		table.insert(realm.kicked, { player = self, message = message })
		realm:leave(self)
	end,
	IsFriendsWithAsync = function(self, id)
		task.wait(0.1)
		local realm = data(self).realm
		return realm.cloud.friends[`{math.min(self.UserId, id)}_{math.max(self.UserId, id)}`] == true
	end,
	IsInGroupAsync = function(self, id)
		task.wait(0.1)
		return true
	end,
	GetJoinData = function(self)
		return { ReferredByPlayerId = data(self).invitedBy or 0 }
	end,
	LoadCharacterAsync = function(self)
		local realm = data(self).realm
		assert(realm.kind == "server", "LoadCharacterAsync is for the server")
		task.wait(0.05)
		if self.Character then
			local old = self.Character
			setProperty(self, "Character", nil, true)
			old:Destroy()
		end
		local model = make("Model", realm)
		model.Name = self.Name
		local where = if self.RespawnLocation then self.RespawnLocation.CFrame * CF.new(0, 3, 0) else CF.new(0, 100, 0)
		for _, row in { { "HumanoidRootPart", V3.new(2, 2, 1), 0 }, { "Head", V3.new(1.2, 1.2, 1.2), 1.7 }, { "Torso", V3.new(2, 2, 1), 0 } } do
			local part = make("Part", realm)
			part.Name = row[1]
			part.Size = row[2]
			part.CFrame = where * CF.new(0, row[3], 0)
			part.Parent = model
		end
		model.PrimaryPart = model.HumanoidRootPart
		local humanoid = make("Humanoid", realm)
		humanoid.Parent = model
		model.Parent = realm.service("Workspace")
		setProperty(self, "Character", model, true)
		fire(self, "CharacterAdded", model)
		task.wait(0.05)
	end,
	GetNetworkPing = function()
		return 0.08
	end,
}
METHODS.Humanoid = {
	ChangeState = function() end,
	GetState = function()
		return Enum.HumanoidStateType.Running
	end,
	MoveTo = function() end,
	Move = function() end,
	SetStateEnabled = function() end,
}

local LATENCY = 0.05

METHODS.RemoteEvent = {
	FireClient = function(self, player, ...)
		local realm = data(self).realm
		assert(realm.kind == "server", "FireClient is for the server")
		local client = realm.clientOf[player]
		if not client then
			return
		end
		local args = table.pack(...)
		for i = 1, args.n do
			args[i] = copyForSending(args[i], `{self.Name}({i})`, function(inst)
				return client.map[inst]
			end)
			realm.bytes += weigh(args[i])
		end
		local twin = client.map[self]
		task.delay(LATENCY, function()
			if not client.gone then
				fire(twin, "OnClientEvent", table.unpack(args, 1, args.n))
			end
		end)
	end,
	FireAllClients = function(self, ...)
		for player in data(self).realm.clientOf do
			METHODS.RemoteEvent.FireClient(self, player, ...)
		end
	end,
	FireServer = function(self, ...)
		local client = data(self).realm
		assert(client.kind == "client", "FireServer is for clients")
		local args = table.pack(...)
		for i = 1, args.n do
			args[i] = copyForSending(args[i], `{self.Name}({i})`, function(inst)
				return client.back[inst]
			end)
		end
		task.delay(LATENCY, function()
			fire(client.back[self], "OnServerEvent", client.player, table.unpack(args, 1, args.n))
		end)
	end,
}
METHODS.UnreliableRemoteEvent = METHODS.RemoteEvent
METHODS.RemoteFunction = {
	InvokeServer = function(self, ...)
		local client = data(self).realm
		assert(client.kind == "client", "InvokeServer is for clients")
		local args = table.pack(...)
		for i = 1, args.n do
			args[i] = copyForSending(args[i], `{self.Name}({i})`, function(inst)
				return client.back[inst]
			end)
		end
		task.wait(LATENCY)
		local callback = data(client.back[self]).callbacks.OnServerInvoke
		while not callback do
			task.wait(0.05)
			callback = data(client.back[self]).callbacks.OnServerInvoke
		end
		local out = table.pack(callback(client.player, table.unpack(args, 1, args.n)))
		for i = 1, out.n do
			out[i] = copyForSending(out[i], `{self.Name} result {i}`, function(inst)
				return client.map[inst]
			end)
			client.server.bytes += weigh(out[i])
		end
		task.wait(LATENCY)
		return table.unpack(out, 1, out.n)
	end,
}
METHODS.BindableEvent = {
	Fire = function(self, ...)
		fire(self, "Event", ...)
	end,
}

-- tweens
local function ease(info, t)
	local style, direction = info.EasingStyle.Name, info.EasingDirection.Name
	local function f(x)
		if style == "Linear" then
			return x
		elseif style == "Sine" then
			return 1 - math.cos(x * math.pi / 2)
		elseif style == "Back" then
			return x * x * (2.70158 * x - 1.70158)
		elseif style == "Elastic" then
			return if x == 0 or x == 1 then x else -(2 ^ (10 * x - 10)) * math.sin((x * 10 - 10.75) * 2 * math.pi / 3)
		elseif style == "Exponential" then
			return if x == 0 then 0 else 2 ^ (10 * x - 10)
		elseif style == "Cubic" then
			return x ^ 3
		elseif style == "Quart" then
			return x ^ 4
		elseif style == "Quint" then
			return x ^ 5
		elseif style == "Bounce" then
			return x * x
		end
		return x * x
	end
	if direction == "In" then
		return f(t)
	elseif direction == "Out" then
		return 1 - f(1 - t)
	end
	return if t < 0.5 then f(t * 2) / 2 else 1 - f(2 - t * 2) / 2
end
local function lerp(a, b, t)
	local kind = typeofValue(a)
	if kind == "number" then
		return a + (b - a) * t
	elseif kind == "UDim2" or kind == "Vector3" or kind == "CFrame" or kind == "Color3" or kind == "Vector2" then
		return if t >= 1 then b else a:Lerp(b, t)
	elseif kind == "UDim" then
		return UDim.new(a.Scale + (b.Scale - a.Scale) * t, a.Offset + (b.Offset - a.Offset) * t)
	end
	return if t >= 1 then b else a
end
METHODS.TweenService = {
	Create = function(self, inst, info, goals)
		assert(typeofValue(inst) == "Instance", "TweenService:Create needs an Instance")
		assert(typeofValue(info) == "TweenInfo", "TweenService:Create needs a TweenInfo")
		local class = data(inst).class
		for key, value in goals do
			local prop = class.props[key]
			assert(prop, `TweenService:Create no property named '{key}' for object '{inst.Name}' ({class.name})`)
			checkType(class, prop, value)
			assert(
				prop.category ~= "E" and prop.kind ~= "string" and prop.category ~= "C" and not string.find(prop.kind, "Sequence"),
				`{key} cannot be tweened`
			)
		end
		local tween = make("Tween", data(self).realm)
		local d = data(tween)
		d.target, d.info, d.goals = inst, info, goals
		d.props.Instance = inst
		return tween
	end,
	GetValue = function(_, alpha, style, direction)
		return ease({ EasingStyle = style, EasingDirection = direction }, alpha)
	end,
}
METHODS.TweenBase = {
	Play = function(self)
		local d = data(self)
		d.from = {}
		for key in d.goals do
			d.from[key] = d.target[key]
		end
		d.start = Engine.now + d.info.DelayTime
		-- a new tween of the same property replaces the old one
		for other in d.realm.tweens do
			local o = data(other)
			if other ~= self and o.target == d.target then
				for key in d.goals do
					if o.goals[key] ~= nil then
						d.realm.tweens[other] = nil
						fire(other, "Completed", Enum.PlaybackState.Cancelled)
						break
					end
				end
			end
		end
		d.realm.tweens[self] = true
	end,
	Cancel = function(self)
		data(self).realm.tweens[self] = nil
	end,
	Pause = function(self)
		data(self).realm.tweens[self] = nil
	end,
}
local function stepTweens(realm)
	for tween in table.clone(realm.tweens) do
		local d = data(tween)
		if data(d.target).dead then
			realm.tweens[tween] = nil
			continue
		end
		local length = math.max(d.info.Time, 0.001)
		local t = (Engine.now - d.start) / length
		if t < 0 then
			continue
		end
		local rounds = if d.info.RepeatCount < 0 then math.huge else d.info.RepeatCount + 1
		if d.info.Reverses then
			rounds *= 2
		end
		local finished = t >= rounds
		local at = if finished then 1 else t % 1
		if d.info.Reverses and (if finished then true else math.floor(t) % 2 == 1) then
			at = 1 - at
		end
		local alpha = ease(d.info, at)
		for key, goal in d.goals do
			setProperty(d.target, key, lerp(d.from[key], goal, alpha), true)
		end
		if finished then
			realm.tweens[tween] = nil
			fire(tween, "Completed", Enum.PlaybackState.Completed)
		end
	end
end

-- cloud services shared by all servers
local function wait(realm)
	task.wait(realm.cloud.delay)
	if realm.cloud.down then
		error("502: API Services rejected request with error. HTTP 502 (Bad Gateway)", 0)
	end
end
local function storeOf(realm, name)
	local store = realm.cloud.stores[name]
	if not store then
		store = {}
		realm.cloud.stores[name] = store
	end
	return store
end
METHODS.DataStoreService = {
	GetDataStore = function(self, name)
		assert(type(name) == "string" and #name <= 50, "bad data store name")
		local store = make("DataStore", data(self).realm)
		data(store).store = storeOf(data(self).realm, name)
		return store
	end,
	GetOrderedDataStore = function(self, name)
		assert(type(name) == "string" and #name <= 50, "bad data store name")
		local store = make("OrderedDataStore", data(self).realm)
		data(store).store = storeOf(data(self).realm, name)
		return store
	end,
}
METHODS.GlobalDataStore = {
	UpdateAsync = function(self, key, transform)
		wait(data(self).realm)
		local store = data(self).store
		local old = store[key]
		local co = coroutine.create(transform)
		local ok, new, ids = coroutine.resume(co, if old then serde.decode("json", old) else nil)
		assert(ok, new)
		assert(coroutine.status(co) == "dead", "the UpdateAsync function may not wait")
		if new == nil then
			return nil
		end
		assert(ids == nil or type(ids) == "table", "user ids must be a list")
		local text = serde.encode("json", copyForSending(new, `save[{key}]`, nil, true))
		assert(#text < 4194304, "save is too big")
		data(self).realm.cloud.biggest = math.max(data(self).realm.cloud.biggest, #text)
		store[key] = text
		return new
	end,
	GetAsync = function(self, key)
		wait(data(self).realm)
		local old = data(self).store[key]
		return if old then serde.decode("json", old) else nil
	end,
	SetAsync = function(self, key, value)
		wait(data(self).realm)
		if data(self).class.name == "OrderedDataStore" then
			assert(type(value) == "number" and value % 1 == 0 and value < 2 ^ 63, "ordered stores need whole numbers")
			data(self).store[key] = value
		else
			data(self).store[key] = serde.encode("json", copyForSending(value, `save[{key}]`, nil, true))
		end
	end,
}
METHODS.OrderedDataStore = {
	GetSortedAsync = function(self, ascending, size)
		wait(data(self).realm)
		local rows = {}
		for key, value in data(self).store do
			table.insert(rows, { key = key, value = value })
		end
		table.sort(rows, function(a, b)
			return if ascending then a.value < b.value else a.value > b.value
		end)
		while #rows > size do
			table.remove(rows)
		end
		local pages = make("DataStorePages", data(self).realm)
		data(pages).rows = rows
		return pages
	end,
}
METHODS.Pages = {
	GetCurrentPage = function(self)
		return data(self).rows
	end,
}
METHODS.MessagingService = {
	PublishAsync = function(self, topic, message)
		wait(data(self).realm)
		for _, handler in data(self).realm.cloud.topics[topic] or {} do
			task.delay(0.3, handler, { Data = copyForSending(message, topic), Sent = START + Engine.now })
		end
	end,
	SubscribeAsync = function(self, topic, handler)
		wait(data(self).realm)
		local topics = data(self).realm.cloud.topics
		topics[topic] = topics[topic] or {}
		table.insert(topics[topic], handler)
	end,
}
METHODS.UserService = {
	GetUserInfosByUserIdsAsync = function(self, ids)
		wait(data(self).realm)
		local out = {}
		for _, id in ids do
			table.insert(out, { Id = id, Username = `user{id}`, DisplayName = data(self).realm.cloud.names[id] or `User {id}`, HasVerifiedBadge = false })
		end
		return out
	end,
}
METHODS.BadgeService = {
	UserHasBadgeAsync = function(self, user, badge)
		wait(data(self).realm)
		return data(self).realm.cloud.badges[`{user}_{badge}`] == true
	end,
	AwardBadgeAsync = function(self, user, badge)
		wait(data(self).realm)
		data(self).realm.cloud.badges[`{user}_{badge}`] = true
		return true
	end,
}
METHODS.PolicyService = {
	GetPolicyInfoForPlayerAsync = function(self)
		wait(data(self).realm)
		return { AreAdsAllowed = true, ArePaidRandomItemsRestricted = false }
	end,
}
METHODS.MarketplaceService = {
	UserOwnsGamePassAsync = function(self, user, id)
		wait(data(self).realm)
		return data(self).realm.cloud.passes[`{user}_{id}`] == true
	end,
	GetProductInfoAsync = function(self, id, kind)
		task.wait(0.1)
		return { Name = `Product {id}`, PriceInRobux = 100 + id % 400, IsForSale = true, IconImageAssetId = 0 }
	end,
	PromptGamePassPurchase = function(self, player, id)
		table.insert(data(self).realm.prompts, { "pass", id })
	end,
	PromptProductPurchase = function(self, player, id)
		table.insert(data(self).realm.prompts, { "product", id })
	end,
	PromptRobloxSubscriptionPurchase = function(self, player)
		table.insert(data(self).realm.prompts, { "plus" })
	end,
}
METHODS.AdService = {
	GetAdAvailabilityNowAsync = function()
		task.wait(0.1)
		return { AdAvailabilityResult = Enum.AdAvailabilityResult.IsAvailable }
	end,
}
METHODS.AnalyticsService = {}
for _, name in { "LogOnboardingFunnelStepEvent", "LogEconomyEvent", "LogProgressionCompleteEvent", "LogCustomEvent" } do
	METHODS.AnalyticsService[name] = function(self, ...)
		table.insert(data(self).realm.cloud.analytics, { name, ... })
	end
end
METHODS.SocialService = {
	CanSendGameInviteAsync = function()
		task.wait(0.1)
		return true
	end,
	PromptGameInvite = function(self)
		table.insert(data(self).realm.prompts, { "invite" })
	end,
}
METHODS.HttpService = {
	JSONEncode = function(_, value)
		return serde.encode("json", value)
	end,
	JSONDecode = function(_, text)
		return serde.decode("json", text)
	end,
	GenerateGUID = function()
		return `{math.random(1e9)}-{math.random(1e9)}`
	end,
	UrlEncode = function(_, text)
		return (string.gsub(text, "[^%w%-_%.~]", function(c)
			return string.format("%%%02X", string.byte(c))
		end))
	end,
	GetSecret = function(self, name)
		return { secret = data(self).realm.cloud.secrets[name] or error(`Can't find secret with given key`, 2) }
	end,
	-- cloud.web(request) answers
	RequestAsync = function(self, request)
		local cloud = data(self).realm.cloud
		task.wait(0.1)
		table.insert(cloud.requests, request)
		local status, body = 200, {}
		if cloud.web then
			status, body = cloud.web(request)
		end
		return { Success = status < 300, StatusCode = status, Body = serde.encode("json", body), Headers = {} }
	end,
}

-- things only clients use
METHODS.UserInputService = {
	GetMouseLocation = function(self)
		return data(self).realm.mouse
	end,
	IsKeyDown = function(self, key)
		return data(self).realm.keys[key] == true
	end,
	IsMouseButtonPressed = function(self, button)
		return data(self).realm.keys[button] == true
	end,
	GetLastInputType = function(self)
		return data(self).realm.lastInput
	end,
	GetStringForKeyCode = function(_, key)
		return key.Name
	end,
	IsGamepadButtonDown = function()
		return false
	end,
	GetMouseDelta = function()
		return V2.new(0, 0)
	end,
	GetFocusedTextBox = function()
		return nil
	end,
	GetGamepadState = function(self)
		local list = {}
		for name, at in data(self).realm.sticks or {} do
			table.insert(list, { KeyCode = Enum.KeyCode[name], Position = V3.new(at.X, at.Y, 0) })
		end
		return list
	end,
	GetImageForKeyCode = function(_, key)
		local dpad = string.match(key.Name, "^DPad(%a+)$")
		local names = { ButtonL1 = "LB", ButtonR1 = "RB", ButtonL2 = "LT", ButtonR2 = "RT", ButtonL3 = "LS", ButtonR3 = "RS" }
		local button = names[key.Name] or string.match(key.Name, "^Button([ABXY])$")
		assert(dpad or button, `{key.Name} is not on a controller`)
		return `rbxasset://textures/ui/Controls/{if dpad then "dpad" .. dpad else "xbox" .. button}.png`
	end,
}
local function bind(self, name, on, priority, ...)
	local realm = data(self).realm
	realm.actions = realm.actions or {}
	assert(type(name) == "string" and type(on) == "function" and type(priority) == "number", "wrong arguments")
	local keys = {}
	for _, key in { ... } do
		keys[key] = true
	end
	realm.actions[name] = { on = on, priority = priority, keys = keys, order = os.clock() }
end
METHODS.ContextActionService = {
	BindAction = function(self, name, on, _, ...)
		bind(self, name, on, 2000, ...)
	end,
	BindActionAtPriority = function(self, name, on, _, priority, ...)
		bind(self, name, on, priority, ...)
	end,
	UnbindAction = function(self, name)
		local actions = data(self).realm.actions
		if actions then
			actions[name] = nil
		end
	end,
}
-- Gives an input to the bound actions. Returns whether one of them kept it for itself.
function Engine.act(client, state, input)
	local list = {}
	for name, action in client.actions or {} do
		if action.keys[input.KeyCode] then
			table.insert(list, { name = name, action = action })
		end
	end
	table.sort(list, function(a, b)
		return if a.action.priority == b.action.priority then a.action.order > b.action.order else a.action.priority > b.action.priority
	end)
	for _, row in list do
		local result = nil
		local thread = coroutine.create(function()
			result = row.action.on(row.name, state, input)
		end)
		local ok, why = coroutine.resume(thread)
		if not ok then
			table.insert(Engine.errors, why)
		elseif coroutine.status(thread) ~= "dead" then
			table.insert(Engine.errors, `the action {row.name} waited for something`)
		end
		if result ~= Enum.ContextActionResult.Pass then
			return true
		end
	end
	return false
end
METHODS.GuiService = {
	GetGuiInset = function()
		return V2.new(0, 58), V2.new(0, 0)
	end,
	IsTenFootInterface = function()
		return false
	end,
	-- the first button inside that can be seen
	Select = function(self, parent)
		assert(parent, "nothing to select in")
		for _, inst in parent:GetDescendants() do
			if inst:IsA("GuiButton") and inst.Selectable and Engine.rect(inst) then
				self.SelectedObject = inst
				return
			end
		end
	end,
}
METHODS.StarterGui = {
	SetCoreGuiEnabled = function() end,
	SetCore = function() end,
}
METHODS.SoundService = {
	PlayLocalSound = function() end,
}
METHODS.HapticEffect = {
	Play = function(self)
		data(self).realm.rumbles = (data(self).realm.rumbles or 0) + 1
	end,
	Stop = function() end,
}
METHODS.Sound = {
	Play = function(self)
		assert(self.SoundId ~= "", "a sound without an id")
		data(self).props.IsPlaying = true
		data(self).realm.sounds += 1
	end,
	Stop = function(self)
		data(self).props.IsPlaying = false
	end,
	Pause = function(self)
		data(self).props.IsPlaying = false
	end,
	Resume = function(self)
		data(self).props.IsPlaying = true
	end,
}
METHODS.ReplicatedFirst = {
	RemoveDefaultLoadingScreen = function() end,
}
METHODS.CaptureService = {
	CaptureScreenshot = function(self, on)
		local realm = data(self).realm
		task.delay(0.05, function()
			realm.pictures = (realm.pictures or 0) + 1
			on(`rbxtemp://{realm.pictures}`)
		end)
	end,
	PromptSaveCapturesToGallery = function(self, pictures, on)
		assert(type(pictures) == "table" and #pictures > 0 and type(on) == "function", "wrong arguments")
		table.insert(data(self).realm.prompts, { "gallery", #pictures })
	end,
	PromptShareCapture = function(self, content, launchData, accepted, denied)
		assert(type(content) == "table" and type(content.Uri) == "string", "Content expected")
		assert(type(launchData) == "string" and type(accepted) == "function" and type(denied) == "function", "wrong arguments")
		table.insert(data(self).realm.prompts, { "share", launchData, content.Uri })
		task.delay(0.1, accepted)
	end,
}
METHODS.ExperienceNotificationService = {
	CanPromptOptInAsync = function(self)
		task.wait(0.1)
		return data(self).realm.optedIn ~= true
	end,
	PromptOptIn = function(self)
		local realm = data(self).realm
		table.insert(realm.prompts, { "notifications" })
		realm.optedIn = true
		task.defer(function()
			fire(self, "OptInPromptClosed")
		end)
	end,
}
METHODS.ContentProvider = {
	PreloadAsync = function()
		task.wait(0.1)
	end,
}
METHODS.HapticService = {
	SetMotor = function() end,
	IsVibrationSupported = function()
		return false
	end,
}
METHODS.Debris = {
	AddItem = function(_, inst, seconds)
		task.delay(seconds or 10, function()
			I.Destroy(inst)
		end)
	end,
}
METHODS.TextService = {
	GetTextSize = function(_, text, size, font, room)
		return V2.new(math.min(#text * size * 0.5, room.X), size)
	end,
}
METHODS.TextChannel = {
	DisplaySystemMessage = function(self, text)
		assert(data(self).realm.kind == "client", "DisplaySystemMessage is for clients")
		table.insert(data(self).realm.chat, text)
	end,
}
METHODS.WorldModel = METHODS.Workspace

-- Running a server and its players -----------------------------------------------------------------------------------------

Engine.realms = {}

function Engine.cloud()
	return {
		stores = {}, topics = {}, badges = {}, passes = {}, friends = {}, names = {}, analytics = {},
		secrets = {}, requests = {}, web = nil,
		delay = 0.12, down = false, biggest = 0,
	}
end

function Engine.server(cloud, options)
	options = options or {}
	local realm = newRealm("server")
	realm.cloud = cloud
	realm.clients = {}
	realm.clientOf = {}
	realm.kicked = {}
	realm.onClose = {}
	realm.bound = {}
	realm.tweens = {}
	realm.bytes = 0
	realm.prompts = {}
	realm.studio = options.studio == true
	Engine.serverCount = (Engine.serverCount or 0) + 1
	local d = data(realm.game)
	d.props.JobId = if realm.studio then "" else `job-{Engine.serverCount}`
	d.props.PlaceId = options.placeId or 1
	d.props.GameId = options.gameId or 0
	d.props.PrivateServerId = ""
	for _, name in { "Heartbeat", "Stepped", "PreRender", "RenderStepped", "PreSimulation", "PostSimulation" } do
		signalOf(realm.service("RunService"), name)._instant = true
	end
	-- what the project file puts in the place
	local remotes = make("Folder", realm)
	remotes.Name = "Remotes"
	local request = make("RemoteFunction", realm)
	request.Name = "Request"
	request.Parent = remotes
	local push = make("RemoteEvent", realm)
	push.Name = "Push"
	push.Parent = remotes
	remotes.Parent = realm.service("ReplicatedStorage")
	table.insert(Engine.realms, realm)

	function realm:start(path)
		task.spawn(realm.load(path, make("Script", realm)))
		drain()
	end

	-- options: id, name, touch, width, height, client (false = no client scripts), invitedBy
	function realm:join(o)
		local player = make("Player", realm)
		data(player).name = o.name
		data(player).props.UserId = o.id
		data(player).props.DisplayName = o.name
		data(player).invitedBy = o.invitedBy
		cloud.names[o.id] = o.name
		local client = newRealm("client", realm)
		client.map, client.back = {}, {}
		client.player = player
		client.studio = realm.studio
		client.tweens, client.bound, client.prompts, client.chat = {}, {}, {}, {}
		client.keys, client.mouse, client.sounds = {}, V2.new(0, 0), 0
		client.cloud = cloud
		client.lastInput = if o.touch then Enum.UserInputType.Touch else Enum.UserInputType.MouseMovement
		for _, name in { "Heartbeat", "Stepped", "PreRender", "RenderStepped", "PreSimulation", "PostSimulation" } do
			signalOf(client.service("RunService"), name)._instant = true
		end
		local camera = make("Camera", client)
		client.camera = camera
		data(camera).props.ViewportSize = V2.new(o.width or 1280, o.height or 720)
		camera.CFrame = CF.new(0, 220, 480)
		camera.Parent = client.service("Workspace")
		local input = data(client.service("UserInputService")).props
		input.TouchEnabled = o.touch == true
		input.MouseEnabled = not o.touch
		input.KeyboardEnabled = not o.touch
		input.GamepadEnabled = o.pad == true
		input.PreferredInput = if o.touch then Enum.PreferredInput.Touch elseif o.pad then Enum.PreferredInput.Gamepad else Enum.PreferredInput.KeyboardAndMouse
		-- Roblox's own buttons at the top of the screen
		data(client.service("GuiService")).props.TopbarInset = roblox.Rect.new(V2.new(if o.touch then 212 else 164, 0), V2.new(o.width or 1280, 58))
		for name in SHARED do
			client.map[realm.service(name)] = client.service(name)
			client.back[client.service(name)] = realm.service(name)
		end
		realm.clientOf[player] = client
		table.insert(realm.clients, client)
		-- everything that is already there
		for name in SHARED do
			for _, child in data(realm.service(name)).children do
				if data(child).class.name ~= "Terrain" then
					mirror(client, child)
				end
			end
		end
		setParent(player, realm.service("Players"))
		local own = client.map[player]
		data(client.service("Players")).props.LocalPlayer = own
		client.localPlayer = own
		local gui = make("PlayerGui", client)
		gui.Parent = own
		local scripts = make("PlayerScripts", client)
		scripts.Parent = own
		table.insert(Engine.realms, client)
		fire(realm.service("Players"), "PlayerAdded", player)
		if o.client == nil and modules["src/ReplicatedFirst/Loading.client.luau"] then
			task.spawn(client.load("src/ReplicatedFirst/Loading.client.luau", make("LocalScript", client)))
		end
		if o.client ~= false then
			task.spawn(client.load(o.client or "src/StarterPlayer/StarterPlayerScripts/Client/Main.client.luau", make("LocalScript", client)))
		end
		drain()
		return client
	end

	function realm:leave(player)
		local client = realm.clientOf[player]
		if not client then
			return
		end
		fire(realm.service("Players"), "PlayerRemoving", player, Enum.PlayerExitReason.Unknown)
		client.gone = true
		realm.clientOf[player] = nil
		table.remove(realm.clients, table.find(realm.clients, client))
		table.remove(Engine.realms, table.find(Engine.realms, client))
		task.defer(function()
			if data(player).props.Character then
				data(player).props.Character:Destroy()
			end
			I.Destroy(player)
		end)
	end

	function realm:close()
		for player in table.clone(realm.clientOf) do
			realm:leave(player)
		end
		for _, f in realm.onClose do
			task.spawn(f)
		end
		Engine.run(30, 0.1)
		table.remove(Engine.realms, table.find(Engine.realms, realm))
	end
	return realm
end

-- One frame.
function Engine.step(dt)
	Engine.now += dt
	while #heap > 0 and heap[1].at <= Engine.now do
		local entry = heapPop()
		resume(entry.thread, table.unpack(entry.args, 1, entry.args.n))
	end
	drain()
	for _, realm in table.clone(Engine.realms) do
		local run = realm.service("RunService")
		if realm.kind == "client" then
			local list = {}
			for _, bound in realm.bound do
				table.insert(list, bound)
			end
			table.sort(list, function(a, b)
				return a.priority < b.priority
			end)
			for _, bound in list do
				task.spawn(bound.f, dt)
			end
			fire(run, "PreRender", dt)
			fire(run, "RenderStepped", dt)
		end
		fire(run, "PreSimulation", dt)
		fire(run, "Stepped", Engine.now, dt)
		stepTweens(realm)
		fire(run, "PostSimulation", dt)
		fire(run, "Heartbeat", dt)
	end
	drain()
end

function Engine.run(seconds, dt)
	dt = dt or 1 / 30
	for _ = 1, math.ceil(seconds / dt) do
		Engine.step(dt)
	end
end

return Engine
