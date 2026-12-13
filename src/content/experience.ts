export interface Role {
  id: string;
  title: string;
  /** What the role was really about, shown beside the official title. */
  focus?: string;
  org: string;
  /** Short name for the timeline label. */
  short: string;
  place: string;
  start: string;
  end: string;
  /** Start month as [year, month 1–12], used to place the timeline dot. */
  startAt: readonly [number, number];
  /** Timeline label alignment where neighbours crowd it (default: centred). */
  labelAlign?: "start" | "center" | "end";
  logo?: { src: string; width: number; height: number; dark?: boolean };
  monogram: string;
  bullets: readonly string[];
  stats?: readonly { value: string; label: string }[];
  projects?: readonly { name: string; stack: string; summary: string }[];
}

/** Oldest first, for the timeline. Wording follows the CV (cv/cv.html). */
export const roles: readonly Role[] = [
  {
    id: "injaz-company",
    title: "Finance Officer",
    org: "INJAZ Bahrain Company Program",
    short: "INJAZ Company Program",
    place: "Bahrain",
    start: "Nov 2021",
    end: "May 2022",
    startAt: [2021, 11],
    logo: { src: "/images/logos/injaz.svg", width: 187, height: 80, dark: true },
    monogram: "IN",
    bullets: [
      "Served as Finance Officer for my school's INJAZ company team, tracking 50+ investor records and co-managing the budget over a seven-month program.",
    ],
  },
  {
    id: "afs",
    title: "Client Onboarding Intern",
    org: "Arab Financial Services",
    short: "Arab Financial Services",
    place: "Bahrain",
    start: "Jul 2023",
    end: "Sep 2023",
    startAt: [2023, 7],
    logo: { src: "/images/logos/afs.svg", width: 74, height: 44 },
    monogram: "AFS",
    bullets: [
      "Updated and maintained 1,000+ client data records with high accuracy.",
      "Supported the onboarding of 20+ merchant clients from start to finish.",
      "Helped set up 100+ POS terminals for merchant use.",
    ],
    stats: [
      { value: "1,000+", label: "Client records" },
      { value: "20+", label: "Merchants onboarded" },
      { value: "100+", label: "POS terminals" },
    ],
  },
  {
    id: "poly",
    title: "Student Support Coordinator",
    org: "Bahrain Polytechnic University",
    short: "Bahrain Polytechnic",
    place: "Bahrain",
    start: "Jul 2024",
    end: "Jul 2024",
    startAt: [2024, 7],
    logo: { src: "/images/logos/poly.png", width: 1080, height: 1080 },
    monogram: "BP",
    bullets: ["Supported campus orientation event planning and helped develop alumni engagement initiatives."],
  },
  {
    id: "nm",
    title: "Business Development Analyst",
    focus: "Research, budgeting and reporting",
    org: "Nadher Media",
    short: "Nadher Media",
    place: "Bahrain / Saudi Arabia",
    start: "Jul 2024",
    end: "Mar 2026",
    startAt: [2024, 7],
    logo: { src: "/images/logos/nm.png", width: 1241, height: 1119 },
    monogram: "NM",
    bullets: [
      "Produced 100+ reports, proposals, data visualizations and presentations for client deliverables and strategic decisions.",
      "Built the 12-month Saudi market budget by analyzing expenses, forecasting deals and identifying target accounts.",
      "Migrated financial data from Wafeq to Zoho Books to support invoicing, expense records and quotations.",
      "Coordinated 40+ projects through proposals, planning and partner communication.",
      "Researched 200+ prospective clients and designed outreach plans for Bahrain and KSA.",
      "Engaged 100+ locations, including malls, hotels and residential and commercial properties, and coordinated with 20+ real estate groups across two markets.",
      "Maintained CRM records across two CRMs to track client interactions and partnership pipelines in both markets, and trained new hires on Monday.com CRM and Zoho.",
      "Tested a new CMS product (Codot) in UAT cycles, documenting feedback and suggesting features.",
    ],
    stats: [
      { value: "100+", label: "Reports and visualizations" },
      { value: "40+", label: "Projects coordinated" },
    ],
  },
  {
    id: "bfb",
    title: "Research Intern",
    org: "Bahrain FinTech Bay",
    short: "Bahrain FinTech Bay",
    place: "Bahrain",
    start: "Feb 2026",
    end: "May 2026",
    startAt: [2026, 2],
    labelAlign: "end",
    logo: { src: "/images/logos/bfb.svg", width: 150, height: 150 },
    monogram: "BFB",
    bullets: [
      "Analyzed data on 100+ fintech companies across 15 verticals to show sector share and growth.",
      "Wrote case studies and analytical content on digital identity, payments, fintech technology and emerging GCC companies.",
      "Took part in interviews with fintech and economic development leaders.",
      "Contributed research, analysis and drafting to the Bahrain Fintech Ecosystem Report 2027.",
    ],
    stats: [
      { value: "100+", label: "Companies analyzed" },
      { value: "15", label: "Verticals" },
    ],
  },
  {
    id: "injaz-events",
    title: "Program and Events Management Intern",
    org: "INJAZ Bahrain",
    short: "INJAZ Bahrain",
    place: "Bahrain",
    start: "Jul 2026",
    end: "Oct 2026",
    startAt: [2026, 7],
    logo: { src: "/images/logos/injaz.svg", width: 187, height: 80, dark: true },
    monogram: "IN",
    bullets: [
      "Wrote pitch proposals for partner-funded events as part of the youth team.",
      "Prepared costing spreadsheets, execution plans and presentation decks for each pitch.",
      "Built programs and events from scratch.",
    ],
  },
  {
    id: "ga",
    title: "Data Science Bootcamp Fellow",
    org: "General Assembly",
    short: "General Assembly",
    place: "Bahrain",
    start: "Nov 2026",
    end: "Present",
    startAt: [2026, 11],
    logo: { src: "/images/logos/general-assembly.png", width: 158, height: 160 },
    monogram: "GA",
    bullets: ["Hands-on data science training, building data analysis skills in Python through project work."],
    projects: [
      {
        name: "YouTube Trending Videos Analysis",
        stack: "Python, data cleaning, EDA",
        summary:
          "Tested whether upload day and time relate to video performance. Cleaned corrupted text fields and presented the findings in a deck.",
      },
      {
        name: "Digital Medication Tracker",
        stack: "Python, Streamlit",
        summary: "Built an app to track personal medication intake and inventory.",
      },
    ],
  },
];

