# Processus et parcours
Statut : fiches proposées, aucune implémentation ni validation de rendu.
Règles communes et critères transversaux : ../ANIMATION_CATALOG.md. Les champs d'entrée sont des besoins de contrat, pas des schémas déjà implémentés.

## VIS-008
**Parcours client animé**
- Besoin / décision : À quelles étapes apparaît une friction ?
- Données requises : stages{id,order,label}, metrics{stageId,value,unit}, personaFictional.
- Interaction : Parcourir les étapes et comparer deux parcours.
- VAC-008 — critère proposé : Aucune métrique n'est mélangée entre périodes ou populations incompatibles.
- Alternative légère : Frise et tableau des frictions.
- Priorité proposée : extension ultérieure ; contrat métier : journey.

## VIS-009
**BPMN vivant**
- Besoin / décision : Comment un dossier suit-il règles, décisions et exceptions ?
- Données requises : modelVersion, nodes, sequenceFlows, gatewayRules, traceEvents ; XML optionnel.
- Interaction : Lecture, pause, pas à pas et sélection d'un chemin.
- VAC-009 — critère proposé : Aucun jeton ne franchit une condition non satisfaite ; schéma simplifié étiqueté si non validé BPMN 2.0.
- Alternative légère : Processus statique et déroulé textuel.
- Priorité proposée : candidate pour une première tranche ; contrat métier : process.

## VIS-010
**Simulation de files d'attente**
- Besoin / décision : Quel effet ont arrivées, capacité et variabilité sur l'attente ?
- Données requises : arrivalModel, serviceModel, resources, horizon, seed, timeUnit.
- Interaction : Modifier un paramètre et relancer explicitement.
- VAC-010 — critère proposé : Les clients entrés, sortis et présents se réconcilient ; échauffement et hypothèses documentés.
- Alternative légère : Courbes 2D et tableau agrégé.
- Priorité proposée : extension ultérieure ; contrat métier : queue.

## VIS-011
**Détection des goulots d'étranglement**
- Besoin / décision : Quelle étape limite le débit et selon quel indicateur ?
- Données requises : steps, capacityPerPeriod, observedWorkload, period, metricDefinition.
- Interaction : Comparer charge/capacité et ouvrir l'explication.
- VAC-011 — critère proposé : Le classement découle d'une règle déclarée ; corrélation seule non présentée comme cause.
- Alternative légère : Barres comparatives et commentaire.
- Priorité proposée : extension ultérieure ; contrat métier : bottleneck.

## VIS-012
**Transformation AS-IS / TO-BE**
- Besoin / décision : Qu'est-ce qui change, pourquoi et avec quel compromis ?
- Données requises : beforeProcess, afterProcess, sharedStepIds, changeReasons, metricDefinitions.
- Interaction : Basculer ou comparer côte à côte sans perdre le contexte.
- VAC-012 — critère proposé : Les deux scénarios utilisent mêmes unités et périmètre ; exceptions visibles.
- Alternative légère : Deux tableaux et liste des écarts.
- Priorité proposée : candidate pour une première tranche ; contrat métier : comparison.

## VIS-013
**Process Mining**
- Besoin / décision : Quels parcours sont observés dans un journal d'événements ?
- Données requises : events{caseId,activity,timestamp}, timezone, completeness, origin ; cas fictifs.
- Interaction : Filtrer une variante et expliquer le calcul des fréquences.
- VAC-013 — critère proposé : Événements ordonnés et incomplets signalés ; aucune causalité inventée.
- Alternative légère : Table des variantes et fréquences.
- Priorité proposée : extension ultérieure ; contrat métier : event-log.

## VIS-014
**Replay historique**
- Besoin / décision : Comment l'état a-t-il évolué à une date donnée ?
- Données requises : events{id,timestamp,sequence}, initialState, timezone, version.
- Interaction : Pause, retour à un instant et pas à pas.
- VAC-014 — critère proposé : Même état initial et mêmes événements produisent le même état ; ordre des simultanés défini.
- Alternative légère : Chronologie et état tabulaire.
- Priorité proposée : extension ultérieure ; contrat métier : replay.
