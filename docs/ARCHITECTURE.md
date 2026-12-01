# PHASE-06 — architecture proposée
TASK-006 ; statut : proposition à relire avant installation ou code. Les documents décrivent une cible ; aucun répertoire applicatif n'est créé.

## Besoin et contraintes
Servir des études de cas lisibles immédiatement, puis des interactions métier et scènes premium à la demande. Les contraintes déclarées sont 8 Go de RAM et une GTX 1050 de 3 Go, non mesurées ici. Un seul dépôt et un seul environnement de développement actif sont proposés.
Le moteur métier doit rester indépendant du navigateur, de la caméra et de la bibliothèque de graphiques.

## Options à arbitrer
| Option | Intérêt pour ce projet | Compromis | Recommandation |
|---|---|---|---|
| A — React/TypeScript et Next.js avec export statique | Pages de cas préconstruites, interactions navigateur et éventuelle évolution serveur | Contraintes de l'export ; environnement de build à mesurer | Préférée pour le portfolio public, sous validation |
| B — React/TypeScript et Vite | Base front-end simple pour prototypes et simulations | Stratégie de contenu indexable/prérendu à décider pour le portfolio | Alternative si priorité au prototype autonome |

L'ancienne option C est retirée de la comparaison sur demande explicite de l'utilisateur (SRC-007), sans effacer l'historique Git. Le comparateur Emergent autorisé en SRC-008 explore les expériences A/Récit et B/Atelier dans un même runtime ; il ne valide pas les deux stacks.

Next.js permet l'export HTML/CSS/JS mais certaines fonctions serveur ne sont pas compatibles : cookies, Server Actions, logique dynamique requérant un serveur et optimisation d'image par défaut. Les paramètres des routes de cas doivent être connus au build. [Documentation officielle](https://nextjs.org/docs/app/guides/static-exports).
Vite est une alternative de construction front-end ; son adoption ne choisit pas à elle seule une stratégie de contenu. [Guide officiel](https://vite.dev/guide/).
Ce comparatif est une analyse de conception, pas un benchmark.

## Séparation des responsabilités proposée
1. Contenu éditorial : contexte, preuves, limites, modes de lecture.
2. Contrats et validation : objets versionnés de DATA_CONTRACTS ; contrôle avant calcul.
3. Domaine métier : fonctions pures ; calculs, unités, hypothèses et règles sans React.
4. Présentation : texte, formulaires, SVG et états ; tous consomment les mêmes résultats.
5. Adaptateurs visuels : 3D, processus, graphiques et narration ; chargés selon la fiche sélectionnée.
6. État de session : scénario et sélection locale réinitialisables ; aucune persistance utilisateur partagée dans la première proposition.

Flux : contenu et scénario validés → moteur pur → résultat identifié/versionné → résumé, tableau et visualisation. La caméra ne calcule aucun KPI. Une ancienne réponse ne doit pas écraser le résultat d'un scénario plus récent ; identifiant de requête si un worker devient nécessaire.

## Arborescence cible, non créée
- src/domain/ : règles et calculs purs.
- src/contracts/ : types et validation d'entrée.
- src/content/ : cas et jeux fictifs, versionnés.
- src/features/case-study/ : parcours des trois publics.
- src/features/scenario/ : formulaires, résultats, reset.
- src/visualizations/ : adaptateurs par famille ; pas de dépendance circulaire vers le domaine.
- src/components/ : composants accessibles communs.
- src/app/ pour option A ; entrée/routage de l'option B à préciser si choisie.
- public/assets/ : seuls actifs autorisés et optimisés ; pas de pièces privées.
- tests/ : règles métier et parcours approuvés.
Une visualisation pourra se brancher sur un contrat sans déplacer les calculs dans les composants.

## États et limites
États proposés : loading, ready, empty, invalid, unavailable ; alternative légère si 3D indisponible. Toujours afficher un résultat final sans dépendre d'une animation.
Le build ne doit pas effectuer d'appel IA ou d'accès secret pour afficher un cas fictif.
Ni authentification, ni API d'écriture, ni enregistrement de scénario partagé ne sont présumés nécessaires.
Le futur SaaS et générateur IA feront l'objet d'un cadrage séparé : permissions, données et modèle de coûts avant LangGraph, base ou clé API.

## Conditions avant implémentation
Choix du MVP, option A/B, références artistiques et critères de la première preuve de concept. Versions compatibles, licences du lot retenu et environnement Node seront vérifiés au moment de l'installation, sans utiliser aveuglément une version « latest ».
