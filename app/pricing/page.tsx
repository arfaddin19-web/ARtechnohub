import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';

/* The Poush 2083 offer window.
   This site is a static export, so the date is read once while the build runs:
   rebuild after the window closes and the promo bar, the two promo pills, the
   offer FAQ and the "9% off" line in the meta description all drop themselves.
   Nothing has to be remembered by hand.

   The END date is duplicated in .github/workflows/offer-expiry.yml — change
   both together. That workflow re-triggers the deploy if the live site is
   still advertising a lapsed discount. */
const OFFER = {
  label: 'Poush 2083',
  start: '2026-12-16',
  end: '2027-01-14',
  discount: 9,
  fullModule: 'Rs 22,750',
  eCommerce: 'Rs 36,400',
  dates: '16 December 2026 – 14 January 2027',
};

const TODAY = new Date().toISOString().slice(0, 10);
const offerLive = TODAY >= OFFER.start && TODAY <= OFFER.end;

export const metadata: Metadata = {
  title: 'MPOS Price & Pricing in Nepal | From Rs 25,000 First Year',
  description:
    'Transparent MPOS pricing: Full Module Rs 25,000 first year (Rs 15,000/year after), Full + E-commerce Rs 40,000 (Rs 20,000/year after). Billing, payroll, attendance, leave, advances and kitchen display included. Local or cloud at the same price.' +
    (offerLive ? ` ${OFFER.discount}% off during ${OFFER.label}.` : ''),
  alternates: { canonical: '/pricing/' },
  keywords: [
    'mpos pricing',
    'mpos price',
    'mpos price in nepal',
    'payroll software price nepal',
    'restaurant pos system price nepal',
    'billing software cost nepal',
    'attendance and payroll software price',
  ],
};

type Pkg = {
  name: string;
  desc: string;
  first: string;
  renew: string;
  promo: string;
  features: string[];
  cta: string;
  href: string;
};

const PACKAGES: Pkg[] = [
  {
    name: 'Full Module',
    desc: 'The complete MPOS platform for one business — from billing to payroll.',
    first: 'Rs 25,000',
    renew: 'then Rs 15,000 / year',
    promo: offerLive ? `${OFFER.label}: ${OFFER.fullModule} — ${OFFER.discount}% off` : '',
    features: [
      'Billing & POS, orders, tables and KOT',
      'Inventory, purchasing and stock control',
      'Accounts and VAT reporting',
      'Self attendance, leave requests and advances',
      'Integrated payroll with payslips and bank export',
      'Kitchen display with prepared and service records',
      'Restaurant, hotel, spa, banquet and retail modules',
      'Local or cloud deployment — same price',
      'Daily sales and business reports',
      'Multi-counter and staff controls',
    ],
    cta: 'Request a Demo',
    href: '/contact',
  },
  {
    name: 'Full + E-commerce',
    desc: 'Everything in Full Module, connected to your own online store.',
    first: 'Rs 40,000',
    renew: 'then Rs 20,000 / year',
    promo: offerLive ? `${OFFER.label}: ${OFFER.eCommerce} — ${OFFER.discount}% off` : '',
    features: [
      'Everything in MPOS Full Module',
      'E-commerce integration with your online store',
      'Online orders flow into the same billing and stock',
      'One catalog — shop and counter always agree',
      'Local or cloud deployment — same price',
      'Daily sales and business reports',
    ],
    cta: 'Request a Demo',
    href: '/contact',
  },
  {
    name: 'Custom Software',
    desc: 'Built to your requirement when the standard packages do not fit.',
    first: 'Custom quote',
    renew: 'priced on scope and requirement',
    promo: 'Discount available on request',
    features: [
      'Designed around your exact workflow',
      'Scope agreed before any quote',
      'For groups, multi-outlet and special integrations',
      'Written quotation after requirement analysis',
      'One accountable team from build to support',
    ],
    cta: 'Talk to Us',
    href: '/contact',
  },
];

