# Plan de déploiement du pilote

> **Cas fictif.** Le calendrier suit celui des [données du pilote](donnees/README.md) : janvier 2026 sert de mois de référence, le pilote court de février à juillet 2026. Les dates, les équipes et les incidents sont inventés.

**Question :** comment mettre l'outil en service dans la cellule pilote sans fausser la mesure ni mettre les assurés en risque ?

**Réponse :** une bascule le lundi 2 février 2026, en cellule Nord seulement, par étapes et sans reprise du stock. On peut revenir en arrière en une heure, car l'outil enrichit le système existant sans le remplacer. La cellule Sud ne change rien : elle sert de groupe témoin ([indicateurs.md](indicateurs.md)).

## 1. Ce qui est déployé, et où

| Élément | Cellule Nord (pilote) | Cellule Sud (témoin) |
|---|---|---|
| Stories US-01 à US-10, recettées ([recette.md](recette.md)) | Oui | Non |
| Mesures sans outil de l'option E (liste des pièces envoyée dès la déclaration, modèles de courrier, file unique) | Oui, depuis janvier | Oui, depuis janvier |
| Déclaration par téléphone et e-mail | Toujours possible | Inchangée |

L'option E est appliquée **dans les deux cellules** avant le pilote. Ainsi, l'écart mesuré ensuite entre les deux cellules vient de l'outil seul ([recommandation](recommandation.md), étape 2).

## 2. Conditions du go

Vérifiées en comité le mercredi 28 janvier 2026, cinq jours avant la bascule. Une seule condition manquante reporte la bascule d'une semaine.

| Condition | Preuve attendue | Responsable |
|---|---|---|
| Recette prononcée, aucune anomalie bloquante ou majeure ouverte | Procès-verbal de [recette](recette.md) | Business analyst |
| Mesure de référence disponible | KPI-01 et KPI-02 de janvier, dans les deux cellules | Business analyst |
| Plan de réaffectation approuvé, définition de KPI-06 figée | Plan signé par le directeur indemnisation | Directeur indemnisation |
| Plan présenté aux représentants du personnel | Compte rendu de la réunion ([atelier](atelier-gestionnaires.md), section 5) | Directeur indemnisation |
| Données collectées et durées de conservation validées | Avis du DPO | DPO |
| Gestionnaires de la cellule Nord formés | Feuille de présence, 4 sur 4 | Responsable de cellule |
| Retour arrière répété une fois | Compte rendu de la répétition (section 5) | DSI |

## 3. Calendrier

| Quand | Étape | Ce qui change pour qui |
|---|---|---|
| Janvier 2026 | Mois de référence, option E dans les deux cellules | Les deux cellules mesurent, sans outil |
| Semaine du 19 janvier | Formation d'une demi-journée, en deux groupes ; répétition du retour arrière | Gestionnaires de la cellule Nord, DSI |
| Mercredi 28 janvier | Comité de go / no-go | Sponsor, BA, DSI, DPO, responsable de cellule |
| **Lundi 2 février** | **Bascule, étape 1** : les nouveaux dossiers reçus par e-mail et par téléphone sont pré-remplis, contrôlés et relancés dans l'outil | Gestionnaires de la cellule Nord |
| Lundi 9 février | **Étape 2** : déclaration et suivi en ligne ouverts aux assurés de la cellule Nord | Assurés : message dans l'espace client |
| 2 au 13 février | Assistance renforcée (section 4) | Référent, DSI, BA |
| Début mars | Première revue mensuelle ; levée de la réserve AN-04 de la recette | Comité de pilotage |
| Fin juillet | Fin du pilote ; décision de généraliser, prolonger ou arrêter ([recommandation](recommandation.md)) | Directeur indemnisation |

**Pourquoi deux étapes.** L'étape 1 éprouve l'outil sur des dossiers que les gestionnaires connaissent, sans exposer les assurés. La déclaration en ligne n'ouvre qu'une fois le pré-remplissage stable, car une erreur visible de l'assuré coûte plus cher qu'une erreur interne.

**Pas de reprise du stock.** Les dossiers ouverts avant le 2 février se terminent dans l'ancien mode. Reprendre le stock aurait mélangé deux processus dans les mêmes indicateurs, et la mesure n'aurait plus rien comparé.

## 4. Assistance au démarrage