/**
 * Display order, the same on every screen size: by date, newest first, so the
 * line joining the cards reads as a timeline. (Nadher Media and Polytechnic
 * both start in Jul 2024; Nadher Media ran longer, so it comes first.)
 */
const DISPLAY_ORDER = ["ga", "injaz-events", "bfb", "nm", "poly", "afs", "injaz-company"] as const;

export const experienceRoles: readonly Role[] = DISPLAY_ORDER.map((id) => {
  const role = roles.find((r) => r.id === id);
  if (!role) throw new Error(`Unknown role id: ${id}`);
  return role;
});

/**
 * The visual guide: one highlight line and a few keywords per role, written
 * as an overview, not CV bullets. Facts stay CV-backed; the CV itself is sent
 * on request by email.
 */
export const roleHighlights: Record<string, { line: string; keywords: readonly string[] }> = {
  "injaz-company": {
    line: "First finance role: a student company's budget and 50+ investor records.",
    keywords: ["Budgeting", "Records"],
  },
  afs: {
    line: "Helped onboard 20+ merchants and kept 1,000+ client records accurate.",
    keywords: ["Onboarding", "Data accuracy", "POS"],
  },
  poly: {
    line: "Helped plan orientation for new students and shape alumni engagement.",
    keywords: ["Events", "Engagement"],
  },
  nm: {
    line: "Turned research into 100+ reports and visuals, and coordinated 40+ projects.",
    keywords: ["Market research", "Reporting", "Zoho migration"],
  },
  bfb: {
    line: "Researched Bahrain's fintech sector through case studies and interviews.",
    keywords: ["Sector research", "Case studies", "Interviews"],
  },
  "injaz-events": {
    line: "Turned youth event ideas into costed, partner-ready pitches.",
    keywords: ["Proposals", "Costing", "Events"],
  },
  ga: {
    line: "Building Python data skills through hands-on projects.",
    keywords: ["Python", "EDA", "Streamlit"],
  },
};

/** One colour per role for the flow (cards, links, keyword chips). */
export const roleColors: Record<string, string> = {
  "injaz-company": "#4d7c0f",
  afs: "#0369a1",
  poly: "#7c3aed",
  nm: "#1f5fd0",
  bfb: "#0f766e",
  "injaz-events": "#be185d",
  ga: "#c2410c",
};

const MONTHS =["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "Jul 2024" → [2024, 7]; "Present" → the current month. */
export function parseMonth(label: string): readonly [number, number] {
  if (label === "Present") {
    // Build date, so prerendered HTML and the browser always agree.
    const now = new Date(__BUILD_DATE__);
    return [now.getFullYear(), now.getMonth() + 1];
  }
  const [m, y] = label.split(" ");
  return [Number(y), MONTHS.indexOf(m ?? "") + 1];
}

/** Whole months in a role, counting the start and end months. */
export function durationMonths(role: Role): number {
  return monthIndex(parseMonth(role.end)) - monthIndex(role.startAt) + 1;
}

export function formatDuration(months: number): string {
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts = [];
  if (y) parts.push(`${y} yr${y > 1 ? "s" : ""}`);
  if (m) parts.push(`${m} mo${m > 1 ? "s" : ""}`);
  return parts.join(" ");
}

export function monthIndex([y, m]: readonly [number, number]): number {
  return y * 12 + (m - 1);
}

export function formatDates(role: Role): string {
  return role.start === role.end ? role.start : `${role.start} – ${role.end}`;
}
