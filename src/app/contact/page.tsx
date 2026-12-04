import type { Metadata } from "next";
import { Suspense } from "react";
import EnquiryForm from "@/components/EnquiryForm";
import { Head } from "@/components/Blocks";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Start an enquiry", description: "Tell us about your thesis, manuscript or review. We reply with a scope and a fixed quote." };

export default function Contact() {
  return (
    <section className="s first"><div className="wrap">
      <Head n="§5" title="Enquire" lede="Tell us about the work. We reply with a scope and a fixed quote." h1 big />
      <div className="g">
        <div className="formside">
          <p>Your first draft review is free. Want an NDA first? Say so in your message and we&apos;ll send one before you share files.</p>
          <p>Files are deleted after delivery, once the 7-day revision window closes.</p>
          <p>Prefer email or a call?</p>
          <p><a href={`mailto:${site.email}`}>{site.email}</a></p>
          <p><a href={site.phoneHref}>{site.phone}</a></p>
          <p><a href="/vcard">Save our contact card</a></p>
        </div>
        <Suspense><EnquiryForm /></Suspense>
      </div>
    </div></section>
  );
}
