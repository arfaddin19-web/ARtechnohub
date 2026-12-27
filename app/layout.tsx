import "./globals.css";
import type { Metadata, Viewport } from "next";
import MobileCta from "./components/MobileCta";

/* Google Analytics, read at BUILD time (static export has no runtime server).
   NEXT_PUBLIC_* inlines into the bundle, so with the variable unset no GA
   markup is emitted at all — local builds and PRs ship zero analytics.
   Set NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX in .env.local or in the deploy
   workflow to turn it on. */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://mpossoftware.com.np"),
  title: {
    default: "MPOS – POS System & Billing Software Nepal",
    // No %s template: every page sets its own absolute <title>, and a template
    // would append the site name to pages that already end in it.
    template: "%s",
  },
  description: "MPOS builds IRD-approved POS and billing software for restaurants, hotels, spas and retail in Nepal, and supplies the PCs and thermal printers that run it.",
  applicationName: "MPOS Software",
  keywords: ["MPOS Software", "business management software Nepal", "restaurant management software", "restaurant POS system Nepal", "hotel management software", "spa salon software", "banquet event management software", "HR payroll software", "inventory management software", "billing software", "KOT software", "thermal printer supplier Nepal", "thermal rolls Nepal"],
  authors: [{ name: "MPOS Software", url: "https://mpossoftware.com.np" }],
  creator: "MPOS Software",
  publisher: "MPOS Software",
  category: "business",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  formatDetection: { telephone: true, email: true, address: false },
  // Google Search Console verification. In GSC: Settings → Ownership
  // verification → HTML tag, copy the content value, uncomment the line below
  // and paste it in. Left commented out it emits nothing at all, so there is
  // no empty tag to clean up later. See scripts/seo/README.md for the full
  // setup, including the sitemap submission step.
  // verification: { google: "PASTE_VALUE_HERE" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mpossoftware.com.np",
    siteName: "MPOS Software",
    title: "MPOS – POS System & Billing Software Nepal",
    description: "MPOS business software and the PCs, thermal printers and POS hardware that run it — supplied and supported by MPOS Software in Nepal.",
    images: [
      { url: "https://mpossoftware.com.np/og-image.png", width: 1200, height: 630, alt: "MPOS Software business software and hardware" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MPOS – POS System & Billing Software Nepal",
    description: "MPOS business software and the PCs, thermal printers and POS hardware that run it — supplied and supported by MPOS Software in Nepal.",
    images: ["https://mpossoftware.com.np/og-image.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#8a6415",
};

export default function RootLayout({children}:{children:React.ReactNode}){
  return (
    <html lang="en">
      <head>
        {/* viewport + theme-color come from the `viewport` export above;
            declaring them here too emitted both tags twice on every page. */}
        {/* Order matters: the .ico is the generic fallback (browsers and
            Google's crawler both probe /favicon.ico), while the declared PNGs
            after it are what a search result thumbnail actually picks — Google
            wants >=48px in a declared size, so icon-64 must stay here. */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
        <link rel="icon" type="image/png" sizes="64x64" href="/icon-64.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <script type="application/ld+json" suppressHydrationWarning>
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "MPOS Software",
            alternateName: ["MPOS Software", "MPOS Software Nepal"],
            legalName: "MPOS Software",
            description: "MPOS Software develops the MPOS business management software suite and supplies business hardware including PCs, thermal printers, thermal rolls and POS peripherals.",
            slogan: "Software and hardware for better business.",
            url: "https://mpossoftware.com.np",
            logo: "https://mpossoftware.com.np/logo-mpos-square.png",
            image: "https://mpossoftware.com.np/og-image.png",
            // Entity linking: tells Google the website, Facebook page and
            // Instagram are ONE business, which is what triggers the knowledge
            // panel on brand searches ("mpos software").
            sameAs: [
              "https://www.facebook.com/p/MPOS-Software-61596647270985/",
              "https://www.facebook.com/profile.php?id=61596647270985",
              "https://www.instagram.com/mposnepal/",
            ],
            address: {
              "@type": "PostalAddress",
              streetAddress: "Indramarga-10",
              addressLocality: "Pokhara",
              addressRegion: "Gandaki",
              postalCode: "33700",
              addressCountry: "NP",
            },
            // Scoped to where the business actually operates. "Worldwide" was
            // here before and diluted the local signal: Google reads this to
            // decide which searches you are relevant for, and a Pokhara
            // software company claiming worldwide relevance answers nothing.
            areaServed: [
              { "@type": "City", name: "Pokhara" },
              { "@type": "State", name: "Gandaki Province" },
              { "@type": "Country", name: "Nepal" },
            ],
            knowsAbout: ["Business management software", "Restaurant management", "Point of sale", "Hotel management", "Spa management", "Banquet management", "HR payroll", "Inventory management", "Business computers", "Thermal printers", "Thermal paper rolls", "POS peripherals"],
            contactPoint: {
              "@type": "ContactPoint",
              telephone: "+977-9869093168",
              email: "sales@mpossoftware.com.np",
              contactType: "Customer Service",
              availableLanguage: ["en", "ne"],
            },
          })}
        </script>
        <script type="application/ld+json" suppressHydrationWarning>
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "MPOS Software",
            alternateName: ["MPOS", "MPOS Software Nepal"],
            description:
              "Pokhara-based software and hardware company building MPOS business management software and supplying POS terminals, thermal printers and peripherals across Nepal.",
            url: "https://mpossoftware.com.np",
            image: "https://mpossoftware.com.np/logo-mpos-square.png",
            telephone: "+977-9869093168",
            email: "sales@mpossoftware.com.np",
            priceRange: "Contact for pricing",
            // Confirmed from the Google Business Profile: 8am-10pm daily.
            openingHours: "Mo-Su 08:00-22:00",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Indramarga-10",
              addressLocality: "Pokhara",
              addressRegion: "Gandaki",
              postalCode: "33700",
              addressCountry: "NP",
            },
            areaServed: [
              { "@type": "City", name: "Pokhara" },
              { "@type": "City", name: "Waling" },
              { "@type": "City", name: "Damauli" },
              { "@type": "City", name: "Besisahar" },
              { "@type": "City", name: "Gorkha" },
              { "@type": "City", name: "Kusma" },
              { "@type": "City", name: "Baglung" },
              { "@type": "City", name: "Beni" },
              { "@type": "City", name: "Jomsom" },
              { "@type": "City", name: "Chame" },
              { "@type": "State", name: "Gandaki Province" },
              { "@type": "Country", name: "Nepal" },
            ],
            knowsAbout: [
              "Business management software",
              "Restaurant management",
              "Point of sale",
              "Billing software",
              "Hotel management",
              "Spa and salon management",
              "Banquet management",
              "HR payroll",
              "Inventory management",
              "Thermal printers",
            ],
            // Deliberately omitted: geo and aggregateRating. The only
            // coordinates available came from a Maps viewport centre and could
            // not be verified as the premises rather than the middle of the
            // visible area, and there are no reviews to aggregate. An
            // unverified value in structured data is worse than an absent one.
          })}
        </script>
        <script type="application/ld+json" suppressHydrationWarning>
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "MPOS Software",
            alternateName: "MPOS Software Nepal",
            url: "https://mpossoftware.com.np/",
            description: "MPOS Software develops MPOS billing, POS and business management software for businesses in Nepal.",
            publisher: { "@type": "Organization", name: "MPOS Software", url: "https://mpossoftware.com.np/" },
          })}
        </script>
        <script type="application/ld+json" suppressHydrationWarning>
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Brand",
            name: "MPOS",
            alternateName: "MPOS Business Management Software",
            description: "The business management software brand of MPOS Software.",
            url: "https://mpossoftware.com.np",
            logo: "https://mpossoftware.com.np/logo-mpos-square.png",
            parentOrganization: { "@type": "Organization", name: "MPOS Software", url: "https://mpossoftware.com.np" },
          })}
        </script>
        {GA_ID && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
            <script
              dangerouslySetInnerHTML={{
                __html:
                  "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}" +
                  "gtag('js',new Date());gtag('config','" +
                  GA_ID +
                  "');",
              }}
            />
          </>
        )}
      </head>
      <body>
        {children}
        <MobileCta />
      </body>
    </html>
  );
}
