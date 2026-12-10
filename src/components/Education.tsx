import { Award, GraduationCap, Languages } from "lucide-react";
import type { CSSProperties } from "react";
import { education, languages } from "../content/sections";
import { Words } from "./Words";
import styles from "./Education.module.css";

const logos: Record<string, { src: string; width: number; height: number }> = {
  "General Assembly, Bahrain": { src: "/images/logos/general-assembly.png", width: 158, height: 160 },
  "Bahrain Polytechnic University": { src: "/images/logos/poly.png", width: 1080, height: 1080 },
  "APG School, Bahrain": { src: "/images/logos/apg.png", width: 158, height: 192 },
};

export function Education() {
  return (
    <section id="education" className="section" aria-labelledby="education-title">
      <div className="container">
        <div className="section-head" data-reveal="">
          <div className="section-title-wrap">
            <span className="section-icon" aria-hidden="true">
              <GraduationCap className="icon" />
            </span>
            <h2 id="education-title" className="section-title">
              <Words text="Education" />
            </h2>
          </div>
          <p className="section-lede words-lede">
            <Words text="A banking and finance degree, now paired with hands-on data science." />
          </p>
        </div>

        <ol className={styles.cards}>
          {education.map((e, i) => {
            const logo = logos[e.school];
            return (
              <li
                key={e.qualification}
                className={styles.card}
                data-reveal=""
                style={{ "--reveal-delay": `${i * 90}ms` } as CSSProperties}
              >
                <div className={styles.top}>
                  <span className={styles.logo}>
                    {logo ? (
                      <img src={logo.src} width={logo.width} height={logo.height} alt="" loading="lazy" decoding="async" />
                    ) : (
                      <GraduationCap className="icon" aria-hidden="true" />
                    )}
                  </span>
                  <span className={`${styles.date} tnum`}>{e.date}</span>
                </div>
                <h3 className={styles.title}>{e.qualification}</h3>
                <p className={styles.school}>{e.school}</p>
                {e.note && (
                  <p className={styles.note}>
                    <Award className="icon" aria-hidden="true" />
                    {e.note}
                  </p>
                )}
              </li>
            );
          })}
        </ol>

        <p className={styles.languages} data-reveal="">
          <Languages className="icon" aria-hidden="true" />
          <span className={styles.languagesLabel}>Languages</span>
          {languages}
        </p>
      </div>
    </section>
  );
}
