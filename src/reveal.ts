/**
 * Plays the one entrance animation (see [data-reveal] in base.css) as each
 * element scrolls into view. Content is visible by default; this only adds
 * motion once the page is hydrated, and a safety timeout shows everything
 * if an observer never fires (for example in a background tab).
 */
export function startReveal(): void {
  const root = document.documentElement;
  const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
  const showAll = () => items.forEach((el) => el.classList.add("is-in"));

  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    showAll();
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: "0px 0px -8% 0px" },
  );

  // Anything already on screen is shown immediately, without animating.
  const vh = window.innerHeight;
  for (const el of items) {
    if (el.getBoundingClientRect().top < vh) el.classList.add("is-in");
    else io.observe(el);
  }
  root.classList.add("js");

  // Content mounted later (switching the Skill map to Grid, or a layout swap
  // when the window is resized) was not in the first list, so it would stay
  // hidden. Show it straight away, one frame later so its entrance still plays.
  new MutationObserver((records) => {
    for (const record of records) {
      record.addedNodes.forEach((node) => {
        if (!(node instanceof HTMLElement)) return;
        const fresh = node.matches("[data-reveal]") ? [node] : [];
        fresh.push(...node.querySelectorAll<HTMLElement>("[data-reveal]"));
        fresh.forEach((el) => {
          if (el.classList.contains("is-in")) return;
          requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("is-in")));
        });
      });
    }
  }).observe(document.body, { childList: true, subtree: true });

  window.setTimeout(showAll, 2500);
}