const FAQ = [
  {
    q: 'What is the difference between the first year and the annual renewal?',
    a: 'The first year is the initial license for your package: Rs 25,000 for MPOS Full Module or Rs 40,000 for Full + E-commerce. From the second year, the renewal is Rs 15,000 or Rs 20,000 per year respectively.',
  },
  {
    q: 'Are attendance, payroll and the kitchen display included in that price?',
    a: 'Yes. Self attendance, leave requests, advance records, the integrated payroll run and the kitchen display with prepared and service records all sit inside the Full Module licence. They are not separate products, modules or add-ons billed on top.',
  },
  {
    q: 'Is local deployment more expensive than cloud?',
    a: 'No. Both packages are the same price whether you run MPOS on your own local network or in the cloud.',
  },
  {
    q: 'Is hardware included in the price?',
    a: 'The price covers the software. Hardware — POS terminals, computers, thermal printers and scanners — is quoted separately, and we supply, install and test it together with the software so there is one team responsible.',
  },
  ...(offerLive
    ? [
        {
          q: 'Is there a discount right now?',
          a: `Yes. During ${OFFER.label} (${OFFER.dates}) the first-year price of both packages is ${OFFER.discount}% off: ${OFFER.fullModule} for Full Module and ${OFFER.eCommerce} for Full + E-commerce. The discount is applied when you sign up within the offer period.`,
        },
      ]
    : []),
  {
    q: 'What if our requirements do not fit these packages?',
    a: 'Choose the Custom Software option. We agree the scope with you first, then issue a written quote based on your actual requirement — no vague estimates.',
  },
  {
    q: 'Can I buy only HR & Payroll?',
    a: 'Yes. MPOS HR & Payroll can be deployed as a standalone product. See the note below the packages or contact us for its price.',
  },
];

const FAQ_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function Pricing() {
  return (
    <>
      <script type="application/ld+json" suppressHydrationWarning>{JSON.stringify(FAQ_LD)}</script>
      {offerLive && (
        <div className="promo-bar">
          {OFFER.label.toUpperCase()} OFFER — {OFFER.discount}% OFF THE FIRST YEAR ON BOTH PACKAGES
          <small>{OFFER.dates} · {OFFER.fullModule} and {OFFER.eCommerce}</small>
        </div>
      )}
      <SiteHeader />
      <main>
        <section className="pricing-head">
          <div className="eyebrow">PRICING</div>
          <h1>
            Clear prices.
            <br />
            <em>No surprises.</em>
          </h1>
          <p>
            MPOS Full Module is <b>Rs 25,000 first year</b> and Full + E-commerce is{' '}
            <b>Rs 40,000 first year</b> — with annual renewals of Rs 15,000 and Rs 20,000.
            Local or cloud deployment costs the same. Hardware is quoted separately.
          </p>
        </section>

        <section className="plans">
          {PACKAGES.map((p) => (
            <article key={p.name}>
              <span className="eyebrow">MPOS {p.name.toUpperCase()}</span>
              <h2>{p.name}</h2>
              <p>{p.desc}</p>
              <hr />
              <div className="plan-price">
                <span className="plan-first">
                  {p.first} <i>{p.first.startsWith('Rs') ? 'first year' : ''}</i>
                </span>
                <span className="plan-renew">{p.renew}</span>
                {p.promo && <span className="plan-promo">{p.promo}</span>}
              </div>
              <b>Includes</b>
              <div className="plan-features">
                {p.features.map((f) => (
                  <span key={f}>{f}</span>
                ))}
              </div>
              <Link className="outline-btn" href={p.href}>
                {p.cta} →
              </Link>
            </article>
          ))}
        </section>

        <section className="faq-section">
          <div className="eyebrow">PRICING FAQ</div>
          <h2>
            Pricing questions,
            <br />
            <em>answered.</em>
          </h2>
          <div className="faq-grid">
            {FAQ.map((f) => (
              <div className="faq-item" key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="pricing-note">
          <b>Need HR &amp; Payroll only?</b>
          <span>MPOS HR &amp; Payroll can also be deployed as a standalone product.</span>
          <Link href="/products/hr-payroll">Explore HR &amp; Payroll →</Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
