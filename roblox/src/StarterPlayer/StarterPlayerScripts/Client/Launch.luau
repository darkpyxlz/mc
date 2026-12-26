--!strict
-- The big moment: the launch scene, and what comes after it.

local GuiService = game:GetService("GuiService")

local Flights = require("@game/ReplicatedStorage/Shared/Flights")
local Format = require("@game/ReplicatedStorage/Shared/Format")
local Places = require("@game/ReplicatedStorage/Shared/Places")
local Planets = require("@game/ReplicatedStorage/Shared/Planets")
local Scouts = require("@game/ReplicatedStorage/Shared/Scouts")
local Audio = require("./Audio")
local Net = require("./Net")
local Photo = require("./Photo")
local Scene = require("./Scene")
local State = require("./State")
local Kit = require("./UI/Kit")
local RocketPanel = require("./UI/RocketPanel")
local Toasts = require("./UI/Toasts")
local Windows = require("./UI/Windows")
local Look = require("./World/Look")
local Parts = require("./World/Parts")
local Rocket = require("./World/Rocket")
local World = require("./World/World")

local C = Kit.colors
local new = Kit.new
local rgb = Parts.rgb

local Launch = {}

-- answer of the server: { planet, cores, first, seconds, earned, newGalaxy, flight, medal,
-- record (the best time before this one, 0 = none), ly }
local result: any = nil
local PHOTO_AT = 2.3 -- seconds after liftoff: the rocket and the island are both in the picture
local picture: string? = nil -- of this launch, for players who want to send it to friends

-- The window with what the launch earned.
local function showResult()
	local data = result
	if not data then
		return
	end
	local planet = Planets.list[data.planet]
	local layer = Kit.screen("LaunchResult", 45)
	local gui = layer.Parent :: ScreenGui
	new("Frame", { Name = "Shade", Size = UDim2.fromScale(1, 1), BackgroundColor3 = 0x04061A, BackgroundTransparency = 0.35, Active = true, Parent = layer })
	local panel = Kit.panel({ Name = "Panel", AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = UDim2.fromOffset(660, 494), Parent = layer })
	new("TextLabel", { Text = "🚀", TextSize = 64, Size = UDim2.new(1, 0, 0, 74), Position = UDim2.fromOffset(0, 8), Parent = panel })
	Kit.title(`{planet.rocket.name} launched!`, 36, { Size = UDim2.new(1, 0, 0, 42), Position = UDim2.fromOffset(0, 80), Parent = panel })
	local cores = Kit.title("⭐ 0", 54, { Size = UDim2.new(1, 0, 0, 64), Position = UDim2.fromOffset(0, 122), TextColor3 = C.yellow, Parent = panel })
	Kit.text("Star Cores to spend on perks that last forever", 15, { Size = UDim2.new(1, 0, 0, 20), Position = UDim2.fromOffset(0, 186), Parent = panel })
	local facts = new("Frame", { BackgroundTransparency = 1, Size = UDim2.new(1, -40, 0, 74), Position = UDim2.fromOffset(20, 212), _list = { "x", 12, "center", "center" }, Parent = panel })
	local function fact(name: string, value: string)
		Kit.card({ Size = UDim2.fromOffset(184, 70), Parent = facts }, {
			Kit.text(name, 13, { Size = UDim2.new(1, 0, 0, 20), Position = UDim2.fromOffset(0, 9) }),
			Kit.title(value, 21, { Size = UDim2.new(1, 0, 0, 28), Position = UDim2.fromOffset(0, 30) }),
		})
	end
	fact("Time on this planet", Format.time(data.seconds))
	fact("Credits earned", Format.credits(data.earned))
	fact("Launches from here", tostring(State.me.launches[data.planet]))
	-- what else this launch brought, most important first
	local news = new("Frame", { Name = "News", BackgroundTransparency = 1, Size = UDim2.new(1, 0, 0, 120), Position = UDim2.fromOffset(0, 294), _list = { "y", 3, "center", "center" }, Parent = panel })
	local lines = 0
	local function tell(text: string, color: number)
		lines += 1
		if lines <= 4 then
			Kit.title(text, 19, { Size = UDim2.new(1, 0, 0, 26), TextColor3 = color, LayoutOrder = lines, Parent = news })
		end
	end
	local nextPlanet = Planets.list[data.planet + 1]
	if data.newGalaxy then
		tell("🌀 The way to the next galaxy is open!", C.pink)
	elseif data.first and nextPlanet then
		tell(`🪐 New planet: {nextPlanet.name}!`, 0x8CFFB8)
	end
	for _, ship in Scouts.ships do
		if ship.launches == State.me.stats.launches then
			tell(`🛸 {ship.name} joins your scouts!`, 0x9BD8FF)
		end
	end
	if data.medal then
		tell(`🎖️ Medal for {Flights.byId[data.flight].name} on {planet.name}!  💎 {Flights.MEDAL_FLUX}`, C.yellow)
	end
	if data.record > 0 and data.seconds < data.record then
		tell(`⏱️ New best time! {Format.time(data.record - data.seconds)} faster than before`, C.cyan)
	end
	if data.ly > 0 then
		tell(`💫 {data.ly} light-years for your voyage`, C.blue)
	end
	local go = Kit.button({ text = "Continue", size = 25, color = C.green, AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -16), Size = UDim2.fromOffset(290, 60), Parent = panel, on = function()
		gui:Destroy()
		Scene.clear(false)
		Windows.open("galaxy", "planets")
		Photo.thanks()
	end })
	local snap = picture
	if snap then
		Kit.button({ Name = "Share", text = "Share", icon = "📸", size = 17, color = C.pink, AnchorPoint = Vector2.new(1, 1), Position = UDim2.new(1, -18, 1, -20), Size = UDim2.fromOffset(136, 50), Parent = panel, sound = "click", on = function()
			Photo.share(snap, "launch")
		end })
	end
	if State.gamepad then
		GuiService.SelectedObject = go.root
	end
	local scale = new("UIScale", { Scale = 0.5, Parent = panel })
	Kit.tween(scale, 0.35, { Scale = 1 }, Enum.EasingStyle.Back)
	Audio.play("cheer")
	if not Toasts.calm() then
		Kit.confetti(layer, Kit.width / 2, Kit.height * 0.35, 110)
	end
	-- count the cores up
	task.spawn(function()
		local steps = math.min(24, data.cores)
		for i = 1, steps do
			cores.Text = `⭐ {Format.short(math.floor(data.cores * i / steps + 0.5))}`
			Audio.play("coin", nil, 1 + i / steps * 0.6)
			task.wait(0.05)
		end
	end)
