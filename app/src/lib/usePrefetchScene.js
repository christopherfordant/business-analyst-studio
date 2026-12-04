import { useEffect } from "react";

// The 3D scene (three.js, about 230 kB compressed) is a separate chunk loaded only by the atelier.
// Start downloading it as soon as the visitor shows intent (pointer over, focus or touch on a link to
// the atelier), so the first visit does not wait on the network. Downloaded once; nothing runs early.
let started = false;
export const prefetchScene = () => {
  if (started) return;
  started = true;
  import("@/components/visuals/SceneViewport.jsx");
  import("@/components/visuals/sceneFactory.js");
};

export function usePrefetchScene() {
  useEffect(() => {
    const onIntent = e => { if (e.target.closest?.('a[href*="atelier"]')) prefetchScene(); };
    const events = ["pointerover", "focusin", "touchstart"];
    events.forEach(t => document.addEventListener(t, onIntent, { passive: true }));
    return () => events.forEach(t => document.removeEventListener(t, onIntent));
  }, []);
}
