import { useEffect, useId, useRef, useState } from "react";
import { profile } from "../content/profile";
import styles from "./Header.module.css";

const links = [
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "report", label: "Report" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

/** Which section is under the header, for aria-current in the nav. */
function useCurrentSection(): string | null {
  const [current, setCurrent] = useState<string | null>(null);
  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setCurrent(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    const onTop = () => {
      if (window.scrollY < 200) setCurrent(null);
    };
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, []);
  return current;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const current = useCurrentSection();
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll lock on <html> only, so sticky elements keep working.
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth > 760) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      html.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className={styles.header} data-scrolled={scrolled || undefined} data-open={open || undefined}>
        <span className={styles.progress} aria-hidden="true" />
        <div className={`container ${styles.bar}`}>
          <a href="#top" className={styles.name} onClick={close}>
            {profile.name}
          </a>

          <nav aria-label="Primary" className={styles.desktopNav}>
            {links.map((l) => (
              <a key={l.id} href={`#${l.id}`} aria-current={current === l.id ? "true" : undefined}>
                {l.label}
              </a>
            ))}
            <a href={profile.cvHref} download className={styles.cv}>
              Download CV
            </a>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Outside <header>: its backdrop-filter would otherwise become the
          containing block for these fixed layers and collapse them. */}
      <div className={styles.scrim} hidden={!open} onClick={close} />
      <nav id={menuId} aria-label="Primary" className={styles.sheet} hidden={!open}>
        {links.map((l) => (
          <a key={l.id} href={`#${l.id}`} onClick={close}>
            {l.label}
          </a>
        ))}
        <a href={profile.cvHref} download onClick={close} className={styles.sheetCv}>
          Download CV
        </a>
      </nav>
    </>
  );
}
