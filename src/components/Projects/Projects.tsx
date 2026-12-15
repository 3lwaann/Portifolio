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
            <span className={styles.teaser}>{p.outcome}</span>
          </span>
          <span className={`mono ${styles.tags}`}>{p.tags.join(" / ")}</span>
          <ChevronDown className={`icon ${styles.chev}`} aria-hidden="true" />
        </button>
      </h4>

      <div id={`project-${p.id}`} className={styles.panel} hidden={!open}>
        <div className={styles.copy}>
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
          <dl className={styles.facts}>
            {p.facts.map((f) => (
              <div key={f.label}>
                <dt className="mono">{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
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
    <section id="projects" className="band-dark section" aria-labelledby="projects-title">
      <div className="container">
        <div className="sec-head">
          <h2 id="projects-title" className="display sec-title">
            Projects
          </h2>
          <p className="mono sec-meta">{projects.length} projects / real data, live apps</p>
        </div>
        {GROUPS.map((g) => (
          <div key={g.id} className={styles.group}>
            <h3 className={`mono ${styles.groupTitle}`}>{g.label}</h3>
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
    </section>
  );
}
