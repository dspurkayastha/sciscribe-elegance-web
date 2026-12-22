import Frame from "@/components/Frame";
import { Head } from "@/components/Blocks";

export default function NotFound() {
  return (
    <Frame>
      <section className="s first"><div className="wrap">
        <Head n="404" title="Not found" lede="That page isn't here." h1 big />
        <p><a className="b solid" href="/">Go to the home page</a></p>
      </div></section>
    </Frame>
  );
}
