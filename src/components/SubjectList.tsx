import Link from "next/link";
import { subjects } from "@/lib/subjects";

// On desktop, hovering or focusing a row fills that row with its subject's
// photo, darkened so the name stays readable. Phones show the photo inline.
export default function SubjectList() {
  return (
    <ul className="subj">
      {subjects.map((s, i) => (
        <li key={s.slug}>
          <Link href={`/subjects/${s.slug}`}>
            <span className="bg" aria-hidden="true"><img src={s.image} alt="" loading="lazy" width={1000} height={667} /></span>
            <span className="n mono">{String(i + 1).padStart(2, "0")}</span>
            <span className="nm disp">{s.name}</span>
            <span className="ex">{s.short}</span>
            <span className="th"><img src={s.image} alt="" loading="lazy" width={1000} height={667} /></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
