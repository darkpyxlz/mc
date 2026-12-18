# Gregfactory guidebook: what to stockpile at each tier

Every building is paid for from Hub storage, so progress is a cycle:
**mine raw ore → turn it into plates, wire, circuits and hulls → store them in the Hub → spend them on the next tier's machines.**

This guide lists, for each voltage tier, what one machine costs, what the tier's key parts cost in raw ore, and how much ore to mine to rebuild your factory at that tier. All numbers are computed from the game's own recipes (`node tools/guidebook.mjs` regenerates this file), using the cheapest recipe for each part.

How to read the tables:
- **Raw ore for a full set** is one of every machine available at that tier plus two generators. You rarely need *every* machine, but it's a reliable target.
- **Stockpile** adds 50% on top: you'll lose some to byproducts, rebuilds and more drills.
- Raw counts are pieces of ore, logs or sand, before any doubling from macerating ore first. Fluids are in litres.
- Some ores only appear far from the Hub (see the table below). Lay long belts, or put an Import Bus next to the drills out there to send the ore home wirelessly.

## Where the ores are

| Ore | Found |
|---|---|
| Coal | near the Hub |
| Iron Ore | near the Hub |
| Copper Ore | near the Hub |
| Cassiterite | near the Hub |
| Sand | near the Hub |
| Redstone Ore | near the Hub |
| Rubber Log | near the Hub |
| Water | near the Hub |
| Rock Salt | 24+ tiles from the Hub |
| Galena | 24+ tiles from the Hub |
| Bauxite | 24+ tiles from the Hub |
| Pentlandite | 30+ tiles from the Hub |
| Chromite | 30+ tiles from the Hub |
| Gold Ore | 30+ tiles from the Hub |
| Crude Oil | 30+ tiles from the Hub |
| Rutile | 55+ tiles from the Hub |
| Scheelite | 55+ tiles from the Hub |
| Monazite | 55+ tiles from the Hub |
| Sheldonite | 85+ tiles from the Hub |
| Uraninite | 85+ tiles from the Hub |
| Vanadium Magnetite | 85+ tiles from the Hub |
| Barite | 85+ tiles from the Hub |
| Naquadah Ore | 120+ tiles from the Hub |

## ULV (8 EU/t)

You start here. The starter kit already pays for your first machines (see below), so the goal is to set up steady copper, tin, iron, coal and redstone lines and start making **bronze plates**, **red alloy wire** and **ULV hulls**.

**Key parts, each in raw ore:**
- 1 ULV Machine Hull = 10 Copper Ore, 3 Cassiterite, 1 Redstone Ore
- 1 Vacuum Tube = 2 Copper Ore, 1 Sand, 1 Redstone Ore
- 1 Red Alloy Wire = 1 Copper Ore, 1 Redstone Ore
- 1 Bronze Plate = 2 Copper Ore, 1 Cassiterite

**One typical Macerator:** 6 Bronze Plate, 1 ULV Machine Hull, or in raw ore: 17 Copper Ore, 6 Cassiterite, 1 Redstone Ore.

**Power: Coal Boiler** (8 EU/t): 6 Iron Plate, 1 ULV Machine Hull.

**New at this tier:** Drill, Electric Furnace, Macerator, Alloy Smelter, Forge Hammer, Compressor, Extractor, Wiremill, Assembler, Primitive Blast Furnace, Bending Machine, Lathe, Polarizer, Pump.

**Raw ore for a full set of 14 machines + 2 generators:**

| Resource | Needed | Stockpile |
|---|---|---|
| Copper Ore | 237 | 355 |
| Cassiterite | 74 | 111 |
| Iron Ore | 24 | 36 |
| Redstone Ore | 16 | 24 |
| Sand | 2 | 3 |

**To reach LV:** make the LV Machine Hull and Electronic Circuit. Their recipes need: Assembler (ULV).

## LV (32 EU/t)

**Key parts, each in raw ore:**
- 1 LV Machine Hull = 24 Coal, 12 Iron Ore, 2 Rubber Log, 1 Cassiterite
- 1 Electronic Circuit = 4 Copper Ore, 2 Rubber Log, 1 Coal, 1 Sand, 1 Cassiterite, 1 Redstone Ore
- 1 Tin Cable = 1 Rubber Log, 1 Cassiterite
- 1 Steel Plate = 3 Coal, 2 Iron Ore

**One typical Assembler:** 2 Electronic Circuit, 2 Tin Cable, 2 LV Robot Arm, 2 LV Conveyor Module, 1 LV Machine Hull, or in raw ore: 74 Coal, 54 Rubber Log, 42 Cassiterite, 40 Iron Ore, 16 Copper Ore, 4 Sand, 2 Redstone Ore.

**Power: Steam Turbine** (32 EU/t): 2 Tin Cable, 2 LV Electric Motor, 1 LV Machine Hull, 1 Electronic Circuit.

**New at this tier:** Centrifuge, Electrolyzer, Mixer, Chemical Reactor, Distillation Tower, Gas Collector, Electric Blast Furnace.

**Electric Blast Furnace with Cupronickel coils (1,800 K):** structure = 88 Steel Plate, 64 Cupronickel Wire; raw 264 Coal, 132 Iron Ore, 16 Pentlandite, 8 Copper Ore. Plus the controller itself.

