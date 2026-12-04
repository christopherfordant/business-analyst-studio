import React, { useEffect, useRef, useState } from "react";
import { ISOMETRIC_LAYERS } from "@/data/caseStudyData";

/*
 * Four-layer map of what the project touches (DEC-036). Motion thesis:
 * - focal moment: the stack opens into an exploded view the first time it enters the viewport;
 * - relationship: flows rise between the selected layer and its neighbours (process → decision);
 * - feedback: the selected layer lifts and lights up; arrow keys move the selection.
 * Reduced motion: no spatial movement, selection by light and colour only. Flows stop off screen.
 */

// What each slab carries, drawn as modules on its top face and listed in the inspector.
const PARTS = {
  processus: ["Réception", "Vérification", "Instruction", "Décision", "Information"],
  systemes: ["Core SI", "GED", "Notifications", "Connecteurs"],
  donnees: ["Contrats", "Historique", "Typologie"],
  decision: ["Seuil 1 500 €", "Décision humaine", "Journal"],
};
const SHORT = { processus: "Processus", systemes: "Systèmes", donnees: "Données", decision: "Décision" };

const HW = 128;          // half width of a slab top face
const HH = 64;           // half height (2:1 isometric)
const T = 14;            // slab thickness
const BASE = 338;        // y of the bottom slab centre
const OPEN = 84;         // spacing once exploded
const CLOSED = 30;       // spacing of the closed stack
const CX = 168;
const FLOW_DX = [-64, 64]; // flow lines, left and right of the centre

// Bottom to top, so upper slabs are painted over lower ones.
const STACK = [...ISOMETRIC_LAYERS].sort((a, b) => a.layerNumber - b.layerNumber);

function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const c = [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.round(f < 1 ? v * f : v + (255 - v) * (f - 1)));
  return `#${c.map(v => v.toString(16).padStart(2, "0")).join("")}`;
}

const rhombus = (hw, hh, y = 0) => `0,${y - hh} ${hw},${y} 0,${y + hh} ${-hw},${y}`;

function Module({ x, y, color, i }) {
  const s = 15, h = 9;
  return (
    <g className="iso-module" transform={`translate(${x} ${y})`} style={{ "--i": i }}>
      <polygon points={`${-s},${0} 0,${s / 2} 0,${s / 2 + h} ${-s},${h}`} fill={shade(color, 0.55)} />
      <polygon points={`0,${s / 2} ${s},0 ${s},${h} 0,${s / 2 + h}`} fill={shade(color, 0.4)} />
      <polygon points={`0,${-s / 2} ${s},0 0,${s / 2} ${-s},0`} fill={shade(color, 1.25)} />
    </g>
  );
}

function Slab({ layer, index, selected, flowing, open, onSelect }) {
  const lift = selected ? -10 : 0;
  const y = BASE - index * (open ? OPEN : CLOSED) + lift;
  const parts = PARTS[layer.id];
  const top = layer.color;
  const step = parts.length > 4 ? 20 : 24;
  const hhAt = dx => HH * (1 - Math.abs(dx) / HW);
  return (
    <g
      className={`iso-slab${selected ? " is-selected" : ""}${flowing ? " is-flowing" : ""}`}
      style={{ transform: `translateY(${y}px)`, "--d": `${index * 70}ms` }}
      onClick={() => onSelect(layer.id)}
    >
      {index > 0 && FLOW_DX.map(dx => (
        <g key={dx} className="iso-flow" aria-hidden="true">
          <line x1={CX + dx} x2={CX + dx} y1={hhAt(dx) + T} y2={OPEN} />
          <ellipse cx={CX + dx} cy={OPEN} rx="4" ry="2" />
        </g>
      ))}
      <g transform={`translate(${CX} 0)`}>
        <polygon className="iso-side" points={`${-HW},0 0,${HH} 0,${HH + T} ${-HW},${T}`} fill={shade(top, 0.5)} />
        <polygon className="iso-side" points={`0,${HH} ${HW},0 ${HW},${T} 0,${HH + T}`} fill={shade(top, 0.36)} />
        <clipPath id={`iso-clip-${layer.id}`}><polygon points={rhombus(HW, HH)} /></clipPath>
        <polygon className="iso-top" points={rhombus(HW, HH)} fill={top} />
        <g clipPath={`url(#iso-clip-${layer.id})`} className="iso-grid">
          {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map(k => (
            <g key={k}>
              <line x1={-HW + k * 32} y1={-HH - 64} x2={HW + k * 32} y2={HH + 64} />
              <line x1={-HW + k * 32} y1={HH + 64} x2={HW + k * 32} y2={-HH - 64} />
            </g>
          ))}
        </g>
        <polygon className="iso-rim" points={rhombus(HW, HH)} />
        {parts.map((p, i) => {
          const t = i - (parts.length - 1) / 2;
          return <Module key={p} x={t * step} y={t * step / 2 - 2} color={top} i={i} />;
        })}
        <g className="iso-label" aria-hidden="true">
          <line x1={HW + 4} y1="0" x2={HW + 22} y2="0" />
          <text x={HW + 28} y="-2" className="iso-label-name">{SHORT[layer.id]}</text>
          <text x={HW + 28} y="13" className="iso-label-tag">{layer.tag}</text>
        </g>
      </g>
    </g>
  );
}

