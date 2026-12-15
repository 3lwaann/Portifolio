import { ChevronDown } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { mappedSkills, otherSkills, outcomes, type Outcome } from "../../content/careerMap";
import {
  durationMonths,
  experienceRoles,
  formatDates,
  formatDuration,
  monthIndex,
  parseMonth,
  type Role,
} from "../../content/experience";
import { useMediaQuery } from "../../hooks/useReducedMotion";
import { OrgLogo } from "../OrgLogo/OrgLogo";
import styles from "./CareerMap.module.css";

type Kind = "role" | "outcome" | "skill";
interface Sel {
  kind: Kind;
  id: string;
}

const k = (kind: Kind, id: string) => `${kind}:${id}`;
const roleById = (id: string): Role => {
  const r = experienceRoles.find((x) => x.id === id);
  if (!r) throw new Error(`Unknown role ${id}`);
  return r;
};
const skillDomain = (name: string) => mappedSkills.find((s) => s.name === name)?.domain ?? "";

const FIRST = Math.min(...experienceRoles.map((r) => monthIndex(r.startAt)));
const LAST = Math.max(...experienceRoles.map((r) => monthIndex(parseMonth(r.end))));
const SPAN = LAST - FIRST + 1;

/** A role's months placed on the whole career line (Jul 2023 to now). */
function Track({ role }: { role: Role }) {
  const left = ((monthIndex(role.startAt) - FIRST) / SPAN) * 100;
  const width = (durationMonths(role) / SPAN) * 100;
  return (
    <span className={styles.track} aria-hidden="true">
      <span className={styles.bar} style={{ left: `${left}%`, width: `${Math.max(width, 1.5)}%` }} />
    </span>
  );
}

interface Links {
  roles: Set<string>;
  outcomes: Set<string>;
  skills: Set<string>;
  edges: [string, string][];
}

/** What a selection connects to: the rows that stay lit and the paths drawn between them. */
function linksFor(sel: Sel): Links {
  const l: Links = { roles: new Set(), outcomes: new Set(), skills: new Set(), edges: [] };
  const addOutcome = (o: Outcome, skillFilter?: string) => {
    l.roles.add(o.roleId);
    l.outcomes.add(o.id);
    l.edges.push([k("role", o.roleId), k("outcome", o.id)]);
    for (const s of o.skills) {
      if (skillFilter && s !== skillFilter) continue;
      l.skills.add(s);
      l.edges.push([k("outcome", o.id), k("skill", s)]);
    }
  };
  if (sel.kind === "role") outcomes.filter((o) => o.roleId === sel.id).forEach((o) => addOutcome(o));
  else if (sel.kind === "outcome") outcomes.filter((o) => o.id === sel.id).forEach((o) => addOutcome(o));
  else outcomes.filter((o) => o.skills.includes(sel.id)).forEach((o) => addOutcome(o, sel.id));
  return l;
}

type RowState = "selected" | "linked" | "dim";

