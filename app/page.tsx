import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';
import ScrollReveal from './components/ScrollReveal';
import ScrollCamera from './components/ScrollCamera';
import Testimonials from './components/Testimonials';
import PosDemo from './components/PosDemo';
import { PRODUCT_LIST } from './products/data';

/* Title front-loads the query the homepage actually ranks for ("pos system",
   position 6.5 with zero clicks before this rewrite) and keeps brand + city
   for "software company in pokhara". <=60 chars so nothing truncates. */
const TITLE = 'POS System & Billing Software Nepal | MPOS Pokhara';
const DESC =
  'MPOS is an IRD-approved POS system for restaurants, hotels, spas and retail in Nepal — billing, KOT, inventory and VAT reports, with free demo and local support.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: ['MPOS Software', 'MPOS Software Nepal', 'technology company Pokhara', 'business software Nepal', 'business hardware Nepal', 'POS software Nepal', 'thermal printer Nepal', 'MPOS software'],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://mpossoftware.com.np/',
    siteName: 'MPOS Software',
    title: TITLE,
    description: DESC,
    images: [{ url: 'https://mpossoftware.com.np/og-image.png', width: 1200, height: 630, alt: 'MPOS Software — software and hardware for better business' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC, images: ['https://mpossoftware.com.np/og-image.png'] },
};

const STRIP = [
  'SOFTWARE DEVELOPMENT',
  'POS SYSTEMS',
  'THERMAL PRINTING',
  'BUSINESS HARDWARE',
  'IMPLEMENTATION',
  'LOCAL SUPPORT',
];

/* Every figure here is taken from something already published on this site —
   the footer address, the about page founder, the product catalogue. No
   invented client counts or years in business. */
const FACTS: [string, string, string][] = [
  ['Base', 'Pokhara, Nepal', 'Indramarga-10, Gandaki Province 33700'],
  ['Led by', 'Mohammad Arfad Din', 'Founder — accountable for the whole system'],
  ['Software', 'Five products', 'The MPOS suite'],
  ['Support', 'English & Nepali', 'In person or over the phone, after handover'],
];

const VALUES = [
  ['Built in-house', 'MPOS is developed by our own team, not resold under another name.'],
  ['Local support', 'Setup, training and help from Pokhara, for businesses across Nepal.'],
  ['One accountable team', 'Software and hardware come from the same people.'],
  ['Bilingual service', 'Support in English and Nepali, in person or over the phone.'],
];

const SERVICES = [
  {
    num: '01',
    title: 'Software development',
    body: 'We design and build MPOS, our business management software for restaurants, hotels, spas, salons, banquets and payroll. Clear screens, fast workflows and records that stay reliable.',
    href: '/mpos',
    cta: 'Explore MPOS',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m8 9-3 3 3 3M16 9l3 3-3 3M14 5l-4 14" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Business hardware',
    body: 'We supply the computers, POS terminals, thermal receipt and kitchen printers, paper rolls, scanners and cash drawers that businesses rely on every day.',
    href: '/hardware',
    cta: 'See hardware',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M7 8V4h10v4M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M7 14h10v6H7z" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Implementation & support',
    body: 'We specify the setup, install the software, connect the hardware and train your team. When something needs attention, the same people are still there.',
    href: '/contact',
    cta: 'Talk to us',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 13a8 8 0 1 1 16 0M4 13v4a2 2 0 0 0 2 2h1v-6H6a2 2 0 0 0-2 2Zm16 0v4a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2Z" />
        <path d="M12 21h2a3 3 0 0 0 3-3" />
      </svg>
    ),
  },
];

type ProductCard = {
  href: string;
  kicker: string;
  name: string;
  title: string;
  desc: string;
  points: string[];
  cta: string;
  shot?: string;
  alt?: string;
  /* Intrinsic size of `shot`. The CSS box crops with object-fit:cover, but the
     width/height attributes still have to match the real file so the browser
     reserves the right ratio before the image loads. */
  w?: number;
  h?: number;
  /* How `shot` fills the fixed-height media box. Portrait or full-UI photos use
     'contain' so the whole picture stays visible; the box letterboxes them
     against the cream backdrop instead of cropping. */
  fit?: 'cover' | 'contain';
  photo?: string;
};

