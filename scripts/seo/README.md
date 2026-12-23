# SEO automation

Four scripts that run the weekly SEO loop. No paid API is required — they use
Google Autocomplete and DuckDuckGo HTML only, which keeps them free but means
they are rate-limited and approximate.

## Google Search Console — do this first

GSC is the highest-value thing in this whole setup and it is free. It is the
only source that shows the queries you are **almost** ranking for, which no
paid tool can see. Everything else here is a proxy for data you can get
directly from Google.

**One-time setup:**

1. Go to <https://search.google.com/search-console> → *Add property* →
   *URL prefix* → `https://mpossoftware.com.np/`
   (A **Domain** property — DNS verification — also works and covers every
   subdomain and protocol in one property, but URL prefix is simpler here.)
2. Choose **HTML tag** verification and copy the `content` value.
3. Paste it into `app/layout.tsx` inside `<head>`:
   ```tsx
   <meta name="google-site-verification" content="PASTE_VALUE_HERE" />
   ```
   Alternatively choose **HTML file** verification, download the file, and drop
   it unchanged into `public/` — Next.js copies `public/` into `out/`, so it
   serves at `https://mpossoftware.com.np/<file>.html` with no code change.
4. Push. Verification only passes once the file or tag is live.
5. In GSC, submit `https://mpossoftware.com.np/sitemap.xml` under
   *Sitemaps*.

**Every week:**

1. GSC → *Performance* → *Search results*.
2. Set date range to the last 28 days, filter to **Web**, and export CSV.
   (Add `Page` as a dimension only if you want per-page detail.)
3. `npm run seo:gsc -- <downloaded-file.csv>`
4. Work the **near miss** list first — position 11 to 20. Those queries are
   already relevant to Google; they just need depth, internal links or a
   better title. One push moves them to page 1, which is far cheaper than
   starting from position 60.
5. Then the **snippets losing clicks** list. Ranking and not being clicked is
   a title or meta description problem, not a content problem — rewrite the
   snippet rather than writing another article.
6. Then **page 1 with zero clicks**, which is the same diagnosis more extreme.

Filter with `--min-impressions 20` once volume grows, so noise does not crowd
out real opportunities. Use `--dry-run` to preview without recording history.

### The question filter — what buyers actually ask

GSC lists queries; it does not group them. The custom (regex) filter does, and
every *question* a buyer types — "how much does pos cost", "ird approved k ho"
— is a page that does not exist yet. `seo/questions.json` holds those questions
(102 across 9 topics: price, IRD/VAT, comparison, setup, industries, features,
trust, operations, Nepali-language), and `question-regex.mjs` turns them into
paste-ready RE2 patterns.

1. `npm run seo:questions` prints the patterns. Start with `question`
   (question-shaped queries) or `all` (questions plus every topic term);
   `--name price` prints a single topic filter.
2. GSC → *Performance* → *Search results* → **+ Add filter** → *Queries* →
   *Custom (regex)* → *Matches regex* → paste → **Apply**.
3. Set the range to the last 28 days. Rows that appear are real people asking
   real questions; sorted by impressions they are your content queue.
4. Take a row with impressions and no ranking page:
   `npm run seo:brief -- "<that query>"`.

Check a pattern before trusting it — `npm run seo:questions -- --test "how
much does pos cost"` shows which filters catch a query — or apply one straight
to an export with `--csv export.csv` to get the matched questions with
impressions and positions.

Three rules that bite otherwise:

- Search Console runs **RE2**: no lookahead, no backreferences. The generated
  patterns only use the shared subset, so anything added to `questions.json`
  is checked for these on every run.
- Matching is **case-insensitive** unless the pattern starts with `(?-i)`;
  patterns cap at **4096 characters**.
- A **malformed regex shows no error** — it returns zero rows, exactly like a
  valid pattern with no matches. If a filter comes back empty, run `--test`
  first.

The self-test at the bottom of every run fails loudly if a question was added
that no filter would catch, which is the one way this quietly stops working.

### How the CTR check works

GSC is the only source that can answer *"you are ranking, but is the snippet
earning its impressions?"* The script compares actual clicks against an
expected figure derived from position:

```
position 5 · 500 impressions · expected ≈ 19 clicks · got 3  →  flagged
```

The expected curve is **deliberately more conservative than Google's own
published chart**, which shows ~27% at position 1. That figure predates AI
overview, featured snippets and the paid slots stacked above organic results,
all of which push real-world CTR well below it. Using the optimistic curve
flags every query as underperforming, which makes the report useless — the
aim is to isolate genuine outliers.

A ratio below 0.5 means the snippet earned less than half of what its position
should produce. Note that positions 1–3 compete directly with ads and AI
results, so a ratio near 0.5 there is not unusual; treat a very low ratio at
position 4–20 as the clearer signal.

`seo/gsc-history.json` accumulates runs so week-over-week impression and
click movement is visible. It contains only your own query data — no
competitor information — so it is safe to commit.

## The weekly loop

```bash
# 1. Where do we sit, and what moved?
npm run seo:track

# 2. What are people searching for that we have never seen?
npm run seo:keywords

# 3. Turn the best uncovered term into a brief
npm run seo:brief -- "food cost percentage restaurant"

# 4. Write from the brief, then scaffold it into the blog
npm run seo:publish -- my-new-slug "My Article Title" --tag "Restaurant Operations"

# 5. Fill in the TODOs, then:
npx tsc --noEmit && npm run build && git add -A && git commit
```

