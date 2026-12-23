// Shared helpers for the SEO scripts.
//
// No third-party SEO API is wired up here on purpose: these scripts rely only
// on public endpoints so they keep working without a paid subscription. That
// also means they are rate-limited by the providers, so every request goes
// through politeDelay() and serp() backs off when DuckDuckGo serves its
// anomaly page instead of results.

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = dirname(dirname(dirname(fileURLToPath(import.meta.url))));
export const SEO_DIR = `${ROOT}/seo`;

/** Sleep. These are standalone Node scripts, so timers are available here. */
export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function readJson(path, fallback) {
  try {
    return JSON.parse(await readFile(path, 'utf8'));
  } catch {
    return fallback;
  }
}

export async function writeJson(path, data) {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
}

/**
 * GET with a small number of retries. Returns null rather than throwing so a
 * single flaky request does not abort a whole run.
 */
export async function get(url, { retries = 3, headers = {} } = {}) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, {
        headers: {
          'user-agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36',
          'accept-language': 'en-US,en;q=0.9',
          ...headers,
        },
      });
      // 202 is DuckDuckGo's "unusual traffic" anomaly page, not a result set.
      // Back off hard: a short wait just earns a longer block.
      if (res.status === 202) {
        if (attempt < retries) {
          await sleep(15000 * attempt);
          continue;
        }
        return null;
      }
      if (!res.ok) {
        if (attempt < retries) {
          await sleep(1500 * attempt);
          continue;
        }
        return null;
      }
      return await res.text();
    } catch {
      if (attempt < retries) await sleep(1500 * attempt);
    }
  }
  return null;
}

export function decodeDdg(href) {
  try {
    const u = new URL(href, 'https://duckduckgo.com');
    return u.searchParams.get('uddg') || u.href;
  } catch {
    return href;
  }
}

export function hostOf(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}

function stripTags(html) {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Run a DuckDuckGo HTML search and return the top organic results.
 * Returns [] when the provider is rate-limiting, which callers should treat
 * as "no data this run" rather than "the site does not rank".
 */
export async function serp(query, { market = 'Nepal' } = {}) {
  const url = `https://html.duckduckgo.com/html/?q=${encodeURIComponent(query)}&kl=np-en`;
  // Two attempts only: the retry sleep inside get() is already long, and a
  // caller that keeps hammering a blocked IP turns a 30s problem into a ban.
  const html = await get(url, { retries: 2 });
  if (!html) return { results: [], limited: true };

  const results = [];
  const seen = new Set();
  const re = /<a[^>]+class="result__a"[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g;
  let m;
  while ((m = re.exec(html)) && results.length < 10) {
    const url2 = decodeDdg(m[1]);
    const host = hostOf(url2);
    if (!host || seen.has(host)) continue;
    seen.add(host);
    results.push({ host, url: url2, title: stripTags(m[2]) });
  }

  // A page that parses to nothing is usually the anomaly page.
  if (results.length === 0) return { results: [], limited: true };
  return { results, limited: false };
}

/** Google Autocomplete, scoped to a country. Returns [] when unavailable. */
export async function autocomplete(term, { market = 'NP' } = {}) {
  const url = `https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=${market}&q=${encodeURIComponent(term)}`;
  const html = await get(url, { retries: 2 });
  if (!html) return [];
  try {
    const json = JSON.parse(html);
    return Array.isArray(json[1]) ? json[1] : [];
  } catch {
    return [];
  }
}

export function today() {
  return new Date().toISOString().slice(0, 10);
}

const STOP = new Set(['software', 'nepal', 'pos', 'system', 'free', 'best', 'online']);
export const slugOf = (s) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

/**
 * Does the site already answer this query?
 *
 * Plain word overlap is not enough: "menu engineering restaurant
 * profitability" matches on *menu* and *restaurant*, which appear on nearly
 * every page, so it would look covered when we have no such article. Instead,
 * if any distinctive word (8+ characters) exists it must all be present.
 * Short terms with no distinctive word fall back to overlap.
 */
export function isCovered(term, corpus) {
  const t = term.toLowerCase();
  if (corpus.includes(slugOf(t))) return true;

  const words = t.split(/[^a-z0-9]+/).filter((w) => w.length > 3 && !STOP.has(w));
  if (words.length === 0) return false;

  const distinctive = words.filter((w) => w.length >= 8);
  if (distinctive.length > 0) return distinctive.every((w) => corpus.includes(w));

  const hits = words.filter((w) => corpus.includes(w)).length;
  return hits >= Math.ceil(words.length * 0.6);
}

/** Which meaningful words of the term the site already uses. */
export function matchedWords(term, corpus) {
  return term
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 3 && !STOP.has(w) && corpus.includes(w));
}

export function header(title) {
  const line = '─'.repeat(Math.max(0, 60 - title.length));
  return `\n\x1b[1m${title}\x1b[0m ${line}`;
}

/** Minimal RFC-4180 CSV parser: quoted fields, embedded commas and newlines. */
export function parseCsv(text) {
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

/** Index of the first header containing any of the given substrings, else -1. */
export function findCol(headers, patterns) {
  return headers.findIndex((h) => patterns.some((p) => h.trim().toLowerCase().includes(p)));
}