const PRODUCTS: ProductCard[] = [
  {
    href: '/mpos',
    kicker: 'SOFTWARE',
    name: 'MPOS',
    title: 'Business management software',
    desc: 'Our own software brand for restaurants, hotels, spas, salons, banquets and payroll. Orders, billing, inventory, staff and reports run on one connected platform.',
    points: ['Restaurant POS, KOT & billing', 'Hotel, spa and banquet operations', 'HR, payroll and inventory', 'Implemented and supported locally'],
    cta: 'Explore MPOS',
    shot: '/product/pos-billing-screen.webp',
    alt: 'MPOS POS billing screen: product menu on the left, current order for table G-3 on the right',
    w: 1400,
    h: 665,
    fit: 'contain',
  },
  {
    href: '/hardware',
    kicker: 'HARDWARE',
    name: 'Business Hardware',
    title: 'The equipment that runs it',
    desc: 'PCs and POS terminals, thermal receipt and kitchen printers, thermal rolls, scanners, cash drawers and the accessories a billing counter needs.',
    points: ['PCs, laptops & POS terminals', 'Thermal printers & paper rolls', 'Scanners, drawers & displays', 'Installed and tested with MPOS'],
    cta: 'Explore Hardware',
    shot: '/hardware/pos-cash-drawer.webp',
    alt: 'MPOS POS terminal and thermal printer above an open cash drawer holding Nepali rupee notes',
    w: 1000,
    h: 1398,
    fit: 'contain',
  },
];

/* Read from the shared catalogue. Was a two-entry hardcoded list, which is
   why only restaurant and hotel ever showed up here. */
const MODULES: [string, string, string][] = PRODUCT_LIST.map((p) => [
  `/products/${p.slug}/`,
  p.short,
  p.blurb,
]);

/* Exploded-view layers — real screenshots from the shipped product, stacked
   top to bottom in the order the work happens: bill the table, fire the KOT,
   restock, run payroll, file the VAT return. Each label matches a capability
   already described elsewhere on this page or on /pricing; the images carry
   their true intrinsic sizes so the browser reserves the right box. */
const EXPLODED: { src: string; w: number; h: number; label: string; alt: string }[] = [
  {
    src: '/product/pos-billing-screen.webp',
    w: 1400,
    h: 665,
    label: 'Billing & KOT',
    alt: 'MPOS billing screen with the product menu on the left and the current order for table G-3 on the right',
  },
  {
    src: '/product/kitchen.webp',
    w: 1400,
    h: 875,
    label: 'Kitchen display',
    alt: 'MPOS kitchen display showing open tickets and their preparation status',
  },
  {
    src: '/product/purchase.webp',
    w: 1400,
    h: 875,
    label: 'Inventory',
    alt: 'MPOS purchase and inventory screen listing stock and supplier orders',
  },
  {
    src: '/product/payroll-run.webp',
    w: 1400,
    h: 875,
    label: 'Payroll',
    alt: 'MPOS payroll run screen calculating salaries from attendance records',
  },
  {
    src: '/product/reports.webp',
    w: 1400,
    h: 875,
    label: 'VAT reports',
    alt: 'MPOS daily sales and VAT report ready for filing',
  },
];

const STEPS = [
  ['01', 'Tell us about the operation', 'Share how you run today, what is not working, and the hardware you already own.'],
  ['02', 'We recommend the setup', 'We suggest the MPOS modules and equipment that fit your volume and workflow.'],
  ['03', 'Install and hand over', 'We set up the software, connect your printers and terminals, and train your team.'],
  ['04', 'Support that continues', 'Updates, backups, troubleshooting and new hardware when you need it.'],
];

/* Capabilities that ship in the running product today — each one confirmed
   against MASTERPOS_REFERENCE.md before it was written here. The point of the
   section is that workforce and kitchen sit inside the same licence as billing,
   which is what the price panel underneath states. */
