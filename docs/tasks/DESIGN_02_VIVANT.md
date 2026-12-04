# DESIGN-02 · En-tête, pied de page et onglets vivants

Date : 2026-12-03. Demande utilisateur : de l'originalité dans l'en-tête, le pied de page et l'animation des onglets ; s'inspirer de herdr.dev, Awwwards, 21st.dev et React Bits. Seule contrainte posée : ces inspirations. Les contraintes permanentes du projet restent appliquées (moteur, données, critères §13, aucune dépense, aucun contenu tiers).

## Inspirations et ce qui en est repris

Aucun code n'est copié : chaque effet est réécrit en CSS et en quelques lignes de React, sans dépendance ajoutée.

| Source | Idée | Réalisation dans le portfolio |
|---|---|---|
| herdr.dev | Esthétique terminal, sections numérotées, compteurs, bandeau défilant, pied de page en colonnes | Marque `studio.ba` avec curseur clignotant ; onglets numérotés 01 à 04 ; ligne de terminal `ba verdict` dans le pied de page ; bandeau des chiffres du cas ; 4 colonnes (marque, parcours, livrables, projet) |
| Awwwards | Indicateur d'onglet qui glisse, barre de progression de lecture, logotype géant, titres qui apparaissent au défilement | Pastille unique qui glisse avec un léger rebond (en-tête bureau et mobile, AS-IS/TO-BE, profils, BPMN) ; barre de progression turquoise vers or ; « Business Analyst Studio » en très grand, contour fin, éclairé sous le pointeur ; titres de section en fondu flouté |
| 21st.dev | Cartes à bordure lumineuse, faisceau qui parcourt une bordure | Lumière sous le pointeur dans les cartes (démarche, graphiques, documents, terminal) ; faisceau sur les cartes de décision, activé au survol |
| React Bits | SpotlightCard, Magnet, ShinyText, BlurText | Boutons principaux attirés par le pointeur ; reflet sur « Explorer le cas », sur le bouton de l'atelier et sur le verdict « Généraliser » (une fois à l'apparition, puis au survol) ; titres en BlurText |

## Revue critère par critère

| Critère | Statut | Preuve |
|---|---|---|
| Identité sombre de l'atelier conservée (VISUAL_CONTRACT §2, DEC-034) | Fait | Palette et polices inchangées ; captures desktop 1440 et mobile 390 relues |
| Animations limitées à transform et opacity quand elles tournent en continu | Fait | Bandeau et pastille en transform ; faisceau, reflet du verdict et anneau du logo déclenchés (survol, apparition) ; point « en direct » statique ; bandeau arrêté hors écran |
| Défilement fluide préservé | Fait, après corrections | Problèmes trouvés par les tests et corrigés : (1) flou d'en-tête (`backdrop-blur`) recalculé à chaque image pendant l'animation de la pastille, retiré (fond déjà opaque à 90 %) ; (2) la pastille sautait de section en section pendant un défilement commandé : elle va désormais directement à la destination et l'observateur attend la fin du défilement (`journey:navigate`, `scrollend`) ; (3) ombre floue de la pastille retirée |
| Aucun débordement horizontal | Fait, après correction | Une pastille masquée gardait son ancienne position et élargissait la page (395 px à 390, 815 px à 768) : taille remise à zéro et groupe rogné (`overflow: clip`). Test de la légende de l'atelier au vert |
| Délai du test « detail » | Délai porté de 20 à 45 s, assertion inchangée | Mesure : sur main, le lien vers l'atelier mettait déjà 19,4 s (une image de ~10 s au réveil de la scène 3D en rendu logiciel) ; même règle que DEC-029 |
| Mouvement réduit respecté | Fait | Test « living design » : bandeau, curseur et faisceau à `none` ; attraction des boutons et lumière désactivées par le script ; règle existante `transition-duration:0s` |
| Pointeur fin seulement pour la lumière et l'attraction | Fait | `matchMedia("(pointer: fine)")` dans `useLivingSurfaces.js` |
| Clavier, focus visible et noms accessibles | Fait | Liens du parcours gardent leur nom « 1 · Le cas » (aria-label) ; test « accessibility basics » au vert ; `focus-ring` sur tous les nouveaux liens |
| Scène 3D, moteur, données, data-testid, critères §13 | Inchangés | Aucun fichier de l'atelier ni du moteur modifié |
| Tests | Fait | npm test 24/24 ; Playwright 19/19 en suite complète (nouveau test « living design ») ; class-check et build au vert |
| Performance sur vrai GPU | Non mesurée | Mesures faites en rendu logiciel (SwiftShader) seulement |
