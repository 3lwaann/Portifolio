import { Mail } from "lucide-react";
import { useRef, useState } from "react";
import { profile } from "../../content/profile";
import { Split } from "../Split";
import styles from "./Contact.module.css";

/**
 * The card: name and title, then every row a link. The email row also has a
 * copy button; if the clipboard is blocked the address is selected instead.
 */
function ContactCard() {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const emailRef = useRef<HTMLSpanElement>(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("copied");
    } catch {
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
    <div className={`band-dark ${styles.card}`}>
      <div className={styles.cardTop}>
        <p className={`display ${styles.cardName}`}>{profile.name}</p>
        <p className="mono">Finance, research, data and strategy</p>
      </div>
      <ul>
        <li className={styles.item}>
          <a className={styles.link} href={`mailto:${profile.email}`}>
            <span className="mono">Email</span>
            <span ref={emailRef} className={styles.value}>
              {profile.email}
            </span>
          </a>
          <button type="button" className={`mono ${styles.copy}`} onClick={copy}>
            {status === "copied" ? "Copied" : "Copy"}
          </button>
        </li>
        <li className={styles.item}>
          <a className={styles.link} href={profile.phoneHref}>
            <span className="mono">Phone</span>
            <span className={`tnum ${styles.value}`}>{profile.phoneDisplay}</span>
          </a>
        </li>
        <li className={styles.item}>
          <a className={styles.link} href={profile.linkedinHref} target="_blank" rel="noopener noreferrer">
            <span className="mono">LinkedIn</span>
            <span className={styles.value}>{profile.linkedinDisplay}</span>
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </li>
      </ul>
      <p className={styles.status} role="status">
        {status === "failed" ? "Couldn't copy. The address is selected, copy it manually." : ""}
      </p>
    </div>
  );
}

/** Contact: the closing tangelo band. The request on the left, the contact card on the right. */
export function Contact() {
  return (
    <section id="contact" className={`band-tangelo section ${styles.band}`} aria-labelledby="contact-title">
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.ask}>
            <h2 id="contact-title" className={`display ${styles.statement}`}>
              <Split by="word" text="Open to conversations across finance, research, data and strategy. Let's connect." />
            </h2>
            <a className="btn btn-primary" href={profile.cvRequestHref}>
              <Mail className="icon" aria-hidden="true" />
              Email me for my CV
            </a>
          </div>
          <ContactCard />
        </div>
      </div>
    </section>
  );
}
