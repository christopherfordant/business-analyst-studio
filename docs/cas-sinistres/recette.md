# Recette du pilote

> **Cas fictif.** Les campagnes, les anomalies et les décisions ci-dessous sont inventées pour montrer comment un business analyst prépare et conduit une recette. Elles s'appuient sur les user stories ([user-stories.md](user-stories.md)) et les règles de gestion ([processus.md](processus.md)) du cas.

**Question :** les stories livrées sont-elles assez fiables pour lancer le pilote ?

**Réponse :** oui, avec une réserve. Après deux campagnes, les 31 cas de test passent, sauf une anomalie mineure qui a un contournement et une date de correction. La campagne 1 a trouvé deux défauts majeurs : le seuil de délégation appliqué à 1 500,00 € et une relance qui listait toutes les pièces. Elle a aussi révélé un manque de la spécification sur les dommages corporels. Le directeur indemnisation a prononcé le « go » (étape 5 de la [recommandation](recommandation.md)).

## 1. Périmètre

| Dans la recette | Hors de la recette |
|---|---|
| Les 27 critères d'acceptation des 10 user stories, un cas de test par critère | Performance et charge du logiciel (DSI, avant la recette métier) |
| 4 cas transverses : circuit existant, traçabilité, données personnelles, accessibilité | Tests unitaires et d'intégration (équipe de développement) |
| Les règles RG-01 à RG-06, valeurs limites comprises | Circuit spécialisé de la fraude (inchangé) |

Au moment du go, une story « M » (US-01 à US-07, US-10) ne peut porter aucune anomalie bloquante ou majeure ; une anomalie mineure est admise si elle a un contournement et une date de correction. Les stories « S » (US-08, US-09) suivent la même règle, mais leur échec retarderait seulement la story, pas le pilote.

## 2. Organisation

R : réalise · A : approuve · C : consulté · I : informé. Mêmes rôles que le RACI du [cadrage](cadrage.md).

| Activité | Business analyst | Directeur indemnisation | Gestionnaires pilotes | Responsable délégation | DSI | DPO |
|---|---|---|---|---|---|---|
| Écrire le cahier de recette | R | A | C | C | C | C |
| Préparer les jeux de données | R | I | C | I | C | A |
| Exécuter les cas de test | C | I | R | R (US-07) | I | C (CT-T3) |
| Qualifier les anomalies | R | I | C | C | C | I |
| Corriger | I | I | I | I | R | I |
| Prononcer le go / no-go | C | A | C | C | C | C |

Le business analyst ne teste pas à la place des utilisateurs : il prépare, observe, qualifie les anomalies et tient le procès-verbal. Les gestionnaires exécutent, car ce sont eux qui vivront avec l'outil.

## 3. Jeux de données

Douze dossiers fictifs, construits pour toucher chaque règle et chaque valeur limite. Aucune donnée réelle d'assuré n'est utilisée ; le DPO a validé leur composition avant la campagne.

| Jeu | Contenu | Sert à tester |
|---|---|---|
| JD-01 | Dégât des eaux complet (constat, photos, devis) | Parcours nominal, US-01, US-04 |
| JD-02 | Dégât des eaux sans constat ni attestation | Pièce manquante, relances (US-04, US-05) |
| JD-03 | Déclaration sans date de sinistre | Refus d'envoi (US-01) |
| JD-04 | Numéro de contrat introuvable | Dossier « à rapprocher » (US-02) |
| JD-05 | Dossier avec un champ pré-rempli erroné | Contrôle et historique (US-03) |
| JD-06 | Photo illisible | Pièce rejetée = manquante (US-04) |
| JD-07 | Description mentionnant une blessure | Aiguillage (US-06) |
| JD-08 | Signal de fraude levé par le gestionnaire | Aiguillage (US-06) |
| JD-09 | Montant de 1 500,00 € | Seuil, valeur limite basse (US-07) |
| JD-10 | Montant de 1 500,01 € | Seuil, valeur limite haute (US-07) |
| JD-11 | Décision de refus | Motif obligatoire (US-08) |
| JD-12 | Mois de pilote simulé, tiré des [données du pilote](donnees/README.md) | Indicateurs (US-10) |

