import Link from "next/link";
import type { Metadata } from "next";
import { Head, OurLine, Promises, ServicesTable } from "@/components/Blocks";
import { addOns } from "@/lib/pricing";

export const metadata: Metadata = { title: "Services", description: "Language editing, statistical analysis, figures, journal formatting, reviewer responses, thesis editing and support for systematic reviews and meta-analyses." };

export default function Services() {
  return (
    <>
      <section className="s first"><div className="wrap">
        <Head n="§3" title="Services" lede="Each service works on research you wrote. You choose what we touch, and you approve every change." h1 big />
        <ServicesTable />
      </div></section>

      <section className="s"><div className="wrap">
        <Head n="Detail" title="How each one works" />
        <div className="cols">
          <div><span className="mono">01</span><h3>Language &amp; structure</h3><p>We correct grammar, clarity and flow, tighten structure and check consistency of terms, units and references. Changes come back as tracked edits with margin notes where a choice is yours.</p></div>
          <div><span className="mono">02</span><h3>Statistics &amp; analysis</h3><p>We help plan the analysis, run it on your data in R, SPSS, Stata or Python, and explain the output so you can write and defend your results. We report what the data shows.</p></div>
          <div><span className="mono">03</span><h3>Figures, tables &amp; posters</h3><p>We redraw charts and tables to journal or conference specs and design posters from your content, with editable source files.</p></div>
        </div>
        <div className="cols" style={{ borderTop: 0 }}>
          <div><span className="mono">04</span><h3>Journal selection &amp; formatting</h3><p>We shortlist journals that fit your scope and set your files to the chosen journal&apos;s author guidelines. We don&apos;t promise acceptance; editors decide.</p></div>
          <div><span className="mono">05</span><h3>Reviewer response</h3><p>We map each comment to a change, help you plan the reply and edit your response letter for tone and completeness.</p></div>
          <div><span className="mono">06</span><h3>Thesis editing</h3><p>Chapter-by-chapter editing with checks across the whole thesis: terms, abbreviations, numbering, citations and your university&apos;s format.</p></div>
        </div>
        <div className="cols" style={{ borderTop: 0 }}>
          <div><span className="mono">07</span><h3>Systematic reviews &amp; meta-analysis</h3><p>Support at each stage of a review you lead: protocol, search strategy, screening and extraction, risk of bias, pooled analysis and PRISMA reporting.</p></div>
          <div><span className="mono">Add-ons</span><h3>Quoted separately</h3><p>{addOns.join(", ")}.</p></div>
          <div><span className="mono">Next</span><h3>Fees</h3><p>Fixed packages and a quote for anything else. <Link href="/pricing">See fees →</Link></p></div>
        </div>
      </div></section>
      <Promises n="§3.1" title="Our promises" />
      <OurLine />
    </>
  );
}
