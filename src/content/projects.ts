export interface ProjectLink {
  label: string;
  href: string;
  /** "open" is the main link (filled); "code" gets the GitHub mark. */
  kind: "open" | "code";
}

export interface Project {
  id: string;
  name: string;
  /** What kind of work it is, one short line under the name. */
  kind: string;
  summary: string;
  tags: readonly string[];
  links: readonly ProjectLink[];
  shot: { src: string; width: number; height: number };
  group: "apps" | "bootcamp";
}

/**
 * The user's projects. Wording follows each app's own description, the repo
 * READMEs and what the live sites show; no claims beyond that.
 */
export const projects: readonly Project[] = [
  {
    id: "bank",
    group: "apps",
    name: "Bank Earnings Research Lab",
    kind: "Bank and fintech analysis",
    summary:
      "Compares banks and fintechs over time, starting with BENEFIT and National Bank of Bahrain from their audited statements (FY2020 to FY2025). Every ratio shows its formula, and the research brief links each finding to the rows behind it.",
    tags: ["JavaScript", "Financial ratios", "CSV import"],
    links: [{ label: "Open the app", href: "https://bank-phi-sooty.vercel.app/", kind: "open" }],
    shot: { src: "/images/projects/bank.webp", width: 1200, height: 750 },
  },
  {
    id: "gold",
    group: "apps",
    name: "Gold Research Observatory",
    kind: "Gold market dashboard",
    summary:
      "Live gold prices in USD and BHD, melt value by karat and U.S. macro indicators from FRED on one page, with gold news and a comparison chart that measures correlation. Every panel names its data source.",
    tags: ["Next.js", "TypeScript", "FRED data", "Recharts"],
    links: [
      { label: "Open the app", href: "https://gold-ashen-ten.vercel.app/", kind: "open" },
      { label: "Code", href: "https://github.com/3lwaann/Gold", kind: "code" },
    ],
    shot: { src: "/images/projects/gold.webp", width: 1200, height: 750 },
  },
  {
    id: "jobtrak",
    group: "apps",
    name: "JobTrak",
    kind: "Job search tracker",
    summary:
      "Tracks every job application in one place, shows how many applications it takes to land an interview, and checks a resume against each job before you apply.",
    tags: ["Next.js", "Application tracking", "Resume matching"],
    links: [{ label: "Open the app", href: "https://jobtrak.space/", kind: "open" }],
    shot: { src: "/images/projects/jobtrak.webp", width: 1200, height: 750 },
  },
  {
    id: "youtube",
    group: "bootcamp",
    name: "YouTube Trending Analysis",
    kind: "Exploratory data analysis, pair project",
    summary:
      "With Mohamed Adel, cleaned 161,000+ rows of YouTube trending data and tested whether upload day and hour relate to views and engagement for U.S. Education and Entertainment videos. Sunday uploads reached about 2.3 times Monday's median views. Presented as a 20-slide deck.",
    tags: ["Python", "pandas", "seaborn", "EDA"],
    links: [
      {
        label: "See the slides",
        href: "https://github.com/AliNadeer1/Project2_Pairwork_AliNadeer_Mohd_Adel_Youtube_TrendingDS/blob/main/Project2_Pairwork_AliNadeer_Mohd_Adel_Youtube_TrendingDS.pdf",
        kind: "open",
      },
      {
        label: "Notebook",
        href: "https://github.com/AliNadeer1/Project2_Pairwork_AliNadeer_Mohd_Adel_Youtube_TrendingDS",
        kind: "code",
      },
    ],
    shot: { src: "/images/projects/youtube.webp", width: 1200, height: 750 },
  },
  {
    id: "medication",
    group: "bootcamp",
    name: "Digital Medication Tracker",
    kind: "Streamlit app",
    summary:
      "Add medications with their dose times, follow a daily schedule with a tick box for each dose, check whether two medications share an ingredient, and get a refill warning when stock runs low. Data loads from and saves to CSV.",
    tags: ["Python", "Streamlit", "pandas"],
    links: [
      { label: "Open the app", href: "https://digitalmedicationtracker--ali-nadeer-ezbayel.streamlit.app/", kind: "open" },
      { label: "Code", href: "https://github.com/AliNadeer1/digital_medication_tracker--ali-nadeer-ezbayel", kind: "code" },
    ],
    shot: { src: "/images/projects/medication.webp", width: 1200, height: 750 },
  },
];
