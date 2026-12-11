// Content brief generator.
//
//   node scripts/seo/content-brief.mjs "food cost percentage restaurant"
//   node scripts/seo/content-brief.mjs "cafe pos software nepal" --open
//
// Turns a target query into a written brief: whether we already cover it, a
// slug, title and meta options with character counts, an H2 outline built from
// autocomplete subtopics, FAQ seeds, and internal links to wire in.
//
// Output goes to stdout and is saved under seo/briefs/. The brief is a starting
// point for a writer, not a finished article -- autocomplete tells you what
// people ask, not what the right answer is.

import { writeFile, mkdir, readFile } from 'node:fs/promises';
import { SEO_DIR, ROOT, autocomplete, sleep, today, header, isCovered, matchedWords } from './lib.mjs';

const query = process.argv.filter((a) => !a.startsWith('--'))[2];
if (!query) {
  console.error('Usage: node scripts/seo/content-brief.mjs "<target query>"');
  process.exit(1);
}

// Internal pages worth linking from a new article, with the anchor to use.
const INTERNAL_LINKS = [
  ['/pos-software-nepal/', 'POS Software in Nepal'],
  ['/billing-software-nepal/', 'Billing Software Nepal'],
  ['/ird-approved-billing-software-nepal/', 'IRD Approved Billing Software'],
  ['/restaurant-pos-software/', 'Restaurant POS Software'],
  ['/restaurant-management-software-pokhara/', 'Restaurant Software Pokhara'],
  ['/blog/cafe-pos-software-nepal/', 'Café POS Guide'],
  ['/features/order-management/', 'Order Management'],
  ['/features/kot-kitchen/', 'KOT & Kitchen Display'],
  ['/features/billing-payments/', 'Billing & Payments'],
  ['/features/inventory-stock/', 'Inventory & Stock'],
  ['/features/vat-compliance/', 'VAT & IRD Reporting'],
  ['/features/sales-reports/', 'Sales Reports'],
  ['/use-cases/restaurants-cafes/', 'For Restaurants & Cafés'],
  ['/use-cases/retail-stores/', 'For Retail Shops'],
  ['/pricing/', 'MPOS Pricing'],
  ['/faq/', 'FAQ'],
];

function slugify(s) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 70);
}

// Titles are capped at 60 characters, meta descriptions at 160. Using one
// limit for both flags every valid meta description as "too long".
function count(s, max) {
  return `${s.length}/${max}${s.length > max ? ' ✗ too long' : s.length > max - 8 ? ' ⚠ tight' : ' ✓'}`;
}

const ACRONYMS = ['POS', 'VAT', 'IRL', 'IRD', 'CBMS', 'KOT', 'HR', 'GST', 'ROI', 'MPOS'];
function titleCase(s) {
  return s.replace(/\b[a-z]+\b/g, (w) => {
    const upper = ACRONYMS.includes(w.toUpperCase());
    return upper ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1);
  });
}

async function siteCorpus() {
  const files = ['app/blog/posts.ts', 'app/features/data.ts', 'app/use-cases/data.ts'];
  const parts = await Promise.all(
    files.map((f) =>
      readFile(`${ROOT}/${f}`, 'utf8').catch(() => ''),
    ),
  );
  return parts.join(' ').toLowerCase();
}

const corpus = await siteCorpus();
const slug = slugify(query);

// Already covered? Delegated to the shared check so this script and
// keyword-discovery.mjs always agree about what counts as coverage.
const hits = matchedWords(query, corpus);
const alreadyCovered = isCovered(query, corpus);

const subs = await autocomplete(query, { market: 'NP' });
await sleep(400);
// One extra level down for the strongest subtopics.
const deeper = [];
for (const s of subs.slice(0, 5)) {
  const more = await autocomplete(s, { market: 'NP' });
  deeper.push(...more.slice(0, 6));
  await sleep(300 + Math.random() * 250);
}
const allSubs = [...new Set([...subs, ...deeper])].filter(
  (s) => s.toLowerCase() !== query.toLowerCase(),
);

