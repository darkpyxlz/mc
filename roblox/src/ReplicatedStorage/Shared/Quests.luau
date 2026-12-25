--!strict
-- The quest line: one chain per planet. It teaches the game and always gives a next step.
--
-- kind and what is counted (all counts are for the current planet unless noted):
--   mine n            ore broken by hand
--   build t n         buildings of type t standing right now
--   deliver item n    items that reached the Core
--   make item n       items made by machines
--   earn n            credits earned (times the planet's price multiplier)
--   research id       research finished
--   land n            land level
--   mk n level        machines at that Mk or better
--   contract n        contracts finished
--   surge n           Surges used
--   uplink n          Market Uplink level
--   stage n           rocket stages finished
--   launch            rocket launched
--
-- credits are multiplied by the planet's price multiplier. guide = what the hint arrow points to.

export type Quest = {
	id: string,
	title: string,
	text: string,
	kind: string,
	target: number,
	what: string?,
	credits: number,
	flux: number,
	guide: string?,
}

local function q(id, title, text, kind, target, what: string?, credits, flux, guide: string?): Quest
	return { id = id, title = title, text = text, kind = kind, target = target, what = what, credits = credits, flux = flux, guide = guide }
end

local Quests = {}

Quests.planets = {
	{ -- Verdant
		q("v1", "Break some rocks", "Tap the glowing iron rocks near the Core.", "mine", 6, nil, 30, 5, "ore:iron_ore"),
		q("v2", "Your first Drill", "Open Build and place a Drill on the iron ore.", "build", 1, "drill", 20, 0, "build:drill"),
		q("v3", "To the Core!", "Drag a Belt from the front of the Drill to the Core.", "deliver", 5, "iron_ore", 60, 5, "build:belt"),
		q("v4", "Melt it down", "Put a Smelter between the Drill and the Core. Ingots sell for 3x more.", "deliver", 8, "iron_ingot", 80, 5, "build:smelter"),
		q("v5", "Dig deeper", "Place 4 Drills in total. Four of them fit on one ore patch.", "build", 4, "drill", 100, 5, "build:drill"),
		q("v6", "Copper rush", "Set up a second line for copper ingots.", "deliver", 15, "copper_ingot", 150, 5, "ore:copper_ore"),
		q("v7", "Big ideas", "Open Research and start Splitters. Deliver iron ingots to finish it.", "research", 1, "logistics", 150, 10, "panel:research"),
		q("v8", "Share the load", "Place a Splitter so one belt can feed two Smelters.", "build", 1, "splitter", 100, 5, "build:splitter"),
		q("v9", "Under pressure", "Research Metal Pressing.", "research", 1, "pressing", 200, 5, "panel:research"),
		q("v10", "Plate expectations", "Make 20 Iron Plates in a Press.", "make", 20, "iron_plate", 250, 5, "build:press"),
		q("v11", "Feel the Surge", "Mining and selling charge your Surge. Set it off for double speed!", "surge", 1, nil, 250, 10, "surge"),
		q("v12", "Wired up", "Make 40 Copper Wire.", "make", 40, "copper_wire", 300, 5, "build:press"),
		q("v13", "Let there be light", "Research Electricity.", "research", 1, "electricity", 400, 10, "panel:research"),
		q("v14", "Power plant", "Feed coal to a Coal Generator and place a Pylon beside it.", "build", 1, "coal_gen", 400, 5, "build:coal_gen"),
		q("v15", "Robot arms", "Research the Assembly Line.", "research", 1, "assembly", 500, 5, "panel:research"),
		q("v16", "Going digital", "Make 15 Circuits from wire and plates.", "make", 15, "circuit", 800, 10, "build:assembler"),
		q("v17", "Open for business", "Accept a contract and finish it.", "contract", 1, nil, 800, 15, "panel:contracts"),
		q("v18", "More room", "Buy your first land upgrade.", "land", 2, nil, 1000, 10, "panel:core"),
		q("v19", "Crystal clear", "Research Glassmaking and make 15 Glass from quartz.", "make", 15, "glass", 1000, 5, "ore:quartz"),
		q("v20", "Nerves of steel", "Research Steelworks and make 40 Steel.", "make", 40, "steel", 1500, 10, "build:foundry"),
		q("v21", "Turbo time", "Research Mk2 and upgrade 4 machines.", "mk", 4, "2", 2500, 15, "panel:research"),
		q("v22", "Better prices", "Upgrade the Market Uplink to level 3.", "uplink", 3, nil, 2500, 10, "panel:core"),
		q("v23", "It moves!", "Research Mechanics and make 15 Motors.", "make", 15, "motor", 4000, 10, "build:assembler"),
		q("v24", "Purple shine", "Research the Silicon Age and make 25 Silicon.", "make", 25, "silicon", 4000, 5, "build:foundry"),
		q("v25", "Oil country", "Buy land level 3 to uncover the oil geysers.", "land", 3, nil, 6000, 10, "panel:core"),
		q("v26", "Black gold", "Research Fluids and place a Pump on an oil geyser.", "build", 1, "pump", 6000, 10, "ore:crude_oil"),
		q("v27", "Fantastic plastic", "Research Refining and make 40 Plastic.", "make", 40, "plastic", 9000, 10, "build:refinery"),
		q("v28", "Tiny brains", "Research Microchips and make 12 of them.", "make", 12, "chip", 15000, 15, "build:assembler"),
		q("v29", "Rocket science", "Research Rocketry.", "research", 1, "rocketry", 20000, 20, "panel:research"),
		q("v30", "The skeleton", "Finish the first stage of the Sparrow.", "stage", 1, nil, 25000, 15, "panel:rocket"),
		q("v31", "Almost there", "Finish 3 stages of the Sparrow.", "stage", 3, nil, 40000, 20, "panel:rocket"),
		q("v32", "Tank full", "Finish every stage, including the fuel.", "stage", 4, nil, 60000, 20, "panel:rocket"),
		q("v33", "LIFTOFF!", "Press the big red button.", "launch", 1, nil, 0, 50, "panel:rocket"),
	},
	{ -- Cinder
		q("c1", "Hot landing", "Set up iron again. You already know how!", "deliver", 40, "iron_ingot", 200, 5, "build:drill"),
		q("c2", "Strange metal", "Deliver Titanium Ore to the Core.", "deliver", 40, "titanium_ore", 300, 5, "ore:titanium_ore"),
		q("c3", "Lighter than steel", "Research Titanium Works and make 40 Titanium.", "make", 40, "titanium", 800, 10, "build:foundry"),
		q("c4", "Free heat", "Place a Magma Turbine on a vent.", "build", 1, "magma_turbine", 1500, 10, "ore:vent"),
		q("c5", "Careful, it burns", "Research Chemistry and make 30 Batteries.", "make", 30, "battery", 2500, 10, "build:chem_plant"),
		q("c6", "Fireproof", "Research Ceramics and make 20 Heat Shields.", "make", 20, "heat_tile", 4000, 10, "build:assembler"),
		q("c7", "Robot parts", "Research Robotics and make 20 Servos.", "make", 20, "servo", 6000, 10, "build:assembler"),
		q("c8", "Quadruple speed", "Upgrade 6 machines to Mk3.", "mk", 6, "3", 12000, 20, "panel:research"),
		q("c9", "Trusted partner", "Finish 5 contracts on Cinder.", "contract", 5, nil, 15000, 20, "panel:contracts"),
		q("c10", "Pocket thunder", "Make 8 Power Cores.", "make", 8, "power_core", 25000, 15, "build:assembler"),
		q("c11", "Built to last", "Finish 4 stages of the Kestrel.", "stage", 4, nil, 50000, 20, "panel:rocket"),
		q("c12", "Out of the fire", "Launch the Kestrel.", "launch", 1, nil, 0, 80, "panel:rocket"),
	},
	{ -- Glacia
		q("g1", "Ice to meet you", "Deliver 60 Lithium Ore.", "deliver", 60, "lithium_ore", 400, 5, "ore:lithium_ore"),
		q("g2", "Shocking", "Research Lithium Works and make 30 Ion Cells.", "make", 30, "ion_cell", 2000, 10, "build:chem_plant"),
		q("g3", "Absolute zero", "Research Cryogenics and make 60 Superconductors.", "make", 60, "superconductor", 4000, 10, "build:cryo_lab"),
		q("g4", "Splitting water", "Research Electrolysis and make 500 Hydrogen.", "make", 500, "hydrogen", 4000, 10, "build:refinery"),
		q("g5", "Attraction", "Make 20 Magnet Coils.", "make", 20, "mag_coil", 8000, 10, "build:assembler"),
		q("g6", "Brain freeze", "Make 15 Cryo Processors.", "make", 15, "cryo_cpu", 12000, 10, "build:cryo_lab"),
		q("g7", "Eight times faster", "Upgrade 6 machines to Mk4.", "mk", 6, "4", 25000, 20, "panel:research"),
		q("g8", "Halfway home", "Finish 2 stages of the Heron.", "stage", 2, nil, 40000, 20, "panel:rocket"),
		q("g9", "Breaking the ice", "Launch the Heron.", "launch", 1, nil, 0, 120, "panel:rocket"),
	},
	{ -- Auric
		q("a1", "Gold fever", "Research Goldworks and make 80 Gold Ingots.", "make", 80, "gold_ingot", 800, 5, "ore:gold_ore"),
		q("a2", "Thinking big", "Make 20 Processors.", "make", 20, "processor", 5000, 10, "build:assembler"),
		q("a3", "Going nuclear", "Research Nuclear Power and build a Thorium Reactor.", "build", 1, "thorium_reactor", 10000, 15, "build:thorium_reactor"),
		q("a4", "Fourth state", "Research Plasma Physics and make 400 Plasma.", "make", 400, "plasma", 15000, 10, "build:particle_forge"),
		q("a5", "Pew pew", "Make 10 Laser Cores.", "make", 10, "laser_core", 25000, 15, "build:particle_forge"),
		q("a6", "Beam me over", "Build a pair of Warp Links.", "build", 1, "warp_out", 25000, 15, "build:warp_in"),
		q("a7", "Golden wings", "Finish 3 stages of the Condor.", "stage", 3, nil, 50000, 20, "panel:rocket"),
		q("a8", "Fly like an eagle", "Launch the Condor.", "launch", 1, nil, 0, 160, "panel:rocket"),
	},
	{ -- Nyx
		q("n1", "Into the dark", "Research Void Science and make 60 Void Glass.", "make", 60, "void_glass", 1000, 5, "ore:void_shard"),
		q("n2", "Heart of darkness", "Make 20 Dark Cores.", "make", 20, "dark_core", 8000, 15, "build:star_forge"),
		q("n3", "Handle with care", "Make 500 Antimatter.", "make", 500, "antimatter", 20000, 15, "build:star_forge"),
		q("n4", "Folding space", "Make 20 Warp Coils.", "make", 20, "warp_coil", 30000, 15, "build:star_forge"),
		q("n5", "Hello, world", "Make 6 Star Minds.", "make", 6, "star_mind", 50000, 20, "build:star_forge"),
		q("n6", "Final form", "Upgrade 6 machines to Mk5.", "mk", 6, "5", 60000, 30, "panel:research"),
		q("n7", "A star is born", "Finish 4 stages of the Starlifter.", "stage", 4, nil, 80000, 30, "panel:rocket"),
		q("n8", "Starlift", "Launch the Starlifter and open a new galaxy.", "launch", 1, nil, 0, 300, "panel:rocket"),
	},
} :: { { Quest } }

return Quests
