import type { Metadata } from "next";
import SeoLandingPage from "../components/SeoLandingPage";

export const metadata: Metadata = {
  title: "Spa & Salon Management Software in Nepal | MPOS",
  description: "MPOS helps spas and salons manage appointments, services, customers, staff, billing, packages and inventory in one connected system.",
  keywords: ["spa management software nepal", "salon software nepal", "spa salon software nepal", "appointment booking software nepal", "salon billing software", "स्पा स्यालुन सफ्टवेयर"],
  alternates: { canonical: "https://mpossoftware.com.np/spa-salon-software/" },
};

const sections = [
  { title: "Appointments & walk-ins", body: "See the day by time, service and staff while keeping walk-in customers moving.", items: ["Appointment calendar", "Walk-in handling", "Service durations", "Avoid double booking"] },
  { title: "Staff & rooms", body: "Assign the right therapist and room to each service and track availability.", items: ["Therapist assignment", "Staff schedules", "Room and bed management", "Service-linked staff"] },
  { title: "Services, packages & billing", body: "Sell services, packages and products and settle billing through one clean flow.", items: ["Service and package menu", "Add-ons and products", "Customer history", "Payment tracking"] },
];

const links = [
  { href: "/products/spa/", label: "MPOS Spa & Salon" },
  { href: "/billing-software-nepal/", label: "Billing Software Nepal" },
  { href: "/contact/", label: "Request a Demo" },
];

const faq = [
  { q: "What is the best salon software in Nepal?", a: "The right salon software depends on how you book appointments, how many staff and rooms you have, and whether you sell services, packages or products. Ask vendors to show the workflow you actually use, not a generic demo." },
  { q: "Can spa and salon software manage appointments and walk-ins?", a: "Yes. Look for a calendar that shows time, service and staff together, handles walk-ins alongside booked slots, and prevents double booking of a therapist or room." },
  { q: "Does MPOS handle spa and salon billing and packages?", a: "MPOS covers services, add-ons, product sales, packages and customer history in one billing flow, with staff and room assignment linked to the service." },
  { q: "How much does salon software cost in Nepal?", a: "Cost depends on the number of staff or terminals, modules, hardware and support. Ask for a written quotation separating one-time setup from annual support so you can compare vendors fairly." },
];

export default function Page() {
  return <SeoLandingPage eyebrow="SPA SALON SOFTWARE" h1="Spa & Salon Management Software" intro="MPOS helps spas and salons manage appointments, services, customers, staff, billing, packages and inventory in one connected system." url="https://mpossoftware.com.np/spa-salon-software/" sections={sections} links={links} faq={faq} />;
}