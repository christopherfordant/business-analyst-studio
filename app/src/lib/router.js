import { useEffect, useState } from "react";

/**
 * Landing page + application (DEC-036). Hash routes keep GitHub Pages static and leave the query string
 * to the atelier options (?towers=…, ?quality=…): "#/" home, "#/cas", "#/atelier", "#/pilotage", "#/detail".
 */
export const PAGES = [
  { route: "cas", id: "section-overview", num: "01", name: "Le cas", label: "1 · Le cas", hint: "Problème et processus" },
  { route: "atelier", id: "section-atelier", num: "02", name: "L'atelier", label: "2 · L'atelier", hint: "Simulateur 3D" },
  { route: "pilotage", id: "section-pilotage", num: "03", name: "Le pilotage", label: "3 · Le pilotage", hint: "Indicateurs et SQL" },
  { route: "detail", id: "section-detail", num: "04", name: "Le détail", label: "4 · Le détail", hint: "Options, BPMN, traçabilité" },
];

// Anchors used by links in the content, and the page that holds each of them.
const ANCHOR_PAGE = {
  "section-overview": "cas",
  "section-casestudy": "cas",
  "section-atelier": "atelier",
  "section-pilotage": "pilotage",
  "section-detail": "detail",
  "detail-bpmn": "detail",
};

let current = "home";
let pendingAnchor = null;

export const hrefOf = route => (route === "home" ? "#/" : `#/${route}`);

/** "home", a page route, { legacy, anchor } for an old "#section-…" link, or null for any other hash. */
function readHash(hash = location.hash) {
  if (!hash || hash === "#" || hash === "#/") return "home";
  if (hash.startsWith("#/")) {
    const route = hash.slice(2).replace(/\/$/, "");
    return PAGES.some(p => p.route === route) ? route : "home";
  }
  const anchor = hash.slice(1);
  return ANCHOR_PAGE[anchor] ? { legacy: ANCHOR_PAGE[anchor], anchor } : null;
}

function resolve(found) {
  if (found && typeof found === "object") {
    pendingAnchor = found.anchor;
    history.replaceState(null, "", hrefOf(found.legacy));
    return found.legacy;
  }
  return found;
}

function scrollToElement(el, behavior) {
  const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - pad), behavior });
}

const smooth = () => (matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");

/** Current route; re-renders on hash changes and lands at the top of a new page, or on the anchor asked for. */
export function useRoute() {
  const [route, setRoute] = useState(() => resolve(readHash()) ?? "home");
  useEffect(() => {
    const onHash = () => {
      const next = resolve(readHash());
      if (next !== null) setRoute(next);
    };
    addEventListener("hashchange", onHash);
    return () => removeEventListener("hashchange", onHash);
  }, []);
  useEffect(() => {
    current = route;
    const anchor = pendingAnchor;
    pendingAnchor = null;
    requestAnimationFrame(() => {
      const el = anchor && document.getElementById(anchor);
      if (el && !PAGES.some(p => p.id === anchor)) scrollToElement(el, "instant");
      else window.scrollTo({ top: 0, behavior: "instant" });
    });
  }, [route]);
  return route;
}

/** Goes to an anchor: on the current page it scrolls there, otherwise it opens the page that holds it. */
export function goTo(anchor) {
  const page = ANCHOR_PAGE[anchor];
  if (page && page !== current) {
    pendingAnchor = anchor;
    location.hash = hrefOf(page);
    return;
  }
  const el = document.getElementById(anchor);
  if (el) scrollToElement(el, smooth());
}
