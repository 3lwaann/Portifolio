import { Fragment } from "react";
import { Mail } from "lucide-react";
import { highlights, profile } from "../content/profile";
import { LinkedinIcon } from "./Icons";
import styles from "./Hero.module.css";

/**
 * Hero: an open white page. The name runs huge across the top; the cut-out
 * portrait stands behind its right end on a hairline floor, running off the
 * right edge of the screen; title, bio and buttons sit bottom left; the three
 * figures form a slim strip under the floor. Phones keep the rounded photo
 * beside the bio.
 */
export function Hero() {
  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.grid}`}>
        <h1 id="hero-title" className={styles.name} aria-label={profile.name}>
          {profile.name.split(" ").map((word, i) => (
            <Fragment key={word}>
              {i > 0 && " "}
              <span className={styles.mask} aria-hidden="true">
                <span
                  className={styles.word}
                  style={{ animationDelay: `${i * 110}ms` }}
                >
                  {word}
                </span>
              </span>
            </Fragment>
          ))}
        </h1>

        <div className={styles.intro}>
          <p className={styles.title}>{profile.title}</p>
          <p className={styles.bio}>{profile.bio}</p>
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
              <span className={styles.liText}>LinkedIn</span>
            </a>
          </div>
        </div>

        <figure className={styles.figure}>
          <picture>
            <source
              media="(min-width: 861px)"
              srcSet={profile.portraitCutout}
              width={543}
              height={520}
            />
            <img
              src={profile.portrait}
              srcSet={`${profile.portrait} 760w, /images/profile-photo.jpeg 1199w`}
              sizes="45vw"
              width={760}
              height={950}
              alt="Portrait of Ali Nadeer Ezbayel"
              fetchPriority="high"
            />
          </picture>
        </figure>

        <dl className={styles.stats} aria-label="Highlights">
          {highlights.map((h) => (
            <div key={h.label} className={styles.stat}>
              <dt className={`${styles.value} tnum`}>{h.value}</dt>
              <dd className={styles.label}>{h.label}</dd>
              <dd className={styles.source}>{h.source}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
