import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import Testimonials from '../components/Testimonials';

const PATH = '/pos-software-gandaki/';
const TITLE = 'POS & Billing Software in Gandaki Province | MPOS';
const DESC =
  'POS, billing and inventory software for shops, lodges and businesses across Gandaki Province — Gorkha, Baglung, Damauli, Besisahar, Kusma, Beni, Waling and more, with support from Pokhara.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  keywords: [
    'POS software Gandaki',
    'billing software Gandaki Province',
    'POS software Gorkha',
    'billing software Baglung',
    'POS system Damauli',
    'POS software Besisahar',
    'billing software Kusma',
    'POS software Beni',
    'POS software Waling',
    'inventory software Gandaki',
    'shop billing software Gandaki',
    'POS software near Pokhara',
    'GST billing software Gandaki',
    'रिटेल बिलिङ सफ्टवेयर',
  ],
  alternates: { canonical: PATH },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://mpossoftware.com.np' + PATH,
    siteName: 'MPOS',
    title: TITLE,
    description: DESC,
    images: [{ url: 'https://mpossoftware.com.np/og-image.png', width: 1200, height: 630, alt: 'MPOS POS and billing software across Gandaki Province, Nepal' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC, images: ['https://mpossoftware.com.np/og-image.png'] },
};

/** Every town the province page serves. Also feeds the areaServed schema. */
const AREA_CITIES = [
  'Pokhara', 'Waling', 'Galyang', 'Damauli', 'Dulegauda', 'Bhimad', 'Bandipur',
  'Besisahar', 'Gorkha', 'Kusma', 'Baglung', 'Beni', 'Jomsom', 'Chame',
];

const DISTRICTS = [
  {
    name: 'Kaski District',
    towns: ['Pokhara', 'Lakeside', 'Hemja'],
    body:
      'Our home district. From Lakeside restaurants and trekking shops to retail counters in Pokhara bazaar and hardware stores in Hemja, MPOS handles daily billing, stock and reports — with on-site setup and same-day support.',
  },
  {
    name: 'Syangja District',
    towns: ['Waling', 'Galyang', 'Syangja bazaar'],
    body:
      'Waling, Galyang and Syangja bazaar run on shops, cafés and service businesses that need fast counter billing without software degree. MPOS is trained in plain language, and our team reaches you via the Prithvi Highway for on-site setup.',
  },
  {
    name: 'Tanahun District',
    towns: ['Damauli', 'Dulegauda', 'Bhimad', 'Bandipur'],
    body:
      'Highway towns like Damauli and Dulegauda, plus tourism-dependent Bandipur, need billing that survives patchy internet. MPOS runs on your local network, so the counter keeps billing through outages, and stock stays accurate across the week.',
  },
  {
    name: 'Lamjung District',
    towns: ['Besisahar', 'Sundarbazar'],
    body:
      'In Besisahar and around Lamjung, bazaar shops, lodges and project-related businesses juggle cash, credit and stock. MPOS brings bills, payments, inventory and daily totals into one screen, with remote training for your staff.',
  },
  {
    name: 'Gorkha District',
    towns: ['Gorkha bazaar', 'Manakamana route'],
    body:
      'Gorkha bazaar serves the district and the Manakamana pilgrimage route brings seasonal surges. MPOS handles the rush with fast billing, tracks festival and pilgrimage-season stock, and gives owners a clear picture of what sold when.',
  },
  {
    name: 'Parbat District',
    towns: ['Kusma', 'Shitalauri'],
    body:
      'Kusma and the surrounding Parbat bazaars are compact but busy — retail shops, hardware stores and eateries that need simple, dependable billing. MPOS runs on low-cost hardware and keeps working when connectivity drops.',
  },
  {
    name: 'Baglung District',
    towns: ['Baglung bazaar', 'Burtibang'],
    body:
      'Baglung\'s trade routes and bazaar economy support many shops, pharmacies and lodges. MPOS connects billing, inventory and purchasing so you always know your stock and your day\'s sales — supported remotely from Pokhara.',
  },
  {
    name: 'Myagdi District',
    towns: ['Beni', 'Galeshwar'],
    body:
      'Beni is the gateway town on the road to Mustang, with bazaar retail and wholesale trade moving through it. MPOS tracks credit, stock and multi-counter sales so trade days stay organised, even at peak.',
  },
  {
    name: 'Mustang District',
    towns: ['Jomsom', 'Marpha', 'Muktinath'],
    body:
      'Jomsom, Marpha and the Muktinath route depend on trekking and pilgrimage seasons. MPOS bills on a local network without needing constant internet — critical where connectivity is limited — and reports show exactly how each season performed.',
  },
  {
    name: 'Manang District',
    towns: ['Chame', 'Manang bazaar'],
    body:
      'Chame and Manang serve Annapurna Circuit trekkers and residents with lodges, shops and seasonal trade. MPOS works offline-first, so a lost connection never stops billing, and stock records survive the off-season.',
  },
];

