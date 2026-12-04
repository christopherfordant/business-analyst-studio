# QA-GATE · Passerelle de vérification

Date : 2026-12-04. Demande utilisateur : « fais tes tests proprement et professionnellement, comme un pro des tests » ; « pour réduire les tokens, des scripts qui appellent les outils via une CLI et une gateway, et des résultats stockés dans des fichiers lus au besoin par l'agent ».

## Usage

| Commande | Effet |
|---|---|
| `node tools/gate.mjs quick` | unit, build, classes, links, json, pdf, detect, hygiene (≈ 40 s) |
| `node tools/gate.mjs full` | quick + e2e Playwright (≈ 2,5 min) |
| `node tools/gate.mjs <contrôle>...` | contrôles choisis, dans l'ordre donné |
| `node tools/gate.mjs shots <tag> [route...]` | captures déterministes (mouvement réduit, animations coupées, canevas 3D masqué), 1440 et 390 px, dans `.qa/shots/<tag>/` |
| `node tools/gate.mjs diff <a> <b>` | écart en pixels par capture, tolérance `QA_FUZZ` (1 % par défaut, affichée) |
| `node tools/gate.mjs deploy` | dernier déploiement GitHub Pages et version servie en ligne |
| `node tools/gate.mjs last` | résumé du dernier passage |

Sortie console : une ligne par contrôle (`PASS`, `WARN`, `FAIL`), le chiffre utile, la durée ; jusqu'à 5 lignes de détail seulement en cas d'écart nouveau. Le journal complet de chaque contrôle est dans `.qa/runs/<horodatage>-<profil>/<contrôle>.log`, le bilan machine dans `summary.json` (commit, branche, version de Node, moteur de rendu, résultats). Codes de sortie : 0 réussi, 1 échec, 2 usage, 3 passage déjà en cours.

## Ce que chaque contrôle vérifie

| Contrôle | Réussi si | Avertissement si |
|---|---|---|
| unit | `npm test` sans échec | — |
| build | compilation sans erreur | autre avertissement que la taille connue du module 3D |
| e2e | aucun test en échec | test instable (réussi après nouvel essai) : signalé, jamais confondu avec un succès net |
| classes | aucune classe sans règle CSS hors de la référence | — |
| links | aucun lien relatif ni ancre cassés dans README.md et docs/ (ancres calculées comme GitHub) | — |
| json | STATE.json, MANIFEST.json, package.json analysables | — |
| pdf | synthèse PDF de 2 pages, pas plus ancienne que sa source HTML | — |
| detect | détecteur impeccable : 0 alerte dans le code | détecteur absent ou sortie illisible |
| hygiene | ni fichier temporaire (`_*.mjs`, `_*.md`…), ni preuve suivie modifiée | l'un ou l'autre |
| deploy | dernier déploiement réussi et égal à origin/main | déploiement en cours |

Les preuves suivies par git que les tests réécrivent (captures de la scène) sont remises en état après e2e, et leur nombre est annoncé.

**Référence des écarts acceptés** (`tools/gate-baseline.json`) : 7 classes sans règle, chacune justifiée (`_why`). Un écart absent de la référence fait échouer le contrôle ; une entrée se retire dès que l'écart est corrigé.

## Analyse avant le lot (ANALYSIS_GUIDE.md, images relues le 2026-12-04)

| Dimension | Application |
|---|---|
| Besoin et alternatives | Remplacer des scripts écrits à la volée à chaque vérification, et des sorties brutes lues en entier, par une commande stable. Alternative écartée : un exécuteur tiers (CI locale), plus lourd et sans gain ici |
| Droits et règles | Lecture seule hors du dépôt : `gh run list` et une requête HTTP sur la démo ; aucune écriture distante, aucun secret lu |
| Relations | e2e réécrit des preuves suivies : remise en état ciblée (seulement les fichiers changés par ce passage) |
| Cycle de vie | 20 passages et 6 séries de captures gardés ; `.qa/` non versionné |
| Traçabilité | `summary.json` : commit, branche, Node, moteur de rendu, date, résultats, chemin des journaux |
| Réversibilité | Aucune action destructive hors `.qa/` ; une preuve déjà modifiée avant le passage n'est jamais écrasée |
| Concurrence | Verrou `.qa/lock` ; un second passage simultané est refusé (code 3) ; un verrou périmé (processus disparu) est repris |
| Confirmation et volume | Non applicable : aucune action sensible ni traitement en masse |
| Cohérence aval | `latest.txt` et `summary.json` écrits à chaque passage ; `last` les relit |
| UX et accessibilité | Sortie en texte simple, sans couleur, statut en toutes lettres (pas de couleur seule) |
| Livraison | La passerelle se vérifie elle-même (section suivante) avant d'être utilisée comme preuve |

## Vérification de la passerelle

| Scénario | Attendu | Observé |
|---|---|---|
| Dépôt sain, profil full | 8 contrôles réussis | 8 PASS, e2e 19/19 en 1,7 min |
| Test unitaire en échec injecté | unit FAIL, code 1 | `FAIL unit 24/25`, code 1 |
| Classe inexistante injectée | classes FAIL, classe nommée | `1 nouvelle(s)` et son nom |
| Lien vers un fichier absent, ancre absente | links FAIL pour chacun ; ancres valides acceptées | 2 cas détectés ; `#5-anomalies` et `#conduite-du-changement` acceptées |
| STATE.json corrompu | json FAIL | `2/3 valides`, fichier nommé |
| Fichiers temporaires `.test.js`, `.jsx`, `.md` | hygiene WARN | détectés après correction du motif (le premier essai ne voyait que `.js`) |
| Contrôle inconnu | code 2 | code 2 |
| Synthèse HTML modifiée après le PDF ; PDF à 3 pages | pdf FAIL | « périmé » avec la commande à lancer ; 3 pages détectées lors de l'ajout de la section 7 (2026-12-05) |
| Deux passages simultanés ; verrou périmé | second refusé ; verrou repris | code 3 ; reprise et retrait du verrou |
| Deux séries de captures du même code | bruit faible | 0 à 34 px avec tolérance 1 % ; 163 131 px sans tolérance (lissage invisible de l'atelier) |

Défauts trouvés et corrigés pendant cette vérification :
- **MANIFEST.json** commençait par une marque d'ordre des octets UTF-8, que la norme JSON interdit et que Node refuse. Marque retirée.
- La remise en état des preuves ignorait la première ligne de `git status --porcelain`, dont l'espace initial était supprimé. Elle ne supprime plus que la fin.
- Deux caractères de contrôle remplaçaient les `\b` d'une expression régulière. La ligne a été réécrite.

## Mesure du gain (protocole « optimisation »)

Mesuré sur le passage complet : la console affiche 592 octets, et les journaux bruts des 8 contrôles en font 7 284. La console est donc 92 % plus courte. Une série de captures se lance en 27 octets, au lieu d'un script de 1 à 1,5 ko écrit à chaque vérification.

Limite : je filtrais déjà les sorties avec `tail` et `grep`. Le gain réel par rapport à cette pratique tient surtout aux scripts qui ne sont plus réécrits, et aux journaux qui ne sont lus qu'en cas d'échec. Il n'a pas été mesuré en tokens.
