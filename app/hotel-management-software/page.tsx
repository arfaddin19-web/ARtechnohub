import type { Metadata } from "next";
import SeoLandingPage from "../components/SeoLandingPage";

export const metadata: Metadata = {
  title: "Hotel Management Software in Nepal | MPOS",
  description: "MPOS Software helps hotels connect room operations, guest billing, restaurant charges, staff workflows and management reporting in one business system.",
  keywords: ["hotel management software nepal", "hotel software nepal", "hotel PMS nepal", "hotel booking software nepal", "hotel billing software nepal", "होटल व्यवस्थापन सफ्टवेयर"],
  alternates: { canonical: "https://mpossoftware.com.np/hotel-management-software/" },
};

const sections = [
  { title: "Front office & reservations", body: "Manage arrivals, departures, room status and guest records from one front-desk screen.", items: ["Reservations and availability", "Check-in and check-out", "Room status at a glance", "Guest profiles and folios"] },
  { title: "Rooms & housekeeping", body: "Keep front office and housekeeping working from the same room information.", items: ["Room and rate setup", "Housekeeping status", "Room moves and extensions", "Maintenance notes"] },
  { title: "Billing & reporting", body: "Combine room charges and outlet charges into clean guest billing and reports.", items: ["Guest folios and payments", "Restaurant and outlet charges", "Occupancy and revenue reports", "Staff and management reports"] },
];

const links = [
  { href: "/hotel-pos-software/", label: "Hotel POS Software" },
  { href: "/booking-software-nepal/", label: "Booking & Trekking Software" },
  { href: "/products/hotel/", label: "MPOS Hotel" },
  { href: "/contact/", label: "Request a Demo" },
];

const faq = [
  { q: "What is hotel management software?", a: "It connects reservations, front-office check-in and check-out, room status, housekeeping, guest folios and reporting so the desk and the property work from one record rather than several." },
  { q: "Does MPOS handle reservations and availability?", a: "Reservations cover room types, rates, availability, deposits and cancellations, and the front-desk workflow moves a guest through check-in and check-out against a folio." },
  { q: "Is housekeeping included?", a: "Yes. Room cleaning, inspection and status changes are tracked, so front office and housekeeping work from the same room list rather than a separate sheet that has to be reconciled." },
  { q: "Can a hotel run its restaurant and front desk on the same system?", a: "Yes. That is the main advantage of an integrated setup — outlet sales, room charges and property reports come from one record instead of two systems that must be matched up." },
  { q: "Does MPOS report occupancy and revenue?", a: "Occupancy and revenue reports sit alongside outlet sales, payment summaries and the full accounts set including trial balance, profit and loss and balance sheet." },
  { q: "Can charges from more than one outlet go to one guest folio?", a: "Yes. Outlet charges can be posted to the guest folio so the front desk settles everything at check-out, with cash sales kept separate from account sales." },
];

export default function Page() {
  return <SeoLandingPage eyebrow="HOTEL MANAGEMENT SOFTWARE" h1="Hotel Management Software for Nepal" intro="MPOS Software helps hotels connect room operations, guest billing, restaurant charges, staff workflows and management reporting in one business system." url="https://mpossoftware.com.np/hotel-management-software/" sections={sections} links={links} faq={faq} />;
}