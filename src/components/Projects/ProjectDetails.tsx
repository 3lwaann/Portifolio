import { ArrowUpRight } from "lucide-react";
import type { Project } from "../../content/projects";
import { GithubIcon } from "../Icons";
import styles from "./Projects.module.css";

/** Name, kind, links, summary and tools: shared by the desktop panel and the phone sheet. */
export function ProjectDetails({ p, titleId }: { p: Project; titleId?: string }) {
  return (
    <div className={styles.details}>
      <div className={styles.titleRow}>
        <div>
          <h3 id={titleId} className={styles.name}>
            {p.name}
          </h3>
          <p className={styles.kind}>
            {p.kind}
            {p.group === "bootcamp" && <span className={styles.ga}> · General Assembly bootcamp</span>}
          </p>
        </div>
        <div className={styles.links}>
          {p.links.map((l) => (
            <a
              key={l.href}
              className={l.kind === "open" ? styles.live : styles.repo}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {l.kind === "code" && <GithubIcon />}
              {l.label}
              {l.kind === "open" && <ArrowUpRight className="icon" aria-hidden="true" />}
              <span className="visually-hidden"> for {p.name} (opens in a new tab)</span>
            </a>
          ))}
        </div>
      </div>
      <p className={styles.summary}>{p.summary}</p>
      <ul className={styles.tags} aria-label="Built with">
        {p.tags.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </div>
  );
}
