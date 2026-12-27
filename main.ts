// BotArena entrypoint (Node 22, standard library only).
// Copies the static app in game/ and the four screenshots in screenshots/ to
// the output directory (/output in the grader, MAKEFUN_OUTPUT_DIR locally),
// then writes dossier.json with make.fun's vendored buildDossier library so
// the gate can rebuild the same dossier byte for byte.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Caps from the competition gate: at most 4 screenshots of 256 KiB each,
// game/ at most 993 entries / 48 MiB, dossier text capped at 160 KiB.
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}
writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
console.log("BotArena dossier written to", out);
