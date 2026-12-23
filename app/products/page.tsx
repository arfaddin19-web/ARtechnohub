import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import { PRODUCT_LIST } from './data';

/* Was 66 chars and began with a bare "Products |" — it truncated in the SERP
   and gave no reason to click at position 4.8 (5 impressions, zero clicks). */
const TITLE = 'MPOS Products – Restaurant, Hotel, Spa & Retail Software';
const DESC =
  'Six MPOS products for Nepali businesses: restaurant POS, hotel, spa & salon, banquet, retail billing and HR payroll — all with IRD-approved billing.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    'mpos products',
    'restaurant management software nepal',
    'hotel management software nepal',
    'spa salon software',
    'banquet management software',
    'retail billing software nepal',
    'hr payroll software nepal',
  ],
  alternates: { canonical: '/products/' },
};

const BASE = 'https://mpossoftware.com.np/products/';

/* The list comes from ./data — the same record /products/[slug] renders from —
   so a product added there appears here, in the header, in the footer and on
   the homepage without anyone editing four arrays. */
const listLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'MPOS products',
  itemListElement: PRODUCT_LIST.map((p, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: p.name,
    url: BASE + p.slug + '/',
  })),
};

export default function Products() {
  return (
    <>
      <script type="application/ld+json" suppressHydrationWarning>{JSON.stringify(listLd)}</script>
      <SiteHeader />
      <main>
        <section className="product-hero">
          <div className="eyebrow">OUR PRODUCTS</div>
          <h1>
            Purpose-built software
            <br />
            <em>for real operations.</em>
          </h1>
          <p>
            Choose the solution that matches your business or your community. Explore MPOS
            restaurant, hotel, spa, banquet, retail and payroll software for practical
            business operations in Nepal.
          </p>
        </section>
        <section className="all-products">
          {PRODUCT_LIST.map((p, i) => (
            <Link className="big-product" href={`/products/${p.slug}/`} key={p.slug}>
              <div className="number">{String(i + 1).padStart(2, '0')}</div>
              <div>
                <span>{p.short}</span>
                <h2>{p.name}</h2>
                <p>{p.desc}</p>
                <b>Explore features →</b>
              </div>
              <div className="round-arrow">↗</div>
            </Link>
          ))}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
