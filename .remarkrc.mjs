import remarkFrontmatter from 'remark-frontmatter';
import remarkLintFrontmatterSchema from 'remark-lint-frontmatter-schema';

// Each folder under notes/ is validated against the schema of its note type.
const folders = {
  actor: 'actors',
  event: 'events',
  structure: 'structures',
  thesis: 'theses',
  concept: 'concepts',
  source: 'sources',
};

const schemas = Object.fromEntries(
  Object.entries(folders).map(([type, folder]) => [
    `./schemas/${type}.schema.json`,
    [`./notes/${folder}/**/*.md`],
  ]),
);

export default {
  plugins: [remarkFrontmatter, [remarkLintFrontmatterSchema, { schemas }]],
};
