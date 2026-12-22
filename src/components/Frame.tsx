import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "@/app/(pages)/pages.css";

// Every page except the home page: a sheet of paper on the same green cloth.
export default function Frame({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
