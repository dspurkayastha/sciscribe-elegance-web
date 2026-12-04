"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { allPackages } from "@/lib/pricing";
import { subjects } from "@/lib/subjects";
import { save, uploadFile } from "@/lib/firebase";
import { site } from "@/lib/site";

const MAX = 20 * 1024 * 1024;

export default function EnquiryForm() {
  const router = useRouter();
  const q = useSearchParams();
  const pre = q.get("service") ?? "";
  const preSubject = q.get("subject") ?? "";
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErr("");
    const f = new FormData(e.currentTarget);
    if (f.get("website")) return; // spam trap
    const file = f.get("file");
    if (file instanceof File && file.size > MAX) { setErr("That file is over 20 MB. Send a smaller file, or email it to us after you enquire."); return; }
    setBusy(true);
    try {
      let filePath: string | null = null;
      if (file instanceof File && file.size > 0) filePath = await uploadFile(file);
      await save("contacts", {
        name: String(f.get("name") ?? "").trim(),
        email: String(f.get("email") ?? "").trim(),
        phone: String(f.get("phone") ?? "").trim(),
        discipline: String(f.get("discipline") ?? ""),
        service: String(f.get("service") ?? ""),
        deadline: String(f.get("deadline") ?? ""),
        message: String(f.get("message") ?? "").trim(),
        filePath,
        page: typeof location !== "undefined" ? location.pathname + location.search : "",
        source: "website-enquiry",
      });
      window.gtag?.("event", "generate_lead", { form_name: "enquiry", service: String(f.get("service") ?? "") });
      router.push("/thank-you");
    } catch {
      setErr(`That didn't send. Please try again, or email us at ${site.email}.`);
      setBusy(false);
    }
  }

  return (
    <form className="form" onSubmit={submit} noValidate={false}>
      <div><label htmlFor="e-name">Name</label><input id="e-name" name="name" required autoComplete="name" placeholder="Your name" /></div>
      <div><label htmlFor="e-email">Email</label><input id="e-email" name="email" type="email" required autoComplete="email" placeholder="you@university.edu" /></div>
      <div><label htmlFor="e-sub">Discipline</label>
        <select id="e-sub" name="discipline" defaultValue={subjects.find((s) => s.slug === preSubject)?.name ?? subjects[0].name}>
          {subjects.map((s) => <option key={s.slug}>{s.name}</option>)}
        </select></div>
      <div><label htmlFor="e-svc">Service</label>
        <select id="e-svc" name="service" defaultValue={allPackages.find((p) => p.id === pre)?.name ?? "Not sure yet"}>
          {allPackages.map((p) => <option key={p.id}>{p.name}</option>)}
          <option>Free draft review</option>
          <option>Single service or add-on</option>
          <option>Not sure yet</option>
        </select></div>
      <div><label htmlFor="e-phone">Phone or WhatsApp (optional)</label><input id="e-phone" name="phone" type="tel" autoComplete="tel" placeholder="+91" /></div>
      <div><label htmlFor="e-dl">Deadline (optional)</label><input id="e-dl" name="deadline" type="date" /></div>
      <div className="full"><label htmlFor="e-msg">About the work</label><textarea id="e-msg" name="message" rows={3} required placeholder="Word count, target journal or university, what you need" /></div>
      <div className="full"><label htmlFor="e-file">Attach a file (optional, up to 20 MB)</label><input id="e-file" name="file" type="file" accept=".doc,.docx,.pdf,.tex,.zip,.xls,.xlsx,.csv,.ppt,.pptx,.odt,.rtf,.txt" /></div>
      <div className="hp" aria-hidden="true"><label htmlFor="e-web">Leave this empty</label><input id="e-web" name="website" tabIndex={-1} autoComplete="off" /></div>
      <div className="check"><input id="e-ok" type="checkbox" required /><label htmlFor="e-ok" style={{ border: 0, padding: 0, font: "inherit" }}>I&apos;ve read the <Link href="/privacy">privacy policy</Link> and agree that SciScribe can use these details to reply to me.</label></div>
      <div className="sub"><p>We reply with a scope and a fixed quote, usually within one working day.</p><button type="submit" disabled={busy}>{busy ? "Sending…" : "Request a quote →"}</button></div>
      {err && <p className="err" role="alert">{err}</p>}
    </form>
  );
}
