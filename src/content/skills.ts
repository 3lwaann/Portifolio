export interface SkillDomain {
  id: string;
  label: string;
  items: readonly string[];
}

/** Skills and tools from the CV (cv/cv.html), grouped by area. */
export const skillDomains: readonly SkillDomain[] = [
  {
    id: "research",
    label: "Research",
    items: ["Market research", "Client research", "Desk research", "Case study writing", "Interviews", "Information synthesis"],
  },
  {
    id: "analysis",
    label: "Analysis",
    items: ["Data analysis", "Business analysis", "KPI monitoring", "Budgeting and forecasting", "Discrepancy detection", "Data accuracy"],
  },
  {
    id: "reporting",
    label: "Reporting",
    items: ["Report writing", "Proposals", "Presentations", "Data visualization"],
  },
  {
    id: "data",
    label: "Data and code",
    items: ["Python", "Streamlit", "Data cleaning", "EDA"],
  },
  {
    id: "office",
    label: "Office tools",
    items: ["Microsoft Excel", "Microsoft Word", "PowerPoint"],
  },
  {
    id: "systems",
    label: "Finance and CRM systems",
    items: ["Zoho Books", "Wafeq", "Monday.com CRM", "Codot (UAT)"],
  },
  {
    id: "people",
    label: "People and delivery",
    items: ["Stakeholder management", "Project coordination", "Attention to detail", "Meeting deadlines"],
  },
];
