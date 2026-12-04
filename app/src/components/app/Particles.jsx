import React, { useEffect, useRef } from "react";

/**
 * React Bits "Particles", re-implemented in Canvas 2D (no dependency): drifting points in the atelier colours,
 * linked when close, shifted in depth by the pointer. Runs only while visible and the tab is shown;
 * with reduced motion it draws one still frame.
 */
export function Particles({ density = 0.00007, linkDistance = 120 }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(1.5, window.devicePixelRatio || 1);
    const COLORS = ["#6DDCCF", "#8EE6DB", "#E8CF9F", "#8BA2C1"];
    let w = 0, h = 0, points = [], frame = 0, visible = true;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const seed = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.max(24, Math.min(110, Math.round(w * h * density)));
      points = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.12, vy: -0.05 - Math.random() * 0.18,
        r: 0.6 + Math.random() * 1.6, z: 0.3 + Math.random() * 0.7,
        c: COLORS[(Math.random() * COLORS.length) | 0], a: 0.25 + Math.random() * 0.55,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;
      const pos = points.map(p => [p.x + pointer.x * 18 * p.z, p.y + pointer.y * 12 * p.z]);
      ctx.lineWidth = 0.6;
      for (let i = 0; i < pos.length; i++) {
        for (let j = i + 1; j < pos.length; j++) {
          const dx = pos[i][0] - pos[j][0], dy = pos[i][1] - pos[j][1];
          const d = Math.hypot(dx, dy);
          if (d < linkDistance) {
            ctx.strokeStyle = `rgba(109,220,207,${(1 - d / linkDistance) * 0.16})`;
            ctx.beginPath(); ctx.moveTo(pos[i][0], pos[i][1]); ctx.lineTo(pos[j][0], pos[j][1]); ctx.stroke();
          }
        }
      }
      points.forEach((p, i) => {
        ctx.globalAlpha = p.a;
        ctx.fillStyle = p.c;
        ctx.beginPath(); ctx.arc(pos[i][0], pos[i][1], p.r, 0, Math.PI * 2); ctx.fill();
      });
      ctx.globalAlpha = 1;
    };

    const step = () => {
      frame = 0;
      points.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x < -10) p.x = w + 10; else if (p.x > w + 10) p.x = -10;
      });
      draw();
      if (visible && !document.hidden) frame = requestAnimationFrame(step);
    };
    const start = () => { if (!calm && !frame && visible && !document.hidden) frame = requestAnimationFrame(step); };
    const stop = () => { cancelAnimationFrame(frame); frame = 0; };

    seed(); draw(); start();
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop(); });
    io.observe(canvas);
    const ro = new ResizeObserver(() => { seed(); draw(); });
    ro.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    const onMove = e => {
      if (e.pointerType !== "mouse") return;
      pointer.tx = e.clientX / innerWidth - 0.5;
      pointer.ty = e.clientY / innerHeight - 0.5;
    };
    document.addEventListener("visibilitychange", onVis);
    addEventListener("pointermove", onMove, { passive: true });
    return () => { stop(); io.disconnect(); ro.disconnect(); document.removeEventListener("visibilitychange", onVis); removeEventListener("pointermove", onMove); };
  }, [density, linkDistance]);

  return <canvas ref={ref} className="particles" aria-hidden="true" />;
}
