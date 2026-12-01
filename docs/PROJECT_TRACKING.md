# Suivi du projet — préparation locale
Objectif : disposer de tâches exploitables sans publication ni outil supplémentaire.
Source de vérité actuelle : docs/tasks/INDEX.md. Ce document décrit une correspondance future, pas un Project GitHub déjà créé.

## Champs proposés
Titre ; Task ID ; Phase ; Statut (Backlog, Ready, In progress, Review, Done, Blocked) ; Priorité ; Owner ; Exigences ; Dépendances ; Risque ; Preuve ; Référence du checkpoint.
Vues utiles : tableau par statut, tâches par phase, décisions en attente.
Une tâche Done possède une preuve ; Blocked doit décrire la condition manquante. Les durées et dates de livraison ne sont pas inventées.

## Règles de synchronisation future
La cible GitHub (propriétaire, dépôt, visibilité, Project) doit être identifiée avant toute écriture.
Conserver les identifiants locaux lors de création d'issues. Enregistrer les URLs retournées ; une reprise cherche d'abord cet identifiant pour éviter les doublons.
Ne pas exporter de captures personnelles, données métier sensibles, secrets ou traces Playwright.
La vue distante pourra devenir un miroir ; éviter deux autorités de statut contradictoires. Aucune migration n'a été exécutée.
