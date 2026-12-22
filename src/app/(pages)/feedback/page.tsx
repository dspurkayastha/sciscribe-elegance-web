import type { Metadata } from "next";
import FeedbackForm from "@/components/FeedbackForm";
import { Head } from "@/components/Blocks";

export const metadata: Metadata = { title: "Feedback", description: "Tell us how your project with SciScribe went.", robots: { index: false, follow: true } };

export default function Feedback() {
  return (
    <section className="s first"><div className="wrap">
      <Head n="Feedback" title="How did it go?" lede="Tell us what worked and what didn't. It helps us do better." h1 />
      <div className="g"><FeedbackForm /></div>
    </div></section>
  );
}
