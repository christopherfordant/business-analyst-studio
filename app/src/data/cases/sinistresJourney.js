// Journey content of the claims case (detail section). Mirrors docs/cas-sinistres/ : user-stories.md, indicateurs.md, recommandation.md.
// "screen" targets an anchor of the single journey, so every need can be followed to where the demo shows it.

export const IRRITANTS = {
  'I-1': 'Ressaisie des déclarations',
  'I-2': 'Pièces manquantes découvertes tard',
  'I-3': 'Aucun suivi pour l’assuré',
  'I-4': 'Courrier rédigé à la main',
  'I-5': 'Gain de temps jamais mesuré',
  'RG-02': 'Maîtrise des montants élevés',
  'RG-06': 'Dossiers à risque hors circuit simple',
};

export const KPIS = {
  'KPI-01': 'Temps gestionnaire par dossier',
  'KPI-02': 'Délai de bout en bout',
  'KPI-03': 'Dossiers complets au premier dépôt',
  'KPI-04': 'Appels « où en est mon dossier ? »',
  'KPI-05': 'Taux de déclaration en ligne',
  'KPI-06': 'Taux de concrétisation',
  'KPI-07': 'Corrections du pré-remplissage',
};

const COMPARATOR = { label: 'Le cas · comparateur AS-IS / TO-BE', anchor: 'section-casestudy' };
const ATELIER = { label: 'Atelier · taux de concrétisation et cumul net', anchor: 'section-atelier' };
const BPMN = { label: 'Détail · BPMN TO-BE', anchor: 'detail-bpmn' };

export const TRACEABILITY = [
  { need: 'I-1', story: 'US-01', title: 'Déclarer un sinistre en ligne', priority: 'M', kpis: ['KPI-05'], screen: { ...COMPARATOR, step: 1 } },
  { need: 'I-1', story: 'US-02', title: 'Pré-remplir le dossier', priority: 'M', kpis: ['KPI-01'], screen: { ...COMPARATOR, step: 1 } },
  { need: 'I-1', story: 'US-03', title: 'Contrôler la saisie pré-remplie', priority: 'M', kpis: ['KPI-01', 'KPI-07'], screen: { ...COMPARATOR, step: 1 } },
  { need: 'I-2', story: 'US-04', title: 'Détecter les pièces manquantes', priority: 'M', kpis: ['KPI-03'], screen: { ...COMPARATOR, step: 2 } },
  { need: 'I-2', story: 'US-05', title: 'Relancer automatiquement l’assuré', priority: 'M', kpis: ['KPI-02', 'KPI-03'], screen: BPMN },
  { need: 'RG-06', story: 'US-06', title: 'Aiguiller les dossiers hors circuit simple', priority: 'M', kpis: [], screen: { ...COMPARATOR, step: 3 } },
  { need: 'RG-02', story: 'US-07', title: 'Soumettre au responsable au-dessus du seuil', priority: 'M', kpis: ['KPI-02'], screen: BPMN },
  { need: 'I-4', story: 'US-08', title: 'Générer la notification de décision', priority: 'S', kpis: ['KPI-01'], screen: { ...COMPARATOR, step: 5 } },
  { need: 'I-3', story: 'US-09', title: 'Suivre son dossier en ligne', priority: 'S', kpis: ['KPI-04'], screen: { ...COMPARATOR, step: 5 } },
  { need: 'I-5', story: 'US-10', title: 'Mesurer le temps et sa réaffectation', priority: 'M', kpis: ['KPI-01', 'KPI-06'], screen: ATELIER },
];

// Weighted options (fictional scores 1-5, weights to be validated by the sponsor). Knock-out criteria come first.
export const KNOCKOUTS = [
  { id: 'E1', label: 'Aucune décision défavorable prise par un traitement automatisé seul' },
  { id: 'E2', label: 'Données personnelles validées par le DPO' },
];
export const CRITERIA = [
  { id: 'delai', label: 'Réduction du délai pour l’assuré', weight: 30 },
  { id: 'valeur', label: 'Valeur mesurable à 12 mois', weight: 25 },
  { id: 'expo', label: 'Exposition financière et réversibilité', weight: 25 },
  { id: 'faisa', label: 'Faisabilité et adoption', weight: 20 },
];
export const OPTIONS = [
  { id: 'A', label: 'Statu quo', scores: { delai: 1, valeur: 1, expo: 5, faisa: 5 } },
  { id: 'E', label: 'Optimisation organisationnelle sans outil', scores: { delai: 2, valeur: 2, expo: 5, faisa: 5 } },
  { id: 'B', label: 'Pilote outillé', scores: { delai: 4, valeur: 3, expo: 4, faisa: 4 }, recommended: true },
  { id: 'C', label: 'Généralisation immédiate', scores: { delai: 4, valeur: 3, expo: 1, faisa: 2 } },
  { id: 'D', label: 'Décision automatisée des dossiers simples', scores: { delai: 5, valeur: 4, expo: 2, faisa: 2 }, failed: 'E1' },
];
/** Score out of 100: Σ weight × score / 5. */
export const optionScore = (option, criteria = CRITERIA) => criteria.reduce((sum, c) => sum + c.weight * option.scores[c.id], 0) / 5;
