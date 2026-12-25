# GregFactory

A 3D factory game that runs in the browser. You build on a grid like shapez, and the machines, recipes and power follow GregTech: EU power and 15 voltage tiers, from ULV to MAX.

Play: https://darkpyxlz.github.io/mc/

## What's in it

- **Five layers, like shapez 2.** The ground layer holds the ore deposits, so drills go there. Press Tab to go up (Shift+Tab to go down) and build on the four layers above it. Lifts carry items up and down one layer at a time, and cables and pipes connect straight up and down between layers. When you build higher up, the layers below show through frosted floors, and fade more the deeper they are.
- **2D view.** Press V, or the 2D view button, to look straight down at the current layer with north always up. It is the same game without perspective, for when 3D is hard to follow. Lifts show a dot on top if they go up and a cross if they go down.
- **Fluids.** Water, oil, gases and plasma are fluids, counted in litres, and they never ride belts.
  - Pumps sit on water or crude oil deposits and fill the pipes they touch.
  - Joined pipes and tanks form one network that holds one fluid. A pipe that would mix two fluids can't be placed.
  - Machines pull their fluid inputs from the pipes they touch, and push their fluid outputs into a network that already holds that fluid, or else into an empty one.
  - Pipes that touch the Hub drain into storage, and an Export Bus set to a fluid puts it back into the pipes around it.
  - Pipes share what they hold evenly between the machines on them, so a big user can't starve a small one. A machine that only makes fluids pauses while its pipes already hold plenty for every machine on them.
