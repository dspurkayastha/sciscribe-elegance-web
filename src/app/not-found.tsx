import Link from "next/link";
import { Head } from "@/components/Blocks";

export default function NotFound() {
  return (
    <section className="s first"><div className="wrap">
      <Head n="404" title="Not found" lede="That page isn't here." h1 big />
      <p><Link className="b solid" href="/">Go to the home page</Link></p>
    </div></section>
  );
}
