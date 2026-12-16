import type { Metadata } from "next";
import SeoLandingPage from "../components/SeoLandingPage";

export const metadata: Metadata = {
  title: "Payroll Software in Nepal | MPOS",
  description: "MPOS payroll helps businesses manage employee attendance, leave, salary components, deductions, advances, payslips and payroll reporting.",
  keywords: ["payroll software nepal", "salary software nepal", "hr software nepal", "attendance software nepal", "तलब सफ्टवेयर नेपाल"],
  alternates: { canonical: "https://mpossoftware.com.np/payroll-software-nepal/" },
};

const sections = [
  { title: "Employees & attendance", body: "Keep employee records, shifts, attendance and leave in one place.", items: ["Employee profiles and contracts", "Attendance and shifts", "Leave requests and balances", "Departments and roles"] },
  { title: "Payroll processing", body: "Calculate salary from verified attendance and your salary structure.", items: ["Earnings and allowances", "Deductions and advances", "Paid leave handling", "Payslip generation"] },
  { title: "Reports & control", body: "Review payroll before release and keep clear records for each period.", items: ["Payroll summaries", "Salary and deduction reports", "Advance and recovery tracking", "Period-wise records"] },
];

const links = [
  { href: "/products/hr-payroll/", label: "MPOS HR & Payroll" },
  { href: "/billing-software-nepal/", label: "Billing Software Nepal" },
  { href: "/contact/", label: "Request a Demo" },
];

const faq = [
  { q: "What is payroll software?", a: "It calculates salary from verified attendance and a defined salary structure, then handles advances, deductions, payslips and records, so month end is a review rather than a rebuild." },
  { q: "Can payroll run inside MPOS or on its own?", a: "MPOS HR and payroll can run as part of the business suite or standalone for organisations that only need HR and payroll, because the modules are licensed separately." },
  { q: "How is salary calculated?", a: "From the verified monthly attendance record and the defined salary structure, including earnings, allowances, paid leave, deductions and advances." },
  { q: "Can I review payroll before paying it?", a: "Yes. The run moves through calculate, review and recompute before approval and payment, so the figures can be checked before any money is released." },
  { q: "Are payslips produced automatically?", a: "Payslips are generated as part of the payroll run, and bank account export is available for businesses that pay through a bank." },
  { q: "Does MPOS handle staff advances?", a: "Yes. Advances are recorded with their recovery, reported separately, and visible during the payroll run so deductions are applied correctly." },
];

export default function Page() {
  return <SeoLandingPage eyebrow="PAYROLL SOFTWARE NEPAL" h1="Payroll Software for Businesses in Nepal" intro="MPOS payroll helps businesses manage employee attendance, leave, salary components, deductions, advances, payslips and payroll reporting." url="https://mpossoftware.com.np/payroll-software-nepal/" sections={sections} links={links} faq={faq} />;
}