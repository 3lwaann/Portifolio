import { report } from "../content/profile";
import { education } from "../content/sections";
import { Split } from "./Split";
import { OrgLogo, type LogoSpec } from "./OrgLogo/OrgLogo";
import styles from "./Credentials.module.css";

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

/** Credentials: the report as one entry, education as a ruled table. */
export function Credentials() {
  return (
    <section id="credentials" className="section" aria-labelledby="credentials-title">
      <div className="container">
        <div className="sec-head">
          <h2 id="credentials-title" className="display sec-title">
            <Split text="Credentials" />
          </h2>
          <p className="mono sec-meta">1 report / {education.length} qualifications</p>
        </div>

        <article id="report" className={`band-tangelo ${styles.report}`} aria-labelledby="report-title">
          <p className={`mono ${styles.meta}`}>
            {report.role[0]} and {report.role[1]} / {report.role[2]} / {report.role[3]}
          </p>
          <h3 id="report-title" className={`display ${styles.reportTitle}`}>
            {report.title}
          </h3>
          <div className={styles.reportFoot}>
            <p className={styles.summary}>{report.summary}</p>
            <ul className={styles.chips} aria-label="Drafted topics">
              {report.drafts.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            <a
              className="btn btn-primary"
              href={report.publisherHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Bahrain FinTech Bay's website
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </div>
        </article>

        <div id="education" className={styles.edu}>
          <h3 className={`mono ${styles.eduTitle}`}>Education</h3>
          <ol>
            {education.map((e) => {
              const logo = logos[e.school];
              return (
                <li key={e.qualification} className={styles.row}>
                  <p className={`display ${styles.date}`}>{e.date}</p>
                  <div className={styles.what}>
                    <p className={styles.qual}>{e.qualification}</p>
                    <p className={styles.school}>{e.school}</p>
                    {e.notes?.map((n) => (
                      <p key={n} className={styles.note}>
                        {n}
                      </p>
                    ))}
                  </div>
                  <OrgLogo
                    logo={logo}
                    monogram={logo?.monogram ?? e.school.slice(0, 2)}
                    size={52}
                    className={styles.logo}
                  />
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
