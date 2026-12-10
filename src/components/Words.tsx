import type { CSSProperties } from "react";

/**
 * Splits a heading into word spans so CSS can reveal them one after another
 * (see `.word` in base.css). Each word slides up from behind a mask at full
 * colour, so contrast is never reduced mid-animation. Plain markup: it reads
 * normally to screen readers and shows in full without JavaScript.
 */
export function Words({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <span key={`${w}-${i}`}>
          <span className="word-mask">
            <span className="word" style={{ "--w": i } as CSSProperties}>
              {w}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </>
  );
}
