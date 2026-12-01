# SRC-001 — consigne source
Source : SRC-002, lue via Playwright le 2026-12-01.

PHASE 01 — INITIALISATION ET GOUVERNANCE DU CONTEXTE
Mission

Initialiser les fondations documentaires et la mémoire persistante d'un projet nommé Business Analyst Studio.

Le projet doit devenir un portfolio professionnel interactif de Business Analyst, avec une bibliothèque de visualisations métier premium, des animations 2D, 2,5D et 3D, des simulations et du Data Storytelling.

À terme, il pourra évoluer vers un SaaS.

Cette session concerne exclusivement l'initialisation et la gouvernance du contexte.

Ne pas développer l'application.

Skills

Identifier les skills disponibles et utiliser, si elles sont effectivement accessibles et pertinentes :

Superpowers using-superpowers

Superpowers brainstorming

Superpowers writing-plans

Ne pas installer de skill ou de MCP pendant cette phase.

Contraintes

Windows 11.

VS Code.

8 Go de RAM.

GTX 1050, 3 Go de VRAM.

Collaboration successive entre Codex et Claude Code.

Priorité aux solutions gratuites et open source.

Qualité visuelle premium inspirée d'Awwwards et Herdr.

Respect strict des références visuelles qui seront fournies ultérieurement.

Gestion du contexte

Ne jamais considérer l'historique conversationnel comme source unique de vérité.

Créer une mémoire persistante locale, structurée, versionnée et facilement rechargeable.

Utiliser une stratégie de chargement progressif du contexte.

Ne lire que les fichiers nécessaires à la tâche active.

Ne pas scanner récursivement tout le dépôt sans justification.

Ne pas charger les fichiers binaires, les images ou les documents volumineux sans nécessité.

Ne pas inventer d'informations manquantes.

Structure à créer

AGENTS.md

CLAUDE.md

.gitignore

docs/context/PROJECT.md

docs/context/MANIFEST.json

docs/context/STATE.json

docs/context/DECISIONS.md

docs/context/REQUIREMENTS.md

docs/context/HANDOFF.md

docs/context/CHANGELOG.md

docs/context/OPEN_QUESTIONS.md

docs/context/SECURITY_POLICY.md

docs/tasks/INDEX.md

docs/tasks/PHASE_01.md

references/README.md

Responsabilités

PROJECT.md : vision et contraintes permanentes.

MANIFEST.json : index des documents, versions et règles de chargement.

STATE.json : phase active, statut, prochaine action et dernier checkpoint.

DECISIONS.md : décisions architecturales et métier avec identifiants uniques.

REQUIREMENTS.md : exigences validées et exigences proposées.

HANDOFF.md : transmission concise entre les agents.

CHANGELOG.md : historique des modifications significatives.

OPEN_QUESTIONS.md : inconnues et décisions en attente.

SECURITY_POLICY.md : règles de confidentialité et permissions.

INDEX.md : index des tâches et dépendances.

Règles de persistance

Chaque exigence doit avoir un identifiant unique.

Chaque décision doit avoir un identifiant unique.

Chaque tâche doit avoir un identifiant unique.

Distinguer explicitement :

Fait vérifié.

Hypothèse.

Proposition.

Décision validée.

Information inconnue.

Ne jamais supprimer silencieusement une exigence ou une décision.

Conserver l'historique des modifications via Git.

Limiter HANDOFF.md à environ 600 mots.

Limiter PROJECT.md à environ 800 mots.

Découper les documents qui deviennent trop volumineux.

Checkpoints

À chaque fin de tâche, enregistrer :

Identifiant de la tâche.

Objectif.

Fichiers modifiés.

Décisions prises.

Exigences concernées.

Tests exécutés.

Résultats réellement observés.

Blocages.

Prochaine action.

Fichiers nécessaires à la prochaine session.

Ne jamais déclarer une tâche terminée sans preuve de vérification.

Confidentialité

Travailler uniquement dans le dossier du projet.

Ne pas accéder aux autres dossiers personnels.

Ne pas lire les secrets, clés API, identifiants ou fichiers privés non nécessaires.

Ne pas transmettre les fichiers du projet à des MCP, services externes ou agents distants supplémentaires sans autorisation explicite.

Ne pas effectuer de push Git distant.

Ne pas activer de télémétrie supplémentaire.

Ne pas installer de dépendances.

Prévoir des données fictives ou anonymisées pour les démonstrations.

Ne jamais enregistrer de secrets dans la mémoire persistante.

Gestion de la fenêtre de contexte

Si une mesure fiable de la fenêtre de contexte est disponible, surveiller son occupation.

Préparer un checkpoint avant d'approcher la limite.

Si cette mesure n'est pas disponible, ne pas inventer de pourcentage.

Dans ce cas, travailler par petites unités et enregistrer un checkpoint après chaque unité terminée.

Ne jamais dépendre exclusivement d'une compression automatique du contexte.

Exécution

Inspecter uniquement le dossier courant.

Vérifier si Git est initialisé.

Préserver les fichiers existants.

Créer la structure documentaire minimale.

Vérifier la validité des fichiers JSON.

Vérifier la cohérence des identifiants et des références.

Vérifier les fichiers destinés à être suivis par Git.

Enregistrer le checkpoint PHASE-01.

Préparer la reprise de la phase 02.

Conditions d'arrêt

Arrêter immédiatement en cas de conflit avec des fichiers existants, de risque de confidentialité ou de décision structurante non validée.

À la fin, présenter uniquement :

Les fichiers créés.

Les vérifications effectuées.

Les décisions proposées.

Les blocages éventuels.

Le checkpoint.

Les instructions de reprise.

Ne pas commencer la phase 02.

Attendre ma validation.
