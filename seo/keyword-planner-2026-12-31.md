# Google Keyword Planner — baseline volumes · 2026-12-31

**Account:** Google Ads 896-949-9446 (no active campaign — cancelled since 2024)
**Date range:** Dec 2025 – Nov 2026 · **Language:** All languages · **Source:** Keyword Planner → "Get search volume and forecasts"
**Caveat:** without an active ad spend Google shows **ranges (10–100)** instead of exact counts, and **hides terms below the display threshold as "—"**. A "—" means "very low volume", not zero. Exact numbers require running a campaign (any budget) or an active Ads account.

## 1. Location = Nepal (country) — first run

| Keyword | Avg. monthly searches | 3-mo change | YoY change | Competition |
|---|---|---|---|---|
| **billing software nepal** | **10 – 100** | 0% | 0% | Low |
| **pos software nepal** | **10 – 100** | −90% | 0% | Low |
| **pos system nepal** | **10 – 100** | volatile (see §3) | 0% | Low |
| best pos software nepal | — (below threshold) | | | |
| cafe pos software nepal | — | | | |
| ird approved billing software nepal | — | | | |
| kot billing | — | | | |
| pos software price in nepal | — | | | |
| restaurant management software nepal | — | | | |
| restaurant pos software nepal | — | | | |
| software company pokhara | — | | | |
| thermal printer price nepal | — | | | |

## 2. Location = Gandaki Province (Pokhara's province) — second run

Targeting switched to **Gandaki Province, Nepal only** (reach 1,600,000). City-level
"Pokhara" could not be selected — see §4.

| Keyword | Avg. monthly searches | 3-mo change | YoY change | Competition |
|---|---|---|---|---|
| **billing software nepal** | **10 – 100** | 0% | 0% | — |
| **pos software nepal** | **10 – 100** | 0% | **+∞** (new demand vs prior period) | Low |
| **pos system nepal** | **10 – 100** | −100% (volatile) | 0% | — |
| best pos software nepal | — | | | |
| cafe pos software nepal | — | | | |
| ird approved billing software nepal | — | | | |
| kot billing | — | | | |
| pos software price in nepal | — | | | |
| restaurant management software nepal | — | | | |
| restaurant pos software nepal | — | | | |
| software company pokhara | — | | | |
| thermal printer price nepal | — | | | |

## 3. What this says

- **The maximum-demand keywords around Pokhara (Gandaki) in this set are a three-way tie at
  10–100 searches/month:** `billing software nepal`, `pos software nepal`, `pos system nepal`.
  Everything else we track is real but below Google's display threshold (< ~10/month at this
  account tier).
- `pos software nepal` shows **+∞ YoY** in Gandaki — demand is growing from a small base.
- `pos system nepal` is **volatile** (−100% 3-mo in Gandaki): one strong month, then none.
  Treat its volume as "spiky, not steady".
- Volumes at Gandaki level ≈ Nepal level for the top three — i.e. the Gandaki searches ARE the
  Nepal searches for these terms; there is no separate large city-only pool being hidden.
- All the Pokhara-specific *phrasings* (`software company pokhara`, `cafe pos software nepal`,
  `restaurant management software nepal`…) exist as real queries (autocomplete proves it, GSC
  proves it) but sit in the long tail: below the volume threshold, high commercial intent,
  low competition. **Still worth ranking for — one customer justifies the page.**

## 4. Known tool quirks encountered

1. **Geopicker cannot find "Pokhara".** `GeopickerDataService/GetLocationDataSuggestions`
   returns `{}` for "Podhara", "pokh", "pokhara", "Podhara Nepal", while "Lalitpur" and
   "gandaki" return normal results. City-level targeting for Pokhara is therefore impossible
   in Keyword Planner right now — **Gandaki Province is the closest available scope**
   (Pokhara is the provincial capital). Workaround: re-check occasionally; Google fixes
   geo-index gaps periodically.
2. **Keyword-ideas autocomplete ("Discover new keywords") is gated behind BotGuard** in this
   browser session — `BotGuardCreationService/Get` fires but the suggest RPC returns nothing
   ("No suggestions for pos software"), and the search input stays `visibility:hidden`.
   The **forecast flow (paste keywords) does not need BotGuard and works fine** — that is
   where the data above came from.
3. **Account is cancelled** — Google shows an "account isn't active" alert and ranges instead
   of exact volumes. Reactivating (adding billing) would unlock exact numbers; running any
   ad campaign unlocks the hidden long-tail rows.

## 5. Next actions

- [ ] Re-run this file's two tables monthly (`seo:gsc` cadence) to watch the top-3 move
- [ ] When exact numbers matter: reactivate the Ads account (billing only, no spend needed
      for ranges→exact is *spend*-gated, not billing-gated — decide deliberately)
- [ ] Retry "Discover new keywords" once the ad-blocker is fully off for ads.google.com
      (it was still detected during this session) — it would surface additional high-volume
      seeds we have not tracked
- [ ] Keep investing in the three threshold keywords: they are the only measurable demand,
      and our pages for them are now fully built and interlinked (see 2026-12-31 on-page work)
