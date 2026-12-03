# Données du pilote : modèle, dictionnaire et requêtes

> **Cas fictif.** Les 1 413 dossiers, les cellules, les gestionnaires et toutes les dates sont inventés. Ils sont produits par un générateur à graine fixe : [app/src/data/cases/sinistresPilote.js](../../../app/src/data/cases/sinistresPilote.js). Le tableau de bord de l'application (étape « 3 · Le pilotage ») lit les mêmes lignes que ces requêtes, et les tests vérifient que les deux donnent les mêmes chiffres.

## Ce que ce dossier montre

Comment un business analyst passe des indicateurs écrits dans [indicateurs.md](../indicateurs.md) à des chiffres vérifiables :

- un modèle de données qui permet de calculer chaque indicateur sans ambiguïté ;
- trois requêtes SQL qui répondent à une question métier et évitent un piège nommé ;
- une décision de fin de pilote calculée avec la règle approuvée avant le démarrage ([recommandation.md](../recommandation.md)).

| Fichier | Contenu |
|---|---|
| [schema.sql](schema.sql) | 8 tables, clés, contraintes de cohérence |
| [donnees.sql](donnees.sql) | Les lignes fictives (généré, ne pas modifier à la main) |
| [requetes/1_temps_par_dossier_effet_attribuable.sql](requetes/1_temps_par_dossier_effet_attribuable.sql) | KPI-01 et part de la baisse attribuable à l'outil |
| [requetes/2_delai_median_jours_ouvres.sql](requetes/2_delai_median_jours_ouvres.sql) | KPI-02, médiane en jours ouvrés |
| [requetes/3_decision_fin_de_pilote.sql](requetes/3_decision_fin_de_pilote.sql) | KPI-06 mois par mois, KPI-01, KPI-07 et décision |

## Le dispositif mesuré

- **Deux cellules comparables** de 100 dossiers par mois : la cellule Nord reçoit l'outil (pilote), la cellule Sud travaille comme avant (témoin).
- **Un mois de référence** (janvier 2026), puis **six mois de pilote** (février à juillet). La décision se prend sur les trois derniers mois (mai à juillet).
- **Extraction au 14 août 2026** : un dossier non décidé à cette date est encore ouvert.

## Modèle

```mermaid
erDiagram
  cellule ||--o{ gestionnaire : emploie
  cellule ||--o{ dossier : traite
  cellule ||--o{ reaffectation : declare
  dossier ||--o{ temps_passe : "1 ligne par étape"
  gestionnaire ||--o{ temps_passe : saisit
  dossier ||--o{ correction : "0 à n"
  dossier ||--o{ appel_suivi : "0 à n"
  calendrier ||--o{ dossier : "dates"
```

## Dictionnaire de données

| Table | Grain (une ligne =) | Colonnes clés | Règles |
|---|---|---|---|
| `cellule` | une cellule de gestion | `cellule_id`, `groupe` (pilote, temoin) | Le groupe est fixé avant le pilote |
| `gestionnaire` | un gestionnaire | `gestionnaire_id`, `cellule_id` | Pseudonyme : aucune donnée nominative |
| `calendrier` | un jour | `jour`, `ouvre` (0 ou 1) | Week-ends et jours fériés 2026 à 0 |
| `dossier` | une déclaration de sinistre | `date_declaration`, `date_decision`, `canal`, `complet_premier_depot`, `pre_rempli` | `date_decision` vide si le dossier est ouvert ; décision postérieure à la déclaration ; seul le canal en ligne est pré-rempli |
| `temps_passe` | une étape d'un dossier clos | `etape`, `minutes` | 5 étapes par dossier clos (saisie, complétude, instruction, décision, notification), une seule fois chacune |
| `correction` | un champ pré-rempli corrigé | `dossier_id`, `champ` | Un dossier peut avoir plusieurs corrections |
| `appel_suivi` | un appel « où en est mon dossier ? » | `dossier_id`, `date_appel` | Rattaché au dossier, donc au mois de sa déclaration |
| `reaffectation` | les heures réaffectées d'un mois à une activité | `mois`, `activite`, `heures` | Activités mesurables seulement : stock résorbé, dossiers supplémentaires |

