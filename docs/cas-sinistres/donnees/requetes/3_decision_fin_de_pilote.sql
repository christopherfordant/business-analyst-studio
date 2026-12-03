-- Requête 3 · Décision de fin de pilote : KPI-06 mois par mois, KPI-01 et KPI-07, règle de recommandation.md
--
-- Question métier : « Faut-il généraliser, prolonger ou arrêter ? »
-- Réponse attendue : une ligne par mois de pilote avec les heures libérées, les heures réaffectées et le
-- taux de concrétisation, puis, sur chaque ligne, la décision calculée sur les trois derniers mois.
-- La règle est écrite dans la requête telle qu'elle a été approuvée avant le pilote : on ne l'ajuste pas aux résultats.
-- La 4e condition (aucune dégradation du délai, KPI-02) se lit dans la requête 2.

WITH pilote AS (
  SELECT cellule_id FROM cellule WHERE groupe = 'pilote'
),
temps_dossier AS (
  SELECT d.dossier_id, strftime('%Y-%m', d.date_declaration) AS mois, SUM(t.minutes) AS minutes
  FROM dossier d
  JOIN temps_passe t ON t.dossier_id = d.dossier_id
  WHERE d.cellule_id IN (SELECT cellule_id FROM pilote) AND d.date_decision IS NOT NULL
  GROUP BY d.dossier_id
),
mensuel AS (
  SELECT mois, COUNT(*) AS dossiers_clos, AVG(minutes) AS minutes_par_dossier
  FROM temps_dossier GROUP BY mois
),
reference AS (
  SELECT minutes_par_dossier AS minutes FROM mensuel WHERE mois = '2026-01'
),
reaffecte AS (
  -- Agrégé AVANT la jointure : joindre les deux lignes d'activité directement à chaque mois doublerait les dossiers.
  SELECT mois, SUM(heures) AS heures
  FROM reaffectation WHERE cellule_id IN (SELECT cellule_id FROM pilote)
  GROUP BY mois
),
kpi06 AS (
  SELECT m.mois, m.dossiers_clos,
         (r.minutes - m.minutes_par_dossier) * m.dossiers_clos / 60.0 AS heures_liberees,
         COALESCE(a.heures, 0)                                        AS heures_reaffectees
  FROM mensuel m CROSS JOIN reference r
  LEFT JOIN reaffecte a ON a.mois = m.mois
  WHERE m.mois > '2026-01'
),
fin AS (                                      -- les trois derniers mois du pilote
  SELECT * FROM kpi06 WHERE mois IN ('2026-05', '2026-06', '2026-07')
),
kpi01 AS (
  SELECT AVG(minutes) AS minutes FROM temps_dossier WHERE mois IN ('2026-05', '2026-06', '2026-07')
),
kpi07 AS (
  -- COUNT(DISTINCT) : un dossier corrigé sur deux champs reste UN dossier corrigé.
  SELECT 100.0 * COUNT(DISTINCT c.dossier_id) / COUNT(DISTINCT d.dossier_id) AS taux
  FROM dossier d
  LEFT JOIN correction c ON c.dossier_id = d.dossier_id
  WHERE d.cellule_id IN (SELECT cellule_id FROM pilote) AND d.pre_rempli = 1
    AND strftime('%Y-%m', d.date_declaration) IN ('2026-05', '2026-06', '2026-07')
),
synthese AS (
  SELECT 100.0 * SUM(heures_reaffectees) / SUM(heures_liberees) AS kpi06_fin,
         SUM(CASE WHEN 100.0 * heures_reaffectees / heures_liberees < 33.3 THEN 1 ELSE 0 END) AS mois_sous_equilibre
  FROM fin
)
SELECT k.mois,
       ROUND(k.heures_liberees, 1)                               AS heures_liberees,
       k.heures_reaffectees,
       ROUND(100.0 * k.heures_reaffectees / k.heures_liberees, 1) AS kpi06_mois,
       ROUND(s.kpi06_fin, 1)                                      AS kpi06_trois_derniers_mois,
       ROUND(t.minutes, 2)                                        AS kpi01_trois_derniers_mois,
       ROUND(c.taux, 1)                                           AS kpi07_trois_derniers_mois,
       CASE
         WHEN s.kpi06_fin >= 61.1 AND t.minutes <= 25 AND c.taux <= 10 THEN 'Généraliser (si KPI-02 non dégradé)'
         WHEN s.mois_sous_equilibre = 3                                 THEN 'Arrêter'
         ELSE 'Prolonger et corriger'
       END                                                        AS decision
FROM kpi06 k CROSS JOIN synthese s CROSS JOIN kpi01 t CROSS JOIN kpi07 c
ORDER BY k.mois;

-- Lecture (données fictives) : KPI-06 monte de 22 % en février à 70 % en juillet (montée en charge du plan),
-- 67,6 % sur mai-juillet ; KPI-01 23,94 min ; KPI-07 7,0 % : généraliser, le délai médian n'étant pas dégradé.
