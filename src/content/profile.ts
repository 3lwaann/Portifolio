export const SITE_URL = "https://alis.fyi";

const EMAIL = "ali.ezbayel@gmail.com";

export const profile = {
  name: "Ali Nadeer Ezbayel",
  title: "Research, Data & Business Analysis",
  location: "Bahrain",
  /** Same wording everywhere: hero, meta, CV summary. */
  experience: "nearly 3 years",
  bio: "Research-minded analyst with a Banking & Finance background and a growing data science skill set. I turn research and data into clear reports, proposals and budgets.",
  target:
    "Looking for research, data or business analyst roles in Bahrain and the GCC.",
  email: EMAIL,
  /** The site's main call to action: the CV is sent on request, not downloaded. */
  cvRequestHref: `mailto:${EMAIL}?subject=${encodeURIComponent("CV request")}`,
  phoneDisplay: "+973 3596 6325",
  phoneHref: "tel:+97335966325",
  linkedinHref: "https://www.linkedin.com/in/ali-ezbayel/",
  linkedinDisplay: "linkedin.com/in/ali-ezbayel",
  portrait: "/images/portrait-760.jpg",
  /** Cut-out version for the phone hero band (background removed). */
  portraitCutout: "/images/portrait-cutout-2.webp",
} as const;

export interface Highlight {
  value: string;
  label: string;
  /** Two or three words, for the phone tiles. */
  short: string;
  source: string;
}

/** Stats always carry a label and where/when, never a bare number. */
export const highlights: readonly Highlight[] = [
  {
    value: "100+",
    label:
      "Fintech companies analyzed across 15 verticals for sector share and growth",
    short: "Fintech companies analyzed",
    source: "Bahrain FinTech Bay, 2026",
  },
  {
    value: "40+",
    label: "Projects coordinated, from first proposal to partner follow-up",
    short: "Projects coordinated",
    source: "Nadher Media, 2024–26",
  },
  {
    value: "1,000+",
    label: "Client records kept accurate, with 20+ merchants onboarded",
    short: "Client records kept accurate",
    source: "Arab Financial Services, 2023",
  },
];

export const report = {
  title: "Bahrain Fintech Ecosystem Report 2027",
  role: [
    "Contributor",
    "Research Intern",
    "Bahrain FinTech Bay",
    "Feb – May 2026",
  ],
  summary:
    "I contributed research, analysis and drafting to the report, from company case studies to interviews with fintech and economic development leaders.",
  drafts: [
    "Digital identity",
    "Payments",
    "Fintech technology",
    "Emerging GCC companies",
  ],
  publisherHref: "https://www.bahrainfintechbay.com/",
} as const;
