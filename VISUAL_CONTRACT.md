# Contrat visuel permanent — Business Analyst Studio · Atelier B 3D
Version 1 — 2026-12-02. Demande utilisateur SRC « Mission autonomie graphique ». Applicable à Claude et Codex.
Les critères d'acceptation (§13) ne se modifient pas pour justifier un résultat insuffisant. Tout changement de critère exige une demande explicite de l'utilisateur, consignée dans docs/context/DECISIONS.md.

## 1. Références
- **Cible ville : REF-3D-17** `references/original-3d/ref-17.jpg` (obligatoire). Cadrage de comparaison : recadrage `0,209,1024,815` (1024×606).
- **Cible réseau : REF-3D-23** `references/original-3d/ref-23.jpg`.
- Provenance et conditions : `references/original-3d/INDEX.json`. Aucune vidéo de référence fournie à ce jour ; en ajouter dans `references/original-3d/` avec une entrée INDEX.
- Les images `references/methodology/*` sont une méthode d'analyse, jamais une référence artistique.

## 2. Direction artistique
Illustration infographique « cinématographique » : une ville de données isométrique qui surgit d'un globe terrestre posé dans un socle, sur fond nocturne bleu-pétrole. Rendu sculpté, lumineux, dense et profond, pas un graphique à barres. Réseau : sphère de nœuds néon bleu/vert reliés par des arcs lumineux. L'identité sombre de l'interface B entoure les scènes.

## 3. Composition et proportions (ville)
- Caméra élevée 30–40°, légèrement depuis la gauche ; perspective resserrée (FOV ≈ 30°).
- Globe en hémisphère au premier plan gauche, entièrement visible, intégré au socle (verre, bague dorée), jamais « posé sous le graphique ».
- Skyline de données au centre-droit, montant en diagonale vers le fond ; c'est la masse dominante.
- Socle épais charbon à liseré doré, dessus cartographique ; plateau inférieur de cubes colorés en avant/droite.
- Annotations flottantes (panneaux de texte fin) en haut à gauche et en bas à droite, avec des valeurs réelles.

## 4. Couleurs et dégradés
- Capacité : ambre `#ffc24f` → orange `#ff8b2b` → rouge `#f2523b` → cramoisi `#c93a64` au fil des mois.
- Net : aqua `#47e6d2` → ciel `#2cbcf0` → bleu `#3277e8`.
- Façades : dégradé vertical sombre à la base → lumineux au sommet (shader), liseré Fresnel froid.
- Négatifs : teinte de série assombrie ; seuls toit au zéro et mât inversé en corail `#ff8b76`. Jamais une dominante rose.
- Fond : vignette `#152a31` → `#0b151f`, raccord sans bord visible avec l'interface.

## 5. Matériaux et textures
Tours : monolithes lisses extrudés biseautés à sommet lumineux (`smoothTemplates`, DEC-022, décision utilisateur 2026-12-02) ; tours Blender originales (`app/tools/build_towers.py`) conservées en variante `?towers=blender`. Globe et socle : carte procédurale (GeoJSON Natural Earth domaine public) avec relief de bosselage. Aucun asset payant ; HDR studio_small_09 (Poly Haven, CC0 ; provenance vérifiée dans references/README.md).

## 6. Éclairage, ombres, reflets
Clé chaude avant-gauche avec ombres douces, contour cyan arrière-droit, rebond corail, environnement HDR modéré (pas de reflets laiteux), occlusion ambiante (GTAO), brouillard de profondeur, bloom sélectif sur sommets et pins uniquement (aucun halo de surface).

## 7. Perspective et profondeur
Trois plans lisibles : globe (avant), skyline (milieu), plateau et fond brumeux (arrière). Le brouillard et l'AO doivent séparer ces plans.

## 8. Animations et transitions
- Changement de critère : interpolation 750 ms, courbe cubique sortante, depuis l'état courant, sans redistribution aléatoire ; identités et cadrage stables.
- Intro : travelling caméra ≤ 1,8 s, une seule fois.
- Ambiance : particules ≤ 30 i/s, suspendues hors écran, onglet caché, qualité basse et mouvement réduit.
- Mouvement réduit : aucune intro, aucune ambiance, transitions instantanées.

## 9. Interactions
Survol, clic et clavier (flèches, +/−, Origine) ; sélection synchronisée avec l'inspecteur, le sélecteur et le tableau ; boutons caméra ; plein écran ; vue légère accessible ; perte de contexte → tableau.

