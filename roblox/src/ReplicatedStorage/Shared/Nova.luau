--!strict
-- The Nova: the star on the plaza that everybody on the server charges together. Playing
-- normally gives it sparks. When it is full it bursts, and everyone gets the reward. More
-- players fill it faster, and the reward lasts longer.

local Nova = {}

Nova.FLUX = 3
Nova.LY = 15

-- sparks for each thing a player does
Nova.sparks = {
	contract = 4,
	surge = 3,
	catch = 1,
	launch = 20,
	task = 3,
	relic = 3,
	scout = 2,
	mine = 0.05,
} :: { [string]: number }

function Nova.goal(players: number): number
	return 80 + 50 * (math.max(1, players) - 1)
end

-- minutes of double credits when it bursts
function Nova.minutes(players: number): number
	return math.min(10, 2 + math.max(1, players))
end

return Nova
