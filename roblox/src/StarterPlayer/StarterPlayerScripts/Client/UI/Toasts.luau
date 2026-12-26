--!strict
-- Messages: small ones that stack, big ones for special moments, and reward chips.

local GuiService = game:GetService("GuiService")

local Cosmetics = require("@game/ReplicatedStorage/Shared/Cosmetics")
local Format = require("@game/ReplicatedStorage/Shared/Format")
local Relics = require("@game/ReplicatedStorage/Shared/Relics")
local Voyage = require("@game/ReplicatedStorage/Shared/Voyage")
local Audio = require("../Audio")
local State = require("../State")
local Kit = require("./Kit")

local C = Kit.colors
local new = Kit.new

local Toasts = {}

local layer: any = nil
local stack: any = nil
local showing: { { root: any, text: string, at: number } } = {}
local order = 0
local held = false
-- passing = old news once a scene has begun, so it is not shown afterwards
type Big = { title: string, text: string, icon: string, color: number, reward: any?, sound: string?, seconds: number?, passing: boolean? }
local queue: { Big } = {}
local busy = false -- a big moment is on the screen

-- No messages during the launch scene. The big ones are shown afterwards.
function Toasts.hold(on: boolean)
	held = on
	if on then
		for i = #queue, 1, -1 do
			if queue[i].passing then
				table.remove(queue, i)
			end
		end
		for _, toast in showing do
			toast.root.Visible = false
		end
		local big = layer:FindFirstChild("Big")
		if big then
			big.Visible = false
		end
	end
end

-- true while a big moment is on the screen
function Toasts.busy(): boolean
	return busy
end

-- true when the player asked for fewer flashing lights
function Toasts.calm(): boolean
	return not State.setting("flash", true) or GuiService.ReducedMotionEnabled
end

-- A line of text that goes away by itself.
function Toasts.show(text: string, color: number?, icon: string?)
	if held then
		return
	end
	-- the same message twice only makes the first one stay longer
	for _, toast in showing do
		if toast.text == text then
			toast.at = os.clock()
			local scale = toast.root:FindFirstChildOfClass("UIScale")
			scale.Scale = 1.12
			Kit.tween(scale, 0.2, { Scale = 1 }, Enum.EasingStyle.Back)
			return
		end
	end
	order += 1
	local tint = color or C.blue
	local root = new("Frame", {
		Name = "Toast", AutomaticSize = Enum.AutomaticSize.X, Size = UDim2.fromOffset(0, 40), BackgroundColor3 = C.panel, BackgroundTransparency = 0.08,
		_corner = 20, _stroke = { tint, 2.5, 0 }, _pad = { 16, 0 }, _list = { "x", 8, "center", "center" }, LayoutOrder = order,
	}, {
		if icon then new("TextLabel", { Text = icon, TextSize = 21, Size = UDim2.fromOffset(26, 26), LayoutOrder = 1 }) else nil,
		Kit.title(text, 18, { AutomaticSize = Enum.AutomaticSize.X, Size = UDim2.fromOffset(0, 40), LayoutOrder = 2 }),
	})
	local scale = new("UIScale", { Scale = 0.6, Parent = root })
	root.Parent = stack
	Kit.tween(scale, 0.22, { Scale = 1 }, Enum.EasingStyle.Back)
	local toast = { root = root, text = text, at = os.clock() }
	table.insert(showing, toast)
	while #showing > 4 do
		showing[1].root:Destroy()
		table.remove(showing, 1)
	end
	task.spawn(function()
		while os.clock() - toast.at < 2.6 do
			task.wait(0.2)
		end
		Kit.tween(scale, 0.15, { Scale = 0.5 }, Enum.EasingStyle.Quad, Enum.EasingDirection.In)
		task.wait(0.15)
		local i = table.find(showing, toast)
		if i then
			table.remove(showing, i)
		end
		root:Destroy()
	end)
end

function Toasts.error(text: string)
	Audio.play("error")
	Toasts.show(text, C.red, "⚠️")
end

