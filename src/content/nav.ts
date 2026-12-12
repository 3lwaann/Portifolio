import { Briefcase, FileText, FolderGit2, GraduationCap, Mail, Network } from "lucide-react";

/** The page's sections, in order: the desktop nav and the phone tab bar. */
export const sections = [
  { id: "experience", label: "Experience", Icon: Briefcase },
  { id: "skills", label: "Skills", Icon: Network },
  { id: "report", label: "Report", Icon: FileText },
  { id: "education", label: "Education", Icon: GraduationCap },
  { id: "projects", label: "Projects", Icon: FolderGit2 },
  { id: "contact", label: "Contact", Icon: Mail },
] as const;
