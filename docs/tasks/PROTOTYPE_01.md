# TASK-008 — comparateur de maquettes Emergent
Source : SRC-007 (discussion, aucune option C), SRC-008 (exécution) et SRC-009 (protocole et poursuite).
Objectif : un nouveau projet Emergent, deux expériences comparables ; pas adoption de deux stacks ni produit final.
Choix technique observé : seul Full Stack Template web est disponible avec Base Python Template ; besoin limité au front-end.
Modèle visible sélectionné : Gemini 3.8 Flash. Coût/tokens comparatifs inconnus ; aucun réglage d'effort exposé. Solde initial affiché : 10,00 crédits ; aucun achat autorisé.

## Tâches atomiques
- [x] Reprendre l'état local et externe après interruption : modèle sélectionné, aucun texte saisi ni projet nouveau observé.
- [x] Préparer un brief fictif limité aux besoins dans EMERGENT_PROTOTYPE_BRIEF.
- [x] Soumettre une fois ; projet créé, identifiant conservé ; preview à obtenir.
- [x] Consulter les deux images et contrôler les critères ci-dessous avec Playwright.
- [x] Corriger les écarts observés selon budget inclus, puis consigner résultats et checkpoint.

## Critères d'acceptation
PAC-001 : projet neuf ; projet existant intact ; preview accessible, sans publication demandée.
PAC-002 : sélecteur A/Récit et B/Atelier change réellement la composition, aucun C.
PAC-003 : navigation, cas et modes de lecture ont un effet observable.
PAC-004 : données fictives et limites visibles ; aucune stack technique prétendue validée.
PAC-005 : calculs initiaux 10h,300EUR de capacité,-100EUR net,-2200EUR cumul ; taux100% produit200EUR net et1400EUR cumul.
PAC-006 : paramètres conservés entre variantes ; reset complet et entrées invalides expliquées.
PAC-007 : utilisable à390px/1440px, clavier et mouvement réduit ; pas de débordement horizontal.
PAC-008 : captures comparables, preuves et limites consignées ; aucune dépense/upgrade ou donnée sensible transmise.

## Preuves
- Emergent : projet affiché « analyse-sinistre », tab DOM observé tab-c72da40c-2a40-4985-a082-9796996701bc ; page d'édition actuelle https://app.emergent.sh/chat (URL générique, pas un lien partageable spécifique).
- Une seule soumission du brief. Questionnaire répondu : A/Récit par défaut, formules détaillées ; aucun changement de projet existant.
- Agent de conception en cours, preview non encore observée. Ne pas traiter les déclarations du générateur comme des tests réussis.

## QA initiale — PREVIEW-QA-001
Preview effectivement ouverte : https://analyse-sinistre--0juzdt2a.preview.emergentagent.com/ ; le projet généré est nommé analyse-sinistre.
Les deux images de méthode ont été rouvertes avant le lot. Pourquoi : comparer les expériences et préserver les chiffres ; relations/cohérence : même scénario A/B ; cycle de vie : données fictives ; trace : captures et résultats ; reset : vérifié ; concurrence/suppression en masse : non applicables ; accessibilité : clavier, mouvement réduit et mobile examinés ; aucune mise en production.
19 contrôles de calcul/état réussis via Playwright : état initial, taux100%, égalité A/B, conservation du taux, reset des8variables, volume0, investissement0, cible plus lente et absence de NaN/Infinity visibles.
Modes Décideur/Expert : contenu réellement modifié ; étapes AS-IS/TO-BE et sélection fonctionnelles. CTA et fermeture Escape réussis après attente des transitions ; les premiers contrôles trop immédiats produisaient de faux négatifs, cause identifiée et attente corrigée. Premier parcours B supposait le simulateur déjà ouvert : parcours corrigé pour activer son onglet.
Pas de débordement horizontal global à390px ; sélecteurs visibles, bascule clavier et style de focus observés ; média mouvement réduit activé. Cela ne vaut pas audit complet d'accessibilité.
Écarts réels : cartes KPI trop étroites sur desktop B, formulations de mission/réglementation trop affirmatives pour un cas fictif, titre d'onglet générique, contenu de travail repoussé sous la sidebar mobile. Une ambiguïté de lecture de l'axe du graphique a été examinée séparément ; voir conclusion ci-dessous.
Correction ciblée envoyée une fois ; aucune nouvelle fonctionnalité demandée. Solde observé après première génération :7,58crédits inclus (10,00au départ). Aucun achat/upgrade/publication demandé ou réalisé par l'agent.
Captures initiales dans artifacts/prototype-01 ; conserver pour comparer après correction. La tâche reste en cours jusqu'à la régression et aux preuves finales.

