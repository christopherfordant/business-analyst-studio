# Contrats de données proposés — version 1
TASK-006. Convention de conception, pas un schéma exécutable ni une validation déjà implémentée.
Exemples synthétiques : contracts/EXAMPLES.json ; ils ne sont pas des données client.

## Enveloppe commune
| Champ | Sens / règle proposée |
|---|---|
| schemaVersion | Entier de version ; version inconnue refusée avec explication |
| caseId, scenarioId | Identifiants stables, non vides et sans donnée personnelle |
| datasetVersion, modelVersion | Versions des données et des règles, distinctes |
| origin | simulated, estimated, proxy ou real ; examples uniquement simulated |
| sourceDescription | Provenance, limites et périmètre décrits en texte |
| period | Période explicite si une mesure est temporelle ; pas de mélange implicite |
| payload | Contrat métier de la famille sélectionnée |

Distinction importante : real exige une preuve de provenance et des droits d'usage, pas seulement une chaîne de caractères. Les objets inconnus ne deviennent pas fiables parce qu'ils respectent une forme JSON.

## Processus — process
nodes : identifiants uniques, labels et types start/task/decision/end.
edges : identifiants uniques, source/target existants, conditionLabel pour un embranchement.
initialNodeId : référence présente. Toute étape sélectionnée a un libellé et une alternative textuelle.
Un graphe illustratif ne constitue ni une validation BPMN 2.0 ni un moteur d'exécution. Un XML BPMN éventuellement importé fera l'objet d'un contrat et de contrôles spécifiques.

## Comparaison — comparison
before et after : identifiants distincts et paramètres explicités.
sharedStepIds : correspondances facultatives, aucune assimilation forcée d'étapes non équivalentes.
metrics : définitions, valeurs, unités, période et origine par scénario.
Un indicateur sans données reste absent, jamais zéro ; mêmes unités et périmètre requis pour calculer un écart.

## Valeur théorique — value-simulation
monthlyVolume : entier supérieur ou égal à zéro.
baselineMinutes et targetMinutes : nombres finis supérieurs ou égaux à zéro.
hourlyCostEur, monthlyOperatingCostEur et setupCostEur : nombres finis supérieurs ou égaux à zéro.
cashRealizationRate : nombre de 0 à 1 ; scénario de référence 0 tant qu'aucune réalisation monétaire n'est démontrée.
horizonMonths : entier strictement positif.
La règle de calcul est explicitée dans SIMULATION_RULES.md ; aucune simulation de file d'attente n'est déduite d'un simple temps moyen.

## Résultat commun
scenarioId, datasetVersion, modelVersion et inputFingerprint : rattacher le résultat à ses entrées.
metrics : identifiant, valeur finie ou null, unité, définition.
warnings : limites et hypothèses sous forme textuelle ; erreurs dans un état distinct.
Toute vue utilise le même résultat. Un résultat ancien n'écrase pas une version plus récente du scénario.

## Scènes 3D
Contrat minimal envisagé : entities avec id, label, semanticRole, layerId ; relations avec source/target ; assetRef optionnel vers un actif autorisé.
État caméra, matériaux et rendu ne modifient jamais les métriques. Les unités spatiales sont des unités de scène, distinctes des unités métier.
Alternative légère produite à partir des mêmes entités/relations, sans inventer des coordonnées comme des mesures réelles.

## Validation future à implémenter
Types statiques + validation à l'entrée ; refus de NaN/infinis, doublons, références absentes et unités incompatibles. Les erreurs ne doivent pas déclencher des calculs partiels silencieux.
Choix de bibliothèque de schéma différé ; commencer par un contrat ciblé, pas un schéma universel des 35 visualisations.
Ajout compatible : champ optionnel défini ; rupture : nouvelle schemaVersion et adaptation explicite. Aucun changement de modèle sous une version inchangée.
