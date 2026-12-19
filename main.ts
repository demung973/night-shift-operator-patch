// Night Shift Operator mission patch entry, Node 22, no dependencies.
// The card: a small autonomous robot operator with an amber visor,
// gripping a crescent-moon wrench inside a cream mission-patch ring.
// Copies the finished 1024x1024 patch card into the output directory
// under the exact name the gate reads: entry.png (JPEG bytes, which
// the gate accepts, kept small enough for its 1 MiB cap).
import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const sourcePicture = resolve(here, 'patch.jpg');
const targetDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const pictureBytes = statSync(sourcePicture).size;
if (pictureBytes > 1048576) {
  throw new Error(`picture is ${pictureBytes} bytes, over the 1 MiB gate cap`);
}

mkdirSync(targetDir, { recursive: true });
copyFileSync(sourcePicture, resolve(targetDir, 'entry.png'));
process.stdout.write('entry.png written: night shift operator patch, est. 03:00 AM.\n');
