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

const entries = [];
for (const r of rows.slice(1)) {
  const q = (r[qi] ?? '').trim();
  const position = Number.parseFloat(r[pi]);
  if (!q || !Number.isFinite(position)) continue;
  const impressions = ii > -1 ? Number.parseInt(r[ii] ?? '0', 10) || 0 : 0;
  const clicks = ci > -1 ? Number.parseInt(r[ci] ?? '0', 10) || 0 : 0;
  if (impressions < MIN_IMPRESSIONS) continue;
  entries.push({ q, position: Math.round(position * 10) / 10, impressions, clicks, zone: zone(position) });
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
