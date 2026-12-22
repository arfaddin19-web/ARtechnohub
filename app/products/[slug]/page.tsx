import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';

// The catalogue moved to ../data so the index page, header, footer and
// homepage all read one list instead of keeping their own copy.
import { data, seo, ogMap } from '../data';

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const s = seo[slug];
    const name = data[slug]?.name ?? 'MPOS';
    if (!s) return { title: name };
    const title = s.title + ' | MPOS';
    return {
      title,
      description: s.description,
      keywords: s.keywords.split(', '),
      alternates: { canonical: '/products/' + slug },
      openGraph: { title, description: s.description, url: 'https://mpossoftware.com.np/products/' + slug, type: 'website', images: [{ url: 'https://mpossoftware.com.np/' + (ogMap[slug] || 'og-image.png'), width: 1200, height: 630, alt: title }] },
      twitter: { card: 'summary_large_image', title, description: s.description, images: ['https://mpossoftware.com.np/' + (ogMap[slug] || 'og-image.png')] },
    };
  });
}

export function generateStaticParams(){ return Object.keys(data).map(slug=>({slug})); }

export default async function ProductDetail({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params; const p=data[slug]; if(!p) notFound();
  return <>
    <SiteHeader/>
    <main>
      <script type="application/ld+json" suppressHydrationWarning>{JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: p.name,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Windows, Android, iOS, web browser",
        description: p.desc,
        url: "https://mpossoftware.com.np/products/" + slug,
        offers: { "@type": "Offer", url: "https://mpossoftware.com.np/contact/", availability: "https://schema.org/InStock", description: "Contact for pricing" },
        featureList: p.features.map((f: string[]) => f[1]),
        brand: { "@type": "Brand", name: "MPOS" },
        provider: { "@type": "Organization", name: "MPOS Software", url: "https://mpossoftware.com.np" },
        isPartOf: { "@type": "Organization", name: "MPOS Software", url: "https://mpossoftware.com.np" },
      })}</script>
      <section className="detail-hero"><div className="detail-copy"><div className="eyebrow">{p.tag}</div><h1>{p.title}</h1><p className="product-name">{p.name}</p><p>{p.desc}</p><div className="actions"><Link className="gold-btn" href="/contact">Request a Demo →</Link><Link className="outline-btn" href="/products">← All Products</Link></div></div><div className={p.shot?'detail-shot':'detail-image'} style={p.shot?undefined:{backgroundImage:`url(${p.image})`}}>{p.shot?<div className="shot-win"><div className="shot-bar"><i/><i/><i/><span>{p.shortName} &middot; {p.shotCap}</span></div><Image src={`/product/${p.shot}.webp`} alt={`${p.shortName} — ${p.shotCap}`} width={1400} height={875} priority/></div>:<span>MPOS • {p.name}</span>}</div></section>
      <script type="application/ld+json" suppressHydrationWarning>{JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://mpossoftware.com.np/" },
          { "@type": "ListItem", position: 2, name: "Products", item: "https://mpossoftware.com.np/products/" },
          { "@type": "ListItem", position: 3, name: p.name, item: "https://mpossoftware.com.np/products/" + slug },
        ],
      })}</script>
      {slug==='masterpos' && (
        <section className="hw-cross">
          <div>
            <div className="eyebrow">FOR RESTAURANTS IN POKHARA</div>
            <h2>Restaurant Management Software in Pokhara</h2>
          </div>
          <div>
            <p>Looking for restaurant management software in Pokhara? MPOS Software is based in Pokhara and works with restaurants across Lakeside, Mahendrapul, New Road, Chipledhunga, Prithvi Chowk and greater Gandaki Province.</p>
            <div className="actions">
              <Link className="gold-btn" href="/restaurant-management-software-pokhara/">Read the Pokhara guide <span>&rarr;</span></Link>
              <Link className="outline-btn" href="/contact">Request a Demo</Link>
            </div>
          </div>
        </section>
      )}
      <section className="feature-section"><div className="eyebrow">WHAT YOU GET</div><h2>Everything your team<br/><em>needs to work better.</em></h2><div className="detail-grid">{p.features.map((f:string[],i:number)=><article key={i}><span>{f[0]}</span><h3>{f[1]}</h3><p>{f[2]}</p></article>)}</div></section>
      <section className="workflow"><div><div className="eyebrow light">HOW IT WORKS</div><h2>Designed around<br/><em>your daily workflow.</em></h2><p>MPOS connects each step so your staff spend less time moving between screens and more time serving customers.</p></div><div className="steps">{p.steps.map((s:string[],i:number)=><div key={i}><b>{s[0]}</b><strong>{s[1]}</strong><p>{s[2]}</p></div>)}</div></section>
      {p.shots
        ? <section className="gallery"><div className="section-head"><div><div className="eyebrow">REAL SCREENS</div><h2>See {p.shortName}<br/><em>in action.</em></h2></div><Link href="/contact" className="gold-btn">Request a Demo →</Link></div><div className="gallery-grid">{(p.shots as string[][]).map(([src,cap])=><figure key={src}><div className="shot-win"><div className="shot-bar"><i/><i/><i/><span>{p.shortName}</span></div><Image src={`/product/${src}.webp`} alt={`${p.shortName} — ${cap}`} width={1400} height={875} loading="lazy"/></div><figcaption className="shot-cap">{cap}</figcaption></figure>)}</div></section>
        : <section className="feature-section showcase"><div className="showcase-copy"><div className="eyebrow">ONE CONNECTED PLATFORM</div><h2>From the first action to the final report.</h2><p>Every completed transaction becomes part of the same business record. Managers get visibility, staff get simpler screens and owners get reliable information for decisions.</p><Link className="gold-btn" href="/contact">See MPOS in Action →</Link></div><div className="module-list"><b>INCLUDED IN {p.shortName.toUpperCase()}</b><ul>{p.features.map((f:string[],i:number)=><li key={i}>{f[1]}</li>)}</ul></div></section>}
      <section className="hw-cross"><div><div className="eyebrow">HARDWARE TO RUN IT</div><h2>Need the terminals,<br/><em>printers and rolls too?</em></h2></div><div><p>MPOS Software supplies the hardware as well as the software &mdash; PCs and POS terminals, thermal printers, thermal paper rolls and POS peripherals &mdash; specified and installed together.</p><div className="actions"><Link className="gold-btn" href="/hardware">See Hardware <span>&rarr;</span></Link><Link className="outline-btn" href="/contact">Request a Quote</Link></div></div></section>
      <section className="detail-cta"><div><div className="eyebrow">READY TO GET STARTED?</div><h2>Let's build a better operation.</h2><p>Tell us about your business and we'll show you the workflow.</p></div><Link className="gold-btn" href="/contact">Request a Demo →</Link></section>
    </main>
    <SiteFooter/>
  </>
}
