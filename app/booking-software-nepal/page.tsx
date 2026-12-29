import type { Metadata } from "next";
import VerticalLanding from "../components/VerticalLanding";

const URL_PATH = "https://mpossoftware.com.np/booking-software-nepal/";

export const metadata: Metadata = {
  title: "Booking & Trekking Agency Software in Nepal | MPOS",
  description:
    "Booking software for trekking agencies, tour operators and hotels in Nepal: reservations, advance payments, customer records and VAT billing — supported from Pokhara.",
  keywords: [
    "trekking agency software",
    "tour booking software",
    "booking management software",
    "booking software nepal",
    "reservation software nepal",
    "trek booking system nepal",
  ],
  alternates: { canonical: "/booking-software-nepal/" },
  openGraph: {
    type: "website",
    url: URL_PATH,
    title: "Booking & Trekking Agency Software in Nepal | MPOS",
    description:
      "Booking software for trekking agencies, tour operators and hotels in Nepal: reservations, advance payments, customer records and VAT billing — supported from Pokhara.",
  },
};

export default function Page() {
  return (
    <VerticalLanding
      eyebrow="BOOKING & AGENCY SOFTWARE"
      h1="Booking Software for Trekking Agencies & Tours in Nepal"
      sub="Reservations, advance payments, customer records and VAT invoicing on one system — the same booking engine that runs hotel front desks, configured for how your agency sells treks, tours and packages. Built in Nepal, supported from Pokhara."
      url={URL_PATH}
      waMessage="Hi MPOS, I'd like a demo of the booking software for my agency."
      features={[
        {
          title: "Reservations & availability",
          body: "Record every booking with dates, package, party size and status — see what is confirmed, pending or cancelled without opening a second spreadsheet.",
        },
        {
          title: "Advance payments & deposits",
          body: "Take an advance against a booking, record it against the customer, and settle the balance at departure. Outstanding amounts stay visible until they are cleared.",
        },
        {
          title: "Customer records",
          body: "Traveller details, contact history, past bookings and preferences in one file — so repeat clients and referral questions take seconds to answer.",
        },
        {
          title: "Billing with VAT & PAN",
          body: "Invoices for corporate clients and agents carry your PAN and VAT details with sequential numbering, in the formats Nepali accountants expect.",
        },
        {
          title: "Season & route reports",
          body: "Bookings and revenue by departure date, package, season and staff — see which routes sell, which months are thin, and what is still owed.",
        },
        {
          title: "Works when the internet does not",
          body: "Runs on your own office network, so bookings and billing keep working through outages — important for agencies operating out of Pokhara and the trekking regions.",
        },
      ]}
      shots={[
        {
          src: "/product/reports.webp",
          alt: "MPOS reports screen showing bookings and sales by period",
          cap: "Bookings & revenue reports",
        },
        {
          src: "/product/ledger.webp",
          alt: "MPOS ledger screen showing customer balances and payments",
          cap: "Deposits & balance tracking",
        },
        {
          src: "/product/dashboard.webp",
          alt: "MPOS business dashboard with daily totals",
          cap: "Daily business dashboard",
        },
      ]}
      whoFor={[
        {
          name: "Trekking agencies",
          note: "Departure dates, group bookings, per-person advance payments and traveller records for routes across Gandaki and beyond.",
        },
        {
          name: "Tour operators",
          note: "Package quotations, agent bookings and corporate clients who need VAT invoices — billed from the same system.",
        },
        {
          name: "Hotels & lodges",
          note: "Room reservations with deposits and availability, linked to restaurant billing on the same platform.",
        },
        {
          name: "Activity & adventure operators",
          note: "Rafting, paragliding, day trips — timed slots, capacity and payments without double-booking.",
        },
      ]}
      pricing="MPOS Full Module is Rs 25,000 for the first year and Rs 15,000 per year after that — reservations, billing, inventory and reports included. Hardware and on-site setup are quoted separately for your office."
      faq={[
        {
          q: "Is there dedicated trekking agency software in Nepal?",
          a: "MPOS does not sell a separate trekking product — the reservation, deposit and customer-record modules are configured around how your agency books: departure dates, party sizes, advances and balances. You see it working on your own booking sheet during the demo.",
        },
        {
          q: "Can it record advance payments against a booking?",
          a: "Yes. An advance is recorded against the booking and the customer's balance, and the remaining amount is settled at billing. Outstanding deposits and balances stay visible in reports until cleared.",
        },
        {
          q: "Does booking software work without internet in Nepal?",
          a: "MPOS runs on your own office network, so taking bookings, printing invoices and checking availability continue when the internet drops. This matters for agencies in Pokhara and along routes with unreliable connectivity.",
        },
        {
          q: "Can I issue VAT invoices to corporate clients?",
          a: "Yes — invoices carry your PAN and VAT details with sequential bill numbering in Nepali formats. Confirm the current IRD requirements with your accountant during evaluation and we will configure the format to match.",
        },
        {
          q: "How long does setup take?",
          a: "Most agencies are live within a few days: we import your customer and package list, configure bookings and deposits, train your staff in English or Nepali on site, and support you from the Pokhara office afterwards.",
        },
      ]}
      links={[
        { href: "/hotel-management-software/", label: "Hotel Management Software" },
        { href: "/banquet-management-software/", label: "Banquet & Event Software" },
        { href: "/pos-software-nepal/", label: "POS Software in Nepal" },
        { href: "/pricing/", label: "Pricing" },
        { href: "/contact/", label: "Request a Demo" },
      ]}
    />
  );
}
