"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

declare global { interface Window { gtag?: (...a: unknown[]) => void; dataLayer?: unknown[] } }

const KEY = "ss-consent";

export default function Consent() {
  const [show, setShow] = useState(false);
  useEffect(() => { try { if (!localStorage.getItem(KEY)) setShow(true); } catch { setShow(true); } }, []);
  const choose = (v: "granted" | "denied") => {
    try { localStorage.setItem(KEY, v); } catch {}
    window.gtag?.("consent", "update", { ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v });
    setShow(false);
  };
  if (!show) return null;
  return (
    <div className="consent" role="region" aria-label="Cookie choices">
      <p>We use Google Analytics and Google Ads cookies to see which pages help people and to measure our ads. You can say no and the site works the same. <Link href="/privacy">Privacy policy</Link></p>
      <div className="row">
        <button className="yes" onClick={() => choose("granted")}>Accept</button>
        <button onClick={() => choose("denied")}>Decline</button>
      </div>
    </div>
  );
}
