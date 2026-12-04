import Link from "next/link";
import { addOns, inr, packages, synthesis, taxNote, usd, type Pkg } from "@/lib/pricing";
import { promises } from "@/lib/site";

export function Head({ n, title, lede, h1, big }: { n: string; title: string; lede?: string; h1?: boolean; big?: boolean }) {
  const T = h1 ? "h1" : "h2";
  return (
    <div className={"sh" + (big ? " big" : "")}>
      <span className="mono">{n}</span>
      <T className="disp">{title}</T>
      {lede && <p>{lede}</p>}
    </div>
  );
}

export const services = [
  { name: "Language & structure", send: "Your draft, any length", get: "Tracked changes, margin notes and a clean copy" },
  { name: "Statistics & analysis", send: "Your data and research question", get: "Analysis, output tables and a methods note you can explain and defend" },
  { name: "Figures, tables & posters", send: "Your results and target format", get: "Publication-ready figures and editable source files" },
  { name: "Journal selection & formatting", send: "Your manuscript", get: "A journal shortlist, then files set to its author guidelines" },
  { name: "Reviewer response", send: "Reviewer comments and your draft reply", get: "A point-by-point plan and an edited response letter" },
  { name: "Thesis editing", send: "Your thesis chapters", get: "Chapter-by-chapter edits with whole-thesis consistency checks" },
  { name: "Systematic reviews & meta-analysis", send: "Your review question and protocol, or the idea for one", get: "Support at each stage, from search strategy to pooled analysis and PRISMA reporting" },
];

export function ServicesTable() {
  return (
    <table>
      <thead><tr><th scope="col">Service</th><th scope="col">You send</th><th scope="col">You get</th></tr></thead>
      <tbody>
        {services.map((s) => <tr key={s.name}><td>{s.name}</td><td>{s.send}</td><td>{s.get}</td></tr>)}
      </tbody>
    </table>
  );
}

function Tier({ p }: { p: Pkg }) {
  return (
    <div className="t">
      <h3 className="nm">{p.name}</h3>
      <p className="for">{p.for}</p>
      <p className="p disp"><small>₹</small>{p.inr.toLocaleString("en-IN")}<span className="sr"> rupees, plus taxes</span></p>
      <div className="d mono"><span>{p.time}</span><span>{usd(p.usd)} outside India · plus taxes</span></div>
      <ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
      <Link className="b" href={`/contact?service=${p.id}`}>Enquire<span className="sr"> about {p.name}</span></Link>
    </div>
  );
}

export function Fees({ withSynthesis = true }: { withSynthesis?: boolean }) {
  return (
    <>
      <div className="tiers">{packages.map((p) => <Tier key={p.id} p={p} />)}</div>
      {withSynthesis && (
        <>
          <div className="subhead"><h3 className="disp">Evidence synthesis</h3><p>Systematic reviews and meta-analyses, with you as the review team of record.</p></div>
          <div className="tiers two">{synthesis.map((p) => <Tier key={p.id} p={p} />)}</div>
        </>
      )}
      <p className="feenote mono">{taxNote} Add-ons, quoted separately: {addOns.join(" · ")}.</p>
    </>
  );
}

export function FeeLine() {
  return <>{packages.concat(synthesis).map((p) => `${p.name} ${inr(p.inr)}`).join(" · ")}</>;
}

export function OurLine({ link = true }: { link?: boolean }) {
  return (
    <section className="rule" aria-label="Our line">
      <div className="wrap g">
        <span className="mono">Our line</span>
        <p>We edit, analyse and advise. <em>We don&apos;t write work for anyone to submit as their own,</em> and we don&apos;t help anyone get around similarity checks.</p>
        {link && <Link href="/our-line">Read how we work with integrity →</Link>}
      </div>
    </section>
  );
}

export function PromiseStrip() {
  return (
    <ul className="pledges mono" aria-label="Our promises">
      {promises.map((p) => <li key={p.id}><Link href={`/how-we-work#${p.id}`}>{p.short}</Link></li>)}
    </ul>
  );
}

export function Promises({ n = "Promise", title = "Before, during and after" }: { n?: string; title?: string }) {
  return (
    <section className="s" aria-labelledby="h-promise"><div className="wrap">
      <div className="sh"><span className="mono">{n}</span><h2 id="h-promise" className="disp">{title}</h2></div>
      <div className="cols">
        {promises.map((p, i) => (
          <div key={p.id} id={p.id}><span className="mono">{String(i + 1).padStart(2, "0")}</span><h3>{p.title}</h3><p>{p.body}</p></div>
        ))}
      </div>
    </div></section>
  );
}
