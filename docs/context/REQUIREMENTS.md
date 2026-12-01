# Exigences et traçabilité
« Mission » désigne la consigne PHASE-01 adoptée dans cette session. Les ambitions antérieures ne sont pas des décisions techniques validées.

| ID | Statut | Exigence | Preuve / critère |
|---|---|---|---|
| REQ-001 | Mission | Initialiser uniquement la mémoire documentaire | Structure prescrite présente ; TASK-001 |
| REQ-002 | Mission | Reprise sélective et contexte borné | MANIFEST, STATE, HANDOFF ; TASK-001 |
| REQ-003 | Mission | Identifiants uniques et statuts explicites | Registres et contrôle de références ; TASK-001 |
| REQ-004 | Mission | Confidentialité, sans secrets persistés ni transmission supplémentaire | SECURITY_POLICY et exclusions Git ; TASK-001 |
| REQ-005 | Mission | Aucune application, installation, dépendance ou push | Inventaire Git documentaire uniquement ; TASK-001 |
| REQ-006 | Mission | Checkpoint avec preuves et reprise | PHASE_01 et HANDOFF ; TASK-001 |
| REQ-007 | Mission satisfaite | Attendre validation avant PHASE-02 | Autorisation de poursuite SRC-005 reçue le 2026-12-01 ; TASK-002 |
| REQ-008 | Déclaration de vision | Portfolio premium, animations, simulations et storytelling, SaaS ultérieur | SRC-002 ; cadrage futur TASK-004 |
| REQ-009 | Déclaration de vision | Responsive, accessibilité, réduction du mouvement et alternative légère 3D | SRC-002 ; critères mesurables à définir |
| REQ-010 | Déclaration de contrainte | Windows, RAM 8 Go, GTX 1050 3 Go ; gratuit/open source ; agents successifs | SRC-001 ; matériel non mesuré |
| REQ-011 | Déclaration de vision | Références visuelles obligatoires et validation du rendu réel | SRC-002 ; références absentes |
| REQ-012 | Déclaration de vision | Cinq domaines et trois modes de lecture | PROJECT ; SRC-002 |
| REQ-013 | Proposition | MVP assurance et trois prototypes | DEC-003, DEC-004 ; validation requise |
| REQ-014 | Déclaration de vision | Visualisations réutilisables alimentées par des données structurées ; origine réelle/simulée/estimée/proxy explicite | SRC-002 ; contrats futurs à définir |
| REQ-015 | Demande utilisateur | Consulter les deux images et leurs informations avant chaque lot de tests, régression ou optimisation | SRC-003 à SRC-005 ; ANALYSIS_GUIDE et rapport de vérification |
| REQ-016 | Demande utilisateur | Privilégier modèle/effort sobres quand configurables ; escalader seulement si nécessaire | EXECUTION_POLICY ; ne pas revendiquer de changement non réalisé |
| REQ-017 | Demande utilisateur | Continuer proprement les étapes avec les skills pertinents et checkpoints | SRC-005 puis SRC-006 ; TASK-002 à TASK-006 |
| REQ-018 | Permission conditionnelle | Utiliser Spec Kit, LangGraph et GitHub Projects si besoin démontré | Évaluation dans SKILLS_AND_MCP ; aucun usage obligatoire |
| REQ-019 | Déclinaison proposée de la vision | Catalogue des 35 visualisations : besoin, données, interaction, invariant et alternative | TASK-005 ; VIS-001 à VIS-035 ; critères VAC associés |
| REQ-020 | Déclinaison proposée de la vision | Architecture, contrats et calculs séparés du rendu, avec unités et limites | TASK-006 ; ARCHITECTURE, DATA_CONTRACTS, SIMULATION_RULES |
| REQ-021 | Demande utilisateur | Comparateur exploratoire dans Emergent avec deux variantes ; aucune option C | SRC-007/SRC-008 ; TASK-008 ; critères PAC |
| REQ-022 | Demande utilisateur | Formaliser le protocole senior dans les instructions des agents | SRC-009 ; TASK-009 ; AGENTS.md partagé par CLAUDE.md |
| REQ-023 | Demande utilisateur | Aucun achat ou action irréversible sans accord ; autonomie sur tâches autorisées et réversibles | SRC-009 ; protocole et limites du prototype |
| REQ-024 | Préférence utilisateur confirmée | Revenir à la direction 3D des images originales de la conversation ; les réafficher avant la suite | SRC-010 ; references/original-3d/INDEX.json ; TASK-007 |

Catalogue détaillé d'animations, liste de technologies à comparer et livrables d'architecture : intentions du cadrage historique SRC-002 ; différés aux tâches correspondantes, sans sélection ni installation implicite.
