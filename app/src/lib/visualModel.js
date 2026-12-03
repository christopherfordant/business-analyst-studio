// Every edge denotes an arithmetic input, not a discovered business dependency.
import { computeSimulation, PARAM_LIMITS } from './simulationEngine.js';
const definitions = [
  ['volume', 'Volume mensuel', 'dossiers/mois', 2000, 'Nombre de dossiers traités par mois.'],
  ['initial', 'Durée AS-IS', 'min', 180, 'Durée actuelle par dossier.'],
  ['target', 'Durée cible', 'min', 180, 'Durée cible par dossier.'],
  ['hours', 'Capacité libérée', 'h/mois', 100, 'Volume × (durée actuelle − cible) / 60.'],
  ['hourly', 'Coût horaire', '€/h', 200, 'Hypothèse de coût chargé.'],
  ['capacity', 'Capacité valorisée', '€/mois', 3000, 'Capacité libérée × coût horaire ; pas une économie encaissée.'],
  ['rate', 'Réalisation', '%', 100, 'Hypothèse de concrétisation monétaire.'],
  ['gross', 'Gain réalisé brut', '€/mois', 3000, 'Capacité valorisée × taux de réalisation / 100 si elle est positive ; une perte de temps est comptée en totalité.'],
  ['cost', 'Coûts récurrents', '€/mois', 3000, 'Coûts mensuels soustraits du gain brut.'],
  ['net', 'Gain net mensuel', '€/mois', 3000, 'Gain réalisé brut − coûts récurrents.'],
  ['setup', 'Investissement', '€', 30000, 'Coût de mise en place initial.'],
  ['horizon', 'Horizon', 'mois', 60, 'Durée de projection constante.'],
  ['cumulative', 'Cumul net', '€', 30000, 'Net mensuel × horizon − investissement.'],
  ['roi', 'ROI théorique', '%', 300, '100 × cumul / investissement ; non défini si investissement nul.'],
  ['payback', 'Délai théorique', 'mois', 60, 'Investissement / net mensuel ; non défini si net ≤ 0.'],
];
const edges = [
  ['volume','hours'],['initial','hours'],['target','hours'],['hours','capacity'],
  ['hourly','capacity'],['capacity','gross'],['rate','gross'],['gross','net'],
  ['cost','net'],['net','cumulative'],['horizon','cumulative'],['setup','cumulative'],
  ['cumulative','roi'],['setup','roi'],['setup','payback'],['net','payback'],
];
export const graphDefinitions = { links: edges.map(([source, target]) => ({source, target})) };
export function formatMetric(value, unit) {
  return value == null ? 'Non défini' : `${new Intl.NumberFormat('fr-FR', {maximumFractionDigits: 2}).format(value + 0)} ${unit}`; // + 0: never display « -0 »
}
// Visual palette only (REF-3D-17): warm amber→crimson across months for capacity, aqua→blue for net.
const WARM=['#ffc24f','#ff8b2b','#f2523b','#c93a64'], COOL=['#47e6d2','#2cbcf0','#3277e8'];
function gradient(stops, t) {
  const x = Math.min(1, Math.max(0, t)) * (stops.length - 1), i = Math.min(stops.length - 2, Math.floor(x)), f = x - i;
  const [a, b] = [stops[i], stops[i + 1]].map(h => [1, 3, 5].map(k => parseInt(h.slice(k, k + 2), 16)));
  return '#' + a.map((v, k) => Math.round(v + (b[k] - v) * f).toString(16).padStart(2, '0')).join('');
}
// Uniform vertical exaggeration of the shared € scale (both series, zero unchanged); single source for scene and tools.
export const RISE = 1.2;
// Shared € scale: a pure function of the results (same 8 criteria ⇒ same scale and heights, whatever the path; q14-S4).
// Rungs follow the E12 series: two neighbours are at most 1.25× apart, so a rung change shrinks the towers by 20 % at most
// (it was 2.5× and −56 % with 4-10-25 rungs, user decision 2026-12-03, DEC-030). Heights glide to the new rung (750 ms).
export const SCALE_RUNGS = [1, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2];
export function sceneScale(results) {
  const max = Math.max(...results.projection.flatMap(p => [Math.abs(p.netCumule), Math.abs(p.capaciteCumulee)]));
  if (max <= 1000) return 1000;
  for (let k = 1000; ; k *= 10) for (const r of SCALE_RUNGS.map(x => Math.round(x * k))) if (max <= r) return r;
}
// Axis marks on a round step (1, 2, 2.5 or 5 × 10^n) so labels stay readable whatever the rung: 0, then up to 4 marks up to the scale, and one below zero.
export function sceneTicks(scale) {
  const raw = scale / 4, p = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map(x => x * p).find(x => x >= raw - 1e-9);
  const up = []; for (let v = step; v <= scale + 1e-9; v += step) up.push(v);
  return [0, ...up, -step];
}
// Why criteria may have no effect (q14-S1…S3, S5). Net = gain réalisé − costs, gain réalisé = capacity × rate when capacity > 0,
// else the whole loss (DEC-030). Each series is piecewise linear in one criterion, with at most one kink (temps initial = temps cible),
// so it is constant over the slider range iff it is unchanged at both ends and at the kink: the notes below are exact, not heuristic.
const LABELS = { volume: 'volume', tempsInitial: 'temps initial', tempsCible: 'temps cible', coutHoraire: 'coût horaire', tauxRealisation: 'taux de concrétisation' };
const sameSeries = (a, b) => a.length === b.length && a.every((v, i) => Math.abs(v - b[i]) <= 1e-9 * Math.max(1, Math.abs(v)));
function withoutEffect(params, keys, pick) {
  const base = pick(computeSimulation(params));
  return keys.filter(key => {
    const { min, max } = PARAM_LIMITS[key], kink = key === 'tempsInitial' ? params.tempsCible : key === 'tempsCible' ? params.tempsInitial : min;
    return [min, max, kink].every(v => sameSeries(pick(computeSimulation({ ...params, [key]: v })), base));
  });
}
export function explainScenario(params, results) {
  const { volume: V, tempsInitial: Ti, tempsCible: Tc, coutHoraire: H, tauxRealisation: R, coutRecurrent: C, investissement: inv, horizon } = params;
  const net = results.netMensuel, cap = results.capaciteValorisee, eur = v => formatMetric(v, '€'), notes = [];
  const capKeys = withoutEffect(params, ['volume', 'tempsInitial', 'tempsCible', 'coutHoraire'], r => r.projection.map(p => p.capaciteCumulee));
  const netKeys = withoutEffect(params, Object.keys(LABELS), r => r.projection.map(p => p.netCumule));
  const zero = [V === 0 && 'volume nul', Ti === Tc && 'temps initial et cible identiques', H === 0 && 'coût horaire nul'].filter(Boolean);
  const netWhy = [...(cap === 0 ? zero : []),
    ...(R === 0 && cap > 0 && netKeys.some(k => k !== 'tauxRealisation') ? ['taux de concrétisation à 0 % : un temps gagné ne rapporte rien sans réaffectation'] : []),
    ...(cap < 0 && netKeys.includes('tauxRealisation') ? ['le taux ne porte que sur un temps gagné'] : [])];
  const list = keys => keys.map(k => LABELS[k]).join(', ');
  if (capKeys.length) notes.push(`Sans effet sur la capacité : ${list(capKeys)} (${zero.join(', ')}).`);
  if (netKeys.length) notes.push(`Sans effet sur le cumul net : ${list(netKeys)} (${netWhy.join(' ; ')}).`);
  if (cap < 0) notes.push('Perte de productivité : temps cible supérieur au temps initial ; la perte est comptée en totalité, quel que soit le taux de concrétisation.');
  if (cap > 0 && R > 0 && net <= 0) notes.push(`Gain concrétisé (${eur(results.gainRealise)}/mois) ${net < 0 ? 'inférieur' : 'égal'} au coût récurrent (${eur(C)}/mois).`);
  const start = inv > 0 ? `Cumul net au mois 0 : −${eur(inv)} (investissement initial), donc sous le plan zéro.` : 'Cumul net au mois 0 : 0 € (aucun investissement initial), sur le plan zéro.';
  let status;
  if (net > 0) {
    const month = Math.ceil(results.delai - 1e-9), exact = Math.abs(net * month - inv) < 1e-6, late = month > horizon ? `, au-delà de l'horizon de ${horizon} mois` : '';
    status = `Gain net mensuel ${eur(net)} : ` + (inv === 0 ? 'équilibre au mois 0, bénéfice dès le mois 1.' : exact ? `équilibre exact (0 €) au mois ${month}${late}, bénéfice ensuite.` : `il repasse au-dessus du zéro au mois ${month}${late}.`);
  } else if (net === 0) status = `Gain net mensuel 0 € : ` + (inv > 0 ? 'le cumul net est constant et reste sous le zéro.' : "le cumul net est exactement à zéro sur tout l'horizon (équilibre).");
  else {
    const cause = cap < 0 ? `la perte de productivité (${eur(cap)}/mois) s'ajoute au coût récurrent` : 'la part encaissée, capacité × taux de concrétisation, ne couvre pas le coût récurrent';
    status = `Gain net mensuel ${eur(net)} : ${cause} ; ${inv > 0 ? "le cumul net reste sous le zéro sur tout l'horizon" : 'dès le mois 1, le cumul net reste sous le zéro'}.`;
  }
  const capNote = cap < 0 ? ` La capacité valorisée est aussi négative : temps cible (${Tc} min) supérieur au temps initial (${Ti} min).` : net > 0 ? '' : ' La capacité valorisée, elle, ne dépend pas du taux et reste au-dessus ou à zéro.';
  return { text: `${start} ${status}${capNote}`, notes, noEffectOnNet: netKeys, noEffectOnCapacity: capKeys };
}
export function buildVisualModel(params, results, caseData) {
  const scale = sceneScale(results), volume = caseData?.params?.volume;
  const defs = volume ? definitions.map(d => d[0] === 'volume' ? [d[0], d[1], volume.unit, d[3], volume.help] : d) : definitions;
  const buildings = results.projection.flatMap(p => [
    {id:`capacity-${p.mois}`, month:p.mois, series:'capacity', label:`M${p.mois} · Capacité valorisée cumulée`, value:p.capaciteCumulee, color:'#ff9c46'},
    {id:`net-${p.mois}`, month:p.mois, series:'net', label:`M${p.mois} · Cumul net`, value:p.netCumule, color:'#45d8ed'},
  ]).map(b => ({...b, color:gradient(b.series==='capacity'?WARM:COOL, b.month / Math.max(1, params.horizon)), unit:'€', height:4 * b.value / scale}));
  const values = [params.volume,params.tempsInitial,params.tempsCible,results.heures,params.coutHoraire,
    results.capaciteValorisee,params.tauxRealisation,results.gainRealise,
    params.coutRecurrent,results.netMensuel,params.investissement,params.horizon,results.cumul,results.roiTheorique,results.delai];
  const nodes = defs.map(([id,label,unit,reference,description], i) => {
    const value = values[i];
    const y = 1 - 2 * (i + 0.5) / definitions.length;
    const angle = i * Math.PI * (3 - Math.sqrt(5));
    const r = Math.sqrt(1 - y*y);
    return {id,label,unit,value,reference,description,
      radius: value == null ? .075 : .075 + .16 * Math.min(1, Math.abs(value) / reference),
      color:value == null ? '#8596a7' : value < 0 ? '#ff8b76' : i % 2 ? '#40e8b6' : '#42caff',
      position:[3.05 * r * Math.cos(angle), 3.05*y, 3.05 * r * Math.sin(angle)]};
  });
  return { buildings, nodes, links: graphDefinitions.links, scale };
}
