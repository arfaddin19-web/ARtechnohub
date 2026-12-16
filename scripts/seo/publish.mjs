// Scaffold a new blog post into app/blog/posts.ts.
//
//   node scripts/seo/publish.mjs my-new-slug "My Article Title" --tag "Pricing"
//
// Inserts a marked TODO template at the end of the POSTS array, then runs the
// TypeScript check. If the check fails the file is restored byte-for-byte, so
// a bad run cannot leave posts.ts broken.
//
// This deliberately does NOT write article body copy. The template is a
// skeleton with placeholders for a human (or a reviewed draft) to fill in.

import { readFile, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { ROOT, today, header } from './lib.mjs';

const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const tagIdx = process.argv.indexOf('--tag');
const slug = args[0];
const title = args[1];
const tag = tagIdx > -1 ? process.argv[tagIdx + 1] : 'Business';

if (!slug || !title) {
  console.error('Usage: node scripts/seo/publish.mjs <slug> "<Title>" [--tag "Tag"]');
  process.exit(1);
}
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
  console.error(`Slug "${slug}" must be lowercase letters, numbers and hyphens only.`);
  process.exit(1);
}

const POSTS_PATH = `${ROOT}/app/blog/posts.ts`;
const original = await readFile(POSTS_PATH, 'utf8');

if (original.includes(`slug: '${slug}'`)) {
  console.error(`A post with slug "${slug}" already exists.`);
  process.exit(1);
}

// The POSTS array is the only top-level `];` in the file.
const closeIdx = original.lastIndexOf('];');
if (closeIdx === -1) {
  console.error('Could not find the end of the POSTS array in posts.ts.');
  process.exit(1);
}

const pad = '  ';
const template = [
  `  {`,
  `${pad}slug: '${slug}',`,
  `${pad}title: 'TODO — rewrite for search intent',`,
  `${pad}metaTitle: 'TODO — under 60 characters',`,
  `${pad}description:`,
  `${pad}  'TODO — meta description, aim for 140-155 characters and include the target query.',`,
  `${pad}date: '${today()}',`,
  `${pad}tag: '${tag.replace(/'/g, "\\'")}',`,
  `${pad}readingTime: 'TODO min read',`,
  `${pad}excerpt:`,
  `${pad}  'TODO — one sentence the reader sees under the headline.',`,
  `${pad}blocks: [`,
  `${pad}  { type: 'p', text: 'TODO — introduction. Answer the query in the first two sentences; do not warm up.' },`,
  `${pad}  { type: 'h', text: 'TODO — first H2' },`,
  `${pad}  { type: 'p', text: 'TODO' },`,
  `${pad}  { type: 'ul', items: ['TODO', 'TODO'] },`,
  `${pad}],`,
  `${pad}links: [`,
  `${pad}  { href: '/pos-software-nepal/', label: 'POS Software Nepal' },`,
  `${pad}  { href: '/contact/', label: 'Talk to MPOS Software' },`,
  `${pad}],`,
  `${pad}faq: [`,
  `${pad}  { q: 'TODO question?', a: 'TODO answer.' },`,
  `${pad}],`,
  `  },`,
  ``,
].join('\n');

const updated = original.slice(0, closeIdx) + template + original.slice(closeIdx);

console.log(header(`SCAFFOLD · ${slug}`));
await writeFile(POSTS_PATH, updated, 'utf8');
console.log(`  Inserted template into app/blog/posts.ts`);

// Verify before calling it done. `shell` is required on Windows, where npx is
// npx.cmd and execFileSync cannot resolve it directly.
try {
  execFileSync('npx', ['tsc', '--noEmit'], {
    cwd: ROOT,
    stdio: 'pipe',
    timeout: 180000,
    shell: process.platform === 'win32',
  });
  console.log('  \x1b[32m✓ typecheck passed\x1b[0m');
} catch (err) {
  await writeFile(POSTS_PATH, original, 'utf8');
  console.error('  \x1b[31m✗ typecheck failed — posts.ts restored\x1b[0m');
  console.error(String(err.stdout ?? err.message).slice(0, 2000));
  process.exit(1);
}

console.log(`
Next steps:
  1. Fill in every TODO in app/blog/posts.ts (slug: '${slug}').
  2. Get to 1,200+ words with 6+ H2s and 4+ FAQs.
  3. Add the route to llms.txt under "## Guides".
  4. npx tsc --noEmit && npm run build
  5. Commit.

Generate a brief first with:
  node scripts/seo/content-brief.mjs "<target query>"
`);
