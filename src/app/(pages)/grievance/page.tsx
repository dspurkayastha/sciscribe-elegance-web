import type { Metadata } from "next";
import Legal from "@/components/Legal";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Grievances" };

export default function Grievance() {
  return (
    <Legal title="Grievances" lede="How to raise a complaint about our service or your personal data.">
      <h2>Grievance officer</h2>
      <ul>
        <li>{site.grievanceOfficer.name}</li>
        <li>{site.legalName}, {site.registeredOfficeShort}</li>
        <li>Email: <a href={`mailto:${site.grievanceOfficer.email}`}>{site.grievanceOfficer.email}</a></li>
        <li>Phone: <a href={site.phoneHref}>{site.phone}</a></li>
      </ul>
      <h2>What happens</h2>
      <ol>
        <li>Email the grievance officer with your name, contact details, invoice number if any, and what went wrong.</li>
        <li>We acknowledge your complaint within 48 hours.</li>
        <li>We aim to resolve it within 30 days and tell you what we decided and why.</li>
      </ol>
      <p>If your complaint is about personal data and you&apos;re not satisfied with our answer, you may approach the Data Protection Board of India. For consumer complaints you may use the National Consumer Helpline or the consumer commission.</p>
    </Legal>
  );
}
