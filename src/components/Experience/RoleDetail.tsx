import type { Role } from "../../content/experience";
import styles from "./ExperienceTimeline.module.css";

/** Logo tile for a role, or its monogram when there is no logo. */
export function RoleMark({ role }: { role: Role }) {
  return role.logo ? (
    <span className={styles.mark} data-dark={role.logo.dark || undefined}>
      <img src={role.logo.src} width={role.logo.width} height={role.logo.height} alt="" loading="lazy" decoding="async" />
    </span>
  ) : (
    <span className={styles.mark} data-mono="">
      {role.monogram}
    </span>
  );
}
