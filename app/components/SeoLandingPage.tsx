import Link from "next/link";
import Script from "next/script";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";

export type SeoSection = { title: string; body: string; items: string[] };
export type SeoFaq = { q: string; a: string };
export type SeoTable = { caption: string; head: string[]; rows: string[][] };

export default function SeoLandingPage({
  eyebrow, h1, intro, url, sections, links = [], table, faq = [],
}: {
  eyebrow: string;
  h1: string;
  intro: string;
  /** Absolute canonical URL of this page. Used for the breadcrumb schema. */
  url: string;
  sections: SeoSection[];
  links?: { href: string; label: string }[];
  /** Optional comparison table, rendered with a caption for screen readers. */
  table?: SeoTable;
  /** Optional FAQ block. Also emits FAQPage JSON-LD when present. */
  faq?: SeoFaq[];
}) {
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "MPOS Software", item: "https://mpossoftware.com.np/" },
      { "@type": "ListItem", position: 2, name: h1, item: url },
    ],
  };

  const faqLd =
    faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }
      : null;

  return (
    <>
      <Script
        id="seo-breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      {faqLd ? (
        <Script
          id="seo-faq-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      ) : null}
      <SiteHeader />
      <main>
        <section className="product-hero">
          <span className="tag">{eyebrow}</span>
          <h1>{h1}</h1>
          <p>{intro}</p>
          <div className="actions">
            <a
              className="wa-btn"
              href={`https://wa.me/9779869093168?text=${encodeURIComponent(`Hi MPOS, I'd like a demo — I came from your ${h1.toLowerCase()} page.`)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp <span>→</span>
            </a>
            <Link className="gold-btn" href="/contact/">Request a Demo <span>→</span></Link>
            <Link className="outline-btn" href="/products/">Explore MPOS</Link>
          </div>
        </section>
        <div className="trust-line">
          <span>✓ Trusted by restaurants, hotels, shops &amp; salons across Pokhara and Gandaki Province</span>
          <Link href="/customers/">See who runs on MPOS →</Link>
        </div>
        <section className="feature-section">
          <div className="detail-grid">
            {sections.map((section) => (
              <article key={section.title}>
                <span>✦</span>
                <h3>{section.title}</h3>
                <p>{section.body}</p>
                <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>
        {table ? (
          <section className="section seo-table-section">
            <div className="section-head"><h2>{table.caption}</h2></div>
            <div className="seo-table-wrap">
              <table className="seo-table">
                <thead>
                  <tr>{table.head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr>
                </thead>
                <tbody>
                  {table.rows.map((row) => (
                    <tr key={row[0]}>
                      <th scope="row">{row[0]}</th>
                      {row.slice(1).map((cell, i) => <td key={i}>{cell}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ) : null}
        <section className="workflow">
          <div>
            <span className="tag">CONNECTED BUSINESS SOFTWARE</span>
            <h2>One system for everyday operations.</h2>
            <p>MPOS connects billing, POS, inventory, reporting and workforce workflows so your team can work from connected business information.</p>
          </div>
          <div className="steps">
            {["Operations","Transactions","Inventory","Reports"].map((step, i) => (
              <div key={step}><b>0{i + 1}</b><strong>{step}</strong><p>Keep this part of the business connected with the rest of your MPOS workflow.</p></div>
            ))}
          </div>
        </section>
        {faq.length > 0 && (
          <section className="faq-section" aria-label="Frequently asked questions">
            <div className="eyebrow">FREQUENTLY ASKED QUESTIONS</div>
            <h2>Questions businesses ask</h2>
            <div className="faq-grid">
              {faq.map((f) => (
                <div className="faq-item" key={f.q}>
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}
        {links.length > 0 && <section className="section"><div className="section-head"><h2>Explore related MPOS solutions</h2></div><div className="actions">{links.map((link) => <Link key={link.href} className="outline-btn" href={link.href}>{link.label} →</Link>)}</div></section>}
        <section className="cta">
          <div><span className="tag">MPOS SOFTWARE</span><h2>See MPOS in action.</h2><p>Talk to MPOS Software about a demonstration and configuration for your business — English or Nepali, setup and training included.</p></div>
          <div className="actions">
            <a
              className="wa-btn"
              href={`https://wa.me/9779869093168?text=${encodeURIComponent(`Hi MPOS, I'd like a demo — I came from your ${h1.toLowerCase()} page.`)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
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