## 4. Cahier de recette

Un cas de test (CT) par critère d'acceptation : CT-05.2 teste le deuxième critère de l'US-05. Le résultat attendu reprend le « Alors » du critère.

| CT | Jeu | Action | Résultat attendu | C1 | C2 |
|---|---|---|---|---|---|
| CT-01.1 | JD-01 | Choisir « dégât des eaux » | Liste des pièces attendues affichée (RG-01) | OK | OK |
| CT-01.2 | JD-03 | Valider sans date | Envoi refusé, champ signalé par un texte | OK | OK |
| CT-01.3 | JD-01 | Envoyer | Numéro de dossier et accusé de réception par e-mail | OK | OK |
| CT-02.1 | JD-01 | Laisser le dossier se créer | Contrat, date, type, description et pièces repris sans saisie | OK | OK |
| CT-02.2 | JD-04 | Laisser le dossier se créer | Dossier « à rapprocher », hors de la file d'instruction | OK | OK |
| CT-03.1 | JD-05 | Ouvrir le dossier | Champs repris distingués des champs saisis | OK | OK |
| CT-03.2 | JD-05 | Instruire sans contrôler | Instruction bloquée, message « Saisie à contrôler » | OK | OK |
| CT-03.3 | JD-05 | Corriger un champ | Correction historisée : valeur initiale, nouvelle, auteur, date | KO (AN-04) | KO (AN-04) |
| CT-04.1 | JD-02 | Lancer le contrôle | « Incomplet », pièce manquante nommée | OK | OK |
| CT-04.2 | JD-01 | Lancer le contrôle | « Complet », dossier dans la file d'instruction | OK | OK |
| CT-04.3 | JD-06 | Rejeter la photo | Photo traitée comme manquante | OK | OK |
| CT-05.1 | JD-02 | Terminer le contrôle | Message listant **uniquement** les pièces manquantes | KO (AN-03) | OK |
| CT-05.2 | JD-02 | Laisser expirer le délai | Seconde relance envoyée | OK | OK |
| CT-05.3 | JD-02 | Laisser expirer le second délai | Signalement au gestionnaire, pas de troisième relance | OK | OK |
| CT-06.1 | JD-07 | Laisser le dossier se créer | Orienté vers le circuit existant, jamais relancé | KO (AN-02) | OK |
| CT-06.2 | JD-08 | Enregistrer le signal | Sortie du circuit simple, motif historisé | OK | OK |
| CT-07.1 | JD-10 | Proposer la décision | Attente de validation du responsable | OK | OK |
| CT-07.2 | JD-09 | Proposer la décision | **Aucune** validation demandée | KO (AN-01) | OK |
| CT-07.3 | JD-10 | Refuser en tant que responsable | Retour au gestionnaire, commentaire obligatoire | OK | OK |
| CT-08.1 | JD-01 | Générer la notification d'accord | Montant, franchise et délai de paiement repris | OK | OK |
| CT-08.2 | JD-11 | Envoyer sans motif | Envoi impossible | OK | OK |
| CT-08.3 | JD-01 | Envoyer sans relecture | Notification non envoyée | OK | OK |
| CT-09.1 | JD-02 | Consulter l'espace assuré | Étape et date du dernier changement | OK | OK |
| CT-09.2 | JD-02 | Consulter un dossier incomplet | Pièces manquantes visibles, dépôt possible | OK | OK |
| CT-10.1 | JD-12 | Clôturer le mois | Temps moyen par dossier comparé à la référence | OK | OK |
| CT-10.2 | JD-12 | Clôturer le mois | Taux de concrétisation calculé selon [indicateurs.md](indicateurs.md) | Bloqué | OK |
| CT-10.3 | JD-12 | Consulter le tableau de bord, taux à 30 % | Alerte « le pilote coûte plus qu'il ne rapporte » | OK | OK |
| CT-T1 | JD-01, JD-07 | Traiter un dossier complexe dans le circuit existant | Aucun changement de comportement (non-régression) | OK | OK |
| CT-T2 | JD-05, JD-08 | Relire l'historique d'un dossier | Chaque décision et chaque correction ont un auteur et une date | OK | OK |
| CT-T3 | Tous | Revue avec le DPO | Seules les données du dictionnaire sont collectées ; durées de conservation appliquées | OK | OK |
| CT-T4 | JD-01, JD-02 | Déclarer au clavier seul, lecteur d'écran actif | Formulaire utilisable, erreurs annoncées | OK | OK |

