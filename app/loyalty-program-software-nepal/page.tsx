import type { Metadata } from "next";
import SeoLandingPage from "../components/SeoLandingPage";

export const metadata: Metadata = {
  title: "Loyalty Program Software in Nepal | Points, Stamps & Rewards | MPOS",
  description:
    "MPOS loyalty software for Nepali businesses: customer members, points earned and redeemed, visit history at the counter, and configurable discount offers.",
  keywords: [
    "loyalty program software nepal",
    "loyalty software nepal",
    "customer reward software nepal",
    "points system software nepal",
    "stamp card software nepal",
    "membership software nepal",
  ],
  alternates: { canonical: "https://mpossoftware.com.np/loyalty-program-software-nepal/" },
};

const sections = [
  {
    title: "Members with a real record",
    body: "Customers are held as members against the same record the counter bills from, so a balance is visible at the moment it matters rather than dug out of a card.",
    items: [
      "Member status and membership tracking",
      "Points earned and redeemed against the record",
      "Visit history available while billing",
      "Customer balances visible at the counter",
      "Supplier and customer records held together",
    ],
  },
  {
    title: "Offers you configure once",
    body: "Discount offers are set up as records with an active toggle, then applied at the till, so a promotion does not depend on staff remembering the rules.",
    items: [
      "Discount offers with an active toggle",
      "Applied at order level",
      "Manual discount alongside offer discounts",
      "Every discount visible in the sales record",
      "Campaigns that end when you switch them off",
    ],
  },
  {
    title: "Data you can act on",
    body: "A program is only worth running if it tells you something. The record answers the questions a loyalty scheme is supposed to answer.",
    items: [
      "Which customers come back most often",
      "What repeat customers actually buy",
      "Who redeems and who never does",
      "Which offers changed behaviour",
      "Whether the regulars are the profitable ones",
    ],
  },
  {
    title: "Built into billing, not bolted on",
    body: "Because loyalty sits inside MPOS rather than in a separate tool, there is nothing to reconcile at the end of the day.",
    items: [
      "Reward issued as part of the bill",
      "No second system to sign into",
      "Stock and sales unaffected by the reward",
      "One record for billing, stock and loyalty",
      "Permissions controlled per role",
    ],
  },
];

const table = {
  caption: "Choosing a loyalty structure for your business",
  head: ["Structure", "Best for", "Typical reward"],
  rows: [
    ["Points", "Restaurants, salons and mixed retail where the bill varies", "Redeemable balance against a spend rate"],
    ["Stamp cards", "Cafés, juice shops and barbers with frequent visits", "Free item after a set number of visits"],
    ["Tiers", "Spas, hotels and higher-ticket retail", "Better benefits at spend thresholds"],
    ["Referral", "New businesses building a base", "Reward for bringing a new customer"],
  ],
};

const faq = [
  {
    q: "What is loyalty program software?",
    a: "It records customers, their reward balances and the rules for earning and redeeming, so points or stamps are issued automatically at the counter instead of being tracked on a paper card or in a register.",
  },
  {
    q: "Does MPOS have a loyalty and points system?",
    a: "Yes. Customers are held as members with points earned and redeemed against the record, visit history is visible while billing, and discount offers can be configured and applied at order level.",
  },
  {
    q: "Can customers see their own balance?",
    a: "The balance is held against the member record and shown to staff at the counter during billing, so it can be read out at the moment a reward is offered rather than looked up later.",
  },
  {
    q: "Can I set up promotional discounts myself?",
    a: "Discount offers are configured as records with an active toggle and applied at order level, alongside manual discounts where a cashier needs one. Ask to see it done during a demo rather than being told it is possible.",
  },
  {
    q: "Is loyalty included in MPOS or charged separately?",
    a: "MPOS is modular and licensed by product area, so what is included depends on the configuration you buy. Request a quotation that names the modules explicitly rather than accepting a bundle description.",
  },
  {
    q: "Does loyalty work with more than one branch?",
    a: "MPOS carries company and branch structure with role permissions, so member records can be scoped per location or shared across them, depending on how your business runs.",
  },
];

export default function Page() {
  return (
    <SeoLandingPage
      eyebrow="LOYALTY PROGRAM SOFTWARE · NEPAL"
      h1="Loyalty Program Software in Nepal"
      intro="Points, stamps and offers issued from the same record your staff bill from. MPOS keeps customer members, balances and visit history at the counter, so a reward is offered rather than forgotten."
      url="https://mpossoftware.com.np/loyalty-program-software-nepal/"
      sections={sections}
      table={table}
      faq={faq}
      links={[
        { href: "/features/customers-loyalty/", label: "Customers, Members & Offers" },
        { href: "/blog/loyalty-program-software-nepal/", label: "Choosing a Loyalty Structure" },
        { href: "/use-cases/restaurants-cafes/", label: "For Restaurants & Cafés" },
        { href: "/contact/", label: "Talk to MPOS Software" },
      ]}
    />
  );
}
