import { LayoutGrid, MousePointer2, Network, Sparkles } from "lucide-react";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useMediaQuery } from "../../hooks/useReducedMotion";
import { FlowBoundary } from "../flow/FlowBoundary";
import { Words } from "../Words";
import { SkillGrid } from "./SkillGrid";
import styles from "./SkillMap.module.css";

/* React Flow loads only when the network view is actually shown. */
const SkillNetwork = lazy(() => import("./SkillNetwork"));

type View = "network" | "grid";

export function SkillMap() {
  const wide = useMediaQuery("(min-width: 1024px)");
  const [chosen, setChosen] = useState<View | null>(null);
  const [near, setNear] = useState(false);
  const ref = useRef<HTMLElement>(null);

  // Start loading the network a little before the section scrolls in.
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      setNear(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Network is the default on desktop; phones always get the grid.
  const view: View = !wide ? "grid" : (chosen ?? "network");
  const showNetwork = view === "network" && near;

  return (
    <section ref={ref} id="skills" className={`section ${styles.section}`} aria-labelledby="skills-title">
      <div className="container">
        <div className="section-head" data-reveal="">
          <div className="section-title-wrap">
            <span className="section-icon" aria-hidden="true">
              <Sparkles className="icon" />
            </span>
            <h2 id="skills-title" className="section-title">
              <Words text="Skill map" />
            </h2>
          </div>
          <p className="section-lede words-lede">
            <Words text="What I bring to a team: research and analysis first, backed by the tools to deliver them." />
          </p>
        </div>

        {/* One bar above the diagram: the hint on the left, the view switch
            on the right, both lined up with the diagram's edges. */}
        {wide && (
          <div className="section-bar">
            {view === "network" ? (
              <p className="hint-pill">
                <MousePointer2 className="icon" aria-hidden="true" />
                Click the centre to move the spotlight, or hover an area to trace it.
              </p>
            ) : (
              <span />
            )}
            <div className={styles.switch} role="group" aria-label="Skill map view">
              <button type="button" aria-pressed={view === "network"} onClick={() => setChosen("network")}>
                <Network className="icon" aria-hidden="true" />
                Network
              </button>
              <button type="button" aria-pressed={view === "grid"} onClick={() => setChosen("grid")}>
                <LayoutGrid className="icon" aria-hidden="true" />
                Grid
              </button>
            </div>
          </div>
        )}

        {view === "network" ? (
          <div className={styles.stage}>
            {showNetwork ? (
              <FlowBoundary fallback={<SkillGrid />}>
                <Suspense fallback={<div className={styles.loading} aria-hidden="true" />}>
                  <SkillNetwork />
                </Suspense>
              </FlowBoundary>
            ) : (
              <div className={styles.loading} aria-hidden="true" />
            )}
          </div>
        ) : (
          <SkillGrid />
        )}
      </div>
    </section>
  );
}
