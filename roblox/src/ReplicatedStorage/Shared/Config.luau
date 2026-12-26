--!strict
-- ============================================================================
--  STARLIFT FACTORY - SETTINGS YOU CAN CHANGE
-- ============================================================================
--  1. Publish the game, then create your passes, products and badges on
--     create.roblox.com (or run tools/setup.mjs, which does it for you).
--  2. Paste each ID over the 0 next to it. SETUP.md has all the steps.
--
--  An ID of 0 means "not set up yet": players never see that item. In Studio its
--  button says "Test (no ID)" and gives you the item for free, so you can try it.
--
--  Prices here are only suggestions for the setup script. The shop always shows
--  the real price from Roblox.
-- ============================================================================

local Config = {}

Config.GAME_NAME = "Starlift Factory"

-- Your group's ID (0 = none). Members of the group get 5% more credits.
Config.GROUP_ID = 0

-- ---------------------------------------------------------------- Game passes
-- One-time purchases that last forever.
Config.passes = {
	double_credits = {
		id = 0, name = "2x Credits", robux = 399, icon = "💰", color = 0xFFC83D, order = 1, tag = "BEST VALUE",
		desc = "Everything you sell earns double. Forever.",
	},
	vip = {
		id = 0, name = "VIP Engineer", robux = 249, icon = "👑", color = 0xFF6BD6, order = 2,
		desc = "+20% credits, 50 Flux every day, a gold name tag, the Royal belt glow and an extra contract.",
	},
	builder_drones = {
		id = 0, name = "Builder Drones", robux = 349, icon = "🛸", color = 0x5CE1FF, order = 3,
		desc = "After a launch, drones rebuild your saved factory for you as credits come in. Also 12 blueprint slots.",
	},
	night_shift = {
		id = 0, name = "Night Shift", robux = 199, icon = "🌙", color = 0x8F7BFF, order = 4,
		desc = "Your factory earns 100% while you are away, for up to 14 hours.",
	},
	mining_drone = {
		id = 0, name = "Mining Drone", robux = 199, icon = "🤖", color = 0x6BFF9E, order = 5,
		desc = "A little friend that mines for you, keeps your Surge charged and grabs meteors.",
	},
	mega_island = {
		id = 0, name = "Mega Island", robux = 299, icon = "🏝️", color = 0x57C84D, order = 6,
		desc = "Unlocks land level 6 on every planet: the richest ore, 4x as fast.",
	},
	jetpack = {
		id = 0, name = "Jetpack", robux = 149, icon = "🎒", color = 0xFF7A3D, order = 7,
		desc = "Hold jump to fly over your factory.",
	},
} :: { [string]: any }

-- ------------------------------------------------------------ Developer products
-- Can be bought again and again.
--   flux    = Flux added          hours   = hours of your current income, paid at once
--   server  = minutes of 2x credits for everyone in the server
--   boost   = minutes of 2x credits for the buyer    once = can only be bought one time
Config.products = {
	starter = {
		id = 0, name = "Starter Pack", robux = 79, icon = "🎁", color = 0xFF6BD6, order = 1, once = true,
		flux = 400, hours = 0.5, boost = 60, cosmetic = "belt_nova",
		desc = "400 Flux, 1 hour of 2x credits, a pile of credits and the Nova belt glow. One per player.",
	},
	flux_1 = { id = 0, name = "Handful of Flux", robux = 49, icon = "💎", color = 0x5CC8FF, order = 2, flux = 100, desc = "100 Flux" },
	flux_2 = { id = 0, name = "Bag of Flux", robux = 199, icon = "💎", color = 0x5CC8FF, order = 3, flux = 480, desc = "480 Flux (+18%)" },
	flux_3 = { id = 0, name = "Crate of Flux", robux = 449, icon = "💎", color = 0x8F7BFF, order = 4, flux = 1250, desc = "1,250 Flux (+36%)", tag = "POPULAR" },
	flux_4 = { id = 0, name = "Vault of Flux", robux = 999, icon = "💎", color = 0xFFC83D, order = 5, flux = 3200, desc = "3,200 Flux (+57%)" },
	warp_1 = { id = 0, name = "Time Warp: 1 hour", robux = 49, icon = "⏩", color = 0x6BFF9E, order = 6, hours = 1, desc = "Get 1 hour of income right now." },
	warp_2 = { id = 0, name = "Time Warp: 4 hours", robux = 149, icon = "⏩", color = 0x6BFF9E, order = 7, hours = 4, desc = "Get 4 hours of income right now." },
	warp_3 = { id = 0, name = "Time Warp: 12 hours", robux = 349, icon = "⏩", color = 0xFFC83D, order = 8, hours = 12, desc = "Get 12 hours of income right now.", tag = "BEST VALUE" },
	server_boost = {
		id = 0, name = "Server Party", robux = 99, icon = "🎉", color = 0xFF7A3D, order = 9, server = 15,
		desc = "2x credits for EVERYONE in this server for 15 minutes. Your name goes up in lights!",
	},
	-- Given for watching a video ad (see the setup guide). Hide it from your Roblox shop page.
	ad_reward = { id = 0, name = "Ad Reward", robux = 25, icon = "📺", color = 0x5CC8FF, order = 99, hidden = true, boost = 10, flux = 10, desc = "10 minutes of 2x credits and 10 Flux" },
} :: { [string]: any }

