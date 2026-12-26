--!strict
-- Runs the game: players joining and leaving, saving, the factory clock, server events and
-- everything players ask for. The rules themselves are in Session.luau.

local BadgeService = game:GetService("BadgeService")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")
local Workspace = game:GetService("Workspace")

local Config = require("@game/ReplicatedStorage/Shared/Config")
local Events = require("@game/ReplicatedStorage/Shared/Events")
local Flights = require("@game/ReplicatedStorage/Shared/Flights")
local Format = require("@game/ReplicatedStorage/Shared/Format")
local Grid = require("@game/ReplicatedStorage/Shared/Grid")
local Nova = require("@game/ReplicatedStorage/Shared/Nova")
local Perks = require("@game/ReplicatedStorage/Shared/Perks")
local Places = require("@game/ReplicatedStorage/Shared/Places")
local Planets = require("@game/ReplicatedStorage/Shared/Planets")
local Quests = require("@game/ReplicatedStorage/Shared/Quests")
local Relics = require("@game/ReplicatedStorage/Shared/Relics")
local Voyage = require("@game/ReplicatedStorage/Shared/Voyage")
local Analytics = require("@game/ServerScriptService/Server/Analytics")
local Boards = require("@game/ServerScriptService/Server/Boards")
local Cheats = require("@game/ServerScriptService/Server/Cheats")
local Invites = require("@game/ServerScriptService/Server/Invites")
local Notify = require("@game/ServerScriptService/Server/Notify")
local NovaCharge = require("@game/ServerScriptService/Server/NovaCharge")
local Plots = require("@game/ServerScriptService/Server/Plots")
local Session = require("@game/ServerScriptService/Server/Session")
local Shop = require("@game/ServerScriptService/Server/Shop")
local Store = require("@game/ServerScriptService/Server/Store")
local View = require("@game/ServerScriptService/Server/View")

local remotes = ReplicatedStorage:WaitForChild("Remotes")
local requestRemote = remotes:WaitForChild("Request") :: RemoteFunction
local pushRemote = remotes:WaitForChild("Push") :: RemoteEvent

local STUDIO = RunService:IsStudio()
local STEP = 1 / Config.TICKS_PER_SECOND

type Drop = { kind: string, lands: number, ends: number }
type Record = {
	player: Player,
	plot: number,
	session: Session.Session?,
	ready: boolean, -- the client has the full picture and wants updates
	out: { any }, -- messages waiting to be sent
	early: { any }, -- news from before the client was ready
	sentAt: { [string]: number },
	mults: string,
	clock: number,
	seconds: number,
	tokens: number, -- how many requests this player may still make
	tokensAt: number,
	minedAt: number,
	drops: { [number]: Drop },
	nextDrop: number,
	savedAt: number,
	saving: boolean,
	closing: boolean,
	lost: boolean,
	friends: { [Player]: boolean },
}

local records: { [Player]: Record } = {}
local serverEvent: { id: string, ends: number }? = nil
local party: { ends: number, by: string } = { ends = 0, by = "" }
local dropId = 0
local nova = NovaCharge.new()
local novaSent = "" -- what clients last heard about it

Plots.buildPlaza()

-- Messages --------------------------------------------------------------------------

local function send(record: Record, message: { any })
	if record.ready then
		table.insert(record.out, message)
	elseif message[1] == "note" and #record.early < 20 then
		table.insert(record.early, message) -- news waits until the game is on the screen
	end
end

local function flush(record: Record)
	if #record.out > 0 then
		local out = record.out
		record.out = {}
		pushRemote:FireClient(record.player, out)
	end
end

local function broadcast(message: { any }, except: Record?)
	for _, record in records do
		if record ~= except then
			send(record, message)
		end
	end
end

