// Google Search Console question filters.
//
//   node scripts/seo/question-regex.mjs                       # print every filter
//   node scripts/seo/question-regex.mjs --name question       # print one, ready to paste
//   node scripts/seo/question-regex.mjs --test "how much does pos cost"
//   node scripts/seo/question-regex.mjs --csv export.csv      # apply a filter to a GSC export
//   node scripts/seo/question-regex.mjs --csv export.csv --name price
//
// GSC shows you the queries people typed; it does not group them. The custom
// (regex) filter does. Every *question* a buyer types — "how much does pos
// cost", "ird approved k ho" — is a page that does not exist yet, and the
// question-intent pattern below surfaces all of them in one screen.
//
// This is the same move as asking an AI "what would my customers ask" and
// pasting the answer back into Search Console, except the answer lives in
// seo/questions.json where it can be reviewed, diffed and re-used.
//
// Search Console runs RE2, which is a subset of what JavaScript RegExp
// accepts, so the generated patterns deliberately use only the shared part:
// literals, groups, alternation, ^ $ and \b. No lookahead, no backreferences.
// Rules that bite otherwise:
//   - matching is case-insensitive unless the pattern starts with (?-i)
//   - patterns are capped at 4096 characters (the API documents this)
//   - a malformed regex shows NO error — it just returns zero rows, exactly
//     like a valid pattern with no matches. Always --test before trusting an
//     empty result.

import { readFile } from 'node:fs/promises';
import { SEO_DIR, readJson, header, parseCsv, findCol } from './lib.mjs';

const LIMIT = 4096;

// ── Question openers ────────────────────────────────────────────────────────
// Two shapes each: anchored (the query *is* the question) and unanchored (the
// question is wrapped in other words: "nepal ma pos kaha kinne"). Nepali is
// transliterated because that is how it gets typed, and this market searches
// in both languages.
const EN_START = [
  'how', 'what', 'when', 'where', 'why', 'which', 'who', 'whose',
  'is', 'are', 'was', 'were', 'can', 'could', 'should', 'would', 'will',
  'do', 'does', 'did', 'has', 'have', 'had', 'may', 'might', 'must',
  'need', 'want',
];
const EN_PHRASE = [
  'how much', 'how many', 'how do', 'how does', 'how can', 'how to',
  'what is', 'what are', "what's", 'what does', 'why is', 'why do',
  'which is', 'which are', 'where can', 'where do', 'where to',
  'when to', 'when is', 'who provides', 'is it', 'is there', 'is the',
  'are there', 'can i', 'can we', 'can you', 'does it', 'does the',
  'do i', 'do we', 'should i', 'should we',
];
const NE_START = ['kun', 'kasto', 'kaha', 'kasari', 'kina', 'kati', 'kahile', 'ke'];
const NE_MID = ['kun', 'kasto', 'kaha', 'kasari', 'kina', 'kati', 'kinne', 'k ho', 'ke ho'];

