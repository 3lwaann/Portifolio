import { ArrowUp } from "lucide-react";
import { profile } from "../content/profile";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p>© 2026 {profile.name}</p>
        <nav aria-label="Footer" className={styles.links}>
          <a href={`mailto:${profile.email}`}>Email</a>
          <a href={profile.linkedinHref} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={profile.cvHref} download>
            CV (PDF)
          </a>
          <a href="#top" className={styles.top}>
            Back to top
            <ArrowUp className="icon" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </footer>
  );
}
