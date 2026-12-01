# Étude ciblée de la stack — proposition
Date de consultation : 2026-12-01. Aucun paquet installé. Les versions et licences du lot effectivement retenu devront être épinglées et revérifiées avant installation.
La présence de documentation actuelle n'est pas une mesure de maintenance ni un audit de vulnérabilités.

## Noyau candidat
| Élément | Pourquoi | Coût / licence observée | Risque et alternative |
|---|---|---|---|
| React | Présentation et état des vues | MIT, [licence officielle](https://raw.githubusercontent.com/facebook/react/main/LICENSE) | Garder les calculs hors des composants |
| TypeScript | Contrats explicites | Apache-2.0, [licence officielle](https://github.com/microsoft/TypeScript/blob/main/LICENSE.txt) | Types statiques insuffisants pour valider des données d'exécution |
| Next.js, option A | Portfolio exporté statiquement | MIT, [licence officielle](https://raw.githubusercontent.com/vercel/next.js/canary/license.md) | Build et fonctionnalités statiques à valider ; alternative Vite |
| Vite, option B | Prototype front-end autonome | MIT, [licence officielle](https://raw.githubusercontent.com/vitejs/vite/main/LICENSE) | Stratégie de contenu/publication à concevoir |
| HTML/CSS/SVG et APIs navigateur | Contenu accessible, graphiques limités et animation simple | Pas de service payant imposé | Complexité si diagrammes avancés ; composants spécialisés seulement si justifiés |
| Playwright | Parcours et captures de rendu réels | Outil déjà utilisé ; aucune dépendance projet ajoutée | Test documentaire actuel distinct de futurs tests produit |

La compatibilité React/Next/Node sera contrôlée sur les versions choisies ; aucun numéro de version ancien n'est prescrit ici. [Installation Next.js](https://nextjs.org/docs/app/getting-started/installation).

## Modules à introduire par besoin, pas ensemble
| Élément cité | Usage potentiel | Décision proposée et point à vérifier |
|---|---|---|
| Three.js + React Three Fiber | VIS-001/VIS-002 et scènes 3D | Uniquement prototypes retenus ; MIT observée pour les deux ; [Three.js](https://raw.githubusercontent.com/mrdoob/three.js/dev/LICENSE), [R3F](https://raw.githubusercontent.com/pmndrs/react-three-fiber/master/LICENSE) |
| Drei | Aides de scènes | Seulement aides nécessaires ; version et licence à vérifier |
| GSAP / ScrollTrigger | Narration et caméra au scroll | À comparer au besoin avec APIs natives ; conditions de licence non conclues, page consultée puis accès partiellement bloqué ; [licence éditeur](https://gsap.com/community/standard-license/) |
| Motion | Transitions React | Alternative ou rôle distinct de GSAP ; éviter deux propriétaires d'une même propriété animée ; [documentation](https://motion.dev/docs/react) |
| D3.js | Calculs de formes et échelles personnalisées | Cibler les modules utiles, pas un moteur universel ; [documentation](https://d3js.org/) |
| Apache ECharts | Graphiques courants plus complets | Alternative à du SVG manuel si nécessaire ; types et rendus Canvas/SVG documentés, accessibilité à éprouver ; [site officiel](https://echarts.apache.org/en/index.html) |
| React Flow | Graphes de systèmes/dépendances | Option pour diagrammes ; MIT annoncé ; [site officiel](https://reactflow.dev/) |
| bpmn-js | Affichage/import BPMN | Si vrai besoin BPMN/XML ; conserver le watermark requis ; [licence officielle](https://raw.githubusercontent.com/bpmn-io/bpmn-js/develop/LICENSE) |
| XState | États complexes et parcours | Différé ; état local simple tant que suffisant ; licence/versions non auditées |
| Cytoscape.js | Réseaux complexes | Différé ; redondance possible avec React Flow/D3 ; non étudié en profondeur |
| deck.gl | Gros jeux géographiques | Différé ; pas de besoin géospatial MVP validé |
| Tailwind CSS / shadcn/ui | Style et composants | Différés au design system ; pas un substitut à la direction artistique ou la 3D |
| Rive | Animations vectorielles interactives | Différé ; vérifier runtime, outil d'édition et licences d'actifs séparément |
| Remotion / Reveal.js | Vidéo / présentation | Différés ; périmètre et conditions propres à vérifier |
| DuckDB-Wasm | Analyse locale de données | Différé ; aucun volume analytique justifiant un moteur aujourd'hui |
| SimPy / PM4Py | Simulation d'événements / process mining | Différés ; pas de runtime Python dans le premier portfolio proposé |
| Supabase | Persistance/authentification | Différé ; aucun besoin de compte ou base validé ; gratuité de service non présumée illimitée |
| Blender / GLSL | Actifs 3D / matériaux spécifiques | Différés ; réutiliser seulement des actifs aux droits vérifiés ; pas de rendu vidéo local lourd |
| Spec Kit / LangGraph / GitHub Projects | Spécification, orchestration, suivi | Évaluation conservée dans SKILLS_AND_MCP ; aucun besoin nouveau d'activation |

Les lignes différées sont des décisions de périmètre, pas une comparaison complète de chaque licence, performance et maintenance. Toute sélection ultérieure rouvrira ces vérifications.
