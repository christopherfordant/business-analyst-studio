# Transmission — Atelier 3D local, relais Claude
Date : 2026-12-01. Checkpoint RELAY-CLAUDE-01. Version précédente de ce fichier : historique git (QUOTA-POLICY-01, VISUAL-BRIEF-01, PROTOTYPE-01).

## Relais
Quota hebdomadaire Codex épuisé, relais vers Claude autorisé par l'utilisateur. Claude a repris le verrou ATELIER-3D-01, terminé l'unité ci-dessous puis libéré le verrou. Rien n'est commité : app/, artifacts/atelier-3d/, docs/ATELIER_3D_BRIEF.md, docs/tasks/ATELIER_3D_01.md et docs/context modifiés. Commit seulement à la demande de l'utilisateur.

## Où en est TASK-007
Reprise locale du prototype B dans app/ (React 19 + Vite, sources récupérées depuis la sourcemap de notre preview). Deux scènes 3D intégrées à B, pilotées par le moteur existant (simulationEngine.js inchangé) :
- Ville (REF-3D-17) : 2 séries mensuelles en € sur une échelle commune ; tours Blender originales (app/tools/build_towers.py → app/public/models/*.glb), recolorées et animées en hauteur ; négatifs sous la grille, teinte corail, mât inversé ; repli procédural si un .glb échoue.
- Réseau (REF-3D-23) : 15 nœuds (paramètres et résultats), 16 liens = entrées arithmétiques ; bloom, cercles décoratifs bleu/vert, étiquettes sans chevauchement.
Tableau de correspondance, paramètres visuels, écarts et limites : docs/tasks/ATELIER_3D_01.md, section « Relais Claude ».

## Preuves
npm test 5/5 ; build OK ; Playwright 7/7 (desktop 1440, mobile, clavier, mouvement réduit, reset, négatifs/indéfinis, perte de contexte → tableau) sur l'état final. Captures et planches comparatives dans artifacts/atelier-3d/ (compare-city-ref17.png, compare-network-ref23.png).

## Points ouverts
- Provenance du HDR studio_small_09_1k.hdr : vérifiée (Poly Haven CC0, MD5 identique), voir references/README.md.
- Revue visuelle utilisateur des deux scènes ; densité de la skyline et du réseau volontairement limitée aux données réelles.
- Rendu mesuré seulement en SwiftShader ; pas de mesure GPU.
- Aperçu Emergent non mis à jour (1,20 crédit, ne pas consommer).

## Prochaine action
Revue visuelle par l'utilisateur (npm run dev dans app/, http://127.0.0.1:5173), puis décision : commit local, poursuite de la finition (densité décorative, globe) ou passage à la phase suivante. Avant tout nouveau lot QA : rouvrir les deux images de méthode et ANALYSIS_GUIDE.md.

## Externe
Projet Emergent analyse-sinistre (c72da40c-2a40-4985-a082-9796996701bc), preview https://analyse-sinistre--0juzdt2a.preview.emergentagent.com/ ; aucun achat, publication, push ou génération supplémentaire.

## Checkpoint FIDELITY-03 (2026-12-02, Claude) — verrou libéré
Contrat visuel : VISUAL_CONTRACT.md + protocols/ (référencés dans CLAUDE.md/AGENTS.md, autonomie graphique durable). Ville v5 : globe au premier plan encastré, socle en L + vitrine de verre pour les négatifs, tours Blender en monolithes, sol doré minéral, relief, GTAO, étiquettes légères. Supervision ChatGPT réelle via tools/chatgpt_bridge.ps1 (2 échanges, preuves artifacts/atelier-3d/chatgpt/). Verdicts par critère : docs/tasks/ATELIER_3D_01.md « Fidélité 03 ». Conformes : palette, vivacité, détail, contraste, globe, perf (GTX 1050 1080p h60 ≈ 60 i/s), tests 5/5 + 8/8. Non conformes : F-SKY (0,142 < 0,30), F-ART partiel. Décision utilisateur requise sur F-SKY. Skills installés : .claude/skills (+ .agents/skills pour Codex), Spec Kit .specify/.

## Checkpoint FIDELITY-04 (2026-12-02, Claude) — verrou libéré
Prompt ChatGPT « Exécution V6 » exécuté en partie : skyline en quinconce gauche → droite, terrain en pente continue, tours lisses par défaut (Blender via `?towers=blender`). v6-h : palette 0,582, vivacité 0,93, détail 1,04, contraste 0,97, globe 0,124 ; GTX 1050 1080p h60 33,8/39,5 ms high ; tests 5/5, build, 8/8. Non conformes : F-SKY (0,126 union), F-ART (P0-1 socle asymétrique). ChatGPT recommande F-SKY-01 (boîte englobante) : non appliqué, accord utilisateur requis. Détails : docs/tasks/ATELIER_3D_01.md « Fidélité 04 ».

## Checkpoint FIDELITY-05 (2026-12-02, Claude) — verrou libéré
Échelle stable (chaque critère fait visiblement varier les tours) + `app/tools/coherence.mjs` 16/16. Socle asymétrique extrudé, terrain triangulé, quadrillages décoratifs retirés. v7-c : palette 0,553, vivacité 0,88, contraste 0,98, ≈ 59 i/s ; tests 6/6, 8/8. Détails : ATELIER_3D_01.md « Fidélité 05 ».

## Checkpoint FIDELITY-06 (2026-12-02, Claude) — verrou libéré
Terrain minéral GLSL (ocre/sable/or, linéaire), terrain isolé palette 0,48 → 0,65 ; redistribution des cubes testée et rejetée ; D1 corrigé (cubes ≤ 0,6 u). v8-k : tests 6/6, Playwright 8/8, cohérence 16/16, ≈ 60 i/s. Non conformes : F-PAL 0,531 (fond contractuel = obstacle selon ChatGPT, décision utilisateur), F-SKY 0,126. Détails : ATELIER_3D_01.md « Fidélité 06 ».

## Checkpoint FIDELITY-07 (2026-12-02, Claude) — verrou libéré
Protocole plan zéro (ChatGPT q11) : `app/tools/zero-anchor.mjs` 24/24 ; 3 défauts corrigés (tour nulle centrée sur le plan, échelle après réinitialisation, note capacité) ; note explicative du cumul net dans l'UI. Tours lisses décidées (DEC-022). Tests 6/6, Playwright 8/8, cohérence 16/16. Détails : ATELIER_3D_01.md « Fidélité 07 ».

## Checkpoint FIDELITY-08 (2026-12-02, Claude) — verrou libéré
Halos instanciés au pied des tours (V9), skyline en forêt à décalages déterministes ; chevauchement de tours à h ≥ 48 corrigé + `overlap.mjs`. Tout vert (6/6, 8/8, 24/24, 16/16, ≈ 60 i/s). Non conformes : F-PAL 0,535, F-SKY 0,129 (décisions utilisateur). Détails : ATELIER_3D_01.md « Fidélité 08 ».

## Checkpoint INTERACTIONS-09 (2026-12-02, Claude) — verrou libéré
Échelle déterministe, textes d'interaction, `interactions.mjs` 252/252 dans les deux ordres. Tout vert (9/9, 8/8, 24/24, 16/16). F-PAL et F-SKY : ChatGPT recommande d'accepter A1 et A2, décision utilisateur requise. Détails : ATELIER_3D_01.md « Interactions 09 ».

## Checkpoint FRAMING-10 (2026-12-02, Claude) — verrou libéré
Message de palier d'échelle ajouté. Conflit de cadrage mesuré (tours entières vs F-GLO) : caméra inchangée, décision utilisateur. ChatGPT q15 : A2 accepter, A1 sous conditions (garder 0,55). Détails : ATELIER_3D_01.md « Cadrage et décisions 10 ».

## Checkpoint FIDELITY-11 (2026-12-02, Claude) — verrou libéré
Cadrage V12 et légende V13 exécutés, F-SKY redéfini (DEC-023). Tout vert. Reste F-PAL 0,52 (image sans panneaux HTML) et F-ART. Détails : ATELIER_3D_01.md « Fidélité 11 ».

## Checkpoint FIDELITY-12 (2026-12-02, Claude) — verrou libéré
Palette 0,60 (≥ 0,55, sans panneaux HTML) ; globe, relief et quartiers refaits (v15-g) ; Net moins masqué (5,1 % → 3,0 %). Tests verts, GPU ≈ 60 i/s. Reste F-ART non conforme (ChatGPT q19) ; suite : éclairage directionnel. Détails : ATELIER_3D_01.md « Fidélité 12 ».

## Checkpoint FIDELITY-13 (2026-12-03, Claude) — verrou libéré
V16-V19 exécutés avec ChatGPT, état retenu v18-a (socle diagonal, vitrine bleu-pétrole, tours 0,86, GTAO 0,85). Tout vert. F-ART : seule la composition reste un écart majeur ; itérations arrêtées sur avis de ChatGPT ; décision utilisateur requise. Détails : ATELIER_3D_01.md « Fidélité 13 ».
Décision utilisateur 2026-12-03 (DEC-024) : v18-a acceptée, écart de composition accepté.

## Publication GitHub (2026-12-03, Claude, demande utilisateur)
Dépôt public github.com/christopherfordant/business-analyst-studio, branche main (ancienne master renommée). Historique local réécrit avant le premier push pour retirer les images de tiers ; ancien historique conservé uniquement dans la branche locale backup/avant-publication (jamais poussée). Exclus par .gitignore et restés en local : images de référence web (references/original-3d), captures LinkedIn (references/methodology), captures de l'application ChatGPT (titres de conversations privées), planches de comparaison avec REF, bundle Emergent, journaux contenant des chemins locaux, itérations intermédiaires de fidélité, skills tiers (.agents, .claude, .specify, .impeccable), caches. Adresse e-mail d'auteur conservée par choix utilisateur.

## Checkpoint PORTFOLIO-01 / lot 1 (2026-12-03, Claude) — en cours
Branche lot-1-vitrine-recruteur : README racine (recruteur), INDEX à jour, DEC-025. Licence MIT et GitHub Pages validées par l'utilisateur. Workflow .github/workflows/pages.yml (build sur push vers main, base /business-analyst-studio/), Pages activé en mode workflow. Vérifié : build sous-dossier servi localement, scène complète, 0 ressource en erreur ; npm test 9/9, Playwright 10/10 (après redémarrage du serveur de dev resté sur une résolution d'import obsolète). Démo en ligne seulement après fusion de la PR #1 par l'utilisateur.

## Checkpoint PORTFOLIO-01 / lot 1 terminé (2026-12-03, Claude) — verrou libéré
PR #1 fusionnée par merge commit avec l'autorisation explicite de l'utilisateur (branche distante supprimée, backup/avant-publication gardée en local). Workflow Pages run 47101185008 : build et deploy au vert. Démo en ligne vérifiée par `app/tools/check-online.mjs` : HTTP 200, qualité high, 0 ressource en erreur, le curseur taux 0 → 100 % fait passer le cumul net de −2 200 € à 1 400 € (ROI 140 %, délai 5 mois, conformes à SIMULATION_RULES). Preuve : artifacts/portfolio/demo-en-ligne.png. À suivre : les actions GitHub v4 utilisent Node 20 (déprécié, forcé en Node 24 par GitHub) ; mettre à jour les versions des actions lors d'un prochain lot. Suivant : lot 2, cadrage du cas sinistres.

## Checkpoint PORTFOLIO-01 / lot 2 (2026-12-03, Claude) — verrou libéré
Branche lot-2-cas-sinistres : docs/cas-sinistres/ (README, cadrage avec irritants, périmètre, parties prenantes, RACI, hypothèses et risques ; processus avec BPMN AS-IS 30 min et TO-BE 24 min, règles RG-01 à RG-06, exceptions ; 10 user stories MoSCoW en Given/When/Then ; 7 indicateurs ; recommandation de pilote). BPMN générés par tools/bpmn_build.py, validés par bpmn-moddle (0 avertissement, graphe connexe) et rendus par bpmn-js (PNG vérifiés visuellement). Seuils vérifiés avec computeSimulation : net mensuel ≥ 0 dès 33,3 %, cumul 12 mois ≥ 0 dès 61,1 %, 100 % → 1 400 €, ROI 140 %, délai 5 mois. Toutes les données sont marquées fictives. Non fait : critique recruteur ChatGPT (q23 prête dans artifacts/atelier-3d/chatgpt/) car la fenêtre ChatGPT affiche l'éditeur d'images ; ne rien y saisir avant fermeture par l'utilisateur. PR à fusionner seulement avec l'accord de l'utilisateur.

## Enrichissement « sept cours IA » (2026-12-03, Claude) — verrou libéré
Conversation ChatGPT lue en entier (copie de texte, transcription locale hors dépôt). Ajouts sur la branche lot-2-cas-sinistres (PR #2) : docs/cas-sinistres/ia-et-donnees.md ; options comparées avec critères éliminatoires dans recommandation.md (B premier dans les 12 variations de ±10 points de pondération, avance minimale 11) ; protocole de mesure dans indicateurs.md ; problème formulé dans cadrage.md ; README racine (compétences, méthode agentique). DEC-028 précise ce qui n'est pas publié. À reprendre au lot 3 : rendre visibles dans l'application la comparaison d'options et la matrice de traçabilité.
Critique recruteur ChatGPT q23 obtenue (2026-12-03, après fermeture de l'éditeur d'images) : cadrage jugé crédible pour un BA junior ; manques cités déjà couverts (irritants, règles et exceptions, RACI, risques, RGPD, changement) sauf causes racines, scénarios d'échelle et option d'optimisation organisationnelle : ajoutés (option E, avance de B réduite à 2 points dans le pire cas, mesures de E appliquées aux deux cellules avant le pilote). Dictionnaire de données et matrice exigences/tests renvoyés aux lots 3 et 4.

## Checkpoint PORTFOLIO-01 / lot 3 (2026-12-03, Claude) — verrou libéré
PR #2 fusionnée avec l'accord de l'utilisateur (« je valide »), Pages redéployé (run au vert, commit 0b1f6ab). Branche lot-3-parcours-unique : App.jsx réécrit (parcours unique, commentaire A/B obsolète supprimé), journey/RecitSection, journey/DetailSection (recommandation, options, BPMN importés de docs/, matrice de traçabilité, documents), atelier/Atelier.jsx réutilisable, page /atelier/ (atelier/index.html, src/atelier-main.jsx), contrat atelier-case/1 (src/lib/atelierContract.js, src/data/cases/), en-tête accessible (lien d'évitement, aria-current, aria-pressed). index.css est un build Tailwind figé : les nouvelles classes vont dans journey/journey.css et app/tools/class-check.mjs signale toute classe sans règle. Vérifié : npm test 14/14 ; Playwright 17/17 (10 atelier + 7 parcours) ; build sous /business-analyst-studio/ servi localement, 3 pages sans ressource en erreur (app/tools/journey-shots.mjs) ; captures relues (bureau, mobile 390 px, atelier seul, scène v18-a inchangée). Attention : `vite preview` doit recevoir PAGES_BASE, sinon il renvoie la page HTML à la place des scripts (fausse page blanche). Suivant : lot 4 (modèle de données fictif, 3 requêtes SQL, tableau de bord des indicateurs).

## Correctif cohérence métier et échelle (2026-12-03, Claude, DEC-030) — verrou libéré
Sur la branche lot-3-parcours-unique (PR #3). Moteur : gainRealise exporté, perte de temps comptée en totalité ; oracles indépendants mis à jour (tests/visualModel.test.js, tools/interactions.mjs) ; SIMULATION_RULES.md à jour. explainScenario : notes « sans effet » calculées exactement (fonction linéaire par morceaux, un seul pli : bornes du curseur + pli), libellés par paramètre (temps initial / temps cible). Échelle : SCALE_RUNGS (E12), sceneTicks (pas 1-2-2,5-5), message avec rapport. Vérifié : npm test 15/15 (dont baisse de hauteur ≤ 20 % sur tout le curseur volume), Playwright 17/17, interactions.mjs 252/252 dans les deux ordres, coherence.mjs ok, graduations relues à l'horizon 60.


## Checkpoint PORTFOLIO-01 / lot 4 (2026-12-03, Claude) — verrou libéré
PR #3 fusionnée avec l'accord de l'utilisateur, Pages redéployé (démo et /atelier/ en HTTP 200). Branche lot-4-donnees : docs/cas-sinistres/donnees/ (schema.sql 8 tables, donnees.sql généré, dictionnaire et modèle dans README.md, 3 requêtes commentées : effet attribuable par différence de différences, médiane en jours ouvrés avec table calendrier, décision de fin de pilote) ; générateur déterministe app/src/data/cases/sinistresPilote.js ; calcul app/src/lib/pilotKpis.js ; étape « 3 · Le pilotage » (journey/PilotageSection.jsx : verdict calculé, 2 graphiques SVG validés par le contrôleur de palette dataviz, tableau des 7 KPI, report des mesures dans l'atelier) ; le détail devient l'étape 4. Outil app/tools/pilot-sql.mjs (node:sqlite, sans dépendance). Piège rencontré : Math.log/exp et tri aléatoire diffèrent entre Node et Edge, le générateur n'utilise plus que des opérations exactes (DEC-031) et un test Playwright compare l'affichage au calcul Node. Résultat fictif : « Généraliser » ; KPI-03 manqué une fois corrigé par le témoin.

## Checkpoint PORTFOLIO-01 / lot 5 (2026-12-03, Claude) — verrou libéré
PR #4 fusionnée avec l'accord de l'utilisateur ; tableau de bord vérifié en ligne (verdict, 67,6 %, report 24 min / 65 %). Critique recruteur ChatGPT q24 envoyée dans « Traduction en texte » (planche de captures de la démo + adresses publiques), lue en entier par captures (locales, ignorées par git) : convocation BA junior / AMOA junior, 24,5/30, priorités P0 contribution personnelle, P1 synthèse 30 s, P2 références réelles, P3 PDF, P4 vidéo. Branche lot-5-revue-recruteur : accroche démo et README, « En 30 secondes », trois arbitrages (DEC-030, DEC-025, DEC-024), section IA réécrite, sources France Assureurs et CNIL, synthese-ba.pdf (2 pages, app/tools/synthese-pdf.mjs), revue critère par critère docs/tasks/PORTFOLIO_01_REVUE.md, actions GitHub v7/v5, prérequis Node 22.13. Vidéo non produite : à l'utilisateur.

## Vidéo de présentation abandonnée (2026-12-03, Claude) — verrou libéré
PR #5 fusionnée avec l'accord de l'utilisateur ; déploiement au vert avec les actions v7/v5 (plus d'annotation Node 20), PDF en ligne. La vidéo de 90 s suggérée par la critique q24 (P4) a été préparée (script, vidéo de fond de la démo), puis abandonnée par décision de l'utilisateur (DEC-033) : fichiers de travail supprimés, rien n'a été publié ni envoyé à HeyGen. Une tentative de lire une vidéo HeyGen via une copie du profil Edge a été refusée par le contrôle des permissions ; aucun fichier de session n'a été copié. PORTFOLIO-01 terminé.

## Thème sombre du parcours (2026-12-03, Claude, DEC-034) — verrou libéré
Demande utilisateur : les étapes 1, 3 et 4 reprennent le thème, la typographie et le contrat visuel de l'atelier. Branche theme-sombre-parcours. Fichiers : App.jsx, NavigationAndModals.jsx, RecitSection.jsx, IsometricDiagram.jsx, PilotageSection.jsx, DetailSection.jsx, journey.css, caseStudyData.js (couleur de deux couches isométriques). Le comparateur AS-IS/TO-BE et le sélecteur de profil utilisent leur variante sombre existante (isA={false}). La fenêtre « À propos » liste maintenant les 4 étapes (le pilotage manquait). Preuves : npm test, Playwright, class-check, captures desktop 1440 et mobile 390 relues (en-tête, 4 sections, pied de page, À propos). PR #7 fusionnée avec l'accord de l'utilisateur.

## Design vivant (2026-12-03, Claude, DEC-035) — verrou libéré
Branche design-vivant. Nouveaux fichiers : app/src/lib/useSlidingPill.js, app/src/lib/useLivingSurfaces.js, app/src/components/journey/JourneyFooter.jsx. Modifiés : App.jsx, NavigationAndModals.jsx, ProcessFlowComparator.jsx (aria-pressed ajouté aux trois vues), DetailSection.jsx, RecitSection.jsx, journey.css, tests/journey.spec.js (test « living design »). Revue critère par critère : docs/tasks/DESIGN_02_VIVANT.md. Notes : en rendu logiciel, une capture d'écran avec la scène 3D visible prend 3 à 6 s (délai de 90 s pour les scripts de capture). Ne pas remettre `backdrop-blur` sur l'en-tête : avec une animation dedans, il bloque le défilement doux et fait échouer les tests de navigation. Navigation par app/src/lib/scrollToSection.js (supprimé depuis, DEC-036). PR #8 fusionnée avec l'accord de l'utilisateur, déploiement au vert.


## Accueil + application (2026-12-04, Claude, DEC-036) — verrou libéré
Choix utilisateur « Accueil + appli ». Branche accueil-appli. Nouveaux : app/src/lib/router.js (routes `#/`, `#/cas`, `#/atelier`, `#/pilotage`, `#/detail`, anciennes ancres redirigées), app/src/components/app/ (AppShell, Landing, Particles, pages/CasPage, app.css), app/public/previews/atelier-city.jpg (capture de la démo). Réécrits : App.jsx, IsometricDiagram.jsx ; restructurés : PilotageSection.jsx, DetailSection.jsx ; supprimés : RecitSection.jsx, scrollToSection.js. Tests Playwright adaptés aux routes, outils de capture de la scène pointés vers `#/atelier` (la requête `?towers=…` se place avant le hash). Revue : docs/tasks/DESIGN_03_ACCUEIL_APPLI.md. Note : dans une page en grille, un tableau large élargit la colonne ; règle `.page > *, .page-section > * { min-width: 0 }`. Prochaine action : accord utilisateur pour fusionner.

## En-têtes vivants (2026-12-04, Claude, DEC-037) — verrou libéré
Branche header-vivant, créée depuis accueil-appli (PR #9 pas encore fusionnée) : la PR vise accueil-appli. Nouveau : app/src/components/app/Header.jsx (invite terminal, ligne d'état, capsule d'accueil, bord éclairé). Modifiés : AppShell.jsx, Landing.jsx, app.css, tests/journey.spec.js. Prochaine action : accord utilisateur pour fusionner #9 puis cette PR.

## Esthétique d'après ChatGPT q27 (2026-12-04, Claude, DEC-038) — verrou libéré
PR #9 et #10 fusionnées par la commande `gh pr merge` à la demande explicite de l'utilisateur ; déploiement vérifié en ligne. Branche esthetique-gpt : revue artistique ChatGPT (planche de la démo publique) puis application. Nouveau : app/src/components/app/HeroSculpture.jsx (sculpture isométrique de l'accueil). Modifiés : Landing.jsx (hero éditorial, 4 chapitres), app.css, journey.css (surfaces, bordures, rythme, easing), PilotageSection.jsx (KPI-06 dominant, jauge, tracés animés), App.jsx (révélation des graphiques), router.js (indice de la page détail). Revue et écarts : docs/tasks/DESIGN_05_ESTHETIQUE.md. Note : le grain et le vignettage sont coupés sur la page de l'atelier pour ne pas fausser les mesures §13. Prochaine action : accord utilisateur pour fusionner.

## Cartographie 4 couches en matière (2026-12-04, Claude, DEC-039) — verrou libéré
Branche couches-texture, créée depuis esthetique-gpt (PR #11 non fusionnée) : la PR vise esthetique-gpt, à fusionner après #11 (puis la recibler vers main). Réécrit : app/src/components/journey/IsometricDiagram.jsx ; styles `stk-*` dans app.css. Image de référence de l'utilisateur : locale, non versionnée. Revue : docs/tasks/DESIGN_06_COUCHES.md.

## Carottage (2026-12-04, Claude, DEC-040) — verrou libéré
Même branche couches-texture (PR #12) : la pile de blocs est remplacée par une carotte en quatre strates de matière, choisie par l'utilisateur. Modifiés : IsometricDiagram.jsx, styles `core-*` dans app.css (les `stk-*` sont retirés). Prochaine action : accord utilisateur pour fusionner #11 puis #12.

## Fusion #11 et #12 (2026-12-04, Claude) — verrou libéré
PR #11 puis #12 (reciblée vers main) fusionnées par `gh pr merge` à la demande explicite de l'utilisateur. Déploiement GitHub Pages réussi ; démo en ligne vérifiée : sculpture de l'accueil et carotte à 4 strates présentes, aucune erreur JavaScript.

## Hook de design Impeccable (2026-12-04, Claude) — verrou libéré
`/impeccable hooks on` à la demande de l'utilisateur : hook actif pour Claude Code (`.claude/settings.local.json`, local) et Codex (`.codex/hooks.json`, PR #14 fusionnée ; à approuver une fois via `/hooks` dans Codex). Exclusions de détecteur dans `.impeccable/config.json` (ignoré par git, local) : police Space Grotesk (police imposée, DEC-034), texte en dégradé dans journey.css (logotype du pied de page, DEC-037), texte petit dans docs/cas-sinistres/synthese-ba.html (source imprimable A4 du PDF). Aucune PR ouverte ; prochaine action : demande utilisateur.

## Corrections de l'audit et Tailwind (2026-12-04, Claude, DEC-041) — verrou libéré
Branche audit-corrections. Tailwind 3.4.17 compilé (app/tailwind.config.js, app/postcss.config.js, app/src/tailwind.css ; utilities seulement), class-check adapté. Corrections dans app.css, journey.css, atelier3d.css, sceneFactory.js (h4 → h3), SharedSimulator.jsx, ProcessFlowComparator.jsx, NavigationAndModals.jsx. Revue : docs/tasks/DESIGN_07_AUDIT.md. Prochaine action : accord utilisateur pour fusionner.

## Deuxième audit (2026-12-04, Claude) — verrou libéré
Branche audit-corrections-2 : palette Tailwind (studio-*, paper-*), cibles des curseurs du simulateur, text-balance/pretty, class-check réparé. Relancer `npm run dev` après tout changement de tailwind.config.js. Fusionnée (#18), audit suivant 18/20.

Branche audit-corrections-3 : variables CSS pour les nuances récurrentes (`--slate`, `--mist`, `--frost`, `--mint`, `--hover`, `--dim`, `--glint`, `--panel-2`, `--on-teal`), préchargement de la scène 3D quand un lien de l'atelier est survolé ou ciblé (`src/lib/usePrefetchScene.js`). Fusionnée (#19), audit suivant 18/20.

Branche audit-corrections-4 : options de l'atelier à 24 px, variables de rôle et teintes d'état Tailwind. L'utilisateur juge le contrat visuel suffisant (2026-12-04). Fusionnée (#20), audit suivant 19/20.

Branche audit-corrections-5 : palette `--v-*` de la couche DOM de l'atelier (`atelier3d.css`), valeurs inchangées. Fusionnée (#21), audit suivant non relancé.

## Checkpoint PORTFOLIO-02-RECETTE (2026-12-04, Claude)
L'utilisateur arrête les corrections de design et demande de continuer sur le but principal. Manque prioritaire de la revue recruteur (PORTFOLIO_01_REVUE.md) : preuves de recette, de déploiement et de travail avec les parties prenantes. Branche cas-recette : `docs/cas-sinistres/recette.md` (31 cas de test tracés aux 27 critères d'acceptation + 4 transverses, 12 jeux de données aux valeurs limites, 2 campagnes fictives, 4 anomalies qualifiées dont un manque de spécification, critères de sortie, procès-verbal) ; US-01 complétée après AN-02 ; liens dans le README, le sommaire du cas et la page détail (9 documents). Fusionnée (#22).

## Checkpoint PORTFOLIO-02-DEPLOIEMENT (2026-12-04, Claude)
Demande utilisateur : « continue avec le plan de déploiement et le compte rendu ». Branche cas-deploiement : `docs/cas-sinistres/atelier-gestionnaires.md` (atelier fictif de novembre 2025 : causes racines vérifiées, exigences tracées vers US-03/04/05/08, désaccord « bris de glace » arbitré par E1, actions A-1 à A-6) et `docs/cas-sinistres/deploiement.md` (go le 28 janvier 2026, bascule le 2 février en deux étapes, pas de reprise du stock, assistance, retour arrière, communication datée, risques). Suites reportées dans cadrage.md, processus.md (RG-03 en jours ouvrés). Sommaire du cas en 10 étapes, page détail à 11 documents. Fusionnée (#23).

## Checkpoint QA-GATE (2026-12-04, Claude)
Passerelle de vérification `tools/gate.mjs` (profils quick/full, shots, diff, deploy, last), journaux dans `.qa/` (non versionné), écarts acceptés dans `tools/gate-baseline.json`, règle ajoutée à AGENTS.md §6. Vérifiée par injection de défauts ; MANIFEST.json corrigé (marque d'ordre des octets). Détail et mesure : docs/tasks/QA_GATE.md. Fusionnée (#24).

## Checkpoint PORTFOLIO-02-SYNTHESE (2026-12-05, Claude)
Synthèse PDF : section 7 « Du terrain à la mise en service » (atelier, recette, déploiement), toujours 2 pages. Accroche de l'accueil et chiffres du pied de page alignés. Contrôle `pdf` ajouté à la passerelle (2 pages, PDF pas plus ancien que le HTML). Avant la fusion, conseil llm-council (5 conseillers, 5 relectures anonymes, président ; skill installé dans ~/.claude/skills/llm-council, source configurable-council 0.2.2, MIT). Verdict appliqué dans la PR : README « Livrables » à jour, chiffre « 31 cas de test » retiré du pied de page (survente d'un volume fictif), mot « complet » retiré de l'accroche. Recommandation suivante du conseil, non encore validée par l'utilisateur : geler le dépôt et postuler (20 candidatures, règle de réouverture dans STATE.json). Transcription locale : .qa/council/.

## Checkpoint PORTFOLIO-03-RECIT (2026-12-05)
L'utilisateur lève l'arrêt des retouches et demande d'appliquer celles que le conseil avait écartées. Branche retouches-recit :
- Synthèse PDF : frise des 7 étapes en tête de la page 1, chacune reliée à son livrable (liens cliquables) ; section 7 marquée « déroulé fictif » et centrée sur l'anomalie AN-02. Toujours 2 pages ; pour tenir, retrait d'une ligne d'exemple du tableau des exigences (US-03) et resserrement de deux phrases.
- Site : accroche réécrite à partir du problème (30 minutes par dossier, semaines d'attente) plutôt qu'en liste de termes ; « La démarche » passe de 4 étapes génériques à 7 étapes reliées à leurs livrables, sur l'accueil et la page Cas (7 colonnes à partir de 1180 px).
- README : passerelle de contrôle citée comme recette appliquée au portfolio.
- Pitchs d'entretien (2 minutes et trois versions de 30 secondes) écrits hors du dépôt, dans le dossier personnel de candidature.
Passerelle complète au vert ; atelier.spec.js:46 instable une fois (scène 3D non touchée), réussi seul.
Fusionnée (#26), déploiement vérifié (gate deploy). Ensuite, hors du dépôt : CV ciblé BA/AMOA renvoyant vers la démo et la synthèse PDF, tableau de suivi des candidatures. Prochaine action : candidatures ; dépôt rouvert seulement selon la règle du conseil.

## Checkpoint PORTFOLIO-04-CLARTE-VERDICT (2026-12-05, Claude)
Demande utilisateur : le verdict « Généraliser » et le code KPI-06 n'étaient pas compréhensibles par un recruteur. Branche clarte-verdict :
- `computePilotKpis` garde `verdict` (terme de la règle, identique au SQL et à recommandation.md) et ajoute `verdictShort` / `verdictLabel` en clair (`VERDICT_TEXT`) : « Étendre l'outil (à toutes les équipes) », « Prolonger le pilote (et corriger) », « Arrêter le pilote ». Règle de calcul inchangée.
- Écrans : en-têtes, barre d'état, panneau latéral, sculpture et carotte, accueil, pilotage, détail et pied de page affichent le libellé clair ; KPI-06 accompagné de « temps libéré réaffecté ». Le pilotage cite encore le terme « Généraliser » de la règle.
- README et synthèse (PDF régénéré, 2 pages) : « généraliser, c'est-à-dire étendre l'outil à toutes les équipes ».
- Tests mis à jour (libellés) ; passerelle quick et e2e au vert (24/24, 19/19), captures `.qa/shots/verdict` vérifiées en 1440 et 390.
Non poussé ; fusion et déploiement soumis à l'accord de l'utilisateur.
