import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

const URL_PATH = "https://mpossoftware.com.np/pos-software-nepal/";

export const metadata: Metadata = {
  title: "POS Software in Nepal | Point of Sale System | MPOS",
  description:
    "POS software in Nepal for shops, restaurants and hotels: IRD/VAT billing, offline POS, eSewa & Khalti QR, inventory and reports. MPOS from Rs 25,000 first year.",
  keywords: [
    "pos software nepal",
    "point of sale software nepal",
    "pos system nepal",
    "pos software price in nepal",
    "pos machine price in nepal",
    "restaurant pos software nepal",
    "retail pos software nepal",
    "billing pos nepal",
    "पीओएस सफ्टवेयर",
  ],
  alternates: { canonical: "/pos-software-nepal/" },
  openGraph: {
    type: "website",
    url: URL_PATH,
    title: "POS Software in Nepal | Point of Sale System | MPOS",
    description:
      "POS software in Nepal for shops, restaurants and hotels: IRD/VAT billing, offline POS, eSewa & Khalti QR, inventory and reports. MPOS from Rs 25,000 first year.",
  },
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "MPOS Software", item: "https://mpossoftware.com.np/" },
    { "@type": "ListItem", position: 2, name: "POS Software in Nepal", item: URL_PATH },
  ],
};

/* FAQs mirror the questions buyers actually type (see seo/questions.json);
   same answers are used for the FAQPage schema and the visible section. */
