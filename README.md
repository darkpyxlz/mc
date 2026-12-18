# GregFactory

A 3D factory game that runs in the browser. You build on a grid like shapez, and the machines, recipes and power follow GregTech: EU power and 15 voltage tiers, from ULV to MAX.

Play: https://darkpyxlz.github.io/mc/

## What's in it

- **Five layers, like shapez 2.** The ground layer holds the ore deposits, so drills go there. Press Tab to go up (Shift+Tab to go down) and build on the four layers above it. Lifts carry items up and down one layer at a time, and cables connect power straight up and down between layers. When you build higher up, the layers below show through frosted floors, and fade more the deeper they are.
- **The Hub is storage.** Everything that reaches the Hub is stored there. Every building you place is paid for from that storage, and picking a building up refunds it.
- **Power.**
  - Generators make EU, cables carry it and machines use it.
  - Every cable and machine has a voltage tier. Transformers step voltage up or down, and battery buffers store any surplus.
  - Feeding a cable or machine more voltage than its tier burns the cable or explodes the machine, as in GregTech. You can turn this off in Settings.
- **Recipes up to MAX.** There are about 390 recipes across 50 machine types: macerating, smelting, alloys, wire and plates, circuits, chemistry, fusion and more, ending at MAX voltage.
- **Codex.** For every item it shows what makes it, what it is used in and which buildings need it.
- **Look.** The world, buildings and menus are clean and mostly white. Items and machine emblems are original 16×16 pixel icons drawn in a blocky, Minecraft-like style. Everything is generated in code; the game uses no image or font files. Shadows can be turned off in Settings if the game runs slowly.

## Controls

| Key / mouse | Action |
|---|---|
| Left click or drag | Place the selected building (belts follow the drag) |
| Left drag with nothing selected | Pan the camera |
| Click a machine with nothing selected | Open it: pick a recipe, see its buffer and power |
| Right click or drag | Remove buildings |
| Middle drag, or Alt + left drag | Rotate the camera |
| Mouse wheel | Zoom |
| WASD or arrow keys | Pan the camera |
| R / Shift+R | Rotate the building you're placing, or the one under the cursor |
| Q | Copy the building under the cursor |
| 1–9, 0 | Pick a hotbar slot |
| Shift+1 to Shift+5 | Switch building category |
| `[` and `]` | Lower or raise the voltage tier |
| Tab / Shift+Tab, PageUp / PageDown | Go up or down a layer |
| E | Storage |
| C | Codex |
| G | Guide |
| H | Go back to the Hub |
| X or Delete | Remove the building under the cursor |
| Esc | Cancel the tool, or close a panel |
| Ctrl+S | Save (the game also saves itself every 15 seconds) |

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
- `npm run test` runs the simulation tests in Node: mining, power networks, lifts, explosions, transformers and save/load.

Source files:

- `src/data.js`: items, recipes, buildings and tiers.
- `src/world.js`: the grid, placing and removing buildings, and Hub storage.
- `src/sim.js`: belts, lifts, machines and power networks.
- `src/art.js` and `src/sprites.js`: the procedural textures and pixel icons.
- `src/render.js`: the three.js renderer.
- `src/ui.js` and `src/main.js`: the interface and the controls.

## Credits

- Rendering uses [three.js](https://threejs.org/) (MIT).
- GregFactory is a fan-made game inspired by shapez and the GregTech Minecraft mod. It is not affiliated with either.
