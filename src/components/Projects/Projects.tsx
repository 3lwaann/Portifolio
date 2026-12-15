import { useRef, useState, type KeyboardEvent } from "react";
import { projects } from "../../content/projects";
import { GithubIcon } from "../Icons";
import styles from "./Projects.module.css";

/**
 * Projects: master and detail in one frame. The list picks a project; its
 * question, build, outcome, links and screens replace the previous one in
 * place, so the page never grows. A tablist on every screen size.
 */
export function Projects() {
  const [id, setId] = useState(projects[0]?.id ?? "");
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const p = projects.find((x) => x.id === id) ?? projects[0];
  if (!p) return null;

  function onKey(e: KeyboardEvent, i: number) {
    const next =
      e.key === "ArrowDown" || e.key === "ArrowRight"
        ? (i + 1) % projects.length
        : e.key === "ArrowUp" || e.key === "ArrowLeft"
          ? (i - 1 + projects.length) % projects.length
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? projects.length - 1
              : -1;
    if (next < 0) return;
    e.preventDefault();
    const target = projects[next];
    if (target) setId(target.id);
    tabs.current[next]?.focus();
  }

  return (
    <section id="projects" className="band-dark section" aria-labelledby="projects-title">
      <div className="container">
        <div className="sec-head">
          <h2 id="projects-title" className="display sec-title">
            Projects
          </h2>
          <p className="mono sec-meta">{projects.length} projects</p>
        </div>

        <div className={styles.frame}>
          <div className={styles.list} role="tablist" aria-label="Projects" aria-orientation="vertical">
            {projects.map((x, i) => (
              <button
                key={x.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${x.id}`}
                aria-selected={x.id === p.id}
                aria-controls="project-detail"
                tabIndex={x.id === p.id ? 0 : -1}
                className={styles.tab}
                onClick={() => setId(x.id)}
                onKeyDown={(e) => onKey(e, i)}
              >
                <span className={`display ${styles.tabName}`}>{x.name}</span>
                <span className={styles.tabKind}>{x.kind}</span>
              </button>
            ))}
          </div>

          <div
            key={p.id}
            id="project-detail"
            role="tabpanel"
            aria-labelledby={`tab-${p.id}`}
            className={styles.detail}
          >
            <p className={`mono ${styles.tags}`}>{p.tags.join(" / ")}</p>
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
        </div>
      </div>
    </section>
  );
}
