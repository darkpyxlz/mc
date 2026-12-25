--!strict
-- Everything that involves Robux: game passes, developer products, Roblox Plus and video ads.

local AdService = game:GetService("AdService")
local MarketplaceService = game:GetService("MarketplaceService")
local PolicyService = game:GetService("PolicyService")

local Config = require("@game/ReplicatedStorage/Shared/Config")

local Shop = {}

export type Hooks = {
	-- a pass was bought just now
	pass: (player: Player, key: string) -> (),
	-- Gives a product. Must return true only when it is safely saved. Called again with the
	-- same receipt until it does.
	product: (userId: number, key: string, receipt: string) -> boolean,
	plus: (player: Player, active: boolean) -> (),
}

local passById: { [number]: string } = {}
for key, pass in Config.passes do
	if pass.id ~= 0 then
		passById[pass.id] = key
	end
end
local productById: { [number]: string } = {}
for key, product in Config.products do
	if product.id ~= 0 then
		productById[product.id] = key
	end
end

function Shop.start(hooks: Hooks)
	MarketplaceService.PromptGamePassPurchaseFinished:Connect(function(player: any, id: number, bought: boolean)
		local key = passById[id]
		if bought and key then
			hooks.pass(player, key)
		end
	end)

	MarketplaceService.PromptRobloxSubscriptionPurchaseFinished:Connect(function(player: Player)
		task.delay(3, function()
			hooks.plus(player, player.HasRobloxSubscription)
		end)
	end)

	-- Roblox calls this for every product bought, and again whenever a player joins, until we
	-- answer PurchaseGranted. That makes sure nobody ever pays for nothing.
	MarketplaceService.ProcessReceipt = function(receipt: any): Enum.ProductPurchaseDecision
		local key = productById[receipt.ProductId]
		if not key then
			warn(`[Shop] product {receipt.ProductId} is not in Config.products`)
			return Enum.ProductPurchaseDecision.NotProcessedYet
		end
		local ok, granted = pcall(hooks.product, receipt.PlayerId, key, tostring(receipt.PurchaseId))
		if ok and granted then
			return Enum.ProductPurchaseDecision.PurchaseGranted
		end
		if not ok then
			warn(`[Shop] {granted}`)
		end
		return Enum.ProductPurchaseDecision.NotProcessedYet
	end
end

-- Looks up which passes somebody owns. found() runs for every pass they have.
function Shop.checkPasses(player: Player, found: (key: string) -> ())
	for key, pass in Config.passes do
		if pass.id ~= 0 then
			task.spawn(function()
				for try = 1, 4 do
					local ok, owned = pcall(function(): boolean
						return MarketplaceService:UserOwnsGamePassAsync(player.UserId, pass.id)
					end)
					if ok then
						if owned then
							found(key)
						end
						return
					end
					task.wait(3 * try)
				end
			end)
		end
	end
end

-- Shows a video ad. The reward comes through ProcessReceipt like any other product.
function Shop.watchAd(player: Player): (boolean, any)
	local product = Config.products.ad_reward
	if not Config.ADS_ENABLED or product.id == 0 then
		return false, "No videos right now"
	end
	local okPolicy, policy = pcall(function(): any
		return PolicyService:GetPolicyInfoForPlayerAsync(player)
	end)
	if not okPolicy or policy.AreAdsAllowed == false then
		return false, "No videos right now"
	end
	local ok, result = pcall(function(): any
		local reward = AdService:CreateAdRewardFromDevProductId(product.id)
		local placement: any = if Config.AD_PLACEMENT_ID ~= 0 then Config.AD_PLACEMENT_ID else nil
		return AdService:ShowRewardedVideoAdAsync(player, reward, placement)
	end)
	if ok and result == Enum.ShowAdResult.ShowCompleted then
		return true, {}
	end
	return false, "No videos right now"
end

return Shop
