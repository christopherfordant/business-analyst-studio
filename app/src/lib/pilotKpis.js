/**
 * Pilot indicators computed from the raw rows (lot 4). Same definitions as indicateurs.md and as the
 * SQL queries in docs/cas-sinistres/donnees/requetes/; the tests run both and compare them.
 *
 * Windows: "reference" = month before the pilot, "fin" = the three last pilot months (decision window).
 * A dossier belongs to the month it was declared in, never to the month it was closed (protocole de mesure).
 */

export const THRESHOLDS = { breakEven: 33.3, payback12: 61.1, kpi01Max: 25, kpi07Max: 10 };

const fr = x => String(x).replace(".", ",");
const mean = xs => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);
const ratio = (a, b) => (b ? (100 * a) / b : null);
export function median(xs) {
  if (!xs.length) return null;
  const s = [...xs].sort((a, b) => a - b), k = s.length >> 1;
  return s.length % 2 ? s[k] : (s[k - 1] + s[k]) / 2;
}

/** Per-dossier facts: total handler minutes (summed over steps first), working-day delay, calls, corrections. */
function dossierFacts(data) {
  const minutes = new Map(), calls = new Map(), corrected = new Set(data.corrections.map(c => c.dossier_id));
  data.temps.forEach(t => minutes.set(t.dossier_id, (minutes.get(t.dossier_id) || 0) + t.minutes));
  data.appels.forEach(a => calls.set(a.dossier_id, (calls.get(a.dossier_id) || 0) + 1));
  const workdays = data.calendrier.filter(c => c.ouvre).map(c => c.jour);
  const countWorkdays = (from, to) => workdays.filter(d => d > from && d <= to).length;
  const groupOf = Object.fromEntries(data.cellules.map(c => [c.cellule_id, c.groupe]));
  return data.dossiers.map(d => ({
    ...d,
    groupe: groupOf[d.cellule_id],
    mois: d.date_declaration.slice(0, 7),
    closed: d.date_decision !== null,
    minutes: minutes.get(d.dossier_id) ?? null,
    delai: d.date_decision ? countWorkdays(d.date_declaration, d.date_decision) : null,
    calls: calls.get(d.dossier_id) || 0,
    corrected: corrected.has(d.dossier_id),
  }));
}

/** Indicators of one group over a set of months. */
function indicators(facts, groupe, months) {
  const rows = facts.filter(f => f.groupe === groupe && months.includes(f.mois));
  const closed = rows.filter(f => f.closed);
  const prefilled = rows.filter(f => f.pre_rempli);
  return {
    declares: rows.length,
    clos: closed.length,
    kpi01: mean(closed.map(f => f.minutes)),
    kpi02: median(closed.map(f => f.delai)),
    kpi03: ratio(rows.filter(f => f.complet_premier_depot).length, rows.length),
    kpi04: rows.length ? rows.reduce((a, f) => a + f.calls, 0) / rows.length : null,
    kpi05: ratio(rows.filter(f => f.canal === 'en_ligne').length, rows.length),
    kpi07: ratio(prefilled.filter(f => f.corrected).length, prefilled.length),
  };
}

/**
 * The 7 indicators of indicateurs.md, one row each. Absolute targets are judged on the measured value,
 * relative targets on the effect attributable to the tool (pilot change − control change), as the protocol requires.
 */
export function buildKpiTable(k, pilot) {
  const { pilote: P, temoin: T } = k.windows;
  const lastMonth = k.monthly.find(m => m.groupe === 'pilote' && m.mois === pilot.pilot[pilot.pilot.length - 1]);
  const rel = key => (100 * k.effect[key].attribuable) / P.reference[key];
  return [
    { id: 'KPI-01', label: 'Temps gestionnaire par dossier', unit: 'min', reference: P.reference.kpi01, fin: P.fin.kpi01, temoin: T.fin.kpi01, effet: k.effect.kpi01.attribuable, effetUnit: 'min', cible: '≤ 24 min', ok: P.fin.kpi01 <= 24, basis: 'mesure' },
    { id: 'KPI-02', label: 'Délai médian de bout en bout', unit: 'j ouvrés', reference: P.reference.kpi02, fin: P.fin.kpi02, temoin: T.fin.kpi02, effet: rel('kpi02'), effetUnit: '%', cible: '−30 %', ok: rel('kpi02') <= -30, basis: 'effet' },
    { id: 'KPI-03', label: 'Dossiers complets au premier dépôt', unit: '%', reference: P.reference.kpi03, fin: P.fin.kpi03, temoin: T.fin.kpi03, effet: k.effect.kpi03.attribuable, effetUnit: 'pts', cible: '+20 pts', ok: k.effect.kpi03.attribuable >= 20, basis: 'effet' },
    { id: 'KPI-04', label: 'Appels « où en est mon dossier ? » par dossier', unit: '', reference: P.reference.kpi04, fin: P.fin.kpi04, temoin: T.fin.kpi04, effet: rel('kpi04'), effetUnit: '%', cible: '−40 %', ok: rel('kpi04') <= -40, basis: 'effet' },
    { id: 'KPI-05', label: 'Déclarations en ligne (6e mois)', unit: '%', reference: P.reference.kpi05, fin: lastMonth.kpi05, temoin: T.fin.kpi05, effet: null, cible: '≥ 50 %', ok: lastMonth.kpi05 >= 50, basis: 'mesure' },
    { id: 'KPI-06', label: 'Temps libéré réaffecté (taux de concrétisation)', unit: '%', reference: 0, fin: P.fin.kpi06, temoin: null, effet: null, cible: `≥ ${fr(THRESHOLDS.payback12)} %`, ok: P.fin.kpi06 >= THRESHOLDS.payback12, basis: 'mesure' },
    { id: 'KPI-07', label: 'Correction du pré-remplissage', unit: '%', reference: null, fin: P.fin.kpi07, temoin: null, effet: null, cible: `≤ ${THRESHOLDS.kpi07Max} %`, ok: P.fin.kpi07 <= THRESHOLDS.kpi07Max, basis: 'mesure' },
  ];
}

