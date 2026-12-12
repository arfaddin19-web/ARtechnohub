// Google Search Console import.
//
//   node scripts/seo/gsc-import.mjs ~/Downloads/gsc-export.csv
//   node scripts/seo/gsc-import.mjs export.csv --min-impressions 20
//
// GSC is the one free source that beats every paid API for this site, because
// it reports the queries you are *almost* ranking for -- the ones sitting on
// page 2, which no third-party tool can see. This script turns a CSV export
// into a prioritised opportunity list.
//
// Why a CSV and not the API: the Search Console API needs OAuth credentials
// and a Google Cloud project. Exporting from the web UI takes thirty seconds
// and needs nothing. When this becomes a weekly chore, wire up the API then.
//
// Expected columns (any subset, names matched loosely):
//   Query / Queries, Clicks, Impressions, Position / Average Position

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { SEO_DIR, readJson, writeJson, today, header } from './lib.mjs';

const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const file = args[0];
if (!file) {
  console.error('Usage: node scripts/seo/gsc-import.mjs <gsc-export.csv> [--min-impressions N]');
  process.exit(1);
}
function flagValue(name, fallback) {
  const i = process.argv.indexOf(name);
  return i > -1 ? Number(process.argv[i + 1]) : fallback;
}
const MIN_IMPRESSIONS = flagValue('--min-impressions', 5);
const DRY_GSC = process.argv.includes('--dry-run');

/** Minimal RFC-4180 CSV parser: quoted fields, embedded commas and newlines. */
function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else quoted = false;
      } else field += c;
      continue;
    }
    if (c === '"') quoted = true;
    else if (c === ',') {
      row.push(field);
      field = '';
    } else if (c === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else if (c !== '\r') field += c;
  }
  if (field || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((r) => r.some((c) => c.trim() !== ''));
}

function findCol(headers, patterns) {
  return headers.findIndex((h) => patterns.some((p) => h.trim().toLowerCase().includes(p)));
}

const raw = await readFile(file, 'utf8');
const rows = parseCsv(raw);
if (rows.length < 2) {
  console.error('CSV has no data rows.');
  process.exit(1);
}

const headers = rows[0];
const qi = findCol(headers, ['quer']);
const ii = findCol(headers, ['impression']);
const pi = findCol(headers, ['position']);
const ci = findCol(headers, ['click']);

if (qi === -1 || pi === -1) {
  console.error(`Could not find query and position columns. Found headers: ${headers.join(', ')}`);
  console.error('Expected something like: Queries, Clicks, Impressions, Position');
  process.exit(1);
}

/** Page 2 is where the real opportunity lives: already relevant, not yet winning. */
function zone(position) {
  if (position <= 3) return 'winner';
  if (position <= 10) return 'page1-low';
  if (position <= 20) return 'near-miss';
  return 'long-tail';
}

/**
 * Expected click-through rate by position.
 *
 * Deliberately more conservative than Google's own published chart (which
 * shows ~27% at position 1). That figure predates AI overviews, featured
 * snippets and the paid slots now stacked above organic results, all of which
 * push real-world CTR well below it. Using the optimistic curve flags every
 * query as underperforming, which makes the report useless — the point is to
 * isolate genuine outliers, not to mark everything red.
 *
 * Used to answer the question GSC is uniquely good at: you are ranking, but
 * is the snippet earning its impressions? A query at position 5 with 500
 * impressions should produce roughly 19 clicks. If it produced 3, the content
 * is fine and the title is not.
 */
function expectedCtr(position) {
  const CHART = {
    1: 0.18, 2: 0.1, 3: 0.07, 4: 0.05, 5: 0.038,
    6: 0.028, 7: 0.022, 8: 0.018, 9: 0.015, 10: 0.012,
  };
  if (position <= 10) return CHART[Math.max(1, Math.round(position))] ?? 0.012;
  if (position <= 20) return 0.005;
  if (position <= 30) return 0.003;
  return 0.0015;
}

const entries = [];
for (const r of rows.slice(1)) {
  const q = (r[qi] ?? '').trim();
  const position = Number.parseFloat(r[pi]);
  if (!q || !Number.isFinite(position)) continue;
  const impressions = ii > -1 ? Number.parseInt(r[ii] ?? '0', 10) || 0 : 0;
  const clicks = ci > -1 ? Number.parseInt(r[ci] ?? '0', 10) || 0 : 0;
  if (impressions < MIN_IMPRESSIONS) continue;
  const expected = Math.round(impressions * expectedCtr(position));
  const actualCtr = impressions > 0 ? clicks / impressions : 0;
  const expCtr = expectedCtr(position);
  entries.push({
    q,
    position: Math.round(position * 10) / 10,
    impressions,
    clicks,
    zone: zone(position),
    // How much of its due the snippet earned. Below 0.5 means the title or
    // description is losing clicks the ranking has already earned.
    ctrRatio: expected > 0 ? Math.round((clicks / expected) * 100) / 100 : null,
    actualCtr: Math.round(actualCtr * 1000) / 1000,
    expectedCtr: Math.round(expCtr * 1000) / 1000,
    expectedClicks: expected,
  });
}

if (!entries.length) {
  console.error(`No rows with at least ${MIN_IMPRESSIONS} impressions.`);
  process.exit(1);
}

// Near-miss first: they need the least work for the most gain.
const ORDER = ['near-miss', 'page1-low', 'long-tail', 'winner'];
entries.sort((a, b) => {
  const z = ORDER.indexOf(a.zone) - ORDER.indexOf(b.zone);
  return z !== 0 ? z : b.impressions - a.impressions;
});

