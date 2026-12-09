// Checks that every source note's `publisher` has a row in PUBLISHERS.md.
// Usage: node scripts/check-publishers.mjs [sources folder] [registry]
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';

const dir = process.argv[2] ?? 'notes/sources';
const registry = process.argv[3] ?? 'PUBLISHERS.md';

const known = new Set(
  readFileSync(registry, 'utf8')
    .split('\n')
    .filter((l) => l.startsWith('| ') && !l.startsWith('| Publisher |'))
    .map((l) => l.split('|')[1].trim().toLowerCase()),
);

const files = readdirSync(dir).filter((f) => f.endsWith('.md'));
let missing = 0;
for (const f of files) {
  const fm = readFileSync(join(dir, f), 'utf8').match(/^---\n([\s\S]*?)\n---/);
  const publisher = fm ? parse(fm[1])?.publisher : undefined;
  if (!publisher || !known.has(String(publisher).toLowerCase())) {
    console.log(`${join(dir, f)}  publisher not in ${registry}: ${publisher ?? '(none)'}`);
    missing++;
  }
}

console.log(missing ? `\n✗ ${missing} source(s) with unknown publisher` : `✓ ${files.length} sources, all publishers known`);
process.exit(missing ? 1 : 0);
