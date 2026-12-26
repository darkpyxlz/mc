--!strict
-- Daily tasks, weekly tasks and the voyage: what they ask for, counting, and paying out.
-- Part of the rules in Session.luau, which calls count() whenever a player does something.
--
-- Nothing in here punishes anybody for being away: finished tasks and reached stops that
-- were not collected are paid out when their time is over.

local Calendar = require("@game/ReplicatedStorage/Shared/Calendar")
local Economy = require("@game/ReplicatedStorage/Shared/Economy")
local Items = require("@game/ReplicatedStorage/Shared/Items")
local Research = require("@game/ReplicatedStorage/Shared/Research")
local Rewards = require("@game/ReplicatedStorage/Shared/Rewards")
local Rules = require("@game/ReplicatedStorage/Shared/Rules")
local Scouts = require("@game/ReplicatedStorage/Shared/Scouts")
local Tasks = require("@game/ReplicatedStorage/Shared/Tasks")
local Voyage = require("@game/ReplicatedStorage/Shared/Voyage")

-- what this file needs from a session
export type Host = {
	profile: any,
	env: any,
	dirty: { [string]: boolean },
	coreRate: { [string]: number },
	changes: { any },
	fleet: (Host) -> { { any } },
	give: (Host, any, boolean?) -> any,
	tell: (Host, string, any) -> (),
	help: (Host, string, number?) -> (),
	addXp: (Host, number) -> (),
}

export type Task = { kind: string, goal: number, got: number, claimed: boolean, item: string? }

local Goals = {}

local XP = { 40, 70, 120 }
local WEEKLY_XP = 200

-- What the profile keeps.
function Goals.newTasks(): any
	return { day = 0, list = {} :: { Task }, bonus = false, swapped = false }
end

function Goals.newWeekly(): any
	return { week = 0, list = {} :: { Task }, bonus = false }
end

function Goals.newVoyage(): any
	return { number = 0, ly = 0, claimed = 0 }
end

local function today(s: Host): number
	return Calendar.day(s.env.now())
end

-- Items the factory has been delivering, best ones first: { item, per second }.
-- Right after joining the live numbers are still empty, so the average of this run helps out.
function Goals.goods(s: Host): { { any } }
	local run = s.profile.run
	local out = {}
	for item, total in run.core do
		local info = Items.byId[item]
		local rate = math.max(s.coreRate[item] or 0, total / math.max(120, run.seconds))
		if info and not info.raw and not info.fluid and total >= 10 and rate > 0.03 then
			table.insert(out, { item, rate })
		end
	end
	table.sort(out, function(a: { any }, b: { any }): boolean
		local worthA = Items.byId[a[1]].price * a[2]
		local worthB = Items.byId[b[1]].price * b[2]
		return if worthA == worthB then a[1] < b[1] else worthA > worthB
	end)
	return out
end

