// Derives relations between worldviews from their values (refined Schwartz circle).
// Adjacent or shared values: affinity. Values near-opposite on the circle: tension.
// Usage: node scripts/worldview-relations.mjs [worldviews folder]
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';

const circle = JSON.parse(readFileSync('schemas/worldview.schema.json', 'utf8')).properties.values.items.enum;
const n = circle.length;
const dist = (a, b) => {
  const d = Math.abs(circle.indexOf(a) - circle.indexOf(b));
  return Math.min(d, n - d);
};
const AFFINITY = 1; // same or neighbouring value
const TENSION = 8; // 8 or 9 steps apart on a 19-value circle

const dir = process.argv[2] ?? 'notes/worldviews';
const views = readdirSync(dir)
  .filter((f) => f.endsWith('.md'))
  .map((f) => {
    const fm = parse(readFileSync(join(dir, f), 'utf8').match(/^---\n([\s\S]*?)\n---/)[1]);
    return { name: f.replace(/\.md$/, ''), family: fm.family, values: fm.values };
  });

const diagonal = { hierarchist: 'individualist', individualist: 'hierarchist', egalitarian: 'fatalist', fatalist: 'egalitarian' };

console.log('| Worldview | Other | Affinity | Tension | Family diagonal |');
console.log('|---|---|---|---|---|');
for (const a of views) {
  for (const b of views) {
    if (a.name >= b.name) continue;
    let aff = 0;
    let ten = 0;
    for (const x of a.values) for (const y of b.values) {
      const d = dist(x, y);
      if (d <= AFFINITY) aff++;
      if (d >= TENSION) ten++;
    }
    console.log(`| ${a.name} | ${b.name} | ${aff} | ${ten} | ${diagonal[a.family] === b.family ? 'yes' : ''} |`);
  }
}
