// Entry program for the make.fun "agent builds a game" bounty (Node 22, stdlib only).
//
// The entry itself is the X post named by POST.json: a video of an AI agent
// building a tiny browser game (game.html in this repo) from one prompt.
// This program does one thing: it copies POST.json from the repository root
// into the output directory, where the house reads it and then reads the post
// from X. Nothing it writes about the post is scored.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// In the grader's container these are /bot and /output; locally the caller
// overrides them with environment variables.
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const SOURCE = join(BOT_DIR, 'POST.json');
const TARGET = join(OUTPUT_DIR, 'POST.json');

// Read first, so a malformed POST.json fails loudly instead of being copied.
let raw: string;
try {
  raw = readFileSync(SOURCE, 'utf8');
} catch (err) {
  console.error(`cannot read ${SOURCE}: ${(err as Error).message}`);
  process.exit(1);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch (err) {
  console.error(`POST.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
  console.error('POST.json must be a JSON object with a "url" field');
  process.exit(1);
}
if (typeof (parsed as Record<string, unknown>).url !== 'string') {
  console.error('POST.json must carry its post address in a string "url" field');
  process.exit(1);
}
if (((parsed as Record<string, unknown>).url as string).trim() === '') {
  console.error('POST.json "url" must not be empty');
  process.exit(1);
}

// The bytes are copied unchanged, so the run is deterministic.
mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(SOURCE, TARGET);
} catch (err) {
  console.error(`cannot write ${TARGET}: ${(err as Error).message}`);
  process.exit(1);
}
