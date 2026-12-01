import type { Metadata } from "next";
import Link from "next/link";
import { Head, OurLine } from "@/components/Blocks";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About", description: "SciScribe Solutions is a research editing and analysis company based in Silchar, Assam, working with researchers worldwide." };

export default function About() {
  return (
    <>
      <section className="s first"><div className="wrap">
        <Head n="About" title="About SciScribe" lede="A research editing and analysis company in Silchar, Assam, working with researchers worldwide." h1 big />
        <div className="g"><div className="prose">
          <p>SciScribe helps researchers present their own work clearly: language and structure, statistics, figures and the formatting that journals and universities ask for. We work across nine disciplines, from medicine to law.</p>
          <p>We started with a simple rule. The research belongs to the people who did it, so we edit, analyse and advise, and every change comes back for you to accept or reject.</p>
          <h2>The company</h2>
          <p>{site.legalName} is a one person company registered in India.</p>
          <ul>
            <li>CIN {site.cin}</li>
            <li>GSTIN {site.gstin}</li>
            <li>Registered office: {site.registeredOffice}</li>
            <li>Email: <a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li>Phone: <a href={site.phoneHref}>{site.phone}</a></li>
          </ul>
          <p><Link className="b solid" href="/contact">Start an enquiry →</Link></p>
        </div></div>
      </div></section>
      <OurLine />
    </>
  );
}
