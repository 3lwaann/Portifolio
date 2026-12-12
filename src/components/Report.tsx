import { report } from "../content/profile";
import styles from "./Report.module.css";

const facts = [
  { value: "100+", label: "Fintech companies analyzed" },
  { value: "15", label: "Verticals covered" },
];

/** The one featured piece of work. Nothing from the report is reproduced. */
export function Report() {
  return (
    <section id="report" className={`section ${styles.section}`} aria-labelledby="report-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.intro}>
          <div className={`section-title-wrap ${styles.titleWrap}`}>
            <h2 id="report-title" className="section-title">
              {report.title}
            </h2>
          </div>
          <p className={`${styles.role} tnum`}>
            {report.role[0]} and {report.role[1]} at {report.role[2]}
            <br />
            {report.role[3]}
          </p>

          <dl className={styles.facts}>
            {facts.map((f) => (
              <div key={f.label} className={styles.fact}>
                <dt className="tnum">{f.value}</dt>
                <dd>{f.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className={styles.body}>
          <p className={styles.summary}>{report.summary}</p>

          <div>
            <h3 className={styles.draftsTitle}>Topics I helped draft</h3>
            <ul className={styles.drafts}>
              {report.drafts.map((d) => (
                <li key={d} className={styles.topic}>
                  {d}
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.cta}>
            <a className="btn btn-secondary" href={report.publisherHref} target="_blank" rel="noopener noreferrer">
              Visit Bahrain FinTech Bay's website
            </a>
            <p className={styles.note}>Published by Bahrain FinTech Bay. Read it on their website.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
