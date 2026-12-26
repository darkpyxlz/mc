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
5. **Launch:** fill the stages of the rocket. The factory stays behind, and you get Star Cores for 15 permanent perks.
6. **Travel** through five planets: Verdant, Cinder, Glacia, Auric and Nyx. After Nyx a new galaxy starts with bigger numbers.

Around that: quests that lead the way, a guide arrow, server events (meteors, Gold Rush, Solar Flare, Flux Aurora), playtime gifts, achievements, codes, blueprints, cosmetics, a photo mode, pictures of every launch to send to friends, and a plaza with leaderboards.

## Reasons to come back

| | |
|---|---|
| **Today** | Three small tasks a day and three bigger ones a week. Three goods sell for 50% more, and they change every day |
| **Voyage** | A free road with 20 rewards that lasts 28 days. Four themes take turns. What you reached but forgot to collect is paid out at the end |
| **Museum** | 40 relics in eight sets, found by mining by hand, by scouts and on the voyage. Every full set gives a small bonus for ever |
| **Scouts** | Up to three ships on trips from five minutes to eight hours. Back home they wait for you as long as you like |
| **Flight plans** | Nine ways to play the next planet, for example 50% better prices but a bigger rocket. Each one earns a medal |
| **The Nova** | A star on the plaza that everybody on the server charges by playing. When it bursts, everyone earns double |
| **Friends** | +10% credits for each friend in the server, hearts for factories you like, and a present for you and everyone you invite |
| **Welcome back** | The money your factory earned, scouts, tasks and presents in one window with one button |

Many players on Roblox are children, so these rules hold for all of it, and new features should keep them:

- Nothing random costs Robux, Credits or Flux.
- Missing a day costs nothing. The seven daily rewards go on where you stopped, and one task a day can be swapped for free.
- No false hurry: everything that ends says when, and comes back.
- After two hours the game suggests a break.

The test player needs 28 minutes for the first launch and 2 hours 37 minutes for all five planets when it wastes no time. People will take longer.

## Controls

| Computer | Controller | Action |
|---|---|---|
| B | Y | Build mode on and off |
| Click and hold a rock | Hold right trigger | Mine. With a controller, the nearest rock is picked for you |
| Click | Right trigger | Open the machine, the Core or the rocket you point at |
| | D-pad | Go to the menu buttons |
| G | X | Surge: double speed for 20 seconds |

In build mode:

| Computer | Controller | Action |
|---|---|---|
| Click or drag | A | Place. Belts follow the drag |
| Click a machine | A | Open it |
| 1 to 9 | Bumpers, triggers | Pick a building, pick another kind |
| R, Shift+R | X | Rotate |
| X or Delete | Y | Delete |
| Q, E | D-pad down, up | One level down or up |
| Z | D-pad left | Undo |
| C | D-pad right | Copy |
| F | Click the left stick, then Select | Select an area |
| M | | Move |
| T | Click the right stick | Look straight down |
| WASD, wheel, right-drag | Sticks | Move, zoom and turn the view |

On a phone, everything has a button. With a controller, the buttons are listed on the screen.

## The folder

| Path | What it is |
|---|---|
| `src/ReplicatedStorage/Shared` | Game data and rules used by server and players. `Config.luau` holds the shop IDs and settings |
| `src/ServerScriptService/Server` | The server: islands, saving, economy, events, purchases |
| `src/StarterPlayer/StarterPlayerScripts/Client` | What players see: world, effects, build mode, windows |
| `store/` | Icon, thumbnails, pictures of passes and badges, and the description for the game page |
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

The tests include an automatic player that goes from the first rock to the second planet with a mouse, with touch and with a controller. They also check every window on four screen sizes, play with two people on one server, and open saves of the first version, so no update costs players their progress. They run in the stand-in, so they do not replace trying the game in Studio.
