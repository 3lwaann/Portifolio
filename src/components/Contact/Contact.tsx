import { Mail, Send } from "lucide-react";
import { useRef, useState, type PointerEvent } from "react";
import { profile } from "../../content/profile";
import { LinkedinIcon, MailIcon, PhoneIcon } from "../Icons";
import { Words } from "../Words";
import styles from "./Contact.module.css";

export function Contact() {
  return (
    <section id="contact" className={`section ${styles.section}`} aria-labelledby="contact-title">
      <div className={`container ${styles.grid}`}>
        <div data-reveal="">
          <div className="section-title-wrap">
            <span className="section-icon" aria-hidden="true">
              <Send className="icon" />
            </span>
            <h2 id="contact-title" className="section-title">
              <Words text="Let's talk" />
            </h2>
          </div>
          <p className={`${styles.lede} words-lede`}>
            <Words text={`${profile.target} Email me and I'll send my CV with the full details.`} />
          </p>
          <a className={`btn btn-primary ${styles.cta}`} href={profile.cvRequestHref}>
            <Mail className="icon" aria-hidden="true" />
            Email me for my CV
          </a>
          <ContactList />
        </div>
        <BusinessCard />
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
          {status === "failed" ? "Couldn't copy. The address is selected, copy it manually." : ""}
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
        <a href={profile.linkedinHref} target="_blank" rel="noopener noreferrer">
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
      data-reveal=""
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
