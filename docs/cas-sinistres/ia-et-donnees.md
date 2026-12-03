# Cadrer l'IA dans le processus

> **Cas fictif.** Aucun modèle n'est entraîné dans ce projet. Les volumes, les taux et les seuils ci-dessous sont inventés pour montrer comment un business analyst cadre une brique d'IA avant qu'on la développe.

## Principe

Une brique d'IA n'entre dans le processus TO-BE que si elle répond à trois questions :

1. **Quel irritant traite-t-elle ?** Sinon, elle ne sert pas le cas.
2. **Comment mesure-t-on qu'elle marche ?** Une métrique, un jeu de test, un seuil d'acceptation fixés **avant** le développement.
3. **Qui décide ?** L'IA propose ; un gestionnaire contrôle, et aucune décision défavorable à l'assuré n'est prise sans intervention humaine.

## Chaque étape avec la technique la plus simple qui suffit

| Étape du TO-BE | Technique | Pourquoi celle-ci |
|---|---|---|
| Contrôle de complétude (US-04) | **Règles** : liste des pièces par type de sinistre (RG-01) | La règle est connue et stable ; un modèle appris n'apporterait que de l'incertitude |
| Relance automatique (US-05) | **Règles** et modèles de message | Même raison |
| Pré-remplissage (US-02) | **Extraction de documents** (lecture de formulaires et de pièces) | Les déclarations sont du texte libre et des pièces scannées : une règle ne suffit pas |
| Signal de fraude (US-06) | **Classification supervisée**, plus tard | Utile seulement avec un historique de fraudes avérées, absent au démarrage |
| Aide à l'instruction | **Recherche documentaire augmentée (RAG)** sur les conditions générales, plus tard | Les gestionnaires cherchent dans de longs documents qui changent à chaque version de contrat |

Le pilote ne contient qu'une brique d'IA, l'extraction. Les deux autres sont des options de phase 2, à décider sur des mesures.

## Brique 1 : extraction pour le pré-remplissage (pilote)

| Élément | Cadrage |
|---|---|
| Entrée | Déclaration en ligne : texte libre et pièces jointes |
| Sortie | Champs du dossier : contrat, date, type de sinistre, description, liste des pièces |
| Jeu de test | 200 déclarations passées, champs saisis par un gestionnaire servant de référence (constitué avant le développement, jamais utilisé pour régler l'outil) |
| Métrique | Exactitude par champ ; taux de dossiers avec au moins une correction (KPI-07) |
| Seuil d'acceptation | ≥ 95 % de champs exacts sur le jeu de test ; KPI-07 ≤ 10 % pendant le pilote (fictifs) |
| Contrôle humain | Contrôle obligatoire avant instruction (RG-04, US-03) |
| Si le seuil n'est pas atteint | Le gestionnaire saisit comme aujourd'hui ; le reste du TO-BE garde son gain |

## Brique 2 : signal de fraude (phase 2, conditionnelle)

Le piège classique est l'**exactitude** (accuracy). Exemple fictif sur 1 000 dossiers, dont 20 frauduleux :

| Modèle | Alertes | Fraudes détectées | Exactitude | Précision des alertes | Fraudes détectées sur le total (rappel) |
|---|---|---|---|---|---|
| « Jamais de fraude » | 0 | 0 | 98 % | — | 0 % |
| Modèle candidat | 50 | 15 | 96 % | 30 % | 75 % |

Le modèle inutile a la meilleure exactitude. On juge donc un modèle de fraude sur deux chiffres : la **précision** (combien d'alertes sont fondées, donc le temps perdu par les gestionnaires) et le **rappel** (combien de fraudes sont repérées). Les seuils se fixent avec le métier selon le coût d'une fausse alerte et celui d'une fraude manquée.

Règles de cadrage :

- **Pas de fuite d'information** : n'utiliser que des données disponibles au moment de la déclaration, jamais le résultat d'une enquête postérieure.
- **Valider sur une période plus récente** que celle de l'apprentissage, pour vérifier que le modèle tient dans le temps.
- **Comparer à une référence simple** : les critères d'alerte actuels des gestionnaires. Sans gain net sur cette référence, on garde les règles.
- **Une alerte aiguille, elle ne décide pas** (RG-06) : le dossier part vers le circuit spécialisé, qui instruit.

## Brique 3 : assistant de recherche dans les conditions générales (phase 2)

| Élément | Cadrage |
|---|---|
| Question type | « Ce dégât est-il couvert par le contrat de l'assuré ? » |
| Fonctionnement | Recherche des passages pertinents dans les conditions générales, puis réponse rédigée à partir de ces seuls passages, avec citation |
| Règle critique | Filtrer par **version du contrat de l'assuré** : une réponse juste sur une autre version est une réponse fausse |
| Jeu de test | 50 questions de gestionnaires avec la réponse et le passage attendus |
| Métriques | Passage attendu retrouvé dans les 5 premiers résultats ; aucune affirmation sans source (fidélité aux sources) ; temps de réponse |
| Mise à jour | Une nouvelle version des conditions est indexée ; le modèle de langage n'est pas réentraîné |
| Contrôle humain | L'assistant cite, le gestionnaire décide |

## Conformité

L'usage des données personnelles et la place de la décision humaine sont à valider avec le DPO et la conformité, au regard du RGPD et du règlement européen sur l'IA. Le cas retient un principe simple : **aucune décision défavorable à l'assuré n'est prise par un traitement automatisé seul.** C'est un critère éliminatoire dans la comparaison des options de [recommandation.md](recommandation.md). Il découle de l'article 22 du RGPD, qui encadre les décisions fondées exclusivement sur un traitement automatisé et produisant des effets juridiques ou significatifs pour la personne ([CNIL, *Profilage et décision entièrement automatisée*](https://www.cnil.fr/fr/profilage-et-decision-entierement-automatisee)) : un refus d'indemnisation en est un.
