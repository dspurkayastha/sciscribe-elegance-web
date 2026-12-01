"use client";
import { useEffect, useRef, useState } from "react";

const LABS = ["Your draft", "Edit 1 of 3: subject and verb", "Edit 2 of 3: comparison", "Edit 3 of 3: idiom, plus a margin note"];

export default function LiveEdit() {
  const el = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  useEffect(() => {
    const calc = () => {
      const node = el.current; if (!node) return;
      if (matchMedia("(max-width:900px)").matches || matchMedia("(prefers-reduced-motion:reduce)").matches) { setStep(3); return; }
      const r = node.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
      setStep(Math.min(3, Math.floor(p * 4.2)));
    };
    calc();
    addEventListener("scroll", calc, { passive: true });
    addEventListener("resize", calc);
    return () => { removeEventListener("scroll", calc); removeEventListener("resize", calc); };
  }, []);
  return (
    <section ref={el} className="s live" id="live-edit" data-step={step} aria-labelledby="live-h">
      <div className="pin">
        <div className="wrap g">
          <div className="sh" style={{ gridColumn: "1/13" }}><span className="mono">§2</span><h2 id="live-h" className="disp">Live edit</h2><p>Scroll to apply three edits to a sample sentence.</p></div>
          <p className="doc">
            <span className="s1"><del>The results of this study shows that the patients which</del> <ins>Patients who</ins></span>{" "}
            received the intervention{" "}
            <span className="s2"><del>had a significant more</del> <ins>showed a significantly greater</ins></span>{" "}
            reduction in systolic blood pressure{" "}
            <span className="s3"><del>as compared to</del> <ins>than the</ins></span>{" "}
            control group (p &lt; 0.05).
          </p>
          <div className="rail" aria-hidden="true">{[1, 2, 3].map((k) => <i key={k} className={k <= step ? "on" : ""} />)}</div>
          <div className="lab mono"><span aria-live="polite">{LABS[step]}</span><span>Sample written for this page</span></div>
          <p className="cmt"><b>Margin note.</b> Report the exact p value and the effect size with its 95% confidence interval, from your own analysis.</p>
        </div>
      </div>
    </section>
  );
}
