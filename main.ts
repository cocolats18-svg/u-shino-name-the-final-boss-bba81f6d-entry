// Final boss name: "The Ashen Threnody" — a lament sung by a dying world,
// the last encounter of the game. Writes exactly that name, nothing else,
// to $MAKEFUN_OUTPUT_DIR/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const bossName = "The Ashen Threnody";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), bossName, "utf8");
