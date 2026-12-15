import type { CSSProperties } from "react";

/**
 * Text that arrives piece by piece as it scrolls into view: each letter (or
 * word) rises out of a mask, offset by its index. The real text stays in the
 * page for screen readers; the pieces are hidden from them. Motion rules live
 * in base.css (.split), transform only, off for reduced motion.
 */
export function Split({ text, by = "letter" }: { text: string; by?: "letter" | "word" }) {
  const parts = by === "word" ? text.split(" ") : [...text];
  return (
    <>
      <span className="visually-hidden">{text}</span>
      <span className="split" aria-hidden="true">
        {parts.map((p, i) => (
          <span key={i}>
            <span className="ch" style={{ "--i": i } as CSSProperties}>
              {p === " " ? "\u00a0" : p}
            </span>
            {by === "word" && i < parts.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </>
  );
}
