# Architecture et dépendances
Statut : fiches proposées, aucune implémentation ni validation de rendu.
Règles communes et critères transversaux : ../ANIMATION_CATALOG.md. Les champs d'entrée sont des besoins de contrat, pas des schémas déjà implémentés.

## VIS-001
**Architecture métier en éclaté**
- Besoin / décision : Quelles couches contribuent au service et où se situe le changement ?
- Données requises : layers{id,label,order}, links{source,target}, annotations ; unité de comparaison explicite.
- Interaction : Séparer/recomposer les couches et sélectionner une responsabilité.
- VAC-001 — critère proposé : Une couche conserve identité, ordre et relations dans tous les états.
- Alternative légère : Schéma 2D et liste hiérarchique.
- Priorité proposée : prototype visuel à valider ; contrat métier : 3d-exploded.

## VIS-002
**Entreprise miniature en 3D**
- Besoin / décision : Où circulent travail, valeur et responsabilités ?
- Données requises : units{id,label,position}, flows{source,target,volume,unit}, période.
- Interaction : Sélection d'une unité et lecture d'un flux ; caméra réinitialisable.
- VAC-002 — critère proposé : La taille apparente ne représente un volume que si l'échelle est explicitée.
- Alternative légère : Carte isométrique SVG et tableau de flux.
- Priorité proposée : prototype visuel à valider ; contrat métier : miniature.

## VIS-003
**Architecture SI interactive**
- Besoin / décision : Quels systèmes et interfaces portent un parcours ?
- Données requises : systems{id,label}, interfaces{source,target,protocol}, dataCategories.
- Interaction : Filtrer un domaine et inspecter une interface.
- VAC-003 — critère proposé : Toute interface référence deux systèmes présents ; aucune information secrète dans les exemples.
- Alternative légère : Graphe 2D et table des interfaces.
- Priorité proposée : extension ultérieure ; contrat métier : graph.

## VIS-004
**Radiographie des couches applicatives**
- Besoin / décision : Où se trouvent logique, données et dépendances ?
- Données requises : components{id,layer}, dependencies{source,target}, boundaryLabels.
- Interaction : Activer une couche et suivre une dépendance.
- VAC-004 — critère proposé : Une couche masquée reste consultable textuellement ; les frontières sont stables.
- Alternative légère : Liste par couche et diagramme statique.
- Priorité proposée : extension ultérieure ; contrat métier : layers.

## VIS-005
**Analyse des dépendances**
- Besoin / décision : Quels éléments seront affectés par une modification ?
- Données requises : nodes{id,label}, edges{source,target,type}, impactedIds.
- Interaction : Sélectionner un nœud et parcourir les impacts directs/indirects.
- VAC-005 — critère proposé : Les cycles sont signalés et ne produisent pas de parcours infini.
- Alternative légère : Matrice de dépendances et liste d'impacts.
- Priorité proposée : extension ultérieure ; contrat métier : graph.

## VIS-006
**Gouvernance et traçabilité des données**
- Besoin / décision : D'où provient un indicateur et quelle transformation le produit ?
- Données requises : datasets{id,origin}, transforms{id,version}, lineageEdges, ownersRole.
- Interaction : Remonter la lignée d'un indicateur à sa source.
- VAC-006 — critère proposé : Chaque indicateur possède une provenance ; propriétaire désigné par rôle sans donnée personnelle inutile.
- Alternative légère : Table de lignée et définitions.
- Priorité proposée : extension ultérieure ; contrat métier : lineage.

## VIS-007
**Simulation de migration informatique**
- Besoin / décision : Dans quel ordre migrer sans rompre les dépendances ?
- Données requises : components, dependencyEdges, waves{id,order}, constraints, rollbackSteps.
- Interaction : Déplacer une vague hypothétique et comparer les risques.
- VAC-007 — critère proposé : Tout déplacement invalide est expliqué ; aucune opération sur un vrai SI.
- Alternative légère : Planning de vagues et impacts textuels.
- Priorité proposée : extension ultérieure ; contrat métier : migration.
