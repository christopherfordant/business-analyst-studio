# Règles proposées du simulateur de valeur
Famille value-simulation ; VIS-021, VIS-028 et KPI VIS-020. Modèle didactique déterministe, non validé sur une activité réelle.
Pourquoi : montrer les hypothèses et séparer travail libéré, potentiel économique et gain monétaire.

## Calculs et unités
Pour un mois de volume constant :
- deltaMinutes = baselineMinutes - targetMinutes.
- releasedHours = monthlyVolume × deltaMinutes / 60 ; valeur signée, donc une cible plus lente dégrade le résultat.
- capacityValueEur = releasedHours × hourlyCostEur ; valorisation de capacité, pas une économie encaissée.
- realizedGrossEur = capacityValueEur × cashRealizationRate si capacityValueEur > 0, sinon capacityValueEur (DEC-030, décision utilisateur du 2026-12-03). Le taux mesure la part du temps **gagné** qui est réaffectée ; un temps **perdu** est un coût certain (heures supplémentaires, retard, renfort) et compte en totalité, quel que soit le taux.
- realizedNetMonthlyEur = realizedGrossEur - monthlyOperatingCostEur.
- cumulativeNetEur = realizedNetMonthlyEur × horizonMonths - setupCostEur.
- theoreticalRoiPercent = 100 × cumulativeNetEur / setupCostEur si setupCostEur > 0 ; sinon null avec explication.
- theoreticalPaybackMonths = setupCostEur / realizedNetMonthlyEur si bénéfice mensuel > 0 ; sinon null. Si coût initial nul et bénéfice positif : 0.

Aucun arrondi intermédiaire ; présentation à deux décimales pour EUR et heures. Pas de calcul monétaire comptable promis avec nombres flottants : précision/arrondis financiers devront être explicités si le produit devient un outil comptable.
Aucun taux d'actualisation, fiscalité, variation de volume ou coût d'opportunité inclus ; horizon mensuel constant, délai théorique non garanti.

## Cas de référence fictif
Entrées : volume 100, baseline 30 min, cible 24 min, coût 30 EUR/h, coût récurrent 100 EUR/mois, mise en place 1000 EUR, horizon 12 mois.
- Taux de réalisation 0 : capacité libérée 10 h/mois ; valeur 300 EUR/mois ; bénéfice réalisé net -100 EUR/mois ; cumul -2200 EUR ; ROI théorique -220 % ; délai non défini.
- Variante hypothétique taux 1 : même capacité ; bénéfice net 200 EUR/mois ; cumul 1400 EUR ; ROI théorique 140 % ; délai théorique 5 mois.
Ces nombres sont des résultats attendus par calcul manuel de conception ; ils ne constituent pas une preuve d'exécution du futur moteur.

## Cas à couvrir avant implémentation
Volume nul ; durée cible égale ou supérieure à la baseline ; taux hors bornes ; coûts nuls ; bénéfice net nul/négatif ; données absentes ; nombres non finis ; reset ; cohérence entre texte, KPI et graphique.
Entrées invalides : résultat invalid et explication par champ ; conserver les dernières valeurs valides séparément si utile, sans les faire passer pour le nouveau résultat.
En cas de ralentissement, releasedHours et capacityValueEur restent négatifs et visibles, et la perte entre en totalité dans le bénéfice net, même si le taux vaut 0 (DEC-030). Exemple : cible 36 min au lieu de 30, autres valeurs de référence : −10 h/mois, −300 EUR/mois, bénéfice net −400 EUR/mois quel que soit le taux (avant DEC-030 : −100 EUR à 0 %, et augmenter le taux aggravait la perte). Un taux nul n'annule jamais les coûts récurrents.
