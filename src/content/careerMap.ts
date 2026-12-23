import { skillDomains } from "./skills";

/**
 * The career map's links. Every outcome belongs to one role and lists the
 * skills the CV ties to that work (wording follows experience.ts and
 * skills.ts). Skill names must match skills.ts exactly.
 */
export interface Outcome {
  id: string;
  roleId: string;
  title: string;
  detail: string;
  skills: readonly string[];
}

/** Current role first, then newest to oldest. */
export const outcomes: readonly Outcome[] = [
  {
    id: "ga-youtube",
    roleId: "ga",
    title: "YouTube Trending Videos Analysis",
    detail:
      "Tested whether upload day and time relate to video performance. Cleaned corrupted text fields and presented the findings in a deck.",
    skills: ["Python", "Data science", "Data cleaning", "EDA", "Big Data", "Data analysis", "Data interpretation", "Data visualization", "Presentations"],
  },
  {
    id: "ga-meds",
    roleId: "ga",
    title: "Digital Medication Tracker",
    detail: "Built an app to track personal medication intake and inventory.",
    skills: ["Streamlit", "Problem solving"],
  },
  {
    id: "injaz-pitches",
    roleId: "injaz-events",
    title: "Pitch proposals for partner-funded events",
    detail:
      "Wrote the proposals with a costing spreadsheet, an execution plan and a presentation deck for each pitch.",
    skills: ["Proposals", "Budgeting", "Presentations", "Communication", "Relationship building"],
  },
  {
    id: "injaz-programs",
    roleId: "injaz-events",
    title: "Programs and events built from scratch",
    detail: "Built programs and events from scratch as part of the youth team.",
    skills: ["Program management", "Program planning", "Event management", "Event planning", "Project coordination", "Teamwork"],
  },
  {
    id: "bfb-report",
    roleId: "bfb",
    title: "Bahrain Fintech Ecosystem Report 2027",
    detail:
      "Contributed research, analysis and drafting, from company case studies to interviews with fintech and economic development leaders.",
    skills: ["Report writing", "Business research", "Case study writing", "Interviews", "Research support", "Research projects"],
  },
  {
    id: "bfb-data",
    roleId: "bfb",
    title: "Sector data on 100+ fintech companies",
    detail: "Analyzed data on 100+ fintech companies across 15 verticals to show sector share and growth.",
    skills: ["Data analysis", "Quantitative research", "Market research", "Data interpretation", "Business insights", "Analytical skills", "Research skills"],
  },
  {
    id: "nm-budget",
    roleId: "nm",
    title: "12-month Saudi market budget",
    detail: "From analyzed expenses, forecast deals and target accounts.",
    skills: ["Business development", "Business analysis", "Project coordination", "Budgeting and forecasting", "Microsoft Excel"],
  },
  {
    id: "nm-reports",
    roleId: "nm",
    title: "100+ reports, proposals and decks",
    detail: "Visualizations and presentations for client deliverables and decisions.",
    skills: ["Report writing", "Proposals", "Presentations", "Data visualization"],
  },
  {
    id: "nm-migration",
    roleId: "nm",
    title: "Wafeq to Zoho Books migration",
    detail: "Moved financial data behind invoices, expenses and quotations.",
    skills: ["Zoho Books", "Wafeq", "Bookkeeping", "Financial accounting", "Data accuracy"],
  },
  {
    id: "nm-outreach",
    roleId: "nm",
    title: "200+ prospects researched",
    detail: "Designed outreach plans for Bahrain and KSA.",
    skills: ["Client research", "Market research", "Identifying new opportunities", "New business opportunities", "Business development support"],
  },
  {
    id: "nm-projects",
    roleId: "nm",
    title: "40+ projects coordinated",
    detail: "Through proposals, planning and partner communication.",
    skills: ["Project coordination", "Stakeholder management", "Communication", "Client relations"],
  },
  {
    id: "nm-crm",
    roleId: "nm",
    title: "CRM records and Codot testing",
    detail: "Kept two CRMs, trained new hires and tested the Codot CMS in UAT.",
    skills: ["Customer relationship management (CRM)", "Monday.com CRM", "Codot (UAT)", "Relationship building"],
  },
  {
    id: "poly-events",
    roleId: "poly",
    title: "Campus orientation and alumni engagement",
    detail: "Supported orientation event planning and helped develop alumni engagement initiatives.",
    skills: ["Student support", "Student affairs", "Alumni affairs", "Orientation programs", "Event planning", "Project coordination", "Communication", "Teamwork"],
  },
  {
    id: "afs-onboarding",
    roleId: "afs",
    title: "1,000+ client records, 20+ merchants onboarded",
    detail:
      "Kept 1,000+ client records accurate, supported 20+ merchant clients from start to finish and helped set up 100+ POS terminals.",
    skills: ["Data accuracy", "Data entry", "Point of sale (POS) systems", "Customer service", "Service delivery", "Operations", "Client relations", "Teamwork", "Problem solving"],
  },
];

export interface MapSkill {
  name: string;
  domain: string;
}

const used = new Set(outcomes.flatMap((o) => o.skills));

/** Skills that appear in at least one outcome, grouped in the order of skills.ts. */
export const mappedSkills: readonly MapSkill[] = skillDomains.flatMap((d) =>
  d.items.filter((i) => used.has(i)).map((name) => ({ name, domain: d.label })),
);

/** CV skills with no outcome of their own, listed under the map so none is lost. */
export const otherSkills: readonly string[] = skillDomains.flatMap((d) =>
  d.items.filter((i) => !used.has(i)),
);

/** The hero card: one named deliverable per role, each opening that role on the map. */
export const heroTiles: readonly { roleId: string; word: string }[] = [
  { roleId: "ga", word: "Data Science" },
  { roleId: "injaz-events", word: "Programs" },
  { roleId: "bfb", word: "Research & Publications" },
  { roleId: "nm", word: "Business Dev Analysis" },
  { roleId: "poly", word: "Coordination" },
  { roleId: "afs", word: "Onboarding & Operations" },
];

/** Event the hero card sends to open a role on the career map. */
export const CAREER_SELECT = "career-select";
