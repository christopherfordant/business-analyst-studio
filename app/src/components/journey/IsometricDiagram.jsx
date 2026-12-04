import React, { useEffect, useRef, useState } from "react";
import { ISOMETRIC_LAYERS } from "@/data/caseStudyData";

/*
 * Four-layer map of what the project touches (DEC-036, material redesign DEC-039).
 * Thick isometric blocks in a glossy material (lit faces, specular edge, sheen, fine grain, contact shadows),
 * stacked on a plinth and capped by a gold summit; each layer has a chevron tab with its number and name.
 * Motion: the stack assembles once when it first enters the viewport; the selected block slides forward like a
 * drawer and a light sweeps its top face once. Reduced motion: assembled, no movement, selection by light only.
 */

// What each layer carries, listed in the inspector.
const PARTS = {
  processus: ["Réception", "Vérification", "Instruction", "Décision", "Information"],
  systemes: ["Core SI", "GED", "Notifications", "Connecteurs"],
  donnees: ["Contrats", "Historique", "Typologie"],
  decision: ["Seuil 1 500 €", "Décision humaine", "Journal"],
};
const SHORT = { processus: "Processus", systemes: "Systèmes", donnees: "Données", decision: "Décision" };

// Block material per layer, from the atelier palette (VISUAL_CONTRACT §2), a touch richer for the glossy faces.
const MATERIAL = {
  decision: { top: "#F1D9A6", base: "#D9B676", deep: "#8E6E3A" },
  donnees: { top: "#7FE6D9", base: "#3FBFB1", deep: "#1C6E67" },
  systemes: { top: "#A9BEDB", base: "#7590B8", deep: "#3A4E6E" },
  processus: { top: "#5FA6AE", base: "#33808A", deep: "#17434A" },
};

const CX = 170;          // stack axis
const HW = 104;          // half width of a top face
const HH = 52;           // half height (2:1 isometric)
const T = 50;            // block thickness
const GAP = 9;           // gap between blocks
const BASE = 300;        // y of the bottom block's top-face centre
const TAB_X = CX + HW;   // tabs start at the right corner of the blocks
const TAB_END = 548;

// Bottom to top, so upper blocks are painted over lower ones.
const STACK = [...ISOMETRIC_LAYERS].sort((a, b) => a.layerNumber - b.layerNumber);
const yOf = i => BASE - i * (T + GAP);
const pts = list => list.map(p => p.join(",")).join(" ");

