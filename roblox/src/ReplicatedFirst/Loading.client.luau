--!strict
-- The loading screen. It is the first thing that runs, so it uses nothing but Roblox itself.
-- The main script moves the bar by setting the "Loaded" attribute (0 to 1) on the player.

local ContentProvider = game:GetService("ContentProvider")
local Players = game:GetService("Players")
local ReplicatedFirst = game:GetService("ReplicatedFirst")
local RunService = game:GetService("RunService")
local TweenService = game:GetService("TweenService")

local player = Players.LocalPlayer

local TIPS = {
	"Four Drills fit on one patch of ore.",
	"Machines only take what they need. Everything else passes by.",
	"Longer production lines always pay more.",
	"Mining and selling charge your Surge: double speed for everything!",
	"The next island costs nothing to visit. Go and look around!",
	"Research is yours forever, even after you fly away.",
	"Contracts pay up to twice the normal price, plus Flux.",
	"Friends in your server give you 10% more credits each.",
}

local gui = Instance.new("ScreenGui")
gui.Name = "Loading"
gui.IgnoreGuiInset = true
gui.DisplayOrder = 1000
gui.ResetOnSpawn = false

local back = Instance.new("Frame")
back.Size = UDim2.fromScale(1, 1)
back.BackgroundColor3 = Color3.new(1, 1, 1)
back.BorderSizePixel = 0
back.Parent = gui
local sky = Instance.new("UIGradient")
sky.Rotation = 90
sky.Color = ColorSequence.new({
	ColorSequenceKeypoint.new(0, Color3.fromRGB(6, 8, 28)),
	ColorSequenceKeypoint.new(0.6, Color3.fromRGB(38, 24, 92)),
	ColorSequenceKeypoint.new(1, Color3.fromRGB(150, 60, 170)),
})
sky.Parent = back

local stars = {}
local random = Random.new(7)
for i = 1, 70 do
	local star = Instance.new("Frame")
	local size = random:NextInteger(2, 5)
	star.Size = UDim2.fromOffset(size, size)
	star.Position = UDim2.fromScale(random:NextNumber(), random:NextNumber() * 0.8)
	star.BackgroundColor3 = Color3.new(1, 1, 1)
	star.BorderSizePixel = 0
	local corner = Instance.new("UICorner")
	corner.CornerRadius = UDim.new(1, 0)
	corner.Parent = star
	star.Parent = back
	stars[i] = star
end

local function text(words: string, size: number, y: number, font: Enum.Font): TextLabel
	local label = Instance.new("TextLabel")
	label.BackgroundTransparency = 1
	label.AnchorPoint = Vector2.new(0.5, 0.5)
	label.Position = UDim2.fromScale(0.5, y)
	label.Size = UDim2.new(0.9, 0, 0, size * 1.3)
	label.Font = font
	label.TextScaled = true
	label.TextColor3 = Color3.new(1, 1, 1)
	label.Text = words
	local limit = Instance.new("UITextSizeConstraint")
	limit.MaxTextSize = size
	limit.Parent = label
	label.Parent = back
	return label
end

local rocket = text("🚀", 110, 0.3, Enum.Font.FredokaOne)
local title = text("STARLIFT FACTORY", 84, 0.48, Enum.Font.FredokaOne)
local shine = Instance.new("UIGradient")
shine.Color = ColorSequence.new({
	ColorSequenceKeypoint.new(0, Color3.fromRGB(92, 225, 255)),
	ColorSequenceKeypoint.new(0.5, Color3.fromRGB(255, 255, 255)),
	ColorSequenceKeypoint.new(1, Color3.fromRGB(255, 140, 225)),
})
shine.Parent = title
local tip = text(TIPS[random:NextInteger(1, #TIPS)], 22, 0.78, Enum.Font.GothamMedium)

local bar = Instance.new("Frame")
bar.AnchorPoint = Vector2.new(0.5, 0.5)
bar.Position = UDim2.fromScale(0.5, 0.64)
bar.Size = UDim2.new(0.5, 0, 0, 18)
bar.BackgroundColor3 = Color3.fromRGB(10, 14, 40)
bar.BorderSizePixel = 0
bar.Parent = back
local fill = Instance.new("Frame")
fill.Size = UDim2.fromScale(0.04, 1)
fill.BackgroundColor3 = Color3.new(1, 1, 1)
fill.BorderSizePixel = 0
fill.Parent = bar
local glow = shine:Clone()
glow.Parent = fill
for _, frame in { bar, fill } do
	local corner = Instance.new("UICorner")
	corner.CornerRadius = UDim.new(1, 0)
	corner.Parent = frame
end

gui.Parent = player:WaitForChild("PlayerGui")
ReplicatedFirst:RemoveDefaultLoadingScreen()
task.spawn(function()
	ContentProvider:PreloadAsync({ gui })
end)

local started = os.clock()
local moving = RunService.RenderStepped:Connect(function()
	local t = os.clock() - started
	rocket.Position = UDim2.new(0.5, math.sin(t * 1.7) * 10, 0.3, math.sin(t * 2.6) * 12)
	rocket.Rotation = math.sin(t * 1.3) * 5
	for i, star in stars do
		star.BackgroundTransparency = 0.35 + math.sin(t * 2 + i * 1.7) * 0.35
	end
end)

local function show()
	local amount = tonumber(player:GetAttribute("Loaded")) or 0
	TweenService:Create(fill, TweenInfo.new(0.35), { Size = UDim2.fromScale(math.clamp(amount, 0.04, 1), 1) }):Play()
	if amount >= 1 then
		task.wait(0.4)
		local info = TweenInfo.new(0.6, Enum.EasingStyle.Quad)
		for _, inst in gui:GetDescendants() do
			if inst:IsA("TextLabel") then
				TweenService:Create(inst, info, { TextTransparency = 1 }):Play()
			elseif inst:IsA("Frame") then
				TweenService:Create(inst, info, { BackgroundTransparency = 1 }):Play()
			end
		end
		moving:Disconnect()
		task.wait(0.65)
		gui:Destroy()
	end
end
player:GetAttributeChangedSignal("Loaded"):Connect(show)
show()

-- a new tip now and then
task.spawn(function()
	while gui.Parent do
		task.wait(5)
		tip.Text = TIPS[random:NextInteger(1, #TIPS)]
	end
end)
