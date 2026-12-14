import { Award, Briefcase, FolderGit2, Mail, Network } from "lucide-react";

/** The page's sections, in order: the desktop nav and the phone tab bar. */
export const sections = [
  { id: "experience", label: "Experience", Icon: Briefcase },
  { id: "skills", label: "Skills", Icon: Network },
  { id: "credentials", label: "Credentials", Icon: Award },
  { id: "projects", label: "Projects", Icon: FolderGit2 },
  { id: "contact", label: "Contact", Icon: Mail },
] as const;
