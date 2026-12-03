# Business Analyst Studio

**Un simulateur d'aide à la décision qui transforme un business case en scène 3D lisible.**
Exemple traité : automatiser une partie du traitement des dossiers de sinistres. Combien de temps libère-t-on, que vaut ce temps, et quand l'investissement est-il remboursé ?
Huit paramètres métier (volume, durées, coût horaire, taux de concrétisation, coûts, investissement, horizon) alimentent un moteur de calcul unique, puis une ville de données 3D et un graphe de dépendances.
Le projet distingue volontairement la **capacité libérée** de l'**économie réellement encaissée** : une heure gagnée n'est pas un euro économisé tant qu'elle n'est pas réaffectée.
Projet personnel de portfolio, conçu et piloté par Christopher Fordant.

**Démo en ligne :** https://christopherfordant.github.io/business-analyst-studio/ (Chrome ou Edge récents ; la 3D bascule vers un tableau si la carte graphique est indisponible).
La page suit un parcours unique : **1 · le cas** (problème et processus), **2 · l'atelier** (simulateur 3D), **3 · le pilotage** (tableau de bord des 7 indicateurs sur six mois de pilote fictif), **4 · le détail** (recommandation, options, BPMN, matrice de traçabilité). L'atelier existe aussi seul : https://christopherfordant.github.io/business-analyst-studio/atelier/

![Ville de données : capacité valorisée (rang arrière) et cumul net (rang avant), pertes sous le plan zéro](artifacts/atelier-3d/fidelity/v18-a/city-default.png)

## Ce que le projet démontre

| Compétence de business analyst | Où la voir |
|---|---|
| Cadrer un besoin et séparer faits, hypothèses et décisions | [docs/context/](docs/context/) : exigences, questions ouvertes, journal des décisions (DEC-001 à DEC-025) |
| Modéliser un business case honnête | [docs/SIMULATION_RULES.md](docs/SIMULATION_RULES.md) : capacité ≠ trésorerie, ROI et délai « théoriques », cas de perte explicite |
| Traduire des règles en critères d'acceptation mesurables | [VISUAL_CONTRACT.md](VISUAL_CONTRACT.md) §13 et [docs/TEST_STRATEGY.md](docs/TEST_STRATEGY.md) |
| Vérifier la cohérence d'un modèle | 252 combinaisons de paramètres contrôlées contre un calcul indépendant ([app/tests/](app/tests/), [app/tools/interactions.mjs](app/tools/interactions.mjs)) |
| Rendre une décision lisible pour un non-spécialiste | Légende, plan zéro, textes « sans effet » expliqués, vue tableau accessible |
| Cadrer un cas métier de bout en bout | [docs/cas-sinistres/](docs/cas-sinistres/) : irritants, RACI, BPMN AS-IS / TO-BE, 10 user stories, 7 indicateurs, options comparées, recommandation de pilote (cas fictif) |
| Cadrer l'usage de l'IA sans se laisser porter par elle | [docs/cas-sinistres/ia-et-donnees.md](docs/cas-sinistres/ia-et-donnees.md) : règles d'abord, métriques adaptées (précision et rappel plutôt qu'exactitude), seuils fixés avant le développement, décision humaine |
| Mesurer un résultat sans se tromper de cause | [docs/cas-sinistres/indicateurs.md](docs/cas-sinistres/indicateurs.md) : mesure de référence, groupe témoin, critères figés avant les résultats |
| Modéliser des données et écrire du SQL qui répond à une question métier | [docs/cas-sinistres/donnees/](docs/cas-sinistres/donnees/) : modèle de 8 tables, dictionnaire de données, 3 requêtes commentées (différence de différences, médiane en jours ouvrés, règle de décision), chacune avec le piège qu'elle évite ; les tests vérifient que le SQL et le tableau de bord donnent les mêmes chiffres |
| Piloter un projet par les indicateurs | Démo, partie « Le pilotage » : décision calculée avec la règle fixée avant le pilote, effet attribuable corrigé par la cellule témoin, mesures reportables dans l'atelier |
| Relier chaque besoin à sa preuve | Démo, partie « Le détail » : matrice besoin → user story → indicateur → écran |
| Tracer ses choix et ses compromis | [docs/tasks/ATELIER_3D_01.md](docs/tasks/ATELIER_3D_01.md) : chaque itération, sa mesure, ce qui a été retenu ou rejeté et pourquoi |

