export interface SkillDomain {
  id: string;
  label: string;
  /** Marker colour for this area: used only on small squares and edges. */
  color: string;
  items: readonly string[];
}

/** Skills and tools from the CV (cv/cv.html), grouped by area. */
export const skillDomains: readonly SkillDomain[] = [
  {
    id: "research",
    label: "Research",
    color: "#1f5fd0",
    items: ["Market research", "Client research", "Desk research", "Case study writing", "Interviews", "Information synthesis"],
  },
  {
    id: "analysis",
    label: "Analysis",
    color: "#0f766e",
    items: ["Data analysis", "Business analysis", "KPI monitoring", "Budgeting and forecasting", "Discrepancy detection", "Data accuracy"],
  },
  {
    id: "reporting",
    label: "Reporting",
    color: "#7c3aed",
    items: ["Report writing", "Proposals", "Presentations", "Data visualization"],
  },
  {
    id: "data",
    label: "Data and code",
    color: "#c2410c",
    items: ["Python", "Streamlit", "Data cleaning", "EDA"],
  },
  {
    id: "office",
    label: "Office tools",
    color: "#0369a1",
    items: ["Microsoft Excel", "Microsoft Word", "PowerPoint"],
  },
  {
    id: "systems",
    label: "Finance and CRM systems",
    color: "#be185d",
    items: ["Zoho Books", "Wafeq", "Monday.com CRM", "Codot (UAT)"],
  },
  {
    id: "people",
    label: "People and delivery",
    color: "#4d7c0f",
    items: ["Stakeholder management", "Project coordination", "Attention to detail", "Meeting deadlines"],
  },
];
