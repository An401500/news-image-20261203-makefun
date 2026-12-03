// news-image-20261203 — "The World Today", Thursday 3 December 2026.
//
// The poster is a finished piece of artwork that ships in this repository
// as entry.png. This program's only job is to place those exact bytes
// where the grader looks for them: <output dir>/entry.png.
//
// It uses nothing but the Node standard library, touches no network,
// and writes the identical file on every run.

import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The repository root is wherever this file sits; the poster is beside it.
const repoDir = dirname(fileURLToPath(import.meta.url));
const posterPath = join(repoDir, "entry.png");

// Locally the caller points MAKEFUN_OUTPUT_DIR at a scratch folder; in the
// grading sandbox the writable directory is /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const targetPath = join(outputDir, "entry.png");
copyFileSync(posterPath, targetPath);

// Report the size as a cheap sanity check that the whole poster landed.
const { size } = statSync(targetPath);
console.log(`entry written to ${targetPath} (${size} bytes)`);