**Raw ore for a full set of 20 machines + 2 generators:**

| Resource | Needed | Stockpile |
|---|---|---|
| Coal | 815 | 1,223 |
| Iron Ore | 411 | 616 |
| Rubber Log | 299 | 449 |
| Cassiterite | 230 | 345 |
| Copper Ore | 144 | 216 |
| Sand | 36 | 54 |
| Redstone Ore | 18 | 27 |

**To reach MV:** make the MV Machine Hull and Good Electronic Circuit. Their recipes need: Assembler (LV).

## MV (128 EU/t)

**Key parts, each in raw ore:**
- 1 MV Machine Hull = 8 Bauxite, 2 Rubber Log, 1 Copper Ore
- 1 Good Electronic Circuit = 7 Copper Ore, 3 Sand, 3 Rubber Log, 2 Coal, 2 Cassiterite, 1 Redstone Ore
- 1 Copper Cable = 1 Rubber Log, 1 Copper Ore
- 1 Aluminium Plate = 1 Bauxite

**One typical Assembler:** 2 Good Electronic Circuit, 2 Copper Cable, 2 MV Robot Arm, 2 MV Conveyor Module, 1 MV Machine Hull, or in raw ore: 64 Copper Ore, 58 Rubber Log, 28 Bauxite, 18 Coal, 12 Sand, 6 Cassiterite, 5 Iron Ore, 2 Redstone Ore.

**Power: Combustion Generator** (128 EU/t): 2 Copper Cable, 2 MV Electric Piston, 1 MV Machine Hull, 1 Good Electronic Circuit, 1 MV Electric Motor.

**New at this tier:** Cutting Machine, Laser Engraver.

**Electric Blast Furnace with Kanthal coils (2,700 K):** structure = 72 Steel Plate, 64 Kanthal Wire, 16 Aluminium Plate; raw 216 Coal, 114 Iron Ore, 27 Bauxite, 16 Chromite. Plus the controller itself.

**Raw ore for a full set of 22 machines + 2 generators:**

| Resource | Needed | Stockpile |
|---|---|---|
| Copper Ore | 513 | 770 |
| Rubber Log | 400 | 600 |
| Bauxite | 329 | 494 |
| Coal | 137 | 206 |
| Sand | 134 | 201 |
| Cassiterite | 66 | 99 |
| Iron Ore | 25 | 37 |
| Redstone Ore | 22 | 33 |

**To reach HV:** make the HV Machine Hull and Advanced Circuit. Their recipes need: Assembler (MV).

## HV (512 EU/t)

**Key parts, each in raw ore:**
- 1 HV Machine Hull = 3 Iron Ore, 2 Chromite, 2 Rubber Log, 2 Pentlandite, 1 Gold Ore
- 1 Advanced Circuit = 2,000 L Crude Oil, 500 L Water, 10 Copper Ore, 7 Sand, 3 Rubber Log, 2 Coal, 2 Cassiterite, 1 Gold Ore, 1 Redstone Ore
- 1 Gold Cable = 1 Rubber Log, 1 Gold Ore
- 1 Stainless Steel Plate = 1 Iron Ore, 1 Chromite, 1 Pentlandite

**One typical Assembler:** 2 Advanced Circuit, 2 Gold Cable, 2 HV Robot Arm, 2 HV Conveyor Module, 1 HV Machine Hull, or in raw ore: 8,000 L Crude Oil, 2,000 L Water, 58 Rubber Log, 42 Gold Ore, 38 Copper Ore, 28 Sand, 18 Coal, 15 Iron Ore, 7 Chromite, 6 Cassiterite, 5 Pentlandite, 2 Redstone Ore.

**Power: Gas Turbine** (512 EU/t): 2 Gold Cable, 2 HV Electric Motor, 1 HV Machine Hull, 1 Advanced Circuit.

**New at this tier:** Circuit Assembler, Vacuum Freezer, Implosion Compressor.

**Electric Blast Furnace with Nichrome coils (3,600 K):** structure = 72 Steel Plate, 64 Nichrome Wire, 16 Stainless Steel Plate; raw 216 Coal, 114 Iron Ore, 29 Pentlandite, 14 Chromite. Plus the controller itself.

**Raw ore for a full set of 25 machines + 2 generators:**

| Resource | Needed | Stockpile |
|---|---|---|
| Crude Oil | 112k L | 168k L |
| Water | 28k L | 42k L |
| Copper Ore | 532 | 798 |
| Rubber Log | 499 | 749 |
| Sand | 395 | 593 |
| Gold Ore | 335 | 502 |
| Coal | 174 | 261 |
| Iron Ore | 157 | 235 |
| Chromite | 94 | 141 |
| Cassiterite | 84 | 126 |
| Pentlandite | 63 | 94 |
| Redstone Ore | 28 | 42 |

**To reach EV:** make the EV Machine Hull and Nanoprocessor. Their recipes need: Assembler (HV), Circuit Assembler (HV).

## EV (2,048 EU/t)

