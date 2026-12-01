import { Head } from "@/components/Blocks";

export default function Legal({ title, lede, children }: { title: string; lede: string; children: React.ReactNode }) {
  return (
    <section className="s first"><div className="wrap">
      <Head n="Policy" title={title} lede={lede} h1 />
      <div className="g"><div className="prose"><p className="upd mono">Last updated 1 December 2026</p>{children}</div></div>
    </div></section>
  );
}
