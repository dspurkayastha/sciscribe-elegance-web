"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV = [
  ["/subjects", "Subjects", 1],
  ["/services", "Services", 3],
  ["/pricing", "Fees", 4],
  ["/how-we-work", "How we work", 6],
  ["/about", "About", 7],
] as const;

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  return (
    <header className={"hdr" + (open ? " open" : "")}>
      <div className="wrap g">
        {/* a full load on purpose: the home page runs its own 3D engine */}
        <a className="wm" href="/">SciScribe</a>
        <nav id="nav" aria-label="Main">
          {NAV.map(([href, label, n]) => (
            <Link key={href} href={href} aria-current={path === href || path.startsWith(href + "/") ? "page" : undefined}>
              <span>§{n}</span>{label}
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
