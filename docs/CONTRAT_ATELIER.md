# Contrat de données de l'atelier : `atelier-case/1`

L'atelier (scène 3D et détail des formules) est un composant réutilisable. Il ne contient aucun texte propre à un cas métier : il lit tout dans un objet « cas » qui respecte ce contrat. Ajouter un cas, c'est ajouter des données, sans modifier le composant ni le moteur de calcul.

- Code du contrat : [app/src/lib/atelierContract.js](../app/src/lib/atelierContract.js) (`checkCase`, `assertCase`, `paramMeta`)
- Cas sinistres : [app/src/data/cases/sinistres.js](../app/src/data/cases/sinistres.js)
- Registre des cas : [app/src/data/cases/index.js](../app/src/data/cases/index.js), ouvert par `/atelier/?cas=<id>`
- Tests : [app/tests/atelierContract.test.js](../app/tests/atelierContract.test.js), dont un second cas d'essai qui prouve la réutilisation

## Champs

| Champ | Type | Rôle |
|---|---|---|
| `contract` | `'atelier-case/1'` | Version du contrat ; un autre numéro est refusé |
| `id` | texte | Identifiant dans l'adresse `?cas=` |
| `title`, `shortTitle`, `summary` | texte | Titres et résumé affichés |
| `fictional` | booléen | Affiche « cas fictif » quand les données sont inventées |
| `item.singular`, `item.plural` | texte | Unité métier : « dossier », « dossiers » |
| `defaults` | 8 nombres | Valeurs de départ des 8 paramètres, dans les limites du moteur |
| `params.<clé>` | `{ label, unit, help }` | Libellé, unité et aide de chacun des 8 paramètres |
| `sources` | `[{ label, href }]`, facultatif | Documents du cas |

Les 8 clés sont celles du moteur : `volume`, `tempsInitial`, `tempsCible`, `coutHoraire`, `coutRecurrent`, `investissement`, `tauxRealisation`, `horizon`. Les limites (minimum, maximum, pas) restent celles du moteur, qui n'est pas modifié.

## Règles

- Un cas invalide fait échouer le chargement avec la liste des écarts, au lieu d'afficher de mauvais libellés.
- Le cas ne change que les mots, jamais les chiffres : le test le vérifie en comparant les valeurs calculées avec et sans le cas.
- Une évolution incompatible du contrat crée `atelier-case/2` ; les cas existants gardent leur version jusqu'à leur migration.
