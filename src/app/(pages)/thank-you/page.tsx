import type { Metadata } from "next";
import { Head } from "@/components/Blocks";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Thank you", robots: { index: false, follow: false } };

export default function Thanks() {
  return (
    <section className="s first"><div className="wrap">
      <Head n="Received" title="Thank you" lede="Your enquiry reached us." h1 big />
      <div className="g"><div className="prose">
        <p>We&apos;ll reply to the email you gave with a scope and a fixed quote, usually within one working day. If it&apos;s urgent, write to <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
        <p><a className="b" href="/">Back to the home page</a></p>
      </div></div>
    </div></section>
  );
}
