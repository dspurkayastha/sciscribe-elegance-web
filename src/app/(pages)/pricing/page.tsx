import Link from "next/link";
import type { Metadata } from "next";
import { Fees, Head, Promises } from "@/components/Blocks";

export const metadata: Metadata = { title: "Fees", description: "Fixed packages for research editing, theses, journal submission, systematic reviews and meta-analyses. Prices in rupees and US dollars, taxes extra." };

export default function Pricing() {
  return (
    <>
      <section className="s first"><div className="wrap">
        <Head n="§4" title="Fees" lede="Fixed packages in rupees, with US dollar prices for clients outside India. GST and other applicable taxes are extra." h1 big />
        <Fees />
      </div></section>

      <section className="s"><div className="wrap">
        <Head n="§4.1" title="How payment works" lede="Nothing is charged until you approve a written quote." />
        <ol className="steps">
          <li><b>Tell us about the work</b><span>Send the enquiry form or email us with your draft, deadline and what you need. Ask for an NDA first if you want one.</span></li>
          <li><b>Free draft review and quote</b><span>We review your draft free of charge and reply with a scope, timeline and fixed price, usually within one working day.</span></li>
          <li><b>Approve and get an invoice</b><span>Once you approve, we send an invoice. A GST invoice is available on request.</span></li>
          <li><b>Pay</b><span>UPI, bank transfer (NEFT or RTGS), cards or net banking in India; international wire transfer from abroad. Projects over ₹50,000 can be paid 50% upfront and 50% on delivery; others are paid in advance.</span></li>
          <li><b>Work begins</b><span>We start once payment is received and keep you posted at each stage.</span></li>
        </ol>
        <p className="feenote">Read the <Link href="/refund">refund policy</Link> and <Link href="/terms">terms</Link> before you pay.</p>
      </div></section>
      <Promises n="§4.2" title="Our promises" />
    </>
  );
}
