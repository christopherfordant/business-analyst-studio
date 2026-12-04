# Compte rendu de l'atelier avec les gestionnaires

> **Cas fictif.** L'atelier, les participants et leurs propos sont inventés pour montrer comment un business analyst prépare, anime et restitue un atelier. Les participants sont désignés par leur rôle.

| | |
|---|---|
| **Objet** | Vérifier les irritants et les causes racines du [cadrage](cadrage.md), puis recueillir les exigences des gestionnaires sur le futur parcours |
| **Date et durée** | Novembre 2025, 2 h, cellule Nord |
| **Animation** | Business analyst |
| **Participants** | 4 gestionnaires de la cellule Nord (G1 à G4), responsable de la cellule, référent DSI |
| **Excusé** | Responsable de délégation (consulté ensuite sur le seuil, voir action A-4) |
| **Statut** | Validé : diffusé le surlendemain, une correction reçue (G3), version corrigée acceptée par tous |

## En bref

- **Quatre causes racines sur cinq confirmées**, une nuancée : pour les pièces manquantes, les gestionnaires ajoutent les pièces illisibles, qu'ils comptent aujourd'hui comme reçues.
- **Trois exigences des gestionnaires** sont devenues des critères d'acceptation : distinguer les champs pré-remplis, s'arrêter à deux relances, ne jamais envoyer de notification sans relecture.
- **Un désaccord** : décider automatiquement les petits bris de glace. Il est arbitré par le directeur indemnisation, et la décision automatique reste écartée.
- **Une inquiétude** sur l'emploi, traitée par le plan de réaffectation et sa présentation aux représentants du personnel.

## Déroulé

| Temps | Séquence | Technique |
|---|---|---|
| 15 min | Objectifs, règles, ce qui ne sera pas décidé ici | Cadre posé à l'oral, rappelé sur le tableau |
| 35 min | Relecture du processus AS-IS, étape par étape | Schéma BPMN imprimé en grand, annotations au feutre |
| 30 min | Irritants et causes racines | « 5 pourquoi » sur chaque irritant, votes à points sur la gêne ressentie |
| 30 min | Exigences sur le parcours cible | Maquettes papier des trois écrans clés (dossier, alertes, notification) |
| 10 min | Relecture des décisions et des actions | Lecture à voix haute, accord explicite de chaque participant |

## 1. Processus AS-IS

Le schéma est validé avec deux précisions (la première est reportée dans [processus.md](processus.md)) :

- les 6 minutes de saisie sont jugées réalistes pour un e-mail, mais sous-estimées pour un appel (« on reformule tout ») ; la moyenne de 6 minutes est gardée comme hypothèse, à **chronométrer** (action A-1) ;
- la relance n'a pas de durée fixe, car elle dépend de la réponse de l'assuré : l'étape reste « variable ».

## 2. Irritants et causes racines

| Irritant | Hypothèse du cadrage | Ce que dit l'atelier | Statut |
|---|---|---|---|
| I-1 Ressaisie | Aucun canal de déclaration structuré | Confirmé : « la moitié de l'e-mail, c'est de la politesse, l'autre moitié il manque la date » | Confirmée |
| I-2 Pièces manquantes tard | Liste des pièces attendues communiquée trop tard | Confirmé, et une cause de plus : une photo floue est comptée comme reçue, puis découverte à l'instruction | **Nuancée** |
| I-3 Pas de suivi pour l'assuré | État visible seulement en interne | Confirmé : la cellule estime « un appel sur deux » pour savoir où en est le dossier | Confirmée, chiffre à mesurer (KPI-04) |
| I-4 Courrier rédigé à la main | Pas de modèles partagés | Confirmé : chacun garde ses propres modèles dans un fichier personnel | Confirmée |
| I-5 Gains jamais mesurés | Pas d'indicateur de réaffectation | Confirmé par le responsable de cellule, rappel d'un ancien projet de numérisation « dont personne n'a vu la différence » | Confirmée |

