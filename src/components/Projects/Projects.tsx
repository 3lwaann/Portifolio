import { ChevronRight } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { projects, type Project } from "../../content/projects";
import { useMediaQuery } from "../../hooks/useReducedMotion";
import { ProjectCarousel } from "./ProjectCarousel";
import { ProjectDetails } from "./ProjectDetails";
import { ProjectSheet } from "./ProjectSheet";
import styles from "./Projects.module.css";

const GROUP_LABEL = {
  apps: "Apps",
  bootcamp: "General Assembly bootcamp",
} as const;
const GROUPS = (["apps", "bootcamp"] as const).map((g) => ({
  g,
  items: projects.filter((p) => p.group === g),
}));

/**
 * Desktop and tablet: a compact project explorer, after the repository panel
 * on alasmawi.dev/v1. The projects are tabs down the left; the chosen one
 * fills the right with its screens revolving in a carousel, then its details.
 */
function ProjectExplorer() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (i: number) => {
    setActive(i);
    tabs.current[i]?.focus();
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
    <>
      {/* A look inside: the first real screen of every project in one row,
          like a contact sheet. Choosing one opens it in the explorer below. */}
      <ul className={styles.inside} aria-label="A look inside each project">
        {projects.map((p, i) => (
          <li key={p.id}>
            <button
              type="button"
              className={styles.shot}
              aria-pressed={i === active}
              aria-controls={`project-panel-${p.id}`}
              onClick={() => {
                setActive(i);
                tabs.current[i]?.focus({ preventScroll: true });
              }}
            >
              <span className={styles.shotFrame}>
                <img
                  src={p.shots[0]?.src}
                  width={1200}
                  height={750}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span className={styles.shotName}>{p.name}</span>
              <span className={styles.shotKind}>{p.kind}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className={styles.explorer}>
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
            <ProjectDetails p={p} />
          </div>
        ))}
      </div>
    </>
  );
}

/**
 * Phones, after alasmawi.dev's phone layout: one short row per project
 * (name, kind, a small screen). A tap slides the project up in a sheet.
 */
function ProjectRows() {
  const [open, setOpen] = useState<Project | null>(null);
  // Safari doesn't focus a button on tap, so hand focus back to the row explicitly.
  const trigger = useRef<HTMLButtonElement | null>(null);
  return (
    <>
      {GROUPS.map(({ g, items }) => (
        <div key={g} className={styles.rowGroup}>
          <h3 className={styles.rowGroupTitle}>{GROUP_LABEL[g]}</h3>
          <ul className={styles.rows}>
            {items.map((p) => (
              <li key={p.id}>
                <button
                  type="button"
                  className={styles.rowBtn}
                  aria-haspopup="dialog"
                  onClick={(e) => {
                    trigger.current = e.currentTarget;
                    setOpen(p);
                  }}
                >
                  <span className={styles.rowText}>
                    <span className={styles.rowName}>{p.name}</span>
                    <span className={styles.rowKind}>{p.kind}</span>
                  </span>
                  <span className={styles.rowThumb}>
                    <img
                      src={p.shots[0]?.src}
                      width={1200}
                      height={750}
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                  <ChevronRight
                    className={`icon ${styles.rowChev}`}
                    aria-hidden="true"
                  />
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <ProjectSheet
        project={open}
        onClose={() => {
          setOpen(null);
          trigger.current?.focus({ preventScroll: true });
        }}
      />
    </>
  );
}

export function Projects() {
  const phone = useMediaQuery("(max-width: 760px)");
  return (
    <section
      id="projects"
      className="section section-panel"
      aria-labelledby="projects-title"
    >
      <div className="container">
        <div className="section-head">
          <div className="section-title-wrap">
            <h2 id="projects-title" className="section-title">
              Projects
            </h2>
          </div>
          <p className="section-lede">
            Apps and analyses I built, turning financial and public data into
            clear answers.
          </p>
        </div>

        {phone ? <ProjectRows /> : <ProjectExplorer />}
      </div>
    </section>
  );
}
