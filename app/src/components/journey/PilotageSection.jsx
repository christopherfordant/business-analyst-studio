import React, { useMemo, useState } from "react";
import { Check, X, ArrowRight, Database, FileCode } from "lucide-react";
import "./journey.css";
import { PILOT, generatePilotData } from "@/data/cases/sinistresPilote";
import { computePilotKpis, buildKpiTable, THRESHOLDS } from "@/lib/pilotKpis";
import { TRACEABILITY } from "@/data/cases/sinistresJourney";
import { goTo as routeTo } from "@/lib/router";
import { PageHeader, PageSection } from "@/components/app/AppShell";

const DATA_DOCS = "https://github.com/christopherfordant/business-analyst-studio/blob/main/docs/cas-sinistres/donnees";
const SQL_FILES = [
  { label: "Modèle et dictionnaire de données", href: `${DATA_DOCS}/README.md`, icon: Database },
  { label: "Requête 1 · temps par dossier et effet attribuable", href: `${DATA_DOCS}/requetes/1_temps_par_dossier_effet_attribuable.sql`, icon: FileCode },
  { label: "Requête 2 · délai médian en jours ouvrés", href: `${DATA_DOCS}/requetes/2_delai_median_jours_ouvres.sql`, icon: FileCode },
  { label: "Requête 3 · décision de fin de pilote", href: `${DATA_DOCS}/requetes/3_decision_fin_de_pilote.sql`, icon: FileCode },
];
// Validated with the dataviz palette checker in dark mode on #152438: all checks pass; both lines also carry direct labels.
const COLOR = { pilote: "#22AE9C", temoin: "#C98428", grid: "#F0F6FC0F", axis: "#5E7891", text: "#9EB8C7", surface: "#152438", window: "#1B2B40" };
const MONTH = { "01": "janv.", "02": "févr.", "03": "mars", "04": "avr.", "05": "mai", "06": "juin", "07": "juil." };

const nf = (v, d = 1) => (v === null || v === undefined ? "—" : new Intl.NumberFormat("fr-FR", { maximumFractionDigits: d, minimumFractionDigits: 0 }).format(v));
const signed = (v, d = 1) => (v > 0 ? `+${nf(v, d)}` : nf(v, d).replace("-", "−"));
const withUnit = (v, u, d) => (v === null || v === undefined ? "—" : `${nf(v, d)}${u ? ` ${u}` : ""}`);

const storiesFor = kpi => TRACEABILITY.filter(t => t.kpis.includes(kpi)).map(t => t.story).join(", ");

const goTo = routeTo;

