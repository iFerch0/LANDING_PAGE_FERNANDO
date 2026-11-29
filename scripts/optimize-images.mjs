// One-shot maintenance script: recompresses JPEG assets under public/img in place.
//
// Why: camera-original photos land here at 16 MP / ~6 MB each. next/image
// optimizes the delivered bytes, but the oversized originals stay in the repo,
// in every clone and in every deploy artifact.
//
// Safe to re-run: files already at or below the target size are skipped, and a
// recompress that would not shrink the file is discarded.
//
// NOTE: sharp is a transitive dependency of next in pnpm workspaces and is not
// hoisted to node_modules, so it is resolved from the store when needed.

import { readdirSync, statSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

function resolveSharp() {
  try {
    return require('sharp');
  } catch {
    const storeDir = join(process.cwd(), 'node_modules', '.pnpm');
    const sharpDir = readdirSync(storeDir).find((d) => /^sharp@/.test(d));
    if (!sharpDir) {
      throw new Error('sharp not found: run "pnpm install" first');
    }
    return require(join(storeDir, sharpDir, 'node_modules', 'sharp'));
  }
}

const sharp = resolveSharp();

const ROOT = join(process.cwd(), 'public', 'img');
const MAX_DIMENSION = 1920;
const QUALITY = 80;
// Files already below this size are treated as optimized and left untouched,
// so re-running the script does not re-encode them generationally.
const SKIP_BELOW_BYTES = 250 * 1024;

function* walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      yield* walk(full);
    } else if (/\.(jpe?g|webp)$/i.test(entry.name)) {
      yield full;
    }
  }
}

let saved = 0;
let processed = 0;
let skipped = 0;

for (const file of walk(ROOT)) {
  const bytes = statSync(file).size;
  if (bytes < SKIP_BELOW_BYTES) {
    skipped += 1;
    continue;
  }

  const input = readFileSync(file);
  // rotate() with no arguments bakes the EXIF orientation into the pixels,
  // which matters because the output drops EXIF metadata entirely.
  const pipeline = sharp(input)
    .rotate()
    .resize({
      width: MAX_DIMENSION,
      height: MAX_DIMENSION,
      fit: 'inside',
      withoutEnlargement: true,
    });
  const output = /\.webp$/i.test(file)
    ? await pipeline.webp({ quality: QUALITY, effort: 6 }).toBuffer()
    : await pipeline.jpeg({ quality: QUALITY, mozjpeg: true }).toBuffer();

  if (output.length >= bytes) {
    skipped += 1;
    continue;
  }

  writeFileSync(file, output);
  saved += bytes - output.length;
  processed += 1;
  console.log(
    `${file.replace(process.cwd(), '')}: ` +
      `${(bytes / 1048576).toFixed(2)}MB -> ${(output.length / 1048576).toFixed(2)}MB`
  );
}

console.log(
  `\n${processed} recompressed, ${skipped} skipped, ${(saved / 1048576).toFixed(1)}MB saved`
);
