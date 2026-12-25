--!strict
-- Daily rewards, playtime gifts, achievements and player titles.
-- minutes = that many minutes of your own income (so rewards stay useful all game long)

local Rewards = {}

-- One per day in a row. After day 7 it starts over, and every full week adds 10% Flux.
Rewards.daily = {
	{ flux = 15, minutes = 5 },
	{ flux = 20, minutes = 8 },
	{ boost = 15, flux = 20 },
	{ flux = 35, minutes = 12 },
	{ boost = 30, flux = 25 },
	{ flux = 50, minutes = 20 },
	{ flux = 120, boost = 60 },
} :: { { [string]: number } }

-- Free gifts for playing, reset every day. at = minutes played today.
Rewards.gifts = {
	{ at = 3, minutes = 2 },
	{ at = 8, flux = 10 },
	{ at = 15, boost = 5 },
	{ at = 25, flux = 15, minutes = 5 },
	{ at = 40, boost = 10, flux = 10 },
	{ at = 60, flux = 30, minutes = 10 },
	{ at = 90, flux = 50, boost = 15 },
} :: { { [string]: number } }

export type Achievement = { id: string, name: string, icon: string, text: string, stat: string, goals: { number }, flux: { number } }

local function a(id, name, icon, text, stat, goals, flux): Achievement
	return { id = id, name = name, icon = icon, text = text, stat = stat, goals = goals, flux = flux }
end

-- stat = a lifetime counter kept by the server
Rewards.achievements = {
	a("miner", "Rock Star", "⛏️", "Break %s rocks by hand", "mined", { 100, 1000, 10000 }, { 15, 40, 120 }),
	a("builder", "Architect", "🏗️", "Place %s buildings", "placed", { 100, 1000, 5000, 20000 }, { 15, 40, 80, 200 }),
	a("tycoon", "Tycoon", "💰", "Earn %s credits", "earned", { 1e4, 1e6, 1e9, 1e12 }, { 15, 40, 100, 250 }),
	a("maker", "Mass Production", "🏭", "Make %s items in machines", "made", { 1000, 25000, 500000, 1e7 }, { 15, 40, 100, 250 }),
	a("dealer", "Deal Maker", "📜", "Finish %s contracts", "contracts", { 5, 25, 100, 400 }, { 15, 50, 120, 300 }),
	a("pilot", "Rocketeer", "🚀", "Launch %s rockets", "launches", { 1, 5, 20, 50 }, { 30, 100, 250, 600 }),
	a("scholar", "Scholar", "📚", "Finish %s research projects", "research", { 5, 15, 30, 48 }, { 15, 40, 100, 250 }),
	a("surger", "Storm Chaser", "🌩️", "Set off %s Surges", "surges", { 5, 50, 300 }, { 15, 50, 150 }),
	a("meteor", "Star Catcher", "☄️", "Collect %s meteors", "meteors", { 5, 50, 300 }, { 15, 50, 150 }),
	a("loyal", "Regular", "📅", "Claim %s daily rewards", "dailies", { 3, 10, 30, 100 }, { 20, 60, 150, 400 }),
	a("upgrader", "Overkill", "🔧", "Upgrade machines %s times", "upgrades", { 10, 100, 1000 }, { 15, 60, 200 }),
	a("time", "Night Owl", "⏰", "Play for %s minutes", "minutes", { 60, 600, 3000 }, { 20, 100, 300 }),
} :: { Achievement }

Rewards.titles = {
	{ 1, "Rookie", 0xB8C7E0 },
	{ 5, "Tinkerer", 0x7CFFB2 },
	{ 10, "Mechanic", 0x5CC8FF },
	{ 15, "Engineer", 0x8F9BFF },
	{ 20, "Foreman", 0xC07BFF },
	{ 30, "Chief Engineer", 0xFF6BD6 },
	{ 40, "Rocket Scientist", 0xFF8A4C },
	{ 50, "Industrialist", 0xFFC83D },
	{ 65, "Star Architect", 0xFFF07A },
	{ 80, "Galaxy Builder", 0x5CFFF0 },
	{ 100, "Cosmic Legend", 0xFFFFFF },
} :: { { any } }

function Rewards.title(level: number): (string, number)
	local name, color = "Rookie", 0xB8C7E0
	for _, row in Rewards.titles do
		if level >= row[1] then
			name, color = row[2], row[3]
		end
	end
	return name, color
end

-- XP needed to go from this level to the next
function Rewards.xpFor(level: number): number
	return 100 + 40 * level
end

return Rewards
