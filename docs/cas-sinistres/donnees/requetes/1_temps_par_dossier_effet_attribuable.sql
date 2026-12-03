-- Requête 1 · KPI-01 Temps gestionnaire par dossier, et part de la baisse attribuable à l'outil
--
-- Question métier : « Le pilote fait-il vraiment gagner 6 minutes par dossier ? »
-- Réponse attendue : une ligne par cellule (pilote, témoin) avec le temps moyen avant et en fin de pilote,
-- puis l'effet attribuable = évolution de la cellule pilote − évolution de la cellule témoin.
-- Pourquoi le témoin : une baisse saisonnière ou un effet d'apprentissage toucherait les deux cellules ;
-- seul l'écart entre les deux évolutions peut être imputé à l'outil (indicateurs.md, protocole de mesure).

WITH periode (mois, fenetre) AS (               -- fenêtres figées avant les résultats
  VALUES ('2026-01', 'reference'),              -- mois qui précède le pilote
         ('2026-05', 'fin'), ('2026-06', 'fin'), ('2026-07', 'fin')  -- trois derniers mois du pilote
),
temps_dossier AS (
  -- Piège évité : temps_passe contient une ligne par étape. On additionne les étapes PAR DOSSIER
  -- avant de faire la moyenne ; une moyenne directe des lignes donnerait le temps moyen d'une étape (≈ 5 min).
  SELECT d.dossier_id, c.groupe, p.fenetre, SUM(t.minutes) AS minutes
  FROM dossier d
  JOIN cellule c      ON c.cellule_id = d.cellule_id
  JOIN periode p      ON p.mois = strftime('%Y-%m', d.date_declaration)  -- mois de déclaration, pas de clôture
  JOIN temps_passe t  ON t.dossier_id = d.dossier_id
  WHERE d.date_decision IS NOT NULL             -- un dossier ouvert n'a pas encore tout son temps : exclu
  GROUP BY d.dossier_id, c.groupe, p.fenetre
),
moyenne AS (
  SELECT groupe,
         AVG(CASE WHEN fenetre = 'reference' THEN minutes END) AS reference,
         AVG(CASE WHEN fenetre = 'fin'       THEN minutes END) AS fin,
         COUNT(CASE WHEN fenetre = 'fin'     THEN 1 END)       AS dossiers_fin
  FROM temps_dossier
  GROUP BY groupe
)
SELECT groupe,
       ROUND(reference, 2)                  AS minutes_reference,
       ROUND(fin, 2)                        AS minutes_fin,
       dossiers_fin,
       ROUND(fin - reference, 2)            AS evolution,
       -- Différence de différences : identique sur les deux lignes, se lit sur la ligne « pilote ».
       ROUND(SUM(CASE groupe WHEN 'pilote' THEN fin - reference ELSE reference - fin END) OVER (), 2)
                                            AS effet_attribuable
FROM moyenne
ORDER BY groupe;

-- Lecture (données fictives) : pilote 30,07 → 23,94 min (−6,13) ; témoin 30,12 → 29,76 (−0,36) ;
-- effet attribuable −5,77 min. Le temps cible reporté dans l'atelier est 30 − 5,77 ≈ 24 min.
