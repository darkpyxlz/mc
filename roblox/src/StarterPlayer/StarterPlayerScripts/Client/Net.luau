--!strict
-- Talking to the server. ask() waits for the answer, send() does not.

local ReplicatedStorage = game:GetService("ReplicatedStorage")

local remotes = ReplicatedStorage:WaitForChild("Remotes")
local requestRemote = remotes:WaitForChild("Request") :: RemoteFunction
local pushRemote = remotes:WaitForChild("Push") :: RemoteEvent

local Net = {}

local handlers: { [string]: { (...any) -> () } } = {}
local early: { any } = {} -- messages that came before the game was ready
local ready = false

-- Called with the reason when the server says no.
Net.refused = function(_: string) end

function Net.ask(name: string, ...: any): (boolean, any)
	local args = table.pack(...)
	local called, ok, result = pcall(function(): (boolean, any)
		return requestRemote:InvokeServer(name, table.unpack(args, 1, args.n))
	end)
	if not called then
		return false, "No connection"
	end
	return ok, result
end

-- Asks in the background. done(result) runs when it worked; a refusal is shown to the player.
function Net.send(name: string, args: { any }?, done: ((any) -> ())?, failed: (() -> ())?)
	task.spawn(function()
		local ok, result = Net.ask(name, table.unpack(args or {}, 1, if args then table.maxn(args) else 0))
		if ok then
			if done then
				done(result)
			end
		else
			if failed then
				failed()
			end
			if type(result) == "string" and result ~= "" then
				Net.refused(result)
			end
		end
	end)
end

function Net.on(kind: string, handler: (...any) -> ())
	handlers[kind] = handlers[kind] or {}
	table.insert(handlers[kind], handler)
end

local function handle(message: { any })
	for _, handler in handlers[message[1]] or {} do
		task.spawn(handler, table.unpack(message, 2, 5))
	end
end

pushRemote.OnClientEvent:Connect(function(messages: { any })
	for _, message in messages do
		if ready then
			handle(message)
		else
			table.insert(early, message)
		end
	end
end)

-- Start handing out messages, once everything that listens has been set up.
function Net.start()
	ready = true
	for _, message in early do
		handle(message)
	end
	early = {}
end

return Net
