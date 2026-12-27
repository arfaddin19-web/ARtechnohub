import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';

/* Position 10.25 with zero clicks, and no page targeted the query that
   brought the traffic: "software company in pokhara". */
const TITLE = 'About MPOS – Software Company in Pokhara, Nepal';
const DESC =
  'MPOS is a software company in Pokhara, Nepal: business management software built in-house and the hardware it runs on, from Indramarga-10, Pokhara 33700.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: ['MPOS Software', 'MPOS Software Nepal', 'software company in Pokhara', 'MPOS developer', 'business software and hardware Nepal', 'thermal printer supplier Nepal', 'thermal rolls Nepal'],
  alternates: { canonical: '/about/' },
  openGraph: {
    type: 'website',
    url: 'https://mpossoftware.com.np/about/',
    title: TITLE,
    description: DESC,
    images: [{ url: 'https://mpossoftware.com.np/og-image.png', width: 1200, height: 630, alt: 'MPOS Software — software and hardware for business' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC, images: ['https://mpossoftware.com.np/og-image.png'] },
};

/* Set the founder's name here and it appears on the page and in the schema. */
const FOUNDER = { name: 'Mohammad Arfad Din', role: 'Founder' };

/* Same listing URL the footer uses, so the directions link and the GBP
   point at one place. */
const MAP_LINK =
  'https://www.google.com/maps/search/?api=1&query=MPOS%20Software%2C%20Pokhara%2C%20Nepal';

const orgLd = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'About MPOS Software',
  description: DESC,
  url: 'https://mpossoftware.com.np/about/',
  mainEntity: {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'MPOS Software',
    url: 'https://mpossoftware.com.np',
    description: 'MPOS Software develops the MPOS business management software suite and supplies business hardware including PCs, thermal printers and thermal rolls.',
    slogan: 'Software and hardware for better business.',
    /* NAP kept byte-identical to the Google Business Profile so Google can
       merge the two entities without a mismatch to resolve. */
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Indramarga-10',
      addressLocality: 'Pokhara',
      postalCode: '33700',
      addressRegion: 'Gandaki Province',
      addressCountry: 'NP',
    },
    telephone: '+977-9869093168',
    geo: { '@type': 'GeoCoordinates', latitude: 28.2036031, longitude: 83.9931471 },
    hasMap: MAP_LINK,
    areaServed: ['Pokhara', 'Gandaki Province', 'Nepal'],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '08:00',
      closes: '22:00',
    },
    knowsAbout: ['Business management software', 'Restaurant POS', 'Hotel management software', 'Spa and salon software', 'Banquet and event software', 'HR and payroll software', 'Business computers', 'Thermal printers', 'Thermal paper rolls', 'POS peripherals'],
    ...(FOUNDER.name ? { founder: { '@type': 'Person', name: FOUNDER.name, jobTitle: FOUNDER.role } } : {}),
  },
};

/* Local buyer questions — the same three a visitor asks before making the
   trip, and the same ones seeded in the GBP Q&A section. */
const localFaqs = [
  {
    q: 'Where is MPOS Software located?',
    a: 'Our office is at Indramarga-10, Pokhara 33700, Gandaki Province, Nepal. Call +977 9869093168 or walk in — we are open daily from 8am to 10pm, and demonstrations take place on site.',
  },
  {
    q: 'Do you provide installation and training in Pokhara?',
    a: 'Yes. We install the server, connect your printers and terminals, and train your team at your premises in English or Nepali. Support after handover comes from our Pokhara office.',
  },
  {
    q: 'Which areas does MPOS Software serve?',
    a: 'Pokhara and Gandaki Province primarily — Kaski, Syangja, Tanahun, Lamjung, Baglung, Gorkha and nearby districts — plus businesses elsewhere in Nepal, supported remotely.',
  },
  {
    q: 'Do you supply the hardware as well as the software?',
    a: 'Yes — PCs and POS terminals, thermal receipt and kitchen printers, paper rolls and POS peripherals, specified and tested with MPOS before handover.',
  },
];

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: localFaqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

