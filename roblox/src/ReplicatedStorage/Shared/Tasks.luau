--!strict
-- Daily and weekly tasks. Three of each, picked by the server from what the player can
-- already do (see Server/Goals.luau). Nothing is ever lost: rewards of finished tasks that
-- were not collected are paid out when the day or the week ends.

local Format = require("./Format")
local Items = require("./Items")

export type Kind = {
	icon: string,
	text: string, -- %s = how many
	one: string?, -- when the goal is 1
	go: string?, -- the window that helps with it, or "build"
}

export type Choice = { kind: string, goal: number }

local Tasks = {}

Tasks.LEVEL = 3 -- tasks and the voyage open at this level

Tasks.kinds = {
	mine = { icon = "⛏️", text = "Break %s rocks by hand" },
	catch = { icon = "🌠", text = "Catch %s falling stars" },
	play = { icon = "⏰", text = "Play for %s minutes" },
	surge = { icon = "🌩️", text = "Set off %s Surges", one = "Set off a Surge" },
	place = { icon = "🏗️", text = "Place %s buildings", go = "build" },
	upgrade = { icon = "🔧", text = "Upgrade machines %s times", go = "build" },
	contract = { icon = "📜", text = "Finish %s contracts", one = "Finish a contract", go = "contracts" },
	earn = { icon = "💰", text = "Earn %s" },
	deliver = { icon = "📦", text = "Deliver %s" },
	research = { icon = "🔬", text = "Finish %s research projects", one = "Finish a research project", go = "research" },
	stage = { icon = "🚀", text = "Finish %s rocket stages", one = "Finish a rocket stage", go = "rocket" },
	launch = { icon = "🚀", text = "Launch %s rockets", one = "Launch a rocket", go = "rocket" },
	scout = { icon = "🛸", text = "Send out %s scouts", one = "Send out a scout", go = "explore" },
	relic = { icon = "🏺", text = "Find %s relics", one = "Find a relic", go = "explore" },
	task = { icon = "🎯", text = "Finish %s daily tasks" },
} :: { [string]: Kind }

-- What each slot of a day picks from. earn = minutes of income, deliver = seconds of production.
Tasks.daily = {
	{
		{ kind = "mine", goal = 30 }, { kind = "catch", goal = 2 }, { kind = "play", goal = 10 },
		{ kind = "surge", goal = 2 }, { kind = "place", goal = 15 },
	},
	{
		{ kind = "upgrade", goal = 6 }, { kind = "contract", goal = 2 }, { kind = "deliver", goal = 240 },
		{ kind = "earn", goal = 8 }, { kind = "research", goal = 1 }, { kind = "catch", goal = 5 }, { kind = "scout", goal = 2 },
	},
	{
		{ kind = "contract", goal = 4 }, { kind = "earn", goal = 25 }, { kind = "stage", goal = 1 },
		{ kind = "deliver", goal = 900 }, { kind = "surge", goal = 6 }, { kind = "mine", goal = 120 },
	},
} :: { { Choice } }

Tasks.weekly = {
	{ { kind = "task", goal = 8 } },
	{ { kind = "contract", goal = 12 }, { kind = "earn", goal = 150 }, { kind = "surge", goal = 20 } },
	{
		{ kind = "scout", goal = 8 }, { kind = "relic", goal = 5 }, { kind = "catch", goal = 20 }, { kind = "research", goal = 3 },
		{ kind = "stage", goal = 4 }, { kind = "launch", goal = 1 },
	},
} :: { { Choice } }

-- ly = light-years for the voyage
Tasks.dailyRewards = { { ly = 40, flux = 4, minutes = 2 }, { ly = 60, flux = 6, minutes = 4 }, { ly = 100, flux = 10, minutes = 8 } } :: { any }
Tasks.dailyBonus = { ly = 50, flux = 10, boost = 10 } :: any -- for all three
Tasks.weeklyReward = { ly = 200, flux = 20 } :: any
Tasks.weeklyBonus = { flux = 40, relic = "choir" } :: any

-- What a task asks for, in words. task = { kind, goal, item }
function Tasks.describe(task: any): string
	local kind = Tasks.kinds[task.kind]
	if task.goal == 1 and kind.one then
		return kind.one
	end
	local what = if task.kind == "earn"
		then Format.credits(task.goal)
		elseif task.kind == "deliver" then `{Format.short(task.goal)} {Items.name(task.item)}`
		else Format.short(task.goal)
	return (string.gsub(kind.text, "%%s", what))
end

return Tasks
