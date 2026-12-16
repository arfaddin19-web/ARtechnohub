import type { Metadata } from "next";
import SeoLandingPage from "../components/SeoLandingPage";

export const metadata: Metadata = {
  title: "Inventory Management Software in Nepal | MPOS",
  description: "MPOS inventory connects purchasing, stock, transfers, consumption and reporting with billing and business operations.",
  keywords: ["inventory management software nepal", "stock management software nepal", "inventory software nepal", "stock software nepal", "मालसामान सफ्टवेयर"],
  alternates: { canonical: "https://mpossoftware.com.np/inventory-management-software/" },
};

const sections = [
  { title: "Stock & purchases", body: "Track what comes in and what goes out, with suppliers and purchase records kept together.", items: ["Purchase entries", "Supplier records", "Stock movement", "Low-stock visibility"] },
  { title: "Items & recipes", body: "Manage items, units, categories and recipes so stock updates when you sell.", items: ["Item and unit setup", "Categories and groups", "Recipe and consumption", "Wastage tracking"] },
  { title: "Reports & reconciliation", body: "Match stock movement against sales and purchases to find gaps early.", items: ["Stock valuation", "Movement history", "Consumption reports", "Reconciliation with sales"] },
];

const links = [
  { href: "/billing-software-nepal/", label: "Billing Software Nepal" },
  { href: "/products/masterpos/", label: "MPOS Restaurant Software" },
  { href: "/contact/", label: "Request a Demo" },
];

const faq = [
  { q: "What is inventory management software?", a: "It records what comes in, what goes out and what is left, covering purchases, suppliers, transfers between locations, stock adjustments and valuation, so stock figures come from transactions rather than a count at month end." },
  { q: "Can MPOS track stock across more than one location?", a: "Yes. Warehouses are supported with confirmed warehouse-to-warehouse transfers, so stock is held against a location rather than in a single unnamed total." },
  { q: "Can MPOS cost a dish from its recipe?", a: "Yes. Products carry bill-of-materials recipe lines, so selling a dish consumes its ingredients, and the recipe sourcing report shows how a dish is built from stock." },
  { q: "How do I correct a stock count?", a: "Stock adjustment is raised against a count sheet and posted. It is a numbered document with its own audit trail rather than an edit to a figure, so the correction remains explainable." },
  { q: "Can I see when an item needs reordering?", a: "A reorder report lists items against their configured levels, alongside stock summary, stock valuation and the movement ledger." },
  { q: "Does inventory connect to the accounting?", a: "Yes. Double-entry accounting runs underneath the system with automatic ledgers for parties, customers and payment modes. Stock adjustment posting to accounts is opt-in rather than automatic, so you control when it happens." },
];

export default function Page() {
  return <SeoLandingPage eyebrow="INVENTORY MANAGEMENT SOFTWARE" h1="Inventory Management Software for Businesses" intro="MPOS inventory connects purchasing, stock, transfers, consumption and reporting with billing and business operations." url="https://mpossoftware.com.np/inventory-management-software/" sections={sections} links={links} faq={faq} />;
}