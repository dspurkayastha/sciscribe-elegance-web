import Link from "next/link";
import { site } from "@/lib/site";
import OfficeLine from "@/components/OfficeLine";

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <p className="big disp" aria-hidden="true">SciScribe</p>
        <div className="g">
          <div className="c1">
            <p><b>{site.legalName}</b></p>
            <p>CIN {site.cin}</p>
            <p>GSTIN {site.gstin}</p>
          </div>
          <div className="c2">
            <OfficeLine />
            <p><a href={`mailto:${site.email}`}>{site.email}</a></p>
            <p><a href={site.phoneHref}>{site.phone}</a></p>
          </div>
          <div className="c3">
            <nav aria-label="Policies">
              <Link href="/terms">Terms</Link>
              <Link href="/privacy">Privacy</Link>
              <Link href="/refund">Refunds</Link>
              <Link href="/our-line">Our line</Link>
              <Link href="/feedback">Feedback</Link>
            </nav>
            <p>Grievance officer: {site.grievanceOfficer.name}, <a href={`mailto:${site.grievanceOfficer.email}`}>{site.grievanceOfficer.email}</a>. <Link href="/grievance">How to raise a grievance</Link></p>
          </div>
        </div>
        <div className="base"><span>© {new Date().getFullYear()} {site.legalName}</span><span>Editing, analysis and formatting for research written by its authors.</span></div>
      </div>
    </footer>
  );
}
