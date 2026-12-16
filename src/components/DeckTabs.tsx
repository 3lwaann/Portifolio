import { DECK, setDeck, useDeck } from "../deck";
import { sections } from "../content/nav";
import styles from "./DeckTabs.module.css";

/** Phones: a glass switch under the hero that picks Career, Credentials or Projects. */
export function DeckTabs() {
  const deck = useDeck();
  return (
    <div className={`band-dark ${styles.wrap}`}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.tabs} role="group" aria-label="Choose a section">
          {DECK.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={deck === id ? "true" : undefined}
              onClick={() => setDeck(id)}
            >
              {sections.find((s) => s.id === id)?.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
