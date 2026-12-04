# DESIGN-07 · Corrections de l'audit impeccable et Tailwind compilé

Date : 2026-12-04. Demandes utilisateur : « fais toutes les corrections dans une PR », « hésite pas à utiliser Tailwind CSS en plus », « installe-le ». Audit de départ : 14/20 (rapport local `.impeccable/audit/2026-12-04T13-00-01Z__project.md`).

## Tailwind CSS

Tailwind 3.4.17 (la version de la feuille figée `src/index.css`) est installé en dépendance de développement et branché par PostCSS. Il compile la couche `utilities` seulement (`src/tailwind.css`, `corePlugins.preflight: false`) : base, préflight et variables restent dans `index.css`, l'apparence existante ne change pas. Preuve : captures pleine page avec et sans la couche, écart de pixels égal au bruit entre deux captures identiques (accueil animé ; 0 à 286 pixels sur les autres pages). `tools/class-check.mjs` compte désormais la sortie compilée. Une classe utilitaire nouvelle fonctionne sans retoucher `index.css`.

## Corrections

| Constat de l'audit | Correction |
|---|---|
| P1 contraste : `--faint` #6F8AA6 à 4,48:1 sur les panneaux | `--faint` #7C97B3 (5,3:1 sur #142234, 4,8:1 sur #192A3C) |
| P1 contraste : rôle de l'option choisie de la carte 3,4:1 | Rôle en `--muted` sur l'option choisie (5,8:1) |
| P1 contraste : écarts verts/rouges (4,2 et 4,3:1), pastille « 0 % » (3,4:1) | emerald-400, rose-400 (5,5 / 5,8 / 4,8:1) |
| P1 texte utile < 11 px | Atelier : toute l'interface de la scène à 11 px minimum (8 et 9 px auparavant), textes de lecture à 12 px ; composants hérités : `text-[10px]` → 11 px, paragraphes `text-[11px]` → `text-xs` (12 px) ; numéros de la barre latérale, du pied de page et de l'accueil à 11 px minimum ; en-têtes de tableau et notes à 12,5 px |
| P2 cartes imbriquées (atelier ×15, cas ×2) | Les tuiles intérieures perdent leur bordure et gardent leur teinte (état positif ou négatif lisible) ; la lecture textuelle de la projection n'a plus de cadre |
| P2 niveau de titre sauté (h2 → h4) | Notes de la scène en h3 (`sceneFactory.js`, style inchangé) |
| P2 cibles tactiles | Curseurs 24 px (44 px au doigt), zone cliquable élargie des étiquettes de la scène sans changer le dessin, liens du pied de page, du fil d'Ariane et « Voir en taille réelle » à 24 px |
| P2 couleurs en dur | 106 valeurs d'app.css et journey.css remplacées par les variables existantes (`--ink`, `--teal`, `--gold`, `--panel`…) ; sélecteurs de classes utilitaires échappés laissés tels quels |
| P3 lignes longues et mots isolés | Mesure 62 ch sur les paragraphes de section, légendes et notes ; `text-wrap: pretty`, verdict équilibré |
| Classe invalide `py-0.2` | `py-0.5` |

Mobile (≤ 440 px) : la note « Projection · M12 » de la scène est masquée ; agrandie, elle chevauchait l'étiquette M12, et ses trois valeurs sont déjà sur les étiquettes et dans la ligne d'échelle sous la scène.

Laissé en place, motivé : palette turquoise sur fond sombre et halos (contrat visuel §2), logotype éclairé du pied de page (DEC-037), curseur clignotant de l'en-tête (s'arrête en mouvement réduit, testé).

## Vérifications

| Critère | Statut | Preuve |
|---|---|---|
| Détecteur rendu, 5 pages | Contraste, texte trop petit, cartes imbriquées, titre sauté : 0 | `impeccable detect` sur chaque route ; restent les alertes de palette motivées ci-dessus et un titre déséquilibré |
| Rendu 1440 et 390 | Fait | Captures de l'atelier relues ; aucun débordement ; aucune erreur JavaScript |
| Tests | Fait | npm test 24/24 ; Playwright atelier 10/10 (dont chevauchement à 4 largeurs) et parcours 9/9 ; build au vert |
| Détecteur source | Aucune alerte | `impeccable detect --json --changed` |
| Scène 3D, moteur, critères §13 | Inchangés | Seuls des calques DOM de l'atelier changent ; canevas, `simulationEngine.js` et critères intacts |

## Deuxième audit (17/20) et ses corrections

