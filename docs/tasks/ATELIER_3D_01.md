# TASK-007 — Intégration 3D dans Atelier B

Spécification approuvée par la demande d'exécution : docs/ATELIER_3D_BRIEF.md.
Exécution directe, skills writing-plans/executing-plans/TDD ; pas de nouvelle orchestration. Suivi existant conservé.

## Contraintes et décision de réalisation
L'éditeur Emergent expose les fichiers en lecture seule ; « Ouvrir dans VS Code » ouvre une offre payante. Aucun abonnement souscrit. Sources React et CSS récupérées depuis la sourcemap publique du bundle de notre prototype. Reprise locale dans app/ ; adaptation du serveur de développement à Vite pour éviter l'installation du scaffold CRACO et de ses dépendances inutilisées. React 19 et composants de l'application conservés. Ce choix de packaging n'est pas une validation de stack de production. Aucune écriture distante ou publication présumée.

## Plan ordonné et critères
1. Récupérer les sources existantes et les styles compilés ; sauvegarder leur provenance. Livrable app/src et app/README. Préserver A, B, les huit paramètres et le moteur.
2. Écrire puis exécuter les tests du contrat visuel avant son implémentation : valeurs initiales et réalisation 100 %, unités homogènes, négatifs, zéro, ROI/délai non définis, identité stable et relations explicites. Fichier app/tests/visualModel.test.js puis app/src/lib/visualModel.js. Les résultats existants sont l'unique source des métriques calculées.
3. Créer app/src/components/visuals/SceneViewport.jsx, sceneFactory.js et atelier3d.css. Three.js chargé à la demande ; matériaux procéduraux originaux, ville à deux séries mensuelles EUR et graphe des dépendances arithmétiques. Échelle commune de ville, zéro visible, pas de fausse topologie métier. Rendu à la demande, interpolation bornée, suspension hors écran, libération GPU, mouvement réduit et repli tableau.
4. Intégrer AtelierVisualizations.jsx dans CompositionAtelier.jsx et mettre B par défaut dans App. Ajouter sélection clavier, valeurs/units, focus/survol/clic, caméra et critères synchronisés. Garder les contrôles et les calculs existants.
5. Vérifier build, suite numérique, interactions réelles Playwright desktop/mobile, reset, négatifs/indéfinis, repli et mouvement réduit. Comparer captures/références ; documenter les écarts et l'impossibilité éventuelle de mettre à jour Emergent gratuitement.

## Risques à vérifier
- Changements rapides : interpoler depuis l'état courant sans déplacement aléatoire.
- Horizon réduit : supprimer les anciens objets et conserver les identités des mois restants.
- Chiffres négatifs : colonnes sous la ligne zéro, pas de valeur absolue présentée comme gain.
- Accès GPU indisponible/perdu : tableau accessible et message visible ; aucune page blanche.
- Mobile et clavier : sélection lisible sans dépendre d'un survol, contrôle caméra séparé des sliders.

## Journal / preuves
- Inspection : projet distant inactif, 1,20 crédit gratuit affiché ; accès VS Code payant observé. Aucune soumission supplémentaire.
- Références REF-3D-17/23 rouvertes visuellement. Les textures et polices exactes ne sont pas fournies ; reconstruction procédurale, fidélité à comparer sans revendiquer une copie exacte.
- Sourcing : https://www.midjourneycompendium.ch/categories/infographics ; documentation primaire https://threejs.org/docs/pages/WebGLRenderer et https://threejs.org/manual/pages/rendering-on-demand.html . Aucun asset tiers acheté ni image de référence envoyée à un service externe lors de cette reprise.

## Relais Claude — RELAY-CLAUDE-01 (2026-12-01)
Relais de quota Codex → Claude autorisé par l'utilisateur ; verrou ATELIER-3D-01 repris par Claude. État vérifié avant action : aucun commit, run Playwright antérieur aux dernières modifications donc non probant.

### Essai Blender : piste de rendu retenue
Travail de l'utilisateur/Codex sur les bâtiments, conservé et documenté. `app/tools/build_towers.py` (Blender 4.3/5.1 local, géométrie originale, aucun asset payant) génère `app/public/models/{monolith,terraced,crystal}.glb` : chaperon de toit modelé, pilastres et canaux en relief, biseaux. Matériaux nommés `Facade_*`/`Roof_*` recolorés à l'exécution. `artifacts/atelier-3d/towers-studio.blend` + `blender-towers-studio.png` = scène source et rendu studio de contrôle. Chaque mois clone un modèle (`mois % 3`) ; la hauteur reste animée par l'application. Éclairage : HDR `studio_small_09_1k.hdr` (Poly Haven, CC0 — provenance à confirmer au registre des références). Décision Claude (réversible) : garder ; repli automatique sur tours procédurales si un .glb échoue (`data-geometry="procedural-towers"`).

### Finition visuelle Claude
- Réseau : bloom UnrealBloomPass (force .85, rayon .55, seuil .12), 7 grands cercles décoratifs bleu/vert, liens teintés par le nœud source, tone mapping désactivé sur cette scène (ACES écrasait le fond et révélait le bord du canvas), fond vignette peint dans la scène.
- Étiquettes : déchevauchement à chaque rendu (sélection puis profondeur prioritaires) ; les nœuds masqués restent dans le sélecteur et le tableau.
- Ville : valeurs négatives teintées corail `#ff8b76` (sens identique à la légende réseau) et mât inversé sous la base ; légende mise à jour.

