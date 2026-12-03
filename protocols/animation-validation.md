# Protocole — validation des animations
Référence : VISUAL_CONTRACT.md §8.
- Transition de critère : Playwright modifie un curseur, vérifie `data-render-state=animating` puis `idle` (< 15 s logiciel), valeurs finales identiques à l'inspecteur et aux annotations.
- Changements rapides : 4 valeurs consécutives → état final cohérent (test « rapid slider changes »).
- Intro caméra : présente une seule fois, absente en mouvement réduit (`emulateMedia({reducedMotion:'reduce'})` → `data-motion=reduced`).
- Ambiance : ne modifie jamais `data-render-state` (reste `idle`) ; stoppée en qualité basse, hors écran, onglet caché.
- Horizon réduit/augmenté : options du sélecteur = 2 × (horizon + 1), aucun objet orphelin.
- Captures de séquence au besoin : 3 instants (0, 375, 750 ms) avec `capture.mjs`.
