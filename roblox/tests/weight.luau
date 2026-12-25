--!nocheck
-- Counts what a busy factory costs: objects in the world, and what changes every second.
-- lune run tests/weight.luau
local Engine = require("./engine/engine")
Engine.quiet = true
local CLIENT = "src/StarterPlayer/StarterPlayerScripts/Client/"
local cloud = Engine.cloud()
local server = Engine.server(cloud, { studio = true })
server:start("src/ServerScriptService/Server/Main.server.luau")
local client = server:join({ id = 1, name = "Ada", width = 1280, height = 720 })
Engine.run(4, 1 / 20)
local Net = client.require(CLIENT .. "Net.luau")
local function count(title)
	local n = {}
	for _, inst in client.service("Workspace"):GetDescendants() do
		n[inst.ClassName] = (n[inst.ClassName] or 0) + 1
	end
	print(title, "parts", n.Part or 0, "beams", n.Beam or 0, "emitters", n.ParticleEmitter or 0, "lights", n.PointLight or 0, "billboards", n.BillboardGui or 0, "models", n.Model or 0)
end
count("empty island")
Engine.task.spawn(function()
	Net.ask("cheat", "demo")
end)
Engine.run(12, 1 / 20)
count("demo factory")
local parts = 0
local cast = 0
for _, inst in client.service("Workspace"):GetDescendants() do
	if inst.ClassName == "Part" then
		parts += 1
		if inst.CastShadow and inst.Transparency < 1 then
			cast += 1
		end
	end
end
print("cast shadows", cast)
-- property changes a frame
local before = Engine.sets
local t = os.clock()
Engine.run(3, 1 / 60)
print("frames 180, real ms per frame", math.floor((os.clock() - t) / 180 * 100000) / 100, "property writes per frame", Engine.sets and (Engine.sets - before) / 180)
print("bytes to the client", server.bytes)
for _, text in Engine.errors do
	print("ERROR", string.sub(tostring(text), 1, 400))
end
