import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { skillDomains } from "../../content/skills";
import styles from "./SkillMap.module.css";

/**
 * Phones: the seven areas as colour-marked buttons, one area's skills shown
 * underneath at a time. Every panel shares one cell, so the box keeps the
 * height of the fullest area and nothing below jumps when you switch.
 */
export function SkillTabs() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const last = skillDomains.length - 1;

  const select = (i: number) => {
    setActive(i);
    tabs.current[i]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const next: Record<string, number> = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowDown: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      ArrowUp: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    };
    const target = next[e.key];
    if (target !== undefined) {
      e.preventDefault();
      select(target);
    }
  };

  return (
    <div className={styles.tabs}>
      <div className={styles.tabList} role="tablist" aria-label="Skill areas" onKeyDown={onKeyDown}>
        {skillDomains.map((d, i) => (
          <button
            key={d.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`skill-tab-${d.id}`}
            aria-selected={i === active}
            aria-controls={`skill-panel-${d.id}`}
            tabIndex={i === active ? 0 : -1}
            className={styles.tab}
            style={{ "--c": d.color } as CSSProperties}
            onClick={() => select(i)}
          >
            <span className={styles.diamond} aria-hidden="true" />
            {d.label}
          </button>
        ))}
      </div>

      <div className={styles.tabPanels}>
        {skillDomains.map((d, i) => (
          <div
            key={d.id}
            id={`skill-panel-${d.id}`}
            role="tabpanel"
            aria-labelledby={`skill-tab-${d.id}`}
            className={styles.tabPanel}
            data-active={i === active || undefined}
            inert={i !== active}
            style={{ "--c": d.color } as CSSProperties}
          >
            <ul className={styles.chips}>
              {d.items.map((item) => (
                <li key={item} className={styles.chip}>
                  <span className={styles.dot} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
