# Collaboration Codex / Claude — proposition opérationnelle
Objectif : partager conventions, contrats et décisions sans recharger tout le projet.
Exécution successive ; un seul owner/lock. Reprise avec instruction agent, MANIFEST, STATE, HANDOFF et seul contexte de la tâche.
Avant modification : git status, tâche et verrou ; ne pas écraser de changements humains. Les verrous JSON sont une convention, pas un verrou transactionnel.

## Responsabilités
Codex : métier, architecture, contrats, simulations et vérification.
Claude : références, direction artistique, design system et animations.
Contrats et règles métier sont partagés ; une scène ne modifie pas les calculs pour produire un effet visuel.

## Développement futur, après autorisation
Branches distinctes proposées par tâche : codex/task-id ou claude/task-id ; répartition des fichiers définie avant travail.
Isolation par worktree si nécessaire, avec le skill approprié ; ne pas lancer deux builds/scènes simultanément sur les 8 Go déclarés.
Fusion locale après revue des contrats, tests pertinents et captures si visuel ; aucun push implicite.
Les fichiers partagés de contexte sont mis à jour successivement pour éviter les conflits.

## Checkpoint
Tâche, objectif, fichiers modifiés, décisions, exigences, vérifications et résultats réellement observés, blocages, prochaine action et fichiers à charger.
Si interruption : reprendre en comparant l'état Git et les preuves, pas en supposant la réussite de la tâche.
Aucune délégation supplémentaire ou transmission externe requise par ce document.
