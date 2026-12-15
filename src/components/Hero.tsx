import { Fragment } from "react";
import { Mail } from "lucide-react";
import { profile } from "../content/profile";
import { CareerWall } from "./CareerWall/CareerWall";
import { LinkedinIcon } from "./Icons";
import styles from "./Hero.module.css";

/**
 * Hero (2026-12-15): type only, no portrait. Left frames: name, title,
 * a two-sentence summary and the buttons. The wall on the right carries
 * the proof, so nothing is said twice. Right: the career wall, which stacks
 * under the intro below 1000px.
 */
export function Hero() {
  return (
    <section
      id="top"
      className={`section ${styles.hero}`}
      aria-labelledby="hero-title"
    >
      <div className={`container ${styles.grid}`}>
        <div className={styles.intro}>
          <h1
            id="hero-title"
            className={styles.name}
            aria-label={profile.name}
          >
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

        <div className={styles.mapCol}>
          <CareerWall />
        </div>
      </div>
    </section>
  );
}
