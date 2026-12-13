export interface EducationItem {
  qualification: string;
  school: string;
  date: string;
  notes?: readonly string[];
}

/** CV wording. */
export const education: readonly EducationItem[] = [
  { qualification: "Data Science Bootcamp", school: "General Assembly, Bahrain", date: "Nov 2026 – Present" },
  {
    qualification: "Bachelor's in Business (Banking & Finance)",
    school: "Bahrain Polytechnic University",
    date: "Sep 2022 – Jul 2026",
  },
  {
    qualification: "High School Diploma (IB Programme Coursework)",
    school: "APG School, Bahrain",
    date: "Jun 2022",
    notes: [
      "Finance Officer in the school's INJAZ Company Program (Nov 2021 – May 2022), tracking 50+ investor records and co-managing the budget.",
      "Torrance Award for Creativity, 2nd place at national level (2018).",
    ],
  },
];

export const languages = "Arabic (native), English (fluent)";
