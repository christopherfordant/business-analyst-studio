# PHASE-04 — cadrage fonctionnel proposé
TASK-004. Brouillon prêt à relire ; aucune décision d'architecture ou de MVP n'est présentée comme approuvée.

## Besoin et résultat attendu
Permettre à un recruteur ou décideur de comprendre une démarche Business Analyst, les hypothèses, les arbitrages et les effets d'une transformation métier, plutôt que consulter seulement des graphiques décoratifs.
Le site doit soutenir la présentation d'un candidat ; aucun impact commercial ou résultat de recrutement n'est garanti.

## Publics et parcours
| Public | Objectif | Parcours proposé | Critère proposé |
|---|---|---|---|
| Recruteur | Évaluer rapidement le raisonnement et les compétences | Synthèse, problème, analyse, recommandation, preuves | Synthèse lisible en environ trois minutes ; liens vers détails |
| Décideur | Comparer les bénéfices et limites | Hypothèses, scénarios, impacts et recommandation | Chaque chiffre affiche sa nature et ses unités |
| Expert | Examiner les règles et la traçabilité | Processus, exigences, données, décision, recette | Relier besoin, règle, critère et résultat vérifié |

## Première tranche recommandée, non validée
Cas assurance/sinistres fictif : accueil, cas détaillé, vue AS-IS/TO-BE et simulateur explicable. Éclaté, entreprise miniature et finance immersive restent des prototypes visuels séparés à valider avant généralisation.
Les autres domaines sont conservés dans PROJECT.md, sans développement simultané.
Hors première tranche proposée : comptes utilisateurs, paiement, SaaS multi-clients, données personnelles réelles, génération IA en production, automatisation de suppressions.

## Histoires et critères proposés
- US-001 / AC-001 : en tant que recruteur, je trouve le problème, la démarche et la recommandation sans lancer une scène 3D ; le contenu utile existe dans une version légère.
- US-002 / AC-002 : en tant que décideur, je modifie un paramètre de scénario ; les entrées, unités, hypothèses et résultats recalculés sont visibles ; des bornes invalides donnent une explication, pas une valeur trompeuse.
- US-003 / AC-003 : en tant qu'expert, je distingue données fictives, estimées, proxies et preuves réelles ; aucun indicateur simulé n'est présenté comme un résultat client.
- US-004 / AC-004 : en tant que visiteur utilisant le clavier ou la réduction des animations, j'accède aux informations et contrôles ; aucun sens ne repose seulement sur une couleur ou un mouvement.
- US-005 / AC-005 : en tant que visiteur, je réinitialise un scénario ; les valeurs et visualisations reviennent à un état connu, sans conserver d'information personnelle.

## Analyse des impacts selon les deux images
Pourquoi : rendre le raisonnement métier vérifiable et accessible.
Droits : lecture publique envisagée ; aucun rôle d'administration à implémenter sans besoin.
Relations : mêmes données/hypothèses pour graphique, résumé et export futur ; contrat unique à définir.
Cycle de vie : données de démonstration ; aucune politique de suppression réelle à inventer.
Traçabilité : versions des hypothèses et provenance ; pas de journal de visite personnelle requis.
Réversibilité : reset explicite des simulations ; aucune action destructive dans le MVP proposé.
Concurrence : simulations locales indépendantes ; toute sauvegarde partagée future exigera une analyse propre.
Confirmation/volume : pas de suppression en masse ; ne pas ajouter un bouton à cause des images.
Cohérence : unités et valeurs synchronisées entre modes ; cas zéro, limites et données manquantes à tester.
UX : alternative légère, texte, clavier, focus et mouvement réduit.
Performance : définir appareils et budget mesurable avant le prototype ; aucun FPS ou gain RAM promis.

## Points à confirmer avant implémentation
Priorité du public, validation du cas assurance, sources de données fictives, références artistiques et premier prototype. Les deux photos de méthode n'apportent pas ces choix.
