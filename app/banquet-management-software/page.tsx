import type { Metadata } from "next";
import SeoLandingPage from "../components/SeoLandingPage";

export const metadata: Metadata = {
  title: "Banquet Management Software in Nepal | MPOS",
  description: "MPOS helps banquet and event businesses manage bookings, customers, packages, payments, event billing and operational reporting in one system.",
  keywords: ["banquet management software nepal", "banquet software nepal", "event management software nepal", "hall booking software nepal", "banquet billing software", "बैंक्वेट सफ्टवेयर"],
  alternates: { canonical: "https://mpossoftware.com.np/banquet-management-software/" },
};

const sections = [
  { title: "Enquiries & bookings", body: "Track every event enquiry from first contact to confirmed booking without spreadsheets.", items: ["Event date and time", "Hall and venue availability", "Guest count and deposits", "Booking status"] },
  { title: "Packages & menus", body: "Build reusable event packages and menus that are quick to quote and adjust.", items: ["Food and beverage packages", "Customisable menus", "Optional extras and services", "Reusable templates"] },
  { title: "Event billing & reports", body: "Move from quotation to advance, final bill and settlement with clear records.", items: ["Quotations and advances", "Final event billing", "Outstanding balances", "Event and revenue reports"] },
];

const links = [
  { href: "/hotel-management-software/", label: "Hotel Management Software" },
  { href: "/products/banquet/", label: "MPOS Banquet" },
  { href: "/contact/", label: "Request a Demo" },
];

const faq = [
  { q: "What is banquet management software?", a: "It tracks an event venue from the first enquiry through hall availability, booking, packages, deposits, event-day changes and final settlement, instead of keeping the pipeline in a notebook or spreadsheet." },
  { q: "Can MPOS check hall availability before confirming a booking?", a: "Yes. Halls and event spaces carry availability and booking status, so an enquiry can be checked against existing bookings before it is confirmed and a deposit is taken." },
  { q: "How are banquet payments handled?", a: "The flow moves from quotation to advance or deposit, then final billing after the event, with outstanding balances tracked until settlement. Sales returns are available where an item is reversed." },
  { q: "Can I build reusable event packages and menus?", a: "Yes. Packages combine food, beverages, services and optional extras as reusable templates that can then be adjusted for a specific event, which makes quoting fast and consistent." },
  { q: "Does banquet billing connect to restaurant service during an event?", a: "Yes. Banquet and restaurant share the MPOS platform, so service during the event runs through the same order and KOT flow rather than a separate sheet that has to be reconciled afterwards." },
  { q: "Can I see which events were actually profitable?", a: "Event and revenue reporting sit alongside sales profitability and ranking, so performance can be reviewed by event rather than only by period." },
];

export default function Page() {
  return <SeoLandingPage eyebrow="BANQUET MANAGEMENT SOFTWARE" h1="Banquet Management Software for Events & Venues" intro="MPOS helps banquet and event businesses manage bookings, customers, packages, payments, event billing and operational reporting in one system." url="https://mpossoftware.com.np/banquet-management-software/" sections={sections} links={links} faq={faq} />;
}