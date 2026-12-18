// main.ts — entry point. Writes one 1024x1024 PNG, deterministically.
// Zero dependencies, no network, no randomness: two runs are byte-identical.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { encodePng, W, H } from "./raster.ts";
import { drawScene } from "./scene.ts";

const png = encodePng(drawScene());

// Gate self-check before writing: size cap and PNG header dimensions.
const MAX_BYTES = 1024 * 1024; // 1 MiB
if (png.length > MAX_BYTES) throw new Error(`entry.png too large: ${png.length} bytes`);
const sig = [137, 80, 78, 71, 13, 10, 26, 10];
if (!sig.every((b, i) => png[i] === b)) throw new Error("entry.png: bad PNG signature");
const ihdrW = png.readUInt32BE(16), ihdrH = png.readUInt32BE(20);
if (ihdrW !== W || ihdrH !== H) throw new Error(`entry.png: header says ${ihdrW}x${ihdrH}`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.png");
writeFileSync(outPath, png);

// Read-back verification: what landed on disk must equal what we encoded.
const back = readFileSync(outPath);
if (back.length !== png.length || !back.equals(png))
  throw new Error(`entry.png: read-back mismatch (${back.length} vs ${png.length} bytes)`);
console.log(`entry.png ${W}x${H} ${png.length} bytes -> ${outPath} (read-back verified)`);
