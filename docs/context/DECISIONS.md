# Registre des décisions
Mise à jour SRC-012 : DEC-020 est précisée par DEC-021 ; la sélection individuelle est désormais connue.

| ID | Statut | Décision et fondement |
|---|---|---|
| DEC-021 | Choix utilisateur | Conserver B · Atelier et prendre REF-3D-17 et REF-3D-23 comme références de deux scènes animées par les statistiques existantes. Brief dans docs/ATELIER_3D_BRIEF.md. Ce choix UX ne valide pas une nouvelle stack de production. Scènes non implémentées à ce checkpoint. |

Une décision proposée ne devient validée qu'avec une preuve d'accord utilisateur.

| ID | Statut | Décision et fondement |
|---|---|---|
| DEC-001 | Décision validée par la mission adoptée | Initialiser uniquement PHASE-01 et attendre avant PHASE-02 ; SRC-001. |
| DEC-002 | Choix opérationnel réversible | Mémoire locale Markdown/JSON, indexée dans MANIFEST.json, sans base vectorielle ni dépendance ; correspond au livrable prescrit. |
| DEC-003 | Proposition | Commencer le futur MVP par les sinistres assurance ; recommandation de SRC-002, non approuvée. |
| DEC-004 | Proposition | Valider trois prototypes visuels avant généralisation : éclaté, miniature, finance ; SRC-002. |
| DEC-005 | Choix opérationnel réversible | Git local uniquement ; premier snapshot documentaire après vérification, aucune configuration d'identité modifiée et aucun push. |
| DEC-006 | Information inconnue | Stack applicative, hébergement, modèle IA et éventuel stockage vectoriel non sélectionnés. |
| DEC-007 | Décision validée par demande utilisateur | Poursuivre les étapes documentaires ; SRC-005 lève l'attente de PHASE-02, sans valider le MVP ou la stack. Historique DEC-001 conservé. |
| DEC-008 | Décision validée par demande utilisateur | Consulter les deux images avant chaque lot de tests/régression/optimisation ; méthode dans ANALYSIS_GUIDE. |
| DEC-009 | Choix opérationnel réversible | Spec Kit et LangGraph différés ; principes de spécification appliqués manuellement. Aucun besoin d'installation démontré. |
| DEC-010 | Choix opérationnel réversible | GitHub Projects préparé localement ; aucune destination distante connue ou ajoutée. |
| DEC-011 | Décision validée par demande utilisateur | Sobriété du contexte, préférence modèle économique et effort faible quand configurables ; aucun changement du modèle actif revendiqué. |
| DEC-012 | Proposition | Catalogue complet de 35 fiches ; 5 candidats de première tranche, 3 prototypes et 27 extensions ; aucune sélection approuvée. |
| DEC-013 | Proposition | Architecture statique orientée contenu et calculs locaux ; préférence Next.js, alternative Vite ; choix utilisateur requis avant installation. |
| DEC-014 | Proposition | Séparer capacité libérée, valeur théorique et traduction monétaire ; taux de référence nul sans preuve de réalisation. |
| DEC-015 | Proposition | Contrats versionnés et domaine pur ; charger les adaptateurs visuels selon besoin et fournir une alternative légère. |
| DEC-016 | Décision validée par demande d'exécution | Comparateur Emergent seul, un projet et deux maquettes ; option C écartée. Autorisation limitée au prototype et au brief fictif, SRC-007/SRC-008/SRC-009. |
| DEC-017 | Choix opérationnel réversible | A/Récit éditorial par défaut et B/Atelier interactif ; même logique/données. Ne pas les présenter comme deux frameworks validés. |
| DEC-018 | Choix opérationnel observé | Gemini 3.8 Flash sélectionné dans Emergent ; modèle actif de Codex inchangé. Aucun réglage d'effort exposé ni gain de coût/tokens mesuré. |
| DEC-019 | Décision validée par demande utilisateur | AGENTS.md porte le protocole senior ; CLAUDE.md y renvoie. Autonomie, preuves, contexte et absence de dépenses non autorisées, SRC-009. |
| DEC-020 | Préférence validée par utilisateur | Direction 3D riche des références originales préférée à la maquette Emergent actuelle. La demande présente porte sur leur réaffichage ; ne pas lancer de nouvelle génération sans demande. Sélection individuelle et droits restent à préciser. |
| DEC-022 | Décision validée par utilisateur (2026-12-02) | Tours lisses (smoothTemplates, extrusion biseautée, chapeau lumineux) par défaut dans la ville 3D ; tours Blender de l'utilisateur conservées via ?towers=blender. Remplace la mention « tours Blender originales » du VISUAL_CONTRACT §5 (direction, pas un critère §13). |
| DEC-023 | Décision déléguée par l'utilisateur à ChatGPT (2026-12-02, « vois ce qui est le mieux avec ChatGPT, exécute le prompt comme si je te l'avais donné ») | D1 : F-PAL reste ≥ 0,55. D2 : F-SKY mesuré par boîte unique clippée ≥ 0,30, densité ≥ 90 % de REF-17, 0 tour coupée. D3 : RISE réduit et enfoncement du socle borné. Aucun autre seuil modifié. Preuve chatgpt/a16. |
| DEC-024 | Décision validée par utilisateur (2026-12-03) | Ville 3D : v18-a acceptée. L'écart de composition F-ART (rupture globe/skyline, ChatGPT q22) est accepté par l'utilisateur après V16-V19 ; critère §13 inchangé, F-ART n'est pas déclaré conforme. Contraintes maintenues : caméra, hauteurs = données, décor ≤ 0,6 u, F-SKY ≥ 0,30. |
| DEC-025 | Décision validée par utilisateur (2026-12-03) | Fusionner A (Récit) et B (Atelier) en un parcours unique récit → atelier → détail ; retirer la bascule A/B de l'interface (modifie VISUAL_CONTRACT §12, accord explicite) ; garder l'atelier comme composant indépendant accessible par une adresse dédiée ; définir son contrat de données (DEC-015) pour un second cas métier. Vue légère conservée. Non encore implémenté. |
| DEC-026 | Décision validée par utilisateur (2026-12-03) | Dépôt public sous licence MIT ; démo publiée sur GitHub Pages par GitHub Actions à chaque push sur main. Contenus tiers et privés exclus (voir HANDOFF, Publication GitHub). |
| DEC-027 | Décision d'agent dans le cadre du prompt du 2026-12-03 (lot 2), réversible | Cas sinistres cadré sur une cellule pilote fictive de 100 dossiers par mois (sinistres habitation simples), aux paramètres par défaut du simulateur ; recommandation : pilote de 6 mois conditionné à un plan de réaffectation, seuils de décision 33,3 % et 61,1 % de concrétisation vérifiés par le moteur. Critique ChatGPT (q23) non encore obtenue : fenêtre bloquée par l'éditeur d'images. |
| DEC-028 | Décision d'agent sur demande utilisateur (2026-12-03, enrichir avec la conversation ChatGPT « Expliquer sept cours IA »), réversible | Repris dans le dépôt : notions de cadrage applicables au cas (problème formulé, comparaison d'options avec critères éliminatoires et test de sensibilité, protocole de mesure avec groupe témoin, cadrage des briques d'IA avec métriques adaptées et décision humaine) et description de la méthode agentique du projet. Non publiés : pourcentages de niveau estimés par ChatGPT et résultats de quiz (auto-évaluations non vérifiables), projets personnels cités dans la conversation (données privées). Transcription gardée hors dépôt. |
| DEC-029 | Décision d'agent dans le cadre du prompt du 2026-12-03 (lot 3), réversible | Parcours unique implémenté (DEC-025) : bascule A/B retirée, sections « 1 · le cas », « 2 · l'atelier », « 3 · le détail ». Atelier réutilisable servi seul à /atelier/ (seconde entrée Vite, compatible GitHub Pages sans routeur) et alimenté par le contrat versionné atelier-case/1 (docs/CONTRAT_ATELIER.md). Étapes du processus de l'application alignées sur docs/cas-sinistres (6/8/10/3/3 → 4/5/10/3/2 ; seuil de délégation inchangé au lieu de « délégation dynamique »). Moteur simulationEngine.js inchangé, y compris son commentaire d'en-tête qui cite encore A et B. Test de légende : délai porté à 120 s (4 largeurs en GPU logiciel), sans changer ses assertions. |
