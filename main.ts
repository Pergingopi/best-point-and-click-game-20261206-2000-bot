// main.ts — the program that hands Mira and the Clockwork Lighthouse in.
// It stages game/ and screenshots/ into the output directory (via
// output.ts), writes /output/dossier.json with the kit's buildDossier,
// and names what is wrong (via refusals.ts) when the dossier refuses.
import { chmodSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';
import { prepareOutput } from './output.ts';
import { refusalReport } from './refusals.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's own caps (from the kit's gate): only text_max_bytes shapes
// the bytes; the rest refuse an entry the scorer would refuse.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

prepareOutput(out, here);

try {
  const dossier = buildDossier(out, caps);
  const dossierPath = join(out, 'dossier.json');
  writeFileSync(dossierPath, dossier);
  chmodSync(dossierPath, 0o644);
  console.log(`dossier.json written: ${dossier.length} bytes, ${dossier.length <= 1572864 ? 'within' : 'over'} the 1.5 MiB cap`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(refusalReport(out, err));
  process.exitCode = 1;
}