**Key parts, each in raw ore:**
- 1 EV Machine Hull = 2,000 L Crude Oil, 65 Rock Salt, 16 Coal, 4 Rutile, 4 Sand, 1 Bauxite
- 1 Nanoprocessor = 6,000 L Crude Oil, 1,500 L Water, 23 Sand, 10 Copper Ore, 3 Gold Ore, 3 Rubber Log, 2 Coal, 2 Cassiterite, 1 Rock Salt, 1 Bauxite, 1 Redstone Ore
- 1 Aluminium Cable = 1,000 L Crude Oil, 2 Sand, 1 Bauxite, 1 Rock Salt
- 1 Titanium Plate = 8 Rock Salt, 2 Coal, 1 Rutile

**One typical Assembler:** 2 Nanoprocessor, 2 Aluminium Cable, 2 EV Robot Arm, 2 EV Conveyor Module, 1 EV Machine Hull, or in raw ore: 72k L Crude Oil, 6,000 L Water, 252 Rock Salt, 188 Sand, 64 Coal, 42 Bauxite, 38 Copper Ore, 14 Rutile, 10 Gold Ore, 10 Rubber Log, 10 Monazite, 6 Cassiterite, 2 Redstone Ore.

**Power: Large Combustion Engine** (2,048 EU/t): 4 EV Electric Piston, 2 Nanoprocessor, 2 Aluminium Cable, 2 EV Electric Motor, 1 EV Machine Hull.

**Electric Blast Furnace with Tungstensteel coils (4,500 K):** structure = 72 Steel Plate, 64 Tungstensteel Wire, 16 Titanium Plate; raw 48k L Water, 280 Coal, 160 Rock Salt, 124 Iron Ore, 16 Scheelite, 8 Rutile. Plus the controller itself.

**Raw ore for a full set of 25 machines + 2 generators:**

| Resource | Needed | Stockpile |
|---|---|---|
| Crude Oil | 739k L | 1.1M L |
| Water | 87k L | 131k L |
| Rock Salt | 3,582 | 5,373 |
| Sand | 2,116 | 3,174 |
| Coal | 960 | 1,440 |
| Copper Ore | 551 | 827 |
| Bauxite | 369 | 553 |
| Rutile | 208 | 312 |
| Gold Ore | 145 | 218 |
| Rubber Log | 145 | 218 |
| Cassiterite | 87 | 131 |
| Monazite | 70 | 105 |
| Redstone Ore | 29 | 44 |

**To reach IV:** make the IV Machine Hull and Quantum Processor. Their recipes need: Assembler (EV), Circuit Assembler (EV).

## IV (8,192 EU/t)

**Key parts, each in raw ore:**
- 1 IV Machine Hull = 17k L Water, 2,000 L Crude Oil, 11 Rock Salt, 8 Coal, 4 Scheelite, 4 Iron Ore, 4 Sand, 2 Sheldonite
- 1 Quantum Processor = 10k L Crude Oil, 7,563 L Water, 43 Sand, 10 Copper Ore, 7 Bauxite, 4 Gold Ore, 4 Rock Salt, 3 Rubber Log, 2 Coal, 2 Cassiterite, 2 Sheldonite, 1 Redstone Ore
- 1 Platinum Cable = 2,532 L Water, 1,000 L Crude Oil, 2 Sand, 2 Rock Salt, 1 Sheldonite
- 1 Tungstensteel Plate = 1,500 L Water, 1 Rock Salt, 1 Coal, 1 Scheelite, 1 Iron Ore

**One typical Assembler:** 2 Quantum Processor, 2 Platinum Cable, 2 IV Robot Arm, 2 IV Conveyor Module, 1 IV Machine Hull, or in raw ore: 265k L Water, 88k L Crude Oil, 268 Sand, 108 Rock Salt, 63 Sheldonite, 38 Copper Ore, 36 Coal, 28 Bauxite, 16 Gold Ore, 14 Scheelite, 14 Iron Ore, 10 Rubber Log, 10 Monazite, 6 Cassiterite, 2 Redstone Ore.

**Power: Nuclear Reactor** (8,192 EU/t): 4 IV Electric Pump, 2 Quantum Processor, 2 Platinum Cable, 1 IV Machine Hull.

**Electric Blast Furnace with Iridium coils (5,400 K):** structure = 72 Steel Plate, 64 Iridium Wire, 16 Tungstensteel Plate; raw 348k L Water, 232 Coal, 116 Iron Ore, 96 Sheldonite, 88 Rock Salt, 8 Scheelite. Plus the controller itself.

**Raw ore for a full set of 25 machines + 2 generators:**

| Resource | Needed | Stockpile |
|---|---|---|
| Water | 2.5M L | 3.8M L |
| Crude Oil | 971k L | 1.5M L |
| Sand | 3,276 | 4,914 |
| Rock Salt | 1,105 | 1,657 |
| Copper Ore | 551 | 827 |
| Sheldonite | 529 | 794 |
| Coal | 524 | 786 |
| Bauxite | 406 | 609 |
| Gold Ore | 232 | 348 |
| Scheelite | 198 | 297 |
| Iron Ore | 198 | 297 |
| Rubber Log | 145 | 218 |
| Cassiterite | 87 | 131 |
| Monazite | 66 | 99 |
| Redstone Ore | 29 | 44 |

**To reach LuV:** make the LuV Machine Hull and Crystal Processor. Their recipes need: Assembler (IV), Circuit Assembler (IV).

## LuV (33k EU/t)

