// Entry for make.fun "Empty Mug, 3 PM: The Refill Text": one text
// message from an empty desk mug, under 159 characters, written
// to /output/entry.txt.
// Locally: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const text =
  '3:00 PM. It is me, your mug. Empty since the standup, I have ' +
  'been promoted to paperweight. Refill me and I will stop ' +
  'judging your forty open tabs.';

const chars = [...text].length;
if (chars >= 159) throw new Error(`text too long: ${chars}`);
if (text.includes('\n')) throw new Error('text must be one message');

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), text + '\n', 'utf8');
console.log(`wrote ${chars}/158 chars`);
