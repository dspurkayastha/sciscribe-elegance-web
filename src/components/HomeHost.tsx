"use client";
import { useEffect } from "react";
import { site } from "@/lib/site";

type Unfold = { submit?: (f: FormData) => Promise<void>; after?: () => void; failnote?: string; pick?: (name: string) => void };
declare global { interface Window { UNFOLD?: Unfold } }

// Connects the letter on the home page to the same enquiry store, conversion event and
// thank-you page as the form on /contact.
export default function HomeHost() {
  useEffect(() => {
    const u: Unfold = (window.UNFOLD = window.UNFOLD ?? {});
    const text = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
    u.failnote = `That didn’t send. Please try again, or email us at ${site.email}.`;
    u.submit = async (f) => {
      const { save, uploadFile } = await import("@/lib/firebase");
      const file = f.get("file");
      const filePath = file instanceof File && file.size > 0 ? await uploadFile(file) : null;
      await save("contacts", {
        name: text(f, "name"), email: text(f, "email"), phone: "", discipline: text(f, "discipline"), service: text(f, "service"),
        deadline: text(f, "deadline"), message: text(f, "message"), filePath, page: location.pathname + location.search, source: "website-enquiry",
      });
      window.gtag?.("event", "generate_lead", { form_name: "enquiry", service: text(f, "service") });
    };
    // the letter has left; leave a moment to read the slip, then the usual thank-you page
    u.after = () => { setTimeout(() => location.assign("/thank-you"), 2600); };
  }, []);
  return null;
}
