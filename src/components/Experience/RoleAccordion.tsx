import { ChevronDown } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { experienceRoles, formatDates, roleColors, roleHighlights } from "../../content/experience";
import { RoleMark } from "./RoleDetail";
import styles from "./Experience.module.css";

/**
 * Phones: every role as one compact row (logo, title, company, dates) that
 * opens on tap to its highlight, keywords and projects. All seven roles fit
 * on about one screen; the current role starts open to show how it works.
 */
export function RoleAccordion() {
  const [open, setOpen] = useState<ReadonlySet<string>>(() => new Set([experienceRoles[0]?.id ?? ""]));

  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <ul className={styles.acc}>
      {experienceRoles.map((role) => {
        const isOpen = open.has(role.id);
        const h = roleHighlights[role.id];
        const panelId = `role-panel-${role.id}`;
        return (
          <li
            key={role.id}
            className={styles.accItem}
            data-open={isOpen || undefined}
            style={{ "--c": roleColors[role.id] ?? "#1f5fd0" } as CSSProperties}
          >
            <h3 className={styles.accHeading}>
              <button
                type="button"
                className={styles.accBtn}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(role.id)}
              >
                <RoleMark role={role} />
                <span className={styles.accWho}>
                  <span className={styles.accTitle}>{role.title}</span>
                  <span className={`${styles.accMeta} tnum`}>
                    {role.short}
                    <span className={styles.metaDates}>{formatDates(role)}</span>
                  </span>
                </span>
                {role.end === "Present" && <span className={styles.now}>Now</span>}
                <ChevronDown className={`icon ${styles.accChev}`} aria-hidden="true" />
              </button>
            </h3>
            <div id={panelId} className={styles.accPanel}>
              <div className={styles.accInner}>
                {h && <p className={styles.accLine}>{h.line}</p>}
                {h && (
                  <ul className={styles.keys} aria-label="Keywords">
                    {h.keywords.map((k) => (
                      <li key={k}>{k}</li>
                    ))}
                  </ul>
                )}
                {role.projects && role.projects.length > 0 && (
                  <ul className={styles.projects} aria-label="Projects">
                    {role.projects.map((p) => (
                      <li key={p.name}>
                        <span className={styles.projectName}>{p.name}</span>
                        <span className={styles.projectStack}>{p.stack}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
