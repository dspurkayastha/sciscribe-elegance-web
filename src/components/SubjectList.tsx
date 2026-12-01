"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { subjects } from "@/lib/subjects";

export default function SubjectList() {
  const fl = useRef<HTMLDivElement>(null);
  const [img, setImg] = useState<string | null>(null);
  const pos = useRef({ tx: 0, ty: 0, cx: 0, cy: 0, raf: 0 });

  useEffect(() => () => cancelAnimationFrame(pos.current.raf), []);

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const p = pos.current;
    p.tx = e.clientX + 40; p.ty = e.clientY;
    if (!p.raf) {
      p.cx = p.tx; p.cy = p.ty;
      const loop = () => {
        p.cx += (p.tx - p.cx) * 0.18; p.cy += (p.ty - p.cy) * 0.18;
        if (fl.current) { fl.current.style.left = p.cx + "px"; fl.current.style.top = p.cy + "px"; }
        p.raf = requestAnimationFrame(loop);
      };
      loop();
    }
  };

  return (
    <>
      <ul className="subj" onPointerMove={move} onPointerLeave={() => setImg(null)}>
        {subjects.map((s, i) => (
          <li key={s.slug} onPointerEnter={(e) => e.pointerType === "mouse" && setImg(s.image)}>
            <Link href={`/subjects/${s.slug}`}>
              <span className="n mono">{String(i + 1).padStart(2, "0")}</span>
              <span className="nm disp">{s.name}</span>
              <span className="ex">{s.short}</span>
              <span className="th"><img src={s.image} alt="" loading="lazy" width={1000} height={667} /></span>
            </Link>
          </li>
        ))}
      </ul>
      <div ref={fl} className={"float" + (img ? " on" : "")} aria-hidden="true">
        {img && <img src={img} alt="" width={1000} height={667} />}
      </div>
    </>
  );
}
