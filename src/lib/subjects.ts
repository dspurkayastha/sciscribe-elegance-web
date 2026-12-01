export type Subject = {
  slug: string;
  name: string;
  short: string;
  work: string;
  image: string;
  alt: string;
  covers: string[];
  common: string[];
};

export const subjects: Subject[] = [
  {
    slug: "medicine",
    name: "Medicine & health",
    short: "Clinical studies, case reports, theses",
    work: "Clinical research, case reports, MD and MS theses, public health and nursing studies.",
    image: "/img/medicine.webp",
    alt: "Macro photograph of a drop of liquid on a glass slide",
    covers: ["Clinical trials and cohort studies", "Case reports and case series", "Systematic reviews and meta-analyses", "MD, MS and DNB theses", "Public health and nursing research"],
    common: ["CONSORT, STROBE, CARE and PRISMA checklist review", "Statistics for clinical data", "Tables of baseline characteristics and outcomes"],
  },
  {
    slug: "life-sciences",
    name: "Life sciences",
    short: "Lab papers, reviews, posters",
    work: "Biology, biotechnology, microbiology, genetics and ecology.",
    image: "/img/life-sciences.webp",
    alt: "Macro photograph of the veins of a leaf",
    covers: ["Laboratory research papers", "Review articles", "PhD and MSc theses", "Conference posters"],
    common: ["Methods sections that others can repeat", "Figure panels and legends", "Statistics for experimental data"],
  },
  {
    slug: "physical-sciences",
    name: "Physical sciences",
    short: "Physics, chemistry, earth sciences",
    work: "Physics, chemistry, mathematics, earth and environmental sciences.",
    image: "/img/physical-sciences.webp",
    alt: "Macro photograph of the facets of a quartz crystal",
    covers: ["Journal articles and letters", "PhD and MSc theses", "Conference papers"],
    common: ["Equations, units and notation kept consistent", "Plots and schematics", "LaTeX and journal templates"],
  },
  {
    slug: "engineering",
    name: "Engineering & tech",
    short: "Conference papers, theses, reports",
    work: "Civil, mechanical, electrical, computer science and allied fields.",
    image: "/img/engineering.webp",
    alt: "Macro photograph of the teeth of a machined gear",
    covers: ["Conference and journal papers", "MTech and PhD theses", "Technical reports"],
    common: ["IEEE, ASME and other house styles", "Diagrams, tables and results figures", "Clear statements of contribution"],
  },
  {
    slug: "social-sciences",
    name: "Social sciences",
    short: "Surveys, fieldwork, mixed methods",
    work: "Sociology, psychology, economics, education, political science and development studies.",
    image: "/img/social-sciences.webp",
    alt: "Macro photograph of steel pins catching the light",
    covers: ["Survey and fieldwork studies", "Qualitative and mixed-methods research", "PhD and MPhil theses"],
    common: ["Survey and regression analysis", "Reporting qualitative findings", "APA and other referencing styles"],
  },
  {
    slug: "humanities",
    name: "Humanities",
    short: "History, literature, philosophy",
    work: "History, literature, philosophy, languages and religious studies.",
    image: "/img/humanities.webp",
    alt: "Macro photograph of the gilded edge of a book",
    covers: ["Theses and dissertations", "Journal articles and book chapters", "Conference papers"],
    common: ["Argument and structure across long chapters", "Chicago, MLA and footnote styles", "Quotations and translations checked for consistency"],
  },
  {
    slug: "arts",
    name: "Arts & design",
    short: "Practice-based theses, exegeses",
    work: "Fine art, design, architecture, music, film and performance.",
    image: "/img/arts.webp",
    alt: "Macro photograph of ridges of oil paint",
    covers: ["Practice-based theses and exegeses", "Artist statements and catalogue essays", "Conference papers"],
    common: ["Writing that sits beside creative work", "Image captions and figure lists", "Portfolio and exhibition documentation"],
  },
  {
    slug: "commerce",
    name: "Commerce & management",
    short: "Business research, case studies",
    work: "Management, finance, marketing, accounting and hospitality.",
    image: "/img/commerce.webp",
    alt: "Macro photograph of the milled edge of coins",
    covers: ["MBA and PhD theses", "Case studies", "Journal articles"],
    common: ["Survey and financial data analysis", "Tables and charts for results", "Harvard and APA referencing"],
  },
  {
    slug: "law",
    name: "Law",
    short: "Dissertations, articles, briefs",
    work: "Legal research at LLB, LLM and PhD level.",
    image: "/img/law.webp",
    alt: "Macro photograph of a pressed wax seal",
    covers: ["LLM and PhD dissertations", "Law review and journal articles", "Research papers"],
    common: ["Citation styles such as OSCOLA and Bluebook", "Structure of legal argument", "Footnotes and tables of cases"],
  },
];

export const subjectBySlug = (s: string) => subjects.find((x) => x.slug === s);
