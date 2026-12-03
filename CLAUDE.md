# Reprise Claude Code
Le protocole commun demandé par l'utilisateur est dans AGENTS.md : le lire et l'appliquer intégralement, sans le dupliquer ici.
Lire ensuite docs/context/MANIFEST.json, docs/context/STATE.json et docs/context/HANDOFF.md ; ne charger que le contexte de la tâche active.
Répartition indicative : Codex pour métier, architecture, données, simulations et tests ; Claude pour direction artistique, expérience, composants visuels et animations. Elle ne modifie pas les autorisations ni les critères d'acceptation.
Travail successif par défaut, propriétaire/verrou unique et checkpoints partagés. Reprendre une opération interrompue en vérifiant son état avant de la relancer.
Le comparateur exploratoire Emergent est autorisé ; les choix de production ne sont pas validés par cette permission. Avant chaque lot QA/optimisation, appliquer les deux images de méthode comme prescrit dans AGENTS.md.

Contrat visuel obligatoire pour tout travail graphique : VISUAL_CONTRACT.md (critères §13 non modifiables sans demande utilisateur) et protocols/ (visual-fidelity, animation-validation, performance, chatgpt-communication, agent-handoff, skills-and-tools).

Autonomie (autorisation utilisateur durable, 2026-12-02) : décisions graphiques et techniques couvertes par VISUAL_CONTRACT.md sans sollicitation ; solliciter l'utilisateur uniquement pour blocage réel, contradiction majeure, dépense ou action sensible. Ne jamais déclarer la conformité sans preuve par critère.