/** KPI-01 per month, pilot vs control: one axis in minutes, target hairline, direct end labels, hover/focus readout. */
function MinutesChart({ monthly }) {
  const months = [...PILOT.reference, ...PILOT.pilot];
  const [hover, setHover] = useState(null);
  const W = 520, H = 220, L = 48, R = 70, Tp = 14, B = 28, y0 = 20, y1 = 32;
  const x = i => L + (i * (W - L - R)) / (months.length - 1);
  const y = v => Tp + ((y1 - v) * (H - Tp - B)) / (y1 - y0);
  const series = g => months.map(m => monthly.find(r => r.groupe === g && r.mois === m).kpi01);
  const data = { pilote: series("pilote"), temoin: series("temoin") };
  const path = g => data[g].map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join("");
  const i = hover ?? months.length - 1;
  return (
    <figure className="pilot-chart" data-testid="chart-kpi01">
      <figcaption>
        <strong>KPI-01 · Temps gestionnaire par dossier</strong>
        <span className="pilot-legend">
          <span><i style={{ background: COLOR.pilote }} />Cellule pilote</span>
          <span><i style={{ background: COLOR.temoin }} />Cellule témoin</span>
        </span>
      </figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Temps moyen par dossier, en minutes, de janvier à juillet 2026 : cellule pilote de ${nf(data.pilote[0])} à ${nf(data.pilote.at(-1))} min, cellule témoin de ${nf(data.temoin[0])} à ${nf(data.temoin.at(-1))} min. Valeurs dans le tableau mensuel.`}>
        {[20, 24, 28, 32].map(v => (
          <g key={v}>
            <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke={COLOR.grid} strokeWidth="1" />
            <text x={L - 6} y={y(v) + 3.5} textAnchor="end" className="pilot-tick">{v}</text>
          </g>
        ))}
        <text x={L + 6} y={y(24) - 5} className="pilot-tick">cible 24 min</text>
        {months.map((m, k) => <text key={m} x={x(k)} y={H - 8} textAnchor="middle" className="pilot-tick">{MONTH[m.slice(5)]}</text>)}
        <line x1={x(i)} x2={x(i)} y1={Tp} y2={H - B} stroke={COLOR.axis} strokeWidth="1" opacity=".5" />
        {["temoin", "pilote"].map(g => (
          <g key={g}>
            <path d={path(g)} pathLength="1" className="pilot-line" fill="none" stroke={COLOR[g]} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
            <circle cx={x(i)} cy={y(data[g][i])} r="4.5" fill={COLOR[g]} stroke={COLOR.surface} strokeWidth="2" />
          </g>
        ))}
        <text x={W - R + 8} y={y(data.temoin.at(-1)) + 4} className="pilot-label">témoin</text>
        <text x={W - R + 8} y={y(data.pilote.at(-1)) + 4} className="pilot-label">pilote</text>
        {months.map((m, k) => (
          <rect key={m} x={x(k) - (W - L - R) / (months.length - 1) / 2} y={Tp} width={(W - L - R) / (months.length - 1)} height={H - Tp - B}
            fill="transparent" tabIndex={0} aria-label={`${MONTH[m.slice(5)]} : pilote ${nf(data.pilote[k])} min, témoin ${nf(data.temoin[k])} min`}
            onMouseEnter={() => setHover(k)} onFocus={() => setHover(k)} onMouseLeave={() => setHover(null)} onBlur={() => setHover(null)} />
        ))}
      </svg>
      <p className="pilot-readout" aria-live="polite" data-testid="chart-kpi01-readout">
        {MONTH[months[i].slice(5)]} 2026{i === 0 ? " (référence)" : ""} · pilote <b>{nf(data.pilote[i])} min</b> · témoin <b>{nf(data.temoin[i])} min</b>
      </p>
    </figure>
  );
}

/** KPI-06 per pilot month: one series of columns, the two decision thresholds as hairlines, the decision window shaded. */
function ReallocationChart({ rows }) {
  const [hover, setHover] = useState(null);
  const W = 520, H = 220, L = 48, R = 84, Tp = 14, B = 28;
  const band = (W - L - R) / rows.length, bar = Math.min(24, band * 0.5);
  const y = v => Tp + ((100 - v) * (H - Tp - B)) / 100;
  const xc = k => L + band * (k + 0.5);
  const first = rows.findIndex(r => PILOT.decision.includes(r.mois));
  const i = hover ?? rows.length - 1;
  const col = (cx, v) => { const top = y(v), base = y(0), r = Math.min(4, base - top), w = bar / 2;
    return `M${cx - w},${base}V${top + r}Q${cx - w},${top} ${cx - w + r},${top}H${cx + w - r}Q${cx + w},${top} ${cx + w},${top + r}V${base}Z`; };
  return (
    <figure className="pilot-chart" data-testid="chart-kpi06">
      <figcaption><strong>KPI-06 · Temps libéré réaffecté, mois par mois</strong><span className="pilot-legend">seuils : équilibre du mois, investissement remboursé en 12 mois</span></figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Part des heures libérées réellement réaffectées, de février à juillet 2026 : de ${nf(rows[0].kpi06, 0)} % à ${nf(rows.at(-1).kpi06, 0)} %, seuils à ${nf(THRESHOLDS.breakEven)} % et ${nf(THRESHOLDS.payback12)} %. Valeurs dans le tableau mensuel.`}>
        <rect x={L + band * first} y={Tp} width={band * (rows.length - first)} height={H - Tp - B} fill={COLOR.window} />
        <text x={L + band * first + 4} y={Tp + 11} className="pilot-tick">fenêtre de décision</text>
        {[0, 50, 100].map(v => (
          <g key={v}>
            <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke={COLOR.grid} strokeWidth="1" />
            <text x={L - 6} y={y(v) + 3.5} textAnchor="end" className="pilot-tick">{v} %</text>
          </g>
        ))}
        {[[THRESHOLDS.breakEven, "équilibre"], [THRESHOLDS.payback12, "remboursé"]].map(([v, lab]) => (
          <g key={v}>
            <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke={COLOR.axis} strokeWidth="1" />
            <text x={W - R + 4} y={y(v) - 2} className="pilot-tick">{nf(v)} %</text>
            <text x={W - R + 4} y={y(v) + 13} className="pilot-tick">{lab}</text>
          </g>
        ))}
        {rows.map((r, k) => (
          <g key={r.mois}>
            <path d={col(xc(k), r.kpi06)} className="pilot-col" style={{ "--i": k }} fill={COLOR.pilote} opacity={hover === null || hover === k ? 1 : 0.55} />
            <text x={xc(k)} y={H - 8} textAnchor="middle" className="pilot-tick">{MONTH[r.mois.slice(5)]}</text>
            <rect x={xc(k) - band / 2} y={Tp} width={band} height={H - Tp - B} fill="transparent" tabIndex={0}
              aria-label={`${MONTH[r.mois.slice(5)]} : ${nf(r.heuresLiberees)} h libérées, ${nf(r.heuresReaffectees)} h réaffectées, ${nf(r.kpi06)} %`}
              onMouseEnter={() => setHover(k)} onFocus={() => setHover(k)} onMouseLeave={() => setHover(null)} onBlur={() => setHover(null)} />
          </g>
        ))}
        <text x={xc(rows.length - 1)} y={y(rows.at(-1).kpi06) - 6} textAnchor="middle" className="pilot-label">{nf(rows.at(-1).kpi06, 0)} %</text>
      </svg>
      <p className="pilot-readout" aria-live="polite" data-testid="chart-kpi06-readout">
        {MONTH[rows[i].mois.slice(5)]} 2026 · <b>{nf(rows[i].heuresLiberees)} h</b> libérées · <b>{nf(rows[i].heuresReaffectees)} h</b> réaffectées · <b>{nf(rows[i].kpi06)} %</b>
      </p>
    </figure>
  );
}

