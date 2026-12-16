import type { Metadata } from "next";
import SeoLandingPage from "../components/SeoLandingPage";

export const metadata: Metadata = {
  title: "IRD Approved Billing Software in Nepal | CBMS & VAT Invoices | MPOS",
  description:
    "What IRD approved billing software means in Nepal, how the Central Billing Monitoring System (CBMS) works, what your bill must show, and what to check before you buy.",
  keywords: [
    "ird approved billing software nepal",
    "ird approved billing software",
    "ird approved billing software list",
    "cbms billing software nepal",
    "ird billing software nepal",
    "e billing software nepal",
    "vat invoice software nepal",
    "ird approved software",
  ],
  alternates: { canonical: "https://mpossoftware.com.np/ird-approved-billing-software-nepal/" },
};

const BASE = "https://mpossoftware.com.np/ird-approved-billing-software-nepal/";

const sections = [
  {
    title: "What IRD approved actually means",
    body: "The Inland Revenue Department (IRD) keeps a register of electronic billing applications enlisted under Nepal's Electronic Invoice Procedure. Software on that register may issue computerised VAT invoices. Software that is not on it cannot, no matter how good the rest of the product is.",
    items: [
      "The register is published by the IRD, not by the vendor",
      "Enlistment applies to the specific application, not the company",
      "Ask for the enlistment reference, not a verbal assurance",
      "Check the current register before you sign anything",
    ],
  },
  {
    title: "CBMS: where your bills go",
    body: "The Central Billing Monitoring System (CBMS) is the IRD's platform that receives electronic invoices from enlisted billing software. Once your business is in scope, invoices have to reach it rather than staying only on your own computer.",
    items: [
      "CBMS portal operated by the IRD",
      "Invoices submitted electronically from your billing system",
      "Scope has been introduced in phases by turnover and sector",
      "Compliance affects how you file and reconcile VAT",
    ],
  },
  {
    title: "What a compliant bill must show",
    body: "A VAT invoice issued in Nepal has to carry enough detail for the buyer, the seller and the IRD to read the same transaction. Missing fields are the most common reason a bill is questioned later.",
    items: [
      "Business name, address and PAN or VAT number",
      "Buyer details where required",
      "Description of goods or services sold",
      "Taxable value, VAT rate and VAT amount",
      "Bill number issued in a consistent sequence",
      "Date of issue",
    ],
  },
  {
    title: "Numbering and records",
    body: "Bills must be issued in sequence without unexplained gaps or duplicated numbers. Manual books make this difficult to sustain, because pages get skipped or a second book gets opened at the same counter.",
    items: [
      "One continuous sequence per counter or series",
      "No unexplained gaps in the sequence",
      "Every bill retained for the required period",
      "Corrections kept visible rather than overwritten",
    ],
  },
  {
    title: "What to ask any billing software vendor",
    body: "Vendors in Nepal use the phrase IRD approved loosely. These questions separate a listed application from a sales claim.",
    items: [
      "Is the application on the current IRD register? What is the reference?",
      "Does it submit invoices to CBMS, and how is that configured?",
      "Which bill formats and fields does it support?",
      "How does it enforce sequential bill numbering?",
      "What happens to billing if the internet connection drops?",
      "What support is included, and who answers when a bill fails?",
    ],
  },
  {
    title: "How MPOS handles Nepali billing",
    body: "MPOS from MPOS Software is built around Nepali billing practice: business details such as PAN and VAT on the bill, configurable bill formats, automatic sequential numbering and sales reporting that matches the bills you issued.",
    items: [
      "PAN and VAT business details on the bill",
      "Configurable bill formats",
      "Automatic sequential bill numbering",
      "Discounts, adjustments and multiple payment methods",
      "Sales and VAT summaries for accounting",
      "Local setup and support from Pokhara",
    ],
  },
];

