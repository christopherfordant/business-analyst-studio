# Recommandation

> **Cas fictif.** La recommandation s'appuie sur les hypothèses de [cadrage.md](cadrage.md) et les seuils de [indicateurs.md](indicateurs.md).

## En une phrase

**Lancer un pilote de 6 mois sur la cellule de 100 dossiers par mois, à condition qu'un plan de réaffectation du temps libéré soit écrit et approuvé avant le démarrage.** Sans ce plan, le projet coûte 2 200 € sur 12 mois et ne rapporte rien.

## Options comparées

Deux critères sont **éliminatoires** : une option qui ne les respecte pas est écartée, quel que soit son score, car aucun gain de délai ne compense une non-conformité.

- E1 : aucune décision défavorable à l'assuré prise par un traitement automatisé seul (voir [ia-et-donnees.md](ia-et-donnees.md)) ;
- E2 : données personnelles validées par le DPO.

Les autres critères sont pondérés et notés de 1 à 5 (notes et pondérations fictives, à faire valider par le sponsor) ; le score est ramené sur 100.

| Critère | Poids | A. Statu quo | B. Pilote outillé | C. Généralisation immédiate | D. Décision automatisée des dossiers simples | E. Optimisation organisationnelle sans outil |
|---|---|---|---|---|---|---|
| Réduction du délai pour l'assuré | 30 | 1 | 4 | 4 | 5 | 2 |
| Valeur mesurable à 12 mois | 25 | 1 | 3 | 3 | 4 | 2 |
| Exposition financière et réversibilité | 25 | 5 | 4 | 1 | 2 | 5 |
| Faisabilité et adoption | 20 | 5 | 4 | 2 | 2 | 5 |
| **Score sur 100** | | **56** | **75** | **52** | 68, **écartée par E1** | **67** |

L'option E regroupe les mesures sans outil : liste des pièces envoyée dès la déclaration, modèles de courrier, file de travail unique.

**B arrive en tête et reste premier** quand on déplace 10 points de pondération d'un critère vers un autre, dans les 12 combinaisons possibles. Mais son avance sur E tombe à 2 points si l'on privilégie la réversibilité ou la faisabilité. E est donc la vraie alternative, pas un faire-valoir. D'où le choix : **commencer le pilote par les mesures de E**, qui ne coûtent presque rien, puis ajouter l'outil. Le groupe témoin dira ce que l'outil apporte en plus (voir [indicateurs.md](indicateurs.md)).

## Pourquoi un pilote et pas une généralisation

1. **Le gain de temps est plausible mais non mesuré.** Les 6 minutes par dossier sont une estimation ; un chronométrage réel peut les confirmer ou les réduire.
2. **Une heure libérée n'est pas un euro économisé.** Les 10 heures mensuelles ne valent 300 € que si elles servent à autre chose de mesurable. C'est l'erreur des anciens projets (irritant I-5).
3. **L'échelle est petite à dessein.** Un pilote limite l'exposition à 1 000 € d'investissement et 100 € par mois, et produit les mesures qui manquent pour chiffrer un déploiement.

## Conditions de décision à la fin du pilote

| Décision | Condition |
|---|---|
| **Généraliser** | KPI-06 ≥ 61,1 % sur les trois derniers mois **et** KPI-01 ≤ 25 min **et** KPI-07 ≤ 10 % **et** aucune dégradation de KPI-02 |
| **Prolonger et corriger** | KPI-06 entre 33,3 % et 61,1 %, ou KPI-07 au-dessus de 10 % : le pilote s'équilibre mais ne rembourse pas encore son investissement |
| **Arrêter** | KPI-06 < 33,3 % sur trois mois consécutifs : chaque mois coûte plus qu'il ne rapporte |

## Plan de réaffectation (à faire valider avant le pilote)

Options à arbitrer par le directeur indemnisation, toutes mesurables :

- résorber le stock de dossiers en retard (mesure : stock en fin de mois) ;
- absorber la hausse saisonnière sans intérim (mesure : heures d'intérim évitées) ;
- consacrer du temps aux dossiers complexes ou à la lutte contre la fraude (mesure : dossiers traités par gestionnaire).

Ce qui ne compte pas : du temps « disponible » sans activité associée.

## Conduite du changement

| Public | Message | Moyen |
|---|---|---|
| Gestionnaires | Moins de saisie et de relances, plus d'instruction ; leur contrôle reste obligatoire | Atelier de conception des écrans, formation d'une demi-journée, référent dans la cellule |
| Responsable de délégation | Son périmètre et le seuil ne changent pas | Revue des règles RG-02 et RG-06 |
| Représentants du personnel | Le gain sert à la réaffectation, pas à la suppression de postes | Présentation du plan de réaffectation avant le pilote |
| Assurés | Déclaration et suivi en ligne, téléphone toujours possible | Message dans l'espace client et à chaque déclaration |

## Prochaines étapes

1. Chronométrer 30 dossiers réels pour fixer la référence de KPI-01 et KPI-02, dans la cellule pilote et dans la cellule témoin.
2. Appliquer les mesures sans outil de l'option E **dans les deux cellules**, pour que l'écart mesuré ensuite revienne à l'outil seul.
3. Faire approuver le plan de réaffectation et la définition de KPI-06.
4. Valider avec le DPO les données collectées en ligne et leurs durées de conservation.
5. Livrer les stories « M » (US-01 à US-07 et US-10), puis lancer le pilote dans la cellule pilote.
6. Revue mensuelle des indicateurs, décision à 6 mois selon le tableau ci-dessus.
