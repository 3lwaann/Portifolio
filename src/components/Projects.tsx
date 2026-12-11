import { ArrowUpRight, FolderGit2 } from "lucide-react";
import type { CSSProperties } from "react";
import { projects, type Project } from "../content/projects";
import { GithubIcon } from "./Icons";
import { Words } from "./Words";
import styles from "./Projects.module.css";

function ProjectRow({ p, i }: { p: Project; i: number }) {
  const open = p.links.find((l) => l.kind === "open");
  return (
    <li className={styles.row} data-reveal="" style={{ "--reveal-delay": `${i * 90}ms` } as CSSProperties}>
      <div className={styles.head}>
        <h3 className={styles.name}>{p.name}</h3>
        <p className={styles.kind}>{p.kind}</p>
      </div>

      <div className={styles.body}>
        <p className={styles.summary}>{p.summary}</p>
        <ul className={styles.tags} aria-label="Built with">
          {p.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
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
              <span className="visually-hidden">
                {" "}
                for {p.name} (opens in a new tab)
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* Same destination as the main link, so it stays out of the tab
          order and away from screen readers. */}
      {open && (
        <a
          className={styles.shot}
          href={open.href}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden="true"
        >
          <img src={p.shot.src} width={p.shot.width} height={p.shot.height} alt="" loading="lazy" decoding="async" />
        </a>
      )}
    </li>
  );
}

/**
 * Projects as ruled rows: the name, what it does with its tools and links,
 * and a screenshot that opens it. Apps first, then the General Assembly
 * bootcamp projects. On phones the screenshot shrinks to a thumbnail.
 */
export function Projects() {
  const apps = projects.filter((p) => p.group === "apps");
  const bootcamp = projects.filter((p) => p.group === "bootcamp");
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

        <ol className={styles.list}>
          {apps.map((p, i) => (
            <ProjectRow key={p.id} p={p} i={i} />
          ))}
        </ol>

        <div className={styles.groupHead} data-reveal="">
          <h3 className={styles.groupTitle}>General Assembly bootcamp</h3>
          <p className={styles.groupLede}>Built during the Data Science Bootcamp.</p>
        </div>
        <ol className={styles.list}>
          {bootcamp.map((p, i) => (
            <ProjectRow key={p.id} p={p} i={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}
