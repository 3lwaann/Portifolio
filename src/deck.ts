import { useEffect, useState } from "react";

/** On phones only one of these three sections shows at a time (see base.css). */
export const DECK = ["career", "credentials", "projects"] as const;
export type DeckId = (typeof DECK)[number];

const EVENT = "deck-change";
export const isDeck = (id: string): id is DeckId => (DECK as readonly string[]).includes(id);

export function setDeck(id: DeckId) {
  document.documentElement.dataset.deck = id;
  window.dispatchEvent(new Event(EVENT));
}

/** The visible section, following the tab bar, the pills and #hash links. */
export function useDeck(): DeckId {
  const [deck, set] = useState<DeckId>("career");
  useEffect(() => {
    const read = () => {
      const d = document.documentElement.dataset.deck ?? "career";
      set(isDeck(d) ? d : "career");
    };
    const fromHash = () => {
      const h = location.hash.slice(1);
      if (isDeck(h)) setDeck(h);
    };
    fromHash();
    read();
    window.addEventListener(EVENT, read);
    window.addEventListener("hashchange", fromHash);
    return () => {
      window.removeEventListener(EVENT, read);
      window.removeEventListener("hashchange", fromHash);
    };
  }, []);
  return deck;
}
