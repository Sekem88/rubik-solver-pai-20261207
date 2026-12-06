// Generate random cube sets with the KIT's own generator + RNG (exact final distribution).
// Usage: node gen-random.mjs <seedLabel> <outDir>
// seed = sha256(seedLabel) as 64-hex; per-instance stream = streamFor(seed,'instance',k) — same as draw.ts.
import { createHash } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { streamFor } from '/home/hatch/workspace/makefun/rubiks-cube-solver-01-run-20261129-kit-l92/rubiks-cube-solver-01-run-20261129-kit/program/generator/rng.ts';
const { generate } = await import('/home/hatch/workspace/makefun/rubiks-cube-solver-01-run-20261129-kit-l92/rubiks-cube-solver-01-run-20261129-kit/program/generator/subject/generate.mjs');
const [label, outDir] = process.argv.slice(2);
const seed = createHash('sha256').update(label).digest('hex');
const keys = [];
for (let k = 0; k < 10; k++) {
  const id = 'i' + String(k + 1).padStart(3, '0');
  const { files, key } = generate(streamFor(seed, 'instance', k), k);
  mkdirSync(join(outDir, id), { recursive: true });
  writeFileSync(join(outDir, id, 'cube.txt'), files['cube.txt']);
  keys.push({ id, L: key.L, par: key.par });
}
writeFileSync(join(outDir, 'keys.json'), JSON.stringify({ seedLabel: label, seed, keys }, null, 2) + '\n');
console.log(JSON.stringify({ label, seed, keys }));
