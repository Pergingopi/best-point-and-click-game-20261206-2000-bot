// refusals.ts — a short refusal report, so a local run names what is
// wrong when the dossier cannot be built: how many screenshots are
// staged, what each one is, and whether game/index.html is there.
import { lstatSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export function refusalReport(dir: string, err: Error): string {
  const lines: string[] = [`main.ts: no dossier.json written: ${err.message}`];
  const shotsDir = join(dir, 'screenshots');
  try {
    const shots = readdirSync(shotsDir, { withFileTypes: true })
      .filter((e) => e.isFile() && !e.name.startsWith('.'))
      .map((e) => e.name)
      .sort();
    lines.push(`screenshots/: ${shots.length} file(s): ${shots.join(', ') || '(none)'}`);
    for (const name of shots) {
      const bytes = readFileSync(join(shotsDir, name));
      const kind = bytes[0] === 0xff && bytes[1] === 0xd8 ? 'JPEG' : bytes[0] === 0x89 && bytes[1] === 0x50 ? 'PNG' : 'unknown';
      lines.push(`  screenshots/${name}: ${bytes.length} bytes, ${kind}`);
    }
  } catch {
    lines.push('screenshots/: cannot be read');
  }
  const gameDir = join(dir, 'game');
  try {
    const index = lstatSync(join(gameDir, 'index.html'));
    lines.push(`game/index.html: ${index.size} bytes`);
  } catch {
    lines.push('game/index.html: missing');
  }
  return lines.join('\n');
}
