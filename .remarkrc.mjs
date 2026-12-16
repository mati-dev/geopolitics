import remarkFrontmatter from 'remark-frontmatter';
import remarkLintFrontmatterSchema from 'remark-lint-frontmatter-schema';

// Note types: each type has a folder under notes/ and a schema in schemas/.
// To add a type, add a line here, a schema and a template.
const types = {
  concept: 'concepts',
  source: 'sources',
  worldview: 'worldviews',
  question: 'questions',
  finding: 'findings',
  mechanism: 'mechanisms',
  factor: 'factors',
};

const schemas = Object.fromEntries(
  Object.entries(types).map(([type, folder]) => [
    `./schemas/${type}.schema.json`,
    [`./notes/${folder}/**/*.md`],
  ]),
);

export default {
  plugins: [remarkFrontmatter, [remarkLintFrontmatterSchema, { schemas }]],
};
