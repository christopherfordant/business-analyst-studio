import React, { useMemo } from "react";
import { PROCESS_STEPS } from "@/data/caseStudyData";

/**
 * "Anatomy of a decision" (ChatGPT q27, concept for the landing): the case drawn as four suspended isometric
 * layers, each carrying real figures of the case: the 5 process steps (TO-BE solid, AS-IS ghost), the systems
 * network, the KPI-06 columns of the pilot, and the decision plate on top. Light rises from the process to the
 * decision. Pure SVG; the motion lives in app.css (assembly, light, hover lift, scroll spread) and stops with
 * reduced motion.
 */

const C30 = Math.cos(Math.PI / 6);
const HALF = 80;          // half side of a plate, in plate units
const T = 10;             // plate thickness, px
const GAP = 118;          // vertical distance between plates, px
const CX = 214;
const TOP = 104;
const W = 138.6;          // half width of a projected plate (HALF * 2 * cos30)

// Plate units -> screen offset from the plate centre.
const iso = (x, y) => [(x - y) * C30, (x + y) * 0.5];
const pts = list => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
const shade = (hex, k) => {
  const n = parseInt(hex.slice(1), 16);
  const c = [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.max(0, Math.min(255, Math.round(v * k))));
  return `#${c.map(v => v.toString(16).padStart(2, "0")).join("")}`;
};

/** A small iso prism standing on the plate at (x, y), base side b, height h (px). */
function Prism({ x, y, b, h, color, ghost }) {
  const [ax, ay] = iso(x - b / 2, y - b / 2), [bx, by] = iso(x + b / 2, y - b / 2);
  const [cx, cy] = iso(x + b / 2, y + b / 2), [dx, dy] = iso(x - b / 2, y + b / 2);
  const top = [[ax, ay - h], [bx, by - h], [cx, cy - h], [dx, dy - h]];
  if (ghost) return <polygon points={pts(top)} className="sc-ghost" />;
  return (
    <g>
      <polygon points={pts([[dx, dy], [cx, cy], [cx, cy - h], [dx, dy - h]])} fill={shade(color, 0.62)} />
      <polygon points={pts([[cx, cy], [bx, by], [bx, by - h], [cx, cy - h]])} fill={shade(color, 0.8)} />
      <polygon points={pts(top)} fill={color} />
    </g>
  );
}

function Plate({ top, side, rim, children, flat }) {
  const corners = [iso(-HALF, -HALF), iso(HALF, -HALF), iso(HALF, HALF), iso(-HALF, HALF)];
  const [, r, f, l] = corners;
  return (
    <>
      <polygon points={pts([l, f, [f[0], f[1] + T], [l[0], l[1] + T]])} fill={shade(side, 0.7)} />
      <polygon points={pts([f, r, [r[0], r[1] + T], [f[0], f[1] + T]])} fill={side} />
      <polygon points={pts(corners)} fill={top} className="sc-top" />
      <polygon points={pts(corners)} fill="none" stroke={rim} strokeOpacity=".55" strokeWidth="1" />
      {flat && <g transform={`matrix(${C30},0.5,${-C30},0.5,0,0)`}>{flat}</g>}
      {children}
    </>
  );
}

