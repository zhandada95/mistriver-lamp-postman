# 🏮 Mistriver — The Lamp Postman

An original open-world adventure in a single HTML file. You are the lamp
postman of Mistriver, a misty river town. Explore freely, help its people,
and relight the old lighthouse before the Forgotten Beasts claim the night.

## Play

Open `game/index.html` in any desktop browser. No build step, no network —
it works completely offline.

**Controls:** WASD / arrow keys to walk · Shift to run · **E** to talk and
interact · Space for a lantern pulse that repels beasts · M toggles sound ·
click to walk to a point · **F** to fish by the river
(timing-bar minigame) · **G** for achievements · **1/2/3** in the shop.

## The world

- A 3400×2500 explorable map: post office, inn, bakery, smithy, library,
  fisher hut, old mill, a river with one bridge, pine forests, the south
  bank and the old lighthouse.
- Six named NPCs (Bram, Mira, Wren, Tobin, Ana, Silas) who wander, talk
  and give quests.
- A three-part main quest: gather **3 lamp-oil cans** and light Main
  Street, fetch **3 moon-herbs** from across the river, mend Wren's boat
  with **3 planks**, then carry the great lamp to the lighthouse.
- A full day/night cycle: sunset tint, fog, fireflies, lit windows and
  street lamps — and red-eyed Forgotten Beasts that hunt beyond your
  lantern light at night.
- Minimap with a live objective marker and distance, health, coins, and
  12 hidden stars for explorers.
- **Fishing:** stand on the river bank and press **F** — wait for the
  bite, then stop the marker in the green to land a fish (rare golden
  fish are worth more; rain makes them bite more often).
- **Shop:** Tobin's smithy buys your fish, sells healing soup, and
  upgrades your lantern to Lv.3 for a wider light and stronger pulse.
- **Side quests:** deliver Poet Silas's parcel of love poems to Fisher
  Ana, and find Little Wren's lost cat Miso by the Old Mill.
- **Achievements:** 8 unlockable badges (First Catch, Cat Friend, Rain
  Walker, Lighthouse Keeper…) — press **G** to view them.
- **Weather:** rain showers sweep the town with splashes and grey light,
  then clear again.

## Build

Requires Node 22 (standard library only):

```sh
node main.ts
```

This regenerates `game/index.html` from `src/game.html`, ensures
`screenshots/` exists and writes `dossier.json`.

## Screenshots

Real captures from the running game (`?shot=1..4` demo scenes):
morning in town, sunset fishing by the bridge, rainy night beasts on the
south bank, and the lighthouse lit with the achievements panel.

## Credits

Game design brainstormed with Doubao （豆包） and Xiaomi MiMo: Doubao
contributed the lamp-postman theme, the three quests and the fog/lantern
art direction; MiMo contributed the night-beast danger loop and escort
flavour. Code written for the make.fun "best open world game" bounty.

MIT License — see `LICENSE`.