const titleBase = titleCase(query);
const inNepal = /\bnepal\b/i.test(query);
const title = `${titleBase}${inNepal ? '' : ' in Nepal'} (2026 Guide)`;
const titleAlt = `${titleBase}${inNepal ? '' : ': Nepal'} — What to Know Before You Buy`;
// Long queries blow past the 60-character title limit, so offer a trimmed
// variant rather than only flagging the problem.
const titleShort =
  titleCase(query.split(/\s+/).slice(0, 5).join(' ')).slice(0, 44).trim() + ' (2026)';
const meta =
  `A practical guide to ${query} for businesses in Nepal: what it is, how it works, ` +
  `what to check, and the mistakes worth avoiding.`;

const lines = [];
lines.push(`# Brief: ${query}`);
lines.push('');
lines.push(`**Generated:** ${today()}  ·  **Suggested slug:** \`/blog/${slug}/\``);
lines.push('');
lines.push(`## Coverage check`);
lines.push(
  alreadyCovered
    ? `> ⚠️ **Already covered.** ` +
        (hits.length
          ? `Existing copy mentions ${hits.join(', ')}. `
          : `The site already has a page for this query. `) +
        `Either strengthen the existing page instead of publishing a near-duplicate, or make this one clearly distinct (different intent, different angle).`
    : `> ✅ **No existing coverage found.** Nothing on the site currently answers this query.`,
);
lines.push('');
lines.push('## Title options');
lines.push(`| Title | Length |`);
lines.push(`| --- | --- |`);
lines.push(`| ${title} | ${count(title, 60)} |`);
lines.push(`| ${titleAlt} | ${count(titleAlt, 60)} |`);
if (titleShort !== title && titleShort !== titleAlt) {
  lines.push(`| ${titleShort} | ${count(titleShort, 60)} |`);
}
lines.push('');
lines.push('## Meta description');
lines.push('```');
lines.push(meta);
lines.push('```');
lines.push(`Length: ${count(meta, 160)}`);
lines.push('');
lines.push('## Suggested H2 outline');
lines.push('');
lines.push(`1. What ${query} actually means`);
lines.push(`2. Why it matters for a Nepali business`);
lines.push(`3. The core calculation or process, step by step`);
lines.push(`4. Realistic targets and what "good" looks like in Nepal`);
lines.push(`5. Common mistakes businesses make`);
lines.push(`6. How to get started, in order`);
lines.push(`7. How MPOS fits in`);
lines.push('');
if (allSubs.length) {
  lines.push('## Subtopics people actually search for');
  lines.push('');
  lines.push('Use these as H3s or FAQ entries — they are real autocomplete demand, not invented:');
  lines.push('');
  allSubs.slice(0, 30).forEach((s) => lines.push(`- ${s}`));
  lines.push('');
}
lines.push('## FAQ seeds');
lines.push('');
const faqSeeds = allSubs.length
  ? allSubs.slice(0, 6).map((s) => `What is ${s.replace(/^what is /i, '')}?`)
  : [
      `What is ${query}?`,
      `How much does ${query} cost in Nepal?`,
      `Which businesses in Nepal need ${query}?`,
      `What should I check before buying ${query}?`,
      `How does MPOS handle ${query}?`,
    ];
faqSeeds.forEach((q) => lines.push(`- ${q}`));
lines.push('');
lines.push('## Internal links to include');
lines.push('');
lines.push('| Anchor | Target |');
lines.push('| --- | --- |');
INTERNAL_LINKS.slice(0, 8).forEach(([href, anchor]) =>
  lines.push(`| ${anchor} | ${href} |`),
);
lines.push('');
lines.push('## Requirements');
lines.push('');
lines.push('- 1,200+ words. Competitors on these terms run 1,500–2,500.');
lines.push('- At least 6 H2s, 4+ FAQs with `FAQPage` schema.');
lines.push('- Nepal-specific throughout. Generic global content does not compete here.');
lines.push('- Every factual claim must be verifiable. Flag anything that changes over time.');
lines.push('- Do not name competitors on the page.');
lines.push('');

const md = lines.join('\n');
console.log('\n' + md);

await mkdir(`${SEO_DIR}/briefs`, { recursive: true });
const path = `${SEO_DIR}/briefs/${slug}.md`;
await writeFile(path, md, 'utf8');
console.log(`\n\x1b[2mSaved to ${path}\x1b[0m`);
