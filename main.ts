// main.ts — hand in POSTS.json for the boost-x-daily-20261207-2000 bounty.
//
// This program does exactly one thing: it copies POSTS.json from the
// repository root to the output directory, byte for byte. It makes no
// network requests and reads no other files. The list of X posts is the
// entry itself; this file only delivers that list to the grader.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The grader mounts the repository at MAKEFUN_BOT_DIR and collects the
// result from MAKEFUN_OUTPUT_DIR. Locally those default to /bot and
// /output, matching the paths the platform documents.
const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath = join(botDir, "POSTS.json");
const targetPath = join(outDir, "POSTS.json");

// The URLs themselves are not checked here — the platform's entry_link check verifies each post at submit time.
// A missing, empty, or malformed POSTS.json must stop the run loudly
// instead of silently handing in nothing.
let raw: Buffer;
try {
  raw = readFileSync(sourcePath);
} catch {
  console.error(`error: cannot read ${sourcePath} — file is missing`);
  process.exit(1);
}

if (raw.length === 0) {
  console.error(`error: ${sourcePath} is empty`);
  process.exit(1);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString("utf8"));
} catch {
  console.error(`error: ${sourcePath} is not valid JSON`);
  process.exit(1);
}

if (
  typeof parsed !== "object" ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts)
) {
  console.error(`error: ${sourcePath} must contain a "posts" array`);
  process.exit(1);
}

// The copy is byte-exact: the same Buffer read above is written out, so
// running twice produces identical bytes.
mkdirSync(outDir, { recursive: true });
writeFileSync(targetPath, raw);
console.log(`wrote ${targetPath} (${raw.length} bytes)`);