function Block({ layer, index, selected, onSelect }) {
  const m = MATERIAL[layer.id];
  const y = yOf(index);
  const top = [[CX, y - HH], [CX + HW, y], [CX, y + HH], [CX - HW, y]];
  const left = [[CX - HW, y], [CX, y + HH], [CX, y + HH + T], [CX - HW, y + T]];
  const right = [[CX, y + HH], [CX + HW, y], [CX + HW, y + T], [CX, y + HH + T]];
  const id = layer.id;
  return (
    <g className="stk-enter" style={{ "--i": index }}>
      <g className={`stk-block${selected ? " is-selected" : ""}`} onClick={() => onSelect(id)}>
        <defs>
          <linearGradient id={`stk-top-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={m.top} /><stop offset="1" stopColor={m.base} />
          </linearGradient>
          <linearGradient id={`stk-left-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={m.base} /><stop offset="1" stopColor={m.deep} />
          </linearGradient>
          <linearGradient id={`stk-right-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={m.base} stopOpacity=".92" /><stop offset="1" stopColor={m.deep} />
          </linearGradient>
          <clipPath id={`stk-clip-${id}`}><polygon points={pts(top)} /></clipPath>
        </defs>
        <polygon points={pts(left)} fill={`url(#stk-left-${id})`} />
        <polygon points={pts(right)} fill={`url(#stk-right-${id})`} />
        <polygon points={pts(right)} fill="#000" opacity=".22" />
        {/* Glossy sheen across the left face, as on moulded plastic. */}
        <polygon points={pts(left)} fill="url(#stk-sheen)" />
        <polygon points={pts(top)} fill={`url(#stk-top-${id})`} className="stk-top" />
        {/* Contact shadow of the block above, visible in the gap. */}
        {index < STACK.length - 1 && <polygon points={pts(top)} fill="url(#stk-ao)" />}
        {/* Fine grain over the three faces. */}
        <polygon points={pts([...top.slice(0, 1), top[1], right[2], right[3], left[3], top[3]])} fill="#fff" filter="url(#stk-grain)" opacity=".5" />
        {/* Edges: specular on the lit front edges, a hairline on the front corner. */}
        <polygon points={pts(top.map(([x, yy]) => [CX + (x - CX) * 0.88, y + (yy - y) * 0.88]))} className="stk-bevel" />
        <polyline points={pts([top[3], top[2], top[1]])} className="stk-edge" />
        <polyline points={pts([top[3], top[0], top[1]])} className="stk-edge is-back" />
        <line x1={CX} y1={y + HH} x2={CX} y2={y + HH + T} className="stk-corner" />
        {selected && (
          <g clipPath={`url(#stk-clip-${id})`} className="stk-sweep" key={`sweep-${id}`}>
            <rect x={CX - HW - 120} y={y - HH} width="70" height={HH * 2} fill="url(#stk-light)" />
          </g>
        )}
      </g>
    </g>
  );
}

function Tab({ layer, index, selected, onSelect }) {
  const m = MATERIAL[layer.id];
  const y = yOf(index);
  const notch = TAB_END - 62;
  const band = [[TAB_X, y], [notch, y], [notch + 20, y + T / 2], [notch, y + T], [TAB_X, y + T]];
  const arrow = [[notch + 8, y], [TAB_END, y], [TAB_END, y + T], [notch + 8, y + T], [notch + 28, y + T / 2]];
  return (
    <g className={`stk-tab${selected ? " is-selected" : ""}`} onClick={() => onSelect(layer.id)} style={{ "--c": m.top }}>
      <polygon points={pts(band)} fill={`url(#stk-band-${layer.id})`} />
      <polygon points={pts(band)} fill="#fff" filter="url(#stk-grain)" opacity=".35" />
      <polygon points={pts(arrow)} fill={m.top} className="stk-arrow" />
      <line x1={TAB_X} y1={y + 0.5} x2={notch} y2={y + 0.5} className="stk-tab-edge" />
      <text x={TAB_X + 16} y={y + T / 2 + 14} className="stk-num">0{layer.layerNumber}</text>
      <text x={TAB_X + 84} y={y + T / 2 - 2} className="stk-name">{SHORT[layer.id]}</text>
      <text x={TAB_X + 84} y={y + T / 2 + 14} className="stk-tag">{layer.tag}</text>
      <path d={`M${TAB_END - 26},${y + T / 2 - 6} l8,6 l-8,6`} className="stk-chevron" />
      <defs>
        <linearGradient id={`stk-band-${layer.id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={m.deep} /><stop offset="1" stopColor={m.base} />
        </linearGradient>
      </defs>
    </g>
  );
}

export function IsometricDiagram() {
  const [activeLayerId, setActiveLayerId] = useState("decision");
  const [open, setOpen] = useState(() => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches);
  const stage = useRef(null);
  const list = useRef(null);
  const activeLayer = ISOMETRIC_LAYERS.find(l => l.id === activeLayerId) || ISOMETRIC_LAYERS[0];

  // Assembles once on first sight.
  useEffect(() => {
    const el = stage.current;
    if (!el || typeof IntersectionObserver === "undefined") { setOpen(true); return undefined; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOpen(true); io.disconnect(); } }, { threshold: 0.25 });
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

  const capY = yOf(STACK.length - 1) - HH;  // top vertex of the top block
  const plinthY = BASE + HH + T + 4;

  return (
    <div data-testid="isometric-diagram-container" className="iso">
      <div ref={stage} className="iso-stage" data-open={open ? "true" : "false"}>
        <svg viewBox="0 0 560 480" className="iso-svg" role="img"
          aria-label={`Pile de quatre couches, de bas en haut : processus, systèmes, données, décision. Couche mise en avant : ${activeLayer.name}.`}>
          <defs>
            <linearGradient id="stk-sheen" x1="0" y1="0" x2="1" y2="1">
              <stop offset=".15" stopColor="#fff" stopOpacity="0" /><stop offset=".42" stopColor="#fff" stopOpacity=".22" />
              <stop offset=".55" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="stk-ao" cx=".5" cy=".5" r=".5">
              <stop offset=".55" stopColor="#000" stopOpacity=".55" /><stop offset="1" stopColor="#000" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="stk-light" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" stopOpacity=".55" /><stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="stk-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#FFF0CC" /><stop offset=".5" stopColor="#E8CF9F" /><stop offset="1" stopColor="#A9854A" />
            </linearGradient>
            <radialGradient id="stk-plinth" cx=".45" cy=".35" r=".75">
              <stop offset="0" stopColor="#2A4258" /><stop offset="1" stopColor="#0F1C2A" />
            </radialGradient>
            <radialGradient id="stk-floor" cx=".5" cy=".5" r=".5">
              <stop offset="0" stopColor="#6DDCCF" stopOpacity=".22" /><stop offset="1" stopColor="#6DDCCF" stopOpacity="0" />
            </radialGradient>
            <filter id="stk-grain" x="0" y="0" width="100%" height="100%">
              <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="7" />
              <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .09 0" />
              <feComposite in2="SourceGraphic" operator="in" />
            </filter>
          </defs>

          {/* Plinth: a glossy disc under the stack, with a soft teal floor light. */}
          <ellipse cx={CX} cy={plinthY + 26} rx="210" ry="62" fill="url(#stk-floor)" />
          <ellipse cx={CX} cy={plinthY + 12} rx="150" ry="56" fill="#091019" />
          <ellipse cx={CX} cy={plinthY} rx="150" ry="56" fill="url(#stk-plinth)" />
          <ellipse cx={CX} cy={plinthY} rx="150" ry="56" fill="none" className="stk-plinth-rim" />

          {STACK.map((layer, index) => (
            <Block key={layer.id} layer={layer} index={index} selected={layer.id === activeLayerId} onSelect={setActiveLayerId} />
          ))}

          {/* Gold summit on the decision block: the outcome of the stack. */}
          <g className="stk-enter stk-cap" style={{ "--i": STACK.length }} aria-hidden="true">
            <polygon points={pts([[CX - 40, capY + HH - 4], [CX, capY + HH + 16], [CX, capY - 6]])} fill="url(#stk-gold)" />
            <polygon points={pts([[CX, capY + HH + 16], [CX + 40, capY + HH - 4], [CX, capY - 6]])} fill="#A9854A" />
            <line x1={CX} y1={capY - 6} x2={CX} y2={capY + HH + 16} className="stk-cap-edge" />
          </g>

          {STACK.map((layer, index) => (
            <g key={layer.id} className="stk-enter" style={{ "--i": index }}>
              <Tab layer={layer} index={index} selected={layer.id === activeLayerId} onSelect={setActiveLayerId} />
            </g>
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
