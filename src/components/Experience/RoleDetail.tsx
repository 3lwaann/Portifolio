import type { Role } from "../../content/experience";
import { OrgLogo } from "../OrgLogo/OrgLogo";

/** Logo tile for a role, through the shared OrgLogo. */
export function RoleMark({ role }: { role: Role }) {
  return <OrgLogo logo={role.logo} monogram={role.monogram} size={42} />;
}