| Dispositif | Pendant | Détail |
|---|---|---|
| Point quotidien de 15 minutes | 2 semaines | Cellule Nord, référent, business analyst ; anomalies du jour, questions, irritants nouveaux |
| Référent dans la cellule | Tout le pilote | G3, formé en premier ; première réponse sur place |
| Correspondant DSI | 2 semaines | Prise en charge d'une anomalie bloquante sous 4 heures ouvrées |
| Registre des anomalies | Tout le pilote | Même échelle de gravité que la [recette](recette.md) : bloquante, majeure, mineure |
| Fiche réflexe d'une page | Tout le pilote | Que faire si le pré-remplissage se trompe, si une relance part à tort, si l'outil est indisponible |

### Bilan des deux premières semaines (fictif)

| Constat | Gravité | Suite |
|---|---|---|
| Trois pré-remplissages avec une date au format américain, venus d'e-mails transférés | Majeure | Corrigé le 4 février ; les trois dossiers ont été repérés au contrôle (US-03), aucune décision n'est fausse |
| Assurés surpris par une relance le samedi | Mineure | Envoi décalé au jour ouvré suivant, conforme aux délais en jours ouvrés de RG-03 |
| Gestionnaires qui ressaisissaient par habitude au lieu de contrôler | — | Rappel en point quotidien, démonstration du référent ; disparu en semaine 2 |

Aucun déclencheur de retour arrière n'a été atteint.

## 5. Retour arrière

L'outil enrichit le système de gestion existant (périmètre du [cadrage](cadrage.md)) : chaque fonction se désactive indépendamment, et les dossiers restent dans le système existant.

| Déclencheur | Décision | Délai |
|---|---|---|
| Une règle de maîtrise contournée : contrôle de saisie (RG-04), seuil (RG-02), relecture des notifications (RG-05), aiguillage (RG-06) | Désactivation immédiate de la fonction en cause, sans attendre de comité | Dans l'heure |
| Une anomalie bloquante non corrigée sous 2 jours ouvrés | Directeur indemnisation, sur avis de la DSI | Dans la journée |
| KPI-07 au-dessus de 25 % deux semaines de suite : les corrections du pré-remplissage coûtent plus que la saisie | Désactivation du pré-remplissage, le reste continue | Revue suivante |

**Procédure** (répétée en janvier) :
1. La DSI désactive la fonction : formulaire en ligne remplacé par un message renvoyant vers le téléphone, saisie manuelle rétablie.
2. Les dossiers en cours restent dans le système et se terminent dans l'ancien mode.
3. Le business analyst note la période désactivée : les indicateurs de ces jours sont exclus de la comparaison, pour ne pas mélanger deux processus.

## 6. Communication

Reprend le plan de [conduite du changement](recommandation.md#conduite-du-changement), daté.

| Quand | Public | Message | Moyen |
|---|---|---|---|
| Mi-janvier | Représentants du personnel | Le gain sert à la réaffectation, pas à la suppression de postes | Présentation du plan de réaffectation |
| Semaine du 19 janvier | Cellule Nord | Ce qui change, ce qui ne change pas : leur contrôle reste obligatoire | Formation, fiche réflexe |
| 2 février | Cellule Sud | Rien ne change pour vous ; votre activité sert de point de comparaison | Message du responsable de cellule |
| 9 février | Assurés de la cellule Nord | Déclaration et suivi en ligne ; le téléphone reste possible | Espace client, accusé de réception |
| Chaque mois | Comité de pilotage | Indicateurs du mois, écart avec la cellule Sud | [Tableau de bord](donnees/README.md) |

## 7. Risques du déploiement

| Risque | Effet | Parade |
|---|---|---|
| La cellule Sud adopte d'elle-même des pratiques de la cellule Nord | L'écart mesuré se réduit, et l'effet de l'outil est sous-estimé | Pratiques de l'option E figées dans les deux cellules ; échanges entre cellules signalés au BA |
| Pic saisonnier pendant le pilote | Les délais montent dans les deux cellules | La comparaison porte sur l'écart d'évolution entre cellules, pas sur la seule cellule Nord |
| Le référent part en congé pendant l'assistance renforcée | Les questions remontent directement à la DSI | Second référent désigné pour les 2 premières semaines |
| L'assuré déclare en double, en ligne et par téléphone | Deux dossiers pour un sinistre | Doublon repéré au contrôle de la saisie pré-remplie (US-03), fermé par le gestionnaire ; nombre suivi en revue mensuelle |
