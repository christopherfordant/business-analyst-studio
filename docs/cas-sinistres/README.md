# Cas métier : gestion des sinistres simples

> **Cas fictif.** L'assureur, les volumes, les durées et les coûts sont inventés pour montrer une démarche de business analyst ; chaque chiffre est marqué comme tel.

**Question posée :** faut-il outiller le traitement des sinistres habitation simples, et à quelles conditions ?

**Réponse courte :** oui, en pilote de 6 mois sur 100 dossiers par mois, **seulement** si le temps libéré est réaffecté à une activité mesurable. Sous 33,3 % de temps réaffecté, chaque mois coûte plus qu'il ne rapporte ; à partir de 61,1 %, l'investissement est remboursé en 12 mois.

**En 2 pages :** [synthese-ba.pdf](synthese-ba.pdf) (source : [synthese-ba.html](synthese-ba.html)).

## Lire le cas en 15 minutes

| Étape | Document | Ce qu'on y trouve |
|---|---|---|
| 1. Comprendre | [cadrage.md](cadrage.md) | Problème, irritants, périmètre, parties prenantes, RACI, hypothèses chiffrées, risques |
| 2. Confronter | [atelier-gestionnaires.md](atelier-gestionnaires.md) | Compte rendu d'atelier : causes racines vérifiées, exigences devenues critères d'acceptation, désaccord arbitré, actions |
| 3. Modéliser | [processus.md](processus.md) | BPMN AS-IS et TO-BE, temps par étape, règles de gestion, exceptions |
| 4. Spécifier | [user-stories.md](user-stories.md) | 10 user stories priorisées, critères d'acceptation Given / When / Then |
| 5. Mesurer | [indicateurs.md](indicateurs.md) | 7 indicateurs avec formule, source et cible ; seuils de rentabilité |
| 6. Cadrer l'IA | [ia-et-donnees.md](ia-et-donnees.md) | Quelle technique à quelle étape (règles d'abord), métriques et seuils d'acceptation, contrôle humain, conformité |
| 7. Recommander | [recommandation.md](recommandation.md) | Options comparées avec critères éliminatoires, pilote, conditions de décision, conduite du changement |
| 8. Recetter | [recette.md](recette.md) | 31 cas de test tracés aux critères d'acceptation, jeux de données aux valeurs limites, anomalies qualifiées, critères de sortie, procès-verbal |
| 9. Déployer | [deploiement.md](deploiement.md) | Conditions du go, bascule en deux étapes sans reprise du stock, assistance au démarrage, retour arrière, communication datée |
| 10. Piloter | [donnees/](donnees/README.md) | Modèle de données, dictionnaire, 3 requêtes SQL commentées et décision de fin de pilote calculée sur des données fictives |

Le simulateur de l'application reprend les hypothèses du cas : modifier le taux de concrétisation dans la démo montre en direct le passage de la perte au gain.

![Processus TO-BE](bpmn/to-be.png)

## Fichiers BPMN

[as-is.bpmn](bpmn/as-is.bpmn) et [to-be.bpmn](bpmn/to-be.bpmn) (BPMN 2.0, ouvrables dans bpmn.io), générés par [tools/bpmn_build.py](../../tools/bpmn_build.py).