const faqs = [
  {
    q: "What is a POS system in Nepal?",
    a: "A POS (point of sale) system is where the transaction happens: your staff pick the items, apply the price or discount, take the payment and print the receipt. The same transaction then updates stock, records the customer and feeds your sales report. In Nepal a POS must also produce VAT-compliant bills with your PAN, sequential bill numbers and the formats the Inland Revenue Department expects.",
  },
  {
    q: "What is the best POS software in Nepal?",
    a: "There is no single best system for every business. Compare POS software against your daily workflow, how it behaves when the internet drops, and how fast you can get local support. MPOS from MPOS Software in Pokhara can be demonstrated against your own billing flow.",
  },
  {
    q: "How much does POS software cost in Nepal?",
    a: "MPOS Full Module is Rs 25,000 for the first year and Rs 15,000 per year after that; Full + E-commerce is Rs 40,000 first year and Rs 20,000 per year after. The price depends on the modules you need, the number of terminals and users, deployment method, hardware, training and annual support — ask for a written quotation that separates one-time and recurring costs. Hardware is quoted separately.",
  },
  {
    q: "Does POS software work without internet in Nepal?",
    a: "Connectivity in Nepal can be unreliable, so offline or local-network billing is a question to ask every vendor. MPOS runs on your own server and local network, so billing and kitchen printing continue when the internet drops, and data syncs once the connection returns. Confirm the exact setup for your business during the demo.",
  },
  {
    q: "Can POS software handle VAT and IRD billing in Nepal?",
    a: "Yes, if it is configured for Nepali billing. Check that the system supports your PAN and VAT details, configurable bill formats and consistent bill numbering, and confirm the current requirements with your accountant.",
  },
  {
    q: "Which businesses use POS software in Nepal?",
    a: "Retail shops, grocery and department stores, pharmacies, bakeries, cafés, restaurants, hotels, lodges, spas, salons and banquets all run on POS software in Nepal — anywhere items are sold, billed or booked. MPOS is used by restaurants, hotels, spas, salons, banquets and payroll-driven businesses across Nepal, with modules that share one set of billing, inventory and reporting data.",
  },
  {
    q: "Can I just use a free POS app instead?",
    a: "Free apps cover basic billing on a single phone, and they are fine for trying out the concept. They rarely handle Nepali VAT bill formats and numbering, restaurant workflows like table and KOT management, multi-counter stock, or offline operation on your own network — and when something breaks there is no local office to call. Most businesses outgrow a free app within a few months of real trade.",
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

const mustHandle = [
  {
    title: "IRD & VAT billing",
    body: "Bills carry your PAN and VAT, sequential numbering and the formats your accountant expects — including CBMS requirements where they apply.",
    href: "/ird-approved-billing-software-nepal/",
    label: "IRD approved billing",
  },
  {
    title: "Offline on your network",
    body: "Billing runs on your own server and local network, so a dead internet line does not stop orders, kitchen printing or receipts.",
    href: "/features/billing-payments/",
    label: "Billing & payments",
  },
  {
    title: "QR and wallet payments",
    body: "eSewa, Khalti and Connect IPS QR payments sit alongside cash and card, reconciled against the same bill instead of a separate notebook.",
    href: "/features/billing-payments/",
    label: "How payments fit in",
  },
  {
    title: "Stock that follows the sale",
    body: "Every billed item reduces stock automatically, with purchases, suppliers, low-stock alerts and recipe-based usage for food businesses.",
    href: "/inventory-management-software/",
    label: "Inventory management",
  },
  {
    title: "Reports you can act on",
    body: "Daily sales, item movement, staff performance and VAT summaries — readable on your phone at the end of the day, not just on the counter PC.",
    href: "/features/sales-reports/",
    label: "Sales reports",
  },
  {
    title: "Training and support in Nepali",
    body: "Installation, printer configuration and staff training happen at your premises in English or Nepali, with support afterwards from our Pokhara office.",
    href: "/about/",
    label: "About MPOS Software",
  },
];

const checklist = [
  "Watch a demo on your own item list, not a sample dataset — the workflow has to match how your counter already runs.",
  "Ask what happens when the internet drops, and test it during the demo rather than taking the answer on faith.",
  "Confirm VAT and IRD behaviour now: bill formats, numbering, PAN printing and how updates reach you when rules change.",
  "Get a written quotation that separates one-time licence cost, annual renewal, hardware and training — no surprises later.",
  "Find out who answers the phone, where they are based, and how long a printer or terminal fault takes to resolve.",
  "Check that your data can be exported — sales, stock and customer records belong to you.",
];

const hardware = [
  { name: "POS terminals & computers", href: "/hardware/pc/" },
  { name: "Thermal receipt printers", href: "/hardware/thermal-printer/" },
  { name: "Thermal paper rolls", href: "/hardware/thermal-rolls/" },
  { name: "Scanners, drawers & peripherals", href: "/hardware/peripherals/" },
];

export default function PosSoftwareNepalPage() {
  return (
    <>
      <script type="application/ld+json" suppressHydrationWarning>
        {JSON.stringify(breadcrumbLd)}
      </script>
      <script type="application/ld+json" suppressHydrationWarning>
        {JSON.stringify(faqLd)}
      </script>
      <SiteHeader />
      <main>
        <section className="product-hero">
          <span className="tag">POS SOFTWARE IN NEPAL</span>
          <h1>POS Software in Nepal for Shops, Restaurants and Hotels</h1>
          <p>
            MPOS is point-of-sale software built in Nepal: billing with VAT and PAN,
            offline operation on your own network, eSewa and Khalti QR payments,
            inventory and daily reports — installed and supported from Pokhara for
            businesses across Nepal.
          </p>
          <div className="actions">
            <Link className="gold-btn" href="/contact/">Request a Demo <span>→</span></Link>
            <Link className="outline-btn" href="/pricing/">See pricing</Link>
          </div>
        </section>

        <section className="section">
          <div className="section-head">
            <div>
              <div className="eyebrow">THE BASICS</div>
              <h2>
                What POS software
                <br />
                <em>in Nepal actually does.</em>
              </h2>
            </div>
            <p>
              A POS system is where the transaction happens: staff pick the items,
              the price and discount are applied, payment is taken and the receipt
              prints. Behind that single moment, good POS software in Nepal also
              reduces stock, records the customer, applies your VAT rules and
              produces the sales report you close the day with. The same system
              looks different by industry — a <Link href="/restaurant-pos-software/">restaurant POS</Link>{" "}
              is built around tables, orders and kitchen tickets, while a retail POS
              is built around barcodes, batches and multi-counter billing. Both are
              <Link href="/billing-software-nepal/"> billing software</Link> at heart;
              the difference is which workflow sits on top.
            </p>
          </div>
        </section>

        <section className="feature-section">
          <div className="section-head">
            <div>
              <div className="eyebrow">WHAT IT MUST HANDLE</div>
              <h2>
                Nepali conditions,
                <br />
                <em>not generic features.</em>
              </h2>
            </div>
          </div>
          <div className="detail-grid">
            {mustHandle.map((m) => (
              <article key={m.title}>
                <span>✦</span>
                <h3>{m.title}</h3>
                <p>{m.body}</p>
                <Link className="text-btn" href={m.href}>{m.label} →</Link>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-head">
            <div>
              <div className="eyebrow">POS SOFTWARE PRICE IN NEPAL</div>
              <h2>
                Clear prices,
                <br />
                <em>published up front.</em>
              </h2>
            </div>
            <p>
              Most vendors quote only after three calls. These are MPOS&apos;s
              published prices — the same ones on our{" "}
              <Link href="/pricing/">pricing page</Link> — with hardware quoted
              separately once we know how many counters you run. The licence covers
              the software; installation, printer setup and staff training are part
              of the handover.
            </p>
          </div>
          <div className="seo-table-section">
            <div className="seo-table-wrap">
              <table className="seo-table">
                <caption className="visually-hidden">MPOS software pricing in Nepal</caption>
                <thead>
                  <tr>
                    <th scope="col">Package</th>
                    <th scope="col">First year</th>
                    <th scope="col">Renewal</th>
                    <th scope="col">What it covers</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">MPOS Full Module</th>
                    <td>Rs 25,000</td>
                    <td>Rs 15,000 / year</td>
                    <td>Billing, orders &amp; KOT, inventory, accounts &amp; VAT reporting, sales reports, payroll and attendance, multi-counter controls</td>
                  </tr>
                  <tr>
                    <th scope="row">Full + E-commerce</th>
                    <td>Rs 40,000</td>
                    <td>Rs 20,000 / year</td>
                    <td>Everything in Full Module plus an online store connected to the same stock and billing data</td>
                  </tr>
                  <tr>
                    <th scope="row">Hardware</th>
                    <td colSpan={3}>Quoted separately — POS terminals, thermal receipt and kitchen printers, paper rolls, scanners and cash drawers, specified and tested with MPOS before handover</td>
                  </tr>
                  <tr>
                    <th scope="row">Standalone HR &amp; Payroll</th>
                    <td colSpan={3}>Priced on requirement for businesses that only need payroll, attendance and leave</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p style={{ maxWidth: 720, marginTop: 22 }}>
            How many terminals, which modules, local or cloud deployment, hardware
            and training all move the final number — our{" "}
            <Link href="/blog/restaurant-billing-software-price-nepal/">
              restaurant software price guide
            </Link>{" "}
            walks through each cost line so you can compare any quotation, ours or
            anyone else&apos;s, line by line.
          </p>
        </section>

        <section className="hw-cross">
          <div>
            <div className="eyebrow">POS MACHINE &amp; HARDWARE</div>
            <h2>
              The machine side
              <br />
              <em>of a POS setup.</em>
            </h2>
            <p>
              A working counter needs more than software: a terminal or computer, a
              thermal receipt printer — and for food businesses a kitchen printer —
              a barcode scanner, a cash drawer and a steady supply of paper rolls.
              Hardware is quoted rather than fixed-priced because a two-counter
              grocery and a five-table café need different configurations. We supply
              it all, so the printers, rolls and software are specified together,
              installed together and supported by one team.
            </p>
            <div className="actions">
              <Link className="gold-btn" href="/hardware/">See hardware we supply <span>→</span></Link>
              <Link className="outline-btn" href="/blog/thermal-printer-price-nepal/">Thermal printer prices</Link>
            </div>
          </div>
          <div className="module-list">
            <b>EVERY PART OF THE COUNTER</b>
            <ul>
              {hardware.map((h) => (
                <li key={h.href}>
                  <Link href={h.href}>{h.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section">
          <div className="section-head">
            <div>
              <div className="eyebrow">CHOOSING WELL</div>
              <h2>
                How to pick the
                <br />
                <em>best POS software in Nepal.</em>
              </h2>
            </div>
            <p>
              Feature lists look similar across vendors; the difference shows up in
              week three, when a printer jams at dinner rush or the internet drops
              mid-bill. This is the checklist we would use ourselves — and the one
              our own customers used before they called us.
            </p>
          </div>
          <div className="intro">
            <div className="module-list">
              <b>THE BUYER CHECKLIST</b>
              <ul>
                {checklist.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            <div className="module-list">
              <b>GO DEEPER BEFORE YOU BUY</b>
              <ul>
                <li><Link href="/blog/best-pos-software-nepal/">Best POS software in Nepal — 2026 buyer guide</Link></li>
                <li><Link href="/blog/restaurant-billing-software-price-nepal/">Restaurant software pricing, line by line</Link></li>
                <li><Link href="/blog/cafe-pos-software-nepal/">POS for cafés in Nepal</Link></li>
                <li><Link href="/blog/how-to-set-up-pos-system/">How to set up a POS in a restaurant</Link></li>
                <li><Link href="/ird-approved-billing-software-nepal/">What IRD-approved billing requires</Link></li>
              </ul>
            </div>
          </div>
        </section>

        <section className="workflow">
          <div>
            <span className="tag">MPOS IN ONE SYSTEM</span>
            <h2>One suite, every counter.</h2>
            <p>
              MPOS covers restaurant, hotel, spa and salon, banquet, retail and HR
              operations on one platform — billing, orders, inventory, payroll and
              reports share the same data instead of living in separate files.
              Deployed on your own server or in the cloud at the same price, with
              bilingual training and support from our Pokhara office.
            </p>
            <div className="actions" style={{ marginTop: 24 }}>
              <Link className="gold-btn" href="/products/">Explore MPOS products <span>→</span></Link>
              <Link className="outline-btn" href="/features/order-management/">See order management</Link>
              <Link className="outline-btn" href="/features/kot-kitchen/">KOT &amp; kitchen display</Link>
            </div>
          </div>
          <div className="steps">
            {[
              ["01", "Tell us how you bill today", "Your item list, your counters, your current pain points — on a call or at your shop."],
              ["02", "See it on your own data", "We bill a real order on your menu or item list and configure a printer during the demo."],
              ["03", "Install and train", "Server setup, printer configuration and staff training on site, in English or Nepali."],
              ["04", "Supported afterwards", "Updates, backups and troubleshooting from the same Pokhara team that installed it."],
            ].map(([n, t, b]) => (
              <div key={n}>
                <b>{n}</b>
                <strong>{t}</strong>
                <p>{b}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="faq-section" aria-label="POS software Nepal questions">
          <div className="eyebrow">FREQUENTLY ASKED QUESTIONS</div>
          <h2>Questions buyers ask</h2>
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
              See POS software in Nepal
              <br />
              <em>running on your data.</em>
            </h2>
            <p>
              Bring your item list. We will bill a real order on it, configure a
              printer and show you the reports afterwards — no generic sample
              dataset.
            </p>
          </div>
          <Link className="gold-btn" href="/contact/">Request a Demo <span>→</span></Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