const SYSTEM_ITEMS = [
  'Counter billing and receipts',
  'Barcode and product lookup',
  'Inventory and low-stock alerts',
  'Credit and khata tracking',
  'Purchasing and supplier bills',
  'VAT-ready bill records',
  'Daily sales and profit reports',
  'Works offline on your local network',
];

const SUPPORT_STEPS = [
  ['TALK', 'Understand your business', 'Tell us your trade, counters and workflow. We recommend what fits instead of selling the biggest package.'],
  ['SET UP', 'On-site or remote setup', 'Highway districts get on-site visits from our Pokhara team; farther districts are set up over a guided remote session.'],
  ['TRAIN', 'Train your staff', 'Your team learns the screens they use daily — billing, stock, reports — in plain Nepali, not a manual.'],
  ['SUPPORT', 'Support that answers', 'A call or message reaches the same Pokhara team that set you up, whether you are in Waling or Jomsom.'],
];

const FAQ = [
  {
    q: 'Do you provide POS and billing software outside Pokhara?',
    a: 'Yes. MPOS Software supports businesses across all districts of Gandaki Province — Kaski, Syangja, Tanahun, Lamjung, Gorkha, Parbat, Baglung, Myagdi, Mustang and Manang — including towns like Waling, Damauli, Besisahar, Gorkha, Kusma, Baglung, Beni, Jomsom and Chame.',
  },
  {
    q: 'Can you install on-site in my town?',
    a: 'For towns reachable from Pokhara by highway — Waling, Damauli, Dulegauda, Besisahar, Gorkha, Kusma, Baglung and Beni — we can arrange on-site installation and training. For Jomsom, Chame and other distant locations, we configure everything over a remote session with guided training, and visit when plans allow.',
  },
  {
    q: 'What if the internet is slow or drops in my area?',
    a: 'MPOS runs on your own local network, so billing, stock and reports keep working without internet. This matters especially in hill districts like Mustang, Manang and Parbat where connectivity is unreliable. Cloud-dependent features resume when you are back online.',
  },
  {
    q: 'Which types of shops and businesses use MPOS in Gandaki?',
    a: 'Retail and general stores, grocery shops, pharmacies, hardware and paint shops, lodges, trekking and retail outlets, eateries, and multi-counter showrooms — any business that needs billing, stock control and clear daily reports.',
  },
  {
    q: 'Do you supply the hardware too?',
    a: 'Yes. MPOS Software supplies POS terminals, computers, thermal printers, thermal rolls, barcode scanners and peripherals from Pokhara, specified and installed together with the software and warrantied by one team.',
  },
  {
    q: 'How much does it cost?',
    a: 'Pricing depends on your business size and modules. Contact us with your location and business type for an exact quote — there are no hidden charges, and setup and training are included.',
  },
];

const FAQ_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const AREA_LD = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'MPOS Software',
  alternateName: 'MPOS',
  description:
    'Pokhara-based provider of MPOS POS, billing and inventory software, serving shops and businesses across every district of Gandaki Province, Nepal.',
  url: 'https://mpossoftware.com.np' + PATH,
  image: 'https://mpossoftware.com.np/logo-mpos-square.png',
  telephone: '+977-9869093168',
  email: 'sales@mpossoftware.com.np',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Indramarga-10',
    addressLocality: 'Pokhara',
    addressRegion: 'Gandaki',
    postalCode: '33700',
    addressCountry: 'NP',
  },
  areaServed: AREA_CITIES.map((c) => ({ '@type': 'City', name: c })),
  knowsAbout: ['POS software', 'Billing software', 'Inventory management', 'Retail software', 'VAT billing'],
};

const CRUMB_LD = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://mpossoftware.com.np/' },
    { '@type': 'ListItem', position: 2, name: 'POS & Billing Software in Gandaki Province', item: 'https://mpossoftware.com.np' + PATH },
  ],
};

