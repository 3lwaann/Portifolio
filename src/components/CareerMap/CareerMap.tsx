import { useCallback, useEffect, useRef, useState } from "react";
import { useMediaQuery, usePrefersReducedMotion } from "../../hooks/useReducedMotion";
import { CAREER_SELECT, outcomes } from "../../content/careerMap";
import { durationMonths, experienceRoles, formatDates, formatDuration } from "../../content/experience";
import { OrgLogo } from "../OrgLogo/OrgLogo";
import { Split } from "../Split";
import styles from "./CareerMap.module.css";

/** Desktop shows this many skills per role on ten, on up to two lines; phones show them all. */
const SHOWN = 10;
/** Phones fold the list after this many until "Show all" is tapped. */
const FOLD = 8;

const skillsOf = (roleId: string): string[] => [
  ...new Set(outcomes.filter((o) => o.roleId === roleId).flatMap((o) => o.skills)),
];

/**
 * Career: six panels, newest first. The chosen one opens wide with its
 * outcomes and skills; the others stay as slim strips with the number, the
 * organisation and how long the role lasted. The block has one fixed height on
 * desktop, so nothing resizes on a click. Pick a skill and every role that used
 * it stays lit. On phones the panels stack and the open one drops its body
 * underneath its header.
 */
export function CareerMap() {
  const [open, setOpen] = useState<string>(experienceRoles[0]?.id ?? "");
  // The panel that just closed keeps its open look while it narrows, so no light gap shows.
  const [closing, setClosing] = useState<string | null>(null);
  const [allSkills, setAllSkills] = useState<string | null>(null);
  const timer = useRef<number>(0);
  const wide = useMediaQuery("(min-width: 901px)");
  const reduce = usePrefersReducedMotion();
  const slides = wide && !reduce;

  const choose = useCallback(
    (id: string) => {
      if (id === open) return;
      if (slides) {
        setClosing(open);
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setClosing(null), 500);
      }
      setOpen(id);
    },
    [open, slides],
  );

  // The hero card opens a role here.
  useEffect(() => {
    const onOpen = (e: Event) => {
      const rid = (e as CustomEvent<{ roleId: string }>).detail?.roleId;
      if (!rid) return;
      choose(rid);
      document.getElementById("career")?.scrollIntoView({ behavior: "smooth" });
    };
    window.addEventListener(CAREER_SELECT, onOpen);
    return () => window.removeEventListener(CAREER_SELECT, onOpen);
  }, [choose]);

  return (
    <section id="career" className="section" aria-labelledby="career-title">
      <div className="container">
        <div className="sec-head">
          <h2 id="career-title" className="display sec-title">
            <Split text="Career & Skills" />
          </h2>
          <p className="mono sec-meta">
            {`${experienceRoles.length} roles and the skills behind them`}
          </p>
        </div>

        <ul className={styles.strip}>
          {experienceRoles.map((r, i) => {
            const isOpen = open === r.id;
            const isClosing = closing === r.id && !isOpen;
            const list = outcomes.filter((o) => o.roleId === r.id);
            const skills = skillsOf(r.id);
            return (
              <li key={r.id} className={styles.panel} data-open={isOpen || undefined} data-closing={isClosing || undefined}>
                <h3 className={styles.h}>
                  <button
                    type="button"
                    className={styles.head}
                    aria-expanded={isOpen}
                    aria-controls={`career-${r.id}`}
                    onClick={() => choose(r.id)}
                  >
                    <span className={`display ${styles.no}`} aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={styles.who}>
                      <OrgLogo logo={r.logo} monogram={r.monogram} size={isOpen || isClosing ? 44 : 34} />
                      <span className={styles.names}>
                        <span className={`display ${styles.name}`}>{r.short}</span>
                        <span className={styles.job}>{r.title}</span>
                      </span>
                    </span>
                    <span className={`mono ${styles.dates}`}>
                      <span>{formatDates(r)}</span>
                      <span className={styles.dur}>{formatDuration(durationMonths(r))}</span>
                    </span>
                  </button>
                </h3>

                <div id={`career-${r.id}`} className={`band-dark ${styles.body}`} data-few={list.length <= 3 || undefined} hidden={!isOpen && !isClosing}>
                  {skills.length > 0 && (
                    <ul className={styles.chips} aria-label="Skills used in this role" data-all={allSkills === r.id || undefined}>
                      <li className={`mono ${styles.tag}`} aria-hidden="true">
                        Skills
                      </li>
                      {skills.map((s, k) => (
                        <li key={s} className={[k >= SHOWN ? styles.extra : "", k >= FOLD ? styles.fold : ""].join(" ").trim() || undefined}>
                          <span className={styles.chip}>{s}</span>
                        </li>
                      ))}
                      {skills.length > FOLD && (
                        <li className={styles.toggle}>
                          <button type="button" onClick={() => setAllSkills(allSkills === r.id ? null : r.id)}>
                            {allSkills === r.id ? "Show fewer" : `Show all ${skills.length}`}
                          </button>
                        </li>
                      )}
                    </ul>
                  )}
                  <ol className={styles.outs} style={{ "--cols": Math.min(list.length, 3) } as React.CSSProperties}>
                    {list.map((o, k) => (
                      <li key={o.id} className={styles.out} style={{ "--k": k } as React.CSSProperties}>
                        <span className={`display ${styles.n}`} aria-hidden="true">
                          {String(k + 1).padStart(2, "0")}
                        </span>
                        <span className={styles.outTitle}>{o.title}</span>
                        <span className={styles.outText}>{o.detail}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
