import type { Metadata } from "next";
import VerticalLanding from "../components/VerticalLanding";

const URL_PATH = "https://mpossoftware.com.np/retail-billing-software-nepal/";

export const metadata: Metadata = {
  title: "Retail Billing Software in Nepal | Supermarket POS | MPOS",
  description:
    "Retail billing software for shops, supermarkets and department stores in Nepal: barcode billing, stock alerts, daily sales reports and VAT invoicing. From Rs 25,000 first year.",
  keywords: [
    "retail billing software nepal",
    "supermarket pos nepal",
    "shop billing software",
    "retail pos software nepal",
    "department store billing software",
    "barcode billing software nepal",
  ],
  alternates: { canonical: "/retail-billing-software-nepal/" },
  openGraph: {
    type: "website",
    url: URL_PATH,
    title: "Retail Billing Software in Nepal | Supermarket POS | MPOS",
    description:
      "Retail billing software for shops, supermarkets and department stores in Nepal: barcode billing, stock alerts, daily sales reports and VAT invoicing. From Rs 25,000 first year.",
  },
};

export default function Page() {
  return (
    <VerticalLanding
      eyebrow="RETAIL & GENERAL STORE"
      h1="Retail Billing Software for Shops & Supermarkets in Nepal"
      sub="Barcode billing that keeps up with the queue, stock that updates with every sale, and daily sales and profit reports you can read on your phone — with VAT-compliant bills, eSewa and Khalti QR payments, and support from our Pokhara team."
      url={URL_PATH}
      waMessage="Hi MPOS, I'd like a demo of the retail billing software."
      features={[
        {
          title: "Fast counter billing",
          body: "Item lookup by name or barcode, multi-unit pricing (kg, dozen, piece), discounts and split payments — built to clear a queue at closing time.",
        },
        {
          title: "Barcode-ready",
          body: "Works with the barcode scanners we supply; print your own barcode labels for items that come without them and count stock without re-typing anything.",
        },
        {
          title: "Stock that follows every sale",
          body: "Each billed item reduces stock automatically, with purchases, supplier records, warehouse transfers and low-stock alerts before you run out of a fast mover.",
        },
        {
          title: "VAT & IRD-compliant bills",
          body: "PAN and VAT printed correctly, sequential bill numbering and monthly summaries your accountant can reconcile — configured for current IRD requirements.",
        },
        {
          title: "Daily sales & profit reports",
          body: "Yesterday's sales by item, by counter and by payment type — cash, card, eSewa or Khalti — plus margins, so you know what actually made money.",
        },
        {
          title: "Multi-counter & staff control",
          body: "Several counters on one system with staff logins, so every sale is attributable and no two terminals are guessing at the same stock.",
        },
      ]}
      shots={[
        {
          src: "/product/pos-billing.webp",
          alt: "MPOS counter billing screen for a retail shop",
          cap: "Counter billing screen",
        },
        {
          src: "/product/purchase.webp",
          alt: "MPOS purchase and supplier records screen",
          cap: "Purchases & suppliers",
        },
        {
          src: "/product/reports.webp",
          alt: "MPOS daily sales and profit reports",
          cap: "Daily sales & profit reports",
        },
      ]}
      whoFor={[
        {
          name: "Retail shops & general stores",
          note: "Everyday counter billing, item lookup and stock control without a full-time accountant.",
        },
        {
          name: "Supermarkets & department stores",
          note: "Multiple counters, barcode scanning, batch stock and per-counter sales reports.",
        },
        {
          name: "Grocery & kirana stores",
          note: "Weight and quantity items, fast-moving stock alerts and purchase records that match your supplier bills.",
        },
        {
          name: "Hardware & specialty stores",
          note: "Mixed catalogues with units, spares and long-tail items — find any product in seconds.",
        },
      ]}
      pricing="MPOS Full Module is Rs 25,000 for the first year and Rs 15,000 per year after that. Scanners, drawers, printers and terminals are quoted separately and tested with the software before handover."
      faq={[
        {
          q: "Does retail billing software in Nepal support barcodes?",
          a: "Yes — MPOS is barcode-ready: scan items at the counter, count stock with the same scanner, and print barcode labels for items that arrive without them. We supply and configure the scanners with the system.",
        },
        {
          q: "What happens if the internet goes down?",
          a: "MPOS runs on your own shop computer or local network, so billing continues through internet outages and the day closes normally. Connectivity is not a single point of failure.",
        },
        {
          q: "Can it produce VAT-compliant bills for my shop?",
          a: "Yes — bills carry your PAN and VAT details with sequential numbering and configurable formats, plus monthly summaries for your accountant. Confirm current IRD requirements with your accountant and we will configure the setup to match.",
        },
        {
          q: "How much does retail POS cost in Nepal?",
          a: "MPOS Full Module is Rs 25,000 first year, then Rs 15,000 per year — billing, stock, purchases, VAT reporting and multi-counter control included. Hardware is quoted separately based on your counters.",
        },
        {
          q: "Can I run more than one counter?",
          a: "Yes. Multiple terminals share one stock and sales record, with staff logins so every transaction is attributable and reports can be viewed counter by counter.",
        },
      ]}
      links={[
        { href: "/products/retail/", label: "MPOS Retail Product" },
        { href: "/inventory-management-software/", label: "Inventory Management" },
        { href: "/billing-software-nepal/", label: "Billing Software Nepal" },
        { href: "/pharmacy-software-nepal/", label: "Pharmacy Software" },
        { href: "/pricing/", label: "Pricing" },
      ]}
    />
  );
}
