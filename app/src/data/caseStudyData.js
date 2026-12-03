/**
 * Données réutilisées et partagées pour le cas d'étude
 * « Repenser le parcours d'un sinistre » (Assurance IARD / Habitation / Auto)
 */

export const CASE_STUDY_METADATA = {
  badge: "Cas fictif · Données simulées",
  title: "Repenser le parcours d'un sinistre",
  subtitle: "Instruction de déclaration dommages aux biens & conventions d'assurance",
  contextSummary:
    "Modélisation exploratoire et analyse d'impact d'un parcours de gestion de sinistres habitation simplifié. Réduction hypothétique des goulots d'étranglement administratifs tout en préservant l'écoute humaine des assurés lors des moments critiques.",
  warningNotice:
    "La capacité libérée n'est pas automatiquement une économie encaissée.",
  approachSteps: [
    {
      num: "01",
      title: "Comprendre",
      desc: "Analyse des irritants types, écoute des scénarios d'appels et identification d'hypothèses de doubles saisies répétitives.",
    },
    {
      num: "02",
      title: "Modéliser",
      desc: "Cartographie illustrative du parcours AS-IS, estimation du temps unitaire et identification des points de rupture d'information.",
    },
    {
      num: "03",
      title: "Comparer",
      desc: "Confrontation de scénarios cibles TO-BE avec arbitrages coût de mise en place, faisabilité système et charge d'équipe.",
    },
    {
      num: "04",
      title: "Recommander",
      desc: "Cadrage d'une trajectoire cible hypothétique (30 min → 24 min), modèle financier sous hypothèses de réallocation et repères d'accompagnement.",
    },
  ],
};

// Aligned with docs/cas-sinistres/processus.md (AS-IS 30 min, TO-BE 24 min ; règles RG-01 à RG-06).
export const PROCESS_STEPS = [
  {
    step: 1,
    title: "Réception",
    shortTitle: "1. Réception",
    role: "Assuré / Gestionnaire sinistres",
    as_is_time: 6,
    to_be_time: 4,
    saved_time: 2,
    as_is:
      "Déclaration reçue par téléphone ou e-mail, ressaisie intégrale par le gestionnaire dans l'outil de gestion (irritant I-1).",
    to_be:
      "Déclaration en ligne avec pièces ; le dossier est pré-rempli et le gestionnaire contrôle la saisie avant instruction (US-01 à US-03, RG-04).",
    gain_reason:
      "Le gestionnaire contrôle au lieu de saisir. Téléphone et e-mail restent possibles.",
    systemImpact: "Formulaire en ligne, extraction des champs, historique des corrections",
  },
  {
    step: 2,
    title: "Vérification",
    shortTitle: "2. Vérification",
    role: "Gestionnaire sinistres",
    as_is_time: 8,
    to_be_time: 5,
    saved_time: 3,
    as_is:
      "Complétude vérifiée à la main ; les pièces manquantes sont découvertes tard et relancées par e-mail (irritant I-2).",
    to_be:
      "Contrôle automatique des pièces attendues par type de sinistre et relance automatique ; le gestionnaire vérifie les seules alertes (US-04, US-05, RG-01, RG-03).",
    gain_reason:
      "Règles simples, sans IA : la liste des pièces est connue et stable.",
    systemImpact: "Règles de complétude, modèles de relance",
  },
  {
    step: 3,
    title: "Instruction",
    shortTitle: "3. Instruction",
    role: "Gestionnaire sinistres",
    as_is_time: 10,
    to_be_time: 10,
    saved_time: 0,
    as_is:
      "Analyse des garanties, de la franchise et du montant.",
    to_be:
      "Inchangée : le cœur du métier reste humain. Un signal de fraude ou un dommage corporel fait sortir le dossier du circuit simple (US-06, RG-06).",
    gain_reason:
      "Aucun gain visé : l'outillage libère du temps pour instruire, il ne remplace pas l'instruction.",
    systemImpact: "Aiguillage vers le circuit spécialisé existant",
  },
  {
    step: 4,
    title: "Décision",
    shortTitle: "4. Décision",
    role: "Gestionnaire / Responsable de délégation",
    as_is_time: 3,
    to_be_time: 3,
    saved_time: 0,
    as_is:
      "Accord ou refus ; au-dessus du seuil de délégation, validation par le responsable.",
    to_be:
      "Inchangée : au-dessus de 1 500 € (seuil fictif), le responsable de délégation valide toujours (US-07, RG-02).",
    gain_reason:
      "La maîtrise des montants élevés n'est pas négociée contre du délai.",
    systemImpact: "File de validation du responsable",
  },
  {
    step: 5,
    title: "Information",
    shortTitle: "5. Information",
    role: "Gestionnaire / Outil",
    as_is_time: 3,
    to_be_time: 2,
    saved_time: 1,
    as_is:
      "Courrier ou e-mail rédigé à la main ; l'assuré n'a aucun suivi visible (irritants I-3, I-4).",
    to_be:
      "Notification pré-rédigée, relue par le gestionnaire avant envoi, et suivi du dossier dans l'espace client (US-08, US-09, RG-05).",
    gain_reason:
      "Aucun courrier ne part sans relecture ; un refus est toujours motivé.",
    systemImpact: "Modèles de notification, espace client",
  },
];

