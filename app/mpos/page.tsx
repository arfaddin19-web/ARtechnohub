import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

const HOME_TITLE = 'Restaurant Management Software & POS in Pokhara, Nepal | MPOS';
const HOME_DESC =
  'Restaurant management software and POS in Pokhara, Nepal, plus hotel, spa, banquet and HR software. MPOS connects orders, KOT, billing, inventory and payroll.';

export const metadata: Metadata = {
title: HOME_TITLE,
  description: HOME_DESC,
  keywords: ['restaurant management software Pokhara', 'restaurant POS software Pokhara', 'restaurant billing software Pokhara', 'restaurant management software Nepal', 'business management software Nepal', 'restaurant POS Nepal', 'hotel management software', 'spa salon software', 'banquet event software', 'HR payroll software', 'inventory management', 'billing software', 'restaurant software nepal', 'pos software nepal', 'billing software nepal', 'hotel software nepal', 'restaurant ko software', 'रेस्टुरेन्ट सफ्टवेयर', 'बिलिङ सफ्टवेयर', 'रेस्टुरेन्ट व्यवस्थापन सफ्टवेयर'],
  alternates: { canonical: '/mpos/' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://mpossoftware.com.np/mpos/',
    siteName: 'MPOS',
    title: HOME_TITLE,
    description: HOME_DESC,
    images: [{ url: 'https://mpossoftware.com.np/og-image.png', width: 1200, height: 630, alt: 'MPOS restaurant management software in Pokhara' }],
  },
  twitter: { card: 'summary_large_image', title: HOME_TITLE, description: HOME_DESC, images: ['https://mpossoftware.com.np/og-image.png'] },
};
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import Testimonials from '../components/Testimonials';
import PosDemo from '../components/PosDemo';
import { HARDWARE as hardware } from '../hardware/data';

const products = [
  { slug:'masterpos', name:'MPOS Restaurant Management Software', tag:'Restaurant Management', desc:'A complete restaurant operating system for orders, tables, KOT, billing, inventory, purchasing, accounting and staff.', image:'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=85',shot:'/product/pos-order.webp', features:['Table & order management','KOT / kitchen workflow','Fast billing & payments','Inventory & purchasing','Reports & accounting','Staff & payroll integration'] },
  { slug:'hotel', name:'MPOS Hotel Management Software', tag:'Hotel Management', desc:'Run your rooms, reservations, front office, billing and hotel operations from one connected platform.', image:'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=85', features:['Reservations & room status','Check-in / check-out','Guest profiles & folios','Housekeeping workflow','POS & billing','Reports & payroll integration'] },
  { slug:'spa', name:'MPOS Spa & Salon Management Software', tag:'Spa, Salon & Parlor', desc:'Manage appointments, walk-ins, therapists, rooms, services, packages, billing and customer history with ease.', image:'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1400&q=85', features:['Appointments & walk-ins','Therapist assignment','Room / bed management','Service & package sales','Customer history','Billing & payroll integration'] },
  { slug:'banquet', name:'MPOS Banquet & Event Management Software', tag:'Banquet & Events', desc:'Control event bookings, halls, packages, menus, billing and event operations without scattered spreadsheets.', image:'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1400&q=85', features:['Event & hall bookings','Packages & menus','Guest & client details','Event billing','Inventory & purchasing','Reports & payroll integration'] },
  { slug:'hr-payroll', name:'MPOS HR & Payroll Software', tag:'Standalone or Integrated', desc:'A flexible HR and payroll system that can run independently or plug directly into any MPOS business product.', image:'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1400&q=85',shot:'/product/payroll-run.webp', features:['Employee management','Attendance & shifts','Leave management','Payroll processing','Advances & deductions','Salary & HR reports'] },
];

