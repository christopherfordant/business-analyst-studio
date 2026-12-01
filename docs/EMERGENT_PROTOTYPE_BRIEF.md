# Brief du comparateur Emergent
SRC-008 et SRC-009 autorisent le prototype et son brief fictif. Cette maquette ne valide pas les stacks de production. Aucun document privé, secret ou capture de conversation n'est transmis.
Le choix Emergent uniquement suit la recommandation acceptée lors de la demande d'exécution. La direction graphique ci-dessous est une proposition de travail, pas une référence artistique approuvée.

NOUVEAU projet « Business Analyst Studio — Comparateur ». Réalise maintenant une maquette exploratoire FRONT-END soignée, en français. Un seul projet avec DEUX compositions réellement différentes, basculables par un sélecteur persistant « A · Récit » / « B · Atelier ». Ne touche à aucun projet existant. Pas d'option C. Pas de publication, connexion GitHub, backend additionnel, base, login, paiement, service IA, image générée ou gros asset. Utilise les crédits inclus disponibles ; aucun achat/recharge/upgrade. Tu peux conserver le template web disponible, uniquement son front-end pour ce travail.

OBJECTIF : portfolio de Business Analyst, cas fictif d'assurance, exploration interactive et comparaison de deux expériences. A évoque une future architecture Next.js statique, B une future React/Vite ; ce ne sont PAS deux frameworks effectivement implémentés. Explique cette limite dans un petit volet « À propos de la comparaison ». Ne mets pas de détails de développement dans le parcours principal.

DESIGN :
A · Récit : direction éditoriale premium, ivoire chaud #F4F2EA, vert profond #123B32, accent chartreuse #D1E894, serif expressive pour gros titres et sans-serif pour UI, grille asymétrique, espace et traits fins. Hero avec label « ANALYSE MÉTIER · DONNÉES · DÉCISION », titre « Rendre les décisions métier évidentes. », texte concret et CTA fonctionnels « Explorer le cas » / « Manipuler le scénario ». À droite : diagramme isométrique SVG/CSS en couches séparées (Processus, Données, Systèmes, Décision), avec flux et détails au clic/clavier ; aspect technique soigné, profondeur et labels, pas de cubes décoratifs sans sens.
B · Atelier : bleu nuit #101B2A, surfaces #1B2B40 et turquoise #6DDCCF, typographie sans-serif nette, navigation latérale élégante, processus central, panneau de paramètres ; composition de travail interactif réellement distincte d'A, pas une simple recoloration ni dashboard de cartes génériques.
Responsive 390px/1440px sans débordement ; focus visible, vrais boutons, clavier, contrastes, texte équivalent aux diagrammes. Transitions sobres et respect prefers-reduced-motion. Aucun témoignage/client/résultat réel ou identité professionnelle inventés.

CONTENU COMMUN :
Navigation Vue d'ensemble / Étude de cas / Simulateur fonctionnelle.
Cas « Repenser le parcours d'un sinistre », badge « Cas fictif · Données simulées ». Démarche : comprendre → modéliser → comparer → recommander.
Processus illustratif Réception → Vérification → Instruction → Décision → Information. Sélecteur AS-IS/TO-BE avec changements et raisons expliqués, hypothèse temps 30→24 min ; pas de BPMN certifié ou gain client revendiqué.
Modes Recruteur / Décideur / Expert, réellement fonctionnels : synthèse courte / hypothèses et scénarios / règles et formules. Chaque mode modifie un contenu utile.

SIMULATION RÉELLEMENT FONCTIONNELLE, CALCULS PARTAGÉS ET SÉPARÉS DU RENDU :
Paramètres initiaux et bornes : volume100/mois entier>=0 ; tempsInitial30 min>=0 ; tempsCible24 min>=0 ; coûtHoraire30 EUR/h>=0 ; coûtRécurrent100 EUR/mois>=0 ; investissement1000 EUR>=0 ; tauxRéalisation0 % entre0 et100 ; horizon12 mois entier>0.
État conservé en basculant A/B ; bouton « Réinitialiser » revient exactement aux valeurs initiales. Libellés/unités/valeurs explicites et erreurs textuelles ; pas de NaN/Infinity.
heures=volume*(tempsInitial-tempsCible)/60 ;
capacitéValorisée=heures*coûtHoraire ;
netMensuel=capacitéValorisée*tauxRéalisation/100-coûtRécurrent ;
cumul=netMensuel*horizon-investissement ;
ROIthéorique=100*cumul/investissement si investissement>0 sinon non défini ;
délai=investissement/netMensuel si netMensuel>0 sinon non défini.
Afficher capacité libérée, capacité valorisée, gain monétaire hypothétique net et cumul ; détail ratio/délai et formules. Nombres français, EUR, valeurs signées et aucun arrondi intermédiaire.
État initial attendu :10h/mois,300EUR/mois capacité, -100EUR/mois net, cumul -2200EUR, ratio -220 %, délai non défini. À100% réalisation :net200EUR/mois, cumul1400EUR, ratio140 %, délai5mois.
Texte impératif : « La capacité libérée n'est pas automatiquement une économie encaissée. » Hypothèses fictives, aucune promesse. Graphique SVG synchronisé + lecture textuelle. Une cible plus lente conserve une capacité négative.

