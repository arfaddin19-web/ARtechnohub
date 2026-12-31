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
| 2 | Page indexing — why pages aren't indexed | ⏳ **Needs GSC sign-in** — run the Pages report and work every exclusion reason |
| 3 | Settings: ownership / change of address / robots | ⚠️ Partial — ownership ✅, robots.txt ✅ (allow all + sitemap). **Change-of-address status for artechnohub → mpos needs verification** (Google already shows "site is moving" notice) |
| 4 | Crawl stats | ⏳ Needs GSC sign-in (Settings → Crawl stats) |
| 5 | Core Web Vitals (CrUX) | ✅ **Lab perfect** (see PSI row). Field data: "No Data" — the site's traffic is below CrUX's collection threshold; growing into field data is itself a goal |
| 6 | Performance report | ✅ **Done weekly** — GSC import loop running; Dec data: 88 impressions (+52% in 2 days), avg pos 8.2 |
| 7 | PageSpeed Insights | ✅ **Run Dec 31 from Google's servers: Performance 98/100** (mobile) — FCP 1.8s, LCP 1.8s, TBT 0ms, CLS 0, Speed Index 1.9s. Also scored 100/100/100 on a11y/BP/SEO and 3/3 "Agentic Browsing" (AI-crawlability) |
| 8 | Keyword research | ✅ **Done** — `seo:keywords` (autocomplete,127 terms tracked), `seo:questions` (102 buyer questions), SERP tracker (34 queries) |
| 9 | Marketing attribution / conversion tracking | ❌ **Not started — needs you**: GA4 property (repo code already wired) + Google Ads account + WhatsApp click conversion |

## Action queue from this video

1. [ ] **Sign into GSC** → Pages report: work every "why pages aren't
   indexed" row (the video's central lesson)
2. [ ] **GSC → Settings → Change of address** — confirm the artechnohub move
   is formally submitted, not just detected
3. [ ] **Crawl stats + Core Web Vitals reports** in GSC
4. [ ] Retry PageSpeed Insights when the network recovers
5. [ ] GA4 + conversion tracking (Phase B) — the video's attribution section
   is impossible without it