export const ISOMETRIC_LAYERS = [
  {
    id: "decision",
    layerNumber: 4,
    name: "Décision & Gouvernance",
    tag: "Règles Métier",
    color: "#E8CF9F",
    bgDark: "#1E3628",
    description:
      "Le seuil de délégation reste en place, toute décision défavorable reste humaine et chaque correction est tracée (RG-02, RG-05).",
    keyPoints: [
      "Seuil de délégation inchangé : 1 500 € (fictif)",
      "Aucune décision défavorable automatisée",
      "Corrections et décisions historisées",
    ],
  },
  {
    id: "donnees",
    layerNumber: 3,
    name: "Données & Référentiels",
    tag: "Data Pipeline",
    color: "#6DDCCF",
    bgDark: "#153335",
    description:
      "Référentiel contrat unifié, historique des déclarations et typologie normalisée des dommages.",
    keyPoints: [
      "Détection des doublons potentiels",
      "Données contractuelles synchronisées sans rupture",
      "Structure normalisée des devis partenaires",
    ],
  },
  {
    id: "systemes",
    layerNumber: 2,
    name: "Systèmes & Connecteurs",
    tag: "Intégration SI",
    color: "#8BA2C1",
    bgDark: "#1A2B42",
    description:
      "Gestionnaire de polices (Core SI), API GED documentaire, hub de notifications et connecteurs applicatifs.",
    keyPoints: [
      "Orchestration asynchrone non bloquante",
      "Mode dégradé et repli manuel en cas d'indisponibilité",
      "Sécurité des pièces justificatives et respect de la confidentialité",
    ],
  },
  {
    id: "processus",
    layerNumber: 1,
    name: "Processus Métier Opérationnel",
    tag: "Expérience Équipes",
    color: "#3F7C86",
    bgDark: "#0B2620",
    description:
      "Séquence des 5 étapes opérationnelles (Réception, Vérification, Instruction, Décision, Information).",
    keyPoints: [
      "30 min → 24 min (hypothèse de -20% sur le temps de traitement unitaire)",
      "Suppression des doubles saisies répétitives",
      "Préservation du contact humain pour les situations complexes",
    ],
  },
];

export const PROFILES = [
  {
    id: "recruteur",
    label: "Recruteur",
    roleName: "Talent & Lead Recruiter",
    tagline: "Posture méthodologique, livrables concrets et rigueur de synthèse",
    summary:
      "Ce profil met en valeur la méthode d'un Business Analyst : analyse structurée du problème, formalisation d'hypothèses claires, modélisation opérationnelle sans jargon superflu et restitution financière transparente sans promesses démesurées.",
    deliverables: [
      {
        title: "Matrice d'impact AS-IS vs TO-BE",
        desc: "Décomposition du temps unitaire par étape et identification des goulots d'étranglement.",
      },
      {
        title: "Modèle économique paramétrique",
        desc: "Simulateur d'hypothèses auditable distinguant capacité brute et économie réelle réallouée.",
      },
      {
        title: "Cartographie 4 couches",
        desc: "Articulation claire entre processus métier, flux de données, systèmes d'information et gouvernance.",
      },
    ],
    highlightQuote:
      "« Un bon BA ne promet pas des économies magiques : il clarifie les hypothèses et donne aux sponsors les vrais leviers d'arbitrage. »",
  },
  {
    id: "decideur",
    label: "Décideur",
    roleName: "Sponsor Métier & Direction des Opérations",
    tagline: "Arbitrage valeur/effort, hypothèses de scénarios et prudence budgétaire",
    summary:
      "Ce profil s'adresse aux décideurs qui arbitrent les investissements d'outillage. Gagner 6 minutes par dossier ne réduit pas la masse salariale. Le gain monétaire n'existe que si la capacité dégagée est réinvestie sur la prévention ou les dossiers à forte valeur.",
    deliverables: [
      {
        title: "Analyse de sensibilité au taux de concrétisation",
        desc: "Simulation directe de 0% (aucune réallocation) à 100% (pleine productivité utile réinvestie).",
      },
      {
        title: "Délai de retour sur investissement conditionné",
        desc: "Point d'équilibre (break-even) sous réserve d'un taux de réalisation suffisant.",
      },
      {
        title: "Gestion des risques d'adoption",
        desc: "Prévention des irritants des gestionnaires et seuils de tolérance aux pannes du système.",
      },
    ],
    highlightQuote:
      "« La capacité libérée n'est un actif rentable que si l'organisation sait où la redéployer utilement. »",
  },
  {
    id: "expert",
    label: "Expert",
    roleName: "Lead Business Analyst & Architecte Fonctionnel",
    tagline: "Règles métier détaillées, formules mathématiques explicites et gestion des cas limites",
    summary:
      "Ce profil expose la mécanique exacte du système : chaque calcul mathématique est affiché en clair, les règles d'exception sont documentées et l'architecture isométrique détaille l'imbrication des couches.",
    deliverables: [
      {
        title: "Formules mathématiques explicites",
        desc: "heures = V × (Ti - Tc)/60 ; Net = CapBrute × (Taux/100) - CoûtRécurrent ; ROI = 100 × Cumul / Invest.",
      },
      {
        title: "Décomposition des 5 étapes opérationnelles",
        desc: "Temps unitaire par micro-tâche, gains estimés et repères d'arbitrage délégué.",
      },
      {
        title: "Spécification des règles d'exception",
        desc: "Contrôles anti-doublons, escalade hiérarchique et traitement des dossiers hors barème standard.",
      },
    ],
    highlightQuote:
      "« Zéro boîte noire. Toute règle de décision doit pouvoir être comprise et auditée en transparence. »",
  },
];
