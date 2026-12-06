import React, { useEffect, useMemo, useRef, useState } from "react";
import { ISOMETRIC_LAYERS } from "@/data/caseStudyData";
import { PILOT, generatePilotData } from "@/data/cases/sinistresPilote";
import { computePilotKpis } from "@/lib/pilotKpis";

/*
 * Four-layer map of what the project touches (DEC-036), drawn as a core sample (DEC-040):
 * a cylindrical core rises out of its borehole, cut into four strata with real textures:
 * stratified rock (processus), resin crossed by circuit traces (systèmes), faceted crystals (données),
 * a brushed gold crust (décision) with the computed decision planted on top as a flag.
 * Motion: the core rises out of the ground once, when it first enters the viewport; the selected stratum
 * slides out of the core. Reduced motion: no movement, selection by light only. No continuous loop.
 */

// What each layer carries, listed in the inspector.
const PARTS = {
  processus: ["Réception", "Vérification", "Instruction", "Décision", "Information"],
  systemes: ["Core SI", "GED", "Notifications", "Connecteurs"],
  donnees: ["Contrats", "Historique", "Typologie"],
  decision: ["Seuil 1 500 €", "Décision humaine", "Journal"],
};
const SHORT = { processus: "Processus", systemes: "Systèmes", donnees: "Données", decision: "Décision" };

const CX = 188;          // core axis
const RX = 110;          // core radius (horizontal)
const RY = 28;           // ellipse half height (view from slightly above)
const HOLE_Y = 414;      // borehole centre
// Strata from top to bottom: y of the top face and height of the body.
const STRATA = {
  decision: { y: 150, h: 30, base: "#C9A564", cut: "#F0D9A8", texture: "brushed" },
  donnees: { y: 188, h: 64, base: "#123A3C", cut: "#1D5C5A", texture: "crystal" },
  systemes: { y: 260, h: 62, base: "#1D2A3E", cut: "#2C3D57", texture: "circuit" },
  processus: { y: 330, h: 118, base: "#4A5550", cut: "#5B6B66", texture: "rock" },
};

const body = (y, h) => `M${CX - RX},${y} L${CX - RX},${y + h} A${RX} ${RY} 0 0 0 ${CX + RX},${y + h} L${CX + RX},${y} A${RX} ${RY} 0 0 1 ${CX - RX},${y} Z`;
const frontArc = y => `M${CX - RX},${y} A${RX} ${RY} 0 0 0 ${CX + RX},${y}`;

// Pebbles of the rock stratum, fixed so the drawing is stable.
const PEBBLES = [[-80, 34, 7, 4], [-38, 62, 5, 3], [12, 28, 9, 5], [58, 74, 6, 3.5], [86, 40, 5, 3], [-62, 92, 8, 4], [30, 98, 6, 3], [-8, 80, 4, 2.5], [70, 104, 7, 3.5], [-96, 64, 4, 2.5]];

function Stratum({ layer, selected, onSelect }) {
  const s = STRATA[layer.id];
  const { y, h } = s;
  return (
    <g className={`core-stratum${selected ? " is-selected" : ""}`} onClick={() => onSelect(layer.id)}>
      <path d={body(y, h)} fill={s.base} />
      {s.texture === "rock" && <>
        <path d={body(y, h)} fill="#fff" filter="url(#core-strata)" />
        <g clipPath={`url(#core-clip-${layer.id})`}>
          {PEBBLES.map(([dx, dy, rx, ry], i) => <ellipse key={i} cx={CX + dx} cy={y + dy} rx={rx} ry={ry} fill="#A9B3A8" opacity=".5" stroke="#1A2321" strokeOpacity=".5" />)}
        </g>
      </>}
      {s.texture === "circuit" && <path d={body(y, h)} fill="url(#core-pcb)" />}
      {s.texture === "crystal" && <path d={body(y, h)} fill="url(#core-crystal)" />}
      {s.texture === "brushed" && <path d={body(y, h)} fill="url(#core-gold)" />}
      <path d={body(y, h)} fill="#fff" filter="url(#core-grain)" />
      {/* Cylinder shading: dark flanks, a soft highlight left of centre. */}
      <path d={body(y, h)} fill="url(#core-cyl)" />
      {/* The cut face on top of the stratum. */}
      <ellipse cx={CX} cy={y} rx={RX} ry={RY} fill={s.cut} />
      <ellipse cx={CX} cy={y} rx={RX} ry={RY} fill="url(#core-cut)" />
      {s.texture === "brushed" && <ellipse cx={CX} cy={y} rx={RX} ry={RY} fill="url(#core-gold-top)" />}
      <path d={frontArc(y)} className="core-rim" />
      <clipPath id={`core-clip-${layer.id}`}><path d={body(y, h)} /></clipPath>
      {selected && (
        <g clipPath={`url(#core-clip-${layer.id})`} className="core-sweep" key={`sweep-${layer.id}`}>
          <rect x={CX - RX - 90} y={y - RY} width="60" height={h + RY * 2} fill="url(#core-light)" />
        </g>
      )}
    </g>
  );
}

