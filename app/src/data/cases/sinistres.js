// Claims-handling case (fictional), described in docs/cas-sinistres/. Conforms to atelier-case/1.
const REPO = 'https://github.com/christopherfordant/business-analyst-studio/blob/main/docs/cas-sinistres';

export const sinistresCase = {
  contract: 'atelier-case/1',
  id: 'sinistres',
  title: 'Gestion des sinistres simples',
  shortTitle: 'Sinistres',
  summary: 'Une cellule pilote traite 100 dossiers de sinistres habitation simples par mois. Faut-il outiller le traitement, et à quelles conditions ?',
  fictional: true,
  item: { singular: 'dossier', plural: 'dossiers' },
  defaults: {
    volume: 100, tempsInitial: 30, tempsCible: 24, coutHoraire: 30,
    coutRecurrent: 100, investissement: 1000, tauxRealisation: 0, horizon: 12,
  },
  params: {
    volume: { label: 'Volume mensuel de sinistres', unit: 'dossiers/mois', help: 'Dossiers traités chaque mois par la cellule pilote (100 par défaut, fictif).' },
    tempsInitial: { label: 'Temps AS-IS', unit: 'min', help: 'Temps gestionnaire par dossier dans le processus actuel (30 min par défaut, fictif).' },
    tempsCible: { label: 'Temps cible (TO-BE)', unit: 'min', help: 'Temps gestionnaire visé après outillage (24 min par défaut, fictif).' },
    coutHoraire: { label: 'Coût horaire chargé', unit: '€/h', help: 'Coût employeur horaire d’un gestionnaire sinistres (30 €/h par défaut, fictif).' },
    coutRecurrent: { label: 'Coût récurrent des outils', unit: '€/mois', help: 'Licences, connecteurs et hébergement (100 €/mois par défaut, fictif).' },
    investissement: { label: 'Investissement initial (cadrage & build)', unit: '€', help: 'Cadrage, ateliers et développement initial (1 000 € par défaut, fictif).' },
    tauxRealisation: { label: 'Taux de concrétisation', unit: '%', help: 'Part des heures libérées réaffectée à une activité mesurable (0 % par défaut, hypothèse prudente).' },
    horizon: { label: 'Horizon d’analyse', unit: 'mois', help: 'Durée de la projection financière (12 mois par défaut).' },
  },
  sources: [
    { label: 'Synthèse en 2 pages (PDF)', href: `${REPO}/synthese-ba.pdf` },
    { label: 'Cadrage', href: `${REPO}/cadrage.md` },
    { label: 'Atelier avec les gestionnaires', href: `${REPO}/atelier-gestionnaires.md` },
    { label: 'Processus AS-IS / TO-BE (BPMN)', href: `${REPO}/processus.md` },
    { label: 'User stories', href: `${REPO}/user-stories.md` },
    { label: 'Indicateurs', href: `${REPO}/indicateurs.md` },
    { label: 'Cadrer l’IA', href: `${REPO}/ia-et-donnees.md` },
    { label: 'Recommandation', href: `${REPO}/recommandation.md` },
    { label: 'Recette', href: `${REPO}/recette.md` },
    { label: 'Déploiement', href: `${REPO}/deploiement.md` },
    { label: 'Données et SQL', href: `${REPO}/donnees/README.md` },
  ],
};
