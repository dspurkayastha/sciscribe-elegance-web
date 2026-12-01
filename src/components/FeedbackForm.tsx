"use client";
import { useState } from "react";
import { save } from "@/lib/firebase";
import { site } from "@/lib/site";

export default function FeedbackForm() {
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [err, setErr] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (f.get("website")) return;
    setState("busy"); setErr("");
    try {
      await save("feedback", {
        name: String(f.get("name") ?? "").trim(),
        email: String(f.get("email") ?? "").trim(),
        rating: parseInt(String(f.get("rating") ?? "5"), 10),
        message: String(f.get("message") ?? "").trim(),
        canQuote: f.get("quote") === "on",
      });
      setState("done");
    } catch {
      setErr(`That didn't send. Please try again, or email us at ${site.email}.`);
      setState("idle");
    }
  }
  if (state === "done") return <p className="prose" role="status" style={{ fontSize: 22 }}>Thank you. Your feedback reached us.</p>;
  return (
    <form className="form" onSubmit={submit}>
      <div><label htmlFor="f-name">Name</label><input id="f-name" name="name" required autoComplete="name" /></div>
      <div><label htmlFor="f-email">Email</label><input id="f-email" name="email" type="email" required autoComplete="email" /></div>
      <fieldset className="full" style={{ border: 0, padding: 0, margin: 0 }}>
        <legend className="lbl" style={{ width: "100%" }}>Rating, out of 5</legend>
        <div className="stars">
          {[1, 2, 3, 4, 5].map((n) => <label key={n}><input type="radio" name="rating" value={n} defaultChecked={n === 5} required /><span>{n}</span></label>)}
        </div>
      </fieldset>
      <div className="full"><label htmlFor="f-msg">Your feedback</label><textarea id="f-msg" name="message" rows={3} required /></div>
      <div className="hp" aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" /></div>
      <div className="check"><input id="f-q" name="quote" type="checkbox" /><label htmlFor="f-q" style={{ border: 0, padding: 0, font: "inherit" }}>You may quote my feedback on the website, with my first name only.</label></div>
      <div className="sub"><p>Only SciScribe reads this.</p><button type="submit" disabled={state === "busy"}>{state === "busy" ? "Sending…" : "Send feedback →"}</button></div>
      {err && <p className="err" role="alert">{err}</p>}
    </form>
  );
}
