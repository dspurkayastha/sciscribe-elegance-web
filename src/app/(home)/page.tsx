import type { Viewport } from "next";
import HomeHost from "@/components/HomeHost";
import { services } from "@/components/Blocks";
import { addOns, allPackages, inr, taxNote, usd } from "@/lib/pricing";
import { promises, site } from "@/lib/site";
import { subjects } from "@/lib/subjects";
import { markup } from "@/unfold/markup";
import { V } from "@/unfold/version";
import "@/unfold/unfold.css";

export const viewport: Viewport = { themeColor: "#1d5144", viewportFit: "cover" };

const quote = (s: string) => s.replace(/'/g, "’");

// Everything the page prints comes from the same files as the other pages.
const content = {
  live: true,
  lede: "Editing, statistics and figures for theses, journal papers and systematic reviews. Every change comes back as a tracked edit, and the work stays yours.",
  kinds: "For theses, manuscripts, systematic reviews and reviewer responses in nine disciplines.",
  services: services.map((s) => [s.name, s.send, s.get]),
  subjects: subjects.map((s) => [s.name, s.short, s.work, s.slug]),
  fees: allPackages.map((p) => [p.name, p.for, inr(p.inr), usd(p.usd), p.time, p.items]),
  feelede: "Fixed packages in rupees, with US dollar prices for clients outside India.",
  taxnote: `${taxNote} Nothing is charged until you approve a written quote. Up to two rounds of revisions within 7 days of delivery are included. Add-ons, quoted separately: ${addOns.map((a) => a[0].toLowerCase() + a.slice(1)).join(", ")}.`,
  promises: promises.map((p) => [p.title, quote(p.body)]),
  sentnote: "We’ll write back with a scope and a fixed quote, usually within one working day.",
  legal: site.legalName, cin: site.cin, gstin: site.gstin, email: site.email, phone: site.phone, tel: site.phoneHref,
  office: `Registered office: ${site.registeredOffice}`,
  griev: `Grievance officer: ${site.grievanceOfficer.name}, <a href="mailto:${site.grievanceOfficer.email}">${site.grievanceOfficer.email}</a>. © ${new Date().getFullYear()} ${site.legalName}`,
  pages: { home: "/", how: "/how-we-work", services: "/services", pricing: "/pricing", subject: "/subjects/", about: "/about", terms: "/terms", privacy: "/privacy", refund: "/refund", line: "/our-line", grievance: "/grievance", feedback: "/feedback" },
};

const file = (f: string) => `/unfold/${f}?v=${V}`;
// the engine needs only the names on the plates; the rest is already in the page
const boot = `window.__ready=false;window.SITE=${JSON.stringify({ subjects: content.subjects }).replace(/</g, "\\u003c")}`;

export default function Home() {
  return (
    <>
      <div id="top">
        <canvas id="gl" aria-hidden="true" />
        <div style={{ display: "contents" }} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: markup(content) }} />
      </div>
      <HomeHost />
      <script dangerouslySetInnerHTML={{ __html: boot }} />
      <script defer src={file("page.js")} />
      <script defer src={file("plates.js")} />
      <script defer src={file("motion.js")} />
      <script defer src={file("crease.js")} />
      <script defer src={file("paper.min.js")} />
      <script type="module" src={file("unfold.js")} />
    </>
  );
}
