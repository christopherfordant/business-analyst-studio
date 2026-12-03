# Recommandation

> **Cas fictif.** La recommandation s'appuie sur les hypothèses de [cadrage.md](cadrage.md) et les seuils de [indicateurs.md](indicateurs.md).

## En une phrase

**Lancer un pilote de 6 mois sur la cellule de 100 dossiers par mois, à condition qu'un plan de réaffectation du temps libéré soit écrit et approuvé avant le démarrage.** Sans ce plan, le projet coûte 2 200 € sur 12 mois et ne rapporte rien.

## Options comparées

Deux critères sont **éliminatoires** : une option qui ne les respecte pas est écartée, quel que soit son score, car aucun gain de délai ne compense une non-conformité.

- E1 : aucune décision défavorable à l'assuré prise par un traitement automatisé seul (voir [ia-et-donnees.md](ia-et-donnees.md)) ;
- E2 : données personnelles validées par le DPO.

Les autres critères sont pondérés et notés de 1 à 5 (notes et pondérations fictives, à faire valider par le sponsor) ; le score est ramené sur 100.

| Critère | Poids | A. Statu quo | B. Pilote outillé | C. Généralisation immédiate | D. Décision automatisée des dossiers simples |
|---|---|---|---|---|---|
| Réduction du délai pour l'assuré | 30 | 1 | 4 | 4 | 5 |
| Valeur mesurable à 12 mois | 25 | 1 | 3 | 3 | 4 |
| Exposition financière et réversibilité | 25 | 5 | 4 | 1 | 2 |
| Faisabilité et adoption | 20 | 5 | 4 | 2 | 2 |
| **Score sur 100** | | **56** | **75** | **52** | 68, **écartée par E1** |

**B arrive en tête et reste premier** quand on déplace 10 points de pondération d'un critère vers un autre, dans les 12 combinaisons possibles (avance minimale : 11 points). La recommandation ne dépend donc pas d'un réglage fin des poids.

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

1. Chronométrer 30 dossiers réels pour fixer la référence de KPI-01 et KPI-02.
2. Faire approuver le plan de réaffectation et la définition de KPI-06.
3. Valider avec le DPO les données collectées en ligne et leurs durées de conservation.
4. Livrer les stories « M » (US-01 à US-07 et US-10), puis lancer le pilote.
5. Revue mensuelle des indicateurs, décision à 6 mois selon le tableau ci-dessus.
