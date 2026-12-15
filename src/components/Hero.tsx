import { Mail } from "lucide-react";
import { profile } from "../content/profile";
import { education, languages } from "../content/sections";
import { roles } from "../content/experience";
import { LinkedinIcon } from "./Icons";
import styles from "./Hero.module.css";

const degree = education.find((e) => e.qualification.startsWith("Bachelor"));
const now = roles.find((r) => r.end === "Present");

const ledger = [
  { label: "Based", value: profile.location },
  degree && { label: "Degree", value: `${degree.qualification}, ${degree.school}` },
  { label: "Looking for", value: profile.lookingFor },
  { label: "Languages", value: languages },
].filter((row): row is { label: string; value: string } => Boolean(row));

const [first, second, third] = profile.name.split(" ") as [string, string, string];

function Word({ children, delay }: { children: string; delay: number }) {
  return (
    <span className={styles.mask} aria-hidden="true">
      <span className={styles.word} style={{ animationDelay: `${delay}ms` }}>
        {children}
      </span>
    </span>
  );
}

/**
 * Hero: a slate band. The name is set as poster type, two condensed lines;
 * beside the short second line a tangelo slab holds the title, what he is
 * doing now and the actions. Below, the summary and a 2 x 2 fact ledger.
 */
export function Hero() {
  return (
    <section id="top" className={`band-dark ${styles.hero}`} aria-labelledby="hero-title">
      <div className="container">
        <div className={styles.stack}>
          <h1 id="hero-title" className={styles.name} aria-label={profile.name}>
            <span className={`display ${styles.l1}`}>
              <Word delay={0}>{first}</Word> <Word delay={90}>{second}</Word>
            </span>
            <span className={`display ${styles.l2}`}>
              <Word delay={180}>{third}</Word>
            </span>
          </h1>

          <div className={`band-tangelo ${styles.slab}`}>
            <p className={styles.title}>{profile.title}</p>
            {now && (
              <p className={`mono ${styles.now}`}>
                Now / {now.title}, {now.org}
              </p>
            )}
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
        </div>

        <div className={styles.base}>
          <p className={styles.bio}>{profile.bio}</p>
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
