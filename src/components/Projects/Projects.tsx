import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { projects } from "../../content/projects";
import { GithubIcon } from "../Icons";
import { Words } from "../Words";
import { ProjectCarousel } from "./ProjectCarousel";
import styles from "./Projects.module.css";

const GROUP_LABEL = {
  apps: "Apps",
  bootcamp: "General Assembly bootcamp",
} as const;

/**
 * A compact project explorer, after the repository panel on alasmawi.dev/v1:
 * the projects are tabs down the left (a chip row on phones), and the chosen
 * one fills the right with its screens revolving in a carousel, then its
 * name, what it does, its tools and links. One panel instead of a long list.
 */
export function Projects() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (i: number) => {
    setActive(i);
    const tab = tabs.current[i];
    tab?.focus();
    tab?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = projects.length - 1;
    const next: Record<string, number> = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowRight: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    };
    const target = next[e.key];
    if (target !== undefined) {
      e.preventDefault();
      select(target);
    }
  };

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-head" data-reveal="">
          <div className="section-title-wrap">
            <span className="section-icon" aria-hidden="true">
              <FolderGit2 className="icon" />
            </span>
            <h2 id="projects-title" className="section-title">
              <Words text="Projects" />
            </h2>
          </div>
          <p className="section-lede words-lede">
            <Words text="Apps and analyses I built, turning financial and public data into clear answers." />
          </p>
        </div>

        <div className={styles.explorer} data-reveal="">
          <div className={styles.side}>
            <p className={styles.count}>{projects.length} projects</p>
            <div
              className={styles.tabs}
              role="tablist"
              aria-label="Projects"
              onKeyDown={onKeyDown}
            >
              {projects.map((p, i) => (
                <div key={p.id} className={styles.tabWrap} role="presentation">
                  {(i === 0 || projects[i - 1]?.group !== p.group) && (
                    <span className={styles.group} aria-hidden="true">
                      {GROUP_LABEL[p.group]}
                    </span>
                  )}
                  <button
                    ref={(el) => {
                      tabs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`project-tab-${p.id}`}
                    aria-selected={i === active}
                    aria-controls={`project-panel-${p.id}`}
                    tabIndex={i === active ? 0 : -1}
                    className={styles.tab}
                    onClick={() => select(i)}
                  >
                    <span className={styles.dot} aria-hidden="true" />
                    <span className={styles.tabText}>
                      <span className={styles.tabName}>{p.name}</span>
                      <span className={styles.tabKind}>{p.kind}</span>
                    </span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {projects.map((p, i) => (
            <div
              key={p.id}
              id={`project-panel-${p.id}`}
              role="tabpanel"
              aria-labelledby={`project-tab-${p.id}`}
              data-active={i === active || undefined}
              inert={i !== active}
              className={styles.panel}
            >
              <ProjectCarousel
                name={p.name}
                shots={p.shots}
                href={p.links[0]?.href ?? "#"}
                live={i === active}
              />

              <div className={styles.details}>
                <div className={styles.titleRow}>
                  <div>
                    <h3 className={styles.name}>{p.name}</h3>
                    <p className={styles.kind}>
                      {p.kind}
                      {p.group === "bootcamp" && (
                        <span className={styles.ga}>
                          {" "}
                          · General Assembly bootcamp
                        </span>
                      )}
                    </p>
                  </div>
                  <div className={styles.links}>
                    {p.links.map((l) => (
                      <a
                        key={l.href}
                        className={
                          l.kind === "open" ? styles.live : styles.repo
                        }
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {l.kind === "code" && <GithubIcon />}
                        {l.label}
                        {l.kind === "open" && (
                          <ArrowUpRight className="icon" aria-hidden="true" />
                        )}
                        <span className="visually-hidden">
                          {" "}
                          for {p.name} (opens in a new tab)
                        </span>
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
