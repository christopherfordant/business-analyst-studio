# PORTFOLIO-01 · Revue finale critère par critère (lot 5)

Date : 2026-12-03. Périmètre : le prompt en 5 lots du 2026-12-03 (vitrine recruteur, cas sinistres, parcours unique, preuve data, revue recruteur). Un critère n'est déclaré « fait » qu'avec une preuve vérifiable ; un critère partiel l'est aussi.

## Revue par lot

| Lot | Critère | Statut | Preuve |
|---|---|---|---|
| 1 | Vitrine lisible par un recruteur : README racine, démo publique, licence | Fait | README « En 30 secondes » ; démo GitHub Pages (HTTP 200, contrôle `app/tools/check-online.mjs`) ; licence MIT (DEC-026) |
| 2 | Cadrage du cas « assurance, gestion des sinistres » | Fait | `docs/cas-sinistres/` : cadrage (irritants et causes racines, périmètre, RACI, hypothèses, échelle, risques), BPMN AS-IS / TO-BE validés, 10 user stories, 7 indicateurs, recommandation |
| 2 | Critique recruteur par ChatGPT | Fait | q23 (lot 2) : manques traités (causes racines, échelle, option organisationnelle E) ; HANDOFF « Enrichissement » |
| 3 | Parcours unique, bascule A/B retirée | Fait | `app/src/App.jsx` ; test `journey.spec.js` « single journey » (ordre des sections, aucune bascule, un seul h1) |
| 3 | Atelier en composant indépendant avec sa propre adresse | Fait | `/atelier/` ; test « standalone atelier » |
| 3 | Contrat de données versionné alimenté par le cas sans modifier le composant | Fait | `atelier-case/1` (`docs/CONTRAT_ATELIER.md`) ; test « a second case… changes only wording » |
| 3 | BPMN et matrice de traçabilité besoin → story → indicateur → écran | Fait | Section « Le détail » ; test « detail » (10 lignes, liens d'écran fonctionnels) |
| 3 | Accessibilité, mobile, mouvement réduit | Fait, sans audit externe | Tests « accessibility basics », « mobile journey », « reduced motion » ; pas d'audit RGAA complet |
| 3 | Tests Playwright | Fait | 18 tests navigateur au vert |
| 3 | Commentaire obsolète de App.jsx corrigé | Fait | En-tête de `App.jsx` (parcours en 4 étapes) |
| 3 | Cohérence métier des pertes de temps et de l'échelle 3D (demande en cours de lot) | Fait | DEC-030 ; oracle indépendant 252/252 ; baisse de hauteur ≤ 20 % testée |
| 4 | Modèle de données fictif | Fait | `docs/cas-sinistres/donnees/` : 8 tables, contraintes, dictionnaire ; test d'intégrité (clés étrangères, 5 étapes par dossier clos) |
| 4 | 3 requêtes SQL commentées | Fait | Question métier, piège évité et lecture dans chaque fichier ; tests : chaque requête égale le tableau de bord |
| 4 | Tableau de bord des indicateurs dans l'application | Fait | Étape « 3 · Le pilotage » ; test navigateur : chiffres affichés = calcul Node = SQL |
| 5 | ChatGPT joue un recruteur BA sur la démo et le README | Fait | q24 (ci-dessous) ; README public lu par ChatGPT ; la démo, rendue en JavaScript, a été jugée sur captures |
| 5 | Corrections justifiées appliquées | Fait, sauf la vidéo | Tableau de tri ci-dessous |
| Méthode | Tests, checkpoint, commit, branche dédiée et PR à chaque lot ; aucune fusion sans accord | Fait | PR #1 à #4 fusionnées après accord explicite ; PR du lot 5 en attente |
| Contraintes | Aucune dépense, aucune donnée sensible publiée, moteur modifié seulement avec accord, critères §13 inchangés | Respecté | Aucun achat ni API payante ; captures ChatGPT exclues par `.gitignore` ; moteur modifié une seule fois (DEC-030, accord explicite) ; §13 non modifié |

## Critique recruteur ChatGPT (q24) et suites données

Verdict reçu : convocation pour un poste de BA junior, consultant AMOA junior ou analyste fonctionnel ; pour un poste confirmé, il manque des preuves d'expérience réelle (parties prenantes, recette, déploiement). Les points forts cités sont la traçabilité, les critères d'acceptation, le groupe témoin et les critères de décision. ChatGPT note la réserve suivante : « ces notes évaluent les preuves présentées, pas une expérience professionnelle ».

| Remarque | Décision | Ce qui a été fait |
|---|---|---|
| P0 Contribution personnelle insuffisamment démontrée | Acceptée | README : « Trois arbitrages que j'ai tranchés », limités aux décisions réellement prises par l'utilisateur et datées (DEC-030, DEC-025, DEC-024) ; section IA réécrite : qui a fait quoi |
| P1 Résultat métier pas immédiat | Acceptée | README « En 30 secondes » (question, réponse, chiffres, preuve) ; titre d'accueil de la démo remplacé par la question du cas, avec la réponse en première phrase |
| P2 Cas exclusivement fictif | Acceptée en partie | Deux sources publiques vérifiables : France Assureurs, chiffres 2025 de l'assurance habitation (cadrage § 6) ; CNIL sur l'article 22 du RGPD (critère éliminatoire E1). Les données du pilote restent fictives : c'est assumé et signalé |
| P3 Livrables dispersés | Acceptée | `docs/cas-sinistres/synthese-ba.pdf`, 2 pages, généré depuis une source HTML versionnée |
| P4 Positionnement trop technique, vidéo de 90 secondes | Acceptée en partie | Accroche du README et de la démo recentrée sur le métier. Vidéo préparée puis écartée par décision de l'utilisateur (DEC-033) |
| Alerte « jargon agents IA » | Acceptée | Section IA du README ramenée à deux paragraphes sans vocabulaire d'agents |
| Alerte « sur-promesse » | Acceptée | Verdict du tableau de bord marqué « données fictives » ; synthèse et README le disent |
| Alerte « 3D gadget » | Déjà traitée | Plus d'itération 3D depuis DEC-024 ; la 3D sert le simulateur, pas l'argumentaire |
| Note SQL 3,5/5 « autonomie à vérifier » | Hors du dépôt | Se démontre en entretien ; les requêtes indiquent leur raisonnement pour faciliter cette discussion |

## Restes connus

- Vidéo de présentation : écartée par l'utilisateur (DEC-033).
- Expérience réelle (parties prenantes, recette, déploiement) : un portfolio ne peut pas la prouver. La méthode est désormais montrée sur le cas, en fictif assumé : atelier avec les gestionnaires (`atelier-gestionnaires.md`), recette (`recette.md`), déploiement (`deploiement.md`).
- Actions GitHub : passées aux versions majeures actuelles (checkout et setup-node v7, upload-pages-artifact et deploy-pages v5) ; à confirmer par le déploiement qui suivra la fusion.
- Accessibilité : contrôles automatisés de base, pas d'audit complet.
