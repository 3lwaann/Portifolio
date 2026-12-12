import { Briefcase, FileText, FolderGit2, GraduationCap, Mail, Network } from "lucide-react";
import { useEffect, useState, type CSSProperties } from "react";
import { profile } from "../content/profile";
import styles from "./Header.module.css";

const links = [
  { id: "experience", label: "Experience", Icon: Briefcase },
  { id: "skills", label: "Skills", Icon: Network },
  { id: "report", label: "Report", Icon: FileText },
  { id: "education", label: "Education", Icon: GraduationCap },
  { id: "projects", label: "Projects", Icon: FolderGit2 },
  { id: "contact", label: "Contact", Icon: Mail },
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
      const { scrollY, innerHeight } = window;
      if (scrollY < 200) setCurrent(null);
      // The last section is too short to reach the middle of the screen, so
      // at the very bottom of the page it counts as the one you are in.
      else if (scrollY + innerHeight >= document.documentElement.scrollHeight - 4)
        setCurrent(links[links.length - 1]?.id ?? null);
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
  const [scrolled, setScrolled] = useState(false);
  const current = useCurrentSection();

  // A tapped tab holds the highlight while the page scrolls to it, so the
  // highlight goes straight there instead of passing every section between.
  const [pinned, setPinned] = useState<string | null>(null);
  useEffect(() => {
    if (!pinned) return;
    const release = () => setPinned(null);
    const t = window.setTimeout(release, 1200);
    window.addEventListener("scrollend", release, { once: true });
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("scrollend", release);
    };
  }, [pinned]);
  const shown = pinned ?? current;
  const index = links.findIndex((l) => l.id === shown);

  // Where the highlight sits, and which way it last moved: the leading edge
  // goes first and the trailing edge follows, so it stretches, then snaps.
  const [glide, setGlide] = useState({ at: Math.max(0, index), dir: "r", on: index >= 0 });
  if (index >= 0 && index !== glide.at) setGlide({ at: index, dir: index > glide.at ? "r" : "l", on: true });
  else if (index >= 0 !== glide.on) setGlide({ ...glide, on: index >= 0 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={styles.header} data-scrolled={scrolled || undefined}>
        <span className={styles.progress} aria-hidden="true" />
        <div className={`container ${styles.bar}`}>
          <a href="#top" className={styles.name}>
            {profile.name}
          </a>

          <nav aria-label="Primary" className={styles.desktopNav}>
            {links.map((l) => (
              <a key={l.id} href={`#${l.id}`} aria-current={current === l.id ? "true" : undefined}>
                {l.label}
              </a>
            ))}
            <a href={profile.cvRequestHref} className={styles.cv}>
              Ask for my CV
            </a>
          </nav>

          {/* Phones: the sections live in the bottom bar, so the top bar
              keeps only the CV request. */}
          <a href={profile.cvRequestHref} className={styles.phoneCv}>
            <Mail className="icon" aria-hidden="true" />
            Ask for my CV
          </a>
        </div>
      </header>

      {/* Outside <header>: its backdrop-filter would otherwise become the
          containing block for this fixed bar. */}
      <nav aria-label="Sections" className={styles.tabbar}>
        <div className={styles.track}>
          <span
            className={styles.glide}
            aria-hidden="true"
            data-dir={glide.dir}
            data-on={glide.on || undefined}
            style={{ "--i": glide.at } as CSSProperties}
          />
          <ul>
            {links.map(({ id, label, Icon }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={shown === id ? "true" : undefined}
                  onClick={() => setPinned(id)}
                >
                  <Icon className="icon" aria-hidden="true" />
                  <span className={styles.tabLabel}>{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}
