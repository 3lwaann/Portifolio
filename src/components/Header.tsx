import { Briefcase, FileText, FolderGit2, GraduationCap, Mail, Network } from "lucide-react";
import { useEffect, useState } from "react";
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
  const [scrolled, setScrolled] = useState(false);
  const [past, setPast] = useState(false);
  const current = useCurrentSection();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      setPast(window.scrollY > 260);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={styles.header}
        data-scrolled={scrolled || undefined}
        data-past={past || undefined}
      >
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
        <ul>
          {links.map(({ id, label, Icon }) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={current === id ? "true" : undefined}>
                <Icon className="icon" aria-hidden="true" />
                <span>{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
