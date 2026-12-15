import { Mail } from "lucide-react";
import { useRef, useState } from "react";
import { profile } from "../../content/profile";
import styles from "./Contact.module.css";

function Details() {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const emailRef = useRef<HTMLAnchorElement>(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("copied");
    } catch {
      // Clipboard blocked: select the address so it can be copied by hand.
      const el = emailRef.current;
      if (el) {
        const range = document.createRange();
        range.selectNodeContents(el);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
      }
      setStatus("failed");
    }
    window.setTimeout(() => setStatus("idle"), 2400);
  }

  return (
    <dl className={styles.details}>
      <div>
        <dt className="mono">Email</dt>
        <dd>
          <a ref={emailRef} href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <button type="button" className={`mono ${styles.copy}`} onClick={copy}>
            {status === "copied" ? "Copied" : "Copy"}
          </button>
          <span className={styles.status} role="status">
            {status === "failed" ? "Couldn't copy. The address is selected, copy it manually." : ""}
          </span>
        </dd>
      </div>
      <div>
        <dt className="mono">Phone</dt>
        <dd>
          <a href={profile.phoneHref} className="tnum">
            {profile.phoneDisplay}
          </a>
        </dd>
      </div>
      <div>
        <dt className="mono">LinkedIn</dt>
        <dd>
          <a href={profile.linkedinHref} target="_blank" rel="noopener noreferrer">
            {profile.linkedinDisplay}
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </dd>
      </div>
    </dl>
  );
}

/** Contact: the one dark band. The request on the left, three ruled contact rows on the right. */
export function Contact() {
  return (
    <section id="contact" className={`band-tangelo section ${styles.band}`} aria-labelledby="contact-title">
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.ask}>
            <h2 id="contact-title" className={`display ${styles.statement}`}>
              Hiring for research or data analysis? Email me and I'll send my CV.
            </h2>
            <a className="btn btn-primary" href={profile.cvRequestHref}>
              <Mail className="icon" aria-hidden="true" />
              Email me for my CV
            </a>
          </div>
          <Details />
        </div>
      </div>
    </section>
  );
}
