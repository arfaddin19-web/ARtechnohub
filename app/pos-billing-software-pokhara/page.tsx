import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { waLink, PHONE_HREF, PHONE_LABEL } from "../components/VerticalLanding";

const URL_PATH = "https://mpossoftware.com.np/pos-billing-software-pokhara/";

export const metadata: Metadata = {
  title: "POS & Billing Software in Pokhara | MPOS",
  description:
    "POS and billing software for every business in Pokhara — restaurants, hotels, shops, pharmacies, spas and trekking agencies. On-site setup, training and support from Indramarga, Pokhara.",
  keywords: [
    "pos software pokhara",
    "billing software pokhara",
    "pos system pokhara",
    "restaurant pos pokhara",
    "shop billing software pokhara",
    "pos machine pokhara",
  ],
  alternates: { canonical: "/pos-billing-software-pokhara/" },
  openGraph: {
    type: "website",
    url: URL_PATH,
    title: "POS & Billing Software in Pokhara | MPOS",
    description:
      "POS and billing software for every business in Pokhara — restaurants, hotels, shops, pharmacies, spas and trekking agencies. On-site setup, training and support from Indramarga, Pokhara.",
  },
};

/* One page per vertical, as the campaign plan requires: every group gets a
   matched landing page instead of dumping ad traffic on the homepage. */
const verticals = [
  {
    title: "Restaurants, cafés & bars",
    body: "Table and counter orders, KOT to the kitchen, menu engineering, inventory and daily sales reports.",
    href: "/restaurant-pos-software/",
    label: "Restaurant POS",
  },
  {
    title: "Hotels & lodges",
    body: "Reservations with deposits, front desk, guest folios, housekeeping and outlet billing on one system.",
    href: "/hotel-management-software/",
    label: "Hotel software",
  },
  {
    title: "Retail shops & supermarkets",
    body: "Barcode billing, stock alerts, multi-counter control and profit reports you can read on your phone.",
    href: "/retail-billing-software-nepal/",
    label: "Retail billing software",
  },
  {
    title: "Pharmacies & medical shops",
    body: "Batch and expiry tracking on every strip, supplier records and low-stock alerts.",
    href: "/pharmacy-software-nepal/",
    label: "Pharmacy software",
  },
  {
    title: "Trekking agencies & tour operators",
    body: "Reservations, advance payments, traveller records and VAT invoices for corporate clients.",
    href: "/booking-software-nepal/",
    label: "Booking software",
  },
  {
    title: "Spas, salons & parlours",
    body: "Appointments and walk-ins, therapist assignment, packages and customer history.",
    href: "/spa-salon-software/",
    label: "Spa & salon software",
  },
  {
    title: "Banquets & event venues",
    body: "Hall bookings, quotations, advance payments, packages and event-day operations.",
    href: "/banquet-management-software/",
    label: "Banquet software",
  },
  {
    title: "Shops needing pure billing",
    body: "VAT-compliant billing, sequential bill numbers and reports your accountant can use — for any counter.",
    href: "/billing-software-nepal/",
    label: "Billing software",
  },
  {
    title: "Payroll & attendance",
    body: "Employee records, shifts, leave, salary structure and payslips — standalone or inside MPOS.",
    href: "/payroll-software-nepal/",
    label: "Payroll software",
  },
  {
    title: "Hardware for the counter",
    body: "POS terminals, thermal receipt and kitchen printers, scanners and paper rolls — supplied and tested with the software.",
    href: "/hardware/",
    label: "Hardware",
  },
];

const areas = [
  "Lakeside",
  "Mahendrapul",
  "New Road",
  "Chipledhunga",
  "Prithvi Chowk",
  "Srijana Chowk",
  "Indramarga",
  "Baidam",
  "Damside",
  "Ghorepani Road",
];

const faqs = [
  {
    q: "Which areas of Pokhara do you cover?",
    a: "We work across Pokhara — Lakeside, Mahendrapul, New Road, Chipledhunga, Prithvi Chowk, Srijana Chowk, Indramarga, Baidam and surrounding areas — with on-site installation and training at your premises, plus remote support for businesses around Gandaki Province.",
  },
  {
    q: "Do you install and train on site in Pokhara?",
    a: "Yes. We install the server, connect your printers and terminals, and train your staff at your counter in English or Nepali. Our office is at Indramarga-10, Pokhara 33700, open daily 8am to 10pm.",
  },
  {
    q: "Do you supply the hardware as well as the software?",
    a: "Yes — POS terminals and computers, thermal receipt and kitchen printers, barcode scanners, cash drawers and paper rolls, specified and tested together with MPOS before handover, so one team is accountable for the whole setup.",
  },
  {
    q: "How fast is support when something breaks?",
    a: "Because we are based in Pokhara, on-site response for hardware faults and setup issues is same-day or next-day for businesses in the city — not a ticket in another country's queue.",
  },
  {
    q: "Which businesses in Pokhara use MPOS?",
    a: "Restaurants, cafés, hotels, lodges, retail shops, pharmacies, spas, salons, banquet venues, trekking agencies and payroll-driven businesses across Pokhara and Gandaki Province.",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "MPOS Software", item: "https://mpossoftware.com.np/" },
    { "@type": "ListItem", position: 2, name: "POS & Billing Software in Pokhara", item: URL_PATH },
  ],
};

