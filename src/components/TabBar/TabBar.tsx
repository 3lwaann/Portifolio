import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type PointerEvent,
} from "react";
import { sections } from "../../content/nav";
import styles from "./TabBar.module.css";

const N = sections.length;

/**
 * The phone's section bar, in the manner of Liquid Glass: a clear glass
 * capsule floating over the page, with a glass bead behind the current tab.
 *
 * - The bead stretches towards a new tab (its leading edge moves first),
 *   squashes while it travels and wobbles as it lands.
 * - Pressing the bar lifts the bead; sliding a finger along the bar drags it
 *   across the tabs, magnifying the one underneath, and letting go goes there.
 * - Over a dark section (marked data-surface="dark") the glass turns dark.
 */
export function TabBar({ current }: { current: string | null }) {
  const track = useRef<HTMLDivElement>(null);

  // A chosen tab holds the bead while the page scrolls there, so it goes
  // straight to it instead of passing every section in between.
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
  const index = sections.findIndex((s) => s.id === shown);

  // Where the bead sits, which way it last moved, and a count of moves (each
  // replays the landing wobble).
  const [bead, setBead] = useState({ at: Math.max(0, index), dir: "r", on: index >= 0, moves: 0 });
  if (index >= 0 && index !== bead.at)
    setBead({ at: index, dir: index > bead.at ? "r" : "l", on: true, moves: bead.moves + 1 });
  else if (index >= 0 !== bead.on) setBead({ ...bead, on: index >= 0 });

  // Press and drag. Movement under 8px is a tap and the link handles it.
  const press = useRef<{ id: number; x0: number; dragging: boolean } | null>(null);
  const swallowClick = useRef(false);
  const [pressed, setPressed] = useState(false);
  const [drag, setDrag] = useState<{ x: number; i: number } | null>(null);

  const measure = (clientX: number) => {
    const r = track.current?.getBoundingClientRect();
    if (!r) return { x: 0, i: 0 };
    const x = Math.min(Math.max(clientX - r.left, 0), r.width - 0.5);
    return { x, i: Math.min(N - 1, Math.floor(x / (r.width / N))), w: r.width };
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    press.current = { id: e.pointerId, x0: e.clientX, dragging: false };
    setPressed(true);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const p = press.current;
    if (!p || p.id !== e.pointerId) return;
    if (!p.dragging) {
      if (Math.abs(e.clientX - p.x0) < 8) return;
      p.dragging = true;
      track.current?.setPointerCapture(e.pointerId);
    }
    const { x, i } = measure(e.clientX);
    setDrag({ x, i });
  };

  const endPress = (e: PointerEvent<HTMLDivElement>, cancelled: boolean) => {
    const p = press.current;
    if (!p || p.id !== e.pointerId) return;
    press.current = null;
    setPressed(false);
    if (!p.dragging) return;
    setDrag(null);
    // The finger was dragging, so the click that follows is not a tap.
    swallowClick.current = true;
    window.setTimeout(() => (swallowClick.current = false), 80);
    if (cancelled) return;
    const m = measure(e.clientX);
    const target = sections[m.i];
    if (!target) return;
    const slot = (m.w ?? 1) / N;
    setBead((b) => ({ at: m.i, dir: m.x > (m.i + 0.5) * slot ? "l" : "r", on: true, moves: b.moves + 1 }));
    setPinned(target.id);
    document.getElementById(target.id)?.scrollIntoView({ block: "start" });
    history.replaceState(null, "", `#${target.id}`);
  };

  const onLinkClick = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    if (swallowClick.current) {
      e.preventDefault();
      return;
    }
    setPinned(id);
  };

  // Dark glass over dark sections: is the bar's middle over one of them?
  const [dark, setDark] = useState(false);
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const y = window.innerHeight - 46;
      let d = false;
      document.querySelectorAll<HTMLElement>('[data-surface="dark"], .band-dark').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= y && r.bottom >= y) d = true;
      });
      setDark(d);
    };
    const queue = () => {
      if (!raf) raf = window.requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  return (
    <nav aria-label="Sections" className={styles.bar} data-tone={dark ? "dark" : undefined}>
      <div
        ref={track}
        className={styles.track}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={(e) => endPress(e, false)}
        onPointerCancel={(e) => endPress(e, true)}
      >
        <span
          className={styles.bead}
          aria-hidden="true"
          data-dir={bead.dir}
          data-on={bead.on || drag ? true : undefined}
          data-pressed={pressed || undefined}
          data-dragging={drag ? true : undefined}
          style={{ "--i": bead.at, "--x": drag?.x ?? 0 } as CSSProperties}
        >
          <span key={bead.moves} className={styles.lens} />
        </span>
        <ul className={styles.list}>
          {sections.map(({ id, label, Icon }, i) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={styles.item}
                aria-current={shown === id ? "true" : undefined}
                data-near={drag?.i === i || undefined}
                onClick={(e) => onLinkClick(e, id)}
                draggable={false}
              >
                <Icon className="icon" aria-hidden="true" />
                <span className={styles.label}>{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