const industries = [
  ['Restaurants','Fast ordering, table service, KOT and billing in one flow.','masterpos','https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1000&q=85'],
  ['Hotels','Connect front office, rooms, guest billing and operations.','hotel','https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1000&q=85'],
  ['Spas & Salons','Appointments, services, therapists and billing made simple.','spa','https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&w=1000&q=85'],
  ['Banquets & Events','Plan venues, packages, menus and event billing together.','banquet','https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1000&q=85'],
];

/* Restaurant-shaped questions behind the GSC query "mpos in restaurants"
   (position 28 at the 2026-12-27 import) plus the buyer questions the
   landing pages already answer — same FAQPage schema pattern as /about/. */
const restaurantFaqs = [
  {
    q: 'How is MPOS used in restaurants?',
    a: 'MPOS in restaurants covers the whole service loop: waiters take table or counter orders on the terminal, the order fires to the kitchen as a KOT, the bill is printed with VAT and PAN details, stock reduces with every item sold, and the day closes with sales reports by item, staff and payment type — all on the same system.',
  },
  {
    q: 'Does MPOS work for cafés and bars as well as full-service restaurants?',
    a: 'Yes. Counter-service cafés mostly use fast billing, takeaway flow and item shortcuts, while full-service restaurants use table status, course handling and split bills — both run on the same MPOS restaurant product, configured around how your team actually works.',
  },
  {
    q: 'Can MPOS handle KOT and kitchen printing?',
    a: 'Yes — kitchen order tickets print or display the moment an order is placed, with item-level edits when a guest changes something mid-order. See the KOT and kitchen display feature for the full workflow.',
  },
  {
    q: 'What happens if the internet drops during service?',
    a: 'MPOS runs on your own server and local network, so orders, kitchen printing and billing continue when the internet drops. Connectivity problems do not stop service, and records stay consistent once the connection returns.',
  },
  {
    q: 'How much does MPOS cost for a restaurant?',
    a: 'MPOS Full Module is Rs 25,000 for the first year and Rs 15,000 per year after that, covering billing, orders and KOT, inventory, accounts and VAT reporting, sales reports and payroll. Hardware — terminals, thermal receipt and kitchen printers, scanners and rolls — is quoted separately for your counter layout.',
  },
];

const restaurantFaqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: restaurantFaqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

