import { useRef, useState, type KeyboardEvent } from "react";
import { projects } from "../../content/projects";
import { Split } from "../Split";
import { GithubIcon } from "../Icons";
import { PhoneProjects } from "./PhoneProjects";
import { ProjectCarousel } from "./ProjectCarousel";
import styles from "./Projects.module.css";

/**
 * Projects: master and detail in one frame. The list picks a project; its
 * question, build, outcome, links and screens replace the previous one in
 * place, so the page never grows. A tablist on every screen size.
 */
/** One-word names for the phone, where all six projects show at once. */
const SHORT: Record<string, string> = {
  jobtrak: "JobTrak",
  gold: "Gold",
  bank: "Drip",
  claudia: "Claudia",
  youtube: "YouTube",
  medication: "Medication",
};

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
            <Split text="Projects" />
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
                aria-controls={`panel-${x.id}`}
                tabIndex={x.id === p.id ? 0 : -1}
                className={styles.tab}
                onClick={() => setId(x.id)}
                onKeyDown={(e) => onKey(e, i)}
              >
                <span className={`display ${styles.tabName}`}>{x.name}</span>
                <span className={`display ${styles.tabShort}`} aria-hidden="true">
                  {SHORT[x.id] ?? x.name}
                </span>
                <span className={styles.tabKind}>{x.kind}</span>
              </button>
            ))}
          </div>

          <div className={styles.panels}>
            {projects.map((x) => {
              const active = x.id === p.id;
              return (
                <div
                  key={x.id}
                  id={`panel-${x.id}`}
                  role="tabpanel"
                  aria-labelledby={`tab-${x.id}`}
                  aria-hidden={!active}
                  inert={!active}
                  data-active={active || undefined}
                  className={styles.detail}
                >
                  <p className={`mono ${styles.tags}`}>{x.tags.join(" / ")}</p>
                  <h3 className={`display ${styles.pname}`}>{x.name}</h3>
                  <ProjectCarousel
                    name={x.name}
                    shots={x.shots}
                    href={x.links[0]?.href ?? "#"}
                    live={active}
                    actions={
                      <>
                        {x.links.map((l) => (
                          <a
                            key={l.href}
                            className={l.kind === "open" ? "btn btn-secondary" : styles.code}
                            href={l.href}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {l.kind === "code" && <GithubIcon />}
                            {l.kind === "code" ? "Repo" : l.label}
                            <span className="visually-hidden"> for {x.name} (opens in a new tab)</span>
                          </a>
                        ))}
                      </>
                    }
                  />
                  <dl className={styles.story}>
                    <div>
                      <dt className="mono">Question</dt>
                      <dd>{x.question}</dd>
                    </div>
                    <div>
                      <dt className="mono">Build</dt>
                      <dd>{x.build}</dd>
                    </div>
                    <div>
                      <dt className="mono">Outcome</dt>
                      <dd>{x.outcome}</dd>
                    </div>
                  </dl>
                </div>
              );
            })}
          </div>
        </div>

        <PhoneProjects />
      </div>
    </section>
  );
}
