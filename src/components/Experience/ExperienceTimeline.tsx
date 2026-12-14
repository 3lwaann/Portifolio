import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { experienceRoles, formatDates } from "../../content/experience";
import { RoleMark } from "./RoleDetail";
import styles from "./ExperienceTimeline.module.css";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Pinned year timeline: the roles scroll on the right; on the left the start
 * year of the role in the middle of the screen stays pinned, with a count and
 * a progress bar. The current role is in full ink, the rest in muted grey.
 * Without JavaScript every role is shown in full ink and the year reads as
 * the latest one.
 */
export function ExperienceTimeline() {
  const [active, setActive] = useState(0);
  const [fill, setFill] = useState(0);
  const [ready, setReady] = useState(false);
  // Phones: each role opens on tap (the latest starts open). Desktop ignores it.
  const [open, setOpen] = useState<ReadonlySet<string>>(
    () => new Set([experienceRoles[0]?.id ?? ""]),
  );
  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list || !("IntersectionObserver" in window)) return;
    setReady(true);
    const items = [...list.querySelectorAll<HTMLElement>("[data-index]")];
    // A thin band across the middle of the viewport decides the active role.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting)
            setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // The rail fills down to the active role's marker.
  useEffect(() => {
    const list = listRef.current;
    const item = list?.querySelector<HTMLElement>(`[data-index="${active}"]`);
    if (!list || !item) return;
    const measure = () => setFill(item.offsetTop + 10);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  const role = experienceRoles[active] ?? experienceRoles[0];
  if (!role) return null;
  const total = experienceRoles.length;

  return (
    <div className={styles.timeline}>
      <div className={styles.aside} aria-hidden="true">
        <div className={styles.yearMask}>
          <p key={role.startAt[0]} className={`${styles.year} tnum`}>
            {role.startAt[0]}
          </p>
        </div>
        <p className={`${styles.range} tnum`}>{formatDates(role)}</p>
        <div className={styles.count}>
          <span className="tnum">
            <span className={styles.countNow}>{pad(active + 1)}</span> /{" "}
            {pad(total)}
          </span>
          <span className={styles.bar}>
            <span
              className={styles.barFill}
              style={{ transform: `scaleX(${(active + 1) / total})` }}
            />
          </span>
        </div>
      </div>

      <div className={styles.rolesWrap} data-ready={ready || undefined}>
        <span className={styles.rail} aria-hidden="true">
          <span className={styles.railFill} style={{ height: `${fill}px` }} />
        </span>
        <ol ref={listRef} className={styles.roles}>
          {experienceRoles.map((r, i) => (
            <li
              key={r.id}
              data-index={i}
              className={styles.role}
              data-active={i === active || undefined}
              data-past={i < active || undefined}
              data-open={open.has(r.id) || undefined}
            >
              <span className={styles.marker} aria-hidden="true" />
              <button
                type="button"
                className={styles.toggle}
                aria-expanded={open.has(r.id)}
                aria-controls={`role-body-${r.id}`}
                onClick={() => toggle(r.id)}
              >
                <span className="visually-hidden">
                  {r.title}, {r.org}:{" "}
                  {open.has(r.id) ? "hide details" : "show details"}
                </span>
                <ChevronDown
                  className={`icon ${styles.chevron}`}
                  aria-hidden="true"
                />
              </button>
              <p className={`${styles.dates} tnum`}>{formatDates(r)}</p>
              <div className={styles.head}>
                <RoleMark role={r} />
                <div>
                  <h3 className={styles.title}>{r.title}</h3>
                  <p className={styles.org}>
                    {r.org}, {r.place}
                  </p>
                </div>
              </div>
              <div id={`role-body-${r.id}`} className={styles.body}>
                <ul className={styles.bullets}>
                  {r.bullets.slice(0, 2).map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                {r.projects && r.projects.length > 0 && (
                  <ul className={styles.projects} aria-label="Projects">
                    {r.projects.map((p) => (
                      <li key={p.name}>
                        <span className={styles.projectName}>{p.name}</span>
                        <span className={styles.projectStack}>{p.stack}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
