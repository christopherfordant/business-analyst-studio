/**
 * Journey navigation. Before scrolling, announces the destination step ("journey:navigate") so the
 * header pill glides once, straight to it, instead of hopping through every section crossed on the way.
 */
const STEP_OF = {
  "section-overview": "section-overview",
  "section-casestudy": "section-overview",
  "section-atelier": "section-atelier",
  "section-pilotage": "section-pilotage",
  "section-detail": "section-detail",
};

export function announceNavigation(id) {
  const step = STEP_OF[id] || (document.getElementById(id)?.closest("[id^='section-']")?.id ?? null);
  if (step) window.dispatchEvent(new CustomEvent("journey:navigate", { detail: STEP_OF[step] || step }));
}

/** Scrolls to a section, leaving room for the sticky header (html scroll-padding-top). */
export function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  announceNavigation(id);
  const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - pad), behavior: reduce ? "auto" : "smooth" });
}
