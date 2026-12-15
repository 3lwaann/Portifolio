import { profile } from "../content/profile";
import styles from "./Footer.module.css";

/** One ruled line on the band: the copyright and a way back up. */
export function Footer() {
  return (
    <footer className={`band-dark ${styles.footer}`}>
      <div className={`container ${styles.bar}`}>
        <p className="mono">© 2026 {profile.name}</p>
        <a href="#top" className="mono">
          Back to top
        </a>
      </div>
    </footer>
  );
}