## Scripts

| Script | Does |
| --- | --- |
| `serp-tracker.mjs` | Records your position for every query in `seo/queries.json`, diffs against the previous run, and lists who owns the top 3. |
| `keyword-discovery.mjs` | Pulls Google Autocomplete for each seed, reports suggestions never seen before, and separates covered from uncovered demand. |
| `content-brief.mjs` | Generates a brief: coverage check, title options with character counts, meta, H2 outline, subtopics, FAQ seeds, internal links. |
| `gsc-import.mjs` | Turns a Google Search Console CSV export into a prioritised opportunity list, leading with the queries sitting on page 2. |
| `question-regex.mjs` | Builds GSC regex filters from `seo/questions.json` — question-intent and per-topic patterns — with a self-test, a `--test` probe and a `--csv` mode that applies a filter to an export. |
| `publish.mjs` | Inserts a TODO template into `app/blog/posts.ts`, typechecks it, and restores the file byte-for-byte if the check fails. |

## Data files

| File | Committed? | Purpose |
| --- | --- | --- |
| `seo/queries.json` | yes | The tracked query set. Edit freely. |
| `seo/seeds.json` | yes | Autocomplete seeds. |
| `seo/questions.json` | yes | The buyer questions behind the GSC regex filters. Edit freely — the script self-tests that every question is still caught. |
| `seo/serp-history.json` | **yes** | Position history — **positions only**. The value is week-over-week movement. |
| `seo/serp-detail.json` | **no, gitignored** | Same runs plus the top-10 hostnames. Competitor domains must not reach the public repo, so this stays local. The tracker reads both: movement and gaps come from the sanitized file, the "who owns the top 3" report from this one. |
| `seo/serp-collected.json` | **no, gitignored** | A pre-collected snapshot fed in with `--input`. Also holds hostnames. |
| `seo/keywords-seen.json` | **yes** | Every autocomplete term already seen. Without it the discovery script repeats itself every run. |
| `seo/gsc-queries.json` | **yes** | Latest GSC import. Positions, impressions, clicks and CTR ratio only — no competitor data. |
| `seo/gsc-history.json` | **yes** | Week-over-week GSC runs, so impression and click movement is visible over time. Your own query data only. |
| `seo/briefs/*.md` | optional | Generated briefs. |

> **Why two history files.** This repository is public and deploys to
> `mpossoftware.com.np`. Recording which domains hold the top 3 is useful
> analysis and useless — and actively harmful — as published data. The split
> keeps the analysis working locally without leaking it.

## Rate limiting — read this before the first run

DuckDuckGo serves an anomaly page (HTTP 202) once it decides you are a robot.
**Node's `fetch` gets flagged almost immediately; a real browser does not.**
During development the script's own IP was banned within a single run, while
the same queries returned perfectly normal results when driven through a real
Chromium browser.

So there are two ways to collect, and the browser one is the reliable one:

**Direct (may be blocked):**
```bash
npm run seo:track
```

**Through a browser (reliable):** query DuckDuckGo yourself, extract the top-10
hosts per query, save them as `{ "query": { "position": n, "top": [...] } }`,
then feed the snapshot in. The tracker merges and reports through exactly the
same code path, so the history stays consistent:
```bash
npm run seo:track -- --input seo/serp-collected.json
```
`serp-collected.json` is gitignored for the same reason as `serp-detail.json`.

The scripts also handle being blocked gracefully:

- Two blocked queries in a row **stops the run** rather than earning a longer ban.
- Rate-limited queries are never recorded as "not ranking" — they keep the last
  known value with a `stale: true` flag, or are skipped entirely if there is no
  prior data. A false gap is worse than no data.
- Each run **merges** into the previous baseline, so a partial sweep enriches
  the history instead of replacing it with a sparse snapshot.

Practical consequences:

- Run `npm run seo:track -- --limit 10` for a small slice instead of all 34.
- If you get blocked, wait. It clears. Do not retry immediately.
- Prefer the `--input` browser route for the full 34-query sweep.

**Other engines are not a fallback.** Brave returns 429, Mojeek returns an
empty page, and Bing returned results for entirely unrelated queries — decoded,
they pointed at Reddit and food blogs rather than anything about POS software.
Only DuckDuckGo through a real browser has been trustworthy here.

## Honest limitations

- **Positions are DuckDuckGo's, not Google's.** They correlate but are not the
  same. Treat movement as directional.
- **No search volumes.** Autocomplete breadth is a demand signal, not a number.
  Connect Google Search Console and export position 11–20 queries to get real
  data for free.
- **No backlink data.** That needs Ahrefs/Semrush.
- **The coverage check is a heuristic.** It matches slugs and distinctive words
  against site copy. It will occasionally say "covered" for a topic you only
  touch in passing — read the brief before trusting it.
- **`content-brief.mjs` does not write articles.** It produces an outline from
  what people search, not what the right answer is. That still needs a writer.
- **`publish.mjs` scaffolds, it does not draft.** The template is placeholders
  on purpose.
