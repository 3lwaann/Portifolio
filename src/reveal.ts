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

  window.setTimeout(showAll, 2500);
}
