--!strict
-- The rocket: what every stage needs, and the big red button.

local Flights = require("@game/ReplicatedStorage/Shared/Flights")
local Format = require("@game/ReplicatedStorage/Shared/Format")
local Items = require("@game/ReplicatedStorage/Shared/Items")
local Planets = require("@game/ReplicatedStorage/Shared/Planets")
local Rules = require("@game/ReplicatedStorage/Shared/Rules")
local State = require("../State")
local Kit = require("./Kit")
local Windows = require("./Windows")

local C = Kit.colors
local new = Kit.new

local RocketPanel = {}

RocketPanel.onLaunch = nil :: (() -> ())? -- set by Launch.luau

local function build(body: any, window: any): (any?) -> ()
	local top = Kit.card({ Name = "Top", Size = UDim2.new(1, 0, 0, 104), Parent = body })
	local title = Kit.title("", 28, { Size = UDim2.new(1, -330, 0, 34), Position = UDim2.fromOffset(18, 9), TextXAlignment = Enum.TextXAlignment.Left, Parent = top })
	local text = Kit.text("", 14, { Size = UDim2.new(1, -330, 0, 56), Position = UDim2.fromOffset(18, 44), TextXAlignment = Enum.TextXAlignment.Left, TextYAlignment = Enum.TextYAlignment.Top, Parent = top })
	local launch = Kit.button({ AnchorPoint = Vector2.new(1, 0.5), Position = UDim2.new(1, -16, 0.5, 0), Size = UDim2.fromOffset(280, 66), size = 27, icon = "🚀", text = "LAUNCH", color = C.red, corner = 18, Parent = top, on = function(self)
		local me = State.me
		if me.rocket.launched then
			Windows.open("galaxy", "planets")
		elseif not me.research.rocketry then
			Windows.open("research", "rocketry")
		elseif self.enabled and RocketPanel.onLaunch then
			RocketPanel.onLaunch()
		end
	end })
	local pulsing: Tween? = nil

	local list = Kit.scroll({ Name = "Stages", Position = UDim2.fromOffset(0, 114), Size = UDim2.new(1, 0, 1, -114), _list = { "y", 9, "left", "top" }, _pad = { 2, 2, 10, 2 }, Parent = body })
	local shown = ""
	local stages: { any } = {}

	local function make()
		list:ClearAllChildren()
		new("UIListLayout", { Padding = UDim.new(0, 9), SortOrder = Enum.SortOrder.LayoutOrder, Parent = list })
		new("UIPadding", { PaddingLeft = UDim.new(0, 2), PaddingTop = UDim.new(0, 2), PaddingRight = UDim.new(0, 10), Parent = list })
		stages = {}
		local planet = State.planet()
		for i, needs in Rules.rocketNeeds(State.me) do
			local card = Kit.card({ Size = UDim2.new(1, -4, 0, 92), LayoutOrder = i, Parent = list })
			local number = Kit.title(tostring(i), 26, { Size = UDim2.fromOffset(52, 52), AnchorPoint = Vector2.new(0, 0.5), Position = UDim2.new(0, 14, 0.5, 0), BackgroundTransparency = 0, BackgroundColor3 = C.card2, _corner = 26, Parent = card })
			Kit.title(planet.rocket.stages[i].name, 21, { Size = UDim2.fromOffset(170, 90), Position = UDim2.fromOffset(80, 0), TextXAlignment = Enum.TextXAlignment.Left, Parent = card })
			local bars = {}
			local ids = {}
			for id in needs do
				table.insert(ids, id)
			end
			table.sort(ids)
			for j, id in ids do
				local h = if #ids > 1 then 40 else 62
				local y = if #ids > 1 then 5 + (j - 1) * 41 else 14
				Kit.item(id, { Size = UDim2.fromOffset(h, h), Position = UDim2.fromOffset(246, y), Parent = card })
				Kit.title(Items.name(id), 14, { Size = UDim2.fromOffset(200, 18), Position = UDim2.fromOffset(252 + h, y + (if #ids > 1 then 1 else 8)), TextXAlignment = Enum.TextXAlignment.Left, Parent = card })
				bars[id] = Kit.bar({ Size = UDim2.new(1, -(272 + h), 0, 17), Position = UDim2.fromOffset(252 + h, y + (if #ids > 1 then 20 else 30)), color = C.orange, size = 12, Parent = card })
			end
			stages[i] = { card = card, number = number, bars = bars, needs = needs }
		end
	end

	return function()
		local me = State.me
		local planet = State.planet()
		local key = `{me.planet}/{me.galaxy}/{me.launches[me.planet]}/{me.perks.rocketeer or 0}/{me.flight}`
		if key ~= shown and not me.rocket.launched then
			shown = key
			make()
		end
		window.titleLabel.Text = `The {planet.rocket.name}`
		title.Text = planet.rocket.name
		local done = Rules.stagesDone(me)
		local ready = Rules.canLaunch(me)
		if me.rocket.launched then
			title.Text = "Liftoff!"
			text.Text = "The rocket is on its way. Choose where to go next!"
			launch:set("CHOOSE PLANET", C.violet, true)
		elseif not me.research.rocketry then
			text.Text = "Research Rocketry to open the launch pad."
			launch:set("RESEARCH", C.cyan, true)
		else
			local seconds = me.runSeconds + State.since("runSeconds")
			local reward = Rules.coreReward(me, seconds)
			local flight = Flights.of(me)
			local words = `Deliver the parts to the Core. Launching earns ⭐ {reward} Star Cores` .. (if me.launches[me.planet] == 0 and me.planet < #Planets.list then ` and unlocks {Planets.list[me.planet + 1].name}.` else ".")
			if flight.record then
				words ..= `\n{flight.icon} {flight.name}: {Format.time(seconds)}, to beat {Format.time(me.records[me.planet] or 0)}`
			elseif flight.id ~= "classic" then
				words ..= `\n{flight.icon} {flight.name}: {flight.good}`
			end
			text.Text = words
			launch:set(if ready then "LAUNCH" else `{done} / {#planet.rocket.stages} stages`, C.red, ready)
		end
		if ready and not pulsing then
			pulsing = Kit.pulse(launch.root, 1, 1.07, 0.4)
		elseif not ready and pulsing then
			pulsing:Cancel()
			pulsing = nil
		end
		for i, stage in stages do
			local finished = me.rocket.done[i] == true
			local got = me.rocket.got[i] or {}
			stage.number.Text = if finished then "✔" else tostring(i)
			stage.number.BackgroundColor3 = Kit.color(if finished then C.green else C.card2)
			for id, bar in stage.bars do
				local need = stage.needs[id]
				local have = if finished then need else math.min(need, got[id] or 0)
				bar:set(have / need, `{Format.short(have)} / {Format.short(need)}`)
			end
		end
	end
end

function RocketPanel.start()
	Windows.register({
		name = "rocket", title = "Rocket", icon = "🚀", color = C.red, width = 860, height = 560,
		keys = { "rocket", "planet", "research", "perks", "flight" }, build = build,
	})
end

return RocketPanel
