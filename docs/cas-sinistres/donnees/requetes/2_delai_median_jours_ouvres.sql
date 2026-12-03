-- Requête 2 · KPI-02 Délai médian de bout en bout, en jours ouvrés
--
-- Question métier : « L'assuré reçoit-il sa décision plus vite, sans que le délai se dégrade ailleurs ? »
-- Réponse attendue : le délai médian par cellule, avant et en fin de pilote.
-- Pourquoi la médiane : quelques dossiers bloqués 40 jours tirent la moyenne vers le haut ;
-- la médiane décrit le dossier typique.
-- Pourquoi un calendrier : les week-ends et jours fériés ne sont pas du délai de traitement.
-- La table calendrier les marque une fois pour toutes, la requête se contente de compter.

WITH periode (mois, fenetre) AS (
  VALUES ('2026-01', 'reference'),
         ('2026-05', 'fin'), ('2026-06', 'fin'), ('2026-07', 'fin')
),
delai AS (
  SELECT d.dossier_id, c.groupe, p.fenetre,
         (SELECT COUNT(*) FROM calendrier k
           WHERE k.ouvre = 1
             AND k.jour >  d.date_declaration   -- le jour de déclaration ne compte pas
             AND k.jour <= d.date_decision) AS jours_ouvres
  FROM dossier d
  JOIN cellule c ON c.cellule_id = d.cellule_id
  JOIN periode p ON p.mois = strftime('%Y-%m', d.date_declaration)
  WHERE d.date_decision IS NOT NULL           -- un dossier ouvert n'a pas de délai : exclu, pas compté zéro
),
rang AS (
  -- SQLite n'a pas de fonction MEDIAN : on classe les délais et on garde le ou les deux du milieu.
  SELECT groupe, fenetre, jours_ouvres,
         ROW_NUMBER() OVER (PARTITION BY groupe, fenetre ORDER BY jours_ouvres) AS r,
         COUNT(*)     OVER (PARTITION BY groupe, fenetre)                       AS n
  FROM delai
)
SELECT groupe, fenetre,
       MAX(n)                 AS dossiers_clos,
       AVG(jours_ouvres)      AS delai_median_jours_ouvres
FROM rang
WHERE r IN ((n + 1) / 2, (n + 2) / 2)          -- n impair : un rang ; n pair : les deux rangs centraux
GROUP BY groupe, fenetre
ORDER BY groupe, fenetre DESC;

-- Lecture (données fictives) : pilote 12 → 7 jours ouvrés ; témoin 11 → 10.
-- Effet attribuable : (−5) − (−1) = −4 jours, soit −33 % de la référence (cible −30 % atteinte).
-- Aucune dégradation : la 4e condition de généralisation est remplie.
