import type { Metadata } from "next";
import SeoLandingPage from "../components/SeoLandingPage";

export const metadata: Metadata = {
  title: "POS Software in Nepal | Point of Sale System | MPOS",
  description: "MPOS is point-of-sale and business management software from MPOS Software for restaurants, hotels, banquets, spas, salons and growing businesses in Nepal.",
  keywords: ["pos software nepal", "point of sale software nepal", "pos system nepal", "billing pos nepal", "restaurant pos nepal", "पीओएस सफ्टवेयर"],
  alternates: { canonical: "https://mpossoftware.com.np/pos-software-nepal/" },
};

export default function Page() {
  return (
    <SeoLandingPage
      eyebrow="POS SOFTWARE IN NEPAL"
      h1="POS Software Built for Businesses in Nepal"
      intro="MPOS is point-of-sale and business management software from MPOS Software for restaurants, hotels, banquets, spas, salons and growing businesses in Nepal."
      url="https://mpossoftware.com.np/pos-software-nepal/"
      faq={[
        { q: "What is the best POS software in Nepal?", a: "There is no single best system for every business. Compare POS software against your daily workflow, how it behaves when the internet drops, and how fast you can get local support. MPOS from MPOS Software in Pokhara can be demonstrated against your own billing flow." },
        { q: "Does POS software work without internet in Nepal?", a: "Connectivity in Nepal can be unreliable, so offline or local-network billing is a question to ask every vendor. Confirm what happens to billing and KOT printing if your internet connection drops." },
        { q: "How much does POS software cost in Nepal?", a: "Price depends on the modules you need, the number of terminals and users, deployment method, hardware, training and annual support. Ask for a written quotation that separates one-time and recurring costs." },
        { q: "Can POS software handle VAT and IRD billing in Nepal?", a: "Yes, if it is configured for Nepali billing. Check that the system supports your PAN and VAT details, configurable bill formats and consistent bill numbering, and confirm the current requirements with your accountant." },
        { q: "Which businesses use MPOS POS software?", a: "MPOS is used by restaurants, hotels, spas, salons, banquets and payroll-driven businesses across Nepal, with modules that share one set of billing, inventory and reporting data." },
      ]}
      sections={[{"title":"Complete point of sale","body":"Manage sales from the point of transaction while keeping operational data available for reporting and management.","items":["POS billing","Orders and payments","Customer management","Sales reports"]},{"title":"Restaurant-ready workflows","body":"For food businesses, MPOS connects tables and orders with kitchen and bar workflows.","items":["Table management","KOT and BOT","Merge and transfer","Split bills and item-based billing"]},{"title":"Beyond the counter","body":"POS data can connect with other business operations so owners have a more complete view.","items":["Inventory","Staff and payroll","Expenses and reporting","Multiple users and terminals"]}]}
      links={[{"href":"/billing-software-nepal/","label":"Billing Software"},{"href":"/restaurant-pos-software/","label":"Restaurant POS"}]}
    />
  );
}