## Les indicateurs, calculés sur ce modèle

| Indicateur | Calcul | Piège évité |
|---|---|---|
| KPI-01 Temps par dossier | Somme des minutes **par dossier**, puis moyenne des dossiers clos | Moyenner les lignes de `temps_passe` donne le temps d'une étape (≈ 5 min), pas d'un dossier |
| KPI-02 Délai médian | Jours `ouvre = 1` entre déclaration (exclue) et décision (incluse), médiane | Un dossier ouvert est exclu, pas compté à zéro ; la moyenne serait tirée par quelques dossiers bloqués |
| KPI-03 Complets au premier dépôt | Dossiers `complet_premier_depot = 1` ÷ dossiers déclarés | Jugé sur l'**effet attribuable** : la cellule témoin a aussi progressé |
| KPI-04 Appels de suivi | Appels ÷ dossiers déclarés | Compter les dossiers ayant appelé au lieu des appels sous-estime la charge |
| KPI-05 Déclarations en ligne | Dossiers `canal = 'en_ligne'` ÷ dossiers déclarés, au 6e mois | — |
| KPI-06 Taux de concrétisation | Heures réaffectées ÷ heures libérées ; heures libérées = (temps de référence − temps du mois) × dossiers clos ÷ 60 | Agréger `reaffectation` par mois **avant** la jointure, sinon les dossiers sont comptés deux fois |
| KPI-07 Correction du pré-remplissage | Dossiers pré-remplis avec au moins une correction ÷ dossiers pré-remplis | `COUNT(DISTINCT dossier_id)` : un dossier corrigé sur deux champs reste un dossier |

**Effet attribuable** = évolution de la cellule pilote − évolution de la cellule témoin (différence de différences). Une cible relative (−30 %, +20 points, −40 %) est jugée sur cet effet ; une cible absolue (≤ 24 min, ≥ 50 %) est jugée sur la valeur mesurée.

## Résultats (fictifs)

| | Pilote, référence → fin | Témoin, référence → fin | Effet attribuable | Cible | Statut |
|---|---|---|---|---|---|
| KPI-01 | 30,1 → 23,9 min | 30,1 → 29,8 min | −5,8 min | ≤ 24 min | Atteinte |
| KPI-02 | 12 → 7 j ouvrés | 11 → 10 j | −4 j (−33 %) | −30 % | Atteinte |
| KPI-03 | 52,0 → 73,7 % | 50,5 → 59,3 % | +12,9 points | +20 points | **Non atteinte** |
| KPI-06 | 67,6 % sur mai-juillet | — | — | ≥ 61,1 % | Atteinte |
| KPI-07 | 7,0 % | — | — | ≤ 10 % | Atteinte |

La règle donne **« Généraliser »**. KPI-03 montre pourquoi le témoin est indispensable : la hausse brute (+21,6 points) semble dépasser la cible, alors que 8,8 points viennent d'une amélioration qui touche aussi la cellule sans outil. KPI-03 n'est pas une condition de décision, mais il est signalé avant d'étendre (US-04, US-05).

Le temps mesuré (30 − 5,8 ≈ 24 min) et le taux mesuré (67,6 %, arrondi à 65 % au pas du curseur) peuvent être reportés dans l'atelier : le cumul à 12 mois redevient positif, ce qui est cohérent avec la décision.

## Exécuter les requêtes

Avec SQLite 3 :

```sh
sqlite3 pilote.db < docs/cas-sinistres/donnees/schema.sql
sqlite3 pilote.db < docs/cas-sinistres/donnees/donnees.sql
sqlite3 -header -column pilote.db < docs/cas-sinistres/donnees/requetes/1_temps_par_dossier_effet_attribuable.sql
```

Ou, depuis `app/`, avec Node 22.13 ou plus récent et sans rien installer : `node tools/pilot-sql.mjs` exécute les trois requêtes ; `node tools/pilot-sql.mjs --export` régénère `donnees.sql`. Les tests (`npm test`, fichier `tests/pilotData.test.js`) comparent chaque requête au tableau de bord.
