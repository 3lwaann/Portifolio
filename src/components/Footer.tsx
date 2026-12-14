import { sections } from "../content/nav";
import { profile } from "../content/profile";
import styles from "./Footer.module.css";

/** Footer (after therishithakor.com): name and title, the sections, the
 * contact details, then a bottom line with the copyright and Back to top. */
export function Footer() {
  return (
    <footer className={`band-dark ${styles.footer}`}>
      <div className="container">
        <div className={styles.cols}>
          <div className={styles.who}>
            <p className={styles.name}>{profile.name}</p>
            <p className={styles.title}>{profile.title}</p>
          </div>
          <nav aria-label="Sections" className={styles.col}>
            <h2 className={styles.colTitle}>Sections</h2>
            <ul className={styles.sections}>
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className={styles.col}>
            <h2 className={styles.colTitle}>Contact</h2>
            <ul>
              <li>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
              <li>
                <a href={profile.phoneHref} className="tnum">
                  {profile.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={profile.linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className={styles.bottom}>
          <p>© 2026 {profile.name}</p>
          <a href="#top" className={styles.top}>
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
