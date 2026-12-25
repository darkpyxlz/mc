--!nocheck
-- Looks inside a built place file: is every script there, does every require find its module,
-- and are the settings right?
-- lune run tests/place.luau <file.rbxl>
local fs = require("@lune/fs")
local process = require("@lune/process")
local roblox = require("@lune/roblox")

local file = process.args[1] or "StarliftFactory.rbxl"
local game = roblox.deserializePlace(fs.readFile(file))
local problems = 0
local function problem(text)
	problems += 1
	print(`FAILED {text}`)
end

local scripts, kinds = {}, {}
for _, inst in game:GetDescendants() do
	if inst.ClassName == "Script" or inst.ClassName == "LocalScript" or inst.ClassName == "ModuleScript" then
		table.insert(scripts, inst)
		kinds[inst.ClassName] = (kinds[inst.ClassName] or 0) + 1
	end
end

-- the way Roblox finds a module from a path
local function find(from, path)
	local parts = string.split(path, "/")
	local at
	if parts[1] == "@game" then
		at = game
	elseif parts[1] == "." then
		at = from.Parent
	elseif parts[1] == ".." then
		at = from.Parent and from.Parent.Parent
	else
		return nil
	end
	for i = 2, #parts do
		if not at then
			return nil
		end
		at = if parts[i] == ".." then at.Parent else at:FindFirstChild(parts[i])
	end
	return at
end

local requires = 0
for _, inst in scripts do
	for path in string.gmatch(inst.Source, 'require%("([^"]+)"%)') do
		requires += 1
		local target = find(inst, path)
		if not target or target.ClassName ~= "ModuleScript" then
			problem(`{inst:GetFullName()} asks for {path}, which is not there`)
		end
	end
end

-- every file of the source is in the place, unchanged
local function compare(folder, parent)
	for _, name in fs.readDir(folder) do
		local path = `{folder}/{name}`
		if fs.isDir(path) then
			local child = parent and parent:FindFirstChild(name)
			if not child then
				problem(`{path} is missing`)
			else
				compare(path, child)
			end
		elseif string.sub(name, -5) == ".luau" then
			local short = string.gsub(string.gsub(string.gsub(name, "%.luau$", ""), "%.client$", ""), "%.server$", "")
			local class = if string.find(name, "%.client%.") then "LocalScript" elseif string.find(name, "%.server%.") then "Script" else "ModuleScript"
			local child = parent and parent:FindFirstChild(short)
			if not child or child.ClassName ~= class then
				problem(`{path} is missing or not a {class}`)
			elseif child.Source ~= fs.readFile(path) then
				problem(`{path} is different in the place: build it again`)
			end
		end
	end
end
for _, service in { "ReplicatedFirst", "ReplicatedStorage", "ServerScriptService" } do
	compare(`src/{service}`, game:GetService(service))
end
compare("src/StarterPlayer/StarterPlayerScripts", game:GetService("StarterPlayer"):FindFirstChild("StarterPlayerScripts"))

local remotes = game:GetService("ReplicatedStorage"):FindFirstChild("Remotes")
if not remotes or not remotes:FindFirstChild("Request") or remotes.Request.ClassName ~= "RemoteFunction" or not remotes:FindFirstChild("Push") or remotes.Push.ClassName ~= "RemoteEvent" then
	problem("the remotes are missing")
end

for _, row in {
	{ "Workspace", "StreamingEnabled", false }, { "Players", "CharacterAutoLoads", false }, { "Workspace", "SignalBehavior", "Deferred" },
	{ "StarterGui", "ScreenOrientation", "LandscapeSensor" }, { "StarterPlayer", "EnableMouseLockOption", false }, { "StarterPlayer", "CameraMaxZoomDistance", 220 },
	{ "Lighting", "LightingStyle", "Realistic" }, { "Lighting", "PrioritizeLightingQuality", false }, { "Lighting", "GlobalShadows", true },
} do
	local ok, value = pcall(function()
		local v = game:GetService(row[1])[row[2]]
		return if typeof(v) == "EnumItem" then v.Name else v
	end)
	if not ok or value ~= row[3] then
		problem(`{row[1]}.{row[2]} is {tostring(value)}, wanted {tostring(row[3])}`)
	end
end

print(`{#scripts} scripts ({kinds.Script} server, {kinds.LocalScript} client, {kinds.ModuleScript} modules), {requires} requires, {problems} problems, {problems} failed`)
process.exit(if problems > 0 then 1 else 0)