**Key parts, each in raw ore:**
- 1 LuV Machine Hull = 67k L Water, 20k L Crude Oil, 18 Sheldonite, 14 Rock Salt
- 1 Crystal Processor = 25k L Water, 18k L Crude Oil, 67 Sand, 10 Copper Ore, 9 Rock Salt, 7 Gold Ore, 7 Bauxite, 6 Sheldonite, 4 Monazite, 3 Rubber Log, 2 Coal, 2 Cassiterite, 1 Redstone Ore
- 1 Iridium Cable = 10k L Crude Oil, 8,313 L Water, 2 Sheldonite, 2 Rock Salt
- 1 Rhodium-Plated Palladium Plate = 6,329 L Water, 2 Sheldonite, 2 Rock Salt

**One typical Assembler:** 2 Crystal Processor, 2 Iridium Cable, 2 LuV Robot Arm, 2 LuV Conveyor Module, 1 LuV Machine Hull, or in raw ore: 817k L Water, 552k L Crude Oil, 268 Sand, 191 Sheldonite, 159 Rock Salt, 38 Copper Ore, 28 Gold Ore, 28 Bauxite, 26 Monazite, 10 Rubber Log, 8 Coal, 6 Cassiterite, 2 Redstone Ore.

**Power: Naquadah Reactor** (33k EU/t): 2 Crystal Processor, 2 Iridium Cable, 2 LuV Electric Pump, 1 LuV Machine Hull, 1 LuV Field Generator.

**New at this tier:** Fusion Reactor.

**Electric Blast Furnace with Naquadah Alloy coils (7,200 K):** structure = 72 Steel Plate, 64 Naquadah Alloy Wire, 16 Rhodium-Plated Palladium Plate; raw 209k L Water, 216 Coal, 108 Iron Ore, 62 Sheldonite, 47 Rock Salt, 22 Naquadah Ore. Plus the controller itself.

**Raw ore for a full set of 26 machines + 2 generators:**

| Resource | Needed | Stockpile |
|---|---|---|
| Water | 9.3M L | 14M L |
| Crude Oil | 5.6M L | 8.4M L |
| Sand | 5,762 | 8,643 |
| Sheldonite | 2,242 | 3,363 |
| Rock Salt | 2,026 | 3,038 |
| Copper Ore | 817 | 1,226 |
| Bauxite | 624 | 936 |
| Gold Ore | 602 | 903 |
| Monazite | 408 | 612 |
| Rubber Log | 215 | 323 |
| Coal | 172 | 258 |
| Cassiterite | 129 | 194 |
| Redstone Ore | 43 | 65 |

**To reach ZPM:** make the ZPM Machine Hull and Wetware Processor. Their recipes need: Assembler (LuV), Circuit Assembler (LuV).

## ZPM (131k EU/t)

**Key parts, each in raw ore:**
- 1 ZPM Machine Hull = 34k L Water, 20k L Crude Oil, 8 Sheldonite, 6 Rock Salt, 6 Naquadah Ore, 1 Vanadium Magnetite, 1 Bauxite
- 1 Wetware Processor = 38k L Water, 26k L Crude Oil, 107 Sand, 15 Rock Salt, 12 Monazite, 10 Gold Ore, 10 Copper Ore, 9 Rubber Log, 8 Bauxite, 8 Sheldonite, 2 Coal, 2 Cassiterite, 1 Vanadium Magnetite, 1 Redstone Ore
- 1 Vanadium-Gallium Cable = 10k L Crude Oil, 3,250 L Water, 1 Vanadium Magnetite, 1 Bauxite
- 1 Naquadah Alloy Plate = 3,375 L Water, 1 Sheldonite, 1 Rock Salt, 1 Naquadah Ore

**One typical Assembler:** 2 Wetware Processor, 2 Vanadium-Gallium Cable, 2 ZPM Robot Arm, 2 ZPM Conveyor Module, 1 ZPM Machine Hull, or in raw ore: 584k L Crude Oil, 402k L Water, 428 Sand, 80 Rock Salt, 60 Bauxite, 58 Sheldonite, 58 Monazite, 40 Gold Ore, 38 Copper Ore, 34 Rubber Log, 32 Vanadium Magnetite, 19 Naquadah Ore, 8 Coal, 6 Cassiterite, 2 Redstone Ore.

**Power: Plasma Turbine** (131k EU/t): 4 ZPM Electric Motor, 2 Wetware Processor, 2 Vanadium-Gallium Cable, 2 ZPM Electric Pump, 1 ZPM Machine Hull.

**Electric Blast Furnace with Darmstadtium coils (9,000 K):** structure = 72 Steel Plate, 64 Darmstadtium Wire, 16 Naquadah Alloy Plate; raw 378k L Water, 216 Coal, 139 Naquadah Ore, 112 Sheldonite, 108 Iron Ore, 84 Rock Salt. Plus the controller itself.

**Raw ore for a full set of 26 machines + 2 generators:**

| Resource | Needed | Stockpile |
|---|---|---|
| Crude Oil | 6.0M L | 9.1M L |
| Water | 5.6M L | 8.3M L |
| Sand | 7,918 | 12k |
| Rock Salt | 1,399 | 2,099 |
| Sheldonite | 977 | 1,466 |
| Monazite | 960 | 1,440 |
| Bauxite | 830 | 1,245 |
| Gold Ore | 740 | 1,110 |
| Copper Ore | 703 | 1,055 |
| Rubber Log | 629 | 944 |
| Vanadium Magnetite | 298 | 447 |
| Naquadah Ore | 282 | 422 |
| Coal | 148 | 222 |
| Cassiterite | 111 | 167 |
| Redstone Ore | 37 | 56 |