-- -------------------------------------------------------------------- Extras
-- Rewarded video ads: turn on after Roblox approves your game for ads.
Config.ADS_ENABLED = false
Config.AD_PLACEMENT_ID = 0
-- Offer Roblox Plus in the shop. Roblox pays you when someone subscribes in your game.
Config.OFFER_ROBLOX_PLUS = true

-- "Your scout is back!" notifications for players of 13 and older who ask for them.
-- Make the text on create.roblox.com and paste its ID here ("" = off). SETUP.md has the steps.
Config.NOTIFY_SCOUT = ""

-- Badges: create them on create.roblox.com and paste the IDs.
Config.badges = {
	welcome = { id = 0, name = "Welcome, Engineer", desc = "Join the game for the first time." },
	first_launch = { id = 0, name = "Liftoff!", desc = "Launch your first rocket." },
	cinder = { id = 0, name = "Out of the Fire", desc = "Launch the Kestrel from Cinder." },
	glacia = { id = 0, name = "Ice Breaker", desc = "Launch the Heron from Glacia." },
	auric = { id = 0, name = "Golden Wings", desc = "Launch the Condor from Auric." },
	nyx = { id = 0, name = "Starlift", desc = "Launch the Starlifter from Nyx." },
	meteor = { id = 0, name = "Catch a Falling Star", desc = "Collect a meteor." },
	millionaire = { id = 0, name = "Millionaire", desc = "Earn 1,000,000 credits." },
	voyager = { id = 0, name = "Voyager", desc = "Reach the last stop of a voyage." },
	curator = { id = 0, name = "Curator", desc = "Find all 40 relics." },
	nova = { id = 0, name = "Together We Shine", desc = "Be there when the Nova bursts." },
} :: { [string]: any }

-- Codes players can type in the Rewards window. Codes are not case sensitive.
-- until_ = last day it works, as "YYYY-MM-DD" (leave out for no end date)
Config.codes = {
	LIFTOFF = { flux = 50, credits = 250 },
	STARLIFT = { flux = 75, boost = 15 },
	FACTORY = { boost = 20 },
} :: { [string]: any }

-- -------------------------------------------------------------------- Tuning
Config.TICKS_PER_SECOND = 4 -- factory updates per second
Config.MAX_BUILDINGS = 1500 -- per island
Config.AUTOSAVE_SECONDS = 90
Config.EVENT_EVERY_SECONDS = 420 -- time between server events
Config.OFFLINE_RATE = 0.3 -- share of normal income while away
Config.OFFLINE_HOURS = 2
Config.FRIEND_BONUS = 0.1 -- per friend in the server, up to 5
Config.DATA_STORE = "StarliftFactory_v1" -- change this to wipe everybody's progress

return Config
