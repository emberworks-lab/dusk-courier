// Dusk Courier entry program.
//
// The judge's harness runs this file with Node 22 in a fresh container:
// the repository sits read-only, and a writable output directory receives
// the playable game, its screenshots, and the dossier describing them.
// The dossier bytes come from the kit library vendored beside this file,
// so what we write here matches what the gate recomputes on its side.
//
// Locally, point MAKEFUN_OUTPUT_DIR at a scratch folder to preview the
// exact payload. The game itself needs no build: open game/index.html.

import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Caps this competition grades under: four screenshots at most, each
// under a quarter megabyte, and a dossier text budget.
const caps = {
  text_max_bytes: 1_500_000,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
};

mkdirSync(out, { recursive: true });
for (const part of ['game', 'screenshots']) {
  cpSync(join(here, part), join(out, part), { recursive: true });
}
const dossier = buildDossier(out, caps);
writeFileSync(join(out, 'dossier.json'), dossier);
console.log(`Dusk Courier payload ready in ${out} (dossier ${dossier.length} bytes).`);