const table = {
  caption: "Before you buy: what to check in any Nepal billing software",
  head: ["What to check", "Why it matters", "How to verify"],
  rows: [
    [
      "IRD enlistment",
      "Only listed applications may issue computerised VAT invoices.",
      "Ask for the enlistment reference and confirm it on the IRD register.",
    ],
    [
      "CBMS connection",
      "In scope businesses must send invoices to the Central Billing Monitoring System.",
      "Ask the vendor to show a live submission, not a screenshot.",
    ],
    [
      "Required bill fields",
      "A bill missing PAN, VAT breakdown or description invites questions at filing time.",
      "Print a sample bill and check it field by field.",
    ],
    [
      "Sequential numbering",
      "Gaps or duplicates in the sequence are a standard audit finding.",
      "Issue ten bills in a row and confirm the sequence holds.",
    ],
    [
      "Behaviour offline",
      "Billing must continue when the connection drops, then reconcile afterwards.",
      "Unplug the internet during the demo and keep billing.",
    ],
    [
      "Records retention",
      "Bills and records must be kept for the required period and be retrievable.",
      "Search for last month's bill by number and by customer.",
    ],
    [
      "Local support",
      "A failed billing counter during dinner service cannot wait for an email ticket.",
      "Ask where the team is based and the normal response time.",
    ],
  ],
};

const faq = [
  {
    q: "What is IRD approved billing software in Nepal?",
    a: "It is a billing application that has been enlisted by the Inland Revenue Department under Nepal's Electronic Invoice Procedure. Only applications on that register may issue computerised VAT invoices. The register is published by the IRD, so verify any vendor's claim against it directly.",
  },
  {
    q: "What is CBMS in Nepal?",
    a: "CBMS is the Central Billing Monitoring System, the IRD's platform that receives electronic invoices from enlisted billing software. Businesses within the phased scope are required to route invoices through it rather than keeping them only on their own systems.",
  },
  {
    q: "How do I check if billing software is IRD approved?",
    a: "Ask the vendor for the enlistment reference for the specific application you are buying, then confirm it against the register published by the Inland Revenue Department. Enlistment attaches to the application rather than to the company, so a listed product does not automatically make every product from that vendor listed.",
  },
  {
    q: "Does MPOS issue IRD compliant bills?",
    a: "MPOS supports Nepali billing practice including PAN and VAT business details, configurable bill formats, automatic sequential numbering and sales reporting. Because enlistment status and CBMS requirements change, confirm the current position for the exact MPOS configuration you are buying with MPOS Software and your accountant before purchase.",
  },
  {
    q: "Which businesses must use IRD listed billing software?",
    a: "Requirements have been introduced in phases based on turnover and sector, with thresholds and timelines set by the IRD and the Finance Act. Check the current rules for your own registration with the IRD or a qualified accountant rather than relying on a summary.",
  },
  {
    q: "What happens if my bills have gaps in the numbering?",
    a: "Unexplained gaps or duplicated bill numbers are a standard finding during a review, because they suggest sales that were never recorded. Software that assigns the next number automatically removes most of this risk.",
  },
];

export default function Page() {
  return (
    <SeoLandingPage
      eyebrow="IRD APPROVED BILLING SOFTWARE · NEPAL"
      h1="IRD Approved Billing Software in Nepal"
      intro="Before you buy billing software in Nepal, check three things: whether the application is on the IRD register, whether it connects to the Central Billing Monitoring System, and whether the bills it prints carry every required field. This page explains all three."
      url={BASE}
      sections={sections}
      table={table}
      faq={faq}
      links={[
        { href: "/billing-software-nepal/", label: "Billing Software Nepal" },
        { href: "/pos-software-nepal/", label: "POS Software Nepal" },
        { href: "/blog/vat-billing-nepal-restaurants/", label: "VAT & Bill Numbering Guide" },
        { href: "/contact/", label: "Talk to MPOS Software" },
      ]}
    />
  );
}
