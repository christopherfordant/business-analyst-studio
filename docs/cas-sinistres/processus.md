# Processus AS-IS et TO-BE

> **Cas fictif.** Les durées sont des hypothèses de cadrage, à chronométrer pendant le pilote.

Les deux schémas suivent la norme BPMN 2.0. Les fichiers source [as-is.bpmn](bpmn/as-is.bpmn) et [to-be.bpmn](bpmn/to-be.bpmn) s'ouvrent dans tout outil BPMN (par exemple bpmn.io) ; ils sont générés par [tools/bpmn_build.py](../../tools/bpmn_build.py) et validés par un analyseur BPMN (aucun avertissement, chaque étape a une entrée et une sortie).

## AS-IS : aujourd'hui

![Processus AS-IS](bpmn/as-is.png)

| Étape | Acteur | Durée | Irritant |
|---|---|---|---|
| Saisir la déclaration reçue par téléphone ou e-mail | Gestionnaire | 6 min | I-1 ressaisie |
| Vérifier la complétude des pièces | Gestionnaire | 8 min | I-2 pièces manquantes découvertes tard |
| Relancer l'assuré par e-mail (si incomplet) | Gestionnaire | variable | I-2 allers-retours |
| Instruire : garanties, franchise, montant | Gestionnaire | 10 min | — |
| Valider (si montant au-dessus du seuil) | Responsable de délégation | variable | — |
| Décider : accord ou refus | Gestionnaire | 3 min | — |
| Informer l'assuré par courrier ou e-mail | Gestionnaire | 3 min | I-4 rédaction manuelle |
| **Total du temps gestionnaire** | | **30 min** | |

Relu avec les gestionnaires ([compte rendu d'atelier](atelier-gestionnaires.md)) : les 6 minutes de saisie sont réalistes pour un e-mail mais sous-estimées pour un appel ; la moyenne est gardée comme hypothèse et chronométrée séparément pour les deux canaux.

## TO-BE : cible

![Processus TO-BE](bpmn/to-be.png)

| Étape | Acteur | Durée | Changement |
|---|---|---|---|
| Déclarer en ligne avec les pièces | Assuré | — | Nouveau canal ; téléphone et e-mail restent possibles |
| Pré-remplir le dossier depuis la déclaration | Outil | — | Supprime la ressaisie (I-1) |
| Contrôler la saisie pré-remplie | Gestionnaire | 4 min | Contrôle au lieu de saisie : −2 min |
| Contrôle automatique de complétude, relance automatique | Outil | — | Pièces manquantes détectées dès le dépôt (I-2) |
| Vérifier les alertes de complétude | Gestionnaire | 5 min | Vérification ciblée : −3 min |
| Instruire : garanties, franchise, montant | Gestionnaire | 10 min | Inchangé : le cœur du métier reste humain |
| Valider (si montant au-dessus du seuil) | Responsable de délégation | variable | Inchangé |
| Décider : accord ou refus | Gestionnaire | 3 min | Inchangé |
| Relire la notification générée | Gestionnaire | 2 min | Modèle de courrier pré-rempli : −1 min (I-4) |
| Notifier l'assuré (e-mail et espace client) | Outil | — | Suivi visible par l'assuré (I-3) |
| **Total du temps gestionnaire** | | **24 min** | **−6 min par dossier** |

Ces 6 minutes, multipliées par 100 dossiers, donnent les **10 heures par mois** de capacité libérée affichées par le simulateur.

## Règles de gestion

| Réf. | Règle | Nature |
|---|---|---|
| RG-01 | Pièces obligatoires par type de sinistre : dégât des eaux → constat amiable ou attestation, photos, facture de réparation ou devis ; bris de glace → photos, facture ou devis. | Fictive, à valider avec le métier |
| RG-02 | Au-dessus du seuil de délégation du gestionnaire (fixé à 1 500 € dans le cas), le règlement est validé par le responsable de délégation. | Seuil fictif |
| RG-03 | Une pièce manquante déclenche une relance automatique listant les pièces attendues, puis une seconde relance sans réponse ; au-delà, le dossier est signalé au gestionnaire. Les délais de relance se comptent en jours ouvrés ([atelier](atelier-gestionnaires.md), action A-2) ; leurs valeurs sont fixées par le métier. | Délais non inventés |
| RG-04 | Toute donnée pré-remplie est contrôlée par un gestionnaire avant instruction. | Règle de maîtrise |
| RG-05 | Aucune notification n'est envoyée sans relecture du gestionnaire ; un refus est toujours motivé. | Règle de maîtrise |
| RG-06 | Un signal de fraude ou un dommage corporel fait sortir le dossier du circuit simple vers le circuit existant. | Règle d'aiguillage |

## Exceptions

| Exception | Traitement |
|---|---|
| Déclaration par téléphone ou e-mail | Le gestionnaire crée le dossier ; le reste du processus TO-BE s'applique |
| Pièce illisible | Traitée comme une pièce manquante (RG-03) |
| Désaccord de l'assuré sur la décision | Réclamation, processus existant inchangé |
| Panne de l'outil | Retour temporaire au processus AS-IS ; aucun dossier perdu |
