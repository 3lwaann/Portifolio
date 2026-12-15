import { sections } from "../../content/nav";
import styles from "./TabBar.module.css";

/**
 * The phone's section bar: four flat tabs under a rule. The current tab
 * carries a 2px line that fades in; nothing floats, blurs or wobbles.
 */
export function TabBar({ current }: { current: string | null }) {
  return (
    <nav className={`band-dark ${styles.bar}`} aria-label="Sections">
      <ul>
        {sections.map(({ id, label, Icon }) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={current === id ? "true" : undefined}>
              <Icon className="icon" aria-hidden="true" />
              <span>{label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
