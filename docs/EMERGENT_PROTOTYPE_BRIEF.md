# Brief du comparateur Emergent
SRC-008 et SRC-009 autorisent le prototype et son brief fictif. Cette maquette ne valide pas les stacks de production. Aucun document privé, secret ou capture de conversation n'est transmis.
Le choix Emergent uniquement suit la recommandation acceptée lors de la demande d'exécution. La direction graphique ci-dessous est une proposition de travail, pas une référence artistique approuvée.

+NOUVEAU projet « Business Analyst Studio — Comparateur ». Réalise maintenant une maquette exploratoire FRONT-END soignée, en français. Un seul projet avec DEUX compositions réellement différentes, basculables par un sélecteur persistant « A · Récit » / « B · Atelier ». Ne touche à aucun projet existant. Pas d'option C. Pas de publication, connexion GitHub, backend additionnel, base, login, paiement, service IA, image générée ou gros asset. Utilise les crédits inclus disponibles ; aucun achat/recharge/upgrade. Tu peux conserver le template web disponible, uniquement son front-end pour ce travail.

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
