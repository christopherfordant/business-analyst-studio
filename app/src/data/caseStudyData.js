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

export const PROCESS_STEPS = [
  {
    step: 1,
    title: "Réception",
    shortTitle: "1. Réception",
    role: "Assuré / Gestionnaire Front",
    as_is_time: 6,
    to_be_time: 4,
    saved_time: 2,
    as_is:
      "Saisie manuelle multi-canaux (email, formulaire portail PDF, courrier numérisé). Re-saisie manuelle des coordonnées et référence police dans le progiciel de gestion.",
    to_be:
      "Canal unifié avec pré-remplissage automatique des données du contrat assuré, contrôle des doublons et accusé horodaté.",
    gain_reason:
      "Élimination des ré-identifications redondantes et affectation automatique à l'équipe dédiée selon le type de sinistre.",
    systemImpact: "Connecteur CRM assuré & GED sécurisée",
  },
  {
    step: 2,
    title: "Vérification",
    shortTitle: "2. Vérification",
    role: "Gestionnaire Règlements",
    as_is_time: 8,
    to_be_time: 6,
    saved_time: 2,
    as_is:
      "Contrôle manuel d'éligibilité de la garantie souscrite, recherche des franchises dans les conditions particulières et relances fréquentes pour pièces manquantes.",
    to_be:
      "Vérification automatisée des franchises, plafonds et relance guidée via l'espace client.",
    gain_reason:
      "Moteur de règles métier sur les exclusions immédiates et génération dynamique d'une check-list sur mesure pour l'assuré.",
    systemImpact: "Moteur de règles (Business Rules Engine) & validation de pièces",
  },
  {
    step: 3,
    title: "Instruction",
    shortTitle: "3. Instruction",
    role: "Rédacteur Sinistre",
    as_is_time: 9,
    to_be_time: 8,
    saved_time: 1,
    as_is:
      "Revue intégrale du dossier sur deux écrans scindés et recherche manuelle des barèmes d'indemnisation de référence.",
    to_be:
      "Tableau de synthèse avec suggestions pré-remplies basées sur les barèmes d'évaluation et calcul d'indemnité indicatif.",
    gain_reason:
      "Centralisation des pièces justificatives sur une vue unique et aide à l'estimation sans recalcul manuel fastidieux.",
    systemImpact: "Barème conventionnel numérisé & API estimation devis",
  },
  {
    step: 4,
    title: "Décision",
    shortTitle: "4. Décision",
    role: "Responsable d'arbitrage / Gestionnaire",
    as_is_time: 4,
    to_be_time: 3,
    saved_time: 1,
    as_is:
      "Double validation hiérarchique systématique dès que le montant estimé dépasse un seuil bas, provoquant des délais d'attente.",
    to_be:
      "Délégation d'arbitrage paramétrée sous scoring de conformité automatique et contrôle par échantillonnage interne a posteriori.",
    gain_reason:
      "Seuils d'autorisation dynamiques et piste d'audit interne réduisant les blocages de circuit sans dégrader la maîtrise du risque.",
    systemImpact: "Workflow de délégation & contrôle interne a posteriori",
  },
  {
    step: 5,
    title: "Information",
    shortTitle: "5. Information",
    role: "Gestionnaire Relation Client",
    as_is_time: 3,
    to_be_time: 3,
    saved_time: 0,
    as_is:
      "Rédaction manuelle d'un courrier type ou email explicatif après validation de la décision de prise en charge.",
    to_be:
      "Notification multicanale (SMS + notification espace assuré) et génération automatique du décompte détaillé.",
    gain_reason:
      "Volonté délibérée de maintenir 3 minutes de temps d'échange qualitatif avec l'assuré pour les dossiers complexes ou sensibles.",
    systemImpact: "Hub de notifications multicanal & espace assuré",
  },
];

export const ISOMETRIC_LAYERS = [
  {
    id: "decision",
    layerNumber: 4,
    name: "Décision & Gouvernance",
    tag: "Règles Métier",
    color: "#D1E894",
    bgDark: "#1E3628",
    description:
      "Seuils d'arbitrage délégués modulables, traçabilité des décisions et conformité interne des acceptations.",
    keyPoints: [
      "Délégation de signature dynamique",
      "Échantillonnage de contrôle interne",
      "Piste d'audit documentée",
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
    color: "#123B32",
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