QUALITÉ / ÉCONOMIE :
Clarifier pourquoi, données liées, traçabilité, réversibilité, cohérence et accessibilité avant l'effet visuel. Ici données fictives, aucun besoin de suppression/persistance partagée. Les deux maquettes utilisent EXACTEMENT les mêmes données et calculs pour une comparaison juste.
Un seul ensemble logique ; deux compositions. Construis jusqu'à preview fonctionnelle sans questionnaire générique ni recherche longue. Je vérifierai les vrais parcours avec Playwright ; ne lance pas de suite backend inutile. Corrige seulement erreurs bloquantes observées. À la fin indique preview, fonctions réalisées, limites et fichiers principaux. Ne déploie pas publiquement.

## Correction ciblée après QA initiale
Correction ciblée après ma QA Playwright sur la preview. Ne reconstruis pas le projet et n'ajoute pas de fonctionnalités. 19 contrôles du moteur ont RÉUSSI : 10h/300EUR/-100EUR/-2200EUR au départ ; taux100%=200EUR net/1400EUR cumul/140%/5mois ; état A/B partagé, reset8variables, volume0, investissement0, cible plus lente. Préserve ces invariants.

Écarts observés à corriger uniquement :
1. Dans SharedSimulator, à1440px dans B, les4cartes KPI sont trop étroites : +300EUR/mois et -100EUR/mois dépassent les cartes. Grille1col sur petit écran,2colonnes ailleurs sauf largeur de contenu suffisante ; min-width:0, unités sur ligne séparée si besoin, aucun chevauchement ni valeur tronquée.
2. Graphique cumul initial : la série commence à -1000EUR mais l'étiquette visible affiche +1000EUR («1000 €»). Affiche le montant SIGNÉ -1000 et vérifie que tous les repères correspondent aux coordonnées et valeurs du tracé, y compris scénario positif.
3. Contenu caseStudyData et compositions : enlever les affirmations non étayées « immersion auprès de12gestionnaires », conformité ACPR, convention IRSI/CIDRE, seuil réglementaire1200EUR et piste audit100%. Garder un cas GENERIQUE et FICTIF, avec activités envisagées/hypothèses, jamais une mission réellement réalisée ou une conformité garantie. « cible réaliste »=>« cible hypothétique ». « règles/formules auditées »=>« règles/formules explicites ». Aucun faux client ou enquête terrain.
4. Mettre un titre d'onglet descriptif « Business Analyst Studio — Comparateur » et description, remplacer titre générique Emergent.
5. Mobile390px : B consacre tout le premier écran à la sidebar ; rendre « Contexte et indicateurs » repliable et replié par défaut sur mobile pour accéder vite au canevas/simulateur, sans perdre les informations ni les contrôles clavier. Desktop inchangé.

Les sélecteurs data-testid existants doivent rester stables. Aucun achat/publication/GitHub/backend. Il reste7,58crédits inclus observés ; ne recharge rien. Effectue cette petite correction puis indique les fichiers modifiés et preview prête. Je vérifierai la régression depuis le navigateur ; pas de suite backend ni nouvelles fonctionnalités.

## Clarification du graphique et dernier écart de mouvement réduit
Dernier écart confirmé pendant régression : dans CompositionAtelier.jsx, le span de statut « Moteur Actif » porte class="... bg-emerald-400 animate-pulse" (ligne observée73) et son animation pulse de2000ms reste infinie alors que prefers-reduced-motion: reduce est actif. Ajoute motion-reduce:animate-none (ou règle CSS équivalente), sans changer la logique. Clarification graphique : ma première interprétation était trop stricte ; +1000EUR est bien la borne supérieure de l'axe, pas le point initial. Géométrie vérifiée : le tracé commence à -1000EUR tant avec cumul -2200 qu'avec cumul +1400. NE force pas une étiquette d'axe négative erronée. Les KPI tiennent désormais dans leurs cartes, données fictives/texte/titre/mobile sont corrigés et les calculs passent. Applique seulement cette correction d'accessibilité, puis termine ; aucun achat/déploiement.

## Navigation globale / panneau Atelier
Bug de navigation confirmé par Playwright, à corriger très localement. En B/Atelier, partir de « Canevas de Processus (5 étapes) », activer le bouton GLOBAL d'en-tête « Simulateur » (data-testid nav-tab-simulator) : après500ms il n'y a AUCUN sim-input-volume, le canevas reste affiché. L'onglet INTERNE « Simulateur Paramétrique & Formules » affiche bien les8paramètres. Inspecte App.js et CompositionAtelier.jsx pour identifier la désynchronisation puis fais correspondre navigation globale et panneau B (Simulateur=>simulateur, Étude de cas=>processus), desktop et mobile. Préserve l'état des8paramètres. Ne reconstruis pas l'app et ne délègue pas une nouvelle campagne de tests ; je teste ce parcours avec Playwright. Dernière correction uniquement, crédits inclus restants2,38 : aucun achat/recharge/publication.