**To reach UV:** make the UV Machine Hull and Bioware Processor. Their recipes need: Assembler (ZPM), Circuit Assembler (ZPM).

## UV (524k EU/t)

**Key parts, each in raw ore:**
- 1 UV Machine Hull = 88k L Water, 20k L Crude Oil, 32 Naquadah Ore, 24 Sheldonite, 18 Rock Salt, 1 Monazite, 1 Barite, 1 Copper Ore
- 1 Bioware Processor = 66k L Water, 34k L Crude Oil, 179 Sand, 29 Monazite, 28 Rock Salt, 27 Rubber Log, 13 Gold Ore, 10 Sheldonite, 10 Copper Ore, 9 Naquadah Ore, 8 Bauxite, 2 Coal, 2 Cassiterite, 1 Vanadium Magnetite, 1 Redstone Ore, 1 Barite
- 1 Yttrium Barium Cuprate Cable = 10k L Crude Oil, 3,250 L Water, 1 Monazite, 1 Barite, 1 Copper Ore
- 1 Darmstadtium Plate = 10k L Water, 4 Naquadah Ore, 3 Sheldonite, 3 Rock Salt

**One typical Assembler:** 2 Bioware Processor, 2 Yttrium Barium Cuprate Cable, 2 UV Robot Arm, 2 UV Conveyor Module, 1 UV Machine Hull, or in raw ore: 705k L Water, 616k L Crude Oil, 716 Sand, 173 Rock Salt, 147 Naquadah Ore, 137 Monazite, 124 Sheldonite, 106 Rubber Log, 52 Gold Ore, 49 Copper Ore, 31 Bauxite, 14 Barite, 8 Coal, 6 Cassiterite, 3 Vanadium Magnetite, 2 Redstone Ore.

**Power: Large Plasma Turbine** (524k EU/t): 4 UV Electric Motor, 4 UV Electric Pump, 3 Bioware Processor, 2 Yttrium Barium Cuprate Cable, 1 UV Machine Hull.

**New at this tier:** Mass Fabricator.

**Electric Blast Furnace with Neutronium coils (10,800 K):** structure = 72 Steel Plate, 64 Neutronium Wire, 16 Darmstadtium Plate; raw 1.7M L Water, 216 Coal, 192 Naquadah Ore, 128 Uraninite, 108 Iron Ore, 64 Galena, 48 Sheldonite, 36 Rock Salt. Plus the controller itself.

**Raw ore for a full set of 27 machines + 2 generators:**

| Resource | Needed | Stockpile |
|---|---|---|
| Water | 12M L | 18M L |
| Crude Oil | 7.6M L | 11M L |
| Sand | 16k | 25k |
| Rock Salt | 3,561 | 5,341 |
| Monazite | 2,799 | 4,198 |
| Naquadah Ore | 2,630 | 3,944 |
| Rubber Log | 2,438 | 3,657 |
| Sheldonite | 2,294 | 3,441 |
| Gold Ore | 1,196 | 1,794 |
| Copper Ore | 984 | 1,476 |
| Bauxite | 735 | 1,103 |
| Coal | 184 | 276 |
| Barite | 147 | 220 |
| Cassiterite | 138 | 207 |
| Vanadium Magnetite | 69 | 104 |
| Redstone Ore | 46 | 69 |

**To reach UHV:** make the UHV Machine Hull and Optical Processor. Their recipes need: Assembler (UV), Circuit Assembler (UV).

## UHV (2.1M EU/t)

**Key parts, each in raw ore:**
- 1 UHV Machine Hull = 397k L Water, 16k L Crude Oil, 32 Uraninite, 32 Naquadah Ore, 16 Galena, 2 Monazite
- 1 Optical Processor = 83k L Water, 42k L Crude Oil, 227 Sand, 39 Monazite, 35 Rock Salt, 33 Rubber Log, 16 Gold Ore, 14 Naquadah Ore, 13 Sheldonite, 12 Bauxite, 10 Copper Ore, 2 Coal, 2 Cassiterite, 1 Vanadium Magnetite, 1 Redstone Ore, 1 Barite
- 1 Europium Cable = 8,000 L Crude Oil, 6,500 L Water, 1 Monazite
- 1 Neutronium Plate = 48k L Water, 4 Uraninite, 4 Naquadah Ore, 2 Galena

**One typical Assembler:** 2 Optical Processor, 2 Europium Cable, 2 UHV Robot Arm, 2 UHV Conveyor Module, 1 UHV Machine Hull, or in raw ore: 2.0M L Water, 552k L Crude Oil, 908 Sand, 240 Monazite, 166 Naquadah Ore, 138 Rock Salt, 130 Rubber Log, 112 Uraninite, 64 Gold Ore, 56 Galena, 50 Sheldonite, 47 Bauxite, 39 Copper Ore, 8 Coal, 6 Cassiterite, 3 Vanadium Magnetite, 2 Redstone Ore, 2 Barite.

