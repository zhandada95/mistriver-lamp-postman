// Mistriver — The Lamp Postman: build script (Node 22, standard library only).
// Run: node main.ts   (or: npx tsx main.ts)
// Generates game/index.html, ensures screenshots/, writes dossier.json.
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root: string = dirname(fileURLToPath(import.meta.url));
mkdirSync(join(root, "game"), { recursive: true });
mkdirSync(join(root, "screenshots"), { recursive: true });

const source: string = readFileSync(join(root, "src", "game.html"), "utf8");
if (/https?:\/\//.test(source)) throw new Error("game must be fully offline: external URL found");
writeFileSync(join(root, "game", "index.html"), source);

const shots: string[] = [
  "screenshots/01-morning-town.png",
  "screenshots/02-sunset-bridge.png",
  "screenshots/03-night-beasts.png",
  "screenshots/04-lighthouse-lit.png",
].filter((p: string): boolean => existsSync(join(root, p)));

const dossier = {
  title: "Mistriver — The Lamp Postman",
  genre: "open-world adventure",
  engine: "single-file HTML5 canvas, no dependencies, fully offline",
  entry: "game/index.html",
  screenshots: shots,
  controls: "WASD/arrows walk, Shift run, E interact, Space lantern pulse, F fish, G achievements, 1/2/3 shop, M sound, mouse click to walk",
  features: [
    "3400x2500 explorable world: river town, bridge, forest, south bank, lighthouse",
    "6 named NPCs with dialogue and wandering routines",
    "3-part main quest: lamp oil, moon-herbs, boat planks, relight the lighthouse",
    "day/night cycle with lantern lighting, fog, fireflies and night beasts",
    "minimap with objective marker, 12 hidden stars, coins, health, sound effects",
    "fishing minigame by the river (timing bar, golden fish, rain bonus)",
    "smithy shop: sell fish, buy soup, upgrade lantern to Lv.3",
    "2 side quests: deliver Silas's parcel, find Wren's lost cat Miso",
    "8 achievements with unlock toasts and a G-key panel",
    "dynamic weather: rain showers with splashes that boost fishing",
  ],
  build: "node main.ts",
};
writeFileSync(join(root, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");
console.log(`Built game/index.html (${source.length} bytes), ${shots.length} screenshots, dossier.json`);
