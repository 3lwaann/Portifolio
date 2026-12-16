import { useState } from "react";
import { projects } from "../../content/projects";
import { GithubIcon } from "../Icons";
import styles from "./PhoneProjects.module.css";

/**
 * Phones only: five slim rows, each a thumbnail, the name and one line. Tap a
 * row to open its screens (a native swipe strip), question, build, outcome and
 * links underneath; one is open at a time. Desktop keeps the tabbed frame.
 */
export function PhoneProjects() {
  const [open, setOpen] = useState(projects[0]?.id ?? "");

  return (
    <ol className={styles.list}>
      {projects.map((p, i) => {
        const on = open === p.id;
        const thumb = p.shots[0];
        return (
          <li key={p.id} className={styles.item} data-open={on || undefined}>
            <h3 className={styles.h}>
              <button
                type="button"
                className={styles.row}
                aria-expanded={on}
                aria-controls={`pp-${p.id}`}
                onClick={() => setOpen(on ? "" : p.id)}
              >
                <span className={`mono ${styles.no}`} aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className={styles.thumb} aria-hidden="true">
                  {thumb && <img src={thumb.src} width={1200} height={750} alt="" loading="lazy" decoding="async" />}
                </span>
                <span className={styles.names}>
                  <span className={`display ${styles.name}`}>{p.name}</span>
                  <span className={styles.kind}>{p.kind}</span>
                </span>
                <span className={styles.mark} aria-hidden="true" />
              </button>
            </h3>

            {on && (
              <div id={`pp-${p.id}`} className={styles.body}>
                <p className={`mono ${styles.tags}`}>{p.tags.join(" / ")}</p>
                <ul className={styles.shots} aria-label={`${p.name} screens, swipe sideways`}>
                  {p.shots.map((s) => (
                    <li key={s.src}>
                      <img src={s.src} width={1200} height={750} alt={`${p.name}: ${s.label}`} loading="lazy" decoding="async" />
                      <span className={`mono ${styles.cap}`}>{s.label}</span>
                    </li>
                  ))}
                </ul>
                <dl className={styles.story}>
                  <div>
                    <dt className="mono">Question</dt>
                    <dd>{p.question}</dd>
                  </div>
                  <div>
                    <dt className="mono">Build</dt>
                    <dd>{p.build}</dd>
                  </div>
                  <div>
                    <dt className="mono">Outcome</dt>
                    <dd>{p.outcome}</dd>
                  </div>
                </dl>
                <div className={styles.links}>
                  {p.links.map((l) => (
                    <a
                      key={l.href}
                      className={l.kind === "open" ? "btn btn-primary" : styles.code}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {l.kind === "code" && <GithubIcon />}
                      {l.kind === "code" ? "Repo" : l.label}
                      <span className="visually-hidden"> for {p.name} (opens in a new tab)</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
