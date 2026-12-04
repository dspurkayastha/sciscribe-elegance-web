import Link from "next/link";
import { Suspense } from "react";
import SubjectList from "@/components/SubjectList";
import LiveEdit from "@/components/LiveEdit";
import EnquiryForm from "@/components/EnquiryForm";
import { Fees, OurLine, PromiseStrip, Promises, ServicesTable } from "@/components/Blocks";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="meta mono"><span>SciScribe Solutions · Research editing</span><span>Silchar, Assam · Working worldwide</span></div>
          <h1 className="stack">
            <span className="sr">SciScribe: research editing, statistics and figures</span>
            <span className="row" aria-hidden="true"><span className="w disp"><span>Editing</span></span><span className="ann mono">§3.1<b>Language &amp; structure</b></span></span>
            <span className="row" aria-hidden="true"><span className="w disp"><span>Statistics</span></span><span className="ann mono">§3.2<b>Analysis &amp; methods</b></span></span>
            <span className="row" aria-hidden="true"><span className="w disp"><span>Figures</span></span><span className="ann mono">§3.3<b>Charts, tables, posters</b></span></span>
          </h1>
          <div className="intro g">
            <p className="k mono">For theses, manuscripts, systematic reviews and reviewer responses in nine disciplines.</p>
            <p className="lede">We edit, analyse and format research written by its authors. Every change comes back as a tracked edit, and the work stays yours.</p>
            <div className="acts"><Link className="b solid" href="/contact">Start an enquiry →</Link><Link className="b" href="/pricing">Fees</Link></div>
            <PromiseStrip />
          </div>
          <figure className="heroimg">
            <img src="/img/hero.webp" alt="Macro photograph of paper fibres crossed by a line of ink" width={1568} height={672} fetchPriority="high" />
            <figcaption className="mono"><span>Fig. 0 · Paper, ink, attention</span><span>Generated image</span></figcaption>
          </figure>
        </div>
      </section>

      <section className="s" aria-labelledby="h-subj">
        <div className="wrap">
          <div className="sh"><span className="mono">§1</span><h2 id="h-subj" className="disp">Subjects</h2><p>Medicine to law. Pick your discipline to see what we work on there.</p></div>
          <SubjectList />
        </div>
      </section>

      <LiveEdit />

      <section className="s" aria-labelledby="h-svc">
        <div className="wrap">
          <div className="sh"><span className="mono">§3</span><h2 id="h-svc" className="disp">Services</h2><p>What you send, and what comes back.</p></div>
          <ServicesTable />
          <p className="more"><Link className="b" href="/services">All services →</Link></p>
        </div>
      </section>

      <section className="s" aria-labelledby="h-fees">
        <div className="wrap">
          <div className="sh"><span className="mono">§4</span><h2 id="h-fees" className="disp">Fees</h2><p>Fixed packages in rupees, with US dollar prices for clients outside India. Taxes extra.</p></div>
          <Fees />
        </div>
      </section>

      <Promises n="§4.1" title="Our promises" />

      <OurLine />

      <section className="s" id="enquire" aria-labelledby="h-enq">
        <div className="wrap">
          <div className="sh"><span className="mono">§5</span><h2 id="h-enq" className="disp">Enquire</h2><p>Tell us about the work. We reply with a scope and a fixed quote.</p></div>
          <div className="g">
            <div className="formside"><p>Your first draft review is free. Want an NDA first? Say so in your message and we&apos;ll send one before you share files.</p><p>Prefer email?</p><p><a href={`mailto:${site.email}`}>{site.email}</a></p></div>
            <Suspense><EnquiryForm /></Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
