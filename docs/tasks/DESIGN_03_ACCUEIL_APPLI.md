# DESIGN-03 · Accueil + application

Date : 2026-12-04. Demande utilisateur : « je n'ai jamais vu de SaaS agencé comme le mien, c'est vraiment mal fait » ; choix « Accueil + appli ». Compléments en cours de lot : agencement des sections, cartographie 4 couches trop basique, pas d'animations au défilement comme sur Awwwards, pas d'effets React Bits, manque de particules et de parallaxe. Contraintes permanentes appliquées : moteur `simulationEngine.js` intact, données inchangées, critères §13 inchangés, tours lisses, aucune dépense, aucune dépendance ajoutée, aucun contenu tiers.

## Ce qui change

| Avant (DEC-025) | Après (DEC-036) |
|---|---|
| Une seule page très longue : en-tête, 4 sections empilées, pied de page | Page d'accueil courte (`#/`) puis application à barre latérale, une page par partie : `#/cas`, `#/atelier`, `#/pilotage`, `#/detail` |
| Chaque section avait sa propre mise en page | Gabarit commun : `PageHeader` (titre, phrase d'objet, chiffres clés à droite), `PageSection` (titre h2, explication, action à droite), pager précédent / suivant |
| Navigation par défilement vers des ancres | Routage par hash (`app/src/lib/router.js`), compatible GitHub Pages ; les anciennes ancres `#section-*` et `#detail-*` mènent à la bonne page |
| Cartographie isométrique en blocs fixes | SVG piloté par les données : vue éclatée à l'apparition, flux animés entre la couche choisie et ses voisines, inspecteur au clavier (flèches, Début, Fin) |

Un seul état de paramètres pour toutes les pages : le bouton « Reporter les mesures dans l'atelier » du pilotage ouvre l'atelier avec les valeurs mesurées.

## Inspirations et réalisation

Aucun code copié ; tout est réécrit en CSS et React, sans dépendance.

| Source | Idée | Réalisation |
|---|---|---|
| SaaS (Linear, Vercel…) | Accueil court puis application à barre latérale | Barre latérale : marque, cas, 4 pages avec pastille verticale glissante, décision calculée, liens PDF / GitHub / atelier seul ; barre du haut : fil d'Ariane, badge, réinitialiser, À propos ; onglets sur mobile |
| Awwwards | Animations liées au défilement | `animation-timeline: view()` : la fenêtre produit se redresse, la phrase de conclusion s'éclaire mot par mot, les quatre parties entrent en balayage, la démarche monte ; parallaxe des visuels. Repli statique si le navigateur ne connaît pas `animation-timeline` |
| React Bits | Particles, SplitText, CountUp, TiltedCard | Particules Canvas 2D liées entre elles et décalées par le pointeur ; titre mot par mot ; compteurs ; fenêtre produit qui s'incline vers le pointeur |
| impeccable (skill) | craft-floor, layout, animate | Pas d'eyebrow au-dessus des titres, pas de grilles de cartes identiques, pas de texte en dégradé, un moment de mouvement principal par vue, boucles arrêtées hors écran, chemin « mouvement réduit » |

## Revue critère par critère

| Critère | Statut | Preuve |
|---|---|---|
| Identité sombre de l'atelier (VISUAL_CONTRACT §2, DEC-034) | Fait | Palette et polices inchangées ; captures 1440 et 390 des 5 routes relues |
| Agencement des sections | Fait, après corrections | Relecture des captures : sélecteur de profil déplacé dans l'en-tête de section (la carte de gauche était vide), chiffres clés en grille sur mobile, liens SQL du pilotage en 2 colonnes (un lien restait seul), espace insécable avant « % » dans la phrase d'accueil |
| Un seul h1 par page, noms accessibles, lien d'évitement en premier | Fait | Tests « landing + application » et « accessibility basics » |
| Animations au défilement, particules, parallaxe | Fait | Voir tableau des inspirations ; `@supports (animation-timeline: view())` |
| Boucles arrêtées hors écran | Fait | Particules et aurore pilotées par IntersectionObserver et `visibilitychange` ; flux de la carte seulement visibles à l'écran |
| Mouvement réduit | Fait | Particules : une image fixe ; titre, défilement, parallaxe et flux coupés ; la carte s'affiche ouverte d'emblée ; test « living design » (bandeau, curseur, titre, faisceau à `none`) |
| Aucun débordement horizontal | Fait, après correction | Test mobile sur accueil, cas, pilotage et détail à 390 px (largeur de page mesurée : 390 sur les 4) |
| Détecteur impeccable | Fait | `impeccable detect --json --changed` : aucune alerte |
| Scène 3D, moteur, données, critères §13 | Inchangés | Aucun fichier de la scène ni du moteur modifié ; `data-testid` conservés (nav, en-tête, héros, pilotage, détail) |
| Outils de capture | Mis à jour | Les scripts de la scène pointent vers `#/atelier` (la requête `?towers=…` reste avant le hash) ; `journey-shots.mjs` capture les 5 routes |
| Tests | Fait, après correction | npm test 24/24 ; Playwright 19/19 en suite complète (test du parcours réécrit pour les routes, test mobile étendu à 4 pages) ; class-check et build au vert. Le test mobile a trouvé un débordement du pilotage à 390 px (le tableau des 7 KPI élargissait la colonne de la grille) : corrigé par `min-width: 0` |
| Performance sur vrai GPU | Non mesurée | Rendu logiciel (SwiftShader) seulement |

## Limites

- `animation-timeline` n'existe pas encore dans Firefox et Safari : la page y reste statique, sans perte de contenu.
- L'image de l'atelier sur l'accueil (`app/public/previews/atelier-city.jpg`) est une capture de la démo : à refaire si la scène change.

## En-têtes (DEC-037, 2026-12-04)

Demande utilisateur : un en-tête aussi beau et original que le pied de page. Fichier : `app/src/components/app/Header.jsx`.

| Élément | Application | Accueil |
|---|---|---|
| Identité terminal du pied de page | Invite `ba@studio:~/sinistres/<page> $`, `~` et `sinistres` sont des liens, la page se tape à chaque changement, curseur clignotant | Marque `studio.ba` et numéros 01 à 04 en police à chasse fixe |
| Données réelles du cas | Ligne d'état à chevrons : décision calculée (lien vers le pilotage), KPI-06 mesuré, cas fictif | Puce du verdict avec KPI-06, lien vers le pilotage |
| Mouvement | Bord inférieur éclairé sous le pointeur ; barre de progression conservée | Capsule qui se resserre après 24 px de défilement ; pastille qui glisse vers le lien survolé ou focalisé ; bord éclairé |

| Critère | Statut | Preuve |
|---|---|---|
| Rendu 1440 et 390 | Fait | Captures de l'en-tête de l'accueil (haut de page et après défilement) et de l'application relues |
| Pas de flou d'arrière-plan | Fait | Fond opaque à 95 % (leçon DEC-035) |
| Mouvement réduit, pointeur grossier | Fait | Lumière désactivée hors pointeur fin ; frappe et curseur coupés (test « living design » : animation du curseur à `none`) |
| `data-testid` conservés | Fait | `persistent-header`, `compliance-badge-header`, `header-sim-reset-btn`, `modal-about-trigger` |
| Tests | Fait | Test « living design » complété (invite = page active, ligne d'état = décision calculée) |