## 10. Finitions
Aucun bord de canvas visible, aucun halo parasite, aucune étiquette chevauchante, aucun décor flottant ou coupé de façon disgracieuse dans le cadrage par défaut, textes lisibles (valeurs réelles).

## 11. Performances (Lenovo : Windows 11, 8 Go RAM, GTX 1050 3 Go, 8 cœurs 2,5 GHz)
Mesure réelle par `app/tools/measure-gpu.mjs` (Edge, ANGLE D3D11) ; voir `protocols/performance.md`.

## 12. Éléments à ne pas modifier
Moteur `simulationEngine.js` et formules ; 8 paramètres et réinitialisation ; distinction capacité libérée ≠ économies encaissées ; échelle commune en € pour les deux séries ; plan zéro visible ; identifiants `data-testid` ; vue légère (la bascule A/B est remplacée par le parcours unique, DEC-025, devenu accueil + application à une page par partie, DEC-036) ; sémantique de légende ; décor sans pin ni étiquette.

## 13. Critères d'acceptation mesurables
Tous les seuils sont ancrés sur la **référence originale REF-3D-17** (jamais sur un rendu intermédiaire). Mesures : `app/tools/fidelity.py` (vs crop REF-17) et `app/tools/scene-metrics.mjs`, scénario positif (taux 100 %, horizon 12) sauf mention. Chaque rubrique (composition, éclairage, matériaux, proportions, animations, performances) est vérifiée **séparément** : un score global, notamment SSIM, ne prouve jamais la conformité artistique.
| ID | Rubrique | Critère | Seuil (ancrage REF-17) |
|---|---|---|---|
| F-PAL | Couleurs | Palette teinte/saturation vs REF-17 | ≥ 0,55 |
| F-VIV | Couleurs | Vivacité (colourfulness) / REF-17 | ≥ 0,85 |
| F-DET | Matériaux | Densité de détail / REF-17 | 0,80 – 1,30 |
| F-CON | Éclairage | Contraste luminance / REF-17 | 0,85 – 1,15 |
| F-SKY | Proportions | Emprise écran de la skyline de données : boîte unique clippée au viewport (DEC-023, décision utilisateur déléguée à ChatGPT le 2026-12-02 ; ancienne mesure par union de boîtes gardée en indicateur) | ≥ 0,30 (REF-17 ≈ 0,33 : boîte 670×311 px du crop 1024×606) ; densité ≥ 90 % de REF-17 (`app/tools/skyline-density.py`) ; 0 tour coupée |
| F-GLO | Composition | Globe entièrement visible, emprise | ≥ 0,12 (REF-17 ≈ 0,20 : ellipse ≈ 460×340 px) |
| F-SSIM | — | SSIM vs REF-17 | informatif seulement ; non-régression > −0,05 entre itérations |
| F-ART | Toutes | Revue visuelle côte à côte (Claude) + revue ChatGPT : composition, éclairage, matériaux, proportions | aucun écart majeur non traité |
| P1 | Performances | GTX 1050, 1920×1080, horizon 60 : paire de trames moyenne / p95 | ≤ 34,5 ms / ≤ 42 ms, qualité « high » |
| P2 | Performances | Tas JavaScript | ≤ 150 Mo |
| F1 | Fonctionnel | `npm test`, build, `npx playwright test` | 100 % |
| F2 | Fonctionnel | Erreurs console au rendu GPU | 0 |
| D1 | Données | Décor : aucun pin/étiquette, hauteur ≤ 0,6 u | code + capture |
| D2 | Données | Négatifs : sous le zéro + signe, pas seulement la couleur | capture scénario par défaut |
| A1 | Animations | §8 | test Playwright |
| N1 | Réseau | Étiquettes visibles sans chevauchement | 0 |
| R1 | Supervision | Revue ChatGPT la plus récente | points critiques traités ou justifiés |
| K1 | Calculs | Formules financières et interactivité inchangées | tests 5/5 + Playwright |

## 14. Preuves et mémoire
Preuves : `artifacts/atelier-3d/` (captures `fidelity/<itération>/`, planches `fidelity/compare-*.png`, métriques `fidelity/metrics-*.json`, performances `perf.json`). Mémoire et reprise : `docs/context/STATE.json`, `HANDOFF.md`, `docs/tasks/ATELIER_3D_01.md` (un seul suivi, pas de registre concurrent). Protocoles : `protocols/`.