## Régression — PREVIEW-QA-002
Images relues avant le lot. Les calculs, états partagés, reset et cas limites continuent de passer. Les quatre valeurs KPI mesurées font233px de large sans dépassement ; elles tiennent dans leurs cartes. Titre descriptif et retrait des mentions ACPR/IRSI/CIDRE/mission de12gestionnaires contrôlés dans A et B.
Mobile : panneau « Contexte et indicateurs » replié par défaut ; ouverture et fermeture au clavier vérifiées ; canevas/simulateur accessibles plus tôt et largeur globale390px préservée.
Graphique : le contrôle initial exigeant une étiquette -1000 confondait borne supérieure d'axe et valeur du premier point. Géométrie vérifiée : au scénario initial, y0=71,5625 et début=123,125 avec fin=-2200 ; valeur initiale déduite=-1000. Même conclusion dans le scénario positif (cumul1400). Ce n'était pas un défaut de calcul du graphique ; attente du contrôle corrigée et clarification envoyée à Emergent.
Écart supplémentaire effectivement confirmé : pulse infini du point de statut Atelier en média reduced-motion. Cible DOM identifiée (span animate-pulse de CompositionAtelier) ; correction d'une classe demandée, sans toucher au moteur. Solde observé après deuxième passe :4,64crédits inclus. Validation finale de cette correction encore à consigner.

## Contrôle ciblé suivant
Mouvement réduit corrigé et vérifié dans A et B : média reduce actif, aucune animation infinie en cours, point Atelier avec animation:none. Captures finales desktop et mobile enregistrées.
Un parcours complémentaire a révélé une désynchronisation réelle : depuis le canevas B, le bouton Simulateur de l'en-tête n'affichait aucun champ, alors que le bouton interne en affiche8. Correction locale demandée dans App/CompositionAtelier, sans campagne supplémentaire ; validation du routage encore à consigner. Solde observé à cette soumission :2,32crédits inclus.
Console de la preview : une erreur WebSocket liée à « Page entered Back-Forward Cache » observée lors des changements d'onglet ; aucune exception du moteur identifiée. Ne pas présenter cela comme une console entièrement vide.

## Checkpoint PROTOTYPE-01 — livré et vérifié
Correction de navigation confirmée par8contrôles Playwright réussis : l'en-tête B affiche les8entrées du simulateur, ouvre le processus, conserve le taux100% entre panneaux, fonctionne sur mobile, reset revient à-100EUR net, largeur390px sans débordement et aucune animation infinie sous mouvement réduit. Les deux images ont été consultées avant ce dernier lot.
Le contrôle du pulse donne animation:none et zéro animation infinie dans A et B. Les contrôles précédents de calculs, géométrie, textes, modes et captures sont conservés sans masquer les échecs historiques corrigés ou les attentes de test rectifiées.

| Critère | Résultat et preuve |
|---|---|
| PAC-001 | Nouveau projet analyse-sinistre créé ; preview ouverte ; aucun accès d'écriture au projet Mentor ni publication effectués par nous |
| PAC-002 | Deux compositions distinctes observées et capturées ; aucun C dans le comparateur |
| PAC-003 | Modes et processus testés ; navigation globale B corrigée et testée desktop/mobile |
| PAC-004 | Badge fictif, avertissement économique et limites UX/stack ; textes trompeurs retirés |
| PAC-005 | Calculs attendus et cas limites vérifiés dans la preview ; données QA_RESULTS |
| PAC-006 | État partagé, reset8variables et zéro/dégradation vérifiés ; sliders bornés, pas de saisie textuelle libre |
| PAC-007 | Deux viewports, clavier, focus, modale et mouvement réduit examinés ; audit d'accessibilité complet hors périmètre |
| PAC-008 | Huit captures avant/après et JSON de preuves ; crédits inclus seulement, aucun achat/upgrade/publication |

Livrables : preview, brief et corrections, comparaison, preuves JSON, huit captures et suivi de contexte. Le code est conservé dans Emergent ; pas d'export local du code ni de benchmark de frameworks. Revue visuelle utilisateur et choix de direction encore nécessaires pour passer au produit final.
Ressources : modèle Flash sélectionné ; solde final affiché1,20crédit inclus sur10initiaux (8,80consommés), sans achat. Emergent indique « Agent terminé » et « En attente de votre prochain message ». Consommation tokens et tarification par modèle non mesurées.
Décisions : DEC-016 à DEC-019 ; exigences REQ-015, REQ-016, REQ-021 à REQ-023. Reprise avec MANIFEST, STATE, HANDOFF puis contexte de TASK-008 si évolution du prototype ; ne pas relancer une génération sans besoin nouveau.

## Vérification finale du dépôt
Commande PowerShell terminée avec code0 :60fichiers indexés présents et uniques,5JSON valides,23exigences/19décisions/9tâches aux références résolues,10liens Markdown locaux valides,8captures non vides. Résultats finaux du navigateur acceptés et état libéré au checkpoint PROTOTYPE-01 ; attentes historiques erronées explicitement résolues dans QA_RESULTS.
PROJECT314mots, HANDOFF293mots ; quatre exclusions témoins Git conservées, aucun remote et git diff --check réussi. Cette vérification documentaire ne transforme pas les limites de l'audit produit en garanties de conformité.
