import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { projects, type Project } from "../../content/projects";
import { GithubIcon } from "../Icons";
import styles from "./Projects.module.css";

const GROUPS = [
  { id: "apps", label: "Apps" },
  { id: "bootcamp", label: "General Assembly bootcamp" },
] as const;

function Row({ p, open, onToggle }: { p: Project; open: boolean; onToggle: () => void }) {
  return (
    <li className={styles.item}>
      <h4>
        <button
          type="button"
          className={styles.head}
          aria-expanded={open}
          aria-controls={`project-${p.id}`}
          onClick={onToggle}
        >
          <span className={styles.who}>
            <span className={styles.name}>{p.name}</span>
            <span className={styles.kind}>{p.kind}</span>
          </span>
          <span className={`mono ${styles.tags}`}>{p.tags.join(" / ")}</span>
          <ChevronDown className={`icon ${styles.chev}`} aria-hidden="true" />
        </button>
      </h4>

      <div id={`project-${p.id}`} className={styles.panel} hidden={!open}>
        <div className={styles.copy}>
          <p className={styles.summary}>{p.summary}</p>
          <div className={styles.links}>
            {p.links.map((l) => (
              <a
                key={l.href}
                className={l.kind === "open" ? "btn btn-secondary" : styles.code}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {l.kind === "code" && <GithubIcon />}
                {l.label}
                <span className="visually-hidden"> for {p.name} (opens in a new tab)</span>
              </a>
            ))}
          </div>
        </div>

        <ul className={styles.shots} aria-label={`${p.name} screens`}>
          {p.shots.map((s) => (
            <li key={s.src}>
              <figure>
                <img
                  src={s.src}
                  width={1200}
                  height={750}
                  alt={`${p.name}: ${s.label}`}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption className="mono">{s.label}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

/** Projects: a ruled index. A row opens to its details and a flat strip of real screens. */
export function Projects() {
  const [open, setOpen] = useState<string | null>(projects[0]?.id ?? null);
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-grid">
          <h2 id="projects-title" className="section-title">
            Projects
          </h2>
          <div className="section-body">
            {GROUPS.map((g) => (
              <div key={g.id} className={styles.group}>
                <h3 className={styles.groupTitle}>{g.label}</h3>
                <ul>
                  {projects
                    .filter((p) => p.group === g.id)
                    .map((p) => (
                      <Row
                        key={p.id}
                        p={p}
                        open={open === p.id}
                        onToggle={() => setOpen(open === p.id ? null : p.id)}
                      />
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
