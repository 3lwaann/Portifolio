import { Award, Briefcase, FolderGit2, Mail } from "lucide-react";

/** The page's sections, in order: the desktop nav and the phone tab bar. */
export const sections = [
  { id: "career", label: "Expertise", Icon: Briefcase },
  { id: "credentials", label: "Credentials", Icon: Award },
  { id: "projects", label: "Projects", Icon: FolderGit2 },
  { id: "contact", label: "Contact", Icon: Mail },
] as const;
