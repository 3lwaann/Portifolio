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
  /** The question the work answers, how it was built, and what it produced. */
  question: string;
  build: string;
  outcome: string;
  /** Hard facts for the metadata strip. */
  facts: readonly { label: string; value: string }[];
  tags: readonly string[];
  links: readonly ProjectLink[];
  /** Screens of the app, 1200 x 750, shown in the revolving carousel. */
  shots: readonly { src: string; label: string }[];
  group: "apps" | "bootcamp";
}

/**
 * The user's projects. Wording follows each app's own description, the repo
 * READMEs and what the live sites show; no claims beyond that.
 */
export const projects: readonly Project[] = [
  {
    id: "jobtrak",
    question: "Which applications are worth making, and how many does it take to land an interview?",
    build: "A Next.js app with an application tracker, a fit check that points out what is weak in your match, and a tailored resume you can download.",
    outcome: "Every application in one list, with the applications-per-interview rate worked out for you.",
    facts: [{ label: "Type", value: "Web app" }, { label: "Tracks", value: "Applications and interviews" }, { label: "Output", value: "Tailored resume" }],
    group: "apps",
    name: "JobTrak",
    kind: "Job search tracker",
    summary:
      "Tracks every job application in one place and shows how many applications it takes to land an interview. Before you apply, it checks how well you fit the job, points out what's weak and gives you a tailored resume to download.",
    tags: ["Next.js", "Application tracking", "Resume matching"],
    links: [{ label: "Open the app", href: "https://jobtrak.space/", kind: "open" }],
    shots: [
      { src: "/images/projects/jobtrak-home-2.webp", label: "The search at a glance" },
      { src: "/images/projects/jobtrak-tracker-2.webp", label: "Every application in one list" },
      { src: "/images/projects/jobtrak-analyze-2.webp", label: "Fit check and tailored resume" },
    ],
  },
  {
    id: "gold",
    question: "What is gold worth today in USD or BHD, and how does it move with U.S. macro indicators?",
    build: "Five tabs: live price with 24K to 18K prices and history, a My gold tracker, FRED macro indicators with a correlation chart, buy, sell and zakat tools, and gold news. Built in Next.js and TypeScript with Recharts.",
    outcome: "Profit or loss on each purchase at a glance, and every panel names its data source.",
    facts: [{ label: "Tabs", value: "5" }, { label: "Currencies", value: "USD, BHD" }, { label: "Macro data", value: "FRED" }],
    group: "apps",
    name: "Gold Research Observatory",
    kind: "Gold market dashboard",
    summary:
      "A live dashboard in five tabs: today's gold price in USD or BHD with 24K to 18K prices and history, a My gold tracker that shows the profit or loss on each purchase, U.S. macro indicators from FRED with a correlation chart, Tools for buy, sell and zakat sums, and gold news. Every panel names its data source.",
    tags: ["Next.js", "TypeScript", "FRED data", "Recharts"],
    links: [
      { label: "Open the app", href: "https://gold-ashen-ten.vercel.app/", kind: "open" },
      { label: "Code", href: "https://github.com/3lwaann/Gold", kind: "code" },
    ],
    shots: [
      { src: "/images/projects/gold-overview-2.webp", label: "Price today and history" },
      { src: "/images/projects/gold-markets-2.webp", label: "Macro indicators and correlation" },
      { src: "/images/projects/gold-tools-2.webp", label: "Buy, sell and zakat sums" },
    ],
  },
  {
    id: "bank",
    question: "Where does my money go each month, and will I stay inside my budget?",
    build: "A phone-first expense tracker. Log a payment in seconds, see the month against a budget with a forecast, and get a safe-to-spend figure for the rest of the month. Budgets, goals and regular bills sit under Plan, and everything is saved on the device only.",
    outcome: "One view of the month: spent so far, the forecast, which budgets are over and how it compares with last month. The demo runs on sample data.",
    facts: [{ label: "Pages", value: "Today, Activity, Plan, Report" }, { label: "Currency", value: "BHD" }, { label: "Data", value: "Saved on the device" }],
    group: "apps",
    name: "Drip",
    kind: "Expense tracker",
    summary:
      "An expense tracker built for the phone. Today shows what is spent against the month's budget, a forecast and how much is safe to spend. Activity lists every payment with search and category filters, Plan holds budgets, goals and regular bills, and Report compares the month with the one before. Nothing leaves the device.",
    tags: ["JavaScript", "Expense tracking", "Budgeting"],
    links: [{ label: "Open the app", href: "https://bank-phi-sooty.vercel.app/", kind: "open" }],
    shots: [
      { src: "/images/projects/drip-today-2.webp", label: "Today: spend, forecast and safe to spend" },
      { src: "/images/projects/drip-plan-2.webp", label: "Plan: budgets and where the salary goes" },
      { src: "/images/projects/drip-report-2.webp", label: "Report: the month against the last" },
    ],
  },
  {
    id: "claudia",
    question: "Can screen reading, copy history and code clean up sit one key away, without spending AI tokens?",
    build: "A Windows app built with Tauri, Rust and TypeScript that lives in a notch at the top of the screen. It reads text from the screen and images, keeps your copies, cleans up code and chats with Claude through your own login.",
    outcome: "Most of it works offline and costs no tokens, and anything that does spend them is marked AI.",
    facts: [{ label: "Platform", value: "Windows" }, { label: "API key", value: "Not needed" }, { label: "Core tools", value: "Work offline" }],
    group: "apps",
    name: "Claudia",
    kind: "Windows desktop helper",
    summary:
      "A small Windows helper that lives in a notch at the top of the screen. It reads text from your screen and images, keeps your recent copies, cleans up copied code and chats with Claude using your own login. Most of it works offline.",
    tags: ["Tauri", "Rust", "TypeScript", "Windows"],
    links: [{ label: "Code", href: "https://github.com/3lwaann/Claudia", kind: "code" }],
    shots: [
      { src: "/images/projects/claudia-clean.webp", label: "Clean code copied from slides or notebooks" },
      { src: "/images/projects/claudia-scan.webp", label: "Read text from the screen or a picture" },
      { src: "/images/projects/claudia-settings.webp", label: "Settings and shortcuts" },
    ],
  },
  {
    id: "youtube",
    question: "Do upload day and hour relate to views and engagement for U.S. Education and Entertainment videos?",
    build: "Cleaned 161,000+ rows of YouTube trending data and tested the relationship in Python with pandas and seaborn, as a pair project with Mohamed Adel.",
    outcome: "Sunday uploads reached about 2.3 times Monday's median views. Presented as a 20-slide deck.",
    facts: [{ label: "Rows", value: "161,000+" }, { label: "Deck", value: "20 slides" }, { label: "Partner", value: "Mohamed Adel" }],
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
    shots: [
      { src: "/images/projects/youtube.webp", label: "Views by day and time of day" },
      { src: "/images/projects/youtube-days.webp", label: "Views and interactions by day" },
      { src: "/images/projects/youtube-hours.webp", label: "Views by publish hour" },
    ],
  },
  {
    id: "medication",
    question: "Which doses are due today, do two medications share an ingredient, and is stock running low?",
    build: "A Streamlit app: add medications with their dose times, follow a daily schedule with a tick box per dose, and load and save the data as CSV with pandas.",
    outcome: "A shared-ingredient check, and a refill warning when stock runs low.",
    facts: [{ label: "Type", value: "Streamlit app" }, { label: "Storage", value: "CSV" }, { label: "Alert", value: "Refill warning" }],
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
    shots: [
      { src: "/images/projects/medication.webp", label: "Home page" },
      { src: "/images/projects/medication-add.webp", label: "Add a medication" },
    ],
  },
];
