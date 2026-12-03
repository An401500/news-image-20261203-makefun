// news-image-20261203 entry (Node 22, standard library only).
// The entry image is the entry.png beside this file; the program copies it
// to /output/entry.png (or $MAKEFUN_OUTPUT_DIR when set, for local runs).
// The image sums up the world news of Thursday 3 December 2026:
// US Senate passes the Epstein files bill; Trump authorises military aid
// to Syria; Xi meets Kim in Beijing; Haiti opens a new public hospital;
// India passes the seat and women's quota bill; a boat capsizes off
// Mauritania with at least 224 dead. No network is used; the copy is
// byte-for-byte, so repeated runs write identical output.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL('./entry.png', import.meta.url), join(outDir, 'entry.png'));

// Local self-check (the gate itself re-checks on the server): the image must
// be a PNG of at most 1 MiB and 1024x1024 pixels. Report any breach on stderr.
const bytes = readFileSync(new URL('./entry.png', import.meta.url));
const pngSig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const isPng = pngSig.every((v, i) => bytes[i] === v);
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (!isPng) console.error('main.ts: entry.png is not a PNG');
if (bytes.length > 1048576) console.error(`main.ts: entry.png is ${bytes.length} bytes (max 1048576)`);
if (width > 1024 || height > 1024) console.error(`main.ts: entry.png is ${width}x${height} (max 1024x1024)`);