const pillars = [
  {
    kicker: 'WHAT WE BUILD',
    title: 'MPOS software',
    body: 'MPOS is our software brand — business management systems for restaurants, hotels, spas, salons, banquets and HR. We build it ourselves, deploy it on your own server and support it directly.',
    points: ['Restaurant, hotel, spa and banquet management', 'Standalone HR & payroll', 'Runs on your premises, on your network', 'Bilingual support'],
    cta: { label: 'Explore MPOS products', href: '/products/' },
  },
  {
    kicker: 'WHAT WE SUPPLY',
    title: 'Business hardware',
    body: 'We also supply the hardware that runs your operation, so software and equipment can be specified and delivered together instead of sourced from two unrelated vendors.',
    points: ['PCs, desktops and laptops', 'Thermal receipt printers', 'Thermal paper rolls', 'Barcode scanners, cash drawers and POS peripherals'],
    cta: { label: 'See hardware we supply', href: '/hardware/' },
  },
];

const steps = [
  ['01', 'Tell us about the operation', 'Share how you run today, what is not working, and which hardware you already own.'],
  ['02', 'We recommend the setup', 'We suggest the MPOS modules, terminals and equipment that actually fit your volume and workflow.'],
  ['03', 'Install and hand over', 'We set up the server, install MPOS, connect your printers and terminals, and train your team.'],
  ['04', 'Support that continues', 'Updates, backups, troubleshooting and new hardware when you need it.'],
];

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" suppressHydrationWarning>
        {JSON.stringify(orgLd)}
      </script>
      <script type="application/ld+json" suppressHydrationWarning>
        {JSON.stringify(faqLd)}
      </script>
      <SiteHeader />
      <main>
        <section className="about-hero">
          <div className="eyebrow">ABOUT THE COMPANY</div>
          <h1>
            MPOS Software, a Pokhara
            <br />
            <em>software company.</em>
          </h1>
          <p>
            MPOS Software is a technology business focused on one problem: making it
            easier to run a business properly. We develop{' '}
            <Link href="/products/masterpos/">MPOS</Link>, our own business
            management software, and we supply the computers, thermal printers and
            thermal rolls that businesses use every day.
          </p>
          <div className="actions">
            <Link className="gold-btn" href="/products/">Explore MPOS software</Link>
            <Link className="outline-btn" href="/hardware/">See hardware we supply</Link>
          </div>
        </section>

        <section className="about-pillars section">
          <div className="section-head">
            <div>
              <div className="eyebrow">WHAT WE DO</div>
              <h2>
                Two sides of the<br />
                <em>same business.</em>
              </h2>
            </div>
            <p>
              Most businesses buy software from one company and hardware from
              another, then discover the two do not agree. We supply both so the
              system is designed to work together from day one.
            </p>
          </div>
          <div className="pillar-grid">
            {pillars.map((p) => (
              <article className="pillar" key={p.title}>
                <span className="kicker">{p.kicker}</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
                <ul>
                  {p.points.map((pt) => (
                    <li key={pt}>✓ {pt}</li>
                  ))}
                </ul>
                <Link className="text-btn" href={p.cta.href}>{p.cta.label} →</Link>
              </article>
            ))}
          </div>
        </section>

        <section className="about-brand">
          <div>
            <div className="eyebrow">THE MPOS BRAND</div>
            <h2>
              One brand,<br />
              <em>five products.</em>
            </h2>
            <p>
              MPOS is short for management point of sale — the system where orders,
              billing and day-to-day control meet. The same idea applies across every
              product we build under the brand.
            </p>
            <Link className="gold-btn" href="/products/">See all MPOS products</Link>
          </div>
          <ul className="brand-list">
            <li>
              <b>MPOS Restaurant Management Software</b>
              <span>Tables, KOT, billing, inventory, purchasing and accounts.</span>
            </li>
            <li>
              <b>MPOS Hotel Management Software</b>
              <span>Reservations, front office, rooms, housekeeping and guest billing.</span>
            </li>
            <li>
              <b>MPOS Spa &amp; Salon Management Software</b>
              <span>Appointments, walk-ins, therapists, rooms, packages and customers.</span>
            </li>
            <li>
              <b>MPOS Banquet &amp; Event Management Software</b>
              <span>Enquiries, halls, packages, menus and event billing.</span>
            </li>
            <li>
              <b>MPOS HR &amp; Payroll Software</b>
              <span>Employees, attendance, leave, payroll and HR reports. Runs standalone too.</span>
            </li>
          </ul>
        </section>

        <section className="about-process section">
          <div className="section-head">
            <div>
              <div className="eyebrow">HOW WE WORK</div>
              <h2>
                From first call<br />
                <em>to daily use.</em>
              </h2>
            </div>
          </div>
          <div className="about-steps">
            {steps.map(([n, t, b]) => (
              <div key={n}>
                <strong>{n}</strong>
                <b>{t}</b>
                <p>{b}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="about-loc section">
          <div className="section-head">
            <div>
              <div className="eyebrow">WHERE WE ARE</div>
              <h2>
                A software company in Pokhara
                <br />
                <em>you can walk into.</em>
              </h2>
            </div>
            <p>
              MPOS Software works from Indramarga-10 in Pokhara, Gandaki Province
              — not a reseller or a call centre somewhere else. Installation,
              printer setup and staff training happen at your counter, in English
              or Nepali, and support afterwards comes from the same office.
            </p>
          </div>
          <div className="loc-grid">
            <div className="loc-card">
              <b>OFFICE</b>
              <p>
                Indramarga-10, Pokhara 33700
                <br />
                Gandaki Province, Nepal
                <br />
                <a href={MAP_LINK} target="_blank" rel="noopener noreferrer">Get directions →</a>
              </p>
            </div>
            <div className="loc-card">
              <b>CONTACT</b>
              <p>
                <a href="tel:+9779869093168">+977 9869093168</a>
                <br />
                Open daily, 8am – 10pm
                <br />
                <Link href="/contact/">Request a demo →</Link>
              </p>
            </div>
            <div className="loc-card">
              <b>WHERE WE WORK</b>
              <p>
                On-site across Pokhara and Gandaki — Kaski, Syangja, Tanahun,
                Lamjung, Baglung and Gorkha — and businesses elsewhere in Nepal,
                supported remotely.
              </p>
            </div>
          </div>
        </section>

        <section className="faq-section" aria-label="About MPOS questions">
          <div className="eyebrow">BEFORE YOU VISIT</div>
          <h2>Questions from local buyers</h2>
          <div className="faq-grid" style={{ marginTop: 26 }}>
            {localFaqs.map((f) => (
              <div className="faq-item" key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        {FOUNDER.name ? (
          <section className="about-founder">
            <div>
              <div className="eyebrow light">WHO WE ARE</div>
              <h2>
                Founded and led<br />
                <em>by {FOUNDER.name}.</em>
              </h2>
              <p>
                Software development and hardware supply are both done in-house at
                MPOS Software, which means one person is accountable for the whole
                system.
              </p>
              <Link className="gold-btn" href="/contact/">Talk to us →</Link>
            </div>
          </section>
        ) : (
          <section className="cta">
            <div>
              <div className="eyebrow light">READY WHEN YOU ARE</div>
              <h2>
                Let's look at how<br />
                <em>you run your business.</em>
              </h2>
            </div>
            <div>
              <p>
                Tell us what you operate and we will show you the MPOS workflow and
                hardware setup that fits.
              </p>
              <Link className="gold-btn" href="/contact/">Request a Demo →</Link>
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