-- { credits, flux, boost, ly, cores, cosmetic(s), relic(s) } as a list of short texts with a colour
function Toasts.rewardChips(reward: any): { { any } }
	local out = {}
	local function relic(found: any)
		local def = Relics.byId[found.id]
		table.insert(out, { `{def.icon} {def.name}`, Relics.setById[def.set].color })
	end
	local function cosmetic(id: string)
		local item = Cosmetics.byId[id]
		if item then
			table.insert(out, { `🎨 {item.name} {(Cosmetics.kindNames :: any)[item.kind]}`, C.pink })
		end
	end
	if reward.relic then
		relic(reward.relic)
	end
	for _, found in reward.relics or {} do
		relic(found)
	end
	if reward.cosmetic then
		cosmetic(reward.cosmetic)
	end
	for _, id in reward.cosmetics or {} do
		cosmetic(id)
	end
	if reward.cores then
		table.insert(out, { `⭐ {Format.short(reward.cores)}`, C.violet })
	end
	if reward.credits and reward.credits > 0 then
		table.insert(out, { `💵 {Format.credits(reward.credits)}`, C.green })
	end
	if reward.flux and reward.flux > 0 then
		table.insert(out, { `💎 {Format.short(reward.flux)}`, C.cyan })
	end
	if reward.boost then
		table.insert(out, { `⚡ 2x for {reward.boost} min`, C.yellow })
	end
	if reward.ly then
		table.insert(out, { `💫 {Format.short(reward.ly)}`, C.blue })
	end
	return out
end

-- a reward that was paid, as one line of text
function Toasts.line(reward: any): string
	local words = {}
	for _, chip in Toasts.rewardChips(reward) do
		table.insert(words, chip[1])
	end
	return table.concat(words, "   ")
end

-- A reward that was not paid yet, as text: "💫 40   💎 4   💵 $1,200"
function Toasts.words(reward: any, between: string?): string
	local out = {}
	if reward.ly then
		table.insert(out, `💫 {reward.ly * Voyage.mult(State.day())}`)
	end
	if reward.minutes then
		table.insert(out, `💵 {Format.credits(State.minutes(reward.minutes))}`)
	end
	if reward.flux then
		table.insert(out, `💎 {reward.flux}`)
	end
	if reward.boost then
		table.insert(out, `⚡ 2x {reward.boost} min`)
	end
	if reward.relic then
		table.insert(out, "🏺 Relic")
	end
	if reward.cosmetic then
		table.insert(out, "🎨 Look")
	end
	return table.concat(out, between or "   ")
end

function Toasts.chips(parent: any, reward: any, size: number?): any
	local s = size or 18
	local row = new("Frame", {
		Name = "Chips", BackgroundTransparency = 1, Size = UDim2.new(1, 0, 0, s * 1.8), _list = { "x", 8, "center", "center" }, Parent = parent,
	})
	for i, chip in Toasts.rewardChips(reward) do
		new("Frame", {
			AutomaticSize = Enum.AutomaticSize.X, Size = UDim2.fromOffset(0, s * 1.75), BackgroundColor3 = chip[2], BackgroundTransparency = 0.72,
			_corner = UDim.new(0.5, 0), _stroke = { chip[2], 1.5, 0.1 }, _pad = { s * 0.7, 0 }, LayoutOrder = i, Parent = row,
		}, {
			Kit.title(chip[1], s, { AutomaticSize = Enum.AutomaticSize.X, Size = UDim2.fromScale(0, 1) }),
		})
	end
	return row
end

-- Big moments, one after the other -------------------------------------------------------------

