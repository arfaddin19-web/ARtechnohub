import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import { FEATURES } from './data';

export const metadata: Metadata = {
  title: 'MPOS Features | Order, KOT, Billing, Inventory, VAT & Payroll',
  description:
    'Every MPOS feature in one place: order and table management, KOT and kitchen display, billing and payments, inventory, VAT and IRD reporting, sales analytics, payroll and customer loyalty.',
  keywords: [
    'mpos features',
    'pos software features nepal',
    'restaurant software features',
    'billing software features nepal',
    'pos system capabilities',
  ],
  alternates: { canonical: 'https://artechnohub.com.np/features/' },
};

const BASE = 'https://artechnohub.com.np/features/';

const crumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'AR Technohub', item: 'https://artechnohub.com.np/' },
    { '@type': 'ListItem', position: 2, name: 'Features', item: BASE },
  ],
};

const collectionLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'MPOS features',
  itemListElement: FEATURES.map((f, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: f.h1,
    url: BASE + f.slug + '/',
  })),
};

export default function FeaturesIndex() {
  return (
    <>
      <script type="application/ld+json" suppressHydrationWarning>{JSON.stringify(crumbLd)}</script>
      <script type="application/ld+json" suppressHydrationWarning>{JSON.stringify(collectionLd)}</script>
      <SiteHeader />
      <main>
        <section className="product-hero">
          <span className="tag">MPOS · WHAT IT DOES</span>
          <h1>Everything MPOS does</h1>
          <p>
            Eight areas of the system, each explained on its own page: what it does, what it records and
            what you can prove afterwards. Built from the running product, not a feature wish list.
          </p>
          <div className="actions">
            <Link className="gold-btn" href="/contact/">Request a Demo <span>→</span></Link>
            <Link className="outline-btn" href="/products/">Explore MPOS</Link>
          </div>
        </section>

        <section className="feature-section">
          <div className="detail-grid">
            {FEATURES.map((f) => (
              <article key={f.slug}>
                <span>✦</span>
                <h3>{f.h1}</h3>
                <p>{f.intro}</p>
                <p>
                  <Link href={`/features/${f.slug}/`} style={{ fontWeight: 700, color: '#ae7818' }}>
                    Read more →
                  </Link>
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="hw-cross">
          <div>
            <div className="eyebrow">BY BUSINESS TYPE</div>
            <h2>Or start from how you run</h2>
          </div>
          <div>
            <p>
              The same features land differently in a restaurant, a hotel and a salon. If you would rather
              see the workflow for your own business first, start from the use case.
            </p>
            <div className="actions">
              <Link className="gold-btn" href="/use-cases/">See use cases <span>→</span></Link>
              <Link className="outline-btn" href="/faq/">Common questions</Link>
            </div>
          </div>
        </section>

        <section className="cta">
          <div>
            <span className="tag">AR TECHNOHUB · MPOS</span>
            <h2>See it on your own data.</h2>
            <p>Tell us how you run today and we will show the relevant MPOS workflow.</p>
          </div>
          <Link className="gold-btn" href="/contact/">Request a Demo <span>→</span></Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
