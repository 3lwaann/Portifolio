import { Fragment, lazy, Suspense } from "react";
import { Mail } from "lucide-react";
import { highlights, profile } from "../content/profile";
import { useMediaQuery } from "../hooks/useReducedMotion";
import { FlowBoundary } from "./flow/FlowBoundary";
import { LinkedinIcon } from "./Icons";
import styles from "./Hero.module.css";

/* React Flow loads only once the page knows which map to show. */
const CareerMap = lazy(() => import("./CareerMap/CareerMap"));
const CareerMapPhone = lazy(() =>
  import("./CareerMap/CareerMap").then((m) => ({ default: m.CareerMapPhone })),
);

/**
 * Hero (2026-12-14, owner's palette): an aluminium band. Left: a framed
 * photo beside the name and title, then the bio, buttons and three
 * figures. Right: the career map on a slate board. Phones stack the same
 * pieces and get the compact map (role chips and one role's path).
 */
export function Hero() {
  const wide = useMediaQuery("(min-width: 1000px)");
  const phone = useMediaQuery("(max-width: 999px)");

  return (
    <section
      id="top"
      className={`section ${styles.hero}`}
      aria-labelledby="hero-title"
    >
      <div className={`container ${styles.grid}`}>
        <div className={styles.intro}>
          <div className={styles.identity}>
            <figure className={styles.photo}>
              <img
                src={profile.portrait}
                width={760}
                height={950}
                alt="Portrait of Ali Nadeer Ezbayel"
                fetchPriority="high"
              />
            </figure>
            <div>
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
            </div>
          </div>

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

          <dl className={styles.stats} aria-label="Highlights">
            {highlights.map((h) => (
              <div key={h.label} className={styles.stat}>
                <dt className={`${styles.value} tnum`}>{h.value}</dt>
                <dd className={styles.label}>{h.short}</dd>
                <dd className={styles.source}>{h.source.split(",")[0]}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className={styles.mapCol}>
          {wide || phone ? (
            <FlowBoundary fallback={<div className={styles.placeholder} />}>
              <Suspense fallback={<div className={styles.placeholder} />}>
                {wide ? <CareerMap /> : <CareerMapPhone />}
              </Suspense>
            </FlowBoundary>
          ) : (
            <div className={styles.placeholder} />
          )}
        </div>
      </div>
    </section>
  );
}
