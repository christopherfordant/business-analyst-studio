# PHASE-05 — catalogue des visualisations
TASK-005. Source : vision de SRC-002 ; formulation métier et critères proposés par Codex. Aucun composant n'est développé, aucune technologie imposée par une fiche.
Index machine : catalog/INDEX.json. Les 35 fiches sont réparties en cinq fichiers pour un chargement sélectif.

## Navigation
| Groupe | Fiches | Document |
|---|---|---|
| Architecture et dépendances | VIS-001 à VIS-007 | [Fiches](catalog/01-architecture.md) |
| Processus et parcours | VIS-008 à VIS-014 | [Fiches](catalog/02-processus.md) |
| Données, coûts et valeur | VIS-015 à VIS-021 | [Fiches](catalog/03-donnees-finance.md) |
| Diagnostic et décision | VIS-022 à VIS-028 | [Fiches](catalog/04-decision.md) |
| Simulations avancées et territoire | VIS-029 à VIS-035 | [Fiches](catalog/05-simulations.md) |

## Priorisation proposée
Les priorités de l'index ne sont pas un périmètre validé.
- Candidats première tranche : VIS-009, VIS-012, VIS-020, VIS-021, VIS-028. Ils soutiennent les cinq histoires proposées de PRODUCT_SCOPE.
- Prototypes de direction artistique : VIS-001, VIS-002 et VIS-019. La cascade financière sert de base explicable à la visualisation financière immersive ; ce choix reste une proposition.
- Les 27 autres fiches restent des extensions possibles, sans ordre de livraison engagé.
Ne pas charger tous les moteurs ou les 35 visualisations à l'ouverture du site.

## Critères transversaux proposés
VAC-T01 : mêmes données, unités, périmètre et période entre représentation riche, alternative légère et résumé.
VAC-T02 : provenance réelle/simulée/estimée/proxy, hypothèses et version visibles ; donnée manquante distincte de zéro.
VAC-T03 : commande accessible au clavier, focus visible, information non fondée seulement sur couleur ou mouvement.
VAC-T04 : pause/reset explicites lorsque l'état évolue ; réduction des animations préserve l'information.
VAC-T05 : erreur/absence de données et indisponibilité 3D aboutissent à une explication et à l'alternative.
VAC-T06 : intégrité des identifiants/références et limites d'entrée vérifiées avant calcul/rendu.
VAC-T07 : pour une simulation, le modèle et sa limite de validité sont affichés ; animation illustrative distincte d'un calcul.
VAC-T08 : une nouvelle donnée compatible avec le contrat ne nécessite pas de réécrire le composant ; démontrer deux jeux fictifs à l'implémentation.

## Impacts des deux images
Le pourquoi est indiqué dans chaque fiche. Les entités liées et la cohérence apparaissent dans le contrat et le critère local. Les données publiques sont fictives ; pas de rôle de suppression ni de conservation légale inventé. Trace/version, reset et accessibilité sont communs.
Si une future fiche ajoute données personnelles, persistance, concurrence ou opération destructive, son analyse devra être refaite avec droits, relations, effacement/restauration et échecs partiels. Le catalogue ne constitue pas cette validation future.

## Limites de cette phase
La difficulté augmente en général avec données temporelles, stochasticité, calibration et géométries/actifs 3D ; aucune durée ou performance n'est estimée sans prototype.
Les fiches définissent des entrées minimales de conception ; DATA_CONTRACTS décrit seulement les premières familles candidates. Les autres contrats seront détaillés au moment de leur sélection.