/**
 * The decision rule keeps its business terms (recommandation.md, query 3). Screens show it in plain words,
 * so a reader who has not opened the case knows what is decided: short form for chips, full form elsewhere.
 */
export const VERDICT_TEXT = {
  'Généraliser': { verdictShort: "Étendre l'outil", verdictLabel: "Étendre l'outil à toutes les équipes" },
  'Prolonger et corriger': { verdictShort: 'Prolonger le pilote', verdictLabel: 'Prolonger le pilote et corriger' },
  'Arrêter': { verdictShort: 'Arrêter le pilote', verdictLabel: "Arrêter le pilote, garder l'existant" },
};

export function computePilotKpis(data, pilot) {
  const facts = dossierFacts(data);
  const groups = ['pilote', 'temoin'];
  const allMonths = [...pilot.reference, ...pilot.pilot];
  const pilotCells = data.cellules.filter(c => c.groupe === 'pilote').map(c => c.cellule_id);

  const monthly = groups.flatMap(g => allMonths.map(mois => ({ groupe: g, mois, ...indicators(facts, g, [mois]) })));
  const windows = Object.fromEntries(groups.map(g => [g, {
    reference: indicators(facts, g, pilot.reference),
    fin: indicators(facts, g, pilot.decision),
  }]));

  // KPI-06: hours reallocated ÷ hours freed. Hours freed in a month = (reference time − month time) × closed dossiers ÷ 60.
  const refMinutes = windows.pilote.reference.kpi01;
  const realloc = mois => data.reaffectations.filter(r => r.mois === mois && pilotCells.includes(r.cellule_id)).reduce((a, r) => a + r.heures, 0);
  const kpi06Monthly = pilot.pilot.map(mois => {
    const m = monthly.find(x => x.groupe === 'pilote' && x.mois === mois);
    const freed = ((refMinutes - m.kpi01) * m.clos) / 60;
    return { mois, heuresLiberees: freed, heuresReaffectees: realloc(mois), kpi06: ratio(realloc(mois), freed) };
  });
  const last = kpi06Monthly.filter(k => pilot.decision.includes(k.mois));
  const kpi06Fin = ratio(last.reduce((a, k) => a + k.heuresReaffectees, 0), last.reduce((a, k) => a + k.heuresLiberees, 0));
  windows.pilote.fin.kpi06 = kpi06Fin;

  // Effect attributable to the tool: change in the pilot cell minus change in the control cell (difference in differences).
  const change = (g, k) => windows[g].fin[k] - windows[g].reference[k];
  const effect = Object.fromEntries(['kpi01', 'kpi02', 'kpi03', 'kpi04'].map(k => [k, {
    pilote: change('pilote', k), temoin: change('temoin', k), attribuable: change('pilote', k) - change('temoin', k),
  }]));

  const P = windows.pilote;
  const checks = [
    { id: 'KPI-06', label: 'Temps libéré réellement réaffecté, sur les 3 derniers mois', value: kpi06Fin, rule: `≥ ${fr(THRESHOLDS.payback12)} %`, ok: kpi06Fin >= THRESHOLDS.payback12 },
    { id: 'KPI-01', label: 'Temps gestionnaire par dossier', value: P.fin.kpi01, rule: `≤ ${THRESHOLDS.kpi01Max} min`, ok: P.fin.kpi01 <= THRESHOLDS.kpi01Max },
    { id: 'KPI-07', label: 'Taux de correction du pré-remplissage', value: P.fin.kpi07, rule: `≤ ${THRESHOLDS.kpi07Max} %`, ok: P.fin.kpi07 <= THRESHOLDS.kpi07Max },
    { id: 'KPI-02', label: 'Délai médian, sans dégradation', value: P.fin.kpi02, rule: `≤ ${P.reference.kpi02} j (référence)`, ok: P.fin.kpi02 <= P.reference.kpi02 },
  ];
  const stop = last.every(k => k.kpi06 < THRESHOLDS.breakEven);
  const verdict = checks.every(c => c.ok) ? 'Généraliser' : stop ? 'Arrêter' : 'Prolonger et corriger';

  return {
    monthly, windows, kpi06Monthly, effect, checks, verdict, ...VERDICT_TEXT[verdict],
    // What the atelier receives: measured time after correction by the control cell, and the measured rate rounded down to the slider step.
    injection: {
      tempsCible: Math.round(30 + effect.kpi01.attribuable),
      tauxRealisation: Math.floor(kpi06Fin / 5) * 5,
      measuredTemps: 30 + effect.kpi01.attribuable,
      measuredTaux: kpi06Fin,
    },
  };
}