export default function MposHome(){
 return <>
  <script type="application/ld+json" suppressHydrationWarning>
    {JSON.stringify(restaurantFaqLd)}
  </script>
  <SiteHeader/>
  <main>
<section className="hero"><div className="hero-copy"><div className="eyebrow">RESTAURANT MANAGEMENT SOFTWARE &amp; POS</div><h1>Restaurant management software<br/><em>for Pokhara businesses.</em></h1><p>MPOS is built restaurant-first. It brings orders, tables, KOT, billing, inventory and reports into one connected system for restaurants, cafés and bars &mdash; and the same platform also powers hotels, spas, banquets and payroll.</p><div className="actions"><Link className="gold-btn" href="/products">Explore Products <span>→</span></Link><Link className="outline-btn" href="/contact">Book a Free Demo</Link></div><div className="trust"><span>✓ Local implementation</span><span>✓ Desktop & mobile</span><span>✓ Built to scale</span></div></div><div className="hero-shot"><div className="shot-win"><div className="shot-bar"><i/><i/><i/><span>MasterPOS &middot; Table Floor</span></div><Image src="/product/pos-tables.webp" alt="MasterPOS table floor screen showing every table with its order state and running total" width={1400} height={875} priority/></div><div className="shot-chip"><small>LIVE PRODUCT SCREEN</small><strong>Table floor, order status &amp; billing in one view</strong></div></div></section>
   <section className="section pos-showcase" data-reveal>
    <div className="section-head">
     <div>
      <div className="eyebrow">TRY IT YOURSELF</div>
      <h2>Take an order.<br/><em>Print the bill.</em></h2>
     </div>
     <p>A working miniature of the MPOS restaurant terminal — the same table floor, order entry, KOT and billing flow your team would use on a busy night. Pick a table, tap an item onto the ticket, watch the VAT total update, then print the bill.</p>
    </div>
    <div className="pos-showcase-frame"><PosDemo /></div>
   </section>
   <section className="about-band"><div className="about-band-copy"><div className="eyebrow">START WITH RESTAURANTS</div><h2><Link href="/restaurant-management-software-pokhara/">Restaurant Software in Pokhara</Link></h2><p>MPOS is built restaurant-first. Running a restaurant, café or bar in Pokhara? It covers POS billing, KOT kitchen workflow, table management, inventory and sales reports. We support businesses across Pokhara, the wider Gandaki Province, and all of Nepal.</p><div className="actions"><Link className="gold-btn" href="/restaurant-management-software-pokhara/">Restaurant Software Pokhara <span>→</span></Link><Link className="outline-btn" href="/restaurant-software-gandaki/">Gandaki &amp; nearby cities</Link><Link className="outline-btn" href="/restaurant-pos-software/">Restaurant POS Nepal</Link></div></div><div className="about-band-shot"><figure><div className="shot-win"><div className="shot-bar"><i/><i/><i/><span>MPOS &middot; Order Entry</span></div><Image src="/product/pos-order.webp" alt="MPOS restaurant order entry screen — restaurant management software in Pokhara" width={1400} height={875} loading="lazy"/></div><figcaption className="shot-cap">Restaurant orders, billing and KOT in one system</figcaption></figure></div></section>
   <section className="intro section" id="software"><div><div className="eyebrow">THE WIDER MPOS SUITE</div><h2>One foundation.<br/><em>Every operation.</em></h2></div><p>Beyond restaurants, the same MPOS platform powers hotels, spas and salons, banquets and events, HR and payroll, and inventory. Billing, reports, staff and stock work together instead of living in separate systems.</p></section>
   <section id="industries" className="industry-grid">{industries.map(([title,desc,slug,img])=><Link className="industry" href={`/products/${slug}`} key={slug}><div style={{backgroundImage:`url(${img})`}}></div><article><span>MPOS SOLUTION</span><h3>{title}</h3><p>{desc}</p><b>Explore solution →</b></article></Link>)}</section>
   <section id="products" className="section products"><div className="section-head"><div><div className="eyebrow">OUR PRODUCTS</div><h2>Software for your<br/><em>complete operation.</em></h2></div><Link href="/products" className="text-btn">View all products →</Link></div><div className="product-grid">{products.map(p=><Link href={`/products/${p.slug}`} className="product-card" key={p.slug}>{p.shot?<div className="product-shot"><Image src={p.shot} alt={`${p.name} screen`} width={1400} height={875}/></div>:<div className="product-photo" style={{backgroundImage:`url(${p.image})`}}/>}<div className="product-content"><span className="tag">{p.tag}</span><h3>{p.name}</h3><p>{p.desc}</p><div className="feature-list">{p.features.slice(0,4).map(f=><span key={f}>✓ {f}</span>)}</div><b>View product details <i>→</i></b></div></Link>)}</div></section>
   <section id="why" className="why"><div className="why-image"/><div className="why-copy"><div className="eyebrow">WHY MPOS</div><h2>Built for operations.<br/><em>Made for people.</em></h2><p>Good software should make a busy day feel simpler. MPOS focuses on fast workflows, clear screens, reliable records and practical support.</p><div className="why-grid"><div><strong>01</strong><b>Simple workflows</b><small>Less training and fewer steps for everyday staff.</small></div><div><strong>02</strong><b>Connected modules</b><small>Billing, inventory, reports and payroll share the same data.</small></div><div><strong>03</strong><b>Flexible deployment</b><small>Designed for local and network-based business environments.</small></div><div><strong>04</strong><b>Human support</b><small>Implementation and support when your team needs it.</small></div></div></div></section>
   <section className="showcase section"><div className="showcase-copy"><div className="eyebrow">FROM FRONT DESK TO BACK OFFICE</div><h2>See the whole business,<br/><em>not just one screen.</em></h2><p>MPOS connects the people who run the operation: waiters, cashiers, managers, front desk teams, therapists and administrators.</p><Link href="/contact" className="gold-btn">Talk to our team →</Link></div><div className="shot-grid">{[['dashboard','Business dashboard'],['kitchen','Kitchen & KOT print'],['ledger','Accounts & ledger']].map(([src,cap])=><figure key={src}><div className="shot-win"><div className="shot-bar"><i/><i/><i/><span>{cap}</span></div><Image src={`/product/${src}.webp`} alt={`MasterPOS ${cap} screen`} width={1400} height={875} loading="lazy"/></div><figcaption className="shot-cap">{cap}</figcaption></figure>)}</div></section>
   <section id="hardware-software" className="about-band"><div className="about-band-copy"><div className="eyebrow">FROM MPOS SOFTWARE</div><h2>Software we build.<br/><em>Hardware we supply.</em></h2><p>MPOS is our software brand. Alongside it we supply the equipment your operation runs on &mdash; PCs and POS terminals, thermal printers, thermal rolls and the accessories a billing counter needs.</p><p className="about-band-note">Buying software and hardware from the same company means they are specified together, installed together, and supported by one team.</p><div className="actions"><Link className="gold-btn" href="/hardware">See Hardware <span>&rarr;</span></Link><Link className="outline-btn" href="/about">About MPOS Software</Link></div></div><div className="hw-grid">{hardware.map(h=><Link className="hw-tile" href={`/hardware/${h.slug}/`} key={h.slug}><span>{h.kicker}</span><h3>{h.name}</h3><p>{h.short}</p><b>Explore &rarr;</b></Link>)}</div></section>

   <section className="section" aria-label="Software solutions"><div className="section-head"><div><div className="eyebrow">SOFTWARE SOLUTIONS</div><h2>Find the right <em>software.</em></h2></div></div><div className="actions"><Link className="outline-btn" href="/restaurant-pos-software/">Restaurant POS</Link><Link className="outline-btn" href="/restaurant-management-software-pokhara/">Restaurant Software Pokhara</Link><Link className="outline-btn" href="/restaurant-software-gandaki/">Restaurant Software Gandaki</Link><Link className="outline-btn" href="/billing-software-nepal/">Billing Software</Link><Link className="outline-btn" href="/pos-software-nepal/">POS Software</Link><Link className="outline-btn" href="/hotel-management-software/">Hotel Management</Link><Link className="outline-btn" href="/banquet-management-software/">Banquet Software</Link><Link className="outline-btn" href="/spa-salon-software/">Spa & Salon</Link><Link className="outline-btn" href="/payroll-software-nepal/">Payroll</Link><Link className="outline-btn" href="/inventory-management-software/">Inventory</Link></div></section>
   <Testimonials heading="Businesses that run on MPOS" />
   <section className="faq-section" aria-label="MPOS restaurant questions">
    <div className="eyebrow">MPOS IN RESTAURANTS</div>
    <h2>Questions restaurant owners ask</h2>
    <div className="faq-grid" style={{ marginTop: 26 }}>
     {restaurantFaqs.map((f) => (
      <div className="faq-item" key={f.q}>
       <h3>{f.q}</h3>
       <p>{f.a}</p>
      </div>
     ))}
    </div>
   </section>
   <section className="cta"><div><div className="eyebrow light">READY WHEN YOU ARE</div><h2>Let's build a better<br/><em>way to run your business.</em></h2></div><div><p>Tell us what you operate and we'll show you the MPOS workflow that fits.</p><Link href="/contact" className="gold-btn">Request a Demo →</Link></div></section>
  </main>
 <SiteFooter/>
  </>
}
