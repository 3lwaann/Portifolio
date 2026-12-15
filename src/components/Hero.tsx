import { Fragment } from "react";
import { Mail } from "lucide-react";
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

/**
 * Hero: type only. The name is the focal point (one line from 900px, three
 * words rising once on load), then the title, then a ruled lower band with
 * the summary and actions on the left and a fact ledger on the right.
 */
export function Hero() {
  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title">
      <div className="container">
        <h1 id="hero-title" className={styles.name} aria-label={profile.name}>
          {profile.name.split(" ").map((word, i) => (
            <Fragment key={word}>
              {i > 0 && " "}
              <span className={styles.mask} aria-hidden="true">
                <span className={styles.word} style={{ animationDelay: `${i * 90}ms` }}>
                  {word}
                </span>
              </span>
            </Fragment>
          ))}
        </h1>
        <p className={styles.title}>{profile.title}</p>

        <div className={styles.lower}>
          <div className={styles.summary}>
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
                LinkedIn
              </a>
            </div>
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
      </div>
    </section>
  );
}
