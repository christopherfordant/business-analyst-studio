# Données, coûts et valeur
Statut : fiches proposées, aucune implémentation ni validation de rendu.
Règles communes et critères transversaux : ../ANIMATION_CATALOG.md. Les champs d'entrée sont des besoins de contrat, pas des schémas déjà implémentés.

## VIS-015
**Flux de données animés**
- Besoin / décision : Quelles informations passent entre quelles étapes ?
- Données requises : nodes, transfers{source,target,value,unit}, period, direction.
- Interaction : Suivre un transfert et réduire le mouvement.
- VAC-015 — critère proposé : Animation et synthèse portent les mêmes valeurs ; vitesse décorative sans signification métrique implicite.
- Alternative légère : Flèches statiques et tableau des échanges.
- Priorité proposée : extension ultérieure ; contrat métier : flow.

## VIS-016
**Diagrammes de Sankey**
- Besoin / décision : Où se répartit un volume mesuré ?
- Données requises : nodes, links{source,target,value}, unit, balancePolicy.
- Interaction : Sélection d'une branche et lecture des valeurs.
- VAC-016 — critère proposé : Entrées/sorties réconciliées ou écarts explicités ; valeurs négatives refusées.
- Alternative légère : Table de répartition et barres.
- Priorité proposée : extension ultérieure ; contrat métier : sankey.

## VIS-017
**Diagrammes de Pareto**
- Besoin / décision : Quelles catégories concentrent une mesure ?
- Données requises : categories{id,label,value}, unit, population, period.
- Interaction : Trier et lire le cumul.
- VAC-017 — critère proposé : Tri décroissant, total non nul ou état vide expliqué ; regroupements explicités.
- Alternative légère : Table triée et cumul numérique.
- Priorité proposée : extension ultérieure ; contrat métier : pareto.

## VIS-018
**Décomposition des coûts en blocs 3D**
- Besoin / décision : Quelles composantes expliquent un coût total ?
- Données requises : components{id,value,currency}, period, encodingDimension.
- Interaction : Sélectionner une composante et détailler son montant.
- VAC-018 — critère proposé : Somme égale au total ; volume ou hauteur ne trompe pas sur l'échelle.
- Alternative légère : Barres 2D et décomposition tabulaire.
- Priorité proposée : extension ultérieure ; contrat métier : cost-blocks.

## VIS-019
**Cascades budgétaires**
- Besoin / décision : Quels postes font passer d'une situation à une autre ?
- Données requises : openingValue, deltas{id,value}, closingValue, currency, period.
- Interaction : Inspecter les écarts et afficher leurs signes.
- VAC-019 — critère proposé : Valeur initiale plus écarts égale valeur finale ; arrondis tracés.
- Alternative légère : Table de rapprochement signée.
- Priorité proposée : prototype visuel à valider ; contrat métier : waterfall.

## VIS-020
**Indicateurs KPI animés**
- Besoin / décision : Quel résultat, selon quelle définition et par rapport à quoi ?
- Données requises : metrics{id,value,unit,definition,baseline,period,origin}.
- Interaction : Ouvrir définition et comparaison ; valeur finale immédiate en mouvement réduit.
- VAC-020 — critère proposé : Animation n'altère ni arrondi ni unité ; absence de référence n'est pas zéro.
- Alternative légère : Valeurs statiques et définitions.
- Priorité proposée : candidate pour une première tranche ; contrat métier : kpi.

## VIS-021
**Simulations de rentabilité**
- Besoin / décision : Sous quelles hypothèses une transformation crée-t-elle de la valeur ?
- Données requises : volume, durations, hourlyValue, realizationRate, recurringCost, setupCost, horizon.
- Interaction : Modifier les hypothèses, comparer et réinitialiser.
- VAC-021 — critère proposé : Capacité libérée séparée du gain monétaire ; coût initial nul ou bénéfice non positif traités explicitement.
- Alternative légère : Formulaire, formules et tableau de scénarios.
- Priorité proposée : candidate pour une première tranche ; contrat métier : value-simulation.