| Constat | Correction |
|---|---|
| P2 cibles : curseurs du simulateur de formules 16 px, « Voir les valeurs mois par mois » 20 px | `min-h-6` (24 px), 44 px sur écran tactile (`.sim-range`) ; `py-0.5` sur le résumé |
| P2 couleurs en dur dans les composants hérités | Palette dans `tailwind.config.js` (`studio-*` sombre, `paper-*` pour la variante claire isA) ; 199 classes arbitraires renommées. Preuve au pixel : captures du cas, du pilotage, du détail et de l'atelier identiques avant et après (0 à 2 pixels) |
| P3 titre déséquilibré, mot isolé | `text-balance` sur les titres de panneau, `text-pretty` sur les aides |
| class-check | La compilation Tailwind annoncée dans la première PR manquait (seul le commentaire avait changé) : corrigé, la sortie compilée est désormais comptée |

À noter : un changement de `tailwind.config.js` demande de relancer `npm run dev`.

Vérifications : détecteur rendu sur les 5 pages, seules restent les alertes de palette motivées ; npm test 24/24 ; Playwright 19/19 (1,7 min) ; build ; détecteur source sans alerte.

## Troisième audit (18/20) et ses corrections

| Constat | Correction |
|---|---|
| P3 nuances en dur récurrentes dans app.css et journey.css | Neuf variables nommées dans `:root` (`--slate` #8BA2C1, `--mist` #9EB8C7, `--frost` #E7F2F5, `--mint` #80E7D2, `--hover` #132234, `--dim` #8CA8B8, `--glint` #B9F3EA, `--panel-2` #152438, `--on-teal` #0A141E) ; 52 lignes passent aux variables, existantes ou nouvelles. Restent des teintes isolées (dégradés, ombres) et les sélecteurs utilitaires échappés. Preuve au pixel : cas, pilotage, détail identiques (0 à 9 pixels) ; accueil 20 107 pixels contre 19 297 entre deux captures identiques (bruit de l'animation) |
| P3 module 3D de 883 ko (250 ko compressés) | Préchargement à l'intention : survol, focus ou toucher d'un lien vers l'atelier lance le téléchargement de la scène (`usePrefetchScene`). Vérifié : aucune requête au chargement de l'accueil, les deux modules partent au survol. three.js n'est pas allégé : le cœur du moteur de rendu fait l'essentiel du poids, et toucher au rendu exposerait les critères §13 |

Vérifications : npm test sans échec ; Playwright 19/19 (1,6 min) ; build ; détecteur source sans alerte.

## Quatrième audit (18/20) et ses corrections

| Constat | Correction |
|---|---|
| P3 cibles : options « Vue légère » et « Réduire les mouvements » de l'atelier, étiquettes de 14 px | `min-height: 24px` (`atelier3d.css`) ; mesurées à 24 px après correction |
| P3 couleurs ponctuelles | Huit variables de rôle (`--raise-2`, `--track`, `--verdict`, `--teal-3`, `--teal-4`, `--focus`, `--line-teal`, `--text-soft`) ; teintes d'état du simulateur dans `tailwind.config.js` (`studio-gain/loss/risk/note`, `paper-*` pour la variante claire), plus aucune couleur arbitraire dans le JSX. Restent 39 valeurs d'usage unique dans le CSS, dont les couleurs des illustrations (sculpture de l'accueil, bandeau de la carotte), gardées locales à dessein |

Preuve au pixel : cas, pilotage, détail et simulateur de formules identiques (0 pixel), captures avant et après sur un serveur relancé pour la configuration Tailwind. Vérifications : npm test 24/24 ; Playwright 19/19 (1,4 min) ; build ; détecteur source sans alerte.

## Cinquième audit (19/20) et sa correction

| Constat | Correction |
|---|---|
| P3 couleurs en dur de la couche DOM de l'atelier (`atelier3d.css`, 70 valeurs, 59 nuances) | Palette déclarée une seule fois en tête du fichier (`--v-bg-*`, `--v-rule-*`, `--v-grey-*`, `--v-teal-*`, `--v-warm-*`, plus `--v-line`, `--v-muted`, `--v-text`), valeurs inchangées ; plus aucune couleur en dur dans les règles. Déclarée sur `:root` car l'atelier tourne aussi seul (`/atelier/`) |

Valeurs gardées exactes : regrouper les 23 gris voisins changerait des pixels, et les teintes des séries doivent rester celles de la scène 3D. Preuve au pixel : atelier à 1440 et 390 px, canevas masqué, écart égal au bruit (5 et 8 pixels contre 1 et 8 entre deux captures identiques). Vérifications : npm test 24/24 ; Playwright 19/19 (1,4 min) ; build ; détecteur source sans alerte.
