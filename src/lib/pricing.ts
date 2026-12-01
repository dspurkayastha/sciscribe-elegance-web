// One place for every fee on the site. Prices exclude GST and other taxes.
export type Pkg = {
  id: string;
  name: string;
  for: string;
  inr: number;
  usd: number;
  time: string;
  items: string[];
};

export const packages: Pkg[] = [
  {
    id: "launchpad",
    name: "Research Launchpad",
    for: "Students and early researchers",
    inr: 9499,
    usd: 115,
    time: "1 week",
    items: [
      "Conference abstract and paper editing",
      "Scientific poster design",
      "Structure and visual polish",
      "Proofreading",
    ],
  },
  {
    id: "trailblazer",
    name: "Thesis Trailblazer",
    for: "Theses and dissertations",
    inr: 18999,
    usd: 225,
    time: "3 weeks",
    items: [
      "Editing of your thesis draft",
      "Statistical analysis",
      "Figures and tables",
      "Language editing and proofreading",
      "Guidance calls",
    ],
  },
  {
    id: "pinnacle",
    name: "Publication Pinnacle",
    for: "Journal submission and review",
    inr: 27499,
    usd: 325,
    time: "4 to 5 weeks",
    items: [
      "Manuscript editing",
      "Figure and table design",
      "Journal selection and formatting",
      "Reporting-guideline checklist review",
      "Reviewer response support",
      "Submission support",
    ],
  },
];

// Evidence synthesis. Dollar prices follow the same rate as the packages above.
export const synthesis: Pkg[] = [
  {
    id: "systematic-review",
    name: "Systematic Review",
    for: "Reviews planned and reported to PRISMA",
    inr: 34999,
    usd: 415,
    time: "Agreed at scoping",
    items: [
      "Protocol and registration support",
      "Search strategy across databases",
      "Screening and data extraction support",
      "Risk-of-bias assessment",
      "PRISMA flow diagram and checklist",
      "Manuscript editing",
    ],
  },
  {
    id: "meta-analysis",
    name: "Meta-analysis",
    for: "Systematic review with pooled analysis",
    inr: 44999,
    usd: 535,
    time: "Agreed at scoping",
    items: [
      "Everything in Systematic Review",
      "Pooled effect estimates",
      "Heterogeneity and sensitivity analyses",
      "Forest and funnel plots",
      "Certainty of evidence (GRADE) support",
    ],
  },
];

export const allPackages = [...packages, ...synthesis];

export const addOns = [
  "Journal formatting",
  "Cover letter and abstract editing",
  "Statistical analysis",
  "Scientific figures",
  "Similarity report and citation check",
  "Fast-track delivery",
];

export const taxNote = "Prices exclude GST and other applicable taxes.";

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
export const usd = (n: number) => "$" + n.toLocaleString("en-US");
