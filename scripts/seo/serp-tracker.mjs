// Weekly SERP tracker.
//
//   node scripts/seo/serp-tracker.mjs            # record this week
//   node scripts/seo/serp-tracker.mjs --dry-run   # check without saving
//
// Records where mpossoftware.com.np sits for every query in seo/queries.json
// and diffs the result against the previous run. History accumulates in
// seo/serp-history.json, which is worth committing -- the value is in the
// week-over-week movement, not any single snapshot.
//
// DuckDuckGo rate-limits hard. A run where some queries come back empty is
// reported as "limited" and simply skipped, never recorded as "not ranking".

import { SEO_DIR, readJson, writeJson, serp, sleep, today, header } from './lib.mjs';

// Two history files, on purpose.
//
//   serp-history.json  committed. Positions only -- safe to publish.
//   serp-detail.json   local only (gitignored). Adds the top-10 hostnames,
//                      which name competitor domains and must not reach the
//                      public repository.
//
// The tracker reads both: movement and gap reporting come from the sanitized
// file, and the "who owns the top 3" report comes from the detail file when
// it exists.
function stripHosts(positions) {
  const out = {};
  for (const [q, v] of Object.entries(positions)) {
    const { intent, position, stale, limited } = v;
    out[q] = { intent, position, ...(stale ? { stale: true } : {}), ...(limited === false ? {} : {}) };
  }
  return out;
}

const DRY = process.argv.includes('--dry-run');

function argValue(flag) {
  const i = process.argv.indexOf(flag);
  return i > -1 ? process.argv[i + 1] : undefined;
}
// DuckDuckGo will block a full 34-query sweep in one sitting. --limit runs a
// slice so repeated smaller runs stay under the threshold.
const LIMIT = Number(argValue('--limit') ?? 0);

// Collection can also be done outside this script and fed in. Node's fetch
// gets bot-flagged by DuckDuckGo while a real browser does not, so
// `--input <file>` skips fetching entirely and merges pre-collected results
// through the same history and reporting logic. See scripts/seo/README.md.
const INPUT = argValue('--input');

const queries = await readJson(`${SEO_DIR}/queries.json`, null);
const history = await readJson(`${SEO_DIR}/serp-history.json`, { runs: [] });
const detail = await readJson(`${SEO_DIR}/serp-detail.json`, { runs: [] });

if (!queries?.queries?.length) {
  console.error('seo/queries.json is missing or empty.');
  process.exit(1);
}

const wanted = LIMIT > 0 ? queries.queries.slice(0, LIMIT) : queries.queries;
const previous = history.runs.at(-1) ?? null;
const date = today();
const positions = {};
let limitedCount = 0;
let recorded = 0;
let consecutiveLimited = 0;

console.log(header(`SERP TRACKING · ${date}`));
console.log(`Target: ${queries.target}  ·  ${wanted.length} of ${queries.queries.length} queries`);

if (INPUT) {
  const provided = await readJson(INPUT, null);
  if (!provided) {
    console.error(`Could not read ${INPUT}`);
    process.exit(1);
  }
  let missing = 0;
  for (const entry of wanted) {
    const v = provided[entry.q];
    if (!v) {
      missing++;
      continue;
    }
    recorded++;
    positions[entry.q] = { intent: entry.intent, position: v.position ?? null, top: v.top ?? [], limited: false };
    const pos = v.position == null ? 'not top 10' : `#${v.position}`;
    const mark = v.position == null ? '\x1b[31m' : v.position < 3 ? '\x1b[32m' : '\x1b[33m';
    process.stdout.write(`  ${mark}${pos.padEnd(11)}\x1b[0m ${entry.q}\n`);
  }
  if (missing) console.log(`  (${missing} queries absent from the input file — skipped)`);
} else {
  for (const entry of wanted) {
    const { q, intent } = entry;
    const { results, limited } = await serp(q, { market: queries.market });

    if (limited) {
      limitedCount++;
      consecutiveLimited++;
      // Never record a gap we did not actually observe.
      const last = previous?.positions?.[q];
      if (last) {
        positions[q] = { ...last, stale: true };
        process.stdout.write(`  ~ ${q}  (rate limited, kept last known)\n`);
      } else {
        process.stdout.write(`  ~ ${q}  (rate limited, no prior data — skipped)\n`);
      }
      // Two blocked queries in a row means the IP is banned, not unlucky.
      // Stop rather than burn another ten minutes earning a longer ban.
      if (consecutiveLimited >= 2) {
        process.stdout.write(
          '  \x1b[31m✗ Two blocked in a row — stopping this run. ' +
            'Wait a while, or use --limit to run a smaller slice.\x1b[0m\n',
        );
        break;
      }
      await sleep(30000);
      continue;
    }

    consecutiveLimited = 0;
    recorded++;
    const idx = results.findIndex((r) => r.host.includes(queries.target));
    positions[q] = {
      intent,
      position: idx === -1 ? null : idx + 1,
      top: results.slice(0, 10).map((r) => r.host),
      limited: false,
    };

    const pos = idx === -1 ? 'not top 10' : `#${idx + 1}`;
    const mark = idx === -1 ? '\x1b[31m' : idx < 3 ? '\x1b[32m' : '\x1b[33m';
    process.stdout.write(`  ${mark}${pos.padEnd(11)}\x1b[0m ${q}\n`);

    // Polite gap between requests. DuckDuckGo bans faster than you would expect.
    await sleep(3500 + Math.random() * 2500);
  }
}

