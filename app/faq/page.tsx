import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';

export const metadata: Metadata = {
  title: 'FAQ | MPOS & AR Technohub — Pricing, Setup, Billing and Support',
  description:
    'Answers to the questions businesses ask about MPOS: what it costs, how setup works, whether it works offline, VAT and IRD billing, hardware, training and support in Nepal.',
  keywords: [
    'mpos faq',
    'pos software questions nepal',
    'billing software faq nepal',
    'restaurant software setup nepal',
    'mpos pricing support',
  ],
  alternates: { canonical: 'https://artechnohub.com.np/faq/' },
};

const BASE = 'https://artechnohub.com.np/faq/';

type Group = { id: string; title: string; intro: string; items: { q: string; a: string }[] };

const GROUPS: Group[] = [
  {
    id: 'about-mpos',
    title: 'About MPOS and AR Technohub',
    intro: 'Who builds it, what it is, and what it covers.',
    items: [
      {
        q: 'What is MPOS?',
        a: 'MPOS is the business management software brand of AR Technohub. It covers restaurant and retail billing, order and table management, KOT, hotel front office, spa and salon appointments, banquet bookings, inventory, accounts, VAT reporting and payroll on one shared platform.',
      },
      {
        q: 'Who is AR Technohub?',
        a: 'AR Technohub is a software and hardware company based at Indramarga-10, Pokhara 33700, Gandaki Province, Nepal. We build MPOS and the Noor app in-house and supply the computers, thermal printers and POS peripherals the software runs on.',
      },
      {
        q: 'Do you build the software yourselves or resell it?',
        a: 'We build MPOS in-house. It is not a rebranded third-party product, which means the team that implements your setup is the same team that can change the software.',
      },
      {
        q: 'Which businesses does MPOS suit?',
        a: 'Restaurants and cafés, hotels, spas and salons, banquet and event venues, retail and general stores, and bakeries or juice shops. See the use-case pages for the workflow that matches your business type.',
      },
      {
        q: 'Do you also sell hardware?',
        a: 'Yes. We supply PCs and POS terminals, thermal receipt and kitchen printers, thermal paper rolls, scanners, cash drawers and displays, specified and installed together with the software.',
      },
    ],
  },
  {
    id: 'pricing',
    title: 'Pricing and buying',
    intro: 'What it costs, how it is structured, and what to ask for.',
    items: [
      {
        q: 'How much does MPOS cost?',
        a: 'Pricing depends on the modules you need, the number of counters and users, deployment method, hardware and the support level. Request a quotation and we will break it down into software, hardware, implementation, training and annual support rather than giving you a single mystery number.',
      },
      {
        q: 'Is MPOS a one-time purchase or a subscription?',
        a: 'Ask for a written quotation that separates one-time costs from recurring annual support, so you can compare the total over two or three years rather than the headline figure.',
      },
      {
        q: 'Can I buy only the modules I need?',
        a: 'MPOS is modular and licensed by product area, so a business can start with billing and add inventory, accounts or payroll later instead of paying for everything on day one.',
      },
      {
        q: 'Is there a demo before I buy?',
        a: 'Yes. Request a demo and we will walk through the workflow relevant to your business, ideally using data that resembles your own rather than a generic demo dataset.',
      },
      {
        q: 'Do you install and train our staff?',
        a: 'Yes. Setup, printer configuration and staff training are part of the implementation. Training can be arranged around your operating hours so service is not disrupted.',
      },
    ],
  },
  {
    id: 'billing-compliance',
    title: 'Billing, VAT and IRD compliance',
    intro: 'The questions your accountant will ask.',
    items: [
      {
        q: 'Is MPOS IRD approved?',
        a: 'Enlistment status applies to the specific application and is published on the Inland Revenue Department register, so confirm the current position for the exact MPOS configuration you are buying before purchase. Our guide explains how to check any vendor’s claim.',
      },
      {
        q: 'Does MPOS produce VAT reports?',
        a: 'Yes. MPOS provides VAT sales, VAT purchase, VAT sales return, VAT purchase return, VAT summary, tax register and audit trail reports, generated from the transactions rather than assembled separately.',
      },
      {
        q: 'How does MPOS handle PAN versus VAT bills?',
        a: 'A PAN bill carries zero tax and a VAT bill carries 13 percent on VAT-applicable lines, and lines can be mixed within one bill. The rule is applied by the system rather than by the cashier.',
      },
      {
        q: 'Does MPOS number bills automatically?',
        a: 'Yes. Every document uses sequential numbering. Corrections are made by void, cancel or sales return rather than deletion, so the sequence stays intact and explainable.',
      },
      {
        q: 'Does MPOS connect to CBMS?',
        a: 'CBMS requirements and thresholds have been introduced in phases by the IRD. Confirm the current requirement for your business with the IRD or your accountant, and ask us how the MPOS configuration you are buying handles it.',
      },
      {
        q: 'Can MPOS work to Nepal’s fiscal year?',
        a: 'Yes. Fiscal years can be created and set current, opening stock and balances are held per fiscal year, and year-end close and carry-forward are separate processes.',
      },
    ],
  },
  {
    id: 'setup-technical',
    title: 'Setup and technical questions',
    intro: 'Where it runs, what happens offline, and how it is configured.',
    items: [
      {
        q: 'Does MPOS work without internet?',
        a: 'MPOS is deployed on-site using SQL Server Express and is designed to be offline-capable, syncing to a central database. Confirm the exact deployment for your setup with AR Technohub during the demo.',
      },
      {
        q: 'Where is our data stored?',
        a: 'On-site as part of the deployment, with backup and restore utilities included. Confirm the backup arrangement for your specific setup with us.',
      },
      {
        q: 'Can I run more than one branch or outlet?',
        a: 'Yes. MPOS carries company and branch structure, so multiple locations can be managed in one system with permissions scoped per role.',
      },
      {
        q: 'Can staff be limited to certain screens?',
        a: 'Yes. Permissions are set per module, feature and action — view, create, edit, delete, print or approve — so a cashier can be restricted to billing while a manager sees reports.',
      },
      {
        q: 'Can we import our existing items or menu?',
        a: 'Bulk import and export utilities are available. Bring your item list to the demo and we can discuss how it maps onto the MPOS structure.',
      },
      {
        q: 'Does MPOS work on more than one device type?',
        a: 'MPOS runs across desktop, tablet, mobile and POS terminals, including a PWA install and PIN login for the staff app.',
      },
    ],
  },
  {
    id: 'support',
    title: 'Support and after handover',
    intro: 'What happens once you are running.',
    items: [
      {
        q: 'Where are you based?',
        a: 'Indramarga-10, Pokhara 33700, Gandaki Province, Nepal. Support is provided in English and Nepali, in person or over the phone.',
      },
      {
        q: 'Do you support businesses outside Pokhara?',
        a: 'Yes. We implement and support businesses across Nepal, though in-person response times are fastest in Pokhara and the surrounding area.',
      },
      {
        q: 'Who do we call when something breaks during service?',
        a: 'The same team that installed the system. Because we supply both the software and the hardware, a printer problem and a software problem go to one place rather than two vendors pointing at each other.',
      },
      {
        q: 'How are updates handled?',
        a: 'Updates are part of the ongoing support arrangement. Ask for the specifics of what is included when you request a quotation.',
      },
      {
        q: 'Can we get help migrating from our current system?',
        a: 'Bring your current setup to the demo. Data migration scope depends on what you are using today, and we can assess it before you commit.',
      },
    ],
  },
];

