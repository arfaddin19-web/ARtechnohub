import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

const URL_PATH = "https://mpossoftware.com.np/billing-software-nepal/";

export const metadata: Metadata = {
  title: "Billing Software in Nepal | VAT & IRD Billing | MPOS",
  description:
    "Billing software in Nepal for restaurants, shops and hotels: VAT/PAN bills, IRD-compliant numbering, offline billing, eSewa & Khalti QR. MPOS from Rs 25,000 first year.",
  keywords: [
    "billing software nepal",
    "ird billing software nepal",
    "restaurant billing software nepal",
    "e billing software nepal",
    "online billing software in nepal",
    "nepali billing software",
    "billing software price in nepal",
    "free billing software in nepal",
    "best billing software in nepal",
    "bill software nepal",
    "hisab software nepal",
    "बिलिङ सफ्टवेयर",
  ],
  alternates: { canonical: "/billing-software-nepal/" },
  openGraph: {
    type: "website",
    url: URL_PATH,
    title: "Billing Software in Nepal | VAT & IRD Billing | MPOS",
    description:
      "Billing software in Nepal for restaurants, shops and hotels: VAT/PAN bills, IRD-compliant numbering, offline billing, eSewa & Khalti QR. MPOS from Rs 25,000 first year.",
  },
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "MPOS Software", item: "https://mpossoftware.com.np/" },
    { "@type": "ListItem", position: 2, name: "Billing Software in Nepal", item: URL_PATH },
  ],
};

/* FAQs mirror the questions buyers actually type (see seo/questions.json and
   the Google Autocomplete demand for "billing software nepal" — 10 variants
   incl. ird, restaurant, price, free, online, e-billing, nepali). Same answers
   feed the FAQPage schema and the visible section. */
