export interface SkillDomain {
  id: string;
  label: string;
  /** Area colour: a bright tone that glows on the Skill map's navy stage. */
  color: string;
  items: readonly string[];
}

/** Skills and tools from the CV (cv/cv.html), grouped by area. */
export const skillDomains: readonly SkillDomain[] = [
  {
    id: "research",
    color: "#ff6b1a",
    label: "Research",
    items: ["Market research", "Client research", "Desk research", "Case study writing", "Interviews", "Information synthesis"],
  },
  {
    id: "analysis",
    color: "#ff9a5c",
    label: "Analysis",
    items: ["Data analysis", "Business analysis", "KPI monitoring", "Budgeting and forecasting", "Discrepancy detection", "Data accuracy"],
  },
  {
    id: "reporting",
    color: "#aeb4d6",
    label: "Reporting",
    items: ["Report writing", "Proposals", "Presentations", "Data visualization"],
  },
  {
    id: "data",
    color: "#e6e9ef",
    label: "Data and code",
    items: ["Python", "Streamlit", "Data cleaning", "EDA"],
  },
  {
    id: "office",
    color: "#f4c095",
    label: "Office tools",
    items: ["Microsoft Excel", "Microsoft Word", "PowerPoint"],
  },
  {
    id: "systems",
    color: "#c7cbe0",
    label: "Finance and CRM systems",
    items: ["Zoho Books", "Wafeq", "Monday.com CRM", "Codot (UAT)"],
  },
  {
    id: "people",
    color: "#ffc9a3",
    label: "People and delivery",
    items: ["Stakeholder management", "Project coordination", "Attention to detail", "Meeting deadlines"],
  },
];
