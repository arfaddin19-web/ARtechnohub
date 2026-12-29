import type { Metadata } from "next";
import VerticalLanding from "../components/VerticalLanding";

const URL_PATH = "https://mpossoftware.com.np/pharmacy-software-nepal/";

export const metadata: Metadata = {
  title: "Pharmacy Software in Nepal | Batch & Expiry POS | MPOS",
  description:
    "Pharmacy software for medical shops in Nepal: batch and expiry tracking, barcode billing, supplier records, low-stock alerts and VAT invoices. From Rs 25,000 first year.",
  keywords: [
    "pharmacy software nepal",
    "pharmacy management software",
    "medical shop billing software",
    "chemist billing software nepal",
    "pharmacy pos nepal",
    "drug store billing software",
  ],
  alternates: { canonical: "/pharmacy-software-nepal/" },
  openGraph: {
    type: "website",
    url: URL_PATH,
    title: "Pharmacy Software in Nepal | Batch & Expiry POS | MPOS",
    description:
      "Pharmacy software for medical shops in Nepal: batch and expiry tracking, barcode billing, supplier records, low-stock alerts and VAT invoices. From Rs 25,000 first year.",
  },
};

export default function Page() {
  return (
    <VerticalLanding
      eyebrow="PHARMACY & MEDICAL SHOPS"
      h1="Pharmacy Software for Medical Shops in Nepal"
      sub="Batch and expiry tracking on every strip you sell, barcode-fast counter billing, supplier and purchase records, and low-stock alerts before a moving medicine runs out — with VAT-compliant bills and support from Pokhara."
      url={URL_PATH}
      waMessage="Hi MPOS, I'd like a demo of the pharmacy software."
      features={[
        {
          title: "Batch & expiry tracking",
          body: "Every batch number and expiry date recorded at purchase, so you know which batch went to which bill — and which stock is nearing expiry before it becomes dead stock.",
        },
        {
          title: "Fast counter billing",
          body: "Strip and item billing with name or barcode lookup, quantity units and quick repeat entries for the counter rush — no typing full product names during a queue.",
        },
        {
          title: "Supplier & purchase records",
          body: "Purchases by supplier with batch details, returns tracked against the original supply, and purchase records that reconcile with your invoices.",
        },
        {
          title: "Low-stock & reorder alerts",
          body: "Reorder points on fast-moving items, with purchase suggestions that show what sold and what is left — so a shortage is a notification, not a lost sale.",
        },
        {
          title: "VAT & IRD-compliant billing",
          body: "PAN and VAT on every bill, sequential numbering and summaries for your accountant — configured against current IRD requirements.",
        },
        {
          title: "Sales & expiry reports",
          body: "Best sellers, slow movers, stock value and an expiry watchlist in one view — the four numbers a pharmacy owner actually needs weekly.",
        },
      ]}
      shots={[
        {
          src: "/product/pos-billing-screen.webp",
          alt: "MPOS billing screen used at a pharmacy counter",
          cap: "Counter billing",
        },
        {
          src: "/product/purchase.webp",
          alt: "MPOS purchase records with supplier and batch details",
          cap: "Purchases & batches",
        },
        {
          src: "/product/reports.webp",
          alt: "MPOS sales and stock reports",
          cap: "Sales & expiry watchlist",
        },
      ]}
      whoFor={[
        {
          name: "Pharmacies & medical shops",
          note: "Counter billing with batch and expiry discipline on every item that leaves the shelf.",
        },
        {
          name: "Drugstores & wholesale",
          note: "Supplier records, purchase returns and stock value across faster-moving catalogues.",
        },
        {
          name: "Clinic & hospital pharmacies",
          note: "Attributable billing per counter with sales reports that reconcile day to day.",
        },
        {
          name: "Shops selling expiry-dated stock",
          note: "Any retail with batch dates — groceries, packaged food, cosmetics — gets the same expiry watchlist.",
        },
      ]}
      pricing="MPOS Full Module is Rs 25,000 for the first year and Rs 15,000 per year after that. Barcode scanners, printers and terminals are quoted separately and tested with your item list before handover."
      faq={[
        {
          q: "Does the software track batch numbers and expiry dates?",
          a: "Yes — batch number and expiry are recorded when stock is purchased and follow it through to the bill, so you can trace any strip back to its supply and see approaching expiries before they happen.",
        },
        {
          q: "Can I bill by barcode in a medical shop?",
          a: "Yes. Scan barcoded strips and boxes at the counter, and look up non-barcoded items by name or code. We supply and configure the scanners with the system.",
        },
        {
          q: "Does pharmacy billing work without internet?",
          a: "MPOS runs on your own shop computer or local network, so billing continues through internet outages — the counter never stops because of a line failure.",
        },
        {
          q: "How much does pharmacy POS cost in Nepal?",
          a: "MPOS Full Module is Rs 25,000 first year, then Rs 15,000 per year — billing, stock, purchases, expiry tracking and VAT reporting included. Hardware is quoted separately.",
        },
        {
          q: "Is it compliant with IRD and VAT requirements?",
          a: "Bills carry your PAN and VAT details with sequential numbering in configurable formats, plus monthly summaries for your accountant. IRD requirements change over time — confirm the current rules with your accountant and we will configure the setup to match.",
        },
      ]}
      links={[
        { href: "/blog/pharmacy-pos-software-nepal/", label: "Pharmacy POS Guide" },
        { href: "/inventory-management-software/", label: "Inventory Management" },
        { href: "/retail-billing-software-nepal/", label: "Retail Billing Software" },
        { href: "/ird-approved-billing-software-nepal/", label: "IRD Approved Billing" },
        { href: "/pricing/", label: "Pricing" },
      ]}
    />
  );
}
