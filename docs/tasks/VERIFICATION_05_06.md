# Lot QA-DOC-003 — PHASE-05 et PHASE-06
Date : 2026-12-01. Statut : contrôle documentaire et arithmétique réussi, commande PowerShell terminée avec code 0. Les deux images ont été rouvertes visuellement avant le lot et le guide de méthode relu, conformément à REQ-015.

## Objectif et analyse des impacts
- Pourquoi : convertir la vision en contrats et critères sans confondre rendu et résultat métier.
- Droits : lecture publique de données fictives proposée ; aucun compte ni suppression à implémenter.
- Relations : VIS, critères VAC, index, familles, exigences et tâches doivent se référencer sans rupture.
- Cycle de vie : sources et versions conservées ; aucune donnée personnelle ajoutée ou effacée.
- Trace : versions des hypothèses et modèle ; résultats attendus distincts des tests d'un moteur inexistant.
- Réversibilité : Git local et reset futur ; aucune migration ou écriture distante.
- Concurrence : owner/lock unique ; règles de résultats obsolètes décrites, pas testées sur un logiciel inexistant.
- Confirmation/volume : suppression et opérations en masse non applicables ; 35 fiches n'impliquent pas 35 dépendances à charger.
- Cohérence : unités, origines, calculs et alternatives doivent raconter la même chose ; différencier capacité et trésorerie.
- UX/accessibilité : alternative textuelle et états décrits dans chaque fiche ; aucun audit de produit inexistant revendiqué.
- Livraison : aucune mise en production. Références artistiques, choix MVP et architecture à revoir avant code.

## Contrôles prévus
Analyse des quatre JSON ; couverture des 35 identifiants VIS et VAC ; correspondance index/fiches ; références et identifiants de registre ; liens Markdown locaux ; données fictives et relations des exemples ; contrôle arithmétique des valeurs attendues de conception ; intégrité des images ; limites de synthèse ; exclusions Git et diff.

## Limites
Aucun moteur métier ou composant applicatif n'est exécuté. Les contrôles arithmétiques ne valident pas une implémentation future. Aucune mesure RAM/FPS/latence, compatibilité complète des dépendances ou validation de conformité.

## Résultats observés
- Quatre JSON acceptés par ConvertFrom-Json ; 47 chemins indexés, présents et uniques ; tous les contextes de tâche référencent le manifeste.
- 20 exigences, 15 décisions, 7 tâches : définitions uniques et références résolues dans le corpus textuel.
- Index de 35 VIS et 35 VAC uniques et continus ; chaque titre/critère correspond à sa fiche ; 5 candidats, 3 prototypes et 27 extensions.
- Cinq liens Markdown locaux contrôlés ; aucun lien local manquant. Les liens web ne sont pas inclus dans ce chiffre.
- Trois exemples synthétiques analysés ; origine simulated et version 1 ; nœud initial et relations du processus valides.
- Contrôle arithmétique du cas value-base : 10 h/mois, capacité valorisée 300 EUR/mois, net -100 EUR/mois, cumul -2200 EUR, ratio théorique -220 %, délai non défini.
- Variante value-hypothesis : même capacité, net 200 EUR/mois, cumul 1400 EUR, ratio théorique 140 %, délai théorique 5 mois.
- PROJECT : 314 mots ; HANDOFF sous la limite 600 mots après actualisation de reprise.
- Empreintes des deux images conformes aux empreintes persistées ; quatre chemins témoins ignorés ; aucun remote Git ; owner/lock Codex/TASK-006 pendant la vérification.
- git diff --check réussi ; inventaire documentaire relu. Finalisation de statut et contrôle de l'index Git dans le même lot avant commit.

## Reprise et décisions ouvertes
PHASE-05 terminée ; PHASE-06-PROPOSAL prête à relire. Lire MANIFEST, STATE, HANDOFF puis contexte de TASK-007. Prompt préparé dans HANDOFF_CLAUDE ; non envoyé.
Choix à revoir : MVP assurance et trois prototypes, architecture A/B, hypothèses du simulateur. Les références artistiques locales restent attendues ; les images de méthode ne s'y substituent pas.
