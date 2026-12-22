import type { Metadata } from "next";
import SubjectList from "@/components/SubjectList";
import { Head } from "@/components/Blocks";

export const metadata: Metadata = { title: "Subjects", description: "Research editing and analysis across medicine, life sciences, physical sciences, engineering, social sciences, humanities, arts, commerce and law." };

export default function Subjects() {
  return (
    <section className="s first"><div className="wrap">
      <Head n="§1" title="Subjects" lede="Nine disciplines, each with its own conventions. Pick yours." h1 big />
      <SubjectList />
    </div></section>
  );
}
