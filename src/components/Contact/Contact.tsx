import { Mail } from "lucide-react";
import { useRef, useState, type PointerEvent } from "react";
import { profile } from "../../content/profile";
import { LinkedinIcon, MailIcon, PhoneIcon } from "../Icons";
import styles from "./Contact.module.css";

export function Contact() {
  return (
    <section id="contact" className={`band-dark section ${styles.band}`} aria-labelledby="contact-title">
      {/* A closing statement across the page (after therishithakor.com):
          the question in ink, the answer in grey. Under it, the button and
          target on the left; the card and the contact list on the right. */}
      <div className={`container ${styles.grid}`}>
        <h2 id="contact-title" className={styles.statement}>
          Hiring for research or data analysis?
          <span className={styles.answer}> Email me and I'll send my CV.</span>
        </h2>
        <div className={styles.intro}>
          <p className={styles.lede}>{profile.target}</p>
          <a
            className={`btn btn-primary ${styles.cta}`}
            href={profile.cvRequestHref}
          >
            <Mail className="icon" aria-hidden="true" />
            Email me for my CV
          </a>
        </div>
        <div className={styles.side}>
          <BusinessCard />
          <ContactList />
        </div>
      </div>
    </section>
  );
}

function ContactList() {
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
    <ul className={styles.list}>
      <li className={styles.row}>
        <MailIcon />
        <a ref={emailRef} href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <button type="button" className={styles.copy} onClick={copy}>
          {status === "copied" ? "Copied" : "Copy"}
        </button>
        <span className={styles.status} role="status">
          {status === "failed"
            ? "Couldn't copy. The address is selected, copy it manually."
            : ""}
        </span>
      </li>
      <li className={styles.row}>
        <PhoneIcon />
        <a href={profile.phoneHref} className="tnum">
          {profile.phoneDisplay}
        </a>
      </li>
      <li className={styles.row}>
        <LinkedinIcon />
        <a
          href={profile.linkedinHref}
          target="_blank"
          rel="noopener noreferrer"
        >
          {profile.linkedinDisplay}
        </a>
      </li>
    </ul>
  );
}

/**
 * S3: the signature card, static, with a gentle tilt on a fine pointer.
 * Decorative duplicate of the list beside it, so hidden from assistive
 * tech and not focusable. The tilt reads the untransformed wrapper's box.
 */
function BusinessCard() {
  const wrap = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || !wrap.current || !card.current) return;
    const box = wrap.current.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    card.current.style.setProperty("--rx", `${(-y * 10).toFixed(2)}deg`);
    card.current.style.setProperty("--ry", `${(x * 12).toFixed(2)}deg`);
  }

  function reset() {
    card.current?.style.setProperty("--rx", "0deg");
    card.current?.style.setProperty("--ry", "0deg");
  }

  return (
    <div
      ref={wrap}
      className={styles.cardWrap}
      aria-hidden="true"
      onPointerMove={onMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      <div ref={card} className={styles.card}>
        <div className={styles.cardTop}>
          <span className={styles.chip}>
            <span />
            <span />
            <span />
            <span />
          </span>
          <span className={styles.cardMark}>AE</span>
        </div>
        <div>
          <p className={styles.cardName}>{profile.name}</p>
          <p className={styles.cardTitle}>{profile.title}</p>
        </div>
        <div className={styles.cardFoot}>
          <span>{profile.email}</span>
          <span className="tnum">{profile.phoneDisplay}</span>
        </div>
      </div>
    </div>
  );
}
