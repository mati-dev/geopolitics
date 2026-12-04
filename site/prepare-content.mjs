// Copies notes/ into a Quartz content folder and appends a "Properties" section built from
// the frontmatter, so typed fields are visible on the site and frontmatter [[links]] become
// graph edges (Quartz only crawls links in the body).
// Usage: node site/prepare-content.mjs <notes-dir> <quartz-content-dir>
import { cpSync, readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';

const [src = 'notes', dest] = process.argv.slice(2);
if (!dest) throw new Error('usage: prepare-content.mjs <notes-dir> <content-dir>');

const HIDDEN = new Set(['type', 'aliases', 'tags', 'title', 'created', 'updated', 'status', 'draft']);
const label = (key) => key.replace(/_/g, ' ').replace(/^./, (c) => c.toUpperCase());
const render = (value) =>
  Array.isArray(value)
    ? value.map((v) => (typeof v === 'object' ? JSON.stringify(v) : String(v))).join(' · ')
    : String(value);

mkdirSync(dest, { recursive: true });
cpSync(src, dest, { recursive: true });

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : e.name.endsWith('.md') ? [join(dir, e.name)] : [],
  );

for (const file of walk(dest)) {
  const text = readFileSync(file, 'utf8');
  const fm = text.match(/^---\n([\s\S]*?)\n---/);
  if (!fm) continue;
  const data = parse(fm[1]) ?? {};
  if (!data.type) continue;
  const rows = Object.entries(data)
    .filter(([k, v]) => !HIDDEN.has(k) && v !== null && !(Array.isArray(v) && v.length === 0))
    .filter(([k]) => k !== 'history')
    .map(([k, v]) => `| ${label(k)} | ${render(v).replace(/\|/g, '\\|').replace(/\n/g, ' ')} |`);
  if (data.history) {
    rows.push(
      `| History | ${data.history.map((h) => `${h.date}: ${h.confidence}${h.reason ? ` (${h.reason})` : ''}`).join(' · ')} |`,
    );
  }
  const section = `\n\n## Properties\n\n| Field | Value |\n| --- | --- |\n| Type | ${data.type} |\n${rows.join('\n')}\n`;
  writeFileSync(file, text.trimEnd() + section);
}
console.log(`Prepared ${walk(dest).length} notes in ${dest}`);
