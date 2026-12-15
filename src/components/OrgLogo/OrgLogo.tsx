import { useState, type CSSProperties } from "react";
import styles from "./OrgLogo.module.css";

export interface LogoSpec {
  src: string;
  width: number;
  height: number;
  /** A white mark that needs a dark tile. */
  dark?: boolean;
}

/**
 * One logo treatment for the whole site (2026-12-15): a square tile with a
 * hairline, the mark sized optically (wide wordmarks fill more width,
 * square marks less, so all read at one weight), greyscale at rest on
 * light tiles, and the monogram if there is no image or it fails to load.
 */
export function OrgLogo({
  logo,
  monogram,
  size = 40,
  className,
}: {
  logo?: LogoSpec;
  monogram: string;
  size?: number;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const wide = logo ? logo.width / logo.height > 1.4 : false;
  const show = logo && !failed;

  return (
    <span
      className={`${styles.tile} ${className ?? ""}`}
      data-dark={(show && logo.dark) || undefined}
      data-wide={wide || undefined}
      style={{ "--size": `${size}px` } as CSSProperties}
      aria-hidden="true"
    >
      {show ? (
        <img
          src={logo.src}
          width={logo.width}
          height={logo.height}
          alt=""
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className={styles.mono}>{monogram}</span>
      )}
    </span>
  );
}
