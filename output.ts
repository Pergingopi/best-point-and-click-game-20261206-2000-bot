// output.ts — staging the hand-in: copy game/ and screenshots/ from
// beside main.ts into the output directory (MAKEFUN_OUTPUT_DIR outside
// the grader, /output inside it), and make every output file readable
// (mode 0644). It never removes the output directory itself: the grader
// mounts that folder, so only its contents are cleared.
import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';

/** Empty a directory's contents without removing the directory itself. */
function clearContents(dir: string): void {
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    return;
  }
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

/** Set every file under a directory to 0644 and every directory to 0755. */
function fixModes(dir: string): void {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      chmodSync(path, 0o755);
      fixModes(path);
    } else if (entry.isFile()) {
      chmodSync(path, 0o644);
    }
  }
}

/** Stage game/ and screenshots/ into `out`, with output modes fixed. */
export function prepareOutput(out: string, here: string): void {
  mkdirSync(out, { recursive: true });
  clearContents(join(out, 'game'));
  clearContents(join(out, 'screenshots'));
  cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
  if (existsSync(join(here, 'screenshots'))) {
    cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
  }
  fixModes(join(out, 'game'));
  fixModes(join(out, 'screenshots'));
}
