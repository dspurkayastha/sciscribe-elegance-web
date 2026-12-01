"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV = [
  ["/subjects", "Subjects"],
  ["/services", "Services"],
  ["/pricing", "Fees"],
  ["/how-we-work", "How we work"],
  ["/about", "About"],
] as const;

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  return (
    <header className={"hdr" + (open ? " open" : "")}>
      <div className="wrap g">
        <Link className="wm" href="/">SciScribe</Link>
        <nav id="nav" aria-label="Main">
          {NAV.map(([href, label], i) => (
            <Link key={href} href={href} aria-current={path === href || path.startsWith(href + "/") ? "page" : undefined}>
              <span>§{i + 1}</span>{label}
            </Link>
          ))}
        </nav>
        <Link className="cta" href="/contact">Start an enquiry</Link>
        <button className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}
