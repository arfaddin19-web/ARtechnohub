import type { Metadata } from "next";
import SeoLandingPage from "../components/SeoLandingPage";

export const metadata: Metadata = {
  title: "Restaurant POS Software in Nepal | MPOS",
  description: "MPOS is restaurant POS software for Nepal, connecting table management, waiter orders, KOT, BOT, billing, inventory and reporting in one system.",
  keywords: ["restaurant pos software nepal", "restaurant pos nepal", "restaurant software nepal", "restaurant ko software", "restaurant billing software nepal", "रेस्टुरेन्ट पोस सफ्टवेयर"],
  alternates: { canonical: "https://mpossoftware.com.np/restaurant-pos-software/" },
};

const sections = [
  { title: "Tables & orders", body: "Manage restaurant tables and orders from a workflow designed for busy service.", items: ["Table status and floor management","Waiter order punching","Merge and transfer tables","Split bills by items or guests"] },
  { title: "Kitchen & bar workflow", body: "Send the right order information to the appropriate ready location.", items: ["KOT for kitchen","BOT for bar","Order routing","Print status and reprint controls"] },
  { title: "Billing & management", body: "Finish the service cycle with connected billing and management information.", items: ["Fast restaurant billing","Multiple payment methods","Inventory connection","Sales and operational reports"] },
];

const links = [
  { href: "/restaurant-management-software-pokhara/", label: "Restaurant Software in Pokhara" },
  { href: "/restaurant-software-gandaki/", label: "Restaurant Software in Gandaki" },
  { href: "/products/masterpos/", label: "MPOS Product Details" },
  { href: "/pos-software-nepal/", label: "POS Software" },
  { href: "/billing-software-nepal/", label: "Billing Software" },
];

const faq = [
  { q: "What is restaurant POS software?", a: "It covers the full service cycle — table and counter orders, KOT to the kitchen, billing and payment, then sales reporting — with inventory and staff connected rather than living in separate tools." },
  { q: "Can MPOS split a bill between guests?", a: "Yes. An order can be split by item or by guest, and partial or advance payments recorded against each part before the final consolidated bill is printed." },
  { q: "How does MPOS send orders to the kitchen?", a: "KOTs are generated from the order already entered and sent incrementally, so only items that have not yet been printed go out on the next ticket. Separate destinations can be configured for kitchen and bar." },
  { q: "Does MPOS work if the internet goes down?", a: "MPOS is deployed on-site and is designed to be offline-capable, syncing to a central database. Confirm the exact deployment for your setup with MPOS Software during the demo." },
  { q: "Can I run more than one branch?", a: "Yes. MPOS carries company and branch structure with role permissions, so multiple outlets are managed in one system instead of reconciling separate machines." },
  { q: "How much does restaurant POS software cost in Nepal?", a: "It depends on modules, terminals, deployment, hardware and support. Request a quotation that separates software, hardware, implementation, training and annual support so you can compare fairly." },
];

export default function Page() {
  return <SeoLandingPage eyebrow="RESTAURANT POS SOFTWARE IN NEPAL" h1="Restaurant POS & Management Software" intro="MPOS is restaurant POS software for Nepal, connecting table management, waiter orders, KOT, BOT, billing, inventory and reporting in one system." url="https://mpossoftware.com.np/restaurant-pos-software/" sections={sections} links={links} faq={faq} />;
}
