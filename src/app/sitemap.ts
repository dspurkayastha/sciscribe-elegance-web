import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { subjects } from "@/lib/subjects";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/services", "/subjects", "/pricing", "/how-we-work", "/our-line", "/about", "/contact", "/terms", "/privacy", "/refund", "/grievance"];
  return [...pages, ...subjects.map((s) => `/subjects/${s.slug}`)].map((p) => ({ url: site.url + p, changeFrequency: "monthly", priority: p === "" ? 1 : 0.7 }));
}
