import { report } from "../content/profile";
import { education, languages } from "../content/sections";
import { OrgLogo, type LogoSpec } from "./OrgLogo/OrgLogo";
import styles from "./Credentials.module.css";

const facts = [
  { value: "15", label: "Fintech verticals mapped" },
  { value: "Case studies", label: "Digital identity, payments, GCC companies" },
];

const logos: Record<string, LogoSpec & { monogram: string }> = {
  "General Assembly, Bahrain": {
    src: "/images/logos/general-assembly.png",
    width: 158,
    height: 160,
    monogram: "GA",
  },
  "Bahrain Polytechnic University": {
    src: "/images/logos/poly.png",
    width: 1080,
    height: 1080,
    monogram: "BP",
  },
  "APG School, Bahrain": {
    src: "/images/logos/apg.png",
    width: 158,
    height: 192,
    monogram: "APG",
  },
};

/**
 * Credentials (2026-12-14): the published report and education in one
 * light band. Left: the report as a dark feature card. Right: education
 * as ruled rows. Nothing from the report itself is reproduced.
 */
export function Credentials() {
  return (
    <section
      id="credentials"
      className="section"
      aria-labelledby="credentials-title"
    >
      <div className="container">
        <div className="section-head">
          <div className="section-title-wrap">
            <h2 id="credentials-title" className="section-title">
              Credentials
            </h2>
          </div>
          <p className="section-lede">
            A published fintech report, a banking and finance degree and
            hands-on data science.
          </p>
        </div>

        <div className={styles.grid}>
          <article
            id="report"
            className={`band-dark ${styles.report}`}
            aria-labelledby="report-title"
          >
            <p className={`${styles.role} tnum`}>
              {report.role[0]} and {report.role[1]}, {report.role[2]},{" "}
              {report.role[3]}
            </p>
            <h3 id="report-title" className={styles.reportTitle}>
              {report.title}
            </h3>
            <p className={styles.summary}>{report.summary}</p>
            <dl className={styles.facts}>
              {facts.map((f) => (
                <div key={f.label} className={styles.fact}>
                  <dt className="tnum">{f.value}</dt>
                  <dd>{f.label}</dd>
                </div>
              ))}
            </dl>
            <a
              className={`btn btn-secondary ${styles.link}`}
              href={report.publisherHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Bahrain FinTech Bay's website
            </a>
          </article>

          <div id="education" className={styles.edu}>
            <h3 className={styles.eduTitle}>Education</h3>
            <ol className={styles.list}>
              {education.map((e) => {
                const logo = logos[e.school];
                return (
                  <li key={e.qualification} className={styles.item}>
                    <OrgLogo
                      logo={logo}
                      monogram={logo?.monogram ?? e.school.slice(0, 2)}
                      size={44}
                    />
                    <div className={styles.itemBody}>
                      <p className={`${styles.date} tnum`}>{e.date}</p>
                      <p className={styles.qual}>{e.qualification}</p>
                      <p className={styles.school}>{e.school}</p>
                      {e.notes?.map((n) => (
                        <p key={n} className={styles.note}>
                          {n}
                        </p>
                      ))}
                    </div>
                  </li>
                );
              })}
            </ol>
            <p className={styles.languages}>
              <span>Languages</span> {languages}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