end

-- Where the camera stands at each moment. h = how high the rocket is, t = seconds.
local function shot(pad: CFrame, tall: number, h: number, t: number): (CFrame, number)
	if t < 2.4 then
		-- from the engines slowly upwards
		local k = t / 2.4
		local eye = pad * CFrame.Angles(0, 0.5 + k * 0.35, 0) * CFrame.new(0, 5 + k * 10, 42 + k * 12)
		return CFrame.lookAt(eye.Position, (pad * CFrame.new(0, 7 + k * tall * 0.5, 0)).Position), 58
	elseif t < Rocket.COUNTDOWN then
		-- the whole rocket from below
		local k = (t - 2.4) / (Rocket.COUNTDOWN - 2.4)
		local eye = pad * CFrame.Angles(0, -0.7 + k * 0.4, 0) * CFrame.new(0, 7, tall * 1.5 - k * 9)
		return CFrame.lookAt(eye.Position, (pad * CFrame.new(0, tall * 0.55, 0)).Position), 62
	end
	local fly = t - Rocket.COUNTDOWN
	if fly < 3.4 then
		-- far away, so the island is in the picture
		local eye = pad * CFrame.Angles(0, -0.35 + fly * 0.05, 0) * CFrame.new(0, 26 + fly * 4, tall * 2.6 + fly * 8)
		return CFrame.lookAt(eye.Position, (pad * CFrame.new(0, tall * 0.5 + h * 0.8, 0)).Position), 62
	end
	-- flying next to it
	local k = fly - 3.4
	local eye = pad * CFrame.new(0, h, 0) * CFrame.Angles(0, 0.8 + k * 0.25, 0) * CFrame.new(0, tall * 0.9 + k * 5, tall * 1.5)
	return CFrame.lookAt(eye.Position, (pad * CFrame.new(0, h + tall * 0.35, 0)).Position), 66
end

local function mine(info: any)
	local island = World.mine()
	if not island or Scene.playing then
		return
	end
	Scene.clear(true)
	local endBars = Kit.cinema(62)
	Audio.music("launch")

	local pad = Places.plot(State.plot) * CFrame.new(0, 0, Places.PAD_Z)
	local tall = Planets.list[info.planet].rocket.height
	local h, t = 0, 0
	local release = Scene.film(function(): (CFrame, number)
		return shot(pad, tall, h, t)
	end)
	local counted = Rocket.COUNTDOWN + 1
	local lifted, taken = false, false
	picture = nil
	-- the scene must never trap the player, whatever happens in it
	local ok, problem = pcall(function()
		island.rocket:launch(info.flame, function(height: number, seconds: number)
			h, t = height, seconds
			local left = math.ceil(Rocket.COUNTDOWN - seconds)
			if left < counted and left >= 1 then
				counted = left
				Toasts.huge(tostring(left), if left <= 2 then C.orange else 0xFFFFFF, 0.95)
				Audio.play("countdown", nil, if left == 1 then 1.3 else 1)
			end
			if not lifted and seconds >= Rocket.COUNTDOWN then
				lifted = true
				Toasts.huge("LIFTOFF!", C.yellow, 1.8)
				if not Toasts.calm() then
					Look.flash(rgb(0xFFE8C0), 0.5, 1.1)
				end
			end
			if not taken and seconds >= Rocket.COUNTDOWN + PHOTO_AT then
				taken = true
				Photo.take(function(id: string)
					picture = id
				end)
			end
		end)
	end)
	if not ok then
		warn(`[Launch] {problem}`)
	end
	if not Toasts.calm() then
		Look.flash(Color3.new(1, 1, 1), 0.7, 0.8)
	end
	release()
	endBars()
	Audio.music(State.planet().id)
	if result then
		showResult()
	else
		Scene.clear(false)
	end
end

function Launch.start()
	RocketPanel.onLaunch = function()
		Net.send("launch", {}, function(answer)
			result = answer
		end)
	end
	World.onLaunch = function(index: number, info: any)
		if index == State.plot then
			-- the answer to our own request arrives at almost the same moment
			local waited = 0
			while not result and waited < 2 do
				waited += task.wait()
			end
			mine(info)
			result = nil
		else
			local island = World.island(index)
			if island then
				island.rocket:launch(info.flame)
			end
		end
	end
end

return Launch