/**
 * Step 3 of the journey (lot 4): the six-month pilot measured on fictional rows. Same rows and definitions as the SQL
 * queries in docs/cas-sinistres/donnees; the measured values can be sent to the atelier.
 */
export function PilotageSection({ onInject }) {
  const kpis = useMemo(() => computePilotKpis(generatePilotData(), PILOT), []);
  const table = useMemo(() => buildKpiTable(kpis, PILOT), [kpis]);
  const { injection } = kpis;
  const missed = table.filter(r => !r.ok);
  const pilotMonths = kpis.monthly.filter(m => m.groupe === "pilote");
  const controlMonths = kpis.monthly.filter(m => m.groupe === "temoin");

  const declared = kpis.monthly.reduce((a, m) => a + m.declares, 0);
  return (
    <div id="section-pilotage" className="page pilot-section">
      <PageHeader
        num="03"
        step="Le pilotage"
        titleId="pilotage-title"
        title="Six mois de pilote, mesurés"
        lead={`${nf(declared, 0)} dossiers fictifs, une cellule pilote outillée et une cellule témoin sans outil. Mêmes définitions que les requêtes SQL ; la décision applique la règle approuvée avant le pilote.`}
      />

      <section className="pilot-verdict" data-testid="pilot-verdict" aria-labelledby="pilot-verdict-label">
        <div className="pilot-verdict-main">
          <p id="pilot-verdict-label" className="pilot-verdict-label">Décision calculée sur mai à juillet 2026 · données fictives</p>
          <p className="pilot-verdict-value" data-testid="pilot-verdict-value">{kpis.verdictLabel}</p>
          <p className="text-sm pilot-verdict-note leading-relaxed">
            {kpis.checks.every(c => c.ok)
              ? `Les quatre conditions fixées avant le pilote sont remplies : la règle de recommandation.md donne « ${kpis.verdict} ».`
              : `Condition non remplie : ${kpis.checks.filter(c => !c.ok).map(c => c.id).join(", ")}.`}
            {missed.length > 0 && <> Cible manquée hors règle de décision, à traiter avant d'étendre : {missed.map(r => `${r.id} (${storiesFor(r.id)})`).join(", ")}.</>}
          </p>
        </div>
        <ul className="pilot-checks">
          {kpis.checks.map(c => (
            <li key={c.id} style={{ "--n": kpis.checks.indexOf(c) }} data-testid={`pilot-check-${c.id}`} className={`${c.ok ? "is-ok" : "is-ko"}${c.id === "KPI-06" ? " is-lead" : ""}`}>
              <span className="pilot-check-head">
                {c.ok ? <Check className="w-4 h-4" aria-hidden="true" /> : <X className="w-4 h-4 pilot-check-ko" aria-hidden="true" />}
                <b>{c.id}</b>
              </span>
              <span className="pilot-check-value">{nf(c.value)} {c.id === "KPI-01" ? "min" : c.id === "KPI-02" ? "j" : "%"}</span>
              {c.id === "KPI-06" && (
                <span className="pilot-gauge" aria-hidden="true" style={{ "--v": Math.min(1, c.value / 100), "--t": THRESHOLDS.payback12 / 100 }}>
                  <i /><b /><em>{nf(THRESHOLDS.payback12)} %</em>
                </span>
              )}
              <span className="pilot-check-label">{c.label}</span>
              <span className="dim">Règle {c.rule}{c.ok ? ", remplie" : ", non remplie"}</span>
            </li>
          ))}
        </ul>
      </section>

      <PageSection id="pilot-courbes" title="Les courbes mois par mois" intro="Le temps par dossier baisse dans la cellule pilote seulement ; le taux de réaffectation passe le seuil de remboursement en mai.">
        <div className="pilot-charts">
          <MinutesChart monthly={kpis.monthly} />
          <ReallocationChart rows={kpis.kpi06Monthly} />
        </div>
      </PageSection>

      <PageSection id="pilot-effet" title="L'effet attribuable à l'outil" intro="La cellule témoin a aussi progressé sans outil : seule la différence entre les deux cellules revient à l'outil.">
        <div className="pilot-inject" data-testid="pilot-inject">
          <p>
            <b>Effet attribuable à l'outil : {signed(kpis.effect.kpi01.attribuable)} min par dossier</b>, et non {signed(kpis.effect.kpi01.pilote)} min :
            la cellule témoin a aussi gagné {nf(-kpis.effect.kpi01.temoin)} min sans outil. Reporté dans l'atelier : temps cible {injection.tempsCible} min
            (mesuré {nf(injection.measuredTemps)}), taux de concrétisation {injection.tauxRealisation} % (mesuré {nf(injection.measuredTaux)} %, arrondi au pas inférieur du curseur).
          </p>
          <button type="button" className="reco-cta focus-ring" data-testid="pilot-inject-button"
            onClick={() => { onInject({ tempsCible: injection.tempsCible, tauxRealisation: injection.tauxRealisation }); goTo("section-atelier"); }}>
            Reporter les mesures dans l'atelier <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </PageSection>

      <PageSection id="pilot-indicateurs" title="Les sept indicateurs" intro="Une cible relative est jugée sur l'effet attribuable ; une cible absolue, sur la valeur mesurée.">
        <div>
          <div className="journey-table-wrap">
            <table className="journey-table is-wide" data-testid="pilot-kpi-table">
              <caption className="sr-only">Les sept indicateurs du pilote : référence, fin de pilote, cellule témoin, effet attribuable, cible et statut</caption>
              <thead>
                <tr><th scope="col">Indicateur</th><th scope="col">Référence (janv.)</th><th scope="col">Fin de pilote</th><th scope="col">Témoin (fin)</th><th scope="col">Effet attribuable</th><th scope="col">Cible</th><th scope="col">Statut</th></tr>
              </thead>
              <tbody>
                {table.map(r => {
                  const d = r.id === "KPI-04" ? 2 : 1;
                  return (
                    <tr key={r.id} data-testid={`pilot-row-${r.id}`}>
                      <th scope="row" className="font-normal"><span className="code">{r.id}</span>{r.label}</th>
                      <td>{withUnit(r.reference, r.unit, d)}</td>
                      <td><b>{withUnit(r.fin, r.unit, d)}</b></td>
                      <td>{withUnit(r.temoin, r.unit, d)}</td>
                      <td>{r.effet === null ? "—" : `${signed(r.effet)} ${r.effetUnit}`}</td>
                      <td>{r.cible}<span className="code">{r.basis === "effet" ? "jugée sur l'effet" : "jugée sur la mesure"}</span></td>
                      <td className={r.ok ? "pilot-ok" : "pilot-ko"}>
                        {r.ok ? <Check className="w-4 h-4 inline" aria-hidden="true" /> : <X className="w-4 h-4 inline" aria-hidden="true" />} {r.ok ? "Atteinte" : "Non atteinte"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-studio-slate mt-3 leading-relaxed">
            Fin de pilote = mai à juillet 2026. Un dossier compte dans le mois de sa déclaration ; un dossier encore ouvert n'a ni temps complet ni délai et n'entre pas dans KPI-01 et KPI-02.
          </p>
          <details className="pilot-details mt-4">
            <summary className="py-0.5 cursor-pointer">Voir les valeurs mois par mois</summary>
            <div className="journey-table-wrap mt-3">
              <table className="journey-table" data-testid="pilot-monthly-table">
                <thead><tr><th scope="col">Mois</th><th scope="col">Dossiers pilote</th><th scope="col">KPI-01 pilote</th><th scope="col">KPI-01 témoin</th><th scope="col">Heures libérées</th><th scope="col">Heures réaffectées</th><th scope="col">KPI-06</th></tr></thead>
                <tbody>
                  {pilotMonths.map((m, k) => {
                    const r = kpis.kpi06Monthly.find(x => x.mois === m.mois);
                    return (
                      <tr key={m.mois}>
                        <th scope="row" className="font-normal">{MONTH[m.mois.slice(5)]} 2026</th>
                        <td>{m.declares}</td><td>{nf(m.kpi01)} min</td><td>{nf(controlMonths[k].kpi01)} min</td>
                        <td>{r ? `${nf(r.heuresLiberees)} h` : "référence"}</td><td>{r ? `${nf(r.heuresReaffectees)} h` : "—"}</td><td>{r ? `${nf(r.kpi06)} %` : "—"}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </details>
        </div>
      </PageSection>

      <PageSection id="pilot-donnees" title="Les données et les requêtes"
        intro="8 tables, un dictionnaire et trois requêtes SQL commentées : la question métier, le piège évité, la lecture du résultat. Les tests vérifient qu'elles donnent les mêmes chiffres que ce tableau de bord.">
        <div className="detail-docs pilot-docs" data-testid="pilot-sql-links">
          {SQL_FILES.map(({ label, href, icon: Icon }) => (
            <a key={href} href={href} target="_blank" rel="noreferrer" className="doc-link focus-ring">
              <span className="flex items-center gap-2"><Icon className="w-4 h-4 shrink-0" aria-hidden="true" />{label}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          ))}
        </div>
      </PageSection>
    </div>
  );
}
