"use client";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

// Full registered office address on the home page only (Rule 26 asks for it
// on the landing page); every other page shows the town.
export default function OfficeLine() {
  const home = usePathname() === "/";
  return <p>Registered office: {home ? site.registeredOffice : site.registeredOfficeShort}</p>;
}
