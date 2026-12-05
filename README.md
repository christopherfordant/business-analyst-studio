# Business Analyst Studio

**Faut-il outiller la gestion des sinistres d'un assureur, et à quelle condition ? Un cas de business analyst traité de bout en bout, du problème à la décision.**
Projet personnel de portfolio de Christopher Fordant. L'assureur et toutes les données du cas sont fictifs, et signalés comme tels.

## En 30 secondes

| | |
|---|---|
| **Question** | Un assureur veut outiller le traitement des sinistres habitation simples. Faut-il le faire ? |
| **Réponse** | Oui, en pilote de 6 mois sur 100 dossiers par mois, à condition qu'un plan de réaffectation du temps libéré soit approuvé avant le démarrage. Une heure gagnée ne vaut de l'argent que si elle est réaffectée. |
| **Chiffres clés (fictifs)** | 30 → 24 minutes par dossier. Sous 33,3 % de temps réaffecté, chaque mois perd de l'argent ; à partir de 61,1 %, l'investissement est remboursé en 12 mois. |
| **Preuve** | Six mois de pilote simulés avec une cellule témoin : la règle fixée avant le pilote donne « Généraliser » : étendre l'outil à toutes les équipes. Un indicateur qui semble atteint en brut est manqué une fois corrigé par le témoin, et il est signalé. |
| **Livrables** | Cadrage et RACI, compte rendu d'atelier avec les gestionnaires, BPMN AS-IS et TO-BE, 10 user stories, 7 indicateurs, options comparées, plan de recette, plan de déploiement, modèle de données et 3 requêtes SQL, simulateur, tableau de bord |
| **À lire** | [Synthèse en 2 pages (PDF)](docs/cas-sinistres/synthese-ba.pdf) · [démo](https://christopherfordant.github.io/business-analyst-studio/) · [dossier du cas](docs/cas-sinistres/) |

**Démo en ligne :** https://christopherfordant.github.io/business-analyst-studio/ (Chrome ou Edge récents ; la 3D bascule vers un tableau si la carte graphique est indisponible).
La démo s'ouvre sur une page d'accueil courte, puis une application à barre latérale, une page par partie (DEC-036) : **1 · le cas** (problème et processus), **2 · l'atelier** (simulateur 3D), **3 · le pilotage** (tableau de bord des 7 indicateurs sur six mois de pilote fictif), **4 · le détail** (recommandation, options, BPMN, matrice de traçabilité). L'atelier existe aussi seul : https://christopherfordant.github.io/business-analyst-studio/atelier/

![Ville de données : capacité valorisée (rang arrière) et cumul net (rang avant), pertes sous le plan zéro](artifacts/atelier-3d/fidelity/v18-a/city-default.png)

## Ce que le projet démontre

| Compétence de business analyst | Où la voir |
|---|---|
| Cadrer un besoin et séparer faits, hypothèses et décisions | [docs/context/](docs/context/) : exigences, questions ouvertes, journal des décisions (DEC-001 à DEC-031) |
| Modéliser un business case honnête | [docs/SIMULATION_RULES.md](docs/SIMULATION_RULES.md) : capacité ≠ trésorerie, ROI et délai « théoriques », cas de perte explicite |
| Traduire des règles en critères d'acceptation mesurables | [VISUAL_CONTRACT.md](VISUAL_CONTRACT.md) §13 et [docs/TEST_STRATEGY.md](docs/TEST_STRATEGY.md) |
| Vérifier la cohérence d'un modèle | 252 combinaisons de paramètres contrôlées contre un calcul indépendant ([app/tests/](app/tests/), [app/tools/interactions.mjs](app/tools/interactions.mjs)) |
| Rendre une décision lisible pour un non-spécialiste | Légende, plan zéro, textes « sans effet » expliqués, vue tableau accessible |
| Cadrer un cas métier de bout en bout | [docs/cas-sinistres/](docs/cas-sinistres/) : irritants, RACI, BPMN AS-IS / TO-BE, 10 user stories, 7 indicateurs, options comparées, recommandation de pilote (cas fictif) |
| Cadrer l'usage de l'IA sans se laisser porter par elle | [docs/cas-sinistres/ia-et-donnees.md](docs/cas-sinistres/ia-et-donnees.md) : règles d'abord, métriques adaptées (précision et rappel plutôt qu'exactitude), seuils fixés avant le développement, décision humaine |
| Travailler avec les parties prenantes | [docs/cas-sinistres/atelier-gestionnaires.md](docs/cas-sinistres/atelier-gestionnaires.md) : atelier avec les gestionnaires, causes racines vérifiées, exigences devenues critères d'acceptation, désaccord arbitré (cas fictif) |
| Vérifier avant de lancer | [docs/cas-sinistres/recette.md](docs/cas-sinistres/recette.md) : un cas de test par critère d'acceptation, valeurs limites, anomalies qualifiées (dont un manque de la spécification révélé par la recette), critères de sortie et procès-verbal (campagne fictive) |
| Mettre en service sans fausser la mesure | [docs/cas-sinistres/deploiement.md](docs/cas-sinistres/deploiement.md) : conditions du go, bascule en deux étapes, pas de reprise du stock, retour arrière en une heure, groupe témoin préservé (cas fictif) |
| Mesurer un résultat sans se tromper de cause | [docs/cas-sinistres/indicateurs.md](docs/cas-sinistres/indicateurs.md) : mesure de référence, groupe témoin, critères figés avant les résultats |
| Modéliser des données et écrire du SQL qui répond à une question métier | [docs/cas-sinistres/donnees/](docs/cas-sinistres/donnees/) : modèle de 8 tables, dictionnaire de données, 3 requêtes commentées (différence de différences, médiane en jours ouvrés, règle de décision), chacune avec le piège qu'elle évite ; les tests vérifient que le SQL et le tableau de bord donnent les mêmes chiffres |
| Piloter un projet par les indicateurs | Démo, partie « Le pilotage » : décision calculée avec la règle fixée avant le pilote, effet attribuable corrigé par la cellule témoin, mesures reportables dans l'atelier |
| Relier chaque besoin à sa preuve | Démo, partie « Le détail » : matrice besoin → user story → indicateur → écran |
| Tracer ses choix et ses compromis | [docs/tasks/ATELIER_3D_01.md](docs/tasks/ATELIER_3D_01.md) : chaque itération, sa mesure, ce qui a été retenu ou rejeté et pourquoi |

