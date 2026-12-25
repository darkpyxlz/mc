# Starlift Factory

A factory game for Roblox. You build a neon factory on a floating island, use it to build a rocket, launch, and start again on a richer planet with permanent upgrades.

**To put it on Roblox, read [SETUP.md](SETUP.md).** The finished place is [`StarliftFactory.rbxl`](StarliftFactory.rbxl); open it in Roblox Studio and press Play.

![A rocket lifts off from a floating island](store/thumbnail-1-launch.png)

*The pictures in `store/` are drawn from the game's models by a preview tool, not taken in Roblox.*

## How it plays

1. **Mine** glowing ore by hand, then with drills.
2. **Make** plates, wires, engines and more with nine kinds of machines. Belts are instant and never jam, pipes and lifts use the three levels, and machines that touch share power.
3. **Deliver** to the Core. It fills research, rocket stages and contracts first and sells the rest for credits.
4. **Grow:** 35 buildings in five upgrade levels, 48 recipes, 57 research projects, more land.
5. **Launch:** fill the five stages of the rocket. The factory stays behind, and you get Star Cores for 15 permanent perks.
6. **Travel** through five planets: Verdant, Cinder, Glacia, Auric and Nyx. After Nyx a new galaxy starts with bigger numbers.

Around that: quests that lead the way, a guide arrow, server events (meteors, Gold Rush, Solar Flare, Flux Aurora), daily rewards, playtime gifts, achievements, codes, blueprints, cosmetics, a plaza with leaderboards, bonuses for playing with friends, and income while you are away.

The test player needs 28 minutes for the first launch and 2 hours 37 minutes for all five planets when it wastes no time. People will take longer.

## Controls

| Computer | Controller | Action |
|---|---|---|
| B | Y | Build mode on and off |
| Click and hold a rock | Right trigger | Mine. Click a machine or the Core to open it |
| Click or drag | A | Place in build mode. Belts follow the drag |
| R, Shift+R | X | Rotate |
| 1 to 9 | | Pick a building |
| Q, E | D-pad down, up | One level down or up |
| T | | Look straight down |
| X or Delete | Y | Delete |
| F | | Select an area |
| C, M | | Copy, move |
| Z | | Undo |
| G | | Surge: double speed for 20 seconds |

On a phone, everything has a button.

## The folder

| Path | What it is |
|---|---|
| `src/ReplicatedStorage/Shared` | Game data and rules used by server and players. `Config.luau` holds the shop IDs and settings |
| `src/ServerScriptService/Server` | The server: islands, saving, economy, events, purchases |
| `src/StarterPlayer/StarterPlayerScripts/Client` | What players see: world, effects, build mode, windows |
| `store/` | Icon, thumbnails, item icons and description for the game page |
| `tests/` | Tests and `tests/engine`, a small stand-in for the Roblox engine that they run in |
| `tools/` | `setup.mjs` sets the game up on Roblox; the others draw the pictures |

The server runs every factory and checks everything players ask for. Players only get to see the result.

## Working on it

You need [Rojo](https://rojo.space) to build and [Lune](https://lune-org.github.io) to test.

```bash
rojo build -o StarliftFactory.rbxl
```

```bash
tests/all.sh
```

The tests include an automatic player that clicks through the whole game with a mouse and with touch, and they check every window on four screen sizes. They run in the stand-in, so they do not replace trying the game in Studio.
