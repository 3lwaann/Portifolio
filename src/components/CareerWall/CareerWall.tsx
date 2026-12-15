import type { CSSProperties } from "react";
import { careerTiles } from "../../content/careerMap";
import { experienceRoles, type Role } from "../../content/experience";
import { OrgLogo } from "../OrgLogo/OrgLogo";
import styles from "./CareerWall.module.css";

/** "Nov 2026"/"Present" to a compact span: "2026", "2024–26", "2026–now". */
function years(role: Role): string {
  const y = (d: string) => d.match(/\d{4}/)?.[0] ?? "";
  const a = y(role.start);
  if (/present/i.test(role.end)) return `${a}–now`;
  const b = y(role.end);
  return !b || a === b ? a : `${a}–${b.slice(2)}`;
}

const roleOf = (id: string) => experienceRoles.find((r) => r.id === id)!;

/**
 * Career wall (2026-12-15): the hero's right half. Six tiles on a bento
 * grid, one per role, each led by a named deliverable from the CV. Nadher
 * Media, the longest role with the most results, takes the large dark
 * tile; the current role sits first with a tangelo tint. Static: nothing
 * to click, skills live in their own section. On desktop the wall
 * stretches to the intro's height, so its top meets the name and its
 * bottom meets the buttons' baseline.
 */
export function CareerWall() {
  return (
    <section className={styles.wall} aria-label="Career overview">
      {careerTiles.map((tile, i) => {
        const role = roleOf(tile.roleId);
        return (
          <article
            key={tile.roleId}
            className={styles.tile}
            data-tone={tile.tone}
            data-slot={i + 1}
            style={{ animationDelay: `${380 + i * 70}ms` } as CSSProperties}
          >
            <div className={styles.head}>
              <OrgLogo logo={role.logo} monogram={role.monogram} size={36} />
              <span className={`${styles.years} tnum`}>
                {tile.tone === "now" ? "Now" : years(role)}
              </span>
            </div>

            <p className={styles.result}>
              <span className={`${styles.big} tnum`}>{tile.big}</span>
              <span className={styles.small}>{tile.small}</span>
            </p>

            {tile.more && (
              <ul className={styles.more}>
                {tile.more.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            )}

            <h3 className={styles.role}>
              {role.title}
              <span className={styles.org}>{role.short}</span>
            </h3>
          </article>
        );
      })}
    </section>
  );
}
