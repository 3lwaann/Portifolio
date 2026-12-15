import { Mail } from "lucide-react";
import type { CSSProperties, MouseEvent } from "react";
import { CAREER_SELECT, heroTiles } from "../content/careerMap";
import { formatDates, roles } from "../content/experience";
import { profile } from "../content/profile";
import { education, languages } from "../content/sections";
import { LinkedinIcon } from "./Icons";
import styles from "./Hero.module.css";

const degree = education.find((e) => e.qualification.startsWith("Bachelor"));

const ledger = [
  { label: "Based", value: profile.location },
  degree && { label: "Degree", value: `${degree.qualification}, ${degree.school}` },
  { label: "Looking for", value: profile.lookingFor },
  { label: "Languages", value: languages },
].filter((row): row is { label: string; value: string } => Boolean(row));

const [first, second, third] = profile.name.split(" ") as [string, string, string];

/** A word whose letters rise out of a mask one after another, once, on load. */
function Word({ children, delay }: { children: string; delay: number }) {
  return (
    <span className={styles.mask} aria-hidden="true">
      <span className={styles.word}>
        {[...children].map((ch, i) => (
          <span
            key={i}
            className={styles.ch}
            style={{ animationDelay: `${delay + i * 32}ms` }}
          >
            {ch}
          </span>
        ))}
      </span>
    </span>
  );
}

/** Open a role on the career map (the map scrolls to it and selects it). */
function openRole(e: MouseEvent<HTMLAnchorElement>, roleId: string) {
  e.preventDefault();
  window.dispatchEvent(new CustomEvent(CAREER_SELECT, { detail: { roleId } }));
}

/**
 * Hero: a slate band. Left, the name as two condensed lines with the title
 * beside the short one, then the summary and the actions. Right, a tangelo
 * card of six named deliverables; each opens its role on the career map.
 * Below, the facts as one ruled strip.
 */
export function Hero() {
  return (
    <section id="top" className={`band-dark ${styles.hero}`} aria-labelledby="hero-title">
      <div className="container">
        <div className={styles.top}>
          <div className={styles.left}>
            <div className={styles.nameBlock}>
              <h1 id="hero-title" className={styles.name} aria-label={profile.name}>
                <span className={`display ${styles.l1}`}>
                  <Word delay={0}>{first}</Word> <Word delay={90}>{second}</Word>
                </span>
                <span className={`display ${styles.l2}`}>
                  <Word delay={180}>{third}</Word>
                </span>
              </h1>
              <p className={styles.title}>{profile.title}</p>
            </div>

            <div className={styles.copy}>
            <p className={styles.lead}>
              <span className="visually-hidden">{profile.heroLead}</span>
              <span aria-hidden="true">
                {profile.heroLead.split(" ").map((w, i) => (
                  <span key={i}>
                    <span className={styles.mask}>
                      <span className={styles.ch} style={{ animationDelay: `${520 + i * 70}ms` }}>
                        {w}
                      </span>
                    </span>{" "}
                  </span>
                ))}
              </span>
            </p>
            <p className={styles.bio}>{profile.heroBio}</p>
            <div className={styles.actions}>
              <a className="btn btn-primary" href={profile.cvRequestHref}>
                <Mail className="icon" aria-hidden="true" />
                Email me for my CV
              </a>
              <a
                className="btn btn-secondary"
                href={profile.linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkedinIcon />
                LinkedIn
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </div>
            </div>
          </div>

          <nav className={`band-tangelo ${styles.card}`} aria-label="Career highlights">
            <p className={`mono ${styles.cardHead}`}>
              <span>Career</span>
              <span>Open a role</span>
            </p>
            <ul>
              {heroTiles.map((t, k) => {
                const role = roles.find((r) => r.id === t.roleId);
                if (!role) return null;
                return (
                  <li key={t.roleId} style={{ "--k": k } as CSSProperties}>
                    <a
                      href="#career"
                      className={styles.tile}
                      onClick={(e) => openRole(e, t.roleId)}
                      aria-label={`${t.word}: ${role.title}, ${role.org}. Open on the career map`}
                    >
                      <span className={`display ${styles.word2}`}>{t.word}</span>
                      <span className={styles.tileOrg}>{role.org}</span>
                      <span className={`mono ${styles.tileDate}`}>
                        {role.end === "Present" ? "Now" : formatDates(role)}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <dl className={styles.ledger}>
          {ledger.map((row) => (
            <div key={row.label}>
              <dt className="mono">{row.label}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
