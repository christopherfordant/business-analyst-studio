# Exécution sobre et contrôlée
Source : message utilisateur du 2026-12-01, SRC-005.

## Consigne professionnelle retenue
Poursuivre les étapes du projet avec les skills pertinents et des checkpoints locaux. Évaluer Spec Kit, LangGraph et GitHub Projects selon le besoin. Pour toute tâche, privilégier le contexte utile le plus court et le niveau de modèle et d'effort le plus économique qui satisfait les critères de qualité. Avant tout lot de tests, régression ou optimisation, consulter les deux images de méthode et analyser les conséquences métier, techniques et humaines. Documenter les résultats réellement observés et les limites.

## Routage et coût
- Seuil de continuité demandé par l'utilisateur : quota hebdomadaire restant de l'outil actif à 1 % ou moins → checkpoint puis relais Claude si accessible et autorisé. Déclenchement sur preuve fiable ou signalement utilisateur ; aucun accès au quota ou changement de modèle ne doit être présumé. Voir AGENTS.md, section 7. Ce seuil est indépendant des crédits Emergent et du contexte.
- Lecture, classement, mise en forme, contrôles déterministes : outils locaux ; pas de modèle supplémentaire.
- Transformation simple si un modèle est configurable : modèle économique disponible, effort faible ; sortie courte.
- Ambiguïté métier, architecture, sécurité ou échec inexpliqué : augmenter l'effort seulement pour la question concernée.
- Escalade : consigner tâche, motif, options exposées par l'outil et résultat. Pas d'essais de plusieurs modèles sans critère d'arrêt.
- Un modèle moins coûteux ne consomme pas nécessairement moins de tokens. Mesurer entrée, sortie, latence et coût uniquement si des métriques fiables existent.
- Cette session n'a pas modifié son propre modèle ou son effort ; aucun routage de modèles supplémentaire n'a été exécuté.
- Mise à jour prototype : modèle actif de Codex inchangé ; Gemini3.8Flash a été sélectionné explicitement dans Emergent pour TASK-008. L'observation historique ci-dessus concernait la phase documentaire. Aucun réglage d'effort Emergent exposé ni économie de tokens mesurée.
- Ne pas déléguer, multiplier les agents ou installer un orchestrateur pour une simple économie supposée.
- Recherche ciblée : manifeste, fichier utile, extrait court. Les images sont rouvertes pour les lots de vérification selon l'instruction utilisateur.

## Outils optionnels
La permission conditionnelle « si besoin » autorise leur évaluation, pas une obligation de les installer.
Spec Kit : réévaluer quand une fonctionnalité est prête à être spécifiée et que son automatisation évite réellement une duplication.
LangGraph : réévaluer pour une génération IA multi-étapes nécessitant état persistant, reprise et approbation ; aucun besoin d'orchestration IA démontré aujourd'hui.
GitHub Projects : préparer les champs et tâches localement ; aucun dépôt distant cible n'est configuré. Ne rien créer dans un compte ou une organisation choisis au hasard.
Aucun service payant ou envoi de contenu projet supplémentaire n'est requis pour les livrables présents.
