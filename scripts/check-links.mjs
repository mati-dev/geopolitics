// Checks that every [[link]] (in the body or the frontmatter) points to an existing note,
// by file name or alias. Usage: node scripts/check-links.mjs [folder]
import { readFileSync, readdirSync } from 'node:fs';
import { join, basename } from 'node:path';
import { parse } from 'yaml';

const root = process.argv[2] ?? 'notes';

const mdFiles = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? mdFiles(join(dir, e.name)) : e.name.endsWith('.md') ? [join(dir, e.name)] : [],
  );

const notes = mdFiles(root).map((path) => {
  const text = readFileSync(path, 'utf8');
  const fm = text.match(/^---\n([\s\S]*?)\n---/);
  const data = fm ? parse(fm[1]) ?? {} : {};
  return { path, text, names: [basename(path, '.md'), ...(data.aliases ?? [])] };
});

const known = new Set(notes.flatMap((n) => n.names.map((x) => x.toLowerCase())));
let broken = 0;

for (const { path, text } of notes) {
  text.split('\n').forEach((line, i) => {
    for (const [, target] of line.matchAll(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|[^\]]*)?\]\]/g)) {
      if (!known.has(target.trim().toLowerCase())) {
        console.log(`${path}:${i + 1}  broken link: [[${target}]]`);
        broken++;
      }
    }
  });
}

console.log(broken ? `\n✗ ${broken} broken link(s) in ${notes.length} notes` : `✓ ${notes.length} notes, no broken links`);
process.exit(broken ? 1 : 0);
