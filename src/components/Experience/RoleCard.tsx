import type { CSSProperties } from "react";
import { formatDates, roleColors, roleHighlights, type Role } from "../../content/experience";
import { RoleMark } from "./RoleDetail";
import styles from "./Experience.module.css";

/** Compact role card: the visual guide. Full detail comes with the CV, on request. */
export function RoleCard({ role, active = false }: { role: Role; active?: boolean }) {
  const h = roleHighlights[role.id];
  const color = roleColors[role.id] ?? "#1f5fd0";
  const current = role.end === "Present";
  return (
    <article className={styles.card} data-active={active || undefined} style={{ "--c": color } as CSSProperties}>
      <div className={styles.cardHead}>
        <RoleMark role={role} />
        <div className={styles.cardWho}>
          <h3 className={styles.cardTitle}>{role.title}</h3>
          <p className={`${styles.cardMeta} tnum`}>
            {role.short} · {formatDates(role)}
          </p>
        </div>
        {current && <span className={styles.now}>Now</span>}
      </div>
      {h && <p className={styles.cardLine}>{h.line}</p>}
      {h && (
        <ul className={styles.keys} aria-label="Keywords">
          {h.keywords.map((k) => (
            <li key={k}>{k}</li>
          ))}
        </ul>
      )}
    </article>
  );
}
