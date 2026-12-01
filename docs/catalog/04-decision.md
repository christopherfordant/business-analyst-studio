# Diagnostic et décision
Statut : fiches proposées, aucune implémentation ni validation de rendu.
Règles communes et critères transversaux : ../ANIMATION_CATALOG.md. Les champs d'entrée sont des besoins de contrat, pas des schémas déjà implémentés.

## VIS-022
**Diagrammes d'Ishikawa**
- Besoin / décision : Quelles hypothèses de causes faut-il examiner ?
- Données requises : effect, causeCategories, causes{id,label,evidenceStatus}.
- Interaction : Déplier une branche et distinguer hypothèse/preuve.
- VAC-022 — critère proposé : Une cause supposée n'est jamais présentée comme démontrée.
- Alternative légère : Liste structurée des causes et preuves.
- Priorité proposée : extension ultérieure ; contrat métier : causes.

## VIS-023
**Matrices de risques interactives**
- Besoin / décision : Quels risques prioriser selon une échelle définie ?
- Données requises : risks{id,likelihood,impact}, scales, scoringRule.
- Interaction : Inspecter risque, échelle et mesure de réduction.
- VAC-023 — critère proposé : Score et case conformes à la règle ; scores ordinaux non présentés comme une probabilité calculée.
- Alternative légère : Table de risques avec libellés.
- Priorité proposée : extension ultérieure ; contrat métier : risk-matrix.

## VIS-024
**Matrices de priorisation**
- Besoin / décision : Pourquoi une demande est-elle placée avant une autre ?
- Données requises : items, method, criteria, weights, missingValuePolicy.
- Interaction : Changer un poids et comparer le classement.
- VAC-024 — critère proposé : Méthode affichée (MoSCoW/RICE/WSJF selon contrat) ; division par zéro refusée ; hypothèses visibles.
- Alternative légère : Table de scores et justifications.
- Priorité proposée : extension ultérieure ; contrat métier : prioritization.

## VIS-025
**Arbres de décision**
- Besoin / décision : Quelle règle conduit à quelle décision ?
- Données requises : nodes{id,type,label}, branches{condition,target}, rootId.
- Interaction : Suivre un chemin et lire les alternatives.
- VAC-025 — critère proposé : Aucune branche ambiguë ou référence absente ; cycles non autorisés dans un arbre.
- Alternative légère : Règles conditionnelles numérotées.
- Priorité proposée : extension ultérieure ; contrat métier : decision-tree.

## VIS-026
**Roadmaps interactives**
- Besoin / décision : Quelles dépendances structurent les étapes proposées ?
- Données requises : milestones{id,status}, dependencies, datesOptional, dateKind.
- Interaction : Filtrer un axe et consulter les prérequis.
- VAC-026 — critère proposé : Date inconnue reste inconnue ; estimation distinguée d'un engagement.
- Alternative légère : Liste ordonnée des jalons.
- Priorité proposée : extension ultérieure ; contrat métier : roadmap.

## VIS-027
**Analyses de sensibilité**
- Besoin / décision : Quel paramètre fait varier le plus un résultat ?
- Données requises : baseScenario, parameterRanges, outputDefinition, units, comparisonMethod.
- Interaction : Faire varier un paramètre avec les autres constants.
- VAC-027 — critère proposé : Variations comparables et bornées ; corrélations/dépendances signalées.
- Alternative légère : Table de variations et graphique 2D.
- Priorité proposée : extension ultérieure ; contrat métier : sensitivity.

## VIS-028
**Comparateurs de scénarios**
- Besoin / décision : Quelle option répond le mieux à des critères explicites ?
- Données requises : scenarios{id,inputs,outputs}, sharedUnits, objectives, caveats.
- Interaction : Choisir deux scénarios et lire écarts et compromis.
- VAC-028 — critère proposé : Même horizon et périmètre ; aucune recommandation automatique sans règle.
- Alternative légère : Table comparative et commentaire.
- Priorité proposée : candidate pour une première tranche ; contrat métier : comparison.
