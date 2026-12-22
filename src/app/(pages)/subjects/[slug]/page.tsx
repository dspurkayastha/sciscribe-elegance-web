import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Head, ServicesTable } from "@/components/Blocks";
import { subjectBySlug, subjects } from "@/lib/subjects";

export function generateStaticParams() { return subjects.map((s) => ({ slug: s.slug })); }
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = subjectBySlug((await params).slug);
  if (!s) return {};
  return { title: `${s.name} editing and analysis`, description: `Editing, statistics and figures for ${s.name.toLowerCase()} research: ${s.work}` };
}

export default async function SubjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const s = subjectBySlug((await params).slug);
  if (!s) notFound();
  const i = subjects.indexOf(s);
  const next = subjects[(i + 1) % subjects.length];
  return (
    <>
      <section className="s first"><div className="wrap">
        <Head n={`§1.${i + 1}`} title={s.name} lede={s.work} h1 />
        <div className="split">
          <figure className="figure a"><img src={s.image} alt={s.alt} width={1000} height={667} /><figcaption className="mono">Fig. {i + 1} · {s.name}</figcaption></figure>
          <div className="z">
            <h2 className="mono muted" style={{ margin: "0 0 10px" }}>We work on</h2>
            <ul className="list">{s.covers.map((c) => <li key={c}>{c}</li>)}</ul>
            <h2 className="mono muted" style={{ margin: "36px 0 10px" }}>Often asked for</h2>
            <ul className="list">{s.common.map((c) => <li key={c}>{c}</li>)}</ul>
            <p className="more" style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Link className="b solid" href={`/contact?subject=${s.slug}`}>Enquire about {s.name.toLowerCase()} work →</Link>
              <Link className="b" href="/pricing">Fees</Link>
            </p>
          </div>
        </div>
      </div></section>
      <section className="s"><div className="wrap">
        <Head n="§3" title="Services" lede="The same services in every discipline." />
        <ServicesTable />
        <p className="more"><Link className="b" href={`/subjects/${next.slug}`}>Next subject: {next.name} →</Link></p>
      </div></section>
    </>
  );
}
