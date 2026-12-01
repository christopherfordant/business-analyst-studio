# PHASE-03 — inventaire utile des skills et outils
Date : 2026-12-01. TASK-003. « Disponible » signifie annoncé dans cette session ; ne prouve ni permission de compte, ni appel réussi, ni sécurité intrinsèque.

## Skills
| Skill | État observé | Usage |
|---|---|---|
| using-superpowers | Lu et appliqué | Choisir les méthodes pertinentes |
| brainstorming | Lu et appliqué au périmètre | Distinguer besoin, propositions et implémentation |
| writing-plans | Lu et appliqué à la documentation | Étapes et critères vérifiables |
| verification-before-completion | Lu et appliqué | Preuves avant conclusion |
| systematic-debugging | Annoncé disponible | À charger si comportement inattendu |
| test-driven-development | Annoncé disponible | À charger avant futur code fonctionnel |
| sites | Annoncé disponible | À charger lorsque le site sera effectivement construit |
| figma / imagegen | Annoncés disponibles | Inutiles pour cet audit documentaire |
| UI/UX Pro Max / Impeccable | Non présents dans le catalogue fourni | Installation/provenance non vérifiées ; aucun usage revendiqué |

## Outils
| Outil | État et accès réellement utilisés | Décision actuelle |
|---|---|---|
| PowerShell, Git, édition de fichiers | Utilisés dans le projet ; Git 2.50.0.windows.2 observé à PHASE-01 | Retenus |
| view_image | Deux pièces jointes lues | Obligatoire par lot QA selon SRC-005 |
| Playwright | Lecture du chat réussie à PHASE-01 | Retenu pour la future vérification du rendu |
| Recherche web | Documentation officielle consultée | Retenue pour informations évolutives |
| Context7 | Outils de résolution et documentation annoncés | Disponible si besoin technique précis ; non appelé ici |
| GitHub | Outils de dépôts, issues et PR annoncés | Aucun accès privé nécessaire ; pas de remote cible |
| GitHub Projects | Aucun outil dédié Projects identifié dans la surface annoncée | Usage distant différé ; alternative locale préparée |
| Figma | Outils annoncés | Aucun fichier cible ni besoin actuel |
| Mémoire vectorielle/RAG | Aucun index du projet créé | Manifeste + recherche ciblée suffisants actuellement |

## Évaluation des outils cités par l'utilisateur
- Spec Kit : documentation officielle consultée ; méthode fondée sur spécification, plan, tâches et contrôles. Le projet en suit les principes de façon manuelle, sans prétendre avoir exécuté ses commandes. Installation différée pour éviter deux mémoires concurrentes. Si adoption : épingler une version, lire les scripts et migrer les registres sans écrasement.
- LangGraph : documentation officielle consultée ; orchestration avec état et reprise. Aucun flux IA du produit n'est encore spécifié. Réévaluer lors du générateur de présentations ; pas d'usage pour piloter de simples fichiers de documentation.
- GitHub Projects : tableau/board/roadmap lié aux issues et PR. Utile à la collaboration distante ; préparation locale dans PROJECT_TRACKING.md. Aucune création distante, aucun compte arbitraire.
Aucun benchmark matériel, contrôle de licence de version précise ou audit complet de chaîne d'approvisionnement n'a été réalisé. Avant installation : vérifier origine, licence de la version, maintenance, scripts, permissions et impact ressources.

## Sources publiques consultées
- [Spec Kit : démarrage officiel](https://github.github.com/spec-kit/quickstart)
- [LangGraph : présentation officielle](https://docs.langchain.com/oss/python/langgraph/overview)
- [GitHub Projects : documentation officielle](https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/about-projects)
