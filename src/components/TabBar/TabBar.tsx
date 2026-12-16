import { sections } from "../../content/nav";
import { isDeck, setDeck } from "../../deck";
import styles from "./TabBar.module.css";

/**
 * The phone's section bar: a floating frosted-glass capsule. A lighter
 * capsule slides under the current tab (transform only).
 */
export function TabBar({ current }: { current: string | null }) {
  const at = sections.findIndex((s) => s.id === current);
  return (
    <nav className={`band-dark ${styles.bar}`} aria-label="Sections" style={{ "--at": Math.max(at, 0) } as React.CSSProperties}>
      <ul data-on={at >= 0 || undefined}>
        {sections.map(({ id, label, Icon }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={current === id ? "true" : undefined}
              onClick={() => isDeck(id) && setDeck(id)}
            >
              <Icon className="icon" aria-hidden="true" />
              <span>{label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
