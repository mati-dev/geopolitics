// Matrix of worldviews by topic: what exists and what is missing.
// Topics come from the "Doxa" entries in each worldview note ("- **<topic>**: ...").
// Cells: "-" no doxa; "doxa"; "split" (Soft/Hard lines); "es+en" / "es" / "en" (articles with
// matching `worldview` and `topic` frontmatter). Then each worldview's counterpart by tension.
// Usage: node scripts/worldview-matrix.mjs
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';

const fm = (text) => parse(text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '') ?? {};
const circle = JSON.parse(readFileSync('schemas/worldview.schema.json', 'utf8')).properties.values.items.enum;
const dist = (a, b) => {
  const d = Math.abs(circle.indexOf(a) - circle.indexOf(b));
  return Math.min(d, circle.length - d);
};

const views = readdirSync('notes/worldviews')
  .filter((f) => f.endsWith('.md'))
  .map((f) => {
    const text = readFileSync(join('notes/worldviews', f), 'utf8');
    const doxa = {};
    const section = text.split(/^## Doxa$/m)[1] ?? '';
    let current;
    for (const line of section.split('\n')) {
      const m = line.match(/^- \*\*(.+?)\*\*:/);
      if (m) { current = m[1].toLowerCase(); doxa[current] = { split: false }; continue; }
      if (current && /^\s+- Soft:/.test(line)) doxa[current].split = true;
    }
    return { name: f.replace(/\.md$/, ''), values: fm(text).values ?? [], doxa };
  });

const articles = {};
for (const f of readdirSync('notes/articles').filter((f) => f.endsWith('.md'))) {
  const a = fm(readFileSync(join('notes/articles', f), 'utf8'));
  if (!a.worldview || !a.topic) continue;
  const key = `${String(a.worldview).replace(/[[\]"]/g, '')}|${String(a.topic).toLowerCase()}`;
  (articles[key] ??= new Set()).add(a.lang);
}

const topics = [...new Set(views.flatMap((v) => Object.keys(v.doxa)))].sort();
console.log(`| Topic | ${views.map((v) => v.name).join(' | ')} |`);
console.log(`|---|${views.map(() => '---').join('|')}|`);
for (const t of topics) {
  const cells = views.map((v) => {
    const langs = articles[`${v.name}|${t}`];
    if (langs) return [...langs].sort().join('+');
    if (!v.doxa[t]) return '-';
    return v.doxa[t].split ? 'split' : 'doxa';
  });
  console.log(`| ${t} | ${cells.join(' | ')} |`);
}

console.log('\n| Worldview | Counterpart (most tension; ties listed) | Tension |');
console.log('|---|---|---|');
for (const a of views) {
  let best;
  for (const b of views) {
    if (a === b) continue;
    let ten = 0;
    for (const x of a.values) for (const y of b.values) if (dist(x, y) >= 8) ten++;
    if (!best || ten > best.ten) best = { names: [b.name], ten };
    else if (ten === best.ten) best.names.push(b.name);
  }
  console.log(`| ${a.name} | ${best.names.join(', ')} | ${best.ten} |`);
}
