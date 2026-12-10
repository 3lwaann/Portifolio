export const SITE_URL = "https://alis.fyi";

export const profile = {
  name: "Ali Nadeer Ezbayel",
  title: "Research, Data & Business Analysis",
  location: "Bahrain",
  /** Same wording everywhere: hero, meta, CV summary. */
  experience: "nearly 3 years",
  bio: "Research-minded analyst with a Banking & Finance background and a growing data science skill set. I turn research and data into clear reports, proposals and budgets.",
  target: "Looking for research, data or business analyst roles in Bahrain and the GCC.",
  email: "ali.ezbayel@gmail.com",
  phoneDisplay: "+973 3596 6325",
  phoneHref: "tel:+97335966325",
  linkedinHref: "https://www.linkedin.com/in/ali-ezbayel/",
  linkedinDisplay: "linkedin.com/in/ali-ezbayel",
  cvHref: "/cv/Ali_Nadeer_Ezbayel_CV.pdf",
  portrait: "/images/portrait-760.jpg",
} as const;

export interface Highlight {
  value: string;
  label: string;
  source: string;
}

/** Stats always carry a label and where/when, never a bare number. */
export const highlights: readonly Highlight[] = [
  { value: "100+", label: "Reports, data visualizations and presentations produced", source: "Nadher Media · 2024–26" },
  { value: "40+", label: "Projects coordinated, from proposals to partner communication", source: "Nadher Media · 2024–26" },
  { value: "1,000+", label: "Client records kept accurate while onboarding 20+ merchants", source: "Arab Financial Services · 2023" },
];

export const report = {
  title: "Bahrain Fintech Ecosystem Report 2027",
  role: ["Contributor", "Research Intern", "Bahrain FinTech Bay", "Feb – May 2026"],
  summary:
    "Contributed research, analysis and drafting to the report, including case studies and interviews with fintech and economic development leaders.",
  drafts: ["Digital identity", "Payments", "Fintech technology", "Emerging GCC companies"],
  publisherHref: "https://www.bahrainfintechbay.com/",
} as const;