### Correspondance données/objets
| Objet | Donnée (source unique : résultats du moteur) | Encodage |
|---|---|---|
| Tour orange/rouge `capacity-M` | `projection[M].capaciteCumulee` (€) | hauteur = 4 × valeur / échelle commune ; échelle = max(|valeurs|) arrondi au millier, ≥ 1 000 € |
| Tour cyan/bleue `net-M` | `projection[M].netCumule` (€) | même échelle ; < 0 sous la grille, teinte corail |
| Grille dorée | zéro | référence visuelle |
| Globe, socle, tuiles, cercles | aucune | décor, signalé dans la légende |
| 15 nœuds réseau | 8 paramètres + heures, capacité valorisée, gain brut (capacité × taux / 100), net, cumul, ROI, délai | rayon = magnitude / référence propre (plafonnée) ; bleu/vert ≥ 0, corail < 0, gris non défini |
| 16 liens | entrées arithmétiques des formules | aucune causalité ni poids métier |

### Vérifications (après lecture de 31431.jpg, 36547.jpg et ANALYSIS_GUIDE)
Dimensions applicables : relations, cohérence aval, réversibilité (reset), concurrence (changements rapides), UX/accessibilité. Non applicables : droits, cycle de vie, traçabilité, confirmation (simulateur local sans persistance ni action destructive).
- `npm test` : 5/5. `npm run build` : OK, avertissement taille du chunk 3D différé (801 kB, GeoJSON inclus).
- `npx playwright test` (Edge, SwiftShader, 1440 et mobile) : 7/7 avant, puis 7/7 après les modifications Claude.
- Captures : city-baseline.png (négatifs), city-positive.png, network-positive.png ; planches compare-city-ref17.png et compare-network-ref23.png.

### Écarts et limites
- Ville : skyline moins dense que REF-17 et pas de quartier de cubes inférieur, par choix (seuls 24 bâtiments porteurs de données) ; globe plus plat ; textes illisibles de la référence non reproduits.
- Réseau : 15 nœuds contre ~30 dans REF-23 (topologie non inventée) ; pas d'étiquettes permanentes pour tous les nœuds.
- Performances mesurées uniquement en rendu logiciel SwiftShader ; aucun débit d'images GPU annoncé. Bloom non testé sur GPU réel.
- Gain brut calculé dans visualModel (produit simple) plutôt que lu dans les résultats du moteur.
- Aperçu Emergent non mis à jour (version locale seule) ; polices et matériaux exacts des références non identifiés.

## Fidélité 02 — revue ChatGPT appliquée (2026-12-02, Claude, verrou ATELIER-3D-02)
Source : conversation « Traduction en texte » de l'application ChatGPT Classic, lue par capture de fenêtre (PrintWindow) et défilement souris, sans saisie. Les images d'exemple de la section 2 ne se sont pas chargées dans la capture : non consultées. Aucun outil Computer Use ni navigateur disponible dans la session.

