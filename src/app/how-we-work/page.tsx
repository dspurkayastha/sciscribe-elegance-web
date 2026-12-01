import type { Metadata } from "next";
import Link from "next/link";
import { Head, OurLine } from "@/components/Blocks";

export const metadata: Metadata = { title: "How we work", description: "From enquiry to delivery: scope and quote, tracked edits, revisions and confidentiality." };

export default function How() {
  return (
    <>
      <section className="s first"><div className="wrap">
        <Head n="§6" title="How we work" lede="Plain steps, a fixed quote, and your files kept private." h1 big />
        <ol className="steps">
          <li><b>Enquiry</b><span>You tell us what the work is, who it&apos;s for and when it&apos;s due.</span></li>
          <li><b>Scope and quote</b><span>We read what you send and reply with what we&apos;ll do, the timeline and a fixed price.</span></li>
          <li><b>The work</b><span>Edits come back as tracked changes with margin notes. Analysis comes with its output and a methods note in plain words.</span></li>
          <li><b>Your review</b><span>You accept or reject each change. Up to two rounds of revisions within 7 days of delivery are included.</span></li>
          <li><b>Delivery</b><span>Clean final files in the formats you need, with editable sources for figures.</span></li>
        </ol>
      </div></section>
      <section className="s"><div className="wrap">
        <Head n="§6.1" title="Your files" />
        <div className="cols">
          <div><h3>Confidential</h3><p>Your drafts and data are used only for your project and not shared with anyone outside it.</p></div>
          <div><h3>Yours</h3><p>You keep full ownership and authorship of your work. We don&apos;t claim credit or co-authorship.</p></div>
          <div><h3>Questions</h3><p>Ask anything before you commit. <Link href="/contact">Start an enquiry →</Link></p></div>
        </div>
      </div></section>
      <OurLine />
    </>
  );
}
