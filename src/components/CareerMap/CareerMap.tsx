import { useEffect, useMemo, useState } from "react";
import { CAREER_SELECT, outcomes } from "../../content/careerMap";
import {
  durationMonths,
  experienceRoles,
  formatDates,
  formatDuration,
  monthIndex,
  parseMonth,
  type Role,
} from "../../content/experience";
import { Split } from "../Split";
import { OrgLogo } from "../OrgLogo/OrgLogo";
import styles from "./CareerMap.module.css";

const FIRST = Math.min(...experienceRoles.map((r) => monthIndex(r.startAt)));
const LAST = Math.max(...experienceRoles.map((r) => monthIndex(parseMonth(r.end))));
/** The chart covers whole calendar years, so every year is the same width. */
const START = Math.floor(FIRST / 12) * 12;
const END = (Math.floor(LAST / 12) + 1) * 12;
const SPAN = END - START;
const pct = (m: number) => ((m - START) / SPAN) * 100;

const years = Array.from({ length: SPAN / 12 }, (_, i) => START / 12 + i);
/** A tick every quarter; January ticks are the year lines. */
const quarters = Array.from({ length: SPAN / 3 }, (_, i) => START + i * 3);
const NOW = LAST + 1; // the end of the current month

const skillsOf = (roleId: string): string[] => [
  ...new Set(outcomes.filter((o) => o.roleId === roleId).flatMap((o) => o.skills)),
];

/** One role: who, when, what came out of it, and which skills it used. */
function Detail({
  role,
  skill,
  onSkill,
}: {
  role: Role;
  skill: string | null;
  onSkill: (s: string) => void;
}) {
  const list = outcomes.filter((o) => o.roleId === role.id);
  const skills = skillsOf(role.id);
  return (
    <div className={styles.detail}>
      <div className={styles.dHead}>
        <OrgLogo logo={role.logo} monogram={role.monogram} size={36} />
        <p className={`mono ${styles.dMeta}`}>
          {role.org} / {role.place}
        </p>
      </div>
      <ul className={styles.outs}>
        {list.map((o, i) => (
          <li key={o.id} className={styles.out}>
            <span className={`display ${styles.outNo}`} aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className={styles.outTitle}>{o.title}</span>
            <span className={styles.outText}>{o.detail}</span>
          </li>
        ))}
      </ul>

      {skills.length > 0 && (
        <ul className={styles.chips} aria-label="Skills used. Pick one to see every role that used it.">
          {skills.map((s) => (
            <li key={s}>
              <button type="button" className={styles.chip} aria-pressed={skill === s} onClick={() => onSkill(s)}>
                {s}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/**
 * Career: an expandable ledger. Six rows, newest first, each with its place
 * on the 2023 to now line. One row is open at a time; its outcomes and skills
 * fill the full width beneath it, so every block hugs its content. Pick a
 * skill and every role that used it stays lit.
 */
export function CareerMap() {
  const [open, setOpen] = useState<string | null>(experienceRoles[0]?.id ?? null);
  const [skill, setSkill] = useState<string | null>(null);

  const lit = useMemo(
    () =>
      skill ? new Set(outcomes.filter((o) => o.skills.includes(skill)).map((o) => o.roleId)) : null,
    [skill],
  );

  // The hero card opens a role here.
  useEffect(() => {
    const onOpen = (e: Event) => {
      const rid = (e as CustomEvent<{ roleId: string }>).detail?.roleId;
      if (!rid) return;
      setOpen(rid);
      setSkill(null);
      document.getElementById("career")?.scrollIntoView({ behavior: "smooth" });
    };
    window.addEventListener(CAREER_SELECT, onOpen);
    return () => window.removeEventListener(CAREER_SELECT, onOpen);
  }, []);

  const toggleSkill = (s: string) => setSkill((cur) => (cur === s ? null : s));

  return (
    <section id="career" className="section" aria-labelledby="career-title">
      <div className="container">
        <div className="sec-head">
          <h2 id="career-title" className="display sec-title">
            <Split text="Career" />
          </h2>
          <p className="mono sec-meta">
            {skill && lit
              ? `${skill}: ${lit.size} ${lit.size === 1 ? "role" : "roles"}`
              : `${experienceRoles.length} roles / ${years[0]} to now`}
          </p>
        </div>

        <div className={`mono ${styles.axis}`} aria-hidden="true">
          <span className={styles.ruler}>
            {quarters.map((m) => (
              <i key={m} className={m % 12 === 0 ? styles.yearTick : styles.qTick} style={{ left: `${pct(m)}%` }} />
            ))}
            {years.map((y) => (
              <b key={y} className={styles.yearLabel} style={{ left: `${pct(y * 12)}%` }}>
                {y}
              </b>
            ))}
            <em className={styles.nowLabel} style={{ left: `${pct(NOW)}%` }}>
              Now
            </em>
          </span>
        </div>

        <div className={styles.chart}>
          <div className={styles.overlay} aria-hidden="true">
            {years.map((y) => (
              <i key={y} className={styles.yearLine} style={{ left: `${pct(y * 12)}%` }} />
            ))}
            <i className={styles.now} style={{ left: `${pct(NOW)}%` }} />
          </div>
        <ul className={styles.ledger}>
          {experienceRoles.map((r) => {
            const isOpen = open === r.id;
            const dim = lit ? !lit.has(r.id) : false;
            return (
              <li key={r.id} className={styles.item} data-open={isOpen || undefined} data-dim={dim || undefined}>
                <h3>
                  <button
                    type="button"
                    className={styles.row}
                    aria-expanded={isOpen}
                    aria-controls={`career-${r.id}`}
                    onClick={() => setOpen(isOpen ? null : r.id)}
                  >
                    <span className={styles.who}>
                      <span className={`display ${styles.org}`}>{r.short}</span>
                      <span className={styles.job}>{r.title}</span>
                    </span>
                    <span className={styles.track} aria-hidden="true">
                      <span
                        className={styles.bar}
                        style={{
                          left: `${pct(monthIndex(r.startAt))}%`,
                          width: `${Math.max((durationMonths(r) / SPAN) * 100, 1.2)}%`,
                        }}
                      >
                        {durationMonths(r) >= 9 && (
                          <span className={styles.barText}>{formatDuration(durationMonths(r))}</span>
                        )}
                      </span>
                    </span>
                    <span className={`mono ${styles.dates}`}>
                      {formatDates(r)}
                      <span className={styles.dur}>{formatDuration(durationMonths(r))}</span>
                    </span>
                    <span className={styles.plus} aria-hidden="true" data-open={isOpen || undefined} />
                  </button>
                </h3>
                {isOpen && (
                  <div id={`career-${r.id}`} className={styles.body}>
                    <Detail key={r.id} role={r} skill={skill} onSkill={toggleSkill} />
                  </div>
                )}
              </li>
            );
          })}
        </ul>
        </div>
      </div>
    </section>
  );
}
