import "./globals.css";
import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://artechnohub.com.np"),
  title: {
    default: "AR Technohub – Business Software & Hardware in Nepal",
    // No %s template: every page sets its own absolute <title>, and a template
    // would append the site name to pages that already end in it.
    template: "%s",
  },
  description: "AR Technohub builds MPOS business management software for restaurants, hotels, banquets, spas, salons and growing businesses in Nepal — and supplies the PCs, thermal printers and POS hardware that run it.",
  applicationName: "AR Technohub",
  keywords: ["AR Technohub", "business management software Nepal", "restaurant management software", "restaurant POS system Nepal", "hotel management software", "spa salon software", "banquet event management software", "HR payroll software", "inventory management software", "billing software", "KOT software", "thermal printer supplier Nepal", "thermal rolls Nepal"],
  authors: [{ name: "AR Technohub", url: "https://artechnohub.com.np" }],
  creator: "AR Technohub",
  publisher: "AR Technohub",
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
    url: "https://artechnohub.com.np",
    siteName: "AR Technohub",
    title: "AR Technohub – Business Software & Hardware in Nepal",
    description: "MPOS business software and the PCs, thermal printers and POS hardware that run it — supplied and supported by AR Technohub in Nepal.",
    images: [
      { url: "https://artechnohub.com.np/og-image.png", width: 1200, height: 630, alt: "AR Technohub business software and hardware" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AR Technohub – Business Software & Hardware in Nepal",
    description: "MPOS business software and the PCs, thermal printers and POS hardware that run it — supplied and supported by AR Technohub in Nepal.",
    images: ["https://artechnohub.com.np/og-image.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#c99635",
};

export default function RootLayout({children}:{children:React.ReactNode}){
  return (
    <html lang="en">
      <head>
        {/* viewport + theme-color come from the `viewport` export above;
            declaring them here too emitted both tags twice on every page. */}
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
            name: "AR Technohub",
            alternateName: ["AR Technohub", "AR Technohub Nepal"],
            legalName: "AR Technohub",
            description: "AR Technohub develops the MPOS business management software suite and supplies business hardware including PCs, thermal printers, thermal rolls and POS peripherals.",
            slogan: "Software and hardware for better business.",
            url: "https://artechnohub.com.np",
            logo: "https://artechnohub.com.np/logo-ar-square.png",
            image: "https://artechnohub.com.np/og-image.png",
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
              email: "sales@artechnohub.com.np",
              contactType: "Customer Service",
              availableLanguage: ["en", "ne"],
            },
          })}
        </script>
        <script type="application/ld+json" suppressHydrationWarning>
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "AR Technohub",
            alternateName: ["MPOS", "AR Technohub Nepal"],
            description:
              "Pokhara-based software and hardware company building MPOS business management software and supplying POS terminals, thermal printers and peripherals across Nepal.",
            url: "https://artechnohub.com.np",
            image: "https://artechnohub.com.np/logo-ar-square.png",
            telephone: "+977-9869093168",
            email: "sales@artechnohub.com.np",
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
            name: "AR Technohub",
            alternateName: "AR Technohub Nepal",
            url: "https://artechnohub.com.np/",
            description: "AR Technohub develops MPOS billing, POS and business management software for businesses in Nepal.",
            publisher: { "@type": "Organization", name: "AR Technohub", url: "https://artechnohub.com.np/" },
          })}
        </script>
        <script type="application/ld+json" suppressHydrationWarning>
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Brand",
            name: "MPOS",
            alternateName: "MPOS Business Management Software",
            description: "The business management software brand of AR Technohub.",
            url: "https://artechnohub.com.np",
            logo: "https://artechnohub.com.np/logo.png",
            parentOrganization: { "@type": "Organization", name: "AR Technohub", url: "https://artechnohub.com.np" },
          })}
        </script>
      </head>
      <body>{children}</body>
    </html>
  );
}
