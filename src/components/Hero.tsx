import { BarChart3, Briefcase, DatabaseZap, FileSearch, Mail, MapPin, Network } from "lucide-react";
import type { CSSProperties } from "react";
import { highlights, profile } from "../content/profile";
import { LinkedinIcon } from "./Icons";
import styles from "./Hero.module.css";

const statIcons = [BarChart3, Network, DatabaseZap];

export function Hero() {
  return (
    <>
      <section id="top" className={styles.hero} aria-labelledby="hero-title">
        <div className={`container ${styles.grid}`}>
          <div className={styles.text}>
            <h1 id="hero-title" className={styles.name}>
              {profile.name}
            </h1>
            <p className={styles.title}>{profile.title}</p>
            <p className={styles.bio}>{profile.bio}</p>

            <div className={styles.actions}>
              <a className="btn btn-primary" href={profile.cvRequestHref}>
                <Mail className="icon" aria-hidden="true" />
                Email me for my CV
              </a>
              <a className="btn btn-secondary" href={profile.linkedinHref} target="_blank" rel="noopener noreferrer">
                <LinkedinIcon />
                LinkedIn
              </a>
            </div>
            <p className={styles.ctaNote}>I&apos;ll reply with my CV and the full details.</p>

            <ul className={styles.focus} aria-label="Focus areas">
              <li>
                <FileSearch className="icon" aria-hidden="true" />
                Market and sector research
              </li>
              <li>
                <BarChart3 className="icon" aria-hidden="true" />
                Data analysis and reporting
              </li>
              <li>
                <Network className="icon" aria-hidden="true" />
                Project coordination
              </li>
            </ul>
          </div>

          <figure className={styles.figure}>
            <div className={styles.frame}>
              <img
                src="/images/portrait-cutout-760.webp"
                srcSet="/images/portrait-cutout-400.webp 400w, /images/portrait-cutout-760.webp 760w"
                sizes="(max-width: 860px) 240px, 460px"
                width={760}
                height={845}
                alt="Portrait of Ali Nadeer Ezbayel"
                fetchPriority="high"
              />
            </div>
            <p className={`${styles.tag} ${styles.tagTop}`}>
              <Briefcase className="icon" aria-hidden="true" />
              <span>Open to research, data and business analyst roles</span>
            </p>
            <figcaption className={`${styles.tag} ${styles.tagBottom}`}>
              <MapPin className="icon" aria-hidden="true" />
              <span className={styles.tagText}>
                <strong>Manama, Bahrain</strong>
                <span>Banking &amp; Finance graduate, Bahrain Polytechnic</span>
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className={styles.band} aria-label="Highlights">
        <dl className={`container ${styles.stats}`}>
          {highlights.map((h, i) => {
            const Icon = statIcons[i] ?? BarChart3;
            return (
              <div
                key={h.label}
                className={styles.stat}
                data-reveal=""
                style={{ "--reveal-delay": `${i * 70}ms` } as CSSProperties}
              >
                <span className={styles.statIcon} aria-hidden="true">
                  <Icon className="icon" />
                </span>
                <dt className={`${styles.value} tnum`}>{h.value}</dt>
                <dd className={styles.label}>{h.label}</dd>
                <dd className={styles.source}>{h.source}</dd>
              </div>
            );
          })}
        </dl>
      </section>
    </>
  );
}
