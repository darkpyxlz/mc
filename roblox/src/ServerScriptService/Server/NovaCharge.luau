--!strict
-- How full the Nova on the plaza is, and who helped. One for the whole server.

local Nova = require("@game/ReplicatedStorage/Shared/Nova")

local NovaCharge = {}
NovaCharge.__index = NovaCharge

function NovaCharge.new()
	return setmetatable({
		charge = 0,
		given = {} :: { [string]: number }, -- name -> sparks since the last burst
	}, NovaCharge)
end

export type NovaCharge = typeof(NovaCharge.new())

function NovaCharge.add(self: NovaCharge, name: string, sparks: number)
	self.charge += sparks
	self.given[name] = (self.given[name] or 0) + sparks
end

function NovaCharge.isFull(self: NovaCharge, players: number): boolean
	return self.charge >= Nova.goal(players)
end

-- Empties it and returns the names of the three players who gave most.
function NovaCharge.burst(self: NovaCharge): { string }
	local names = {}
	for name in self.given do
		table.insert(names, name)
	end
	table.sort(names, function(a: string, b: string): boolean
		return if self.given[a] == self.given[b] then a < b else self.given[a] > self.given[b]
	end)
	self.charge = 0
	self.given = {}
	return { table.unpack(names, 1, math.min(3, #names)) }
end

return NovaCharge
