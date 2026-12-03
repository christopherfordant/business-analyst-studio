# Indicateurs du pilote

> **Cas fictif.** Les valeurs de référence et les cibles sont inventées ; la référence réelle serait mesurée pendant le mois qui précède le pilote.

| Réf. | Indicateur | Formule | Source | Référence (fictive) | Cible (fictive) |
|---|---|---|---|---|---|
| KPI-01 | Temps gestionnaire par dossier | Temps total passé par les gestionnaires sur les dossiers clos du mois ÷ nombre de dossiers clos | Chronométrage d'un échantillon, puis horodatage de l'outil | 30 min | 24 min |
| KPI-02 | Délai de bout en bout | Médiane (date de décision − date de déclaration), en jours ouvrés | Outil de gestion | À mesurer | −30 % |
| KPI-03 | Taux de dossiers complets au premier dépôt | Dossiers complets au premier contrôle ÷ dossiers déclarés | Outil de gestion (US-04) | À mesurer | +20 points |
| KPI-04 | Appels « où en est mon dossier ? » | Appels de suivi reçus ÷ dossiers ouverts | Centre d'appels, motif d'appel | À mesurer | −40 % |
| KPI-05 | Taux de déclaration en ligne | Déclarations en ligne ÷ déclarations totales | Outil de gestion | 0 % | 50 % à 6 mois |
| KPI-06 | Taux de concrétisation | Heures réaffectées à une activité mesurable ÷ heures libérées | Plan de réaffectation, suivi d'activité | 0 % (hypothèse prudente) | ≥ 61,1 % |
| KPI-07 | Taux de correction du pré-remplissage | Dossiers avec au moins une correction ÷ dossiers pré-remplis | Historique des corrections (US-03) | — | ≤ 10 % |

## Lecture des indicateurs

- **KPI-01** alimente directement le temps cible du simulateur. Si le pilote mesure 26 minutes au lieu de 24, on remplace la valeur et tous les résultats se recalculent.
- **KPI-06** est l'indicateur de décision. Une heure est « réaffectée » seulement si elle produit quelque chose de mesurable : dossiers supplémentaires traités sans heures supplémentaires, stock résorbé, intérim ou heures supplémentaires évités. Une heure simplement « disponible » compte pour zéro.
- **KPI-07** est un garde-fou : un pré-remplissage souvent corrigé coûte du temps au lieu d'en faire gagner, et invalide l'hypothèse de 4 minutes de contrôle.

## Protocole de mesure du pilote

Un indicateur qui s'améliore pendant le pilote ne prouve pas que l'outil en est la cause : une baisse saisonnière des déclarations raccourcit aussi les délais. Le protocole vise à attribuer l'effet à l'outil.

| Règle | Application |
|---|---|
| Mesurer avant de changer | 4 semaines de référence sur la cellule pilote, avec les mêmes définitions qu'après |
| Comparer à un groupe témoin | Une cellule comparable sans outil, sur la même période. L'effet retenu est l'écart d'évolution entre les deux cellules, pas l'évolution de la seule cellule pilote |
| Figer les critères avant les résultats | Définitions, seuils et règles de décision approuvés avant le démarrage. Les modifier après avoir vu les chiffres reviendrait à ajuster l'examen à la copie |
| Donner une fourchette, pas un chiffre | Avec 30 dossiers chronométrés, annoncer une plage (par exemple 23 à 26 minutes) ; une différence plus petite que la plage n'est pas un résultat |
| Ne pas confondre lien et cause | Si les dossiers déclarés en ligne sont plus rapides, c'est peut-être parce qu'ils sont plus simples. On compare des dossiers de même type |
| Ne compter que ce qui était connu | Un dossier est rattaché à la période où il a été déclaré, pas à celle où il a été clos |

## Seuils issus du simulateur

Avec les hypothèses de [cadrage.md](cadrage.md), le moteur de calcul donne :

| Taux de concrétisation | Gain net mensuel | Cumul à 12 mois | Lecture |
|---|---|---|---|
| 0 % | −100 € | −2 200 € | Le pilote coûte son outillage, sans contrepartie |
| 33,3 % | 0 € | −1 000 € | Le mois s'équilibre, l'investissement n'est pas remboursé |
| 61,1 % | ≈ 83 € | ≈ 0 € | L'investissement est remboursé en 12 mois |
| 100 % | 200 € | 1 400 € | ROI théorique 140 %, délai de retour 5 mois |

Formules (détail dans [SIMULATION_RULES.md](../SIMULATION_RULES.md)) : capacité libérée = 100 × (30 − 24) ÷ 60 = 10 h ; capacité valorisée = 10 h × 30 € × taux ; gain net mensuel = capacité valorisée − 100 € ; cumul = 12 × gain net − 1 000 €.
