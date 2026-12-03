# Protocole — skills, outils et dépendances
Distinguer quatre états, sans les confondre : **installé** (fichiers présents), **détecté** (listé par l'agent au démarrage ou en cours de session), **chargé** (instructions effectivement lues via l'outil Skill ou lecture du SKILL.md), **utilisé** (a produit un résultat vérifiable consigné).
- Après installation : vérifier la détection (liste des skills de la session), puis un chargement réel ; consigner la preuve dans ATELIER_3D_01.md.
- Vérifier dépendances, scripts, hooks et commandes : lire les scripts avant exécution ; pas de hook automatique sans revue ; télémétrie coupée quand elle existe (`.impeccable/config.json`).
- Compatibilité Claude Code (`.claude/skills/`) et Codex (`.agents/skills/` ou `~/.agents/skills/`) : installer pour Codex quand le skill fournit une variante compatible ; sinon le signaler.
- N'installer que ce qui apporte une valeur mesurable à la tâche ; justifier les rejets.
## Inventaire (2026-12-02)
| Outil | Installé | Détecté (Claude) | Codex | Note |
|---|---|---|---|---|
| Superpowers (obra, MIT) | `.claude/skills/*` (15) | oui | à copier dans `.agents/skills` | skills seulement, sans hooks plugin |
| UI/UX Pro Max (MIT) | `.claude/skills/ui-ux-pro-max` | oui | idem | scripts Python locaux, sans réseau |
| Impeccable (Apache 2.0) | `.claude/skills/impeccable` | oui | variante `.agents/` fournie | sans hook ; télémétrie off ; moteur téléchargé à l'usage (somme de contrôle) |
| Spec Kit v1.4.6 | CLI pip + `.specify/` + `speckit-*` | oui | intégration codex disponible | init testé à blanc avant application |
| pixelmatch, pngjs | devDependencies app | n/a | n/a | diff entre itérations |
| scikit-image | pip | n/a | n/a | SSIM gaussien |
| Rejetés | R3F/Drei (réécriture), GSAP (inutile), pywinauto (UIA vide), compression GLB (gain négligeable) | | | |
