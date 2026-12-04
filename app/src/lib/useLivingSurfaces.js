import { useEffect } from "react";

// Cards that light up under the cursor (spotlight) and controls that lean towards it (magnet).
export const SPOT = ".doc-link, .pilot-chart, .approach-card, .reco-card, .pilot-verdict, .footer-terminal";
export const MAGNET = '[data-testid="hero-cta-explore-case"], [data-testid="hero-cta-manipulate-scenario"], .reco-cta, .footer-top';

/** One delegated pointer listener for the whole page; off for touch and for reduced motion. */
export function useLivingSurfaces() {
  useEffect(() => {
    const fine = matchMedia("(pointer: fine)");
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    let magnet = null;
    const release = () => { if (magnet) { magnet.style.removeProperty("translate"); magnet = null; } };
    const onMove = e => {
      if (!fine.matches || calm.matches) return;
      const card = e.target.closest?.(SPOT);
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--sx", `${e.clientX - r.left}px`);
        card.style.setProperty("--sy", `${e.clientY - r.top}px`);
      }
      const m = e.target.closest?.(MAGNET);
      if (m !== magnet) release();
      if (m) {
        const r = m.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
        const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        m.style.translate = `${(dx * 10).toFixed(1)}px ${(dy * 8).toFixed(1)}px`;
        magnet = m;
      }
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", release);
    return () => { document.removeEventListener("pointermove", onMove); document.removeEventListener("pointerleave", release); };
  }, []);
}