-- Turns a choice into a task, or nil when this player cannot do it right now.
local function make(s: Host, choice: Tasks.Choice, weekly: boolean): Task?
	local p = s.profile
	local kind, goal = choice.kind, choice.goal
	local item: string? = nil
	if kind == "upgrade" then
		if not Rules.mkOpen(p, 2) then
			return nil
		end
	elseif kind == "contract" then
		if p.level < Rules.CONTRACT_LEVEL then
			return nil
		end
	elseif kind == "scout" then
		if p.level < Scouts.LEVEL then
			return nil
		end
	elseif kind == "earn" then
		if p.rate <= 0 then
			return nil
		end
		goal = Economy.round(p.rate * 60 * goal)
	elseif kind == "deliver" then
		local goods = Goals.goods(s)
		if #goods == 0 then
			return nil
		end
		local pick = goods[math.min(#goods, math.floor(s.env.random() * math.min(#goods, 4)) + 1)]
		item = pick[1]
		goal = math.clamp(Economy.round(pick[2] * goal), 10, 1e6)
	elseif kind == "research" then
		local open = 0
		for _, node in Research.list do
			local state = Rules.researchState(p, node.id)
			if state == "ready" or state == "active" or weekly and state == "locked" then
				open += 1
			end
		end
		if open < goal then
			return nil
		end
	elseif kind == "stage" then
		if not p.research.rocketry or not weekly and (p.rocket.launched or Rules.canLaunch(p)) then
			return nil
		end
	elseif kind == "launch" then
		if p.stats.launches < 1 then
			return nil
		end
	end
	return { kind = kind, goal = goal, got = 0, claimed = false, item = item }
end

-- A task for one slot that is of another kind than the ones in `avoid`.
local function pick(s: Host, slot: { Tasks.Choice }, avoid: { [string]: boolean }, weekly: boolean): Task
	local choices = {}
	for _, choice in slot do
		if not avoid[choice.kind] then
			local task = make(s, choice, weekly)
			if task then
				table.insert(choices, task)
			end
		end
	end
	if #choices == 0 then
		-- always possible, whatever the player has
		return { kind = "catch", goal = if weekly then 20 else 4, got = 0, claimed = false }
	end
	return choices[math.min(#choices, math.floor(s.env.random() * #choices) + 1)]
end

local function newList(s: Host, slots: { { Tasks.Choice } }, weekly: boolean): { Task }
	local list: { Task } = {}
	local used: { [string]: boolean } = {}
	for i, slot in slots do
		local task = pick(s, slot, used, weekly)
		used[task.kind] = true
		list[i] = task
	end
	return list
end

function Goals.isOpen(s: Host): boolean
	return s.profile.level >= Tasks.LEVEL
end

local function finished(task: Task): boolean
	return task.got >= task.goal
end

-- Light-years ------------------------------------------------------------------------

function Goals.addLy(s: Host, n: number): number
	if not Goals.isOpen(s) then
		return 0
	end
	local voyage = s.profile.voyage
	n *= Voyage.mult(today(s))
	local before = Voyage.reached(voyage.ly)
	voyage.ly += n
	s.dirty.voyage = true
	local reached = Voyage.reached(voyage.ly)
	if reached > before then
		s:tell("stop", { stop = reached })
	end
	return n
end

-- Collects the next stop that was reached.
function Goals.claimStop(s: Host): (boolean, any)
	local voyage = s.profile.voyage
	if voyage.claimed >= Voyage.reached(voyage.ly) then
		return false, "Not there yet"
	end
	voyage.claimed += 1
	s.dirty.voyage = true
	return true, s:give(Voyage.reward(voyage.number, voyage.claimed, s.profile.owned))
end

-- Tasks --------------------------------------------------------------------------------

local function payTask(s: Host, weekly: boolean, i: number): any
	local list = (if weekly then s.profile.weekly else s.profile.tasks).list
	list[i].claimed = true
	s:addXp(if weekly then WEEKLY_XP else XP[i])
	local got = s:give(if weekly then Tasks.weeklyReward else Tasks.dailyRewards[i])
	if not weekly then
		s.profile.stats.tasks += 1
		s.dirty.stats = true
		s:help("task")
		Goals.count(s, "task", 1)
	end
	return got
end

local function payBonus(s: Host, weekly: boolean): any
	(if weekly then s.profile.weekly else s.profile.tasks).bonus = true
	return s:give(if weekly then Tasks.weeklyBonus else Tasks.dailyBonus)
end

local function allClaimed(list: { Task }): boolean
	for _, task in list do
		if not task.claimed then
			return false
		end
	end
	return #list > 0
end

-- i = the task, or 0 for the bonus for all three
function Goals.claim(s: Host, weekly: any, i: any): (boolean, any)
	weekly = weekly == true
	local state = if weekly then s.profile.weekly else s.profile.tasks
	s.dirty.tasks = true
	if i == 0 then
		if state.bonus or not allClaimed(state.list) then
			return false, "Finish all three first"
		end
		return true, payBonus(s, weekly)
	end
	local task = if type(i) == "number" then state.list[i] else nil
	if not task or task.claimed then
		return false, "Already collected"
	elseif not finished(task) then
		return false, "Not finished yet"
	end
	return true, payTask(s, weekly, i)
end

-- Everybody may change one task a day, for free.
function Goals.swap(s: Host, i: any): (boolean, any)
	local state = s.profile.tasks
	local task = if type(i) == "number" then state.list[i] else nil
	if not task or finished(task) then
		return false, "That one is already finished"
	elseif state.swapped then
		return false, "You can change one task a day"
	end
	local avoid: { [string]: boolean } = {}
	for _, other in state.list do
		avoid[other.kind] = true
	end
	state.list[i] = pick(s, Tasks.daily[i], avoid, false)
	state.swapped = true
	s.dirty.tasks = true
	return true
end

-- Somebody did something: n more of this kind.
function Goals.count(s: Host, kind: string, n: number, item: string?)
	for _, weekly in { false, true } do
		local list: { Task } = (if weekly then s.profile.weekly else s.profile.tasks).list
		for i, task in list do
			if task.kind == kind and task.got < task.goal and (not task.item or task.item == item) then
				task.got = math.min(task.goal, task.got + n)
				s.dirty.tasks = true
				if finished(task) then
					s:tell("task", { weekly = weekly, i = i })
				end
			end
		end
	end
end

-- Leaving a planet: its prices, items and rocket are gone, so tasks about them change.
function Goals.travelled(s: Host, from: number, to: number)
	local ratio = Economy.planetPrice(to, s.profile.galaxy) / Economy.planetPrice(from, s.profile.galaxy)
	for _, state in { s.profile.tasks, s.profile.weekly } do
		for _, task in state.list do
			if task.kind == "earn" and not finished(task) then
				task.goal = Economy.round(task.goal * ratio)
				task.got = math.min(task.goal - 1, task.got * ratio)
			end
		end
	end
	local list: { Task } = s.profile.tasks.list
	for i, task in list do
		if (task.kind == "deliver" or task.kind == "stage") and not finished(task) then
			local avoid: { [string]: boolean } = { deliver = true, stage = true }
			for _, other in list do
				avoid[other.kind] = true
			end
			list[i] = pick(s, Tasks.daily[i], avoid, false)
		end
	end
	s.dirty.tasks = true
end

-- Time -----------------------------------------------------------------------------------

-- Pays everything that is finished but was never collected. Returns how many, and the sum.
local function payLeftovers(s: Host, weekly: boolean, paid: any): number
	local state = if weekly then s.profile.weekly else s.profile.tasks
	local n = 0
	for i, task in state.list do
		if finished(task) and not task.claimed then
			Rewards.merge(paid, payTask(s, weekly, i))
			n += 1
		end
	end
	if not state.bonus and allClaimed(state.list) then
		Rewards.merge(paid, payBonus(s, weekly))
	end
	return n
end

-- Starts a new day, week or voyage when it is time. Called every second.
function Goals.refresh(s: Host)
	if not Goals.isOpen(s) then
		return
	end
	local p = s.profile
	local day = today(s)
	local week, number = Calendar.week(day), Calendar.voyage(day)
	local paid: any = {}
	local count = 0
	-- the voyage last: what is paid for old tasks still belongs to the old voyage
	if p.weekly.week ~= week then
		count += payLeftovers(s, true, paid)
	end
	if p.tasks.day ~= day then
		count += payLeftovers(s, false, paid)
	end
	if p.voyage.number ~= number then
		if p.voyage.number > 0 then
			while p.voyage.claimed < Voyage.reached(p.voyage.ly) do
				local _, got = Goals.claimStop(s)
				Rewards.merge(paid, got)
				count += 1
			end
		end
		p.voyage = Goals.newVoyage()
		p.voyage.number = number
		s.dirty.voyage = true
	end
	if p.tasks.day ~= day then
		p.tasks = Goals.newTasks()
		p.tasks.day = day
		p.tasks.list = newList(s, Tasks.daily, false)
		s.dirty.tasks = true
	end
	if p.weekly.week ~= week then
		p.weekly = Goals.newWeekly()
		p.weekly.week = week
		p.weekly.list = newList(s, Tasks.weekly, true)
		s.dirty.tasks = true
	end
	if count > 0 then
		s:tell("leftovers", { count = count, reward = paid })
	end
end

-- every kind needs a text
for _, slots in { Tasks.daily, Tasks.weekly } do
	for _, slot in slots do
		for _, choice in slot do
			assert(Tasks.kinds[choice.kind], choice.kind)
		end
	end
end

return Goals
