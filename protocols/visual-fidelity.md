# Protocole — boucle de fidélité visuelle
Applique VISUAL_CONTRACT.md. Avant chaque lot : rouvrir references/methodology/31431.jpg, 36547.jpg et ANALYSIS_GUIDE.md (AGENTS.md §6).
1. Rouvrir la référence (REF-3D-17/23) et le dernier rendu (`artifacts/atelier-3d/fidelity/<dernier>/`).
2. Lister les écarts par rubrique du contrat (§3–§10) ; pour chacun, une cause technique supposée.
3. Corriger uniquement la couche artistique (`cityArt.js`, matériaux, lumière, caméra) ; la couche données reste intacte.
4. Capturer au vrai GPU : `node app/tools/capture.mjs <tag>` (serveur dev actif).
5. Mesurer : `python -I app/tools/fidelity.py references/original-3d/ref-17.jpg "0,209,1024,815" <rendu> -` et `node app/tools/scene-metrics.mjs`.
6. Comparer visuellement (planche côte à côte) et aux seuils §13 ; consigner dans `docs/tasks/ATELIER_3D_01.md`.
7. Si l'écart persiste après 2 itérations sans progrès mesuré : changer de stratégie (géométrie, cadrage, technique de rendu), pas de répétition de micro-réglages.
8. Consulter ChatGPT (protocols/chatgpt-communication.md) pour un regard artistique complémentaire quand l'analyse interne stagne ou avant de clore.
9. Clore seulement si tous les critères §13 sont vérifiés ; sinon documenter l'écart restant comme non conforme.
Outils de diagnostic : en dev, `host.__scene` (scène, passes, objets) permet de désactiver une couche à la fois pour isoler un artefact.

## Exigences permanentes (2026-12-02)
- Le contrat repose sur la référence originale ; ne jamais prendre un rendu intermédiaire comme cible.
- Un SSIM élevé n'est pas une preuve de conformité artistique.
- Vérifier séparément composition, éclairage, matériaux, proportions, animations, performances (une ligne de verdict par rubrique dans le journal).
- Préserver calculs financiers et interactivité (K1) ; conserver preuves et résultats de tests dans `artifacts/atelier-3d/`.

## Contrôles financiers obligatoires après toute modification du rendu financier (2026-12-02, demande utilisateur + ChatGPT q11)
Serveur de dev lancé, depuis `app/` :
- `node tools/coherence.mjs` : 8 critères × hausse/baisse (16 cas) ; valeur = moteur, hauteur = valeur × 4 / échelle × RISE, tableau, positions stables, chaque critère fait varier les tours ; échelle déterministe (`sceneScale`, paliers). Preuve `artifacts/atelier-3d/coherence.json`.
- `node tools/zero-anchor.mjs` : 8 critères × min/défaut/max (24 scénarios) ; chaque tour ancrée au zéro géométrique (|y| ≤ 1e-4, mesuré sur les matrices d'instance, toutes pièces), positives vers le haut, négatives vers le bas, valeurs nulles posées sur le plan ; plan zéro immobile avant/pendant/après l'enfoncement du socle ; note explicative conforme au moteur. Preuve `artifacts/atelier-3d/zero-anchor.json` + captures des cas limites.
- `node tools/interactions.mjs` : interactions entre critères (ChatGPT q14) ; 28 paires × min/défaut/max = 252 configurations dans les deux ordres, 16 cas limites, 6 séquences rapides ; formules indépendantes, même état final = mêmes hauteurs et même échelle, deux interfaces synchronisées, jamais NaN, Infinity ou « -0 ». Preuve `artifacts/atelier-3d/interactions.json`. Les textes « sans effet » sont contrôlés par `npm test`.
- `node tools/overlap.mjs` : aucune emprise de tour ne chevauche une autre aux horizons 12, 24, 36, 48, 60 (écart minimal > 0).
- `node tools/net-occlusion.mjs <préfixe>` : captures tapis affiché / masqué (mesh `carpet`) ; comparer les pixels Net occultés et leur luminance sur un masque fixe. Ni occultation plus forte ni négatifs plus sombres que la version retenue (v18-a : 2,8 %, 99,6).
- `node tools/light-lab.mjs <dossier> '<json>'` : variantes d'éclairage appliquées à la scène vivante (sources intactes). Ne pas lancer Playwright en même temps que des mesures GPU : la charge fait échouer des tests.
Principe : les tours sont toujours ancrées à y = 0, mais une valeur financière peut démarrer sous zéro (cumul net au mois 0 = −investissement ; capacité négative si temps cible > temps initial). Réussite exigée : 100 %.
- Palette, SSIM, détail : comparer des images **sans panneaux HTML** (`node tools/capture-clean.mjs <png>`) ; la légende gonfle la palette (0,52 → 0,58). Densité : `python -I app/tools/skyline-density.py` ; visibilité des tours : vérifier à l'œil que le globe et le socle ne cachent aucune série (les seuils ne le mesurent pas).