Vote à points des 4 gestionnaires et du responsable de cellule (3 points chacun, 15 en tout) : I-2 obtient 7 points, I-1 4, I-3 3 et I-4 1. La complétude est donc la priorité ressentie, ce qui conforte l'ordre des stories US-04 et US-05.

## 3. Exigences recueillies

| Ce que disent les gestionnaires | Pourquoi | Devenu |
|---|---|---|
| « Je veux voir ce que l'outil a rempli et ce que j'ai tapé » | Ils ne font pas encore confiance au pré-remplissage | [US-03](user-stories.md), premier critère ; indicateur KPI-07 pour suivre cette confiance |
| « Une photo illisible, c'est une pièce manquante » | Nuance de la cause I-2 | [US-04](user-stories.md), troisième critère ; exception de [processus.md](processus.md) |
| « Pas plus de deux relances, après c'est à nous d'appeler » | Les assurés relancés trois fois se plaignent | [US-05](user-stories.md), troisième critère |
| « Rien ne part sans que je l'aie relu » | Le gestionnaire signe la décision | Règle RG-05, [US-08](user-stories.md) |
| « Que le délai de relance tienne compte des week-ends » | Un délai en jours calendaires pénalise l'assuré | Délais de RG-03 exprimés en jours ouvrés (action A-2) |

## 4. Désaccord et arbitrage

**G2 propose** de décider automatiquement les bris de glace de moins de 300 €, « qu'on accorde à chaque fois ». G1 et G4 sont d'accord, G3 s'y oppose : « même petit, un refus doit être expliqué par quelqu'un ».

**Ce que fait l'animateur :** il note la proposition sans la trancher, car elle sort du mandat de l'atelier, puis la soumet au directeur indemnisation avec les éléments connus.

**Arbitrage du directeur, la semaine suivante :** la décision automatique est écartée pour le pilote. Une décision défavorable prise par un traitement automatisé seul est exclue par le critère éliminatoire E1 (article 22 du RGPD, voir [ia-et-donnees.md](ia-et-donnees.md)) : c'est l'option D de la [recommandation](recommandation.md). La proposition est conservée pour la revue de fin de pilote, sous la seule forme compatible avec E1 : un accord automatique, jamais un refus.

## 5. Inquiétude exprimée

G4 : « Si on gagne six minutes par dossier, on va finir par nous dire qu'on est trop nombreux. »

Réponse donnée en séance par le responsable de cellule : le gain sert à la réaffectation, et le plan de réaffectation sera présenté aux représentants du personnel **avant** le pilote. Le point est ajouté au plan de [conduite du changement](recommandation.md#conduite-du-changement) et au [plan de déploiement](deploiement.md) (critère de go).

## 6. Actions

| N° | Action | Responsable | Échéance | Suite |
|---|---|---|---|---|
| A-1 | Chronométrer 30 dossiers réels, appels et e-mails séparés | Business analyst | Avant le pilote | Mesure de référence de janvier 2026 ([indicateurs.md](indicateurs.md)) |
| A-2 | Fixer les deux délais de relance, en jours ouvrés | Responsable de cellule | 2 semaines | Reporté dans RG-03 |
| A-3 | Rassembler les modèles de courrier personnels, en tirer un modèle commun | G3, avec le business analyst | 3 semaines | Base des notifications de l'US-08 |
| A-4 | Confirmer que le seuil de délégation ne change pas | Responsable de délégation | 1 semaine | Confirmé : 1 500 €, règle RG-02 |
| A-5 | Soumettre la proposition « bris de glace » au directeur indemnisation | Business analyst | 1 semaine | Arbitrée (section 4) |
| A-6 | Désigner un référent de la cellule pour le pilote | Responsable de cellule | Avant la recette | G3, référent pendant la [recette](recette.md) et le [déploiement](deploiement.md) |

## Ce que l'atelier a changé

Sans l'atelier, la spécification aurait manqué deux critères d'acceptation : la pièce illisible et la limite de deux relances. Elle aurait aussi gardé des délais de relance en jours calendaires. Et l'inquiétude sur l'emploi serait apparue pendant le pilote plutôt qu'avant, au moment où elle pouvait encore être traitée.
