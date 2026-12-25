--!strict
-- Sound effects, loops and music. Volumes follow the player's settings.

local ContentProvider = game:GetService("ContentProvider")
local SoundService = game:GetService("SoundService")
local TweenService = game:GetService("TweenService")

local Sounds = require("@game/ReplicatedStorage/Shared/Sounds")
local State = require("./State")

local Audio = {}

local effects = Instance.new("SoundGroup")
effects.Name = "Effects"
effects.Parent = SoundService
local music = Instance.new("SoundGroup")
music.Name = "Music"
music.Parent = SoundService

local pools: { [string]: { Sound } } = {}
local last: { [string]: number } = {}

local function make(id: number, volume: number, speed: number, group: SoundGroup): Sound
	local sound = Instance.new("Sound")
	sound.SoundId = `rbxassetid://{id}`
	sound.Volume = volume
	sound.PlaybackSpeed = speed
	sound.SoundGroup = group
	return sound
end

-- Plays an effect. at = a part to play it from, otherwise it is heard everywhere.
function Audio.play(name: string, at: BasePart?, pitch: number?)
	local info = Sounds.effects[name]
	if not info then
		return
	end
	-- the same sound many times in one moment is only noise
	local now = os.clock()
	if now - (last[name] or 0) < 0.05 then
		return
	end
	last[name] = now
	local speed = info[3] * (pitch or 1) * (1 + (math.random() * 2 - 1) * info[4])
	if at then
		local sound = make(info[1], info[2] * 1.4, speed, effects)
		sound.RollOffMode = Enum.RollOffMode.InverseTapered
		sound.RollOffMinDistance = 14
		sound.RollOffMaxDistance = 260
		sound.PlayOnRemove = false
		sound.Parent = at
		sound:Play()
		task.delay(6, function()
			sound:Destroy()
		end)
		return
	end
	local pool = pools[name]
	if not pool then
		pool = {}
		pools[name] = pool
	end
	local sound: Sound? = nil
	for _, candidate in pool do
		if not candidate.IsPlaying then
			sound = candidate
			break
		end
	end
	if not sound then
		if #pool >= 4 then
			sound = pool[1]
		else
			local new = make(info[1], info[2], speed, effects)
			new.Name = name
			new.Parent = SoundService
			table.insert(pool, new)
			sound = new
		end
	end
	local ready = sound :: Sound
	ready.PlaybackSpeed = speed
	ready:Play()
end

-- A looping sound attached to a part. Destroy it to stop it.
function Audio.loop(name: string, at: Instance): Sound
	local info = Sounds.loops[name]
	local sound = make(info[1], info[2], info[3], effects)
	sound.Looped = true
	sound.RollOffMode = Enum.RollOffMode.InverseTapered
	sound.RollOffMinDistance = 30
	sound.RollOffMaxDistance = 400
	sound.Parent = at
	sound:Play()
	return sound
end

-- Music ---------------------------------------------------------------------------------

local playing: Sound? = nil
local playlist = ""

function Audio.music(name: string)
	if playlist == name then
		return
	end
	playlist = name
	local ids = Sounds.music[name]
	if not ids then
		return
	end
	task.spawn(function()
		local i = math.random(#ids)
		while playlist == name do
			local old = playing
			local sound = make(ids[(i - 1) % #ids + 1], 0, 1, music)
			sound.Name = "Track"
			sound.Parent = SoundService
			playing = sound
			sound:Play()
			TweenService:Create(sound, TweenInfo.new(3), { Volume = 0.35 }):Play()
			if old then
				local fade = TweenService:Create(old, TweenInfo.new(2), { Volume = 0 })
				fade:Play()
				task.delay(2.2, function()
					old:Destroy()
				end)
			end
			i += 1
			-- wait for the track to end, or for another playlist
			local waited = 0
			while playlist == name and waited < 600 do
				waited += task.wait(1)
				if waited > 8 and (not sound.IsPlaying or (sound.TimeLength > 0 and sound.TimePosition > sound.TimeLength - 3)) then
					break
				end
			end
		end
	end)
end

function Audio.applySettings()
	effects.Volume = State.setting("sound", 1)
	music.Volume = State.setting("music", 0.6)
end

function Audio.start()
	Audio.applySettings()
	State.on({ "settings" }, Audio.applySettings)
	-- the sounds people hear in the first minute
	task.spawn(function()
		local list = {}
		for _, name in { "click", "place", "belt", "mine1", "mine2", "coin", "reward" } do
			local sound = make(Sounds.effects[name][1], 0, 1, effects)
			table.insert(list, sound)
		end
		ContentProvider:PreloadAsync(list)
		for _, sound in list do
			sound:Destroy()
		end
	end)
end

return Audio
