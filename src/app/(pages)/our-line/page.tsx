import type { Metadata } from "next";
import { Head } from "@/components/Blocks";

export const metadata: Metadata = { title: "Our line", description: "What SciScribe will and won't do: we edit, analyse and advise on research written by its authors." };

export default function OurLinePage() {
  return (
    <section className="s first"><div className="wrap">
      <Head n="Ethics" title="Our line" lede="We edit, analyse and advise. The research, the argument and the authorship stay with you." h1 big />
      <div className="g"><div className="prose">
        <h2>What we do</h2>
        <ul>
          <li>Edit language, structure and consistency in work you wrote.</li>
          <li>Run and explain statistical analysis on data you collected, so you can report and defend it.</li>
          <li>Design figures, tables and posters from your results.</li>
          <li>Format manuscripts and theses to journal or university rules.</li>
          <li>Support each stage of a systematic review or meta-analysis that you lead.</li>
        </ul>
        <h2>What we don&apos;t do</h2>
        <ul>
          <li>Write theses, papers or assignments for anyone to submit as their own.</li>
          <li>Fabricate, alter or selectively report data or results.</li>
          <li>Rewrite text to get around similarity or AI-detection checks.</li>
          <li>Promise publication or acceptance. Journals and examiners decide.</li>
          <li>Take authorship or credit for your work.</li>
        </ul>
        <h2>Following your institution&apos;s rules</h2>
        <p>Many universities and journals ask authors to declare editing or statistical help. We&apos;re happy for you to name SciScribe in your acknowledgements, and we&apos;ll describe exactly what we did if you need it for a declaration.</p>
        <p>If a request crosses this line, we&apos;ll say so and suggest what we can do instead.</p>
      </div></div>
    </div></section>
  );
}
