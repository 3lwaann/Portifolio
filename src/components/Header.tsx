import { Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { sections } from "../content/nav";
import { profile } from "../content/profile";
import { TabBar } from "./TabBar/TabBar";
import styles from "./Header.module.css";

const links = sections;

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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={styles.header} data-scrolled={scrolled || undefined}>
        <div className="container" style={{ height: "100%" }}>
         <div className={styles.wrap}>
         <div className={`band-dark ${styles.pill}`}>
          <span className={styles.progress} aria-hidden="true" />
          <div className={styles.bar}>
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
         </div>
         </div>
        </div>
      </header>

      {/* Outside <header>: its backdrop-filter would otherwise become the
          containing block for this fixed bar. */}
      <TabBar current={current} />
    </>
  );
}
