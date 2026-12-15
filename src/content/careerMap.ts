/**
 * The hero's career wall: one tile per role, each a named deliverable taken
 * from the CV (see experience.ts). No counts as headlines and nothing that
 * repeats the hero's own summary.
 */

export interface Tile {
  roleId: string;
  /** The big word: what the work was. */
  big: string;
  small: string;
  /** More named deliverables, for the larger tile only. */
  more?: readonly string[];
  tone?: "now" | "dark";
}

/* Order is the wall's reading order, current role first. */
export const careerTiles: readonly Tile[] = [
  {
    roleId: "ga",
    big: "Python",
    small: "YouTube Trending Videos Analysis and a Streamlit medication tracker",
    tone: "now",
  },
  {
    roleId: "nm",
    big: "Budgets",
    small: "The 12-month Saudi market budget, built from expenses, deal forecasts and target accounts",
    more: [
      "Client proposals and decks",
      "Wafeq to Zoho Books migration",
      "Bahrain and KSA outreach plans",
    ],
    tone: "dark",
  },
  {
    roleId: "bfb",
    big: "Report",
    small: "Bahrain Fintech Ecosystem Report 2027: case studies, interviews and drafting",
  },
  {
    roleId: "injaz-events",
    big: "Pitches",
    small: "Proposals, costing sheets and execution plans for partner-funded events",
  },
  {
    roleId: "poly",
    big: "Events",
    small: "Campus orientation planning and alumni engagement",
  },
  {
    roleId: "afs",
    big: "Onboarding",
    small: "Merchant clients from start to finish, and POS terminal setup",
  },
];