export function IsometricDiagram() {
  const [activeLayerId, setActiveLayerId] = useState("decision");
  const [open, setOpen] = useState(() => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches);
  const stage = useRef(null);
  const list = useRef(null);
  const activeLayer = ISOMETRIC_LAYERS.find(l => l.id === activeLayerId) || ISOMETRIC_LAYERS[0];

  // Opens once on first sight; the flows run only while the map is on screen.
  useEffect(() => {
    const el = stage.current;
    if (!el || typeof IntersectionObserver === "undefined") { setOpen(true); return undefined; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setOpen(true);
      el.dataset.live = e.isIntersecting ? "true" : "false";
    }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const order = [...ISOMETRIC_LAYERS].sort((a, b) => b.layerNumber - a.layerNumber);
  const onKey = e => {
    if (!["ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    const i = order.findIndex(l => l.id === activeLayerId);
    const next = e.key === "Home" ? 0 : e.key === "End" ? order.length - 1
      : (i + (e.key === "ArrowDown" ? 1 : -1) + order.length) % order.length;
    setActiveLayerId(order[next].id);
    list.current?.querySelectorAll("button")[next]?.focus();
  };

  const selectedIndex = STACK.findIndex(l => l.id === activeLayerId);

  return (
    <div data-testid="isometric-diagram-container" className="iso">
      <div ref={stage} className="iso-stage" data-open={open ? "true" : "false"} data-live="false">
        <svg viewBox="0 0 520 430" className="iso-svg" role="img"
          aria-label={`Carte en quatre couches, de bas en haut : processus, systèmes, données, décision. Couche mise en avant : ${activeLayer.name}.`}>
          {STACK.map((layer, index) => (
            <Slab key={layer.id} layer={layer} index={index} open={open}
              selected={layer.id === activeLayerId} onSelect={setActiveLayerId}
              flowing={index === selectedIndex || index - 1 === selectedIndex} />
          ))}
        </svg>
      </div>

      <div className="iso-inspector">
        <div ref={list} className="iso-list" role="radiogroup" aria-label="Couche à examiner" onKeyDown={onKey}>
          {order.map(layer => {
            const on = layer.id === activeLayerId;
            return (
              <button key={layer.id} type="button" role="radio" aria-checked={on} tabIndex={on ? 0 : -1}
                onClick={() => setActiveLayerId(layer.id)} className={`iso-option focus-ring${on ? " is-on" : ""}`}
                style={{ "--layer": layer.color }}>
                <span className="iso-option-swatch" aria-hidden="true" />
                <span className="iso-option-name">{layer.name}</span>
                <span className="iso-option-tag">{layer.tag}</span>
              </button>
            );
          })}
        </div>
        <div className="iso-detail" aria-live="polite">
          <h3 className="iso-detail-title">{activeLayer.name}</h3>
          <p className="iso-detail-text">{activeLayer.description}</p>
          <ul className="iso-parts" aria-label="Composants de la couche">
            {PARTS[activeLayer.id].map(p => <li key={p}>{p}</li>)}
          </ul>
          <ul className="iso-points">
            {activeLayer.keyPoints.map(pt => <li key={pt}>{pt}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}
