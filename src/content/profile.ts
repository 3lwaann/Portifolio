export const SITE_URL = "https://alis.fyi";

const EMAIL = "ali.ezbayel@gmail.com";

export const profile = {
  name: "Ali Nadeer Ezbayel",
  title: "Research, Data & Business Analysis",
  location: "Bahrain",
  /** Same wording everywhere: hero, meta, CV summary. */
  experience: "nearly 3 years",
  bio: "Banking and Finance graduate, now a data science fellow at General Assembly, with nearly 3 years across research, reporting and finance roles in Bahrain and Saudi Arabia.",
  /** The hero's summary: the bio plus where the roles were. */
  heroLead: "I turn data and research into reports, proposals and budgets.",
  heroBio:
    "Banking and Finance graduate, data science fellow at General Assembly. Nearly 3 years of research, reporting and finance work in Bahrain and Saudi Arabia, at Bahrain FinTech Bay, Nadher Media and INJAZ.",
  target:
    "Looking for research, data or business analyst roles in Bahrain and the GCC.",
  lookingFor: "Roles in finance, banking, research and data analysis across Bahrain and the GCC",
  email: EMAIL,
  /** The site's main call to action: the CV is sent on request, not downloaded. */
  cvRequestHref: `mailto:${EMAIL}?subject=${encodeURIComponent("CV request")}`,
  phoneDisplay: "+973 3596 6325",
  phoneHref: "tel:+97335966325",
  linkedinHref: "https://www.linkedin.com/in/ali-ezbayel/",
  linkedinDisplay: "linkedin.com/in/ali-ezbayel",
} as const;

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
