import { X } from "lucide-react";
import styles from "./Zoom.module.css";

/** A screenshot at full size. Click anywhere or press Escape to close. */
export function Zoom({ shot, onClose }: { shot: { src: string; alt: string }; onClose: () => void }) {
  return (
    <dialog
      // showModal does nothing on a dialog that is already open.
      ref={(el) => el?.showModal()}
      className={styles.zoom}
      aria-label={shot.alt}
      onClose={onClose}
      onClick={(e) => e.currentTarget.close()}
    >
      <img src={shot.src} width={1200} height={750} alt={shot.alt} />
      <button type="button" className={styles.close} aria-label="Close">
        <X className="icon" aria-hidden="true" />
      </button>
    </dialog>
  );
}
