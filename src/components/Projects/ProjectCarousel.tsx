import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { usePrefersReducedMotion } from "../../hooks/useReducedMotion";
import styles from "./Projects.module.css";
import { Zoom } from "./Zoom";

interface Props {
  name: string;
  shots: readonly { src: string; label: string }[];
  /** Only the visible project's carousel turns. */
  live: boolean;
  /** Buttons for the left end of the controls row (the project's links). */
  actions?: ReactNode;
}

const TURN_MS = 4500;
const SWIPE_PX = 40;

/**
 * The project's screens on a revolving stage: the front screen faces you,
 * its neighbours turn away on either side. It turns on its own while it is
 * on screen, stops while you point at it, focus it or press Pause, and never
 * turns for people who ask for reduced motion. Arrows, dots, a click on a
 * side screen or a swipe move it by hand. A click on the front screen enlarges it.
 */
export function ProjectCarousel({ name, shots, live, actions }: Props) {
  const n = shots.length;
  // `turn` counts whole steps and never wraps, so the ring only ever keeps
  // turning the same way round; `index` is the screen now at the front.
  const [turn, setTurn] = useState(0);
  const index = ((turn % n) + n) % n;
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const [inView, setInView] = useState(false);
  // Screens load the first time their project is opened, not before.
  const [seen, setSeen] = useState(live);
  if (live && !seen) setSeen(true);
  const [zoom, setZoom] = useState<{ src: string; alt: string } | null>(null);
  const reduceMotion = usePrefersReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const swipe = useRef<{ x: number; moved: boolean } | null>(null);

  const turning = live && inView && !paused && !held && !zoom && !reduceMotion && n > 1;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e?.isIntersecting ?? false), {
      threshold: 0.35,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!turning) return;
    const t = window.setInterval(() => setTurn((t) => t + 1), TURN_MS);
    return () => window.clearInterval(t);
  }, [turning, n]);

  /** Turn the shortest way round until screen i is at the front. */
  const go = (i: number) => {
    const target = ((i % n) + n) % n;
    let d = target - index;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    setTurn((t) => t + d);
  };

  /** -1 left, 0 front, 1 right; with two screens the other one waits on the right. */
  const position = (i: number) => {
    let d = (i - index + n) % n;
    if (d > n / 2) d -= n;
    return d;
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    swipe.current = { x: e.clientX, moved: false };
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const s = swipe.current;
    if (!s) return;
    const dx = e.clientX - s.x;
    if (Math.abs(dx) > SWIPE_PX && n > 1) {
      s.moved = true;
      go(dx < 0 ? index + 1 : index - 1);
    }
  };

  return (
    <div
      ref={root}
      className={styles.carousel}
      role="region"
      aria-roledescription="carousel"
      aria-label={`${name} screens`}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setHeld(false);
      }}
    >
      <div
        className={styles.stage}
        data-count={n}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (swipe.current = null)}
        onClickCapture={(e) => {
          // A swipe ends in a click; don't let it zoom.
          if (swipe.current?.moved) {
            e.preventDefault();
            e.stopPropagation();
          }
          swipe.current = null;
        }}
      >
        <div className={styles.ring} style={{ "--turn": turn, "--n": n } as CSSProperties}>
        {shots.map((s, i) => {
          const d = position(i);
          const front = d === 0;
          return (
            <div
              key={s.src}
              className={styles.slide}
              style={{ "--i": i } as CSSProperties}
              data-pos={d}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${n}: ${s.label}`}
              aria-hidden={!front}
            >
              <div className={styles.screen}>
                {seen && (
                  <img
                    src={s.src}
                    width={1200}
                    height={750}
                    alt={`${name}: ${s.label}`}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                )}
                <span className={styles.caption}>{s.label}</span>
              </div>
              <span className={styles.corners} aria-hidden="true" />
              {/* The front screen zooms; a side screen turns to the front. */}
              {front ? (
                <button
                  type="button"
                  className={`${styles.hit} ${styles.hitZoom}`}
                  aria-label={`Enlarge ${name}: ${s.label}`}
                  onClick={() => setZoom({ src: s.src, alt: `${name}: ${s.label}` })}
                />
              ) : (
                <button
                  type="button"
                  className={styles.hit}
                  tabIndex={-1}
                  aria-hidden="true"
                  onClick={() => go(i)}
                />
              )}
            </div>
          );
        })}
        </div>
      </div>

      <div className={styles.controls}>
        <div className={styles.actions}>{actions}</div>
        {n > 1 && (
        <div className={styles.nav}>
          <button
            type="button"
            className={styles.ctrl}
            onClick={() => go(index - 1)}
            aria-label="Previous screen"
          >
            <ChevronLeft className="icon" aria-hidden="true" />
          </button>
          <div className={styles.dots}>
            {shots.map((s, i) => (
              <button
                key={s.src}
                type="button"
                className={styles.dotBtn}
                aria-label={`Show screen ${i + 1}: ${s.label}`}
                aria-current={i === index ? "true" : undefined}
                onClick={() => go(i)}
              >
                <span aria-hidden="true" />
              </button>
            ))}
          </div>
          <button
            type="button"
            className={styles.ctrl}
            onClick={() => go(index + 1)}
            aria-label="Next screen"
          >
            <ChevronRight className="icon" aria-hidden="true" />
          </button>
          {!reduceMotion && (
            <button
              type="button"
              className={styles.ctrl}
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Play the slideshow" : "Pause the slideshow"}
            >
              {paused ? (
                <Play className="icon" aria-hidden="true" />
              ) : (
                <Pause className="icon" aria-hidden="true" />
              )}
            </button>
          )}
        </div>
        )}
      </div>

      {zoom && <Zoom shot={zoom} onClose={() => setZoom(null)} />}

      <p className="visually-hidden" aria-live={turning ? "off" : "polite"}>
        {`Screen ${index + 1} of ${n}: ${shots[index]?.label ?? ""}`}
      </p>
    </div>
  );
}