/** Escape a literal so it survives RE2 and RegExp alike. */
function escapeLiteral(term) {
  return term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * One alternation member, word-bounded only where the term starts and ends
 * with a word character — \b around a term beginning with punctuation would
 * not mean anything.
 */
function bounded(term) {
  const e = escapeLiteral(term);
  const lead = /^[a-z0-9]/i.test(term) ? '\\b' : '';
  const trail = /[a-z0-9]$/i.test(term) ? '\\b' : '';
  return `${lead}${e}${trail}`;
}

const alternation = (list) => list.map(bounded).join('|');

function buildQuestion() {
  // bounded() already puts \b around every member, so the phrase groups need
  // no extra boundary of their own.
  return `(${[
    `^(${alternation(EN_START)})`,
    `(${alternation(EN_PHRASE)})`,
    `^(${alternation(NE_START)})`,
    `(${alternation(NE_MID)})`,
  ].join('|')})`;
}

const buildTopic = (topic) => `(${alternation(topic.terms)})`;

/**
 * Every filter this script can print. `question` isolates question-shaped
 * queries, `topic:<id>` isolates one buying topic, `all` is both.
 */
function buildFilters(topics) {
  const filters = { question: buildQuestion() };
  for (const t of topics) filters[`topic:${t.id}`] = buildTopic(t);
  filters.all = `(${[filters.question, ...topics.map(buildTopic)].join('|')})`;
  return filters;
}

/**
 * Problems that would make Search Console return nothing without saying why.
 * RE2 rejects a few constructs RegExp accepts, so a successful JS compile is
 * necessary but not sufficient — the patterns only ever use the shared subset
 * by construction, and this checks nothing smuggled in from questions.json.
 */
function problems(name, pattern) {
  const out = [];
  if (pattern.length > LIMIT) {
    out.push(`${pattern.length} chars — over the ${LIMIT} character limit; drop terms or split the filter`);
  }
  if (/\(\?[=!<]/.test(pattern)) out.push('lookahead/lookbehind are not supported by RE2');
  if (/\\[1-9]/.test(pattern)) out.push('backreferences are not supported by RE2');
  try {
    new RegExp(pattern, 'i');
  } catch (e) {
    out.push(`does not compile: ${e.message}`);
  }
  return out.map((p) => `${name}: ${p}`);
}

// ── Flags ───────────────────────────────────────────────────────────────────
const argv = process.argv.slice(2);
const flag = (name) => {
  const i = argv.indexOf(name);
  return i > -1 ? argv[i + 1] : undefined;
};
const NAME = flag('--name');
const TEST = flag('--test');
const CSV = flag('--csv');

const questionsDoc = await readJson(`${SEO_DIR}/questions.json`, null);
if (!questionsDoc || !Array.isArray(questionsDoc.topics) || !questionsDoc.topics.length) {
  console.error('seo/questions.json is missing or has no topics.');
  process.exit(1);
}
const topics = questionsDoc.topics;
const filters = buildFilters(topics);
const wanted = NAME ? [`topic:${NAME}`, NAME].find((k) => k in filters) : null;

if (NAME && !wanted) {
  console.error(`Unknown filter "${NAME}". Available: ${Object.keys(filters).join(', ')}`);
  process.exit(1);
}

/** Compile for a test run the way Search Console would: case-insensitive. */
const compile = (pattern) => new RegExp(pattern, 'i');

// ── --test: does this filter catch this query? ──────────────────────────────
if (TEST) {
  console.log(header(`TEST · "${TEST}"`));
  for (const [name, pattern] of Object.entries(filters)) {
    const hit = compile(pattern).test(TEST);
    console.log(`  ${hit ? '\x1b[32m✓\x1b[0m' : '\x1b[2m✗\x1b[0m'} ${name.padEnd(16)} ${pattern.length} chars`);
  }
  process.exit(0);
}

// ── --csv: apply a filter to a real GSC export ──────────────────────────────
if (CSV) {
  const patternName = wanted ?? 'all';
  const pattern = filters[patternName];
  const re = compile(pattern);

  const rows = parseCsv(await readFile(CSV, 'utf8'));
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
    console.error(`Expected query and position columns. Found: ${headers.join(', ')}`);
    process.exit(1);
  }

  const matched = [];
  let total = 0;
  let totalImpr = 0;
  for (const r of rows.slice(1)) {
    const q = (r[qi] ?? '').trim();
    if (!q) continue;
    total++;
    if (!re.test(q)) continue;
    const impressions = ii > -1 ? Number.parseInt(r[ii] ?? '0', 10) || 0 : 0;
    const clicks = ci > -1 ? Number.parseInt(r[ci] ?? '0', 10) || 0 : 0;
    const position = Number.parseFloat(r[pi]);
    matched.push({ q, impressions, clicks, position: Number.isFinite(position) ? position : null });
    totalImpr += impressions;
  }
  matched.sort((a, b) => b.impressions - a.impressions);

  console.log(header(`FILTER "${patternName}" · ${matched.length} of ${total} queries matched`));
  console.log(`Source: ${CSV}  ·  ${totalImpr} impressions in matched rows\n`);
  if (!matched.length) {
    console.log('  Nothing matched. Test the pattern first:');
    console.log('    node scripts/seo/question-regex.mjs --test "<one query from the export>"');
    console.log('  A malformed regex looks identical to a valid one with no matches.');
  } else {
    matched.slice(0, 30).forEach((e, i) => {
      const pos = e.position === null ? '  ?' : String(Math.round(e.position * 10) / 10);
      console.log(
        `  ${String(i + 1).padStart(2)}. impr ${String(e.impressions).padStart(5)}  ` +
          `pos ${pos.padStart(5)}  clk ${String(e.clicks).padStart(3)}  ${e.q}`,
      );
    });
    if (matched.length > 30) console.log(`  …and ${matched.length - 30} more.`);
    console.log('\n  Each row is somebody’s question. One with impressions and no');
    console.log('  ranking page is a content brief:');
    console.log('    npm run seo:brief -- "<row 1>"');
  }
  process.exit(0);
}

// ── Default report: every pattern, ready to paste ───────────────────────────
const allQuestions = topics.flatMap((t) => t.questions.map((q) => ({ q, topic: t.id })));
const problemsFound = Object.entries(filters).flatMap(([n, p]) => problems(n, p));

// Self-test: every question in questions.json must be caught by `all`, or the
// filter it was written for would not surface it in Search Console.
const allRe = compile(filters.all);
const missed = allQuestions.filter(({ q }) => !allRe.test(q));

console.log(header(`QUESTION FILTERS · ${topics.length} topics · ${allQuestions.length} questions`));
console.log(`Source: seo/questions.json (${questionsDoc.target ?? 'target unset'})\n`);

for (const [name, pattern] of Object.entries(filters)) {
  const hint = name === 'question' || name === 'all' ? '  ← paste this one' : '';
  console.log(`  ${name.padEnd(16)} ${String(pattern.length).padStart(4)} chars${hint}`);
}

console.log(header('COPY INTO SEARCH CONSOLE'));
console.log(`  1. search.google.com/search-console → Performance → Search results
  2. Range: last 28 days · Search type: Web
  3. + Add filter → Queries → Custom (regex) → Matches regex
  4. Paste a pattern below → Apply`);

for (const name of wanted ? [wanted] : ['question', 'all']) {
  console.log(`\n\x1b[1m${name}\x1b[0m\n${filters[name]}`);
}
if (!wanted) console.log('\n  (one pattern per topic too — run with --name price, ird, setup …)');

console.log(header('SELF TEST'));
if (problemsFound.length) {
  problemsFound.forEach((p) => console.log(`  \x1b[31m✗\x1b[0m ${p}`));
} else {
  console.log('  ✓ every pattern compiles and is within the 4096-char limit');
}
if (missed.length) {
  console.log(`  \x1b[31m✗\x1b[0m ${missed.length} question(s) no filter would catch:`);
  missed.slice(0, 10).forEach(({ q, topic }) => console.log(`      [${topic}] ${q}`));
} else {
  console.log(`  ✓ all ${allQuestions.length} questions match the "all" filter`);
}

// Cross-check against whatever the last GSC import saw, so the report says
// something real even before a fresh export exists.
const gsc = await readJson(`${SEO_DIR}/gsc-queries.json`, null);
if (gsc?.queries?.length) {
  const qRe = compile(filters.question);
  const hits = gsc.queries.filter((e) => qRe.test(e.q));
  console.log(header(`AGAINST LAST GSC IMPORT (${gsc.queries.length} queries)`));
  console.log(`  ${hits.length} question-shaped: ${hits.map((h) => h.q).join(', ') || 'none yet'}`);
  console.log('  Low volume is expected early — re-run once the property has weeks of data.');
}

if (problemsFound.length || missed.length) process.exit(1);

console.log(`
Next:
  npm run seo:questions -- --name price     # print one topic filter
  npm run seo:questions -- --csv export.csv # apply "all" to a GSC export
  npm run seo:brief -- "<an interesting row>"`);