export function HeroSculpture({ kpi06Monthly, threshold, verdict, kpi06 }) {
  const steps = PROCESS_STEPS;
  const max = useMemo(() => Math.max(...steps.map(s => s.as_is_time)), [steps]);

  const layers = [
    {
      id: "decision", name: "Décision", tag: "règle du pilote", color: "#E8CF9F",
      body: (
        <Plate top="url(#sc-gold)" side="#9C8456" rim="#FFF4DC"
          flat={<>
            <rect x="-66" y="-66" width="132" height="132" rx="6" fill="none" stroke="#5A4A2A" strokeOpacity=".35" />
            <text x="0" y="-14" textAnchor="middle" className="sc-verdict">{verdict.toUpperCase()}</text>
            <text x="0" y="2" textAnchor="middle" className="sc-rule">à toutes les équipes</text>
            <text x="0" y="22" textAnchor="middle" className="sc-rule">{kpi06} réaffecté ≥ {String(threshold).replace(".", ",")} %</text>
          </>} />
      ),
    },
    {
      id: "donnees", name: "Données", tag: "KPI-06 · 6 mois", color: "#6DDCCF",
      body: (
        <Plate top="#11302F" side="#164845" rim="#6DDCCF">
          {kpi06Monthly.map((r, i) => (
            <Prism key={r.mois} x={-50 + i * 20} y={8} b={11} h={Math.max(3, r.kpi06 * 0.5)} color={r.kpi06 >= threshold ? "#6DDCCF" : "#3E6F80"} />
          ))}
        </Plate>
      ),
    },
    {
      id: "systemes", name: "Systèmes", tag: "intégration SI", color: "#8BA2C1",
      body: (
        <Plate top="#172233" side="#26344A" rim="#8BA2C1"
          flat={<>
            {[[-52, -40, -10, -52], [-10, -52, 30, -18], [30, -18, 54, 30], [-52, -40, -40, 12], [-40, 12, 8, 30], [8, 30, 54, 30], [-10, -52, 8, 30]].map(([a, b, c, d], i) => (
              <line key={i} x1={a} y1={b} x2={c} y2={d} stroke="#8BA2C1" strokeOpacity=".55" strokeWidth="1.2" />
            ))}
            {[[-52, -40], [-10, -52], [30, -18], [54, 30], [-40, 12], [8, 30]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={i === 2 ? 6 : 4.5} fill={i === 2 ? "#6DDCCF" : "#8BA2C1"} />
            ))}
          </>} />
      ),
    },
    {
      id: "processus", name: "Processus", tag: "5 étapes · 30 → 24 min", color: "#3F7C86",
      body: (
        <Plate top="#0F2A2E" side="#173E44" rim="#4FA3A0">
          {steps.map((s, i) => {
            const x = -56 + i * 28;
            return (
              <g key={s.step}>
                <Prism x={x} y={-6} b={14} h={(s.to_be_time / max) * 34} color={s.saved_time > 0 ? "#4FC3B5" : "#3F7C86"} />
                {s.saved_time > 0 && <Prism x={x} y={-6} b={14} h={(s.as_is_time / max) * 34} ghost />}
              </g>
            );
          })}
        </Plate>
      ),
    },
  ];

  // Drawn from the bottom up so the upper plates sit in front.
  const order = [...layers].reverse();
  return (
    <svg className="sculpture" viewBox="0 0 480 560" role="img"
      aria-label={`Anatomie de la décision, en quatre couches : processus (5 étapes, 30 puis 24 minutes), systèmes, données (KPI-06 mois par mois) et décision : ${verdict}.`}>
      <defs>
        <linearGradient id="sc-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F3DFB4" /><stop offset="1" stopColor="#CDAE74" />
        </linearGradient>
        <radialGradient id="sc-glow"><stop offset="0" stopColor="#6DDCCF" stopOpacity=".55" /><stop offset="1" stopColor="#6DDCCF" stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx={CX} cy={TOP + 3 * GAP + 70} rx="190" ry="60" fill="url(#sc-glow)" className="sc-floor" />
      {order.map(layer => {
        const k = layers.indexOf(layer);
        return (
          <g key={layer.id} className={`sc-spread sc-k${k}`}>
            <g className="sc-in" style={{ "--i": 3 - k }}>
              <g transform={`translate(${CX} ${TOP + k * GAP})`}>
                <g className="sc-layer" style={{ "--c": layer.color }}>
                  {layer.body}
                  <g className="sc-label">
                    <line x1={W + 6} x2={W + 22} y1="0" y2="0" />
                    <text x={W + 28} y="-2" className="sc-name">{layer.name}</text>
                    <text x={W + 28} y="12" className="sc-tag">{layer.tag}</text>
                  </g>
                </g>
              </g>
            </g>
          </g>
        );
      })}
      <g className="sc-light" aria-hidden="true">
        {[0, 1, 2].map(k => [-W, W].map(dx => {
          const y0 = TOP + (k + 1) * GAP, y1 = TOP + k * GAP + T;
          return (
            <g key={`${k}${dx}`} className={`sc-k${k}-link`}>
              <line x1={CX + dx} x2={CX + dx} y1={y0} y2={y1} />
              <circle cx={CX + dx} cy={y0} r="2.6" style={{ "--len": `${y1 - y0}px`, "--d": `${(2 - k) * 0.45 + (dx > 0 ? 0.9 : 0)}s` }} />
            </g>
          );
        }))}
      </g>
    </svg>
  );
}