const faqs = [
  {
    q: "What is billing software?",
    a: "Billing software creates customer bills, keeps a consistent bill sequence, calculates tax and stores every transaction so sales records can be reported without manual rewriting. In Nepal it must also carry your PAN and VAT details and issue bills in the format the Inland Revenue Department expects.",
  },
  {
    q: "Which is the best billing software in Nepal?",
    a: "There is no single best system for every business. Compare candidates against a normal day at your counter: billing speed at peak, behaviour when the internet drops, VAT and IRD handling, and who answers when a printer fails on a Saturday night. MPOS from MPOS Software in Pokhara can be demonstrated on your own item list.",
  },
  {
    q: "Do I need IRD approved billing software in Nepal?",
    a: "Businesses registered for VAT need billing that meets Inland Revenue Department requirements, including correct bill formats and sequential numbering — and applications on the IRD register are the ones allowed to issue computerised VAT invoices. Confirm what applies to your registration with your accountant, and ask any vendor for their enlistment reference.",
  },
  {
    q: "Is billing software a one-time purchase or a subscription?",
    a: "Both models exist in Nepal. Many systems are a one-time licence plus an annual support charge, while cloud products charge per user or terminal. MPOS publishes its prices: Full Module is Rs 25,000 for the first year and Rs 15,000 per year after that; Full + E-commerce is Rs 40,000 first year and Rs 20,000 per year after. Compare total cost over a few years rather than the headline price.",
  },
  {
    q: "Is there free billing software in Nepal?",
    a: "Free apps cover basic billing on a single phone and are fine for trying the concept. They rarely handle Nepali VAT bill formats and numbering, multi-counter stock, restaurant workflows like KOT, or offline operation on your own network — and when something breaks there is no local office to call. Most businesses outgrow a free app within a few months of real trade.",
  },
  {
    q: "Can billing software work without internet in Nepal?",
    a: "It should. MPOS runs on your own server and local network, so billing and kitchen printing continue when the internet drops, and data syncs once the connection returns. Test this during the demo rather than taking the answer on faith — connectivity in Nepal makes it a daily question, not an edge case.",
  },
  {
    q: "Can MPOS bill in Nepali and handle multiple payment methods?",
    a: "MPOS supports configurable bill formats with business details such as PAN and VAT, plus discounts, multiple payment methods including eSewa, Khalti and Connect IPS QR, and sales reporting. MPOS Software can show the exact billing flow during a demo.",
  },
  {
    q: "What is e-billing or online billing software in Nepal?",
    a: "E-billing generally means bills are created digitally rather than in a manual book, and — where your business is in scope — submitted electronically to the IRD's Central Billing Monitoring System (CBMS). Online billing also lets you check sales and outstanding bills from another device. Ask any vendor how their system handles CBMS submission before you buy.",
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
    title: "VAT & IRD-compliant bills",
    body: "Bills carry your PAN and VAT, sequential numbering without gaps and the formats your accountant expects — including CBMS requirements where they apply.",
    href: "/ird-approved-billing-software-nepal/",
    label: "IRD approved billing guide",
  },
  {
    title: "Billing that continues offline",
    body: "Billing runs on your own server and local network, so a dead internet line does not stop orders, kitchen printing or receipts — the question to ask every vendor in Nepal.",
    href: "/features/billing-payments/",
    label: "Billing & payments",
  },
  {
    title: "Cash, card and QR wallets",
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

const businesses = [
  {
    title: "Restaurants, cafés & bars",
    body: "Table and counter orders, KOT to the kitchen, split bills, discounts and QR payments — billing wired to the menu instead of a separate notebook.",
    href: "/restaurant-pos-software/",
    label: "Restaurant POS",
  },
  {
    title: "Retail, grocery & general stores",
    body: "Barcode lookup, weight and quantity items, batch and expiry handling, and fast counter billing with returns and stock adjustments.",
    href: "/retail-billing-software-nepal/",
    label: "Retail billing software",
  },
  {
    title: "Hotels, lodges & salons",
    body: "Room-charge and service billing, package pricing and staff performance — the same bill sequence and reporting rules as every other counter.",
    href: "/hotel-pos-software/",
    label: "Hotel POS",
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

export default function BillingSoftwareNepalPage() {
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
          <span className="tag">BILLING SOFTWARE IN NEPAL</span>
          <h1>Billing Software in Nepal for Shops, Restaurants and Hotels</h1>
          <p>
            MPOS is billing software built in Nepal: VAT and PAN bills with
            sequential numbering, offline billing on your own network, eSewa and
            Khalti QR payments, inventory and daily reports — installed and
            supported from Pokhara for businesses across Nepal.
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
                What billing software
                <br />
                <em>in Nepal actually does.</em>
              </h2>
            </div>
            <p>
              Billing software takes the place of the manual bill book: staff enter
              the items, the price and discount are applied, payment is taken and
              the receipt prints — while the transaction is recorded once instead of
              rewritten twice. In Nepal the same system has to carry your PAN and
              VAT details, issue bills in a consistent sequence, and produce the
              summaries your accountant reconciles against IRD requirements. That
              combination is why a generic invoicing app rarely survives a real
              counter here, and why most shops, restaurants and hotels end up
              comparing systems like{" "}
              <Link href="/pos-software-nepal/">POS software</Link> rather than
              simple bill generators.
            </p>
          </div>
        </section>

        <section className="feature-section">
          <div className="section-head">
            <div>
              <div className="eyebrow">WHAT IT MUST HANDLE</div>
              <h2>
                Nepali billing rules,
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
              <div className="eyebrow">BILLING SOFTWARE PRICE IN NEPAL</div>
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
                <caption className="visually-hidden">MPOS billing software pricing in Nepal</caption>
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

        <section className="feature-section">
          <div className="section-head">
            <div>
              <div className="eyebrow">WHO USES IT</div>
              <h2>
                One bill sequence,
                <br />
                <em>every kind of counter.</em>
              </h2>
            </div>
            <p>
              The billing rules are the same whoever issues the bill — what changes
              is the workflow sitting on top of them. These are the three most
              common setups we install.
            </p>
          </div>
          <div className="detail-grid">
            {businesses.map((b) => (
              <article key={b.title}>
                <span>✦</span>
                <h3>{b.title}</h3>
                <p>{b.body}</p>
                <Link className="text-btn" href={b.href}>{b.label} →</Link>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-head">
            <div>
              <div className="eyebrow">CHOOSING WELL</div>
              <h2>
                How to pick the
                <br />
                <em>best billing software in Nepal.</em>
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
                <li><Link href="/ird-approved-billing-software-nepal/">What IRD-approved billing requires</Link></li>
                <li><Link href="/blog/cbms-billing-nepal/">CBMS billing explained</Link></li>
                <li><Link href="/blog/vat-billing-nepal-restaurants/">VAT &amp; bill numbering for restaurants</Link></li>
                <li><Link href="/blog/best-pos-software-nepal/">Best POS software in Nepal — 2026 buyer guide</Link></li>
                <li><Link href="/pos-software-nepal/">POS software in Nepal</Link></li>
              </ul>
            </div>
          </div>
        </section>

        <section className="faq-section" aria-label="Billing software Nepal questions">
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
              See billing software in Nepal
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