local function plotInfo(record: Record): any
	local session = record.session :: Session.Session
	local profile = session.profile
	local ids = table.create(#session.factory.list)
	for i, entity in session.factory.list do
		ids[i] = tostring(entity.id)
	end
	return {
		id = record.player.UserId,
		name = record.player.DisplayName,
		planet = profile.planet,
		galaxy = profile.galaxy,
		land = profile.land,
		look = profile.equipped,
		layout = session.factory:encode(),
		ids = table.concat(ids, ","),
		done = profile.rocket.done,
		launched = profile.rocket.launched,
		museum = Relics.pack(profile.relics),
		fleet = session:fleet(),
		loved = profile.stats.loved,
	}
end

-- Sends building changes to everybody, and changed parts of the profile to their owner.
local function sync(record: Record, atOnce: boolean?)
	local session = record.session
	if not session then
		return
	end
	if #session.changes > 0 then
		local changes = session.changes
		session.changes = {}
		broadcast({ "changes", record.plot, changes })
	end
	if record.ready then
		local changed = View.changed(session, record.sentAt, os.clock(), atOnce)
		if changed then
			send(record, { "state", changed })
		end
	end
end

-- Characters ----------------------------------------------------------------------------

local function humanoidOf(player: Player): Humanoid?
	local character = player.Character
	return if character then character:FindFirstChildOfClass("Humanoid") else nil
end

local function applySpeed(record: Record)
	local humanoid = humanoidOf(record.player)
	local session = record.session
	if humanoid and session then
		humanoid.WalkSpeed = 22 * (1 + Perks.value(session.profile.perks, "agility") / 100)
		humanoid.UseJumpPower = false
		humanoid.JumpHeight = 9
	end
end

local function moveTo(player: Player, spot: CFrame)
	local character = player.Character
	if character then
		character:PivotTo(spot)
		local root = character:FindFirstChild("HumanoidRootPart")
		if root and root:IsA("BasePart") then
			root.AssemblyLinearVelocity = Vector3.zero
		end
	end
end

local function spawnCharacter(record: Record)
	local player = record.player
	if record.closing or player.Parent ~= Players then
		return
	end
	player.RespawnLocation = Plots.spawnPoint(record.plot)
	local ok, problem = pcall(function()
		player:LoadCharacterAsync()
	end)
	if not ok then
		warn(`[Main] could not load {player.Name}'s character: {problem}`)
		return
	end
	moveTo(player, Plots.spawnCFrame(record.plot))
	applySpeed(record)
	local humanoid = humanoidOf(player)
	if humanoid then
		humanoid.Died:Once(function()
			task.wait(2)
			spawnCharacter(record)
		end)
	end
end

-- shown above the player's head and in the player list
local function showStats(record: Record)
	local session = record.session
	if not session then
		return
	end
	local player, profile = record.player, session.profile
	player:SetAttribute("Level", profile.level)
	player:SetAttribute("Vip", session.passes.vip == true)
	player:SetAttribute("Plot", record.plot)
	local folder = player:FindFirstChild("leaderstats")
	if not folder then
		folder = Instance.new("Folder")
		folder.Name = "leaderstats"
		for _, row in { { "Credits", "StringValue" }, { "Level", "IntValue" }, { "Rockets", "IntValue" } } do
			local value = Instance.new(row[2])
			value.Name = row[1]
			value.Parent = folder
		end
		folder.Parent = player
	end
	local stats = folder :: any
	stats.Credits.Value = Format.credits(profile.credits)
	stats.Level.Value = profile.level
	stats.Rockets.Value = profile.stats.launches
end

-- Badges -------------------------------------------------------------------------------------

local function award(player: Player, key: string)
	local badge = Config.badges[key]
	if badge and badge.id ~= 0 then
		task.spawn(function()
			pcall(function()
				if not BadgeService:UserHasBadgeAsync(player.UserId, badge.id) then
					BadgeService:AwardBadgeAsync(player.UserId, badge.id)
				end
			end)
		end)
	end
end

-- Saving ---------------------------------------------------------------------------------------

local saving = 0 -- saves running right now

local function save(record: Record, release: boolean): string
	local session = record.session
	if not session or record.lost then
		return "lost"
	end
	saving += 1
	while record.saving do
		task.wait(0.1)
	end
	record.saving = true
	record.savedAt = os.clock()
	local result = Store.save(record.player.UserId, session:save(), release)
	record.saving = false
	saving -= 1
	if result == "lost" then
		record.lost = true
		record.player:Kick("Your factory was opened on another server. Please join again.")
	elseif result == "ok" then
		task.spawn(Boards.submit, record.player.UserId, session.profile)
	end
	return result
end

-- Server events --------------------------------------------------------------------------------------

local function eventMessage(): any
	return serverEvent or false
end

local function applyEvent(record: Record)
	local session = record.session
	if not session then
		return
	end
	local def = if serverEvent then Events.byId[serverEvent.id] else nil
	session.event = if def then { kind = def.id, sell = def.sell, power = def.power } else nil
	session:applyBonuses()
end

-- Something falls from the sky that only this player can pick up.
local function dropFor(record: Record, kind: string)
	local session = record.session
	if not session or session.profile.rocket.launched then
		return
	end
	local half = Grid.LAND[session.profile.land]
	local x, z = 0, 0
	for _ = 1, 12 do
		x = math.random(-half, half - 1)
		z = math.random(-half, half - 1)
		if not Grid.isCore(x, z) and not session.factory.cells[Grid.key(x, 0, z)] then
			break
		end
	end
	dropId += 1
	local now = Workspace:GetServerTimeNow()
	local drop = { kind = kind, lands = now + 2.5, ends = now + 50 }
	record.drops[dropId] = drop
	local sx, _, sz = Grid.cellCenter(x, 0, z)
	send(record, { "drop", { id = dropId, kind = kind, x = sx, z = sz, lands = drop.lands, ends = drop.ends } })
end

local function catch(record: Record, id: any): (boolean, any)
	local drop = if type(id) == "number" then record.drops[id] else nil
	local session = record.session
	if not drop or not session then
		return false, ""
	end
	local now = Workspace:GetServerTimeNow()
	if now < drop.lands - 1 then
		return false, ""
	end
	record.drops[id] = nil
	if now > drop.ends + 3 then
		return false, ""
	end
	award(record.player, "meteor")
	return true, { kind = drop.kind, reward = session:meteor(drop.kind) }
end

local function startEvent(id: string)
	local def = Events.byId[id]
	if not def or serverEvent then
		return
	end
	local mine = { id = id, ends = Workspace:GetServerTimeNow() + def.seconds }
	serverEvent = mine
	for _, record in records do
		applyEvent(record)
	end
	broadcast({ "event", mine })
	if def.drops then
		for _ = 1, def.drops do
			task.wait((def.seconds - 12) / def.drops)
			for _, record in records do
				dropFor(record, if def.id == "aurora" then "flux" else "meteor")
			end
		end
		task.wait(12)
	else
		task.wait(def.seconds)
	end
	if serverEvent == mine then
		serverEvent = nil
		for _, record in records do
			applyEvent(record)
		end
		broadcast({ "event", false })
	end
end

local function startParty(minutes: number, by: string)
	local now = Workspace:GetServerTimeNow()
	party = { ends = math.max(now, party.ends) + minutes * 60, by = by }
	broadcast({ "party", party })
	broadcast({ "say", `🎉 {by} started a Server Party: 2x credits for everyone!`, 0xFF7A3D })
end

-- The Nova: everybody charges it together --------------------------------------------------------------------

local function playersIn(): number
	local n = 0
	for _, record in records do
		if record.session then
			n += 1
		end
	end
	return n
end

local function novaMessage(): any
	return { charge = nova.charge, goal = Nova.goal(playersIn()) }
end

local function burstNova()
	local players = playersIn()
	local names = nova:burst()
	broadcast({ "nova", novaMessage() })
	broadcast({ "burst", { minutes = Nova.minutes(players), names = names } })
	for _, record in records do
		local session = record.session
		if session then
			session:tell("nova", { reward = session:nova(players), minutes = Nova.minutes(players) })
			award(record.player, "nova")
		end
	end
	-- a few stars fall as well
	for _ = 1, 3 do
		task.wait(4)
		for _, record in records do
			dropFor(record, "meteor")
		end
	end
end

-- once a second
local function stepNova()
	if nova:isFull(playersIn()) then
		task.spawn(burstNova)
	else
		local message = novaMessage()
		local text = `{math.floor(message.charge)}/{message.goal}`
		if text ~= novaSent then
			novaSent = text
			broadcast({ "nova", message })
		end
	end
end

-- Joining ------------------------------------------------------------------------------------------------

-- what the dashboard counts: which of the features people really use
local COUNTED: { [string]: string } = {
	task = "TaskDone", stop = "VoyageStop", relic = "RelicFound", scout_left = "ScoutSent", contract = "ContractDone",
}

local function notifier(record: Record): (string, any) -> ()
	return function(kind: string, data: any)
		if COUNTED[kind] then
			Analytics.count(record.player, COUNTED[kind])
		end
		send(record, { "note", kind, data })
		local session = record.session
		if not session then
			return
		end
		if kind == "quest" and session.profile.planet == 1 and session.profile.galaxy == 0 then
			Analytics.onboarding(record.player, data.index, Quests.planets[1][data.index].id)
		elseif kind == "level" then
			showStats(record)
		elseif kind == "stop" and data.stop >= #Voyage.stops then
			award(record.player, "voyager")
		elseif kind == "museum" then
			award(record.player, "curator")
		end
	end
end

local function countFriends(record: Record)
	local n = 0
	for other in record.friends do
		if records[other] then
			n += 1
		end
	end
	if record.session then
		record.session.friends = n
	end
end

local function findFriends(record: Record)
	for _, other in records do
		if other ~= record and record.player.UserId > 0 and other.player.UserId > 0 then
			local ok, friends = pcall(function(): boolean
				return record.player:IsFriendsWithAsync(other.player.UserId)
			end)
			if ok and friends then
				record.friends[other.player] = true
				other.friends[record.player] = true
				countFriends(other)
			end
		end
	end
	countFriends(record)
end

local function leave(record: Record)
	if record.closing then
		return
	end
	record.closing = true
	records[record.player] = nil
	record.ready = false
	broadcast({ "plot", record.plot, false })
	for _, other in records do
		other.friends[record.player] = nil
		countFriends(other)
	end
	local session = record.session
	local at = if session and Notify.on then Notify.moment(session.profile, os.time()) else nil
	if session then
		session.profile.flags.notice = at ~= nil
	end
	save(record, true)
	Plots.release(record.plot)
	if at then
		Notify.plan(record.player.UserId, at)
	end
end

local function recordOf(userId: number): Record?
	for player, record in records do
		if player.UserId == userId then
			return record
		end
	end
	return nil
end

-- Presents for a new player who followed an invite, and for the friend who sent it.
local function welcomeInvited(record: Record, isNew: boolean)
	local player = record.player
	local session = record.session :: Session.Session
	local ok, friend = pcall(function(): number?
		return (player:GetJoinData() :: any).ReferredByPlayerId
	end)
	if isNew and ok and type(friend) == "number" and friend > 0 and friend ~= player.UserId then
		local here = recordOf(friend)
		session:wasInvited(if here then here.player.DisplayName else "Your friend")
		if here and here.session then
			here.session:didInvite(1)
		else
			Invites.add(friend)
		end
	end
	local waiting = Invites.take(player.UserId)
	if waiting > 0 and not record.closing then
		session:didInvite(waiting)
	end
end

local function join(player: Player)
	if records[player] then
		return
	end
	local plot = Plots.claim(player)
	if not plot then
		player:Kick("This server is full. Please try another one.")
		return
	end
	local now = os.clock()
	local record: Record = {
		player = player,
		plot = plot,
		session = nil,
		ready = false,
		out = {},
		early = {},
		sentAt = {},
		mults = "",
		clock = (plot % Config.TICKS_PER_SECOND) * STEP / Config.TICKS_PER_SECOND, -- spread the work over frames
		seconds = 0,
		tokens = 60,
		tokensAt = now,
		minedAt = 0,
		drops = {},
		nextDrop = 100,
		savedAt = now,
		saving = false,
		closing = false,
		lost = false,
		friends = {},
	}
	records[player] = record

	local profile, result = Store.load(player.UserId, function()
		return records[player] == record
	end)
	if records[player] ~= record then
		if result == "ok" and profile then
			-- left while loading: hand the save back untouched
			Store.save(player.UserId, profile, true)
		end
		return
	end
	if result == "failed" then
		records[player] = nil
		record.closing = true
		Plots.release(plot)
		player:Kick("Roblox could not load your factory just now. Nothing is lost - please join again in a minute.")
		return
	end

	local isNew = profile == nil
	local loaded = if profile then Session.migrate(profile, os.time()) else Session.newProfile(os.time())
	local session = Session.new(loaded, {
		now = function(): number
			return os.time()
		end,
		random = function(): number
			return math.random()
		end,
		notify = notifier(record),
	})
	record.session = session
	session.serverBoost = Workspace:GetServerTimeNow() < party.ends
	session.plus = player.HasRobloxSubscription
	applyEvent(record)
	showStats(record)
	broadcast({ "plot", plot, plotInfo(record) }, record)
	award(player, "welcome")
	if isNew then
		Analytics.count(player, "NewPlayer")
	end

	Shop.checkPasses(player, function(key)
		if not record.closing then
			session:setPass(key, true)
			showStats(record)
		end
	end)
	task.spawn(findFriends, record)
	task.spawn(welcomeInvited, record, isNew)
	if session.profile.flags.notice then
		session.profile.flags.notice = false
		task.spawn(Notify.cancel, player.UserId)
	end
	if Config.GROUP_ID ~= 0 then
		task.spawn(function()
			local ok, member = pcall(function(): boolean
				return player:IsInGroupAsync(Config.GROUP_ID)
			end)
			session.group = ok and member
		end)
	end
	spawnCharacter(record)
end

-- What players can ask for ------------------------------------------------------------------------------------

type Command = (Record, Session.Session, ...any) -> (boolean, any)

-- keeps the Flux numbers on the dashboard honest without touching the rules
local function spending(what: string, run: (Session.Session, any) -> (boolean, any)): Command
	return function(record, session, a)
		local before = session.profile.flux
		local ok, result = run(session, a)
		Analytics.flux(record.player, session.profile.flux - before, session.profile.flux, "Shop", what)
		return ok, result
	end
end

local SETTINGS: { [string]: string } = {
	music = "number", sound = "number", quality = "number", shake = "boolean", flash = "boolean",
	rumble = "boolean", holdSurge = "boolean", topDown = "boolean", names = "boolean", hints = "boolean",
}

local commands: { [string]: Command } = {
	place = function(_, s, rows)
		return s:place(rows)
	end,
	remove = function(_, s, ids)
		return s:remove(ids)
	end,
	move = function(_, s, moves)
		return s:move(moves)
	end,
	undo = function(_, s)
		return s:undoLast()
	end,
	set = function(_, s, id, what)
		return s:configure(id, what)
	end,
	rotate = function(_, s, id)
		return s:rotate(id)
	end,
	upgrade = function(_, s, ids)
		return s:upgrade(ids)
	end,
	keep = function(_, s, item, n)
		return s:setKeep(item, n)
	end,
	sellStock = function(_, s, item)
		return s:sellStock(item)
	end,
	land = function(_, s)
		return s:buyLand()
	end,
	uplink = function(_, s)
		return s:buyUplink()
	end,
	research = function(_, s, id)
		return s:startResearch(id)
	end,
	cancelResearch = function(_, s)
		return s:cancelResearch()
	end,
	accept = function(_, s, id)
		return s:acceptContract(id)
	end,
	drop = function(_, s, id)
		return s:dropContract(id)
	end,
	reroll = spending("Reroll", function(s)
		return s:rerollOffers()
	end),
	mine = function(record, s, x, z)
		local now = os.clock()
		if now - record.minedAt < 0.2 then
			return false, ""
		end
		record.minedAt = now
		return s:mine(x, z)
	end,
	surge = function(_, s)
		return s:startSurge()
	end,
	catch = function(record, _, id)
		return catch(record, id)
	end,
	launch = function(record, s)
		local ok, result = s:launch()
		if ok then
			local planet = Planets.list[result.planet]
			broadcast({ "launch", record.plot, { planet = result.planet, flame = s.profile.equipped.flame } })
			broadcast({ "say", `🚀 {record.player.DisplayName} launched the {planet.rocket.name}!`, planet.look.accent }, record)
			award(record.player, if result.planet == 1 then "first_launch" else planet.id)
			Analytics.launch(record.player, result.planet, planet.name)
			showStats(record)
			task.spawn(save, record, false)
		end
		return ok, result
	end,
	travel = function(record, s, planet, flight)
		local ok, result = s:travel(planet, flight)
		if ok then
			record.drops = {}
			record.nextDrop = 100
			broadcast({ "plot", record.plot, plotInfo(record) })
			moveTo(record.player, Plots.spawnCFrame(record.plot))
			task.spawn(save, record, false)
		end
		return ok, result
	end,
	perk = function(record, s, id)
		local ok, result = s:buyPerk(id)
		if ok then
			applySpeed(record)
		end
		return ok, result
	end,
	cosmetic = spending("Cosmetic", function(s, id)
		return s:buyCosmetic(id)
	end),
	equip = function(_, s, id)
		return s:equip(id)
	end,
	boost = spending("Boost", function(s)
		return s:buyBoost()
	end),
	daily = function(_, s)
		return s:claimDaily()
	end,
	gift = function(_, s, i)
		return s:claimGift(i)
	end,
	achievement = function(_, s, id)
		return s:claimAchievement(id)
	end,
	code = function(_, s, text)
		return s:redeem(text)
	end,
	offline = function(_, s)
		return s:claimOffline()
	end,
	comeback = function(_, s)
		return s:claimComeback()
	end,
	task = function(_, s, weekly, i)
		return s:claimTask(weekly, i)
	end,
	swap = function(_, s, i)
		return s:swapTask(i)
	end,
	stop = function(_, s)
		return s:claimStop()
	end,
	scout = function(_, s, ship, trip)
		return s:sendScout(ship, trip)
	end,
	recall = function(_, s, ship)
		return s:recallScout(ship)
	end,
	unload = function(_, s, ship)
		return s:collectScout(ship)
	end,
	-- a heart for the factory on the island where this player stands
	heart = function(record, s, plot)
		for _, other in records do
			if other.plot == plot and other ~= record and other.session then
				local character = record.player.Character
				local far = if character
					then (character:GetPivot().Position - Places.plot(plot).Position).Magnitude
					else math.huge
				if far > Places.ISLAND_HALF * 1.8 then
					return false, "Visit the island first"
				end
				local ok, result = s:giveHeart(other.player.UserId)
				if ok then
					other.session:gotHeart(record.player.DisplayName)
					broadcast({ "changes", plot, { { "loved", other.session.profile.stats.loved } } })
				end
				return ok, result
			end
		end
		return false, "That island is empty now"
	end,
	saveBlueprint = function(_, s, slot, text)
		return s:saveBlueprint(slot, text)
	end,
	deleteBlueprint = function(_, s, slot)
		return s:deleteBlueprint(slot)
	end,
	rebuild = function(_, s, on)
		return s:rebuild(on)
	end,
	-- numbers for the building window
	inspect = function(_, s, id)
		local e = if type(id) == "number" then s.factory.byId[id] else nil
		if not e then
			return false, ""
		end
		local net = e.net
		return true, {
			state = e.state,
			inp = e.inp,
			out = e.out,
			prog = e.prog,
			speed = e.speed * s.factory.surge,
			boost = e.boost,
			cover = e.cover,
			charge = e.charge,
			kw = e.kw,
			fluid = if e.fluids[1] then { cap = e.fluids[1].cap, amt = e.fluids[1].amt } else nil,
			net = if net
				then { supply = net.supply, demand = net.demand, stored = net.stored, capacity = net.capacity, ratio = net.ratio }
				else nil,
		}
	end,
	-- numbers for the production window
	rates = function(_, s)
		local made, core = {}, {}
		for item, rate in s.itemRate do
			if rate > 0.005 then
				made[item] = rate
			end
		end
		for item, rate in s.coreRate do
			if rate > 0.005 then
				core[item] = rate
			end
		end
		local nets = {}
		for _, net in s.factory.nets do
			if net.supply > 0 or net.demand > 0 or net.capacity > 0 then
				table.insert(nets, {
					supply = net.supply, demand = net.demand, stored = net.stored, capacity = net.capacity, size = net.size,
				})
			end
		end
		return true, { made = made, core = core, nets = nets }
	end,
	settings = function(_, s, changes)
		if type(changes) ~= "table" then
			return false, ""
		end
		for key, value in changes do
			local kind = SETTINGS[key]
			if kind and type(value) == kind then
				s.profile.settings[key] = if kind == "number" then math.clamp(value, 0, 3) else value
			end
		end
		return true, nil
	end,
	go = function(record, _, where)
		if where == "home" then
			moveTo(record.player, Plots.spawnCFrame(record.plot))
		elseif where == "plaza" then
			moveTo(record.player, Places.plazaSpawn(record.plot))
		elseif type(where) == "number" then
			for _, other in records do
				if other.plot == where then
					moveTo(record.player, Plots.spawnCFrame(where) * CFrame.new(math.random(-8, 8), 0, 6))
					return true, nil
				end
			end
			return false, "That island is empty now"
		end
		return true, nil
	end,
	ad = function(record)
		return Shop.watchAd(record.player)
	end,
}

if STUDIO then
	commands.cheat = function(record, s, name, value)
		if name == "event" then
			serverEvent = nil
			task.spawn(startEvent, value)
			return true, nil
		elseif name == "drop" then
			dropFor(record, value or "meteor")
			return true, nil
		elseif name == "nova" then
			nova:add(record.player.DisplayName, Nova.goal(playersIn()) * (if type(value) == "number" then value else 1))
			return true, nil
		elseif name == "party" then
			startParty(1, record.player.DisplayName)
			return true, nil
		elseif name == "product" and Config.products[value] and Config.products[value].server then
			startParty(Config.products[value].server, record.player.DisplayName)
		end
		local ok, result = Cheats.run(s, name, value)
		if ok and result == "plot" then
			broadcast({ "plot", record.plot, plotInfo(record) })
		end
		showStats(record)
		return ok, result
	end
end

-- The first thing a client asks for: everything it needs to draw the game.
local function hello(record: Record): (boolean, any)
	local waited = 0
	while not record.session do
		if record.closing or waited > 120 then
			return false, "Your factory could not be loaded"
		end
		waited += task.wait(0.1)
	end
	local session = record.session :: Session.Session
	local plots = {}
	for _, other in records do
		if other.session then
			table.insert(plots, { index = other.plot, info = plotInfo(other) })
		end
	end
	-- from here on this client gets updates; nothing may yield between the two
	record.ready = true
	record.out = record.early
	record.early = {}
	session.dirty = {}
	record.mults = ""
	return true, {
		me = View.all(session),
		plot = record.plot,
		plots = plots,
		event = eventMessage(),
		party = party,
		nova = novaMessage(),
		boards = Boards.rows,
		studio = STUDIO,
		saving = Store.online,
	}
end

-- Buttons whose effect belongs on the screen right away, not with the next regular update.
local AT_ONCE: { [string]: boolean } = {}
for _, name in {
	"task", "swap", "stop", "scout", "recall", "unload", "daily", "gift", "achievement", "offline", "comeback", "research", "cancelResearch",
	"accept", "drop", "reroll", "land", "uplink", "perk", "cosmetic", "equip", "boost", "sellStock",
} do
	assert(commands[name], name)
	AT_ONCE[name] = true
end

requestRemote.OnServerInvoke = function(player: Player, name: any, ...: any): (boolean, any)
	local record = records[player]
	if not record or type(name) ~= "string" then
		return false, ""
	end
	-- 25 requests per second, with room for short bursts
	local now = os.clock()
	record.tokens = math.min(60, record.tokens + (now - record.tokensAt) * 25)
	record.tokensAt = now
	if record.tokens < 1 then
		return false, "Too fast!"
	end
	record.tokens -= 1
	if name == "hello" then
		return hello(record)
	end
	local session = record.session
	local command = commands[name]
	if not command or not session or record.closing then
		return false, ""
	end
	local ok, result = command(record, session, ...)
	sync(record, ok and AT_ONCE[name])
	flush(record)
	return ok, result
end

-- Purchases --------------------------------------------------------------------------------------------------------

Shop.start({
	pass = function(player, key)
		local record = records[player]
		if record and record.session then
			record.session:setPass(key, true)
			send(record, { "note", "bought", { pass = key } })
			showStats(record)
			sync(record)
			flush(record)
		end
	end,
	plus = function(player, active)
		local record = records[player]
		if record and record.session and active then
			record.session.plus = true
			send(record, { "note", "bought", { plus = true } })
		end
	end,
	product = function(userId, key, receipt)
		local record = recordOf(userId)
		local session = if record then record.session else nil
		if not record or not session or record.closing or record.lost then
			return false
		end
		local receipts = session.profile.receipts
		if not table.find(receipts, receipt) then
			local _, reward = session:grantProduct(key)
			table.insert(receipts, receipt)
			while #receipts > 100 do
				table.remove(receipts, 1)
			end
			local product = Config.products[key]
			if product.server then
				startParty(product.server, record.player.DisplayName)
			end
			if product.flux then
				Analytics.flux(record.player, product.flux, session.profile.flux, "IAP", key)
			end
			send(record, { "note", "bought", { product = key, reward = reward } })
			sync(record)
			flush(record)
		end
		return save(record, false) == "ok"
	end,
})

-- The clock -----------------------------------------------------------------------------------------------------------

local function everySecond(record: Record, session: Session.Session)
	record.seconds += 1
	local now = Workspace:GetServerTimeNow()
	session.serverBoost = now < party.ends

	if next(session.sold) then
		send(record, { "sold", session.sold })
		session.sold = {}
	end
	-- what multiplies sales, when it changed
	local mults = session:multipliers()
	local text = ""
	for _, row in mults do
		text ..= `{row[1]}{math.floor(row[2] * 1000)};`
	end
	if text ~= record.mults then
		record.mults = text
		send(record, { "state", { mults = mults } })
	end

	if session.sparks > 0 then
		nova:add(record.player.DisplayName, session.sparks)
		session.sparks = 0
	end

	-- a falling star now and then
	record.nextDrop -= 1
	if record.nextDrop <= 0 then
		record.nextDrop = math.random(75, 110) // (Flights.of(session.profile).stars or 1)
		dropFor(record, "meteor")
	end
	for id, drop in table.clone(record.drops) do
		if session.passes.mining_drone and now > drop.lands + 3 then
			local ok, result = catch(record, id)
			if ok then
				send(record, { "caught", id, result })
			end
		elseif now > drop.ends + 5 then
			record.drops[id] = nil
		end
	end

	if record.seconds % 5 == 0 then
		showStats(record)
		if session.profile.stats.earned >= 1e6 then
			award(record.player, "millionaire")
		end
	end
	if os.clock() - record.savedAt > Config.AUTOSAVE_SECONDS then
		task.spawn(save, record, false)
	end

	local character = record.player.Character
	if character and character.PrimaryPart and character:GetPivot().Position.Y < Places.FALL then
		moveTo(record.player, Plots.spawnCFrame(record.plot))
	end
end

local function step(record: Record, dt: number)
	local session = record.session
	if not session then
		return
	end
	record.clock += dt
	local steps = 0
	while record.clock >= STEP do
		record.clock -= STEP
		steps += 1
		if steps > 4 then
			record.clock = 0 -- the server was frozen for a moment: do not try to catch up forever
			break
		end
		local before = session.seconds
		session:tick(STEP)
		if session.seconds ~= before then
			everySecond(record, session)
		end
	end
	if steps > 0 then
		sync(record)
		flush(record)
	end
end

local complained: { [string]: boolean } = {}
local novaClock = 0
RunService.Heartbeat:Connect(function(dt)
	novaClock += dt
	if novaClock >= 1 then
		novaClock = 0
		stepNova()
	end
	for _, record in records do
		local ok, problem = xpcall(function()
			step(record, dt)
			return nil
		end, function(message)
			return `{message}\n{debug.traceback()}`
		end)
		if not ok and not complained[tostring(problem)] then
			complained[tostring(problem)] = true
			warn(`[Main] {problem}`)
		end
	end
end)

-- Start -----------------------------------------------------------------------------------------------------------------

Players.CharacterAutoLoads = false
Players.PlayerAdded:Connect(join)
Players.PlayerRemoving:Connect(function(player)
	local record = records[player]
	if record then
		leave(record)
	end
end)
for _, player in Players:GetPlayers() do
	task.spawn(join, player)
end

Store.onRelease(function(userId)
	local record = recordOf(userId)
	if record then
		leave(record)
		record.player:Kick("You joined from somewhere else.")
	end
end)

game:BindToClose(function()
	for _, record in table.clone(records) do
		task.spawn(leave, record)
	end
	local started = os.clock()
	while saving > 0 and os.clock() - started < 25 do
		task.wait(0.1)
	end
end)

-- The owner has published an update and restarts the servers with a delay. Players hear about it
-- in time, and again just before; Roblox then brings everybody to the new version.
game.ServerRestartScheduled:Connect(function(at: DateTime)
	local function say()
		local minutes = math.max(1, math.floor((at.UnixTimestamp - os.time()) / 60 + 0.5))
		local when = if minutes == 1 then "in a minute" else `in {minutes} minutes`
		broadcast({ "say", `🔄 This server restarts {when}. Your factory is saved!`, 0x4FC3FF })
	end
	say()
	local rest = at.UnixTimestamp - os.time() - 60
	if rest > 60 then
		task.wait(rest)
		say()
	end
end)

Boards.start(function()
	broadcast({ "boards", Boards.rows })
end)

task.spawn(function()
	local last = ""
	task.wait(Config.EVENT_EVERY_SECONDS * 0.6)
	while true do
		if next(records) then
			local def = Events.list[math.random(#Events.list)]
			if def.id == last then
				def = Events.list[def.id == Events.list[1].id and 2 or 1]
			end
			last = def.id
			startEvent(def.id)
		end
		task.wait(Config.EVENT_EVERY_SECONDS)
	end
end)
