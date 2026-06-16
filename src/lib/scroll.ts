const HEADER_OFFSET = 72;

/** Smoothly scrolls to a `#hash` target, accounting for the sticky header height. */
export function scrollToHash(hash: string) {
  if (typeof window === "undefined") return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior: ScrollBehavior = reduced ? "auto" : "smooth";

  if (!hash || hash === "#top") {
    window.scrollTo({ top: 0, behavior });
    return;
  }
  const el = document.querySelector(hash);
  if (el) {
    const y = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
    window.scrollTo({ top: y, behavior });
  }
}
