# Simulations avancées et territoire
Statut : fiches proposées, aucune implémentation ni validation de rendu.
Règles communes et critères transversaux : ../ANIMATION_CATALOG.md. Les champs d'entrée sont des besoins de contrat, pas des schémas déjà implémentés.

## VIS-029
**Cartographies géographiques en relief**
- Besoin / décision : Comment une mesure varie-t-elle sur un territoire ?
- Données requises : areas{id,geometry,metric}, projection, unit, period, populationDenominator.
- Interaction : Sélectionner une zone et afficher la valeur normalisée.
- VAC-029 — critère proposé : Surface/hauteur et population ne sont pas confondues ; géométrie/provenance autorisées.
- Alternative légère : Carte plane et tableau par zone.
- Priorité proposée : extension ultérieure ; contrat métier : map.

## VIS-030
**Simulations Monte-Carlo**
- Besoin / décision : Quelle incertitude sous des distributions et dépendances déclarées ?
- Données requises : distributions, dependencies, samples, seed, outputDefinition.
- Interaction : Relancer avec graine donnée et lire quantiles.
- VAC-030 — critère proposé : Reproductibilité déclarée ; convergence examinée ; intervalle simulé non présenté comme garantie.
- Alternative légère : Histogramme 2D et quantiles.
- Priorité proposée : extension ultérieure ; contrat métier : monte-carlo.

## VIS-031
**Digital Twins métier**
- Besoin / décision : Quel modèle simule quelles observations et avec quelles limites ?
- Données requises : modelVersion, calibrationData, state, time, validationEvidence, uncertainty.
- Interaction : Modifier un scénario hors production et voir les conséquences.
- VAC-031 — critère proposé : Modèle de démonstration étiqueté ; pas de jumeau réel revendiqué sans calibration/validation.
- Alternative légère : Modèle statique et hypothèses.
- Priorité proposée : extension ultérieure ; contrat métier : digital-twin.

## VIS-032
**Effets domino organisationnels**
- Besoin / décision : Comment une perturbation se propage-t-elle dans un modèle ?
- Données requises : dependencyGraph, propagationRules, initialShock, stoppingRule.
- Interaction : Injecter une perturbation fictive et suivre les étapes.
- VAC-032 — critère proposé : Règles explicites, cycles bornés, pas de causalité réelle revendiquée.
- Alternative légère : Graphe 2D et journal de propagation.
- Priorité proposée : extension ultérieure ; contrat métier : propagation.

## VIS-033
**Simulation de montée en charge**
- Besoin / décision : Quelle capacité théorique reste disponible quand la charge augmente ?
- Données requises : loadProfile, capacityModel, saturationRule, timeUnit, horizon.
- Interaction : Augmenter la charge et observer seuils et limites.
- VAC-033 — critère proposé : Modèle théorique distingué d'un test de charge réel ; domaine de validité indiqué.
- Alternative légère : Courbes et seuils textuels.
- Priorité proposée : extension ultérieure ; contrat métier : load-model.

## VIS-034
**Simulation de conduite du changement**
- Besoin / décision : Quels effets hypothétiques ont formation, adoption et accompagnement ?
- Données requises : cohortsFictional, adoptionAssumptions, interventions, timeSteps.
- Interaction : Comparer des interventions et leurs hypothèses.
- VAC-034 — critère proposé : Aucun score individuel réel ; résultats explicitement hypothétiques et non prédictifs.
- Alternative légère : Table des hypothèses et scénarios.
- Priorité proposée : extension ultérieure ; contrat métier : change-model.

## VIS-035
**Serious Games métier**
- Besoin / décision : Quel arbitrage veut-on faire apprendre par une décision ?
- Données requises : initialState, actions, transitionRules, scoringRubric, seedOptional.
- Interaction : Choisir une action, lire les conséquences, recommencer.
- VAC-035 — critère proposé : Chaque score est expliqué ; retour à l'état initial et accès clavier possibles.
- Alternative légère : Parcours textuel à choix.
- Priorité proposée : extension ultérieure ; contrat métier : serious-game.
