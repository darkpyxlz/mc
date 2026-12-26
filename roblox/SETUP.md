# Putting Starlift Factory on Roblox

You need a computer (Windows or Mac) with [Roblox Studio](https://create.roblox.com), which is free. Steps 1 and 2 are enough to play it yourself and with a few friends. Everything after that can wait.

Roblox moves its menus around now and then. The paths below are from December 2026.

## 1. Try it

1. Download `StarliftFactory.rbxl` and open it in Roblox Studio.
2. **It looks empty. That is normal:** the islands are built when the game starts.
3. Press **Play** (F5). You get an island and the first quest.
4. To see everything quickly, open **Menu > 🧪 Test tools** in the game. The buttons give credits, finish research, place a finished factory, fill the rocket or take you to another planet. Only you see them, and only in Studio.
5. To see it as a phone player, choose a phone in Studio's device emulator (**Test > Device**).

The game was tested by automatic players in a stand-in for the Roblox engine, not in Roblox itself, so go through this list once in Studio. If something is wrong, open **Window > Output** and send me the red lines.

- [ ] The loading screen goes away and you stand on your island
- [ ] You can mine a rock, place a drill, drag a belt to the Core and see credits go up
- [ ] Test tools > Demo factory: machines run, and it stays smooth
- [ ] Test tools > Deliver parts a few times, then launch the rocket and travel to planet 2
- [ ] Test tools > Levels twice, then open **Today** and **Explore**. Try Finish tasks, Hurry scouts and Find a relic: tasks can be collected, a scout goes and comes back, and the relic stands in the museum in front of your island
- [ ] Menu > Photo mode takes a picture, **Share** opens Roblox's window for sending it, and everything is normal afterwards
- [ ] The Shop opens and shows every pass and product
- [ ] If you have a controller (or with Studio's Controller Emulator): the buttons listed at the bottom right do what they say
- [ ] After publishing (step 2): leave, join again, and your progress is still there

## 2. Publish it

1. In Studio: **File > Publish**. This saves the game to your account. Only you can play it until step 4.
2. Fill in the window:
   - Name: **Starlift Factory**
   - Description: copy [`store/description.txt`](store/description.txt)
   - Genre: **Simulation**, subgenre **Tycoon**
   - Icon: [`store/icon.png`](store/icon.png). Thumbnails: the five `store/thumbnail-*.png`
3. On the [Creator Dashboard](https://create.roblox.com/dashboard/creations), open your game, then **Configurations > Places**, choose the place and set the server size to **8**. There are 8 islands, so a bigger number would leave players without one.

To let friends try it before it is public: **File > Invite early testers**. You can invite up to 10 friends of about your age or trusted friends, and Roblox asks you for an age check first.

Saving works by itself in the published game. Studio only saves if you switch on **Enable Studio Access to API Services** under **Security**; leave that off once real players have progress.

The thumbnails are drawn from the game's own models by my preview tool. They are good enough to start with, but real screenshots from the game are better, so replace them when you can.

### Update a game you have already published

1. **Keep your IDs.** If your shop is already set up, the numbers are in the `Config` script of your published game (**ReplicatedStorage > Shared > Config**), and the new file does not have them. Open both in Studio and copy them over, or the shop will be empty.
2. Open the new `StarliftFactory.rbxl`, choose **File > Publish As**, click your game, choose its start place, then **Overwrite**.
3. Servers that are running keep the old version until the last player leaves. To move everybody at once: Creator Dashboard, your game, **Configurations > Server management**, choose the place, **Restart Servers**, with **Restart only servers with outdated versions** and a delay of a few minutes. The game tells players about it.

Players keep their progress. A test opens saves made with the very first version, and nothing may be missing.

## 3. Turn on the shop

Passes and products need an ID from Roblox. Until an item has one, players do not see it.

### By hand

1. On the Creator Dashboard, open your game and go to its **Passes**, **Developer Products** and **Badges** pages. Create the items in the tables below. The pictures are in [`store/icons`](store/icons).
2. Copy each ID (hover over the item, **⋯ > Copy Asset ID**).
3. In Studio's Explorer, open **ReplicatedStorage > Shared > Config** and put the ID in place of the `0` of that item.
4. Publish again.

| Pass | Price | Picture | What it does |
|---|---|---|---|
| 2x Credits | 399 | `pass_double_credits` | Everything you sell earns double. Forever. |
| VIP Engineer | 249 | `pass_vip` | +20% credits, 50 Flux every day, a gold name tag, the Royal belt glow and an extra contract. |
| Builder Drones | 349 | `pass_builder_drones` | After a launch, drones rebuild your saved factory for you as credits come in. Also 12 blueprint slots. |
| Night Shift | 199 | `pass_night_shift` | Your factory earns 100% while you are away, for up to 14 hours. |
| Mining Drone | 199 | `pass_mining_drone` | A little friend that mines for you, keeps your Surge charged and grabs meteors. |
| Mega Island | 299 | `pass_mega_island` | Unlocks land level 6 on every planet: the richest ore, 4x as fast. |
| Jetpack | 149 | `pass_jetpack` | Hold jump to fly over your factory. |

| Product | Price | Picture | What it gives |
|---|---|---|---|
| Starter Pack | 79 | `product_starter` | 400 Flux, 1 hour of 2x credits, a pile of credits and the Nova belt glow. One per player. |
| Handful of Flux | 49 | `product_flux_1` | 100 Flux |
| Bag of Flux | 199 | `product_flux_2` | 480 Flux (+18%) |
| Crate of Flux | 449 | `product_flux_3` | 1,250 Flux (+36%) |
| Vault of Flux | 999 | `product_flux_4` | 3,200 Flux (+57%) |
| Time Warp: 1 hour | 49 | `product_warp_1` | Get 1 hour of income right now. |
| Time Warp: 4 hours | 149 | `product_warp_2` | Get 4 hours of income right now. |
| Time Warp: 12 hours | 349 | `product_warp_3` | Get 12 hours of income right now. |
| Server Party | 99 | `product_server_boost` | 2x credits for EVERYONE in this server for 15 minutes. Your name goes up in lights! |
| Ad Reward (only for step 6) | 25 | `product_ad_reward` | 10 minutes of 2x credits and 10 Flux |

| Badge | Picture | How to get it |
|---|---|---|
| Welcome, Engineer | `badge_welcome` | Join the game for the first time. |
| Liftoff! | `badge_first_launch` | Launch your first rocket. |
| Out of the Fire | `badge_cinder` | Launch the Kestrel from Cinder. |
| Ice Breaker | `badge_glacia` | Launch the Heron from Glacia. |
| Golden Wings | `badge_auric` | Launch the Condor from Auric. |
| Starlift | `badge_nyx` | Launch the Starlifter from Nyx. |
| Catch a Falling Star | `badge_meteor` | Collect a meteor. |
| Millionaire | `badge_millionaire` | Earn 1,000,000 credits. |
| Voyager | `badge_voyager` | Reach the last stop of a voyage. |
| Curator | `badge_curator` | Find all 40 relics. |
| Together We Shine | `badge_nova` | Be there when the Nova bursts. |

Five badges a day are free. A sixth on the same day costs 100 Robux, so spread the eleven over three days. The helper script below does the same: run its `badges` step once a day until it says that all are there.

The prices are my suggestions. Change them on the dashboard whenever you like: the shop always shows the price Roblox has. Purchases inside Studio are tests and cost nothing.

### With the helper script

[`tools/setup.mjs`](tools/setup.mjs) does all of step 3, and the pictures, description and server size of step 2. It needs [Node.js](https://nodejs.org), and [Rojo](https://rojo.space) for the `publish` step.

1. Publish the game once from Studio (step 2, only the name is needed).
2. On the [API Keys page](https://create.roblox.com/dashboard/credentials?activeTab=ApiKeysTab), create a key **for this game only**, with an expiry date, and these permissions:

   | Permission | Needed for |
   |---|---|
   | `game-pass` read and write, `developer-product` read and write | `shop` |
   | `legacy-universe.badge` manage and spend Robux | `badges` (the script sends a cost of 0, so it stops instead of paying) |
   | `universe` write, `universe.place` write | `settings` |
   | `asset` read and write | `pictures` |
   | `universe` publish | `publish` |

3. Get the universe ID (hover over the game, **⋯ > Copy Universe ID**), the place ID (in the address of **Configurations > Places >** your place) and your user ID (in the address of your profile).
4. See what it would do, without changing anything:

   ```bash
   node tools/setup.mjs --universe 123 --place 456 --user 789 shop badges settings pictures publish --dry
   ```

5. Take away `--dry` and put your key in front. In Windows PowerShell, type `$env:ROBLOX_API_KEY="yourkey"` first and leave that part out here:

   ```bash
   ROBLOX_API_KEY=yourkey node tools/setup.mjs --universe 123 --place 456 --user 789 shop badges settings pictures publish
   ```

**The key is like a password.** Do not put it in a chat or in this repository, and delete it when you are done. The script was tested against a pretend Roblox built from the official documentation, not with a real account.

## 4. Open it to players

Roblox decides who can play by what you have done. These are its rules in December 2026 ([full text](https://create.roblox.com/docs/production/publishing/kids-and-select)):

| To reach | You need |
|---|---|
| Players aged 16+ who did Roblox's age check, and your trusted friends | An account at least 2 days old, your own age check, and an answer to one question about age-restricted content (**No** for this game) |
| Everyone, including players under 16 | All of that, plus: a verified account, 2-step verification, the whole content questionnaire, **either** Roblox Plus or Premium for 2 months in a row **or** a 1,000 Robux fee that is refunded later, and 100 plays by active players aged 16+ within 60 days |

Most players of games like this one are young, so the second row matters for how much the game can earn. Start with the first and work towards the second.

For the questionnaire: the game has no violence, blood, scary scenes, gambling, dating or free drawing. It **does** sell digital items (passes and products) with Robux, none of them random. Players can use Roblox's own chat.

To open it: **File > Publish** in Studio, or **Publish settings > Manage Audience** on the dashboard. Do step 1's list and a purchase test before that.

## 5. Bring players back

Roblox shows games on its home page mainly by how many days people come back and how many stay past the first minutes ([its guide](https://create.roblox.com/docs/discovery)). The game has a lot for that already: daily tasks, the voyage, scouts, relics. Two things need a click from you.

**A banner for invites.** Players and the friends they invite both get a present in the game (50 and 30 Flux, and double credits for a while). To show that at the top of Roblox's invite window: Creator Dashboard, your game, **Engagement > Referral Rewards > Add Reward Details**. Set the limit to 20 rewards per inviter, because the game stops there. The game has to be live for a day.

**"Your scout is back" on the phone.** Roblox can tell players that a ship they sent out is home. Only players of 13 and older who said yes get it, at most once a day, and the game needs 100 visits first. The game plans the message when somebody leaves, and calls it off when they come back earlier.

1. Creator Dashboard, your game, **Engagement > Notifications > Create a Notification String**. A text that fits: *Your scout ship is home, and its hold is full. Come and unload it!*
2. In the table, click **⋯ > Copy Asset ID**, and put the ID between the quotes of `NOTIFY_SCOUT` in Config.
3. Make an API key **for this game only** with `user.user-notification` read and write.
4. Creator Dashboard, your game, **Secrets > Create Secret**: name `API_KEY`, domain `apis.roblox.com`, and the key as the secret. Do not write the key into Config or a script.
5. In Studio: **File > Experience Settings > Security > Allow HTTP Requests**. Publish.

**Keep it fresh.** The tasks, the goods of the day and the voyage change by themselves. A new code in `Config.codes` with a short update note every week or two gives people a reason to look in. Bigger updates bring more people back than bigger rewards.

After a week, look at **Analytics > Retention** on the dashboard: how many come back after 1, 7 and 30 days. If many leave in the first three minutes, look at the tutorial steps in the custom events, which show where they stop.

## 6. Earn more, later

- **Private servers:** switch them on under your game's monetization settings, for example for 100 Robux a month. The game needs no changes for them.
- **Roblox Plus:** the shop offers it, and Roblox pays you when somebody subscribes in your game. Turn it off with `OFFER_ROBLOX_PLUS = false` in Config.
- **Your group:** put your group's ID in `GROUP_ID` in Config. Members get 5% more credits, which brings you followers.
- **Thumbnails:** on the thumbnails page, switch on two to five of them for the home page. Roblox then shows each player the one that works best.
- **Video ads:** possible once the game has 2,000 visitors a month and you are 13 or older with a verified ID. Create the Ad Reward product, put its ID in Config, make a placement for it, then set `ADS_ENABLED = true` and `AD_PLACEMENT_ID`.

A game with few visitors earns little, whatever it sells: friends, videos and updates matter more than prices at the start.

**Please keep it fair.** Many of your players are children. The shop sells no lucky boxes, and nothing in the game puts pressure on people to buy or to log in. That is on purpose: Roblox has strict rules for random items you pay for, and players trust a game that treats them well. If you add something random, never let it cost Robux, Credits or Flux, because Credits and Flux can be bought.

## 7. Change the game

- Prices, texts, codes, bonuses: `src/ReplicatedStorage/Shared/Config.luau`
- Buildings, recipes, planets, quests, perks: the other files in that folder
- Daily tasks, the voyage, relics, scouts, flight plans and the Nova: `Tasks`, `Voyage`, `Relics`, `Scouts`, `Flights` and `Nova` in the same folder
- After changing files here, build the place again with `rojo build -o StarliftFactory.rbxl`. If you change scripts in Studio instead, keep in mind that this folder does not know about it.
- Raise `DATA_STORE`'s version only if you want to wipe everybody's progress.