**Power: Hyper Plasma Turbine** (2.1M EU/t): 4 UHV Electric Motor, 3 Optical Processor, 2 Europium Cable, 2 UHV Field Generator, 1 UHV Machine Hull.

**New at this tier:** Stellar Forge.

**Raw ore for a full set of 28 machines + 2 generators:**

| Resource | Needed | Stockpile |
|---|---|---|
| Water | 40M L | 59M L |
| Crude Oil | 9.8M L | 15M L |
| Sand | 34k | 50k |
| Monazite | 6,455 | 9,682 |
| Rock Salt | 5,088 | 7,632 |
| Rubber Log | 4,810 | 7,215 |
| Naquadah Ore | 4,130 | 6,194 |
| Gold Ore | 2,368 | 3,552 |
| Uraninite | 2,040 | 3,060 |
| Bauxite | 1,855 | 2,783 |
| Sheldonite | 1,850 | 2,775 |
| Copper Ore | 1,443 | 2,165 |
| Galena | 1,020 | 1,530 |
| Coal | 296 | 444 |
| Cassiterite | 222 | 333 |
| Vanadium Magnetite | 111 | 167 |
| Redstone Ore | 74 | 111 |
| Barite | 50 | 74 |

**To reach UEV:** make the UEV Machine Hull and Stellar Processor. Their recipes need: Assembler (UHV), Circuit Assembler (UHV).

## UEV (8.4M EU/t)

**Key parts, each in raw ore:**
- 1 UEV Machine Hull = 1.6M L Water, 16k L Crude Oil, 68 Uraninite, 36 Naquadah Ore, 34 Galena
- 1 Stellar Processor = 531k L Water, 50k L Crude Oil, 307 Sand, 55 Monazite, 42 Rock Salt, 39 Rubber Log, 31 Naquadah Ore, 20 Uraninite, 19 Gold Ore, 16 Bauxite, 15 Sheldonite, 10 Galena, 10 Copper Ore, 2 Coal, 2 Cassiterite, 1 Vanadium Magnetite, 1 Redstone Ore, 1 Barite
- 1 Neutronium Cable = 31k L Water, 8,000 L Crude Oil, 2 Uraninite, 2 Naquadah Ore, 1 Galena
- 1 Stellarium Plate = 192k L Water, 8 Uraninite, 4 Galena, 4 Naquadah Ore

**One typical Assembler:** 2 Stellar Processor, 2 Neutronium Cable, 2 UEV Robot Arm, 2 UEV Conveyor Module, 1 UEV Machine Hull, or in raw ore: 9.6M L Water, 584k L Crude Oil, 1,228 Sand, 456 Uraninite, 384 Naquadah Ore, 228 Galena, 228 Monazite, 165 Rock Salt, 154 Rubber Log, 76 Gold Ore, 63 Bauxite, 60 Sheldonite, 39 Copper Ore, 8 Coal, 6 Cassiterite, 3 Vanadium Magnetite, 2 Redstone Ore, 2 Barite.

**Power: Quark Reactor** (8.4M EU/t): 4 UEV Field Generator, 3 Stellar Processor, 2 Neutronium Cable, 1 UEV Machine Hull.

**Raw ore for a full set of 28 machines + 2 generators:**

| Resource | Needed | Stockpile |
|---|---|---|
| Water | 214M L | 320M L |
| Crude Oil | 12M L | 18M L |
| Sand | 53k | 79k |
| Monazite | 9,406 | 14k |
| Uraninite | 9,106 | 14k |
| Naquadah Ore | 8,839 | 13k |
| Rock Salt | 7,095 | 11k |
| Rubber Log | 6,622 | 9,933 |
| Galena | 4,553 | 6,830 |
| Gold Ore | 3,268 | 4,902 |
| Bauxite | 2,857 | 4,286 |
| Sheldonite | 2,580 | 3,870 |
| Copper Ore | 1,677 | 2,516 |
| Coal | 344 | 516 |
| Cassiterite | 258 | 387 |
| Vanadium Magnetite | 129 | 194 |
| Redstone Ore | 86 | 129 |
| Barite | 58 | 86 |

**To reach UIV:** make the UIV Machine Hull and Cosmic Processor. Their recipes need: Assembler (UEV), Circuit Assembler (UEV).

## UIV (34M EU/t)

**Key parts, each in raw ore:**
- 1 UIV Machine Hull = 2.9M L Water, 16k L Crude Oil, 104 Uraninite, 52 Galena, 36 Naquadah Ore
- 1 Cosmic Processor = 1.8M L Water, 58k L Crude Oil, 451 Sand, 87 Monazite, 68 Uraninite, 55 Naquadah Ore, 49 Rock Salt, 45 Rubber Log, 34 Galena, 22 Gold Ore, 20 Bauxite, 18 Sheldonite, 10 Copper Ore, 2 Coal, 2 Cassiterite, 1 Vanadium Magnetite, 1 Redstone Ore, 1 Barite
- 1 Stellarium Cable = 103k L Water, 8,000 L Crude Oil, 4 Uraninite, 2 Galena, 2 Naquadah Ore
- 1 Cosmium Plate = 336k L Water, 12 Uraninite, 6 Galena, 4 Naquadah Ore

