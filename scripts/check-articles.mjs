// Checks articles against config.json `articles.languages`, the languages articles are written in.
// Every article needs `lang:` with a style guide in style/<lang>/. An article in an accepted language
// must link to its version in every other accepted language. Articles in a language no longer
// accepted stay valid (already published) and are listed as a warning.
// Usage: node scripts/check-articles.mjs [folder]
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, basename } from 'node:path';
import { parse } from 'yaml';

const root = process.argv[2] ?? 'notes/articles';
const accepted = JSON.parse(readFileSync('config.json', 'utf8')).articles.languages;

const articles = readdirSync(root)
  .filter((f) => f.endsWith('.md'))
  .map((f) => {
    const path = join(root, f);
    const text = readFileSync(path, 'utf8');
    const fm = text.match(/^---\n([\s\S]*?)\n---/);
    const data = fm ? parse(fm[1]) ?? {} : {};
    return { path, text, lang: data.lang, names: [basename(f, '.md'), ...(data.aliases ?? [])] };
  });

const byName = new Map(articles.flatMap((a) => a.names.map((n) => [n.toLowerCase(), a])));
let errors = 0;
const fail = (msg) => { console.log(msg); errors++; };

for (const a of articles) {
  if (!a.lang) { fail(`${a.path}  missing lang:`); continue; }
  if (!existsSync(`style/${a.lang}/guide.md`)) { fail(`${a.path}  lang: ${a.lang} has no style guide in style/${a.lang}/`); continue; }
  if (!accepted.includes(a.lang)) { console.log(`${a.path}  warning: lang: ${a.lang} is not in config.json articles.languages`); continue; }
  const linked = new Set(
    [...a.text.matchAll(/\[\[([^\]|#]+)/g)].map(([, t]) => byName.get(t.trim().toLowerCase())?.lang).filter(Boolean),
  );
  for (const other of accepted.filter((l) => l !== a.lang && !linked.has(l))) {
    fail(`${a.path}  no link to its ${other} version`);
  }
}

console.log(errors ? `\n✗ ${errors} article error(s)` : `✓ ${articles.length} articles; languages: ${accepted.join(', ')}`);
process.exit(errors ? 1 : 0);
