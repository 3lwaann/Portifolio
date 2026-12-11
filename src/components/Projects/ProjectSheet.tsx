import { X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import type { Project } from "../../content/projects";
import { usePrefersReducedMotion } from "../../hooks/useReducedMotion";
import { ProjectCarousel } from "./ProjectCarousel";
import { ProjectDetails } from "./ProjectDetails";
import styles from "./Projects.module.css";

const CLOSE_MS = 280;
const DRAG_CLOSE_PX = 110;

/**
 * Phones: one project in a sheet that slides up over the page, with its
 * screens turning at the top and its details below. Close with the X, a tap
 * on the dimmed page, Escape or the back gesture, or by dragging the top of
 * the sheet down. A native modal <dialog>, so focus stays inside while open
 * and returns to the row that opened it.
 */
export function ProjectSheet({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const drag = useRef<{ y: number; dy: number } | null>(null);
  const [closing, setClosing] = useState(false);
  const reduceMotion = usePrefersReducedMotion();

  useEffect(() => {
    const d = dialog.current;
    if (!project || !d || d.open) return;
    d.showModal();
    const root = document.documentElement;
    const before = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = before;
    };
  }, [project]);

  const close = useCallback(() => {
    if (closing) return;
    const finish = () => {
      dialog.current?.close();
      setClosing(false);
      if (sheet.current) sheet.current.style.transform = "";
      onClose();
    };
    if (reduceMotion) return finish();
    setClosing(true);
    window.setTimeout(finish, CLOSE_MS);
  }, [closing, onClose, reduceMotion]);

  // Escape and the Android back gesture arrive as "cancel": animate out instead.
  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    const onCancel = (e: Event) => {
      e.preventDefault();
      close();
    };
    d.addEventListener("cancel", onCancel);
    return () => d.removeEventListener("cancel", onCancel);
  }, [close]);

  const onGrab = (e: PointerEvent<HTMLDivElement>) => {
    drag.current = { y: e.clientY, dy: 0 };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onDrag = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const s = sheet.current;
    if (!d || !s) return;
    d.dy = Math.max(0, e.clientY - d.y);
    s.style.transition = "none";
    s.style.transform = `translateY(${d.dy}px)`;
  };
  const onDrop = () => {
    const d = drag.current;
    const s = sheet.current;
    drag.current = null;
    if (!d || !s) return;
    s.style.transition = "";
    if (d.dy > DRAG_CLOSE_PX) {
      // Carry on down from where the finger let go.
      s.style.transform = "translateY(100%)";
      close();
    } else s.style.transform = "";
  };

  return (
    <dialog
      ref={dialog}
      className={styles.sheetDialog}
      data-closing={closing || undefined}
      aria-labelledby="project-sheet-title"
      onClick={(e) => {
        // A tap on the dimmed page around the sheet closes it.
        if (e.target === e.currentTarget) close();
      }}
    >
      {project && (
        <div ref={sheet} className={styles.sheet}>
          <div
            className={styles.sheetTop}
            onPointerDown={onGrab}
            onPointerMove={onDrag}
            onPointerUp={onDrop}
            onPointerCancel={onDrop}
          >
            <span className={styles.grabber} aria-hidden="true" />
            <button type="button" className={styles.sheetClose} onClick={close} aria-label="Close">
              <X className="icon" aria-hidden="true" />
            </button>
          </div>
          <div className={styles.sheetBody}>
            <ProjectCarousel
              key={project.id}
              name={project.name}
              shots={project.shots}
              href={project.links[0]?.href ?? "#"}
              live
            />
            <ProjectDetails p={project} titleId="project-sheet-title" />
          </div>
        </div>
      )}
    </dialog>
  );
}