const store = await readJson(`${SEO_DIR}/gsc-queries.json`, { imported: null, queries: [] });
store.imported = today();
store.source = file;
store.queries = entries;
await writeJson(`${SEO_DIR}/gsc-queries.json`, store);

console.log(header(`GSC IMPORT · ${today()}`));
console.log(`Source: ${file}  ·  ${entries.length} queries above ${MIN_IMPRESSIONS} impressions`);

const counts = entries.reduce((m, e) => ((m[e.zone] = (m[e.zone] ?? 0) + 1), m), {});
console.log(
  `  winners ${counts.winner ?? 0}  ·  page 1 low ${counts['page1-low'] ?? 0}  ·  ` +
    `near miss ${counts['near-miss'] ?? 0}  ·  long tail ${counts['long-tail'] ?? 0}`,
);

const nearMiss = entries.filter((e) => e.zone === 'near-miss');
console.log(header(`NEAREST WINS — position 11 to 20 (${nearMiss.length})`));
if (!nearMiss.length) {
  console.log('  None. Either you own page 1 broadly, or the export was filtered too tightly.');
} else {
  nearMiss.slice(0, 20).forEach((e, i) => {
    console.log(
      `  ${String(i + 1).padStart(2)}. pos ${String(e.position).padStart(5)}  ` +
        `${String(e.impressions).padStart(5)} impr  ${e.q}`,
    );
  });
  if (nearMiss.length > 20) console.log(`  …and ${nearMiss.length - 20} more.`);
}

// ── CTR: is the snippet earning the ranking it already has? ───────────────
// GSC is the only source that can answer this. Impression count proves the
// ranking is real; the gap against expected clicks says whether the title and
// description are throwing it away.
const MIN_CTR_IMPRESSIONS = 20;
const underperforming = entries
  .filter(
    (e) =>
      e.impressions >= MIN_CTR_IMPRESSIONS &&
      e.position <= 20 &&
      e.ctrRatio !== null &&
      e.ctrRatio < 0.5,
  )
  .sort((a, b) => a.ctrRatio - b.ctrRatio);

console.log(header(`SNIPPETS LOSING CLICKS — actual under half of expected (${underperforming.length})`));
if (!underperforming.length) {
  console.log(`  None above ${MIN_CTR_IMPRESSIONS} impressions. Titles and descriptions are pulling their weight.`);
} else {
  underperforming.slice(0, 15).forEach((e) => {
    const gap = e.expectedClicks - e.clicks;
    console.log(
      `  pos ${String(e.position).padStart(5)}  ${String(e.impressions).padStart(5)} impr  ` +
        `${String(e.clicks).padStart(3)} clk (due ${String(e.expectedClicks).padStart(3)})  ` +
        `−${String(gap).padStart(3)}  ${e.q}`,
    );
  });
  console.log('\n  Each row is a title or meta description problem, not a content problem.');
  console.log('  Rewrite the snippet for these before writing anything new.');
}

// ── Week-over-week movement ───────────────────────────────────────────────
const gscHistory = await readJson(`${SEO_DIR}/gsc-history.json`, { runs: [] });
const lastRun = gscHistory.runs.at(-1) ?? null;

console.log(header('MOVEMENT SINCE LAST IMPORT'));
if (!lastRun) {
  console.log('  First import recorded. Movement appears from the next one.');
} else {
  let up = 0;
  let down = 0;
  const notable = [];
  for (const e of entries) {
    const before = lastRun.queries[e.q];
    if (!before) continue;
    const di = e.impressions - before.impressions;
    const dc = e.clicks - before.clicks;
    if (di > 0) up++;
    if (di < 0) down++;
    if (Math.abs(di) >= 50 || Math.abs(dc) >= 5) {
      notable.push({ q: e.q, di, dc, position: e.position, beforePos: before.position });
    }
  }
  notable.sort((a, b) => Math.abs(b.di) - Math.abs(a.di));
  if (!notable.length) {
    console.log('  No query moved by 50+ impressions or 5+ clicks.');
  } else {
    notable.slice(0, 12).forEach((n) => {
      const arrow = n.di > 0 ? '\x1b[32m▲\x1b[0m' : '\x1b[31m▼\x1b[0m';
      const moved = n.position !== n.beforePos ? `  pos ${n.beforePos}→${n.position}` : '';
      console.log(
        `  ${arrow} ${n.di > 0 ? '+' : ''}${n.di} impr  ${n.dc > 0 ? '+' : ''}${n.dc} clk${moved}  ${n.q}`,
      );
    });
  }
  console.log(`  impressions up on ${up}, down on ${down}`);
}

if (!DRY_GSC) {
  gscHistory.runs.push({ date: today(), queries: Object.fromEntries(entries.map((e) => [e.q, e])) });
  if (gscHistory.runs.length > 56) gscHistory.runs = gscHistory.runs.slice(-56);
  await writeJson(`${SEO_DIR}/gsc-history.json`, gscHistory);
}

const lowPage1 = entries.filter((e) => e.zone === 'page1-low' && e.clicks === 0);
if (lowPage1.length) {
  console.log(header(`PAGE 1 WITH ZERO CLICKS — wrong snippet or intent (${lowPage1.length})`));
  lowPage1.slice(0, 10).forEach((e) =>
    console.log(`  pos ${String(e.position).padStart(5)}  ${String(e.impressions).padStart(5)} impr  ${e.q}`),
  );
}

console.log(`
Next:
  node scripts/seo/content-brief.mjs "<pick one from near-miss above>"
  node scripts/seo/serp-tracker.mjs        # add new queries to seo/queries.json

Saved to seo/gsc-queries.json`);