**Bilan.** Campagne 1 : 31 cas, 26 OK, 4 KO, 1 bloqué. Campagne 2 : 30 OK, 1 KO mineur avec contournement.

## 5. Anomalies

Gravité : **bloquante** (le parcours s'arrête ou une règle de maîtrise est contournée), **majeure** (résultat faux sans contournement), **mineure** (contournement possible).

| N° | CT | Constat | Gravité | Analyse | Suite |
|---|---|---|---|---|---|
| AN-01 | CT-07.2 | Un montant de 1 500,00 € demande la validation du responsable | Majeure | Le seuil était codé « supérieur ou égal ». RG-02 dit « au-dessus » : la valeur limite en a fait la preuve | Corrigée, retestée en C2 avec JD-09 et JD-10 |
| AN-02 | CT-06.1 | « Blessure » écrit dans la description ne fait pas sortir le dossier du circuit simple | Bloquante | **Ce n'est pas un défaut de développement** : rien dans la spécification ne disait comment détecter un dommage corporel dans un texte libre. Lire le texte demanderait de l'IA, que [ia-et-donnees.md](ia-et-donnees.md) n'a pas prévue à cette étape | Arbitrage avec le responsable de cellule : question obligatoire « Y a-t-il une personne blessée ? » dans le formulaire. US-01 complétée, retestée en C2 |
| AN-03 | CT-05.1 | La relance liste toutes les pièces attendues, pas seulement les manquantes | Majeure | Le message reprenait la liste RG-01 complète | Corrigée, retestée en C2 |
| AN-04 | CT-03.3 | L'historique enregistre l'heure en UTC, pas en heure locale | Mineure | Auteur et valeurs corrects ; l'écart d'heure peut tromper lors d'un contrôle | Acceptée avec réserve : l'heure est affichée « UTC » en attendant. Correction prévue avant la fin du premier mois de pilote |
| — | CT-10.2 | Bloqué en C1 : pas encore de mois de pilote pour calculer le taux | — | Dépendance de données, pas un défaut | JD-12 (mois simulé) construit pour C2 |

AN-02 est l'anomalie la plus utile de la recette : un critère d'acceptation trop vague a laissé passer un risque que la règle RG-06 voulait justement écarter. La leçon est inscrite dans la définition de « prêt » des prochaines stories : toute règle d'aiguillage doit dire **sur quelle donnée** elle se déclenche.

## 6. Critères de sortie et décision

| Critère | Seuil | Résultat C2 |
|---|---|---|
| Cas des stories « M » | Tous OK, sauf anomalie mineure avec contournement | 21 sur 22 OK ; le 22ᵉ (CT-03.3) porte AN-04, mineure |
| Anomalies bloquantes ou majeures ouvertes | 0 | 0 |
| Anomalies mineures ouvertes | Contournement et date de correction connus | 1 (AN-04), contournement et date de correction connus |
| Cas transverses | 100 % OK | 100 % (4 sur 4) |
| Mesure de référence de KPI-01 et KPI-02 | Disponible avant le go | Disponible (30 dossiers chronométrés, [recommandation](recommandation.md), étape 1) |

**Procès-verbal.** Recette prononcée **avec une réserve** (AN-04). Go pour le pilote donné par le directeur indemnisation, après avis des gestionnaires pilotes, du responsable de délégation, de la DSI et du DPO. La réserve sera levée à la revue du premier mois.