### Demandes reçues → traitement
| Demande (ChatGPT) | Réalisé | Preuve / justification |
|---|---|---|
| Éclairage cinématographique | clé chaude avant-gauche, contour cyan arrière-droit, rebond corail, HDR studio, brouillard, ACES | v2-final/*.png |
| Couleurs en dégradés, pas « majoritairement roses » | palette mensuelle ambre→cramoisi / aqua→bleu (visualModel), négatifs = teinte de série assombrie, seuls toit et mât corail | city-default.png |
| Bâtiments variés et détaillés | 3 tours Blender instanciées, largeur/profondeur/gabarit variés, shader dégradé + liseré Fresnel | — |
| Composition organique, globe intégré | globe hémisphérique dans le socle (verre, bague dorée), skyline en arc, plateau inférieur | compare-ref17-before-after.png |
| Profondeur, matériaux riches | GTAO, ombres, brouillard ; socle cartographique, verre, laiton | — |
| Particules, cubes, annotations flottantes | 360 particules, 150 cubes, ~380 petits immeubles (instanciés, décor), panneaux de texte réels | légende « décor sans données » |
| Bloom | bloom sélectif (seuil .88) sur sommets et pins | — |
| GSAP | non ajouté : interpolation existante + intro caméra suffisent, pas de dépendance | décision réversible |
| InstancedMesh | tours : 1 InstancedMesh par (gabarit, matériau) ; décor instancié | perf.json |
| Pixelmatch/SSIM | `tools/fidelity.py` (numpy) : SSIM + palette + vivacité + détail + contraste | fidelity/metrics-final.json |
| Séparer données et art | `cityArt.js` (décor, aucune donnée) / `sceneFactory.js` (tours de données) ; moteur intact | tests 5/5 |

### Mesures (GTX 1050, Edge ANGLE D3D11, `tools/measure-gpu.mjs`, 150 trames de rotation, plafond vsync 33,3 ms par paire)
| Cas | Avant | Après |
|---|---|---|
| Ville, horizon 12, 1440×1000 | 33,3 ms (p95 33,7) | 33,4 ms (p95 36), qualité high |
| Ville, horizon 60, 1440×1000 | 51,4 ms (p95 63,3) ≈ 39 i/s | 34,1 ms (p95 40,9) ≈ 59 i/s |
| Ville, horizon 60, 1920×1080 | — | 33,7 ms (p95 36,6), tas JS 27 Mo |
Qualité adaptative : rendu logiciel détecté → low ; médiane > 40 ms → AO coupé ; > 45 ms → bloom, ambiance coupés. Ambiance 30 i/s, suspendue hors écran, onglet caché et mouvement réduit.

### Fidélité mesurée vs REF-17 (crop 1024×606)
| Rendu | SSIM | Palette | Vivacité | Détail | Contraste |
|---|---|---|---|---|---|
| Avant (v1) | 0,244 | 0,473 | 0,69 | 0,54 | 1,05 |
| Après, M12 positif | 0,213 | 0,545 | 0,73 | 0,90 | 0,94 |
| Après, horizon 60 | 0,199 | 0,564 | 0,92 | 1,28 | 1,01 |
SSIM est dominé par la position des masses et du fond : faible discriminant entre illustration et scène 3D, à ne pas lire comme régression.

### Vérifications
`npm test` 5/5 ; build OK ; Playwright 8/8 (nouveau test : changements rapides, annotations = inspecteur, emplacements d'instances après horizon 60→1) ; GPU réel : sélection au clic d'une tour instanciée = capacity-12 / 3 600 €, qualité high, aucune erreur console ; mobile 390 px cadré.

### Écarts résiduels (non conformes à ce stade)
- Densité : REF-17 est une masse continue de centaines de barres ; à horizon 12 il n'existe que 26 objets de données. Pas de fausses barres ; le décor reste bas et mat pour ne pas imiter des données. Densité proche seulement à horizon 60.
- Échelle : la skyline occupe moins le cadre que la référence ; exagération verticale commune ×1,3 seulement.
- Pins de hauteur constante (la variation de la référence serait lue comme une valeur).
- Fidélité exacte des matériaux/polices non établie ; textes de la référence illisibles remplacés par des valeurs réelles.
- 60 i/s soutenus démontrés en rotation scriptée headless ; pas de mesure en usage interactif prolongé ni sur iGPU si Windows attribue Edge au GPU intégré.

## Fidélité 03 — contrat visuel, supervision ChatGPT, v3→v5 (2026-12-02, Claude, verrou ATELIER-3D-03)
Contrat : VISUAL_CONTRACT.md (critères §13 inchangés ; une tentative de reformuler F-SKY a été refusée et annulée : la décision revient à l'utilisateur). Protocoles : protocols/*.md.

### Changement de stratégie (stagnation v2)
Composition refaite au lieu de micro-réglages : globe au premier plan (partiellement encastré), skyline derrière lui ; socle en L plein (globe) + **vitrine de verre** où descendent les négatifs (le socle ne s'enfonce plus que si une perte dépasse la profondeur de la vitrine ; auparavant le cumul net M0 = −investissement faisait toujours couler globe et socle) ; caméra choisie par recherche systématique (`app/tools/camera-search.mjs`) sous contrainte F-GLO et élévation §3 (≈30°).

### Échanges ChatGPT (mécanisme réel : `tools/chatgpt_bridge.ps1`, preuves `artifacts/atelier-3d/chatgpt/`)
- Envoi 1 (planche v3 + question) : composé (01-composed.png), envoyé, réponse lue (a1/). Retenu : rapprocher skyline/globe, encastrer le globe, matériaux moins filaires, rugosité variée, socle stratifié, grille discrète, cubes −50 % en amas, étiquettes légères. Écarté : caméra plus basse (contrat 30–40°), globe −20 % (testé : F-GLO 0,092 < 0,12, rétabli à r 2,45), tiges décoratives (D1), seuils « V4 » proposés (indicatifs, contrat inchangé).
- Envoi 2 (planche v4) : réponse lue (a2/). Retenu : monolithes (canaux et vitrage teintés comme la façade), sommets dorés/cyan lumineux, sol doré minéral (rugosité variable), relief sculpté montant vers la vitrine, ombres de contact (GTAO renforcé). Non fait : remplacement complet des tours Blender (contrat §5) ; terrain entièrement sculpté au-delà du relief doux.

### Verdict par critère (v5-a, preuves `artifacts/atelier-3d/fidelity/v5-a/`, planche `fidelity/compare-ref17-v1-v2-v5.png`)
| Critère | Mesure | Seuil | Verdict |
|---|---|---|---|
| F-PAL | 0,580 | ≥ 0,55 | conforme |
| F-VIV | 0,90 | ≥ 0,85 | conforme |
| F-DET | 1,06 | 0,80–1,30 | conforme |
| F-CON | 0,94 | 0,85–1,15 | conforme |
| F-SKY | 0,142 | ≥ 0,30 | **non conforme** : 26 objets de données à horizon 12 ; plafond ≈ 0,16 sur tous les cadrages testés. Ancrage REF-17 (0,33) estimé par boîte englobante de la masse alors que la mesure officielle est une union de boîtes : incohérence à trancher par l'utilisateur. |
| F-GLO | 0,124, entier | ≥ 0,12 | conforme |
| F-SSIM | 0,276 (v1 0,244 approx. ; v3-e 0,288) | informatif, non-régression > −0,05 | respecté |
| F-ART | 2 revues ChatGPT + revue Claude | aucun écart majeur non traité | **partiel** : densité de skyline, terrain encore plutôt plan, sol orange dominant selon ChatGPT |
| P1 | 33,35 / 36,8 ms, high (1080p, h60) | ≤ 34,5 / ≤ 42 | conforme |
| P2 | 27,6 Mo | ≤ 150 Mo | conforme |
| F1 | tests 5/5, build, Playwright 8/8 | 100 % | conforme |
| F2 | 0 erreur (1 avertissement HLSL ANGLE) | 0 | conforme |
| D1 | décor ≤ 0,6 u sans pin ni étiquette | — | conforme (code) |
| D2 | négatifs dans la vitrine sous la grille zéro + « −2 200 € » | — | conforme (city-default.png) |
| A1 | tests transitions/réduit/rapides | — | conforme |
| N1 | déchevauchement des étiquettes réseau | 0 | conforme (par construction + capture) |
| R1 | revues 1 et 2 | traitées/justifiées | conforme |
| K1 | moteur intact, tests | — | conforme |
Conclusion : **pas de conformité intégrale** (F-SKY, F-ART partiel).

### Skills (protocols/skills-and-tools.md)
Installés et détectés en session : Superpowers (15), UI/UX Pro Max, Impeccable (sans hook, télémétrie off), Spec Kit v1.4.6 (9 skills + .specify) ; copies Codex dans `.agents/skills/`. Utilisation effective : UI/UX Pro Max (recherche locale exécutée, résultats 2D non applicables à la scène 3D) ; Spec Kit CLI (`specify version`, init testé à blanc). Superpowers/Impeccable : détectés, non chargés dans cette unité (pas de besoin démontré). Ajouts utiles : pixelmatch/pngjs (diff entre itérations), scikit-image (SSIM gaussien).

## Fidélité 04 — prompt ChatGPT « Exécution V6 » (Claude, 2026-12-02)
Échanges ChatGPT réels (tools/chatgpt_bridge.ps1, preuves `artifacts/atelier-3d/chatgpt/q3–q6.txt`, `a3-r00.png`, `a4/`, `a5/`, `a6-r00.png`) :
- q3 F-SKY : ChatGPT recommande l'option 1 (même méthode boîte englobante pour référence et rendu, seuil 0,30 conservé) + indicateur de densité F-SKY-02. **Non appliqué au contrat** : en attente d'accord explicite de l'utilisateur. Mesure ajoutée à titre informatif dans `scene-metrics.mjs` (`info_skyline_bbox_footprint`).
- q4 : prompt V6 en 6 actions (terrain, tours, skyline, matériaux, éclairage, contrôle).
- q5 revue v6-f : « progression très faible » ; P0-1 socle asymétrique continu, P0-2 tours pleines.
- q6 A/B tours : B (lisses) retenue par défaut, à affiner (−20–30 % largeur, biseaux fins). Remarque « 33 ms = 30 i/s » erronée : chaque échantillon couvre deux trames (≈ 60 i/s), à lui préciser.

Modifications :
- Skyline : axe gauche → droite reculant légèrement (`AXIS` dans sceneFactory.js), séries en quinconce (voie Net devant), placement déterministe. Un axe diagonal (v6-a) masquait la série Net : rejeté.
- Terrain : pente continue du bord vers la vitrine et le globe (`terrainY`), crête ≤ 0,58 u. Anneau autour du globe (v6-c) rejeté : palette 0,54, base du globe masquée, reflet blanc.
- Tours : `smoothTemplates()` (3 gabarits extrudés pleins, biseaux fins, chapeau lumineux, `widthScale` .76) par défaut ; tours Blender de l'utilisateur conservées via `?towers=blender` (écart au §5 du contrat signalé à l'utilisateur). `data-geometry` = `smooth-towers`.
- Outils : `QUERY` (variable d'environnement) pour capture/metrics/measure-gpu.

### Verdict par critère (v6-h, `artifacts/atelier-3d/fidelity/v6-h/`, planches `compare-ref17-v5-v6.png`, `compare-ref17-towers-AB.png`)
| Critère | v5-a | v6-h | Seuil | Verdict |
|---|---|---|---|---|
| F-PAL | 0,580 | 0,582 | ≥ 0,55 | conforme |
| F-VIV | 0,90 | 0,93 | ≥ 0,85 | conforme |
| F-DET | 1,06 | 1,04 | 0,80–1,30 | conforme |
| F-CON | 0,94 | 0,97 | 0,85–1,15 | conforme |
| F-SKY (union, contrat) | 0,142 | 0,126 | ≥ 0,30 | **non conforme** (boîte englobante informative 0,276) |
| F-GLO | 0,124 entier | 0,124 entier | ≥ 0,12 | conforme |
| F-SSIM | 0,276 | 0,273 | non-régression > −0,05 | respecté |
| F-ART | — | — | aucun écart majeur | **non conforme** : P0-1 socle asymétrique non traité |
| P1 (1080p h60) | 33,35 / 36,8 | 33,84 / 39,5 high | ≤ 34,5 / 42 | conforme |
| P2 | 27,6 Mo | 25,7 Mo | ≤ 150 | conforme |
| F1 | 5/5, 8/8 | 5/5, build, 8/8 | 100 % | conforme |
| D2 | — | négatifs dans la vitrine + « −2 200 € » (city-default) | — | conforme |
Conclusion : progrès mesuré (vivacité, contraste, tours), **pas de conformité intégrale**. Prochaine action : P0-1 (socle asymétrique continu reliant globe et skyline, retrait des quadrillages décoratifs hors plan zéro), puis revue ChatGPT.

## Fidélité 05 — socle asymétrique et cohérence critères → tours (Claude, 2026-12-02)
Demande utilisateur : « demande à ChatGPT la suite et continue ; vérifie la cohérence : chaque critère doit faire varier le diagramme bâton ».

### Cohérence critères → tours
Outil `app/tools/coherence.mjs` (preuve `artifacts/atelier-3d/coherence.json`) : pour chacun des 8 paramètres, une hausse et une baisse depuis la réinitialisation (16 cas) ; vérifie nombre de tours = 2 × (horizon + 1), valeur = moteur (`capaciteCumulee` / `netCumule`), hauteur = valeur × 4 / échelle × RISE, signe, tableau de données, positions stables, et qu'au moins une tour change.
Constat avant correction : valeurs toutes cohérentes, mais l'échelle se recadrait sur la plus haute tour à chaque changement ; un critère proportionnel (ex. coût horaire ×2) doublait valeurs **et** échelle, les tours de capacité gardaient la même hauteur à l'écran.
Correction : échelle stable (`fitScale`, `stableScale` dans `visualModel.js`, mémorisée dans `AtelierVisualizations.jsx`, effacée par « Réinitialiser ») : conservée tant que tout tient et occupe ≥ 25 % ; agrandie seulement si une tour sortirait du cadre. Une baisse de critère réduit maintenant visiblement les tours (ex. coût horaire 30 → 15 : plus haute tour 90 % → 55 % du cadre). Moteur intact. Test unitaire ajouté (6/6). Résultat : 16/16 cas conformes. Limite : une hausse qui dépasse le cadre agrandit l'échelle ; la plus haute tour reste alors près du haut, et le changement se lit sur l'échelle affichée et sur les autres tours.

### Socle (plan ChatGPT q7 → `a7/`)
Silhouette extrudée asymétrique (`OUTLINE`, arrondie autour du globe, pans coupés), terrain triangulé indexé dans le contour retombant à 0 sur les bords (`terrainY` avec distance au contour, pente adoucie à droite contre un reflet du contre-jour), strates et liseré doré sur le contour (`offsetOutline`), quadrillages décoratifs retirés (fond de vitrine, sol) ; plan zéro conservé. Avertissements `toNonIndexed` supprimés.

### Mesures v7-c (`fidelity/v7-c/`, planche `compare-ref17-v6-v7.png`)
Palette 0,553 (≥ 0,55, en baisse) ; vivacité 0,88 ; détail 1,04 ; contraste 0,98 ; SSIM 0,280 ; globe 0,124 entier ; F-SKY union 0,126 (**non conforme**), boîte englobante 0,276 (informatif). GTX 1050 1080p h60 : 33,66 / 38,7 ms high (≈ 59 i/s) ; tas 23 Mo. Tests 6/6, build, Playwright 8/8, cohérence 16/16. F-ART : revue ChatGPT 8 en cours.

## Fidélité 06 — matériau minéral du terrain (Claude, 2026-12-02)
Revues ChatGPT q8–q10 (`artifacts/atelier-3d/chatgpt/a8/`, `a9/`, `a10/`). q8 : « progrès structurel réel », garder v7-c ; P0 : refaire le matériau du terrain, le mesurer isolément.
- `mineralMaterial()` (cityArt.js) : texture de détail propre (grain, relevés), shader GLSL ocre → sable → or selon altitude et pente, lueur chaude au pied de la vitrine et autour du globe, reflets teintés, auto-illumination teintée ; valeurs en espace **linéaire** (les premières versions v8-a/b étaient pâles : couleurs sRGB utilisées comme linéaires). Petits immeubles décoratifs plus saturés.
- Mesure du terrain isolé (REF `560,480,900,600` vs rendu `440,330,640,440`) v7-c → v8-j : palette 0,48 → 0,64 ; teinte 16° → 24° (REF 30°) ; saturation 0,58 → 0,57 (REF 0,66).
- q9 : ChatGPT garde v8-h et propose de déplacer 70 % des cubes vers les flancs. Testé (v8-i) et **rejeté sur ses propres critères** (palette 0,496, terrain 0,53, détail 0,80). Conservé : hauteur des cubes du contrebas plafonnée à 0,6 u (D1 : ils atteignaient 0,73 u, défaut antérieur) et exclusion calée sur le contour.
- q10 : ChatGPT garde v8-j et qualifie le fond bleu-pétrole contractuel d'« obstacle majeur » à F-PAL : contradiction potentielle entre §4 (fond) et F-PAL global ≥ 0,55. **Décision utilisateur requise.** Mesure informative (pas un critère) : palette hors fond sombre (V > 70) v7-c 0,650, v8-j 0,607.
- Outil : `tools/chatgpt_bridge.ps1` descend désormais la conversation avant chaque envoi (un envoi q8 avait échoué).

### Verdict v8-j (`fidelity/v8-j/`, planche `compare-ref17-v7-v8.png`)
F-PAL 0,529 **non conforme** (v7-c 0,553) ; F-VIV 0,94 ; F-DET 0,99 ; F-CON 1,00 ; SSIM 0,283 ; F-GLO 0,124 entier ; F-SKY union 0,126 **non conforme** ; F-ART : écarts restants (éclairage local au pied des tours selon q10). Tests et performances : voir ci-dessous.
Vérification finale (v8-k = v8-j + texture minérale allégée) : une première passe Playwright a échoué 8/8 (canvas jamais affiché) : la texture de détail peignait 260 dégradés plein cadre 1024², ce qui bloquait la page en rendu logiciel. Corrigé (512 px, taches limitées à leur boîte, grain écrit en ImageData) : scène prête en 11 s sous SwiftShader. Résultats v8-k : tests 6/6, build, **Playwright 8/8**, cohérence 16/16, GTX 1050 1080p h60 **33,39 / 35,8 ms high** (≈ 60 i/s), tas 24,6 Mo ; palette 0,531 (**non conforme**), vivacité 0,95, détail 0,99, contraste 1,00, SSIM 0,283 ; terrain isolé palette 0,653 ; globe 0,124 entier ; F-SKY union 0,126 (**non conforme**). Planche : `compare-ref17-v7-v8.png`. Prochaine action (q10) : éclairage local au pied des tours (ambre/cramoisi, halo cyan série Net), puis revue ChatGPT.

## Fidélité 07 — plan zéro et ancrage des tours (Claude, 2026-12-02)
Question utilisateur : pourquoi le taux de concrétisation à 0 fait passer des tours sous le plan, pas le volume. Cause (moteur intact) : cumul net(m) = (capacité × taux/100 − coût récurrent) × m − investissement ; au mois 0 il vaut −investissement ; à taux 0 le gain mensuel vaut −100 €, donc Net reste entre −1 000 € et −2 200 €. Le volume agit surtout sur la capacité, positive tant que temps cible ≤ temps initial. Question reformulée et envoyée à ChatGPT (q11 → `chatgpt/a11/`), qui a rédigé le protocole exécuté.
- Outil `app/tools/zero-anchor.mjs` : **24/24 conformes** (`artifacts/atelier-3d/zero-anchor.json`, captures `zero-anchor/`). Plan zéro mesuré constant (grille à y = 0,006 en monde pour éviter le scintillement ; tours à y = 0).
- Défauts trouvés et corrigés : (1) une tour à 0 € était une lamelle centrée sur le plan (±0,006 u) → posée sur le plan ; (2) « Réinitialiser » avec des paramètres déjà par défaut ne mémorisait pas l'échelle stable → recalage forcé (`scaleEpoch`) ; (3) la note affirmait à tort que la capacité restait positive quand temps cible > temps initial → message corrigé et contrôlé.
- Ajout UI : note `scene-net-note` sous l'échelle (investissement au mois 0, mois de passage au-dessus du zéro calculé, ou « reste sous le zéro », capacité négative expliquée).
- Décision utilisateur : tours lisses conservées par défaut (DEC-022 ; VISUAL_CONTRACT §5 mis à jour, critères §13 inchangés).
- Vérification : tests 6/6, build, Playwright 8/8, cohérence 16/16, zero-anchor 24/24. Protocole inscrit dans `protocols/visual-fidelity.md`.

## Fidélité 08 — halos au pied des tours et skyline en forêt (Claude, 2026-12-02)
ChatGPT q12 (`chatgpt/a12/`) : plan V9 ; recommandation palette à soumettre à l'utilisateur : « conserver le fond bleu-pétrole et remplacer F-PAL global ≥ 0,55 par une mesure chromatique de la scène 3D hors arrière-plan, seuil recalé sur REF-3D-17 selon une méthode identique, validé explicitement avant application ». **Non appliquée** (accord explicite requis).
- V9 (v9-c) : InstancedMesh de halos additifs (1 draw call) au pied des tours positives et sous la pointe des négatives ; aucune lumière dynamique. Skyline isolée (REF `220,250,800,560` vs rendu `230,10,580,250`) palette 0,392 → 0,421, vivacité 0,83 → 0,85. ChatGPT q13 (`a13/`) : « conserve la V9-c » ; P0 suivant : composition de la skyline (escalier trop régulier).
- v10-b : décalages déterministes de profondeur et latéraux par tour dans `slot()` (bornés par l'espace libre). Défaut antérieur trouvé : à partir de l'horizon 48, des tours de voies voisines se chevauchaient (jusqu'à −0,15 u) ; corrigé en bornant la profondeur à l'espacement réel des voies (`o.depth`). Nouvel outil `app/tools/overlap.mjs` (écart minimal 0,027 u à h60), ajouté au protocole.
- Vérification v10-b : tests 6/6, build, Playwright 8/8, zero-anchor 24/24, cohérence 16/16, chevauchement 0 ; GTX 1050 1080p h60 33,38 / 36,1 ms high ; palette 0,535 (**non conforme**), vivacité 0,96, détail 1,03, contraste 1,00 ; globe 0,124 entier ; F-SKY union 0,129 (**non conforme**). L'escalier à horizon 12 vient des données (cumuls croissants), hauteurs inchangées.

## Interactions 09 — logique et interactions des 8 critères (Claude, 2026-12-02)
Demande utilisateur : avis de ChatGPT sur les décisions en attente, et vérification des interactions entre critères. ChatGPT q14 (`chatgpt/a14/`) : A1 (F-PAL hors arrière-plan) **accepter**, risque : masquer une mauvaise harmonie avec le fond, garder la mesure globale en indicateur secondaire ; A2 (F-SKY boîte unique) **accepter**, risque : une skyline dispersée pourrait satisfaire le critère, garder un indicateur de densité. « Ces décisions corrigent la méthodologie, mais ne valident pas automatiquement la V10-b » (0,277 < 0,30). **Non appliquées** (accord explicite requis).
- Moteur intact. Échelle déterministe `sceneScale` (paliers 1 000, 4 000, 10 000, 25 000, 40 000, 100 000… €) ; remplace `fitScale`/`stableScale`/`scaleEpoch` (Fidélité 05 et 07), qui dépendaient de l'historique. Limite : au passage d'un palier, une hausse peut raccourcir les tours (volume 100 → 400 : 90 % → 58 % du cadre), l'échelle affichée l'indique.
- `explainScenario` : textes perte / équilibre / bénéfice distincts ; critères « sans effet » et cause ; perte de productivité ; gain absorbé par le coût récurrent (`scene-interactions`).
- Défauts corrigés : texte « -100 €/mois » écrit en dur (faux si coût récurrent ≠ 100), « -0 » affichable, « Δ +0 min ». Inchangé : `formatEUR` du moteur.
- Nouveau `app/tools/interactions.mjs` : 252/252 configurations, deux ordres identiques 252/252, 16 cas limites, 6 séquences, 0 échec (`interactions.json`). Couverture par paires : pas toutes les combinaisons de trois critères ou plus.
- Vérification v11-a : tests 9/9, build, Playwright 8/8, cohérence 16/16, zero-anchor 24/24, chevauchement 0 ; GTX 1050 1080p h60 33,39 / 39,8 ms high ; F-SKY union 0,129 (**non conforme**), boîte 0,277. Horizon 60 tient désormais dans le cadre.

## Cadrage et décisions 10 (Claude, 2026-12-02)
ChatGPT q15 (`chatgpt/a15/`) : A1 accepter **sous conditions** (masque par segmentation réelle, pas de seuil de luminosité ; 24 × 8 ; seuil à calibrer sur des variantes de REF-17 jugées acceptables) : « aucun seuil définitif ne peut être honnêtement fixé », garder F-PAL à 0,55. A2 accepter : boîte clippée à l'écran, ≥ 0,30, densité ≥ 90 % de celle de REF-17 (à approuver), 0 tour coupée ; v11 non conforme. Rien appliqué.
- Constats (scénario de départ, 1440 × 1000) : haut des deux plus hautes tours hors cadre (−0,067) ; globe coupé en bas (1,078) car le socle s'enfonce avec le Net négatif. F-GLO n'était mesuré qu'au taux 100 % ; « globe entier » ne vaut donc que pour ce cas. Élévation caméra mesurée 29,8° (contrat 30–40°).
- Recherche de cadrage (243 candidats, 3 élévations × 9 cibles × 9 reculs, FOV 30°) : aucune solution ne garde tours entières (marge 5 %), globe entier et F-GLO ≥ 0,12 ; meilleur cas globe 0,074 (deux scénarios) ou 0,080 (cas positif). Caméra **inchangée**, arbitrage utilisateur requis.
- Ajout : message temporaire au changement de palier d'échelle (`scene-scale-notice`, 6 s) + test. Mode « échelle verrouillée » proposé par ChatGPT : non fait.
- Vérification : tests 9/9, build, Playwright 9/9, cohérence 16/16, zero-anchor 24/24, interactions voir ci-dessus.

## Fidélité 11 — cadrage V12 et légende V13 (Claude, 2026-12-02)
Prompts ChatGPT q16 (`chatgpt/a16/`) et q17 (`chatgpt/a17/`), exécutés sur délégation utilisateur (DEC-023). Méthode relue (images 31431/36547, ANALYSIS_GUIDE) : objectif cadrage + légende ; invariants moteur, plan zéro, tours lisses, proportion des hauteurs.
- V12 : RISE 1,7 → 1,2 (constante unique `visualModel.js`, outils alignés) ; socle enfoncé de 0,262 u au plus, la vitrine s'approfondit ; vitrine, contour et skyline élargis, globe déplacé, caméra 31,3°. Recherche conjointe (recuit) avec contrainte « Net au moins aussi visible qu'avant ». **v12-a rejetée** : tous les seuils passaient (palette 0,554) mais le globe cachait le Net.
- V13 : légende 4 entrées superposée (liste, symboles ▲▼▬ + texte) ou bandeau compact si scène < 760 px, dans la scène Ville ; repères mois et euros en HTML, masqués en cas de collision (à horizon 12 au départ, M9 et M12 le sont). Fond discret ajouté aux panneaux. Test Playwright : textes, échelle, horizon, aucun chevauchement à 390/768/1024/1440.
- Mesures v13-b : F-SKY boîte 0,304 (**≥ 0,30**), densité 0,93 (0,91 si REF non recadrée ; position de la boîte REF reconstruite, le décor dans la boîte compte), 0 tour coupée, marge haute 5,3 % ; F-GLO 0,124 entier (départ 0,127). Le départ donne F-SKY 0,299 (hors scénario contractuel). Sans panneaux HTML : palette **0,52 non conforme**, vivacité 1,00, détail 1,00, contraste 1,01, SSIM 0,267. Avec panneaux : palette 0,58 (artefact, non retenu).
- Vérification : tests 9/9, build, Playwright 10/10, interactions 252/252, zero-anchor 24/24, cohérence 16/16, chevauchement 0 ; GTX 1050 1080p : h12 33,26 / 33,7 ms, h60 33,39 / 36,4 ms high.
- Verdict ChatGPT v12-b : base fonctionnelle, pas version artistique définitive. F-ART non clos. Revue V13 par ChatGPT non faite.

## Fidélité 12 — palette V14 et première passe artistique V15 (Claude, 2026-12-02)
- V14-b : sol ramené au bleu-pétrole, globe ambré (médiane 184,112,57 ; cible 148,90,34), verre moins brillant. Palette sans panneaux 0,52 → **0,629 (≥ 0,55)**. Une première variante (v14-a) passait aussi mais rendait le globe rose : rejetée.
- ChatGPT q18 (`chatgpt/a18`, `a18b`) sur v14-b : F-ART **non conforme** (plateau vide, éclairage uniforme, aspect plastique, terrain plat). Trois corrections appliquées et mesurées une par une :
  P1 globe (fissures, taches, côtes sombres, relief, limbe assombri) ; P0 relief (bourrelet autour du globe, dune à arête, flanc avant ombré, pic ≤ 0,58 u, hors vitrine) ; P2 blocs regroupés en quartiers, plateau inférieur 75 → 150 cubes.
- Écartés ou corrigés en cours : reflet cyan du globe (carte de rugosité) ; v15-c contraste 0,83 ; bloc blanc à l'origine (instances non placées, `carpet.count`) ; Net plus masqué en v15-f, d'où blocs abaissés devant la vitrine. Fond du panneau Scénario opacifié (cubes derrière).
- Nouvel outil `app/tools/net-occlusion.mjs` : deux captures, tapis affiché puis masqué. Net masqué par le décor, scénario de départ : 5,1 % (v14-b) → 3,0 % (v15-g).
- Mesures v15-g : palette 0,599, vivacité 1,00, détail 1,07, contraste 0,89 (≥ 0,85), SSIM 0,263 (−0,007 vs v14-b) ; F-SKY boîte 0,304, densité 0,94, 0 tour coupée ; globe 0,124 entier. Départ : F-SKY 0,299 (hors scénario contractuel).
- Vérification v15-g : tests 9/9, build, Playwright 10/10, cohérence 16/16, zero-anchor 24/24. Interactions 252/252 et chevauchement 0 mesurés sur v15-f (seules la hauteur des blocs de décor et l'opacité d'un panneau ont changé ensuite). GTX 1050 1080p high : ville h12 33,43 / 33,6 ms, h60 33,25 / 36 ms (reprises 33,5 / 38,9 et 33,32 / 37) ; réseau h60 une mesure aberrante 36,54 / 53,1 ms, puis deux reprises 33,3 / 33,8 ms.
- ChatGPT q19 (`chatgpt/a19`) sur v15-g : F-ART **non conforme**, écart majeur sur les quatre rubriques (skyline isolée du globe, ombres peu profondes, terrain lisse et vitrine artificielle, plateau étendu devant les tours). Correction suivante proposée : éclairage directionnel chaud, moins d'ambiante, ombres de contact ; risque : négatifs assombris. Limite reconnue : densité, irrégularité et organisation libre des tours de REF-17 non reproductibles sans dénaturer les données.
- Retour arrière : `fidelity/v14-b/src/`, `fidelity/v15-g/src/`.

## Fidélité 13 — V16 à V19, arrêt des itérations F-ART (Claude, 2026-12-03)
Demande utilisateur : continuer avec les prompts de ChatGPT, ne revenir que pour une décision critique. Images de méthode relues avant le lot. Envoyés à ChatGPT : captures, métriques, réglages d'éclairage ; aucun code source ni donnée personnelle.
- Banc d'essai `app/tools/light-lab.mjs` (variantes appliquées à la scène vivante, sources intactes) ; luminance des négatifs et occultation mesurées sur un masque Net fixe. `net-occlusion.mjs` cible le tapis par son nom (`carpet`) ; `overlap.mjs` attend 1,2 s (un échec −0,004 u venait d'une mesure en pleine transition : 3 reprises conformes, code de placement identique).
- V16 (q20/a20, éclairage, une variable par étape) : hémisphère 0,36/0,30/0,24, azimut de la clé ±15/30/45°, rugosité des parois, dégradé du fond 0/4/8 % : effet nul ou pertes assombries, **rejetés** ; GTAO 0,55 → 0,85 **conservé**. Conclusion : écart structurel.
- V17 (initiative Claude, mesurée séparément) : bord du socle en diagonale du globe vers l'arrière-droit, cubes au pied du socle (150 → 210), couvercle du plan zéro bleu-pétrole (gris doré avant), fond de vitrine plus sombre, façades des négatifs 0,36 → 0,56 pour compenser. ChatGPT q21 : éclairage et finition sans écart majeur, « garder V17-d ».
- V18 (q21) : espacement −10/−15/−20 % → F-SKY 0,267/0,250/0,232 < 0,30, **rejeté** ; équivalent retenu : tours plus larges (facteur 0,76 → 0,86), F-SKY 0,308, densité 0,97 ; 0,96 chevauche, rejeté. Globe déplacé de 0,1 à 0,3 u : Net plus masqué sans gain, rejeté. Micro-relief et texture élargie : effet nul, rejetés.
- ChatGPT q22 sur v18-a : éclairage, matériaux, proportions, finition **sans écart majeur** ; composition **écart majeur** (rupture globe/skyline). V19 rampe minérale globe → vitrine, 3 variantes : aucun gain, rejetée ; consigne de ChatGPT : arrêter les itérations, les contraintes structurelles limitent la fidélité.
- État retenu **v18-a** (`fidelity/v18-a/src/`). Mesures : palette 0,623, vivacité 0,99, détail 1,06, contraste 0,94, SSIM 0,269 ; F-SKY 0,308 (départ 0,303), densité 0,97, 0 tour coupée, marge haute 5,2 % ; globe 0,124 entier ; Net occulté 2,8 % (v15-g 3,0) ; luminance des négatifs 99,6 (v15-g 95,9).
- Vérification v18-a : tests 9/9, build, Playwright 10/10 (une passe lancée en parallèle avec les mesures GPU : 8/10, les deux tests repassent seuls puis la suite complète seule 10/10), cohérence 16/16, zero-anchor 24/24, interactions 252/252, chevauchement 0 (écart minimal 0,016 u) ; GTX 1050 1080p high : h12 33,22 / 33,6 ms, h60 33,38 / 35,2 ms, réseau 33,3 / 33,8 ms.
- **F-ART non conforme** (composition). Décision utilisateur requise : accepter l'écart ou lever une contrainte (caméra, hauteur du décor D1, position du globe).
- Décision utilisateur (DEC-024) : v18-a acceptée, écart de composition accepté ; F-ART reste formellement non conforme, critère inchangé.
- Provenance HDR consignée (`references/README.md`) : Poly Haven CC0, MD5 et taille identiques à l'API officielle.

## Échange ChatGPT q27 (2026-12-04)
Revue artistique du portfolio entier (pas de la scène 3D) : synthèse, application et écarts dans docs/tasks/DESIGN_05_ESTHETIQUE.md. ChatGPT recommande explicitement de ne rien changer à la scène Three.js.
