# DESIGN-05 · Esthétique, d'après la revue ChatGPT q27

Date : 2026-12-04. Demande utilisateur : « Demande à ChatGPT d'améliorer l'esthétique, puis fais-le. »

## Échange (protocols/chatgpt-communication.md)

- Conversation « Traduction en texte », titre vérifié par capture avant l'envoi.
- Envoyé : une planche de 9 captures de la démo publique (1440 px) et une question artistique (`artifacts/atelier-3d/chatgpt/q27.txt`, `q27-board.png`). Ni code, ni données personnelles.
- Réponse lue en entier par captures (`artifacts/atelier-3d/chatgpt/q27/`, planches 1 à 7, locales).

### Synthèse de la réponse

Note artistique globale subjective : 6,7/10. Diagnostic : identité cohérente, mais « entre un dashboard SaaS et un site éditorial » ; défaut principal : composition, répétition et manque de hiérarchie, pas la qualité des composants. Direction proposée : « Editorial Dark × Cinematic Data × Architectural Minimalism », en gardant couleurs, polices et scène 3D.

| Priorité | Recommandation | Impact annoncé |
|---|---|---|
| P0 | Hero éditorial asymétrique : titre à gauche 88 à 100 px, interligne 0,98, 45 % texte / 55 % illustration, 90 à 100 svh, marges 80 px | 10/10 |
| P1 | Supprimer l'effet « boîte dans une boîte » : surfaces #142234 / #192A3C, bordure rgba(109,220,207,.10), rayons 20 / 8 px, ombre 0 24px 64px rgba(0,0,0,.22), environ 50 % de bordures en moins | 9,5/10 |
| P2 | Hiérarchie typographique : hero 96, titres de section 56 à 64, titres internes 36 à 42, texte 16 à 18, chiffres 56 à 72 ; texte secondaire #A4B5C5 | 9/10 |
| P3 | Les quatre parties en chapitres visuels distincts, 320 à 420 px, 64 px d'écart, numéro de 80 px en contour | 9/10 |
| P4 | Profondeur lumineuse : halos turquoise 8 à 12 %, or 4 à 6 %, flou 120 à 180 px, grain 2 %, vignettage 15 % | 8,5/10 |
| P5 | Barre latérale 232 px, fond #0C1521, marges 20 px, liens de 48 px, état actif en turquoise à 10 %, transition 180 ms | 8/10 |
| P6 | Pilotage : décision en titre éditorial 48 px, 67,6 % en chiffre dominant 72 px, seuil en repère or, chiffres secondaires 40 px, tracés 2 px, grille à 6 % | 8/10 |
| P7 | Signature de mouvement : apparition 24 px / 600 ms, survol 4 px / 220 ms, carte 700 ms, conclusion du gris lisible au blanc, transition de page 8 px / 250 ms, pied de page 800 ms | 7,5/10 |
| Concept | « Anatomy of a Decision » : à droite du titre, une sculpture isométrique de quatre couches suspendues (processus, systèmes, données, décision), assemblage 0,8 à 1,5 s, lumière entre les couches, couche détachée au survol, décomposition au défilement ; en SVG et CSS | — |

## Ce qui a été appliqué, et les écarts

| Point | Réalisation | Écart et raison |
|---|---|---|
| P0 + concept | Hero en deux colonnes 45 / 55, titre à gauche, sculpture `HeroSculpture.jsx` : chaque couche porte des chiffres du cas (5 étapes TO-BE pleines et AS-IS en pointillé, réseau des systèmes, colonnes KPI-06 mois par mois, plateau doré « Généraliser » avec la règle) | Titre plafonné à 80 px (limite d'affichage impeccable : 6 rem) ; titre actuel conservé (« Transformer un problème métier… » proposé par ChatGPT aurait changé le texte du cas) ; espaces insécables avant « : » et « ? » |
| P1 | Valeurs reprises telles quelles (surfaces, bordure 10 %, rayon 20 px, ombre) ; bordures retirées des cartes, chiffres clés, graphiques, liens de documents, pager et options de la carte | Tableaux et figure BPMN gardent leur cadre (lisibilité des lignes) |
| P2 | Titre de page jusqu'à 60 px, titres de section 40 px, titres de chapitre 56 px, texte 16 à 18 px, chiffres 36 à 72 px, secondaire #A4B5C5 | Titres de section de l'application à 40 px plutôt que 56 à 64 : pages de travail (mode « Operate ») |
| P3 | Quatre chapitres alternés : 01 barres AS-IS / TO-BE par étape, 02 fenêtre de l'atelier, 03 colonnes KPI-06 avec seuil or et décision, 04 pile de documents | Numéros en contour gardés : ils portent l'ordre de lecture des pages |
| P4 | Halo turquoise derrière les en-têtes de page et les chapitres, or derrière le pilotage, grain 3,5 % et vignettage 15 % fixes | Grain et vignettage coupés sur la page de l'atelier : la scène 3D est mesurée contre les critères §13 |
| P5 | 232 px, #0C1521, 20 px, liens de 48 px, état actif teinté à 10 %, 180 ms | Pas de liseré vertical sur l'état actif : motif interdit par la règle impeccable (barre sur un côté d'une boîte arrondie) ; l'icône active passe en turquoise |
| P6 | « Généraliser » en Playfair 48 px, KPI-06 à 72 px avec jauge et repère or à 61,1 %, autres chiffres à 40 px, grille des graphiques à 6 %, tracé des courbes 900 ms, colonnes 650 ms décalées de 80 ms | Reflet en dégradé sur le verdict retiré (texte en dégradé interdit) ; pas de compteur animé sur les chiffres du tableau de bord (les tests lisent ces valeurs) |
| P7 | Apparition 24 px / 600 ms, survol 4 px / 220 ms, carte 700 ms, conclusion de #5C7690 au blanc, transition de page 8 px / 250 ms, pied de page 800 ms | — |

Scène 3D, moteur, données, critères §13 : inchangés. Mouvement réduit : sculpture assemblée et immobile, lumière, transitions et tracés coupés.

## Vérifications

| Critère | Statut | Preuve |
|---|---|---|
| Rendu 1440 et 390 | Fait | Captures de l'accueil (hero, chapitres, démarche, pied de page) et des pages cas, pilotage, détail relues |
| Erreurs JavaScript | Aucune | Script de capture (écoute `pageerror`) |
| Tests | Fait | npm test 24/24 ; Playwright 19/19 en suite complète ; class-check et build au vert ; largeur de page 390 px sur le pilotage mobile |
| Détecteur impeccable | 3 alertes, aucune nouvelle | Easing à rebond de la pastille remplacé par une décélération exponentielle. Conservés et motivés : Space Grotesk (police imposée par le contrat visuel), texte éclairé du logotype du pied de page (effet que l'utilisateur a pris pour modèle) |
| Performance sur vrai GPU | Non mesurée | Rendu logiciel seulement |