- **Instant logistics.** Belts, lifts and splitters move items instantly, like item pipes: an item crosses a whole line in one tick. Machines store any amount of the inputs their recipes use, so a line never clogs because one ingredient is missing.
  - **Smart splitters.** A splitter (or a filter, for the items it sends to the sides) looks down each output, along the belts to whatever is at the end, and sends each item where it is needed most: first a machine that is short of it (or the Hub, until it holds a stack of 64), then a machine with room for a reserve (up to eight crafts' worth), then storage such as the Hub or a trash can. It never sends an item down a branch where nothing can use it. Ties take turns.
  - A machine is only short of an input while something further on still needs what it makes. So a machine whose customers are all stocked steps back, and the machines after it get their share of the items and the fluids.
- **Electric Blast Furnace.** A multiblock: the controller has a 3×3×3 structure behind it, with 18 heat-proof casings and a ring of 8 heating coils. The furnace runs at the heat of its coolest coil (1,800 K for cupronickel, up to 10,800 K), and each recipe needs a minimum heat. Click the controller to see what is missing and build it in one go. Early steel comes from the Primitive Blast Furnace, which needs no power.
- **The Hub is storage.** Everything that reaches the Hub is stored there. Every building you place is paid for from that storage, and picking a building up refunds it.
- **Power.**
  - Generators make EU, cables carry it and machines use it. A cable on the layer above powers the machine right under it (shown by a little plug on top), and powered buildings that touch share power with no cable at all.
  - Every cable and machine has a voltage tier. Transformers step voltage up or down, and battery buffers store any surplus.
  - Feeding a cable or machine more voltage than its tier burns the cable or explodes the machine, as in GregTech. You can turn this off in Settings.
- **Recipes up to MAX.** There are about 400 recipes across 42 machines and generators: macerating, smelting, alloys, wire and plates, circuits, chemistry, fusion and more, ending at MAX voltage. The recipes are GregTech-style, not copies of the mod's.
- **Codex.** For every item it shows what makes it, what it is used in and which buildings need it.
- **Look.** The world, buildings and menus are clean and mostly white. Items and machine emblems are original 16×16 pixel icons drawn in a blocky, Minecraft-like style. Everything is generated in code; the game uses no image or font files. Shadows can be turned off in Settings if the game runs slowly.

## The Roblox game

[`roblox/`](roblox/README.md) holds **Starlift Factory**, a separate factory game for Roblox with its own name, machines, recipes and look. You build a neon factory on a floating island, use it to build a rocket, and fly on to five planets with permanent upgrades. [`roblox/SETUP.md`](roblox/SETUP.md) explains how to open it in Roblox Studio, publish it and turn on the shop.

## Guidebook

[GUIDEBOOK.md](GUIDEBOOK.md) lists, for every tier, what machines cost and how much raw ore to stockpile to progress. It is generated from the game data with `npm run guidebook`.

## Quest book

Press **J** (or the Quests button) for the quest book: 79 quests grouped by tier, from your first drill to the MAX hull. Each one says what to make or build next and ticks itself off when your factory delivers the items to the Hub (the starter kit does not count) or the building is placed. The next quest is always shown under the Hub info.

## Controls

| Key / mouse | Action |
|---|---|
| Left click or drag | Place the selected building (belts follow the drag) |
| Left drag with nothing selected | Pan the camera |
| Click a machine with nothing selected | Open it: pick a recipe, see its buffer and power |
| Click a pipe or tank | See its network's fluid, choose the fluid, or empty it |
| Right click or drag | Remove buildings |
| Middle drag, or Alt + left drag | Rotate the camera |
| Mouse wheel | Zoom |
| WASD or arrow keys | Pan the camera |
| R / Shift+R | Rotate the building you're placing, or the one under the cursor |
| Q | Copy the building under the cursor |
| 1–9, 0 | Pick a hotbar slot |
| Shift+1 to Shift+7 | Switch building category |
| `[` and `]` | Lower or raise the voltage tier |
| Tab / Shift+Tab, PageUp / PageDown | Go up or down a layer |
| V | Switch between the 3D view and the 2D view |
| E | Storage |
| C | Codex |
| G | Guide |
| H | Go back to the Hub |
| X or Delete | Remove the building under the cursor |
| Esc | Cancel the tool, or close a panel |
| Ctrl+S | Save (the game also saves itself every 15 seconds) |

## A finished MAX Robot Arm factory

[saves/max-robot-arm-factory.json](saves/max-robot-arm-factory.json) is a save with a factory that makes the hardest item in the game, the MAX Robot Arm, from raw resources. It uses no Export or Import Buses: 16 drills and 20 pumps on ore and fluid deposits feed five splitter lines and a block of fluid machines. Belts, lifts and pipes carry everything; 140 nuclear reactors burn uranium fuel rods for the plutonium that becomes americium, and the stellar forges climb from neutronium to omnium. The first arm reached the Hub after about 11 minutes of game time, and the factory keeps making more.

To play it, download the file, then open Settings (the gear button) > Import save file. The save replaces your current game, so export that first if you want to keep it.

`node tools/megafactory.mjs [out.json]` builds the factory again from an empty world (placing for free, as if with infinite materials) and runs it until the first arm arrives.

## Building from source

The page loads `game.js`, a bundle built from `src/`. That bundle is committed, so the site needs no build step.

To work on the code:

```bash
npm install
```

```bash
npm run build
```

```bash
npm run validate
```

```bash
npm run test
```

- `npm run build` bundles `src/main.js` and three.js into `game.js`.
- `npm run validate` checks that every item can be made and that each tier can be reached from the one before it.
- `npm run test` runs the simulation tests in Node: mining, power networks, lifts, explosions, transformers, fluids, the blast furnace, smart splitters and save/load, including loading saves from before fluids.

Source files:

- `src/data.js`: items, recipes, buildings and tiers.
- `src/world.js`: the grid, placing and removing buildings, Hub storage, fluid networks, multiblock structures and saves.
- `src/sim.js`: belts, lifts, pumps, machines, fluid flow and power networks.
- `src/art.js` and `src/sprites.js`: the procedural textures and pixel icons.
- `src/render.js`: the three.js renderer.
- `src/ui.js` and `src/main.js`: the interface and the controls.

## Credits

- Rendering uses [three.js](https://threejs.org/) (MIT).
- GregFactory is a fan-made game inspired by shapez and the GregTech Minecraft mod. It is not affiliated with either.
