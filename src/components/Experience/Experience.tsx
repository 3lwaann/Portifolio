import { Briefcase, MousePointer2 } from "lucide-react";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { experienceRoles } from "../../content/experience";
import { useMediaQuery } from "../../hooks/useReducedMotion";
import { FlowBoundary } from "../flow/FlowBoundary";
import { Words } from "../Words";
import { RoleAccordion } from "./RoleAccordion";
import { RoleCard } from "./RoleCard";
import styles from "./Experience.module.css";

/* React Flow loads only on desktop, when the section is near. */
const ExperienceFlow = lazy(() => import("./ExperienceFlow"));

/** Phones, no-JS, and the fallback if the flow can't load: cards on a rail. */
function RoleList() {
  return (
    <ol className={styles.list}>
      {experienceRoles.map((role) => (
        <li key={role.id} className={styles.listItem} data-reveal="">
          <RoleCard role={role} />
        </li>
      ))}
    </ol>
  );
}

export function Experience() {
  // The flow needs room to show its cards at full size; below that, the list.
  const wide = useMediaQuery("(min-width: 1200px)");
  // Phones get a tap-to-open list instead of full cards: far less scrolling.
  const phone = useMediaQuery("(max-width: 760px)");
  const [near, setNear] = useState(false);
  const ref = useRef<HTMLElement>(null);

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

  return (
    <section ref={ref} id="experience" className="section" aria-labelledby="experience-title">
      <div className="container">
        <div className="section-head" data-reveal="">
          <div className="section-title-wrap">
            <span className="section-icon" aria-hidden="true">
              <Briefcase className="icon" />
            </span>
            <h2 id="experience-title" className="section-title">
              <Words text="Experience" />
            </h2>
          </div>
          <p className="section-lede words-lede">
            <Words text="Nearly 3 years of research, reporting and coordination across six roles, and now a data science bootcamp at General Assembly. The full story is one email away." />
          </p>
        </div>

        {wide ? (
          <>
            <div className="section-bar">
              <p className="hint-pill" aria-hidden="true">
                <MousePointer2 className="icon" aria-hidden="true" />
                Most relevant first. Hover a role to trace its links.
              </p>
            </div>
            {near ? (
              <FlowBoundary fallback={<RoleList />}>
                <Suspense fallback={<div className={styles.stage} aria-hidden="true" />}>
                  <ExperienceFlow />
                </Suspense>
              </FlowBoundary>
            ) : (
              <div className={styles.stage} aria-hidden="true" />
            )}
          </>
        ) : phone ? (
          <RoleAccordion />
        ) : (
          <RoleList />
        )}
      </div>
    </section>
  );
}