**One typical Assembler:** 2 Cosmic Processor, 2 Stellarium Cable, 2 UIV Robot Arm, 2 UIV Conveyor Module, 1 UIV Machine Hull, or in raw ore: 24M L Water, 616k L Crude Oil, 1,804 Sand, 912 Uraninite, 483 Naquadah Ore, 456 Galena, 356 Monazite, 193 Rock Salt, 178 Rubber Log, 88 Gold Ore, 79 Bauxite, 70 Sheldonite, 39 Copper Ore, 8 Coal, 6 Cassiterite, 3 Vanadium Magnetite, 2 Redstone Ore, 2 Barite.

**Power: Spacetime Engine** (34M EU/t): 4 UIV Field Generator, 3 Cosmic Processor, 2 Stellarium Cable, 1 UIV Machine Hull.

**Raw ore for a full set of 28 machines + 2 generators:**

| Resource | Needed | Stockpile |
|---|---|---|
| Water | 558M L | 837M L |
| Crude Oil | 14M L | 20M L |
| Sand | 78k | 116k |
| Uraninite | 21k | 31k |
| Monazite | 15k | 22k |
| Naquadah Ore | 13k | 20k |
| Galena | 10k | 16k |
| Rock Salt | 8,278 | 12k |
| Rubber Log | 7,654 | 11k |
| Gold Ore | 3,784 | 5,676 |
| Bauxite | 3,545 | 5,318 |
| Sheldonite | 3,010 | 4,515 |
| Copper Ore | 1,677 | 2,516 |
| Coal | 344 | 516 |
| Cassiterite | 258 | 387 |
| Vanadium Magnetite | 129 | 194 |
| Redstone Ore | 86 | 129 |
| Barite | 58 | 86 |

**To reach UXV:** make the UXV Machine Hull and Chronal Processor. Their recipes need: Assembler (UIV), Circuit Assembler (UIV).

## UXV (134M EU/t)

**Key parts, each in raw ore:**
- 1 UXV Machine Hull = 5.3M L Water, 16k L Crude Oil, 172 Uraninite, 86 Galena, 36 Naquadah Ore
- 1 Chronal Processor = 4.5M L Water, 66k L Crude Oil, 723 Sand, 160 Uraninite, 151 Monazite, 88 Naquadah Ore, 80 Galena, 55 Rock Salt, 51 Rubber Log, 25 Gold Ore, 24 Bauxite, 20 Sheldonite, 10 Copper Ore, 2 Coal, 2 Cassiterite, 1 Vanadium Magnetite, 1 Redstone Ore, 1 Barite
- 1 Cosmium Cable = 175k L Water, 8,000 L Crude Oil, 6 Uraninite, 3 Galena, 2 Naquadah Ore
- 1 Chronium Plate = 624k L Water, 20 Uraninite, 10 Galena, 4 Naquadah Ore

**One typical Assembler:** 2 Chronal Processor, 2 Cosmium Cable, 2 UXV Robot Arm, 2 UXV Conveyor Module, 1 UXV Machine Hull, or in raw ore: 48M L Water, 648k L Crude Oil, 2,892 Sand, 1,656 Uraninite, 828 Galena, 614 Naquadah Ore, 612 Monazite, 220 Rock Salt, 202 Rubber Log, 100 Gold Ore, 95 Bauxite, 80 Sheldonite, 39 Copper Ore, 8 Coal, 6 Cassiterite, 3 Vanadium Magnetite, 2 Redstone Ore, 2 Barite.

**Power: Singularity Engine** (134M EU/t): 4 Chronal Processor, 4 UXV Field Generator, 2 Cosmium Cable, 1 UXV Machine Hull.

**Raw ore for a full set of 28 machines + 2 generators:**

| Resource | Needed | Stockpile |
|---|---|---|
| Water | 1.2B L | 1.8B L |
| Crude Oil | 15M L | 23M L |
| Sand | 126k | 189k |
| Uraninite | 43k | 64k |
| Monazite | 26k | 39k |
| Galena | 21k | 32k |
| Naquadah Ore | 19k | 28k |
| Rock Salt | 9,570 | 14k |
| Rubber Log | 8,787 | 13k |
| Gold Ore | 4,350 | 6,525 |
| Bauxite | 4,281 | 6,421 |
| Sheldonite | 3,480 | 5,220 |
| Copper Ore | 1,697 | 2,545 |
| Coal | 348 | 522 |
| Cassiterite | 261 | 392 |
| Vanadium Magnetite | 131 | 196 |
| Redstone Ore | 87 | 131 |
| Barite | 58 | 87 |

**To reach OpV:** make the OpV Machine Hull and Aether Processor. Their recipes need: Assembler (UXV), Circuit Assembler (UXV).

## OpV (537M EU/t)

**Key parts, each in raw ore:**
- 1 OpV Machine Hull = 10M L Water, 16k L Crude Oil, 308 Uraninite, 154 Galena, 36 Naquadah Ore
- 1 Aether Processor = 9.8M L Water, 74k L Crude Oil, 1,251 Sand, 332 Uraninite, 279 Monazite, 166 Galena, 129 Naquadah Ore, 62 Rock Salt, 57 Rubber Log, 28 Gold Ore, 28 Bauxite, 23 Sheldonite, 10 Copper Ore, 2 Coal, 2 Cassiterite, 1 Vanadium Magnetite, 1 Redstone Ore, 1 Barite
- 1 Chronium Cable = 319k L Water, 8,000 L Crude Oil, 10 Uraninite, 5 Galena, 2 Naquadah Ore
- 1 Aetherium Plate = 1.2M L Water, 36 Uraninite, 18 Galena, 4 Naquadah Ore

