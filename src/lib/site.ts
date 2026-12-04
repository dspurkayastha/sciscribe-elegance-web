// Company and legal details shown in the footer and on legal pages.
// Companies (Incorporation) Rules 2014, Rule 26 asks for the full registered
// office address on the landing page. Dev wants it low-profile: the full
// address shows only in the home page footer, Terms and Privacy; every other
// page uses `registeredOfficeShort`.
export const site = {
  name: "SciScribe",
  legalName: "SciScribe Solutions OPC Private Limited",
  url: "https://www.sciscribesolutions.com",
  cin: "U72200AS2025OPC029027",
  gstin: "18ABRCS4680H1ZO",
  registeredOffice: "House No. 39, Chandmari Vivekananda Link Road, Tarapur, Silchar, Assam 788003, India",
  registeredOfficeShort: "Silchar, Assam, India",
  email: "contact@sciscribesolutions.com",
  supportEmail: "support@sciscribesolutions.com",
  refundsEmail: "refunds@sciscribesolutions.com",
  phone: "+91 93955 82679",
  phoneHref: "tel:+919395582679",
  grievanceOfficer: {
    name: "Dr. Debaraj Shome Purkayastha",
    email: "support@sciscribesolutions.com",
  },
  ga4: "G-2CN89F9HST",
  googleTag: "GTM-P3QJ323C",
} as const;

// Preview builds are kept out of search engines.
// Indexable unless the build is explicitly marked as a preview, so a server
// build without the variable can never hide the live site from search.
export const isProduction = process.env.NEXT_PUBLIC_SITE_ENV !== "preview";

// The three promises our ads make. Keep the wording here and the ads in step.
export const promises = [
  {
    id: "draft-review",
    title: "Free draft review",
    short: "Free draft review",
    body: "Send your draft before you commit. We review it and tell you what it needs and what it will cost, free of charge.",
  },
  {
    id: "deletion",
    title: "Files deleted after delivery",
    short: "Files deleted after delivery",
    body: "We delete your files from our systems once the 7-day revision window after delivery closes. Keep your own copy, because we can't restore them.",
  },
  {
    id: "nda",
    title: "NDA on request",
    short: "NDA on request",
    body: "Ask, and we'll sign a non-disclosure agreement with you before you send anything.",
  },
] as const;