const INCLUDED: { module: string; title: string; body: string; icon: React.ReactNode }[] = [
  {
    module: 'Workforce',
    title: 'Self attendance',
    body: 'Staff check in from their own device instead of signing a register. The manager reviews the month, corrects what needs correcting, then finalizes — payroll reads from that record.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M8 2v4M16 2v4M3 10h18M5 6h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />
        <path d="M9 15l2 2 4-4" />
      </svg>
    ),
  },
  {
    module: 'Workforce',
    title: 'Leave requests',
    body: 'Leave is raised in the system, approved or rejected by the manager and kept on the record. Approved paid leave reaches the salary calculation without anyone re-typing it.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3.2 1.9" />
      </svg>
    ),
  },
  {
    module: 'Workforce',
    title: 'Advance record',
    body: 'Advances are recorded with how they are recovered, reported on their own, and deducted transparently during the payroll run — visible to the staff member, not buried in a notebook.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2.5" y="6" width="19" height="12" rx="2.5" />
        <circle cx="12" cy="12" r="2.6" />
        <path d="M6.5 12h.01M17.5 12h.01" />
      </svg>
    ),
  },
  {
    module: 'Workforce',
    title: 'Integrated payroll',
    body: 'Attendance plus salary structure becomes calculate, review, approve, pay, payslips and bank export — inside the same system that took the order and printed the bill.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6" />
        <path d="M9 15l2 2 4-4" />
      </svg>
    ),
  },
  {
    module: 'Kitchen',
    title: 'Kitchen display',
    body: 'Tickets land on the kitchen screen the moment the floor sends them. The kitchen marks each item prepared, and that prepared record is kept against the staff member who did it.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="13" rx="2" />
        <path d="M8 21h8M12 17v4" />
        <path d="M8.5 10.5l2.2 2.2L15.5 8" />
      </svg>
    ),
  },
  {
    module: 'Floor',
    title: 'Service record',
    body: 'The waiter marks the item served, so one order line answers both questions a manager actually asks: who prepared it, and who brought it to the table.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 12h3.5l2.2-6.5L12.8 19l2.6-7H21" />
      </svg>
    ),
  },
];

/* Also inside MPOS Full Module — taken straight from the pricing page's
   feature list so the two pages never disagree. */
