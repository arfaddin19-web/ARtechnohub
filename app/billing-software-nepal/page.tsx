import type { Metadata } from "next";
import SeoLandingPage from "../components/SeoLandingPage";

export const metadata: Metadata = {
  title: "Billing Software in Nepal | MPOS Billing System",
  description: "MPOS by AR Technohub provides practical billing software for businesses in Nepal, connecting invoicing, payments, sales records and operational reporting in one system.",
  keywords: ["billing software nepal", "bill software nepal", "billing software", "invoice software nepal", "hisab software nepal", "बिलिङ सफ्टवेयर"],
  alternates: { canonical: "https://artechnohub.com.np/billing-software-nepal/" },
};

export default function Page() {
  return (
    <SeoLandingPage
      eyebrow="BILLING SOFTWARE IN NEPAL"
      h1="Billing Software for Businesses in Nepal"
      intro="MPOS by AR Technohub provides practical billing software for businesses in Nepal, connecting invoicing, payments, sales records and operational reporting in one system."
      url="https://artechnohub.com.np/billing-software-nepal/"
      faq={[
        { q: "What is billing software?", a: "Billing software creates customer bills, keeps a consistent bill sequence, calculates tax and stores every transaction so sales records can be reported without manual rewriting." },
        { q: "Which is the best billing software in Nepal?", a: "The best fit depends on your business type, the number of counters, whether you need VAT and IRD-compliant billing, and how much local support you need. Compare shortlisted systems against a normal day at your counter." },
        { q: "Do I need IRD-approved billing software in Nepal?", a: "Businesses registered for VAT need billing that meets Inland Revenue Department requirements, including correct bill formats and numbering. Confirm what applies to your registration with your accountant, and ask any vendor how their system handles it." },
        { q: "Is billing software a one-time purchase or a subscription?", a: "Both models exist in Nepal. Many systems are a one-time licence plus an annual support charge, while cloud products charge per user or terminal. Compare the total cost over a few years rather than the headline price." },
        { q: "Can MPOS bill in Nepali and handle multiple payment methods?", a: "MPOS supports configurable bill formats with business details such as PAN and VAT, plus discounts, multiple payment methods and sales reporting. AR Technohub can show the exact billing flow during a demo." },
      ]}
      sections={[{"title":"Fast business billing","body":"Create and manage customer bills efficiently while keeping sales information connected to the rest of the business.","items":["Sales billing and invoicing","Discounts and payment handling","Customer records","Sales and transaction reports"]},{"title":"Connected operations","body":"Billing can work alongside the operational modules your business uses instead of becoming a separate island.","items":["Inventory connection","User permissions","Printer support","Business-specific configuration"]},{"title":"Built for Nepal","body":"MPOS is designed around the practical needs of Nepali businesses and can be configured according to the business's billing workflow and requirements.","items":["PAN/VAT business details","Configurable bill formats","Multiple payment methods","Support for growing businesses"]}]}
      links={[{"href":"/pos-software-nepal/","label":"POS Software"},{"href":"/restaurant-pos-software/","label":"Restaurant POS"}]}
    />
  );
}