function Label({ layer, selected, onSelect }) {
  const s = STRATA[layer.id];
  const yMid = s.y + s.h / 2 + (layer.id === "processus" ? -28 : 0);
  const x0 = CX + RX + 8, x1 = 338;
  return (
    <g className={`core-label${selected ? " is-selected" : ""}`} onClick={() => onSelect(layer.id)}>
      <line x1={x0} y1={yMid} x2={x1} y2={yMid} />
      <circle cx={x0} cy={yMid} r="2.5" />
      <text x={x1 + 10} y={yMid + 12} className="core-num">0{layer.layerNumber}</text>
      <text x={x1 + 64} y={yMid - 1} className="core-name">{SHORT[layer.id]}</text>
      <text x={x1 + 64} y={yMid + 14} className="core-tag">{layer.tag}</text>
    </g>
  );
}

export function IsometricDiagram() {
  const [activeLayerId, setActiveLayerId] = useState("decision");
  const [open, setOpen] = useState(() => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches);
  const stage = useRef(null);
  const list = useRef(null);
  const verdict = useMemo(() => computePilotKpis(generatePilotData(), PILOT).verdictShort, []);
  const activeLayer = ISOMETRIC_LAYERS.find(l => l.id === activeLayerId) || ISOMETRIC_LAYERS[0];

  // The core rises once, on first sight.
  useEffect(() => {
    const el = stage.current;
    if (!el || typeof IntersectionObserver === "undefined") { setOpen(true); return undefined; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOpen(true); io.disconnect(); } }, { threshold: 0.3 });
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

  // Bottom to top, so each stratum is painted over the one below.
  const bottomUp = [...order].reverse();
  const flagY = STRATA.decision.y;

  return (
    <div data-testid="isometric-diagram-container" className="iso">
      <div ref={stage} className="iso-stage" data-open={open ? "true" : "false"}>
        <svg viewBox="0 0 560 500" className="iso-svg" role="img"
          aria-label={`Carotte en quatre strates, de bas en haut : processus, systèmes, données, décision (${verdict}). Strate mise en avant : ${activeLayer.name}.`}>
          <defs>
            <linearGradient id="core-cyl" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#000" stopOpacity=".62" /><stop offset=".22" stopColor="#000" stopOpacity=".1" />
              <stop offset=".34" stopColor="#fff" stopOpacity=".16" /><stop offset=".46" stopColor="#fff" stopOpacity="0" />
              <stop offset=".8" stopColor="#000" stopOpacity=".3" /><stop offset="1" stopColor="#000" stopOpacity=".7" />
            </linearGradient>
            <radialGradient id="core-cut" cx=".42" cy=".4" r=".7">
              <stop offset="0" stopColor="#fff" stopOpacity=".18" /><stop offset="1" stopColor="#000" stopOpacity=".25" />
            </radialGradient>
            <linearGradient id="core-gold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#F3DCA8" /><stop offset=".5" stopColor="#D2AE6A" /><stop offset="1" stopColor="#8E6C36" />
            </linearGradient>
            <radialGradient id="core-gold-top" cx=".4" cy=".35" r=".8">
              <stop offset="0" stopColor="#FFF4D6" /><stop offset=".6" stopColor="#E8CF9F" /><stop offset="1" stopColor="#B38D50" />
            </radialGradient>
            <linearGradient id="core-light" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" stopOpacity=".38" /><stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="core-ground" cx=".5" cy=".4" r=".6">
              <stop offset="0" stopColor="#1E3340" /><stop offset="1" stopColor="#0C1620" />
            </radialGradient>
            <radialGradient id="core-glow" cx=".5" cy=".5" r=".5">
              <stop offset="0" stopColor="#6DDCCF" stopOpacity=".24" /><stop offset="1" stopColor="#6DDCCF" stopOpacity="0" />
            </radialGradient>
            {/* Resin with circuit traces. */}
            <pattern id="core-pcb" width="44" height="30" patternUnits="userSpaceOnUse">
              <path d="M0 8h14l6 6h12M22 30v-8l6-6h16M6 30v-6h10" fill="none" stroke="#8BA2C1" strokeOpacity=".75" strokeWidth="1.3" />
              <path d="M34 0v6h-8" fill="none" stroke="#6DDCCF" strokeOpacity=".7" strokeWidth="1.3" />
              <circle cx="32" cy="14" r="2.2" fill="#6DDCCF" /><circle cx="16" cy="24" r="1.8" fill="#8BA2C1" /><circle cx="26" cy="6" r="1.8" fill="#6DDCCF" />
              <rect x="2" y="16" width="8" height="5" rx="1" fill="#0E1726" stroke="#8BA2C1" strokeOpacity=".6" />
            </pattern>
            {/* Faceted crystals. */}
            <pattern id="core-crystal" width="40" height="34" patternUnits="userSpaceOnUse">
              <polygon points="0,34 10,10 20,34" fill="#3FBFB1" fillOpacity=".55" />
              <polygon points="10,10 16,0 22,12 20,34" fill="#7FE6D9" fillOpacity=".45" />
              <polygon points="22,34 30,14 40,34" fill="#2A8F86" fillOpacity=".6" />
              <polygon points="30,14 34,6 38,16 40,34" fill="#B9F3EA" fillOpacity=".35" />
              <circle cx="16" cy="4" r="1" fill="#fff" fillOpacity=".8" />
            </pattern>
            {/* Sediment: dark bands and pale veins, stretched horizontally. */}
            <filter id="core-strata" x="0" y="0" width="100%" height="100%">
              <feTurbulence type="fractalNoise" baseFrequency="0.006 0.09" numOctaves="4" seed="3" result="n" />
              <feColorMatrix in="n" values="0 0 0 0 .07  0 0 0 0 .1  0 0 0 0 .1  0 0 0 2.4 -1.05" result="dark" />
              <feColorMatrix in="n" values="0 0 0 0 .78  0 0 0 0 .8  0 0 0 0 .74  0 0 0 -2.2 .78" result="pale" />
              <feMerge><feMergeNode in="dark" /><feMergeNode in="pale" /></feMerge>
              <feComposite in2="SourceGraphic" operator="in" />
            </filter>
            <filter id="core-grain" x="0" y="0" width="100%" height="100%">
              <feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves="2" seed="11" />
              <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .1 0" />
              <feComposite in2="SourceGraphic" operator="in" />
            </filter>
            {/* Only what is above the ground, or seen down the borehole, shows. */}
            <clipPath id="core-above">
              <path d={`M0,0 H560 V${HOLE_Y} H${CX + RX + 12} A${RX + 12} ${RY + 5} 0 0 1 ${CX - RX - 12},${HOLE_Y} H0 Z`} />
            </clipPath>
          </defs>

          {/* Ground and borehole. */}
          <ellipse cx={CX} cy={HOLE_Y + 30} rx="250" ry="70" fill="url(#core-glow)" />
          <ellipse cx={CX} cy={HOLE_Y + 6} rx="210" ry="62" fill="url(#core-ground)" />
          <ellipse cx={CX} cy={HOLE_Y + 6} rx="210" ry="62" fill="#fff" filter="url(#core-grain)" />
          <ellipse cx={CX} cy={HOLE_Y + 6} rx="210" ry="62" fill="none" className="core-ground-rim" />
          <ellipse cx={CX} cy={HOLE_Y} rx={RX + 12} ry={RY + 5} fill="#04080D" />
          <path d={`M${CX - RX - 12},${HOLE_Y} A${RX + 12} ${RY + 5} 0 0 1 ${CX + RX + 12},${HOLE_Y}`} fill="none" className="core-hole-rim is-back" />

          <g clipPath="url(#core-above)">
            <g className="core-rise">
              {bottomUp.map(layer => (
                <Stratum key={layer.id} layer={layer} selected={layer.id === activeLayerId} onSelect={setActiveLayerId} />
              ))}
              {/* The computed decision, planted on the gold crust. */}
              <g className="core-flag" aria-hidden="true">
                <ellipse cx={CX + 18} cy={flagY + 2} rx="9" ry="3" fill="#000" opacity=".3" />
                <line x1={CX + 18} y1={flagY} x2={CX + 18} y2={flagY - 96} className="core-pole" />
                <path d={`M${CX + 19},${flagY - 96} h132 l-10 15 l10 15 h-132 z`} className="core-banner" />
                <text x={CX + 28} y={flagY - 76} className="core-banner-text">{verdict}</text>
              </g>
            </g>
          </g>
          <path d={`M${CX - RX - 12},${HOLE_Y} A${RX + 12} ${RY + 5} 0 0 0 ${CX + RX + 12},${HOLE_Y}`} fill="none" className="core-hole-rim" />

          <g className="core-labels">
            {order.map(layer => <Label key={layer.id} layer={layer} selected={layer.id === activeLayerId} onSelect={setActiveLayerId} />)}
          </g>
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