function Shot({ src, alt, bar, cap, priority }: { src: string; alt: string; bar: string; cap?: string; priority?: boolean }) {
  return (
    <figure>
      <div className="shot-win">
        <div className="shot-bar">
          <i />
          <i />
          <i />
          <span>{bar}</span>
        </div>
        <Image src={`/product/${src}.webp`} alt={alt} width={1400} height={875} priority={priority} loading={priority ? undefined : 'lazy'} />
      </div>
      {cap ? <figcaption className="shot-cap">{cap}</figcaption> : null}
    </figure>
  );
}

export default function PosSoftwareGandaki() {
  return (
    <>
      <script type="application/ld+json" suppressHydrationWarning>{JSON.stringify(FAQ_LD)}</script>
      <script type="application/ld+json" suppressHydrationWarning>{JSON.stringify(AREA_LD)}</script>
      <script type="application/ld+json" suppressHydrationWarning>{JSON.stringify(CRUMB_LD)}</script>
      <SiteHeader />
      <main>
        <section className="detail-hero">
          <div className="detail-copy">
            <div className="eyebrow">POS &amp; BILLING SOFTWARE &middot; GANDAKI PROVINCE</div>
            <h1>POS &amp; Billing Software for Businesses Across Gandaki Province</h1>
            <p>
              MPOS Software, based in Pokhara, provides MPOS POS, billing and inventory software to shops
              and businesses in every district of Gandaki Province — from Gorkha and Baglung in the east
              to Beni, Jomsom and Chame in the high west.
            </p>
            <p>
              Whether you run a grocery, pharmacy, hardware store, lodge or a multi-counter showroom,
              MPOS keeps your billing fast, your stock accurate and your daily totals clear — with a
              support team you can actually reach.
            </p>
            <div className="actions">
              <Link className="gold-btn" href="/contact">Request a Demo <span>&rarr;</span></Link>
              <Link className="outline-btn" href="/pos-software-nepal/">POS Software in Nepal</Link>
            </div>
          </div>
          <div className="detail-shot">
            <Shot
              src="pos-billing"
              bar="MPOS · Billing"
              alt="MPOS billing screen used by shops and businesses across Gandaki Province"
              cap="Fast counter billing with live stock"
              priority
            />
          </div>
        </section>

        <section className="intro section">
          <div>
            <div className="eyebrow">EVERY DISTRICT, ONE TEAM</div>
            <h2>Software support across Gandaki Province</h2>
          </div>
          <div className="intro-body">
            <p>
              Selling software outside Pokhara is easy; supporting it afterwards is not. MPOS Software
              works differently — we are a <Link href="/about/">software company in Pokhara</Link>,
              close enough to visit the highway districts for setup and training, and structured to
              support the far districts remotely whenever you need help.
            </p>
            <p>
              The system itself is built for how business actually works in the province: it runs on
              your local network, so billing does not stop when the internet does — from Lakeside
              counters to lodges in Jomsom.
            </p>
            <div className="module-list">
              <b>WHAT MPOS COVERS</b>
              <ul>{SYSTEM_ITEMS.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="feature-section">
          <div className="eyebrow">AREAS WE SERVE</div>
          <h2>POS software for every district of Gandaki</h2>
          <p>Ten districts, one support team. Find your town below.</p>
          <div className="detail-grid">
            {DISTRICTS.map((d) => (
              <article key={d.name}>
                <span>◈</span>
                <h3>{d.name}</h3>
                <p>{d.body}</p>
                <p style={{ fontSize: 11, color: '#7f5c11', fontWeight: 700 }}>
                  {d.towns.join(' · ')}
                </p>
              </article>
            ))}
          </div>
          <p style={{ marginTop: 28, maxWidth: 760 }}>
            Looking for the restaurant and café side of things? See our{' '}
            <Link href="/restaurant-software-gandaki/" style={{ color: 'var(--emerald)', fontWeight: 700 }}>
              restaurant &amp; POS software page for Gandaki Province
            </Link>
            , or{' '}
            <Link href="/restaurant-management-software-pokhara/" style={{ color: 'var(--emerald)', fontWeight: 700 }}>
              restaurant software in Pokhara
            </Link>
            .
          </p>
          <div style={{ marginTop: 22, maxWidth: 760, fontSize: 13, lineHeight: 1.9, color: 'var(--muted)' }}>
            <b style={{ color: 'var(--ink)', fontSize: 12, letterSpacing: '.12em', textTransform: 'uppercase' }}>
              Local guides
            </b>
            <br />
            <Link href="/blog/pos-software-gorkha/" style={{ color: 'var(--emerald)', fontWeight: 700 }}>POS software in Gorkha</Link>{' '}
            &middot;{' '}
            <Link href="/blog/pos-software-baglung/" style={{ color: 'var(--emerald)', fontWeight: 700 }}>POS software in Baglung</Link>{' '}
            &middot;{' '}
            <Link href="/blog/pos-software-syangja/" style={{ color: 'var(--emerald)', fontWeight: 700 }}>POS software in Syangja</Link>{' '}
            &middot;{' '}
            <Link href="/blog/pos-software-besisahar/" style={{ color: 'var(--emerald)', fontWeight: 700 }}>POS software in Besisahar</Link>{' '}
            &middot;{' '}
            <Link href="/blog/pos-software-damauli/" style={{ color: 'var(--emerald)', fontWeight: 700 }}>POS software in Damauli</Link>{' '}
            &middot;{' '}
            <Link href="/blog/lodge-billing-software-nepal/" style={{ color: 'var(--emerald)', fontWeight: 700 }}>Lodge billing software</Link>
          </div>
        </section>

        <section className="showcase section">
          <div className="showcase-copy">
            <div className="eyebrow">ONE SYSTEM, EVERY COUNTER</div>
            <h2>Billing, stock and reports that fit your shop</h2>
            <p>
              Take orders and payments, print thermal receipts, track stock and credit, and see your
              day&apos;s sales in one system — designed for Nepali counters, in Nepali and English,
              on hardware you already own or hardware we supply.
            </p>
            <p>
              Because billing runs on your local network, your counter keeps working when the internet
              is slow — the everyday reality from Parbat to Mustang.
            </p>
            <div className="module-list">
              <b>KEY FUNCTIONS</b>
              <ul>
                <li>Counter billing and thermal receipts</li>
                <li>Barcode search and product lookup</li>
                <li>Stock, purchasing and low-stock alerts</li>
                <li>Credit, khata and customer tracking</li>
                <li>Daily sales, profit and VAT reports</li>
                <li>Multi-user and multi-counter control</li>
              </ul>
            </div>
          </div>
          <Shot
            src="masters-products"
            bar="MPOS · Products &amp; Stock"
            alt="MPOS product and stock management screen used by retail shops in Gandaki Province"
            cap="Products, prices and stock in one place"
          />
        </section>

        <section className="feature-section">
          <div className="eyebrow">HOW IT WORKS</div>
          <h2>How setup and support work across the province</h2>
          <div className="pillar-grid">
            {SUPPORT_STEPS.map(([kicker, title, desc]) => (
              <article className="pillar" key={title}>
                <span className="kicker">{kicker}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="hw-cross">
          <div>
            <div className="eyebrow">SOFTWARE + HARDWARE</div>
            <h2>Everything you need, from one team</h2>
          </div>
          <div>
            <p>
              MPOS Software supplies both the software and the hardware — POS terminals, computers,
              thermal printers, thermal rolls, scanners and peripherals — delivered from Pokhara,
              specified together, installed together and supported by one team.
            </p>
            <div className="actions">
              <Link className="gold-btn" href="/hardware">See Hardware <span>&rarr;</span></Link>
              <Link className="outline-btn" href="/products/masterpos/">Explore MPOS Retail</Link>
            </div>
          </div>
        </section>

        <Testimonials heading="Businesses that run on MPOS" />

        <section className="faq-section">
          <div className="eyebrow">FREQUENTLY ASKED QUESTIONS</div>
          <h2>
            POS software for Gandaki,
            <br />
            <em>answered.</em>
          </h2>
          <div className="faq-grid">
            {FAQ.map((f) => (
              <div className="faq-item" key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="cta">
          <div>
            <div className="eyebrow light">READY TO GET STARTED?</div>
            <h2>
              Reliable software,
              <br />
              <em>close to home.</em>
            </h2>
          </div>
          <div>
            <p>
              Tell us where your business is and what you operate. We will show you the MPOS workflow
              that fits and explain how setup and support work for your town.
            </p>
            <Link href="/contact" className="gold-btn">Request a Demo <span>&rarr;</span></Link>
            <p className="cta-contact">
              Indramarga-10, Pokhara, Gandaki Province, Nepal &middot;{' '}
              <a href="tel:+9779869093168">+977 9869093168</a> &middot;{' '}
              <a href="mailto:sales@mpossoftware.com.np">sales@mpossoftware.com.np</a>
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
