# MPOS Website — Production Readiness Checklist

Last verified: **2026-12-26** (`npm run build` → 81/81 pages, types clean).

## Build Status
- ✅ Build completes successfully
- ✅ All 81 routes pre-rendered as static pages
- ✅ Bundle size optimal (~103 kB First Load JS shared)
- ✅ CSS autoprefixer warning (flex-end) — **gone**, no longer reproduces
- ⚠️ `Specified "headers" will not work with "output: export"` — expected and
  documented in [DEPLOYMENT.md](DEPLOYMENT.md); GitHub Pages cannot apply
  response headers anyway. Only fixable by putting the site behind Cloudflare
  or moving to Vercel.

## Completed

### 1. SEO & Meta Tags
- ✅ Favicon set (ico + 32/64px PNG + apple-touch-icon)
- ✅ Open Graph + Twitter cards on every page (per-page `og-*.png`)
- ✅ Structured data (JSON-LD): Organization, LocalBusiness, WebSite, Brand,
  ContactPage, FAQPage — invalid `Product`/`SoftwareApplication` markup removed
- ✅ `app/sitemap.ts` and `app/robots.ts` (exported to `sitemap.xml`/`robots.txt`)
- ✅ Sitemap submitted to GSC (15 URLs), IndexNow pings Bing on every deploy

### 2. Security Headers
- ✅ `next.config.js` declares HSTS-adjacent headers (X-Frame-Options,
  X-Content-Type-Options, X-XSS-Protection, Referrer-Policy) — inert under
  static export, kept for a future move to Vercel/Cloudflare (see DEPLOYMENT.md)

### 3. Performance
- ✅ `images.unoptimized: true` (required by `output: 'export'`)
- ✅ `next/image` with explicit width/height and lazy loading throughout
- ✅ preconnect for Google Fonts and images.unsplash.com, `display=swap`

### 4. Form & Contact
- ✅ Contact form posts to Formspree (`mnpnrgrl`), works without JS via real
  `action`/`method`, every input has a `name`
- ✅ Email validation (`type="email"` + Formspree server-side)
- ✅ Honeypot field (`_gotcha`) added 2026-12-26 for bot protection

### 5. Analytics
- ✅ Google Analytics wired in `app/layout.tsx` — renders **only** when
  `NEXT_PUBLIC_GA_ID` is set at build time (verified both ways: 0 GA tags
  without it, both loader + config tags with it)
- ✅ `deploy.yml` passes `vars.NEXT_PUBLIC_GA_ID` from the repo Actions
  variable, so no code change is needed to turn it on

### 6. Accessibility
- ✅ ARIA roles/labels on the interactive terminal demo (tablist, dialog,
  aria-live totals), nav (`aria-expanded`, `aria-controls`), FAQ landmarks
- ✅ All content images carry descriptive `alt`; decorative icons `aria-hidden`

### 7. Configuration & Docs
- ✅ `.env.example` current (site URL, optional GA ID; stale API/form lines
  removed 2026-12-26)
- ✅ README + DEPLOYMENT.md describe the static-export workflow
- ✅ Contact details documented once in DEPLOYMENT.md (single source of truth)

### 8. Testing
- ✅ Production build passes with type checking (81/81 pages)
- ✅ All routes verified 200 on the live domain (15 URLs, see DEPLOYMENT.md)
- ✅ Contact form submission flow verified to Formspree

## Still Open (needs a human, not code)

| Item | What it needs |
|---|---|
| Google Analytics live data | Create the GA4 property, then set repo variable `NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX` (Settings → Secrets and variables → Actions → Variables) |
| Branded photography | Replace Unsplash placeholder images with real product/office shots |
| reCAPTCHA on the form | Optional; needs a site+secret key from Google. Honeypot already covers basic bots |
| Error tracking (Sentry) | Optional; needs a DSN. No runtime server exists to attach it to beyond client-side |
| Color-contrast / keyboard pass | Manual spot-check in a browser; code-level ARIA is done |
| GSC verification tag | Paste the value into `verification.google` in `app/layout.tsx` (currently commented out with instructions) |
