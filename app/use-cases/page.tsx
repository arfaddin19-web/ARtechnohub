import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import { USE_CASES } from './data';

export const metadata: Metadata = {
  title: 'MPOS for Your Business | Restaurants, Hotels, Spas, Banquets & Retail',
  description:
    'See MPOS working in your own business type: restaurants and cafés, hotels, spas and salons, banquet venues, retail shops, and bakeries or juice shops in Nepal.',
  keywords: [
    'pos software for restaurants nepal',
    'business software nepal',
    'pos for retail shops nepal',
    'hotel spa salon software nepal',
    'billing software for small business nepal',
  ],
  alternates: { canonical: 'https://artechnohub.com.np/use-cases/' },
};

const BASE = 'https://artechnohub.com.np/use-cases/';

const crumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'AR Technohub', item: 'https://artechnohub.com.np/' },
    { '@type': 'ListItem', position: 2, name: 'Use Cases', item: BASE },
  ],
};

const collectionLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'MPOS use cases',
  itemListElement: USE_CASES.map((u, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: u.h1,
    url: BASE + u.slug + '/',
  })),
};

export default function UseCasesIndex() {
  return (
    <>
      <script type="application/ld+json" suppressHydrationWarning>{JSON.stringify(crumbLd)}</script>
      <script type="application/ld+json" suppressHydrationWarning>{JSON.stringify(collectionLd)}</script>
      <SiteHeader />
      <main>
        <section className="product-hero">
          <span className="tag">MPOS · BY BUSINESS TYPE</span>
          <h1>Start from how you run</h1>
          <p>
            The same system lands differently in a restaurant, a hotel and a sweet shop. Pick your business
            type and see the workflow, the screens and the records that apply to you.
          </p>
          <div className="actions">
            <Link className="gold-btn" href="/contact/">Request a Demo <span>→</span></Link>
            <Link className="outline-btn" href="/features/">See all features</Link>
          </div>
        </section>

        <section className="feature-section">
          <div className="detail-grid">
            {USE_CASES.map((u) => (
              <article key={u.slug}>
                <span>✦</span>
                <h3>{u.h1}</h3>
                <p>{u.intro}</p>
                <p>
                  <Link href={`/use-cases/${u.slug}/`} style={{ fontWeight: 700, color: '#ae7818' }}>
                    See the workflow →
                  </Link>
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="hw-cross">
          <div>
            <div className="eyebrow">NOT SURE WHICH FITS?</div>
            <h2>Tell us how you work today</h2>
          </div>
          <div>
            <p>
              Most businesses sit across more than one of these. Describe your operation and we will show
              the MPOS modules that match it, rather than the whole suite.
            </p>
            <div className="actions">
              <Link className="gold-btn" href="/contact/">Talk to AR Technohub <span>→</span></Link>
              <Link className="outline-btn" href="/pricing/">See pricing</Link>
            </div>
          </div>
        </section>

        <section className="cta">
          <div>
            <span className="tag">AR TECHNOHUB · MPOS</span>
            <h2>See it on your own data.</h2>
            <p>We will walk through your workflow on a demo, not a generic dataset.</p>
          </div>
          <Link className="gold-btn" href="/contact/">Request a Demo <span>→</span></Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
