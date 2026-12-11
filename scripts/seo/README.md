# SEO automation

Four scripts that run the weekly SEO loop. No paid API is required — they use
Google Autocomplete and DuckDuckGo HTML only, which keeps them free but means
they are rate-limited and approximate.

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
| `publish.mjs` | Inserts a TODO template into `app/blog/posts.ts`, typechecks it, and restores the file byte-for-byte if the check fails. |

## Data files

| File | Committed? | Purpose |
| --- | --- | --- |
| `seo/queries.json` | yes | The tracked query set. Edit freely. |
| `seo/seeds.json` | yes | Autocomplete seeds. |
| `seo/serp-history.json` | **yes** | Position history. The value is week-over-week movement — commit it. |
| `seo/keywords-seen.json` | **yes** | Every autocomplete term already seen. Without it the discovery script repeats itself every run. |
| `seo/briefs/*.md` | optional | Generated briefs. |

## Rate limiting — read this before the first run

DuckDuckGo serves an anomaly page (HTTP 202) once it decides you are a robot,
and this project's IP got banned during development. The scripts handle it:

- Two blocked queries in a row **stops the run** rather than earning a longer ban.
- Rate-limited queries are never recorded as "not ranking" — they keep the last
  known value with a `stale: true` flag, or are skipped entirely if there is no
  prior data. A false gap is worse than no data.
- Each run **merges** into the previous baseline, so a partial sweep enriches
  the history instead of replacing it with a sparse snapshot.

Practical consequences:

- Run `npm run seo:track -- --limit 10` for a small slice instead of all 34.
- If you get blocked, wait. It clears. Do not retry immediately.
- Expect a first full baseline to take several runs to cover every query.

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