const wa = waLink("Hi MPOS, I'd like a POS demo for my business in Pokhara.");

export default function Page() {
  return (
    <>
      <script type="application/ld+json" suppressHydrationWarning>
        {JSON.stringify(faqLd)}
      </script>
      <script type="application/ld+json" suppressHydrationWarning>
        {JSON.stringify(breadcrumbLd)}
      </script>
      <SiteHeader />
      <main>
        <section className="product-hero">
          <span className="tag">POKHARA · GANDAKI PROVINCE</span>
          <h1>POS &amp; Billing Software in Pokhara</h1>
          <p>
            MPOS is built, installed and supported in Pokhara — one system for
            billing, orders, stock, VAT and reports, configured for how your
            counter actually runs. On-site setup and bilingual training from our
            Indramarga office, with support afterwards from the same team.
          </p>
          <div className="actions">
            <a className="wa-btn" href={wa} target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp <span>→</span>
            </a>
            <a className="outline-btn" href={PHONE_HREF}>Call {PHONE_LABEL}</a>
            <Link className="gold-btn" href="/contact/">Request a Demo <span>→</span></Link>
          </div>
        </section>

        <div className="trust-line">
          <span>✓ Trusted by restaurants, hotels, shops &amp; salons across Pokhara and Gandaki Province</span>
          <Link href="/customers/">See who runs on MPOS →</Link>
        </div>

        {/* Verticals — every keyword group points at its own page */}
        <section className="feature-section">
          <div className="section-head">
            <div>
              <div className="eyebrow">FIND YOUR VERTICAL</div>
              <h2>
                Software for your
                <br />
                <em>kind of business.</em>
              </h2>
            </div>
            <p>
              Each vertical has its own page with the features, screenshots and
              answers that matter for that operation — pick yours and see the
              system working on a real workflow.
            </p>
          </div>
          <div className="detail-grid">
            {verticals.map((v) => (
              <article key={v.href}>
                <span>◈</span>
                <h3>{v.title}</h3>
                <p>{v.body}</p>
                <Link className="text-btn" href={v.href}>{v.label} →</Link>
              </article>
            ))}
          </div>
        </section>

        {/* Local proof */}
        <section className="intro section">
          <div>
            <div className="eyebrow">LOCAL, NOT REMOTE</div>
            <h2>One team for software, hardware and training.</h2>
            <p>
              Buying POS in Pokhara from a vendor two timezones away means waiting
              when a printer fails at dinner rush. MPOS is different: we supply
              the terminals and printers, install the software, train your staff
              on site in English or Nepali, and answer when you call — from
              Indramarga-10, Pokhara. The same system runs on your own network, so
              billing keeps going when the internet does not.
            </p>
            <div className="actions" style={{ marginTop: 20 }}>
              <Link className="gold-btn" href="/about/">About MPOS Software <span>→</span></Link>
              <Link className="outline-btn" href="/pricing/">See pricing</Link>
            </div>
          </div>
          <div className="module-list">
            <b>AREAS WE SERVE IN POKHARA</b>
            <ul>
              {areas.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="faq-section" aria-label="Pokhara POS questions">
          <div className="eyebrow">ASKING A LOCAL VENDOR</div>
          <h2>Questions Pokhara businesses ask</h2>
          <div className="faq-grid" style={{ marginTop: 26 }}>
            {faqs.map((f) => (
              <div className="faq-item" key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="cta">
          <div>
            <span className="tag">READY WHEN YOU ARE</span>
            <h2>
              See it working
              <br />
              <em>on your own counter.</em>
            </h2>
            <p>
              Bring your item list. We will bill a real order on it, configure a
              printer and show you the reports — in English or Nepali, at your
              premises in Pokhara.
            </p>
          </div>
          <div className="actions">
            <a className="wa-btn" href={wa} target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp <span>→</span>
            </a>
            <Link className="gold-btn" href="/contact/">Request a Demo <span>→</span></Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
