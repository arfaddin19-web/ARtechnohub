import Link from "next/link";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";

/* WhatsApp click-to-chat — same destination as MobileCta, with a
   page-specific opener so the business knows which page the lead came from. */
export function waLink(message: string) {
  return `https://wa.me/9779869093168?text=${encodeURIComponent(message)}`;
}

export const PHONE_HREF = "tel:+9779869093168";
export const PHONE_LABEL = "+977 9869093168";
/* Qualitative trust line — no invented numbers; swap for a real figure the
   day one exists (see the landing-page checklist). */
export const TRUST_LINE =
  "Trusted by restaurants, hotels, shops & salons across Pokhara and Gandaki Province";

type Feature = { title: string; body: string };
type Shot = { src: string; alt: string; cap: string };
type Who = { name: string; note: string };
type Faq = { q: string; a: string };

export default function VerticalLanding({
  eyebrow,
  h1,
  sub,
  url,
  features,
  shots,
  whoFor,
  pricing,
  faq,
  links,
  waMessage,
}: {
  eyebrow: string;
  h1: string;
  sub: string;
  /** Absolute canonical URL of this page (breadcrumb schema). */
  url: string;
  features: Feature[];
  shots: Shot[];
  whoFor: Who[];
  /** Pricing paragraph — keep the published figure identical to /pricing/. */
  pricing: string;
  faq: Faq[];
  links: { href: string; label: string }[];
  waMessage: string;
}) {
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "MPOS Software", item: "https://mpossoftware.com.np/" },
      { "@type": "ListItem", position: 2, name: h1, item: url },
    ],
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const wa = waLink(waMessage);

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
        {/* 1. Hero — one clear action pair: WhatsApp first, phone second */}
        <section className="product-hero">
          <span className="tag">{eyebrow}</span>
          <h1>{h1}</h1>
          <p>{sub}</p>
          <div className="actions">
            <a className="wa-btn" href={wa} target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp <span>→</span>
            </a>
            <a className="outline-btn" href={PHONE_HREF}>Call {PHONE_LABEL}</a>
          </div>
        </section>

        {/* 2. Trust line */}
        <div className="trust-line" aria-hidden="false">
          <span>✓ {TRUST_LINE}</span>
          <Link href="/customers/">See who runs on MPOS →</Link>
        </div>

        {/* 3. Features — six short bullets */}
        <section className="feature-section">
          <div className="section-head">
            <div>
              <div className="eyebrow">WHAT IT DOES</div>
              <h2>
                Everything the counter
                <br />
                <em>needs, in one system.</em>
              </h2>
            </div>
          </div>
          <div className="detail-grid">
            {features.map((f) => (
              <article key={f.title}>
                <span>✦</span>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 4. Real screens — Nepali buyers trust actual bills over feature lists */}
        <section className="showcase section">
          <div className="showcase-copy">
            <div className="eyebrow">REAL SCREENS</div>
            <h2>
              What it looks like
              <br />
              <em>in daily use.</em>
            </h2>
            <p>
              Screens from the live product — the same bills, tickets and reports
              your team would work with after installation.
            </p>
          </div>
          <div className="shot-grid">
            {shots.map((s) => (
              <figure key={s.src}>
                <div className="shot-win">
                  <div className="shot-bar"><i /><i /><i /><span>{s.cap}</span></div>
                  <img src={s.src} alt={s.alt} width={1400} height={875} loading="lazy" />
                </div>
                <figcaption className="shot-cap">{s.cap}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* 5. Who it is for */}
        <section className="section">
          <div className="section-head">
            <div>
              <div className="eyebrow">WHO IT IS FOR</div>
              <h2>
                Built for your
                <br />
                <em>kind of operation.</em>
              </h2>
            </div>
          </div>
          <div className="detail-grid">
            {whoFor.map((w) => (
              <article key={w.name}>
                <span>◈</span>
                <h3>{w.name}</h3>
                <p>{w.note}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 6. Pricing hint */}
        <section className="intro section">
          <div>
            <div className="eyebrow">PRICING</div>
            <h2>Clear prices, published up front.</h2>
            <p>{pricing}</p>
            <div className="actions" style={{ marginTop: 20 }}>
              <Link className="gold-btn" href="/pricing/">See full pricing <span>→</span></Link>
              <Link className="outline-btn" href="/contact/">Request a Demo</Link>
            </div>
          </div>
          <div className="module-list">
            <b>WHAT EVERY PACKAGE INCLUDES</b>
            <ul>
              <li>Installation and printer configuration on site</li>
              <li>Staff training in English or Nepali</li>
              <li>Billing, reports and stock on one system</li>
              <li>Support from our Pokhara office after handover</li>
            </ul>
          </div>
        </section>

        {/* 7. FAQ — also emitted as FAQPage schema above */}
        <section className="faq-section" aria-label="Frequently asked questions">
          <div className="eyebrow">QUESTIONS BUYERS ASK</div>
          <h2>Before you decide</h2>
          <div className="faq-grid" style={{ marginTop: 26 }}>
            {faq.map((f) => (
              <div className="faq-item" key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        {links.length > 0 && (
          <section className="section">
            <div className="section-head">
              <div>
                <div className="eyebrow">EXPLORE RELATED</div>
                <h2>Other MPOS solutions</h2>
              </div>
            </div>
            <div className="actions" style={{ flexWrap: "wrap" }}>
              {links.map((l) => (
                <Link key={l.href} className="outline-btn" href={l.href}>{l.label} →</Link>
              ))}
            </div>
          </section>
        )}

        {/* 8. Final CTA — WhatsApp + demo */}
        <section className="cta">
          <div>
            <span className="tag">READY WHEN YOU ARE</span>
            <h2>
              Book your free demo —
              <br />
              <em>we come to you in Pokhara.</em>
            </h2>
            <p>
              Show us how you run today and we will bill a real order on your own
              data. English or Nepali, setup and training included.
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
