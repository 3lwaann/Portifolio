export interface EducationItem {
  qualification: string;
  school: string;
  date: string;
  note?: string;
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
    note: "Torrance Award for Creativity, 2nd place at national level (2018).",
  },
];

export const languages = "Arabic (native) · English (fluent)";
