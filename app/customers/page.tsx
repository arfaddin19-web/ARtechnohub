import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import { CUSTOMERS } from './data';

export const metadata: Metadata = {
  title: 'Businesses Running on MPOS | MPOS Software Customers in Nepal',
  description:
    'Real MPOS Software and MPOS customers in Nepal: canteens, clothing shops, restaurants and cafés, with the owner behind each business.',
  keywords: [
    'mpos customers nepal',
    'pos software customers pokhara',
    'mpos users nepal',
    'restaurant software customers nepal',
    'who uses mpos',
  ],
  alternates: { canonical: 'https://mpossoftware.com.np/customers/' },
};

const BASE = 'https://mpossoftware.com.np/customers/';

const crumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'MPOS Software', item: 'https://mpossoftware.com.np/' },
    { '@type': 'ListItem', position: 2, name: 'Customers', item: BASE },
  ],
};

// Deliberately NOT a Review or AggregateRating block. The entries below carry
// no customer quotes and no ratings, so emitting review markup for them would
// be fabricated structured data. See components/reviews.ts.
const listLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'MPOS Software customers',
  itemListElement: CUSTOMERS.map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.business,
    description: `${c.type}${c.location ? ` in ${c.location}` : ''}. Owner: ${c.owner}.`,
  })),
};

export default function CustomersPage() {
  return (
    <>
      <script type="application/ld+json" suppressHydrationWarning>{JSON.stringify(crumbLd)}</script>
      <script type="application/ld+json" suppressHydrationWarning>{JSON.stringify(listLd)}</script>
      <SiteHeader />
      <main>
        <section className="product-hero">
          <span className="tag">WHO RUNS ON MPOS</span>
          <h1>Businesses that run on MPOS</h1>
          <p>
            A canteen, a clothing shop, a halal kitchen and a rooftop café — four very different
            operations, one accountable team behind them. Based in Pokhara, serving Nepal.
          </p>
          <div className="actions">
            <Link className="gold-btn" href="/contact/">Join them <span>→</span></Link>
            <Link className="outline-btn" href="/use-cases/">See use cases</Link>
          </div>
        </section>

        <section className="feature-section">
          <div className="pillar-grid">
            {CUSTOMERS.map((c) => (
              <article className="pillar" key={c.business}>
                <span className="kicker">{c.type}</span>
                <h3 style={{ fontSize: 26, margin: '10px 0 6px' }}>{c.business}</h3>
                <b style={{ fontSize: 13, display: 'block', marginBottom: 14 }}>
                  {c.owner}
                  {c.location ? ` · ${c.location}` : ''}
                </b>
                <p style={{ fontSize: 13 }}>
                  <Link href={c.href} style={{ fontWeight: 700, color: '#7f5c11' }}>
                    {c.linkLabel} →
                  </Link>
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="hw-cross">
          <div>
            <div className="eyebrow">YOUR BUSINESS NEXT</div>
            <h2>Different operation, same team</h2>
          </div>
          <div>
            <p>
              Every setup above is different, because every business runs differently. Tell us how you
              work today and we will show the MPOS workflow that matches it — not the whole suite.
            </p>
            <div className="actions">
              <Link className="gold-btn" href="/contact/">Request a Demo <span>→</span></Link>
              <Link className="outline-btn" href="/pricing/">See pricing</Link>
            </div>
          </div>
        </section>

        <section className="cta">
          <div>
            <span className="tag">MPOS SOFTWARE · POKHARA</span>
            <h2>See MPOS in action.</h2>
            <p>Indramarga-10, Pokhara · English &amp; Nepali support</p>
          </div>
          <Link className="gold-btn" href="/contact/">Request a Demo <span>→</span></Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