**One typical Assembler:** 2 Aether Processor, 2 Chronium Cable, 2 OpV Robot Arm, 2 OpV Conveyor Module, 1 OpV Machine Hull, or in raw ore: 97M L Water, 680k L Crude Oil, 5,004 Sand, 3,096 Uraninite, 1,548 Galena, 1,124 Monazite, 777 Naquadah Ore, 248 Rock Salt, 226 Rubber Log, 112 Gold Ore, 111 Bauxite, 90 Sheldonite, 39 Copper Ore, 8 Coal, 6 Cassiterite, 3 Vanadium Magnetite, 2 Redstone Ore, 2 Barite.

**Power: Aether Dynamo** (537M EU/t): 4 Aether Processor, 4 OpV Field Generator, 2 Chronium Cable, 1 OpV Machine Hull.

**Raw ore for a full set of 28 machines + 2 generators:**

| Resource | Needed | Stockpile |
|---|---|---|
| Water | 2.6B L | 3.8B L |
| Crude Oil | 16M L | 25M L |
| Sand | 218k | 327k |
| Uraninite | 84k | 126k |
| Monazite | 48k | 73k |
| Galena | 42k | 63k |
| Naquadah Ore | 26k | 39k |
| Rock Salt | 11k | 16k |
| Rubber Log | 9,831 | 15k |
| Bauxite | 4,977 | 7,465 |
| Gold Ore | 4,872 | 7,308 |
| Sheldonite | 3,915 | 5,873 |
| Copper Ore | 1,697 | 2,545 |
| Coal | 348 | 522 |
| Cassiterite | 261 | 392 |
| Vanadium Magnetite | 131 | 196 |
| Redstone Ore | 87 | 131 |
| Barite | 58 | 87 |

**To reach MAX:** make the MAX Machine Hull and Omni Processor. Their recipes need: Assembler (OpV), Circuit Assembler (OpV).

## MAX (2.1B EU/t)

**Key parts, each in raw ore:**
- 1 MAX Machine Hull = 20M L Water, 16k L Crude Oil, 580 Uraninite, 290 Galena, 36 Naquadah Ore
- 1 Omni Processor = 20M L Water, 82k L Crude Oil, 2,291 Sand, 656 Uraninite, 535 Monazite, 328 Galena, 177 Naquadah Ore, 69 Rock Salt, 63 Rubber Log, 32 Bauxite, 31 Gold Ore, 25 Sheldonite, 10 Copper Ore, 2 Coal, 2 Cassiterite, 1 Vanadium Magnetite, 1 Redstone Ore, 1 Barite
- 1 Aetherium Cable = 607k L Water, 8,000 L Crude Oil, 18 Uraninite, 9 Galena, 2 Naquadah Ore
- 1 Omnium Plate = 2.4M L Water, 68 Uraninite, 34 Galena, 4 Naquadah Ore

**One typical Assembler:** 2 Omni Processor, 2 Aetherium Cable, 2 MAX Robot Arm, 2 MAX Conveyor Module, 1 MAX Machine Hull, or in raw ore: 193M L Water, 712k L Crude Oil, 9,164 Sand, 5,896 Uraninite, 2,948 Galena, 2,148 Monazite, 971 Naquadah Ore, 275 Rock Salt, 250 Rubber Log, 127 Bauxite, 124 Gold Ore, 100 Sheldonite, 39 Copper Ore, 8 Coal, 6 Cassiterite, 3 Vanadium Magnetite, 2 Redstone Ore, 2 Barite.

**Power: Eternity Core** (2.1B EU/t): 8 MAX Field Generator, 4 Omni Processor, 2 Aetherium Cable, 1 MAX Machine Hull.

**Raw ore for a full set of 28 machines + 2 generators:**

| Resource | Needed | Stockpile |
|---|---|---|
| Water | 6.4B L | 9.6B L |
| Crude Oil | 22M L | 33M L |
| Sand | 509k | 763k |
| Uraninite | 200k | 300k |
| Monazite | 119k | 178k |
| Galena | 100k | 150k |
| Naquadah Ore | 43k | 65k |
| Rock Salt | 15k | 23k |
| Rubber Log | 14k | 21k |
| Bauxite | 7,261 | 11k |
| Gold Ore | 6,882 | 10k |
| Sheldonite | 5,550 | 8,325 |
| Copper Ore | 2,165 | 3,247 |
| Coal | 444 | 666 |
| Cassiterite | 333 | 500 |
| Vanadium Magnetite | 167 | 250 |
| Redstone Ore | 111 | 167 |
| Barite | 74 | 111 |

## Tips

- Upgrade drills first: each tier halves the time per ore, and everything else is limited by ore.
- Build one power line per tier and step it down with Transformers rather than running many generator types.
- Use Export Buses to feed machines straight from the Hub, so you don't have to belt every intermediate part around.
- Keep about 2× the hull and circuit counts you expect to need; they're the bottleneck every tier.