const ALSO = [
  'Billing, orders & KOT',
  'Inventory & purchasing',
  'Accounts & VAT reporting',
  'Daily sales reports',
  'Restaurant, hotel, spa, banquet & retail',
  'Multi-counter & staff controls',
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <ScrollReveal />
      <ScrollCamera />
      <main>
        {/* Cinematic hero — the six-part treatment: full-bleed stage, low-key
            warm lighting, oversized "MPOS" type layered behind the terminal
            (the subject), foreground bokeh for depth of field, and a
            scroll-linked camera push written by ScrollCamera via --cam. The
            h1 and body copy are unchanged from the previous hero for SEO. */}
        <section className="cine-hero" data-cam>
          <div className="cine-dof" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <div className="hub-hero-inner">
            <div className="hub-hero-copy">
              <div className="hub-hero-lead">
                <div className="eyebrow light">MPOS SOFTWARE &middot; POKHARA, NEPAL</div>
                <h1>
                  Software we build.<br />
                  <em>Hardware we supply.</em>
                </h1>
              </div>
              <div className="hub-hero-aside">
                <p>
                  MPOS Software is a technology company focused on one problem: making
                  it easier to run a business properly. We develop{' '}
                  <Link href="/mpos">MPOS</Link>, our own business management software,
                  and supply the computers, printers and POS hardware that run it.
                </p>
                <div className="actions">
                  <Link className="gold-btn" href="/mpos">Explore MPOS <span>→</span></Link>
                  <Link className="outline-btn hub-outline-btn" href="/contact">Talk to us</Link>
                </div>
                <div className="hub-hero-points">
                  <span>In-house software</span>
                  <span>Business hardware</span>
                  <span>Local support</span>
                </div>
              </div>
            </div>
            <div className="cine-stage">
              <span className="cine-type" aria-hidden="true">MPOS</span>
              <div className="cine-frame">
                <div className="hub-hero-badge">
                  <i aria-hidden="true" />
                  Interactive &middot; try it yourself
                </div>
                <PosDemo />
                <div className="hub-hero-chip">Based in Pokhara &middot; Serving Nepal</div>
              </div>
            </div>
          </div>
        </section>

        <div className="hub-strip" aria-hidden="true">
          <div className="hub-strip-track">
            {[0, 1].map((group) => (
              <div className="hub-strip-group" key={group}>
                {STRIP.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section className="hub-facts" data-reveal>
          <div className="hub-facts-inner">
            {FACTS.map(([label, value, note]) => (
              <div key={label}>
                <small>{label}</small>
                <b>{value}</b>
                <span>{note}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="hub-about" data-reveal>
          <div className="hub-about-media">
            <Image
              src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85"
              alt="Business technology workspace"
              width={1200}
              height={1400}
            />
            <div className="hub-about-card">
              <Image src="/logo-mpos.png" alt="" width={256} height={228} aria-hidden="true" />
              <div>
                <b>Pokhara, Nepal</b>
                <small>Built and supported locally</small>
              </div>
            </div>
          </div>
          <div className="hub-about-copy">
            <div className="eyebrow">WHO WE ARE</div>
            <h2>
              A technology company<br />
              <em>built around everyday business.</em>
            </h2>
            <p>
              MPOS Software exists for a simple reason: businesses deserve software
              that fits the way they actually work. We build MPOS in-house and supply
              the hardware it runs on, so our customers deal with one team instead of
              two.
            </p>
            <p>
              From our base in Pokhara, we implement, train and support businesses
              across Nepal. Our work is practical: clear screens, reliable records and
              equipment that is tested before handover.
            </p>
            <div className="hub-mission">
              <span>OUR MISSION</span>
              <p>
                Make it easier to run a business properly — software that fits the way
                people actually work, hardware tested before it reaches you, and one
                team that stays accountable long after the handover.
              </p>
            </div>
            <div className="hub-values">
              {VALUES.map(([title, body]) => (
                <div key={title}>
                  <b>{title}</b>
                  <small>{body}</small>
                </div>
              ))}
            </div>
            <div className="module-list" style={{ marginTop: 26 }}>
              <b>POPULAR GUIDES</b>
              <ul>
                <li><Link href="/pos-software-nepal/">POS Software in Nepal</Link></li>
                <li><Link href="/billing-software-nepal/">Billing Software in Nepal</Link></li>
                <li><Link href="/ird-approved-billing-software-nepal/">IRD Approved Billing Software</Link></li>
                <li><Link href="/blog/thermal-printer-price-nepal/">Thermal Printer Price in Nepal</Link></li>
                <li><Link href="/blog/kot-billing-software/">KOT Billing Software</Link></li>
                <li><Link href="/about/">Software Company in Pokhara</Link></li>
              </ul>
            </div>
            <Link className="text-btn" href="/about">More about MPOS Software →</Link>
          </div>
        </section>

        <section className="section hub-services" data-reveal>
          <div className="section-head">
            <div>
              <div className="eyebrow">WHAT WE DO</div>
              <h2>Three ways we<br /><em>help businesses run.</em></h2>
            </div>
            <p className="hub-services-intro">
              Most businesses buy software from one company and hardware from
              another, then discover the two do not agree. We bring both together.
            </p>
          </div>
          <div className="hub-service-grid" data-reveal-group>
            {SERVICES.map((s) => (
              <article className="hub-service" key={s.num}>
                <div className="hub-service-top">
                  <span className="hub-service-icon">{s.icon}</span>
                  <span className="hub-service-num">{s.num}</span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <Link href={s.href}>{s.cta} →</Link>
              </article>
            ))}
          </div>
        </section>

        <section id="products" className="section company-products" data-reveal>
          <div className="section-head">
            <div>
              <div className="eyebrow">WHAT WE MAKE &amp; SUPPLY</div>
              <h2>Two product lines.<br /><em>One accountable team.</em></h2>
            </div>
            <p className="company-products-intro">
              Choose the software that runs the business, the hardware it runs on,
              or both together. Everything is specified, installed and supported by
              MPOS Software.
            </p>
          </div>
          <div className="company-product-grid" data-reveal-group>
            {PRODUCTS.map((p) => (
              <Link className="company-product-card" href={p.href} key={p.name}>
                <div className="company-product-media">
                  {p.shot ? (
                    <Image
                      src={p.shot}
                      alt={p.alt || `${p.name} screen`}
                      width={p.w || 1400}
                      height={p.h || 875}
                      style={{ objectFit: p.fit || 'cover', objectPosition: p.fit === 'contain' ? 'center' : 'top left' }}
                    />
                  ) : (
                    <div className="company-product-photo" style={{ backgroundImage: `url(${p.photo})` }} />
                  )}
                  <span className="company-product-kicker">{p.kicker}</span>
                </div>
                <div className="company-product-body">
                  <span className="company-product-name">{p.name}</span>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <ul>
                    {p.points.map((point) => (
                      <li key={point}>✓ {point}</li>
                    ))}
                  </ul>
                  <b>{p.cta} →</b>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="company-modules" data-reveal>
          <div className="section-head">
            <div>
              <div className="eyebrow">INSIDE MPOS</div>
              <h2>One suite,<br /><em>{PRODUCT_LIST.length} solutions.</em></h2>
            </div>
            <Link href="/products" className="text-btn">View all products →</Link>
          </div>
          <div className="company-module-grid" data-reveal-group>
            {MODULES.map(([href, name, desc]) => (
              <Link className="company-module" href={href} key={href}>
                <b>{name}</b>
                <p>{desc}</p>
                <span>Explore →</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Exploded view — six-prompt skill 6: the licence separated into
            vertical floating layers with thin callout lines, so a buyer sees
            what "one system" is actually made of before the price panel. */}
        <section className="cine-exploded" data-reveal>
          <div className="cine-exploded-inner">
            <div className="section-head">
              <div>
                <div className="eyebrow">INSIDE ONE LICENCE</div>
                <h2>
                  Open the system,<br />
                  <em>see every layer.</em>
                </h2>
              </div>
              <p className="cine-exploded-intro">
                From the first tap on the floor to the VAT return at month end,
                each layer runs on the one below it — inside a single licence,
                from one accountable team.
              </p>
            </div>
            <div className="cine-stack" data-reveal-group>
              {EXPLODED.map((l) => (
                <figure className="cine-layer" key={l.src}>
                  <div className="cine-shot">
                    <Image
                      src={l.src}
                      alt={l.alt}
                      width={l.w}
                      height={l.h}
                      loading="lazy"
                    />
                  </div>
                  <figcaption className="cine-callout">
                    <i aria-hidden="true" />
                    <span>{l.label}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="section included" data-reveal>
          <div className="section-head">
            <div>
              <div className="eyebrow">WHAT ONE LICENCE INCLUDES</div>
              <h2>Every module.<br /><em>One price.</em></h2>
            </div>
            <p className="included-intro">
              Billing, inventory, VAT and reporting were already in MPOS. Attendance,
              leave, advances, payroll and the kitchen display are in that same licence —
              not a second product you buy and reconcile against the first.
            </p>
          </div>

          <div className="included-grid" data-reveal-group>
            {INCLUDED.map((f) => (
              <article key={f.title}>
                <span className="included-icon">{f.icon}</span>
                <small>{f.module}</small>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </article>
            ))}
          </div>

          <div className="included-more">
            <span>Also in the same licence</span>
            <ul>
              {ALSO.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>

          <div className="included-price" data-reveal>
            <div className="included-price-num">
              <span>MPOS Full Module &middot; first year</span>
              <b>Rs 25,000</b>
              <small>then Rs 15,000 / year &middot; local or cloud, same price</small>
            </div>
            <div className="included-price-list">
              <p>
                That number covers everything above, plus billing and KOT, inventory and
                purchasing, accounts and VAT reporting, and daily sales reports. One
                licence, one team, one support call.
              </p>
              <div className="actions">
                <Link className="gold-btn" href="/pricing">See full pricing <span>→</span></Link>
                <Link className="outline-btn" href="/contact">Request a Demo</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="why" data-reveal>
          <div className="why-image" />
          <div className="why-copy">
            <div className="eyebrow">WHY MPOS SOFTWARE</div>
            <h2>One team.<br /><em>Two sides of the system.</em></h2>
            <p>
              A printer that behaves differently outside the software, or a till
              computer without the right ports, turns into a service call. Because we
              build the software and supply the hardware, problems surface during
              installation instead of during your busiest hour.
            </p>
            <div className="why-grid" data-reveal-group>
              <div><strong>01</strong><b>Software we build</b><small>MPOS is developed in-house, not resold.</small></div>
              <div><strong>02</strong><b>Hardware we supply</b><small>Printers, terminals and peripherals tested with MPOS.</small></div>
              <div><strong>03</strong><b>Local implementation</b><small>Setup, training and support in Pokhara and across Nepal.</small></div>
              <div><strong>04</strong><b>One point of contact</b><small>Software and hardware issues go to the same team.</small></div>
            </div>
            <Link className="gold-btn" href="/about">About MPOS Software →</Link>
          </div>
        </section>

        <section className="section company-process" data-reveal>
          <div className="section-head">
            <div>
              <div className="eyebrow">HOW WE WORK</div>
              <h2>From first call<br /><em>to daily use.</em></h2>
            </div>
            <p className="hub-services-intro">
              No hand-offs between vendors. We stay with the setup from the first
              conversation to the day-to-day questions.
            </p>
          </div>
          <div className="about-steps" data-reveal-group>
            {STEPS.map(([n, t, b]) => (
              <div key={n}>
                <strong>{n}</strong>
                <b>{t}</b>
                <p>{b}</p>
              </div>
            ))}
          </div>
        </section>

        <Testimonials heading="Businesses that run on MPOS Software" />

        <section className="cta">
          <div>
            <div className="eyebrow light">READY WHEN YOU ARE</div>
            <h2>Let&apos;s look at how<br /><em>you run your business.</em></h2>
          </div>
          <div>
            <p>
              Tell us what you operate and we will show you the MPOS workflow and
              hardware setup that fits.
            </p>
            <Link className="gold-btn" href="/contact">Request a Demo →</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