local function play(big: Big)
	local tint = big.color
	local root = new("Frame", {
		Name = "Big", AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.3), Size = UDim2.fromOffset(620, 190), BackgroundTransparency = 1, Parent = layer,
	})
	-- a band of colour behind the words
	new("Frame", {
		Name = "Band", AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.52), Size = UDim2.new(1, 260, 0, 118), BackgroundColor3 = 0xFFFFFF, Parent = root,
	}, {
		(function()
			local gradient = Kit.gradient({ C.panel, tint, C.panel }, 0)
			gradient.Transparency = NumberSequence.new({
				NumberSequenceKeypoint.new(0, 1), NumberSequenceKeypoint.new(0.22, 0.25), NumberSequenceKeypoint.new(0.78, 0.25), NumberSequenceKeypoint.new(1, 1),
			})
			return gradient
		end)(),
	})
	local icon = Kit.title(big.icon, 64, { Size = UDim2.fromOffset(90, 80), AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.new(0.5, 0, 0, 22), Parent = root, ZIndex = 3 })
	Kit.title(big.title, 44, { Size = UDim2.new(1, 0, 0, 50), Position = UDim2.fromOffset(0, 58), Parent = root, ZIndex = 3 })
	new("TextLabel", {
		Text = big.text, TextSize = 19, Font = Kit.BOLD, Size = UDim2.new(1, 0, 0, 24), Position = UDim2.fromOffset(0, 106), Parent = root, ZIndex = 3, TextWrapped = true,
	})
	if big.reward then
		local chips = Toasts.chips(root, big.reward, 18)
		chips.Position = UDim2.fromOffset(0, 142)
		chips.ZIndex = 3
	end
	local scale = new("UIScale", { Scale = 0.3, Parent = root })
	Kit.tween(scale, 0.35, { Scale = 1 }, Enum.EasingStyle.Back)
	if not Toasts.calm() then
		Kit.confetti(layer, Kit.width / 2, Kit.height * 0.3, 60)
		icon.Rotation = -14
		Kit.tween(icon, 0.8, { Rotation = 0 }, Enum.EasingStyle.Elastic)
	end
	Audio.play(big.sound or "unlock")
	task.wait(big.seconds or 2.3)
	Kit.tween(scale, 0.18, { Scale = 0.4 }, Enum.EasingStyle.Quad, Enum.EasingDirection.In)
	task.wait(0.18)
	root:Destroy()
end

-- Celebrates a set of the museum when a relic in this reward completed it or gave it a star.
function Toasts.sets(reward: any)
	local list = table.clone(reward.relics or {})
	if reward.relic then
		table.insert(list, reward.relic)
	end
	for _, found in list do
		if found.set then
			local set = Relics.setById[found.set]
			Toasts.big({
				title = if found.stars == 1 then `{set.name} is complete!` else `{set.name}: {string.rep("⭐", found.stars)}`,
				text = `{Relics.describe(set, found.stars)}, for ever`, icon = set.icon, color = set.color, sound = "cheer", seconds = 3,
			})
		end
	end
end

function Toasts.big(big: Big)
	if #queue > 5 or held and big.passing then
		return
	end
	table.insert(queue, big)
	if big.reward then
		Toasts.sets(big.reward)
	end
	if busy then
		return
	end
	busy = true
	task.spawn(function()
		while #queue > 0 do
			while held do
				task.wait(0.2)
			end
			play(table.remove(queue, 1) :: Big)
			task.wait(0.1)
		end
		busy = false
	end)
end

-- One huge word in the middle of the screen, for countdowns.
function Toasts.huge(text: string, color: number, seconds: number)
	local label = Kit.title(text, 150, {
		AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.42), Size = UDim2.fromOffset(700, 190), TextColor3 = color, Parent = layer, ZIndex = 9,
	})
	local scale = new("UIScale", { Scale = 1.9, Parent = label })
	Kit.tween(scale, 0.25, { Scale = 1 }, Enum.EasingStyle.Back)
	task.delay(seconds * 0.7, function()
		Kit.tween(label, seconds * 0.3, { TextTransparency = 1 })
		Kit.tween(label:FindFirstChildOfClass("UIStroke"), seconds * 0.3, { Transparency = 1 })
	end)
	task.delay(seconds, function()
		label:Destroy()
	end)
end

-- A small celebration at a button: confetti, a sound and what it paid.
function Toasts.paid(at: any, reward: any, icon: string)
	if not Toasts.calm() then
		local middle = at.AbsolutePosition + at.AbsoluteSize / 2 - layer.AbsolutePosition
		Kit.confetti(layer, middle.X / Kit.scale, middle.Y / Kit.scale, 26)
	end
	Audio.play("reward")
	Toasts.show(Toasts.line(reward), C.green, icon)
	Toasts.sets(reward)
end

function Toasts.layer(): any
	return layer
end

function Toasts.start()
	layer = Kit.screen("Toasts", 40)
	layer.Interactable = false
	stack = new("Frame", {
		Name = "Stack", BackgroundTransparency = 1, AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -168), Size = UDim2.fromOffset(500, 200),
		_list = { "y", 6, "center", "bottom" }, Parent = layer,
	})
end

return Toasts
