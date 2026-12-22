import type { Metadata, Viewport } from "next";
import Consent from "@/components/Consent";
import { isProduction, site } from "@/lib/site";
import "@/unfold/fonts.css";
import "@/unfold/consent.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "SciScribe · Research editing, statistics and figures", template: "%s · SciScribe" },
  description: "Editing, statistical analysis, figures and journal formatting for theses, manuscripts and systematic reviews in nine disciplines. Fixed quotes, tracked changes, and the work stays yours.",
  openGraph: { type: "website", siteName: "SciScribe", images: ["/images/og-image.png"], locale: "en_IN" },
  twitter: { card: "summary_large_image" },
  robots: isProduction ? { index: true, follow: true } : { index: false, follow: false },
  icons: { icon: "/icon.svg", apple: "/apple-icon.png" },
  manifest: "/manifest.json",
};

export const viewport: Viewport = { themeColor: "#1d5144", viewportFit: "cover" };

// Consent Mode v2: denied by default in the EEA, UK and Switzerland, granted elsewhere,
// then the visitor's own choice from the banner, kept in localStorage.
const EEA = ["AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IE","IT","LV","LT","LU","MT","NL","PL","PT","RO","SK","SI","ES","SE","IS","LI","NO","GB","CH"];
const consentInit = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500,region:${JSON.stringify(EEA)}});
gtag('consent','default',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});
try{var c=localStorage.getItem('ss-consent');if(c==='granted'||c==='denied'){gtag('consent','update',{ad_storage:c,ad_user_data:c,ad_personalization:c,analytics_storage:c});}}catch(e){}
gtag('js',new Date());gtag('config','${site.ga4}');`;

const orgLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.legalName,
  alternateName: "SciScribe",
  url: site.url,
  email: site.email,
  telephone: "+919395582679",
  address: { "@type": "PostalAddress", addressLocality: "Silchar", addressRegion: "Assam", addressCountry: "IN" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: consentInit }} />
        <script async src={`https://www.googletagmanager.com/gtm.js?id=${site.googleTag}`} />
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${site.ga4}`} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
      </head>
      <body>
        {children}
        <Consent />
      </body>
    </html>
  );
}
