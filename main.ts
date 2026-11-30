// The funniest deadline excuse — make.fun, u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9.
// Plain JavaScript in a .ts file (Node 22 runs it as-is). Stdlib only, no
// network, no clock, deterministic: the same text, byte for byte, every run.
//
// Round 2 revision: the round-1 line opened with a written setup ("I finished
// it, then ...") and only implied the lost day. This version opens mid-story
// like spoken speech, makes the miss explicit ("spent all day"), and lands the
// word "poo" twice — the second time as the punchline the speaker has to say
// out loud to their boss. Concrete, embarrassing, oddly specific.
//
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const TEXT =
  "My toddler renamed my finished draft 'poo' and I spent all day looking for a file called poo.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), TEXT, 'utf8');