En cours : relecture critique de la démo et du README par un recruteur simulé (lot 5).

## Trois arbitrages que j'ai tranchés

Chacun est daté, avec sa justification, dans [docs/context/DECISIONS.md](docs/context/DECISIONS.md).

1. **Compter une perte de temps en totalité** (DEC-030). En testant le simulateur, j'ai remarqué qu'un traitement plus lent coûtait d'autant moins que le taux de réaffectation était bas : le taux s'appliquait aussi aux pertes. J'ai choisi de corriger la règle de calcul plutôt que de l'expliquer à l'écran. Le taux ne porte que sur le temps gagné, et une perte compte toujours en entier. Le scénario de référence ne change pas ; les cas de perte deviennent cohérents.
2. **Un parcours unique plutôt que deux maquettes** (DEC-025). Deux présentations concurrentes coexistaient, l'une narrative, l'autre centrée sur le simulateur. Je les ai fusionnées en un seul parcours, dans l'ordre où un lecteur comprend le cas : le problème, le simulateur, le pilotage, le détail. J'ai renoncé pour cela à une bascule déjà construite.
3. **Arrêter d'investir dans la 3D** (DEC-024). Après plusieurs itérations mesurées, j'ai accepté un écart visuel résiduel plutôt que de continuer à polir la scène. La suite du travail a porté sur le cas métier, les données et le SQL.

## Aperçu

| Projection à 60 mois | Graphe des dépendances entre paramètres et résultats |
|---|---|
| ![Ville de données à 60 mois](artifacts/atelier-3d/fidelity/v18-a/city-h60.png) | ![Graphe des paramètres](artifacts/atelier-3d/fidelity/v18-a/network.png) |

## Lancer l'application

Prérequis : Node.js 22.13 ou plus récent (Vite 7, et SQLite intégré à Node pour les tests des requêtes SQL).

```bash
cd app
npm ci
npm run dev          # http://127.0.0.1:5173
npm test             # contrôles du modèle de calcul
npx playwright test  # parcours navigateur (Microsoft Edge)
cd .. && node tools/gate.mjs full   # tous les contrôles, un verdict, journaux dans .qa/
```

Tout fonctionne en local, sans compte, sans clé d'API et sans service payant. La 3D vise un ordinateur modeste (carte GTX 1050, environ 60 images par seconde mesurées) et bascule vers un tableau si la carte graphique est indisponible.

## Rôle de l'intelligence artificielle

J'ai utilisé des assistants IA (Claude Code, Codex, ChatGPT) pour produire et relire. J'ai fixé les objectifs, les contraintes et les critères d'acceptation de chaque étape, tranché les arbitrages ci-dessus et validé chaque livraison avant de l'intégrer. Les assistants ont écrit l'essentiel du code et les premiers jets des documents ; ChatGPT a aussi joué un recruteur critique, et ses remarques ont été traitées comme des propositions, pas comme des validations.

Ce qui permet de vérifier le travail sans croire personne sur parole : les tests automatisés (calculs, requêtes SQL comparées au tableau de bord, parcours dans le navigateur), le registre des décisions et les règles de travail imposées aux assistants ([AGENTS.md](AGENTS.md), [protocols/](protocols/)). La même logique de recette s'applique au portfolio lui-même : une passerelle de contrôle ([docs/tasks/QA_GATE.md](docs/tasks/QA_GATE.md)) refuse une livraison si un lien est mort, si la synthèse dépasse 2 pages ou si le PDF est plus ancien que sa source. La plupart de ces contrôles ont été éprouvés en y injectant volontairement la panne qu'ils doivent détecter.

## Limites connues

- Les données du cas sont **fictives** et servent à illustrer la méthode, pas à décrire un assureur réel. Deux références publiques ancrent l'échelle et la règle de décision humaine : les chiffres 2025 de l'assurance habitation de France Assureurs ([cadrage, § 6](docs/cas-sinistres/cadrage.md)) et l'article 22 du RGPD tel que présenté par la CNIL ([ia-et-donnees.md](docs/cas-sinistres/ia-et-donnees.md)).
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