const allItems = GROUPS.flatMap((g) => g.items);

const crumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'AR Technohub', item: 'https://artechnohub.com.np/' },
    { '@type': 'ListItem', position: 2, name: 'FAQ', item: BASE },
  ],
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: allItems.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

export default function FaqPage() {
  return (
    <>
      <script type="application/ld+json" suppressHydrationWarning>{JSON.stringify(crumbLd)}</script>
      <script type="application/ld+json" suppressHydrationWarning>{JSON.stringify(faqLd)}</script>
      <SiteHeader />
      <main>
        <section className="product-hero">
          <span className="tag">ANSWERS · MPOS & AR TECHNOHUB</span>
          <h1>Frequently asked questions</h1>
          <p>
            {allItems.length} answers covering pricing, billing and VAT compliance, setup, offline use and
            support. If your question is not here, ask us directly — we would rather answer it before you
            buy than after.
          </p>
          <div className="actions">
            <Link className="gold-btn" href="/contact/">Ask a question <span>→</span></Link>
            <Link className="outline-btn" href="/features/">See all features</Link>
          </div>
        </section>

        <nav className="faq-section" aria-label="FAQ sections" style={{ paddingBottom: 0 }}>
          <div className="eyebrow">JUMP TO</div>
          <div className="actions" style={{ marginTop: 14, flexWrap: 'wrap' }}>
            {GROUPS.map((g) => (
              <a key={g.id} className="outline-btn" href={`#${g.id}`}>{g.title}</a>
            ))}
          </div>
        </nav>

        {GROUPS.map((g) => (
          <section className="faq-section" id={g.id} key={g.id} aria-label={g.title}>
            <div className="eyebrow">FREQUENTLY ASKED QUESTIONS</div>
            <h2>{g.title}</h2>
            <p style={{ maxWidth: 640, marginTop: -8 }}>{g.intro}</p>
            <div className="faq-grid" style={{ marginTop: 26 }}>
              {g.items.map((f) => (
                <div className="faq-item" key={f.q}>
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        ))}

        <section className="hw-cross">
          <div>
            <div className="eyebrow">STILL UNSURE?</div>
            <h2>Ask us directly</h2>
          </div>
          <div>
            <p>
              Questions about your own setup do not fit a FAQ. Tell us how you run today and we will answer
              specifically rather than generically.
            </p>
            <div className="actions">
              <Link className="gold-btn" href="/contact/">Talk to AR Technohub <span>→</span></Link>
              <Link className="outline-btn" href="/ird-approved-billing-software-nepal/">IRD billing guide</Link>
            </div>
          </div>
        </section>

        <section className="cta">
          <div>
            <span className="tag">AR TECHNOHUB · POKHARA</span>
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
