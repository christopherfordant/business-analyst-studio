# TASK-009 — protocole senior persistant
Source : SRC-009, demande explicite de formaliser la méthode dans AGENTS.md ou CLAUDE.md.
Objectif : conserver une procédure commune réutilisable sans installer un skill.
- [x] Intégrer analyse, ressources, tâches/dépendances, autonomie, coût, confidentialité, contexte, QA, preuves et restitution dans AGENTS.md.
- [x] Faire référencer AGENTS.md par CLAUDE.md pour éviter les doublons.
- [x] Vérifier cohérence, suivi et checkpoint.
Critère : les sept sections du protocole couvrent les exigences utilisateur, les deux agents partagent les mêmes règles et aucune permission externe générale n'est inventée.

## Checkpoint PROTOCOL-01
Résultat observé : PROTOCOL-QA-001, PowerShell code 0 ; sept sections, renvoi Claude commun, 50 chemins indexés, références des 23 exigences/19 décisions/9 tâches résolues, verrou TASK-008 conservé et git diff --check réussi. Couverture de la consigne relue manuellement.
Une première sonde lexicale cherchait le pluriel « dépenses » alors que la règle complète était présente au singulier ; contrôle trop strict retiré après identification de la cause. Aucun défaut de règle de dépense constaté.
Les deux images de méthode ont été consultées avant le lot. Pourquoi : rendre l'autonomie reproductible ; droits : portée limitée à la demande ; relations : manifeste et renvoi partagé ; trace/réversibilité : Git ; concurrence : propriétaire unique. Suppression/volume/cycle de données métier : non applicables à l'édition de ces instructions. Lisibilité et absence de consigne contradictoire relues.
Fichiers modifiés : AGENTS.md, CLAUDE.md et contexte indexé. Décision DEC-019 ; exigences REQ-022/REQ-023. Aucun blocage pour le protocole.
Suite : TASK-008 reste en cours dans Emergent ; ne pas créer un deuxième projet ni resoumettre le brief.
