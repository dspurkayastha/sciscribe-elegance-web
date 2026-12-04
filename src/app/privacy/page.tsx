import type { Metadata } from "next";
import Link from "next/link";
import Legal from "@/components/Legal";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy policy" };

export default function Privacy() {
  return (
    <Legal title="Privacy" lede="What we collect, why, and the choices you have.">
      <p>{site.legalName} (&quot;SciScribe&quot;, &quot;we&quot;) handles personal data in line with India&apos;s Digital Personal Data Protection Act, 2023 and, for visitors from Europe and the UK, the GDPR. This policy explains how.</p>
      <h2>What we collect</h2>
      <ul>
        <li><b>What you send us:</b> your name, email, optional phone number, discipline, the service you&apos;re interested in, your deadline, your message and any file you attach to an enquiry.</li>
        <li><b>Project material:</b> drafts, data and documents you share for the work you order.</li>
        <li><b>Billing details:</b> what we need to invoice you and receive payment. We don&apos;t store card numbers; payments are handled by your bank or payment provider.</li>
        <li><b>Feedback</b> you choose to give us.</li>
        <li><b>Usage data:</b> pages visited, device and approximate location, through Google Analytics and Google Ads, as described below.</li>
      </ul>
      <h2>Why we use it</h2>
      <ul>
        <li>To reply to your enquiry, quote, deliver the work and invoice you.</li>
        <li>To meet legal and tax obligations.</li>
        <li>To understand which pages help visitors and to measure our advertising, if you allow it.</li>
      </ul>
      <p>We don&apos;t sell your data, and we don&apos;t use your project material for anything except your project.</p>
      <h2>Where it is kept</h2>
      <p>Enquiries, feedback and attached files are stored in Google Firebase (Cloud Firestore and Cloud Storage), operated by Google. Email is handled by our email provider. These providers process data for us under their own security and privacy terms.</p>
      <h2>Cookies, analytics and ads</h2>
      <p>We use Google Analytics to measure site use and the Google tag for Google Ads to measure enquiries that come from our ads. Both may set cookies. The banner on your first visit lets you accept or decline them; the site works the same either way. Visitors in the European Economic Area, the UK and Switzerland are opted out until they accept. To change your choice, clear this site&apos;s data in your browser and choose again when the banner returns. You can also use Google&apos;s ad settings to control ad personalisation.</p>
      <h2>How long we keep it</h2>
      <p>We delete your project files from our systems once the 7-day revision window after delivery closes. Files attached to an enquiry that doesn&apos;t become a project are deleted once the enquiry is closed. We keep enquiry details for up to two years, and invoices as long as tax law requires.</p>
      <h2>Your rights</h2>
      <p>You can ask to see, correct or delete your personal data, withdraw consent, or nominate someone to act for you. Email <a href={`mailto:${site.grievanceOfficer.email}`}>{site.grievanceOfficer.email}</a> and we&apos;ll respond within 30 days.</p>
      <h2>Grievance officer</h2>
      <p>{site.grievanceOfficer.name}, {site.legalName}, {site.registeredOffice}. Email <a href={`mailto:${site.grievanceOfficer.email}`}>{site.grievanceOfficer.email}</a>. See <Link href="/grievance">Grievances</Link> for how complaints are handled. If you&apos;re not satisfied, you may complain to the Data Protection Board of India.</p>
      <h2>Changes</h2>
      <p>We may update this policy and will change the date at the top when we do.</p>
    </Legal>
  );
}
