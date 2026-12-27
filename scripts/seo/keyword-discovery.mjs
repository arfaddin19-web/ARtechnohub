// Autocomplete keyword discovery.
//
//   node scripts/seo/keyword-discovery.mjs            # new demand only
//   node scripts/seo/keyword-discovery.mjs --all      # everything seen so far
//
// Pulls Google Autocomplete for every seed in seo/seeds.json, scoped to Nepal,
// and reports suggestions that have not been seen before. Each new term is
// checked against the site's existing titles and slugs so the output separates
// "new demand we already cover" from "new demand we have nothing for".
//
// Seen terms accumulate in seo/keywords-seen.json. Commit it -- without it the
// script reports the same suggestions every run.

import { readFile } from 'node:fs/promises';
import { SEO_DIR, ROOT, readJson, writeJson, autocomplete, sleep, today, header, isCovered } from './lib.mjs';

const SHOW_ALL = process.argv.includes('--all');
const seeds = await readJson(`${SEO_DIR}/seeds.json`, null);
const seenDoc = await readJson(`${SEO_DIR}/keywords-seen.json`, { firstSeen: {} });

if (!seeds?.seeds?.length) {
  console.error('seo/seeds.json is missing or empty.');
  process.exit(1);
}

// What the site already talks about, used by the shared coverage check.
async function collectText(path) {
  try {
    return await readFile(path, 'utf8');
  } catch {
    return '';
  }
}

const [posts, features, useCases] = await Promise.all([
  collectText(`${ROOT}/app/blog/posts.ts`),
  collectText(`${ROOT}/app/features/data.ts`),
  collectText(`${ROOT}/app/use-cases/data.ts`),
]);
const corpus = `${posts} ${features} ${useCases}`.toLowerCase();
const covered = (term) => isCovered(term, corpus);

const fresh = [];
const all = [];
let seenCount = 0;

console.log(header(`KEYWORD DISCOVERY · ${today()}`));
console.log(`Seeds: ${seeds.seeds.length}  ·  Previously seen: ${Object.keys(seenDoc.firstSeen).length}`);

for (const seed of seeds.seeds) {
  const suggestions = await autocomplete(seed, { market: seeds.market ?? 'NP' });
  await sleep(350 + Math.random() * 300);

  for (const raw of suggestions) {
    const term = String(raw).trim();
    if (!term) continue;
    const key = term.toLowerCase();
    all.push({ term, seed });

    if (seenDoc.firstSeen[key]) {
      seenCount++;
      continue;
    }
    seenDoc.firstSeen[key] = { firstSeen: today(), from: seed };
    fresh.push({ term, seed, covered: covered(term) });
  }
}

// ── Report ────────────────────────────────────────────────────────────────
const uncovered = fresh.filter((f) => !f.covered);
const alreadyCovered = fresh.filter((f) => f.covered);

console.log(header(`NEW DEMAND — ${fresh.length} terms never seen before`));

if (SHOW_ALL) {
  all.forEach(({ term, seed }) => {
    const isNew = !seenCount || fresh.some((f) => f.term === term);
    console.log(`  ${isNew ? '\x1b[36mNEW\x1b[0m' : '   '} ${term}  ← ${seed}`);
  });
} else {
  if (!fresh.length) console.log('  Nothing new this run. Demand signals are stable.');
  uncovered.forEach(({ term, seed }) =>
    console.log(`  \x1b[31m✗ uncovered\x1b[0m  ${term}   ← ${seed}`),
  );
  if (alreadyCovered.length) {
    console.log(`\n  Already covered (${alreadyCovered.length}):`);
    alreadyCovered.forEach(({ term }) => console.log(`    · ${term}`));
  }
}

console.log(header('PRIORITY: uncovered new demand, worth a brief'));
if (!uncovered.length) {
  console.log('  No uncovered new demand. Consider adding more seeds.');
} else {
  uncovered
    .slice(0, 15)
    .forEach((u, i) => console.log(`  ${String(i + 1).padStart(2)}. ${u.term}`));
  if (uncovered.length > 15) console.log(`  …and ${uncovered.length - 15} more.`);
}

await writeJson(`${SEO_DIR}/keywords-seen.json`, seenDoc);
console.log(
  `\nTracked ${Object.keys(seenDoc.firstSeen).length} unique terms · saved to seo/keywords-seen.json`,
);
