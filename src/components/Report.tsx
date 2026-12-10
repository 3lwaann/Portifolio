import { Building2, Cpu, CreditCard, ExternalLink, FileText, Fingerprint, Globe2, Layers } from "lucide-react";
import type { CSSProperties } from "react";
import { report } from "../content/profile";
import { Words } from "./Words";
import styles from "./Report.module.css";

const topicIcons = [Fingerprint, CreditCard, Cpu, Globe2];

const facts = [
  { icon: Building2, value: "100+", label: "Fintech companies analyzed" },
  { icon: Layers, value: "15", label: "Verticals covered" },
];

/** The one featured piece of work. Nothing from the report is reproduced. */
export function Report() {
  return (
    <section id="report" className={`section ${styles.section}`} aria-labelledby="report-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.intro} data-reveal="">
          <div className={`section-title-wrap ${styles.titleWrap}`}>
            <span className="section-icon" aria-hidden="true">
              <FileText className="icon" />
            </span>
            <h2 id="report-title" className="section-title">
              <Words text={report.title} />
            </h2>
          </div>
          <p className={`${styles.role} tnum`}>
            {report.role.map((part, i) => (
              <span key={part}>
                <span className={styles.rolePart}>
                  {part}
                  {i < report.role.length - 1 && <span aria-hidden="true"> ·</span>}
                </span>{" "}
              </span>
            ))}
          </p>

          <dl className={styles.facts}>
            {facts.map((f, i) => (
              <div key={f.label} className={styles.fact} data-reveal="" style={{ "--reveal-delay": `${120 + i * 80}ms` } as CSSProperties}>
                <f.icon className="icon" aria-hidden="true" />
                <dt className="tnum">{f.value}</dt>
                <dd>{f.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className={styles.body} data-reveal="" style={{ "--reveal-delay": "80ms" } as CSSProperties}>
          <p className={styles.summary}>{report.summary}</p>

          <div>
            <h3 className={styles.draftsTitle}>Topics I helped draft</h3>
            <ul className={styles.drafts}>
              {report.drafts.map((d, i) => {
                const Icon = topicIcons[i] ?? FileText;
                return (
                  <li key={d} className={styles.topic}>
                    <span className={styles.topicIcon} aria-hidden="true">
                      <Icon className="icon" />
                    </span>
                    {d}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className={styles.cta}>
            <a className="btn btn-secondary" href={report.publisherHref} target="_blank" rel="noopener noreferrer">
              Visit Bahrain FinTech Bay's website
              <ExternalLink className="icon" aria-hidden="true" />
            </a>
            <p className={styles.note}>Published by Bahrain FinTech Bay. Read it on their website.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
