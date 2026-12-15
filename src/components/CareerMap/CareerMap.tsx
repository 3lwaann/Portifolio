import { useEffect, useMemo, useState } from "react";
import { CAREER_SELECT, outcomes } from "../../content/careerMap";
import {
  durationMonths,
  experienceRoles,
  formatDates,
  monthIndex,
  parseMonth,
  type Role,
} from "../../content/experience";
import { OrgLogo } from "../OrgLogo/OrgLogo";
import styles from "./CareerMap.module.css";

const FIRST = Math.min(...experienceRoles.map((r) => monthIndex(r.startAt)));
const LAST = Math.max(...experienceRoles.map((r) => monthIndex(parseMonth(r.end))));
const SPAN = LAST - FIRST + 1;
const pct = (m: number) => ((m - FIRST) / SPAN) * 100;

const years = Array.from(
  { length: Math.floor(LAST / 12) - Math.floor(FIRST / 12) + 1 },
  (_, i) => Math.floor(FIRST / 12) + i,
);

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
  const [openId, setOpenId] = useState<string | null>(null);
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
        {list.map((o) => {
          const open = openId === o.id;
          return (
            <li key={o.id}>
              <button
                type="button"
                className={styles.out}
                aria-expanded={open}
                onClick={() => setOpenId(open ? null : o.id)}
              >
                <span>{o.title}</span>
                <span className={styles.outPlus} aria-hidden="true" data-open={open || undefined} />
              </button>
              {open && <p className={styles.outText}>{o.detail}</p>}
            </li>
          );
        })}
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
            Career
          </h2>
          <p className="mono sec-meta">
            {skill && lit
              ? `${skill}: ${lit.size} ${lit.size === 1 ? "role" : "roles"}`
              : `${experienceRoles.length} roles / ${years[0]} to now`}
          </p>
        </div>

        <div className={`mono ${styles.axis}`} aria-hidden="true">
          <span className={styles.ticks}>
            {years.map((y) => (
              <span key={y} style={{ left: `${Math.max(0, pct(y * 12))}%` }}>
                {y}
              </span>
            ))}
          </span>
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
                      <span className={styles.org}>{r.short}</span>
                      <span className={styles.job}>{r.title}</span>
                    </span>
                    <span className={styles.track} aria-hidden="true">
                      {years.map((y) => (
                        <span key={y} className={styles.gridline} style={{ left: `${Math.max(0, pct(y * 12))}%` }} />
                      ))}
                      <span
                        className={styles.bar}
                        style={{
                          left: `${pct(monthIndex(r.startAt))}%`,
                          width: `${Math.max((durationMonths(r) / SPAN) * 100, 2)}%`,
                        }}
                      />
                    </span>
                    <span className={`mono ${styles.dates}`}>{formatDates(r)}</span>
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
    </section>
  );
}
