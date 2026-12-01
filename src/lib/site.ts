// Company and legal details shown in the footer and on legal pages.
// Companies (Incorporation) Rules 2014, Rule 26 asks for the full registered
// office address on the website: replace `registeredOffice` before launch.
export const site = {
  name: "SciScribe",
  legalName: "SciScribe Solutions OPC Private Limited",
  url: "https://www.sciscribesolutions.com",
  cin: "U72200AS2025OPC029027",
  gstin: "18ABRCS4680H1ZO",
  registeredOffice: "Silchar, Assam, India",
  email: "contact@sciscribesolutions.com",
  supportEmail: "support@sciscribesolutions.com",
  refundsEmail: "refunds@sciscribesolutions.com",
  phone: "+91 93955 82679",
  phoneHref: "tel:+919395582679",
  grievanceOfficer: {
    name: "Dr. Debaraj Shome Purkayastha",
    email: "support@sciscribesolutions.com",
  },
  ga4: "G-LBF34FLVPE",
  googleTag: "GTM-P3QJ323C",
} as const;

// Preview builds are kept out of search engines.
export const isProduction = process.env.NEXT_PUBLIC_SITE_ENV === "production";