En cours : relecture critique de la démo et du README par un recruteur simulé (lot 5).

## Aperçu

| Projection à 60 mois | Graphe des dépendances entre paramètres et résultats |
|---|---|
| ![Ville de données à 60 mois](artifacts/atelier-3d/fidelity/v18-a/city-h60.png) | ![Graphe des paramètres](artifacts/atelier-3d/fidelity/v18-a/network.png) |

## Lancer l'application

Prérequis : Node.js 20.19 ou plus récent (exigence de Vite 7).

```bash
cd app
npm ci
npm run dev          # http://127.0.0.1:5173
npm test             # contrôles du modèle de calcul
npx playwright test  # parcours navigateur (Microsoft Edge)
```

Tout fonctionne en local, sans compte, sans clé d'API et sans service payant. La 3D vise un ordinateur modeste (carte GTX 1050, environ 60 images par seconde mesurées) et bascule vers un tableau si la carte graphique est indisponible.

## Rôle de l'intelligence artificielle

J'ai utilisé des assistants IA (Claude Code, Codex, ChatGPT) comme outils de production et de relecture, sous ma direction. Le cadrage, les arbitrages et la validation sont les miens : chaque décision qui m'appartenait est datée dans [docs/context/DECISIONS.md](docs/context/DECISIONS.md), et les règles de travail imposées aux agents sont dans [AGENTS.md](AGENTS.md) et [protocols/](protocols/). Les recommandations de l'IA y sont traitées comme des propositions, jamais comme des validations.

Le projet est piloté comme un système d'agents encadré :

- **Objectif mesurable** : chaque itération est jugée sur des critères chiffrés fixés à l'avance ([VISUAL_CONTRACT.md](VISUAL_CONTRACT.md) §13), vérifiés un par un : un bon score global ne compense jamais un critère manqué, comme des formules de calcul modifiées. Les règles de sécurité (aucune dépense, aucune donnée sensible transmise) passent avant tout gain ([AGENTS.md](AGENTS.md)).
- **Mémoire et reprise** : état courant, passation et registre des décisions ([docs/context/](docs/context/)) permettent à un agent de reprendre le travail d'un autre sans relire tout le projet.
- **Contexte ciblé** : un manifeste ([docs/context/MANIFEST.json](docs/context/MANIFEST.json)) indique quels documents charger et quand, ce qui limite le volume transmis aux modèles.
- **Vérification indépendante** : tests automatisés, parcours navigateur et mesures d'image, plutôt que la parole de l'agent.

## Limites connues

- Les données du cas sont **fictives** et servent à illustrer la méthode, pas à décrire un assureur réel.
- La fidélité artistique à l'image de référence n'est pas complète : la composition reste plus éloignée du modèle que l'éclairage et les matériaux. Cet écart est accepté et documenté (DEC-024).
- Les images de référence et les captures de travail ne sont pas publiées (droits de tiers, données privées) ; les documents y renvoient par leur nom.
- Un seul cas métier est modélisé à ce jour. L'atelier en accepte d'autres par simple ajout de données ([contrat `atelier-case/1`](docs/CONTRAT_ATELIER.md), vérifié par un cas d'essai).

## Structure

```
app/          application React + Vite + Three.js, tests et outils de mesure
docs/         cadrage, catalogue des visualisations, architecture, suivi des tâches
protocols/    règles de vérification (fidélité visuelle, performance, passation)
artifacts/    preuves de vérification et captures de la version retenue
references/   provenance des sources (fichiers de tiers non publiés)
```

## Licence

Code et documents sous licence [MIT](LICENSE). L'éclairage HDR « Studio Small 09 » vient de Poly Haven (CC0) ; la carte du monde du globe vient de Natural Earth (domaine public).