function Detail({ sel, onSelect }: { sel: Sel; onSelect: (s: Sel) => void }) {
  if (sel.kind === "role") {
    const r = roleById(sel.id);
    return (
      <div className={styles.detail}>
        <div className={styles.detailHead}>
          <OrgLogo logo={r.logo} monogram={r.monogram} size={44} />
          <p className={styles.detailOrg}>{r.org}</p>
        </div>
        <h3 className={styles.detailTitle}>{r.title}</h3>
        <p className={`mono ${styles.detailMeta}`}>
          {formatDates(r)} / {formatDuration(durationMonths(r))} / {r.place}
        </p>
        {r.focus && <p className={styles.detailFocus}>{r.focus}</p>}
        <ul className={styles.bullets}>
          {r.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        {r.projects && (
          <dl className={styles.projects}>
            {r.projects.map((p) => (
              <div key={p.name}>
                <dt>{p.name}</dt>
                <dd className="mono">{p.stack}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    );
  }

  if (sel.kind === "outcome") {
    const o = outcomes.find((x) => x.id === sel.id);
    if (!o) return null;
    const r = roleById(o.roleId);
    return (
      <div className={styles.detail}>
        <h3 className={styles.detailTitle}>{o.title}</h3>
        <button
          type="button"
          className={`mono ${styles.detailMeta} ${styles.link}`}
          onClick={() => onSelect({ kind: "role", id: r.id })}
        >
          {r.org} / {formatDates(r)}
        </button>
        <p className={styles.detailText}>{o.detail}</p>
        <ul className={styles.chips} aria-label="Skills used">
          {o.skills.map((s) => (
            <li key={s}>
              <button type="button" onClick={() => onSelect({ kind: "skill", id: s })}>
                {s}
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  const used = outcomes.filter((o) => o.skills.includes(sel.id));
  return (
    <div className={styles.detail}>
      <h3 className={styles.detailTitle}>{sel.id}</h3>
      <p className={`mono ${styles.detailMeta}`}>
        {skillDomain(sel.id)} / {used.length} {used.length === 1 ? "outcome" : "outcomes"}
      </p>
      <ul className={styles.usedIn}>
        {used.map((o) => (
          <li key={o.id}>
            <button type="button" onClick={() => onSelect({ kind: "outcome", id: o.id })}>
              <span>{o.title}</span>
              <span className="mono">{roleById(o.roleId).org}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Wide screens: three aligned columns, paths drawn only for what is selected, a detail panel beside. */
function Map3() {
  const [selected, setSelected] = useState<Sel>({ kind: "role", id: experienceRoles[0]?.id ?? "ga" });
  const [hover, setHover] = useState<Sel | null>(null);
  const focus = hover ?? selected;
  const links = useMemo(() => linksFor(focus), [focus]);
  const box = useRef<HTMLDivElement>(null);
  const rows = useRef(new Map<string, HTMLElement>());
  const [paths, setPaths] = useState<{ k: string; d: string }[]>([]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const calc = () => {
      const b = el.getBoundingClientRect();
      const out: { k: string; d: string }[] = [];
      for (const [a, c] of links.edges) {
        const ea = rows.current.get(a);
        const ec = rows.current.get(c);
        if (!ea || !ec) continue;
        const ra = ea.getBoundingClientRect();
        const rc = ec.getBoundingClientRect();
        const x1 = Math.round(ra.right - b.left);
        const y1 = Math.round(ra.top + ra.height / 2 - b.top) + 0.5;
        const x2 = Math.round(rc.left - b.left);
        const y2 = Math.round(rc.top + rc.height / 2 - b.top) + 0.5;
        const xm = Math.round((x1 + x2) / 2) + 0.5;
        out.push({ k: a + ">" + c, d: `M${x1} ${y1}H${xm}V${y2}H${x2}` });
      }
      setPaths(out);
    };
    calc();
    const ro = new ResizeObserver(calc);
    ro.observe(el);
    return () => ro.disconnect();
  }, [links]);

  const state = (kind: Kind, id: string): RowState => {
    if (focus.kind === kind && focus.id === id) return "selected";
    const set = kind === "role" ? links.roles : kind === "outcome" ? links.outcomes : links.skills;
    return set.has(id) ? "linked" : "dim";
  };

  const rowProps = (kind: Kind, id: string) => ({
    ref: (el: HTMLElement | null) => {
      if (el) rows.current.set(k(kind, id), el);
      else rows.current.delete(k(kind, id));
    },
    "data-state": state(kind, id),
    "aria-current": selected.kind === kind && selected.id === id ? ("true" as const) : undefined,
    onClick: () => setSelected({ kind, id }),
    onPointerEnter: (e: React.PointerEvent) => {
      if (e.pointerType === "mouse") setHover({ kind, id });
    },
    onPointerLeave: () => setHover(null),
    onFocus: () => setHover({ kind, id }),
    onBlur: () => setHover(null),
  });

  return (
    <div className={styles.stage}>
      <div className={styles.map} ref={box}>
        <svg className={styles.paths} aria-hidden="true">
          {paths.map((p) => (
            <path key={p.k} d={p.d} />
          ))}
        </svg>

        <div className={styles.col}>
          <p className={`mono ${styles.colHead}`}>
            <span>Roles</span>
            <span>{experienceRoles.length}</span>
          </p>
          <ul>
            {experienceRoles.map((r) => (
              <li key={r.id}>
                <button type="button" className={`${styles.row} ${styles.roleRow}`} {...rowProps("role", r.id)}>
                  <span className={styles.rowName}>{r.org}</span>
                  <span className={styles.rowSub}>{r.title}</span>
                  <span className={`mono ${styles.rowDate}`}>{formatDates(r)}</span>
                  <Track role={r} />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.col}>
          <p className={`mono ${styles.colHead}`}>
            <span>Outcomes</span>
            <span>{outcomes.length}</span>
          </p>
          <ul>
            {outcomes.map((o) => (
              <li key={o.id}>
                <button type="button" className={styles.row} {...rowProps("outcome", o.id)}>
                  <span className={styles.rowName}>{o.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.col}>
          <p className={`mono ${styles.colHead}`}>
            <span>Skills</span>
            <span>{mappedSkills.length}</span>
          </p>
          <ul>
            {mappedSkills.map((s) => (
              <li key={s.name}>
                <button type="button" className={`${styles.row} ${styles.skillRow}`} {...rowProps("skill", s.name)}>
                  <span className={styles.rowName}>{s.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <aside className={`band-dark ${styles.panel}`} aria-label="Selection details" aria-live="polite">
        <div key={k(selected.kind, selected.id)} className={styles.swap}>
          <Detail sel={selected} onSelect={setSelected} />
        </div>
        <p className={styles.hint}>Hover to trace a path, click to open the detail.</p>
      </aside>
    </div>
  );
}

/** Phones and tablets: one accordion of roles; each opens to its bullets, outcomes and skills. */
function MapCompact() {
  const [open, setOpen] = useState<string | null>(experienceRoles[0]?.id ?? null);
  return (
    <ul className={styles.acc}>
      {experienceRoles.map((r) => {
        const isOpen = open === r.id;
        return (
          <li key={r.id} className={styles.accItem}>
            <h3>
              <button
                type="button"
                className={styles.accHead}
                aria-expanded={isOpen}
                aria-controls={`career-${r.id}`}
                onClick={() => setOpen(isOpen ? null : r.id)}
              >
                <OrgLogo logo={r.logo} monogram={r.monogram} size={36} />
                <span className={styles.accText}>
                  <span className={styles.rowName}>{r.org}</span>
                  <span className={styles.rowSub}>{r.title}</span>
                  <span className={`mono ${styles.rowDate}`}>{formatDates(r)}</span>
                  <Track role={r} />
                </span>
                <ChevronDown className={`icon ${styles.chev}`} aria-hidden="true" />
              </button>
            </h3>
            <div id={`career-${r.id}`} className={styles.accBody} hidden={!isOpen}>
              <ul className={styles.bullets}>
                {r.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <ul className={styles.accOutcomes}>
                {outcomes
                  .filter((o) => o.roleId === r.id)
                  .map((o) => (
                    <li key={o.id}>
                      <p className={styles.rowName}>{o.title}</p>
                      <ul className={styles.chips} aria-label={`Skills for ${o.title}`}>
                        {o.skills.map((s) => (
                          <li key={s}>
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
              </ul>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function CareerMap() {
  const compact = useMediaQuery("(max-width: 1100px)");
  return (
    <section id="career" className="section" aria-labelledby="career-title">
      <div className="container">
        <div className="sec-head">
          <h2 id="career-title" className="display sec-title">
            Career
          </h2>
          <p className="mono sec-meta">
            {experienceRoles.length} roles / {outcomes.length} outcomes / {mappedSkills.length} skills
          </p>
        </div>
        {compact ? <MapCompact /> : <Map3 />}
        <p className={styles.more}>
          <span className="mono">Also on the CV</span> {otherSkills.join(", ")}.
        </p>
      </div>
    </section>
  );
}
