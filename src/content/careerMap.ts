/**
 * The hero's career map: roles lead to the skills each one used, and the
 * skills to what they produced. Every result is a line from the CV
 * (see experience.ts); nothing here is new.
 */

export interface MapSkill {
  id: string;
  label: string;
  color: string;
}

export interface MapResult {
  id: string;
  /** A figure, when the CV gives one. */
  value?: string;
  label: string;
  /** Where it comes from, shown in the details strip. */
  detail: string;
}

export const mapSkills: readonly MapSkill[] = [
  { id: "data", label: "Data and code", color: "#e6e9ef" },
  { id: "research", label: "Research", color: "#ff6b1a" },
  { id: "reporting", label: "Reporting", color: "#aeb4d6" },
  { id: "analysis", label: "Analysis", color: "#ff9a5c" },
  { id: "coordination", label: "Coordination", color: "#f4c095" },
];

export const mapResults: readonly MapResult[] = [
  {
    id: "python",
    value: "2",
    label: "Python projects",
    detail: "YouTube Trending Videos Analysis and a Streamlit medication tracker, at General Assembly.",
  },
  {
    id: "companies",
    value: "100+",
    label: "Fintech companies analyzed",
    detail: "Across 15 verticals, to show sector share and growth, at Bahrain FinTech Bay.",
  },
  {
    id: "report",
    label: "Fintech Ecosystem Report 2027",
    detail: "Research, analysis and drafting for Bahrain FinTech Bay's report.",
  },
  {
    id: "events",
    label: "Event pitches and plans",
    detail: "Pitch proposals, costing spreadsheets and execution plans at INJAZ Bahrain; orientation events at Bahrain Polytechnic.",
  },
  {
    id: "reports",
    value: "100+",
    label: "Reports, proposals and visuals",
    detail: "Client deliverables and strategic decisions at Nadher Media.",
  },
  {
    id: "budget",
    value: "12-month",
    label: "Saudi market budget",
    detail: "Built by analyzing expenses, forecasting deals and identifying target accounts, at Nadher Media.",
  },
  {
    id: "records",
    value: "1,000+",
    label: "Client records kept accurate",
    detail: "With 20+ merchants onboarded, at Arab Financial Services.",
  },
  {
    id: "projects",
    value: "40+",
    label: "Projects coordinated",
    detail: "Through proposals, planning and partner communication, at Nadher Media.",
  },
];

/** [role id, skill id, result id]: one line of the CV each. */
export const mapLinks: readonly (readonly [string, string, string])[] = [
  ["ga", "data", "python"],
  ["injaz-events", "reporting", "events"],
  ["injaz-events", "coordination", "events"],
  ["bfb", "research", "companies"],
  ["bfb", "analysis", "companies"],
  ["bfb", "research", "report"],
  ["bfb", "reporting", "report"],
  ["nm", "reporting", "reports"],
  ["nm", "analysis", "budget"],
  ["nm", "coordination", "projects"],
  ["poly", "coordination", "events"],
  ["afs", "analysis", "records"],
];
