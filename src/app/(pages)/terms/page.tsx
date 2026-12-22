import type { Metadata } from "next";
import Link from "next/link";
import Legal from "@/components/Legal";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms and conditions" };

export default function Terms() {
  return (
    <Legal title="Terms" lede={`The terms on which ${site.legalName} provides its website and services.`}>
      <p>These terms govern your use of this website and of the services of {site.legalName} (&quot;SciScribe&quot;, &quot;we&quot;). By using the website or ordering a service, you agree to them.</p>
      <h2>1. Services</h2>
      <p>SciScribe provides editing, proofreading, statistical analysis, figure design, formatting and publication support for research written by its authors. Services are delivered online; we don&apos;t ship physical goods. What we will and won&apos;t do is set out in <Link href="/our-line">Our line</Link>, which forms part of these terms.</p>
      <h2>2. Orders and delivery</h2>
      <p>When you order a service you agree to give accurate information about your project, pay the agreed fee and answer reasonable questions during the work. Each order is defined by the written quote you approve. Timelines in a quote are our best estimate and depend on the project&apos;s complexity and on timely replies from you.</p>
      <h2>3. Fees and payment</h2>
      <p>Prices on this website are in Indian rupees, with US dollar prices for clients outside India. GST and other applicable taxes are charged in addition to the listed price. Payment is due in advance unless your quote says otherwise; projects over ₹50,000 may be paid 50% upfront and 50% on delivery.</p>
      <h2>4. Ownership</h2>
      <p>You keep ownership of everything you send us and of the final work. You confirm that you have the right to share it with us. You give us a limited licence to use it only to provide the service you ordered. We claim no authorship or credit.</p>
      <h2>5. Confidentiality</h2>
      <p>We treat your documents and data as confidential and don&apos;t share, publish or reuse them without your permission, except where needed to deliver the service or where the law requires it. On request, we sign a non-disclosure agreement with you before you share any material. We delete your project files once the 7-day revision window after delivery closes, so keep your own copies.</p>
      <h2>6. Academic integrity</h2>
      <p>You are responsible for following the rules of your university, journal or funder, including any declaration of editing or statistical help. We may decline or stop work that would breach <Link href="/our-line">Our line</Link>; any refund then follows the <Link href="/refund">refund policy</Link>.</p>
      <h2>7. Revisions</h2>
      <p>Up to two rounds of revisions within 7 days of delivery are included, as long as the requests are within the scope of the original order.</p>
      <h2>8. No guarantee of outcome</h2>
      <p>We don&apos;t guarantee acceptance by a journal, a pass from examiners or any particular result. Those decisions belong to editors, reviewers and institutions.</p>
      <h2>9. Limitation of liability</h2>
      <p>To the extent the law allows, our total liability for any order is limited to the fee you paid for it, and we aren&apos;t liable for indirect or consequential loss, including loss of data, opportunity or reputation.</p>
      <h2>10. Website content</h2>
      <p>The text, design and images of this website belong to SciScribe and may not be copied without permission.</p>
      <h2>11. Changes</h2>
      <p>We may update these terms. The version on this page, with its date, applies to new orders from that date.</p>
      <h2>12. Governing law</h2>
      <p>These terms are governed by the laws of India. Courts in Assam have jurisdiction, subject to any rights you have under consumer law.</p>
      <h2>13. Contact</h2>
      <p>{site.legalName}, {site.registeredOffice}. Email <a href={`mailto:${site.email}`}>{site.email}</a>, phone <a href={site.phoneHref}>{site.phone}</a>. For complaints, see <Link href="/grievance">Grievances</Link>.</p>
    </Legal>
  );
}
