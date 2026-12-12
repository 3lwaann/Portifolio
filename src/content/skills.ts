export interface SkillDomain {
  id: string;
  label: string;
  /** Area colour: a muted jewel tone, used for the marker, title, chip tint and link. */
  color: string;
  items: readonly string[];
}

/** Skills and tools from the CV (cv/cv.html), grouped by area. */
export const skillDomains: readonly SkillDomain[] = [
  {
    id: "research",
    color: "#2456c6",
    label: "Research",
    items: ["Market research", "Client research", "Desk research", "Case study writing", "Interviews", "Information synthesis"],
  },
  {
    id: "analysis",
    color: "#13786a",
    label: "Analysis",
    items: ["Data analysis", "Business analysis", "KPI monitoring", "Budgeting and forecasting", "Discrepancy detection", "Data accuracy"],
  },
  {
    id: "reporting",
    color: "#6a4bc4",
    label: "Reporting",
    items: ["Report writing", "Proposals", "Presentations", "Data visualization"],
  },
  {
    id: "data",
    color: "#b85d22",
    label: "Data and code",
    items: ["Python", "Streamlit", "Data cleaning", "EDA"],
  },
  {
    id: "office",
    color: "#1c7899",
    label: "Office tools",
    items: ["Microsoft Excel", "Microsoft Word", "PowerPoint"],
  },
  {
    id: "systems",
    color: "#a83d62",
    label: "Finance and CRM systems",
    items: ["Zoho Books", "Wafeq", "Monday.com CRM", "Codot (UAT)"],
  },
  {
    id: "people",
    color: "#55782a",
    label: "People and delivery",
    items: ["Stakeholder management", "Project coordination", "Attention to detail", "Meeting deadlines"],
  },
];
