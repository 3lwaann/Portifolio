import type { CSSProperties } from "react";
import { skillDomains } from "../../content/skills";
import styles from "./SkillMap.module.css";

/** Grid view: one card per area, skills as chips. Also the no-JS and phone view. */
export function SkillGrid() {
  return (
    <div className={styles.grid}>
      {skillDomains.map((d, i) => (
        <section
          key={d.id}
          className={styles.card}
          aria-label={d.label}
          style={{ "--c": d.color, "--reveal-delay": `${i * 50}ms` } as CSSProperties}
          data-reveal=""
        >
          <div className={styles.cardHead}>
            <h3 className={styles.cardTitle}>{d.label}</h3>
            <span className={styles.square} aria-hidden="true" />
          </div>
          <ul className={styles.chips}>
            {d.items.map((item) => (
              <li key={item} className={styles.chip}>
                <span className={styles.dot} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
