// Every edge denotes an arithmetic input, not a discovered business dependency.
const definitions = [
  ['volume', 'Volume mensuel', 'dossiers/mois', 2000, 'Nombre de dossiers traités par mois.'],
  ['initial', 'Durée AS-IS', 'min', 180, 'Durée actuelle par dossier.'],
  ['target', 'Durée cible', 'min', 180, 'Durée cible par dossier.'],
  ['hours', 'Capacité libérée', 'h/mois', 100, 'Volume × (durée actuelle − cible) / 60.'],
  ['hourly', 'Coût horaire', '€/h', 200, 'Hypothèse de coût chargé.'],
  ['capacity', 'Capacité valorisée', '€/mois', 3000, 'Capacité libérée × coût horaire ; pas une économie encaissée.'],
  ['rate', 'Réalisation', '%', 100, 'Hypothèse de concrétisation monétaire.'],
  ['gross', 'Gain réalisé brut', '€/mois', 3000, 'Capacité valorisée × taux de réalisation / 100.'],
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
// Coarse rungs instead of an exact fit, so a criterion change visibly moves the bars inside a rung; the scale label tells when it changes.
export function sceneScale(results) {
  const max = Math.max(...results.projection.flatMap(p => [Math.abs(p.netCumule), Math.abs(p.capaciteCumulee)]));
  if (max <= 1000) return 1000;
  for (let k = 1000; ; k *= 10) for (const r of [4, 10, 25].map(x => x * k)) if (max <= r) return r;
}
// Why criteria may have no effect on each other (q14-S1…S3, S5). Net = V × (Ti − Tc) × H × R − costs: a factor at zero hides the others.
export function explainScenario(params, results) {
  const { volume: V, tempsInitial: Ti, tempsCible: Tc, coutHoraire: H, tauxRealisation: R, coutRecurrent: C, investissement: inv, horizon } = params;
  const factors = [
    { keys: ['volume'], label: 'volume', zero: V === 0, cause: 'volume nul' },
    { keys: ['tempsInitial', 'tempsCible'], label: 'temps', zero: Ti === Tc, cause: 'temps initial et cible identiques' },
    { keys: ['coutHoraire'], label: 'coût horaire', zero: H === 0, cause: 'coût horaire nul' },
    { keys: ['tauxRealisation'], label: 'taux de concrétisation', zero: R === 0, cause: 'taux de concrétisation à 0 %' },
  ];
  const masked = list => list.filter(f => list.some(o => o !== f && o.zero));
  const onNet = masked(factors), onCapacity = masked(factors.slice(0, 3)), because = list => list.filter(f => f.zero).map(f => f.cause).join(', ');
  const cap = results.capaciteValorisee, net = results.netMensuel, eur = v => formatMetric(v, '€'), notes = [];
  if (onCapacity.length) notes.push(`Sans effet sur la capacité : ${onCapacity.map(f => f.label).join(', ')} (${because(factors.slice(0, 3))}).`);
  if (onNet.length) notes.push(`Sans effet sur le cumul net : ${onNet.map(f => f.label).join(', ')} (${because(factors)}).`);
  if (cap < 0) notes.push(`Perte de productivité : temps cible supérieur au temps initial${R > 0 ? ' ; augmenter le volume, le coût horaire ou le taux aggrave le cumul net' : ''}.`);
  if (cap > 0 && R > 0 && net <= 0) notes.push(`Gain concrétisé (${eur(cap * R / 100)}/mois) ${net < 0 ? 'inférieur' : 'égal'} au coût récurrent (${eur(C)}/mois).`);
  const start = inv > 0 ? `Cumul net au mois 0 : −${eur(inv)} (investissement initial), donc sous le plan zéro.` : 'Cumul net au mois 0 : 0 € (aucun investissement initial), sur le plan zéro.';
  let status;
  if (net > 0) {
    const month = Math.ceil(results.delai - 1e-9), exact = Math.abs(net * month - inv) < 1e-6, late = month > horizon ? `, au-delà de l'horizon de ${horizon} mois` : '';
    status = `Gain net mensuel ${eur(net)} : ` + (inv === 0 ? 'équilibre au mois 0, bénéfice dès le mois 1.' : exact ? `équilibre exact (0 €) au mois ${month}${late}, bénéfice ensuite.` : `il repasse au-dessus du zéro au mois ${month}${late}.`);
  } else if (net === 0) status = `Gain net mensuel 0 € : ` + (inv > 0 ? 'le cumul net est constant et reste sous le zéro.' : 'le cumul net est exactement à zéro sur tout l\'horizon (équilibre).');
  else status = `Gain net mensuel ${eur(net)} : la part encaissée, capacité × taux de concrétisation, ne couvre pas le coût récurrent ; ${inv > 0 ? 'le cumul net reste sous le zéro sur tout l\'horizon' : 'dès le mois 1, le cumul net reste sous le zéro'}.`;
  const capNote = cap < 0 ? ` La capacité valorisée est aussi négative : temps cible (${Tc} min) supérieur au temps initial (${Ti} min).` : net > 0 ? '' : ' La capacité valorisée, elle, ne dépend pas du taux et reste au-dessus ou à zéro.';
  return { text: `${start} ${status}${capNote}`, notes, noEffectOnNet: onNet.flatMap(f => f.keys), noEffectOnCapacity: onCapacity.flatMap(f => f.keys) };
}
// caseData (optional, atelier-case/1): the volume node takes the case's unit and wording; other nodes are case-independent.
export function buildVisualModel(params, results, caseData) {
  const scale = sceneScale(results), volume = caseData?.params?.volume;
  const defs = volume ? definitions.map(d => d[0] === 'volume' ? [d[0], d[1], volume.unit, d[3], volume.help] : d) : definitions;
  const buildings = results.projection.flatMap(p => [
    {id:`capacity-${p.mois}`, month:p.mois, series:'capacity', label:`M${p.mois} · Capacité valorisée cumulée`, value:p.capaciteCumulee, color:'#ff9c46'},
    {id:`net-${p.mois}`, month:p.mois, series:'net', label:`M${p.mois} · Cumul net`, value:p.netCumule, color:'#45d8ed'},
  ]).map(b => ({...b, color:gradient(b.series==='capacity'?WARM:COOL, b.month / Math.max(1, params.horizon)), unit:'€', height:4 * b.value / scale}));
  const values = [params.volume,params.tempsInitial,params.tempsCible,results.heures,params.coutHoraire,
    results.capaciteValorisee,params.tauxRealisation,results.capaciteValorisee * params.tauxRealisation / 100,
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
