# Protocole — relais Claude ↔ Codex
- Mémoire unique (pas de registre concurrent) : `docs/context/STATE.json` (owner, lock, next_action), `docs/context/HANDOFF.md` (≤ 600 mots), journal `docs/tasks/ATELIER_3D_01.md`. Les arborescences `memory/` et `evidence/` proposées correspondent respectivement à ces fichiers et à `artifacts/atelier-3d/`.
- Checkpoint après chaque unité visuelle : itération, écarts mesurés, décision artistique, fichiers modifiés, prochaine action.
- Reprise : lire AGENTS.md/CLAUDE.md, MANIFEST, STATE, HANDOFF, puis VISUAL_CONTRACT.md et le protocole de la tâche.
- Serveur de dev : `npm run dev` dans `app/` (port 5173) ; vérifier s'il tourne déjà avant de le relancer.
- Verrou : réserver dans STATE avant modification ; libérer à la fin de l'unité ; ne pas forcer un verrou existant.
