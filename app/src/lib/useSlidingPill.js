import { useLayoutEffect } from "react";

const ACTIVE = '[aria-current="true"],[aria-pressed="true"]';

/**
 * Moves a single highlight ("pill") behind the active option of a tab-like group.
 * The container gets the `pill-track` class; the pill is its ::before, positioned by
 * the CSS variables set here, so only transform/size are animated (journey.css).
 */
export function useSlidingPill(ref, dep) {
  useLayoutEffect(() => {
    const track = ref.current;
    if (!track) return undefined;
    const place = () => {
      const el = track.querySelector(ACTIVE);
      if (!el || el.offsetParent === null) {
        // Hidden or absent active option: collapse the pill so a stale position cannot widen the page.
        ["--pill-w", "--pill-h"].forEach(v => track.style.setProperty(v, "0px"));
        track.style.setProperty("--pill-o", "0");
        return;
      }
      track.style.setProperty("--pill-x", `${el.offsetLeft}px`);
      track.style.setProperty("--pill-y", `${el.offsetTop}px`);
      track.style.setProperty("--pill-w", `${el.offsetWidth}px`);
      track.style.setProperty("--pill-h", `${el.offsetHeight}px`);
      track.style.setProperty("--pill-o", "1");
      if (!track.dataset.pillReady) requestAnimationFrame(() => { track.dataset.pillReady = "1"; });
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(track);
    [...track.children].forEach(c => ro.observe(c));
    document.fonts?.ready.then(place);
    return () => ro.disconnect();
  }, [ref, dep]);
}