// Merge into the previous baseline so a rate-limited sweep enriches the history
// instead of replacing it with a sparse snapshot that loses earlier readings.
const baseline = { ...(previous?.positions ?? {}) };
for (const [q, v] of Object.entries(positions)) baseline[q] = v;

// Hostnames are kept only in the local detail file, never in the committed one.
const detailBaseline = { ...(detail.runs.at(-1)?.positions ?? {}) };
for (const [q, v] of Object.entries(positions)) detailBaseline[q] = v;

const run = { date, positions: stripHosts(baseline), recorded, limited: limitedCount };
const runDetail = { date, positions: baseline, recorded, limited: limitedCount };

if (!DRY) {
  history.runs.push(run);
  detail.runs.push(runDetail);
  // Keep a year of history; both files stay small and diffable.
  if (history.runs.length > 56) history.runs = history.runs.slice(-56);
  if (detail.runs.length > 56) detail.runs = detail.runs.slice(-56);
  await writeJson(`${SEO_DIR}/serp-history.json`, history);
  await writeJson(`${SEO_DIR}/serp-detail.json`, detail);
}

// ── Diff against the previous run ──────────────────────────────────────────
console.log(header('MOVEMENT SINCE LAST RUN'));

if (!previous) {
  console.log('  First run recorded. Movement will appear from the next run.');
} else {
  let moved = 0;
  for (const [q, now] of Object.entries(positions)) {
    const before = previous.positions?.[q];
    if (!before || now.stale || before.stale) continue;
    if (before.position === now.position) continue;
    moved++;
    const from = before.position ?? '—';
    const to = now.position ?? '—';
    const better = (now.position ?? 99) < (before.position ?? 99);
    const arrow = better ? '\x1b[32m▲\x1b[0m' : '\x1b[31m▼\x1b[0m';
    console.log(`  ${arrow} ${q}: ${from} → ${to}`);
  }
  if (moved === 0) console.log('  No position changes among the queries re-checked this run.');
}

// ── Current gaps ───────────────────────────────────────────────────────────
console.log(header('NOT RANKING IN THE TOP 10'));
const gaps = Object.entries(baseline)
  .filter(([, v]) => v.position === null && !v.stale)
  .sort((a, b) => a[0].localeCompare(b[0]));
gaps.forEach(([q, v]) => console.log(`  · ${q}  [${v.intent}]`));
if (!gaps.length) console.log('  None — every query with fresh data is in the top 10.');

const unmeasured = wanted.filter((e) => !baseline[e.q]).map((e) => e.q);
if (unmeasured.length) {
  console.log(header('NOT YET MEASURED'));
  unmeasured.forEach((q) => console.log(`  · ${q}`));
}

console.log(header('TOP 3 HOLDERS (who owns the money terms)'));
const owners = new Map();
for (const [, v] of Object.entries(detailBaseline)) {
  if (v.stale) continue;
  for (const host of (v.top ?? []).slice(0, 3)) {
    if (host.includes(queries.target)) continue;
    owners.set(host, (owners.get(host) ?? 0) + 1);
  }
}
if (!owners.size) {
  console.log('  No host data yet — it lives in the local seo/serp-detail.json.');
}
[...owners.entries()]
  .sort((a, b) => b[1] - a[1])
  .slice(0, 10)
  .forEach(([host, n]) => console.log(`  ${String(n).padStart(3)}×  ${host}`));

console.log(
  `\nRecorded ${recorded}/${wanted.length} this run` +
    (limitedCount ? ` · ${limitedCount} rate-limited` : '') +
    (DRY
      ? ' · dry run, not saved'
      : ` · baseline now covers ${Object.keys(baseline).length} queries`),
);
