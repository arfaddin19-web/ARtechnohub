# Video audit — "why your website doesn't rank in Google" (Urdu SEO course)

**Source:** user-provided MP4, 8m13s, Urdu narration + English slides/tools.
**How it was watched:** 51 scene frames + 246 caption samples extracted with
ffmpeg and read visually. The top banner ("اس سے آپ کی ویب سائٹ گوگل میں
رینک نہیں ہوتی" = *because of this your website doesn't rank in Google*) is a
fixed title, not subtitles — the narration is audio-only and could not be
transcribed in this environment (no STT available; YouTube transcript
unreachable). Everything below is from the on-screen content.

## The curriculum the video teaches (from its slides & screen shares)

1. **On-Page Audit** — starts with the page title ("The page title c…" —
   title/meta/headings/content checklist).
2. **GSC → Page indexing → "Why pages aren't indexed"** — walks every
   exclusion reason: Not found (404), Page with redirect, Excluded by noindex
   tag, Duplicate without user-selected canonical, Blocked by robots.txt,
   Discovered – currently not indexed, Crawled – currently not indexed.
3. **GSC → Settings** — Ownership verification, Associations, **Change of
   address**, Bulk data export, robots.txt report (Valid), Crawl stats
   (4.4K requests/90 days), property history.
4. **Crawl stats** — total crawl requests (914K), download size (54.9B),
   average response time (255 ms) — reads Googlebot's appetite for the site.
5. **Core Web Vitals** — Chrome UX report, mobile "4 poor URLs" example.
6. **Performance report** — 12-month click/impression growth example
   (9.42K clicks, 329K impressions, 2.9% CTR, avg position 18.7).
7. **PageSpeed Insights** — lab run for the speed fix list.
8. **Keyword research** — Google SERP with a keyword-extension sidebar
   (volume/CPC ideas) + autocomplete-style discovery.
9. **Marketing attribution** — analytics dashboards: sessions, sales
   attributed to marketing, top channels (Google Search organic, Direct,
   Instagram, Facebook), conversion rate per channel.

## Mapping: video lesson → MPOS status (2026-12-31)

| # | Video lesson | MPOS status |
|---|---|---|
| 1 | On-page audit (titles, meta, H1, schema) | ✅ **Done** — 81 pages scanned: unique titles ≤65, descriptions, canonicals, 1 H1 each, JSON-LD everywhere, Lighthouse SEO 100 |
| 2 | Page indexing — why pages aren't indexed | ✅ **Run 31 Dec** — 61 indexed / 27 not: 11 legacy slashless redirects (self-resolving), 1 benign canonical, 15 blog posts in crawl queue (1 priority-requested), 0 crawled-not-indexed |
| 3 | Settings: ownership / change of address / robots | ✅ **Verified** — "verified owner" · change of address: **"One or more of your other sites is moving to this site"** (artechnohub move formally registered) · robots.txt Valid |
| 4 | Crawl stats | ✅ **779 requests/90 days, avg response 64 ms**, 91% OK(200) / 4% 404 / 3% unreachable / 2% 301 — ⚠️ "Host had problems in the past" to watch |
| 5 | Core Web Vitals (CrUX) | ✅ **Lab perfect** (see PSI row). Field data: "No Data" — the site's traffic is below CrUX's collection threshold; growing into field data is itself a goal |
| 6 | Performance report | ✅ **Done weekly** — GSC import loop running; Dec data: 88 impressions (+52% in 2 days), avg pos 8.2 |
| 7 | PageSpeed Insights | ✅ **Run Dec 31 from Google's servers: Performance 98/100** (mobile) — FCP 1.8s, LCP 1.8s, TBT 0ms, CLS 0, Speed Index 1.9s. Also scored 100/100/100 on a11y/BP/SEO and 3/3 "Agentic Browsing" (AI-crawlability) |
| 8 | Keyword research | ✅ **Done** — `seo:keywords` (autocomplete,127 terms tracked), `seo:questions` (102 buyer questions), SERP tracker (34 queries) |
| 9 | Marketing attribution / conversion tracking | ❌ **Not started — needs you**: GA4 property (repo code already wired) + Google Ads account + WhatsApp click conversion |

## Action queue from this video

1. [x] **Page indexing report run (31 Dec evening)** — 61 indexed / 27 not:
   - *Page with redirect (11)* — all **legacy slashless variants** (`/about`,
     `/pricing` → `/about/`). Checked the cause: `trailingSlash: true` is set
     and zero slashless links exist in built HTML — self-resolving, nothing to fix.
   - *Alternative page with proper canonical (1)* — benign.
   - *Discovered – not indexed (15)* — blog posts in Google's crawl queue;
     priority-requested `/blog/lodge-billing-software-nepal/` as a sample.
   - *Crawled – not indexed: 0* ✅ (no thin-content rejections)
2. [x] **Settings verified** — ownership **verified owner** · change of address:
   **"One or more of your other sites is moving to this site"** (artechnohub
   migration formally registered) · robots.txt **Valid** · property added 17 Dec 2026
3. [x] **Crawl stats** — 779 requests/90 days, **avg response 64 ms** (vs the
   video's 255 ms example), 91% OK(200), 4% 404, 3% unreachable, 2% 301.
   ⚠️ "Host had problems in the past" — the unreachable-host blips to watch.
4. [x] **Core Web Vitals (CrUX)** — "Not enough usage data in last 90 days"
   (updated 30/12/2026); lab is perfect, field data arrives with traffic.
5. [x] Retry PageSpeed Insights — **done: score 98** (see table)
6. [ ] GA4 + conversion tracking (Phase B) — the video's attribution section
   is impossible without it
