# Cadrage : repenser le traitement des sinistres simples

> **Cas fictif.** L'entreprise, les volumes, les durées et les coûts sont inventés pour illustrer la démarche. Chaque chiffre porte sa nature dans le tableau des hypothèses.

## 1. Contexte

Un assureur dommages fictif veut réduire le délai de traitement des sinistres habitation **simples** : dégât des eaux ou bris de glace, sans dommage corporel, sous le seuil de délégation du gestionnaire. Les déclarations arrivent surtout par téléphone et par e-mail ; le gestionnaire ressaisit tout, vérifie les pièces à la main et relance l'assuré par e-mail quand un justificatif manque.

Le cas porte sur un **portefeuille pilote** de 100 dossiers par mois, soit l'activité d'une petite cellule, et non sur tout l'assureur. Ce choix est volontaire : on valide la démarche et les hypothèses à petite échelle avant de les extrapoler (voir § 6).

## 2. Problème

> Les gestionnaires passent une part importante de leur temps à **saisir et à compléter** des dossiers plutôt qu'à les **instruire**, et l'assuré attend sans savoir où en est son dossier.

Irritants observés (fictifs, issus d'entretiens imaginés pour le cas) :

| # | Irritant | Qui le subit | Conséquence | Cause racine (hypothèse à vérifier en atelier) |
|---|---|---|---|---|
| I-1 | Ressaisie de la déclaration reçue par e-mail ou téléphone | Gestionnaire | 6 min par dossier sans valeur ajoutée, erreurs de saisie | Aucun canal de déclaration structuré : l'information arrive en texte libre |
| I-2 | Pièces manquantes découvertes tard, relances manuelles | Gestionnaire, assuré | Allers-retours, dossier bloqué plusieurs jours | La liste des pièces attendues n'est communiquée qu'après le premier examen du dossier |
| I-3 | Aucun suivi visible pour l'assuré | Assuré | Appels de relance, insatisfaction | L'état du dossier n'existe que dans l'outil interne |
| I-4 | Courrier de décision rédigé à la main | Gestionnaire | Temps perdu, formulations hétérogènes | Pas de modèles de courrier partagés |
| I-5 | Le temps gagné par d'anciens projets n'a jamais été mesuré | Direction | Doute sur la valeur réelle des projets d'outillage | Aucun indicateur de réaffectation défini avant les projets |

Les causes racines ont été vérifiées avec les gestionnaires : quatre confirmées, une nuancée ([compte rendu d'atelier](atelier-gestionnaires.md)).

L'irritant I-5 explique la prudence de la recommandation : un gain de temps n'a de valeur que s'il est **réaffecté**.

### Le problème formulé

| Élément | Pour ce cas |
|---|---|
| Situation de départ | 30 min de temps gestionnaire par dossier, délai et suivi subis par l'assuré |
| Objectif | Réduire le délai et le temps de saisie sans dégrader la qualité des décisions |
| Leviers | Déclaration en ligne, pré-remplissage, complétude et relances automatiques, notification pré-rédigée |
| Contraintes | Décision humaine, seuil de délégation, RGPD, système de gestion existant, budget de pilote |
| Mesure du résultat | Indicateurs de [indicateurs.md](indicateurs.md), dont le taux de concrétisation qui transforme le temps libéré en valeur |

## 3. Périmètre

| Dans le périmètre | Hors périmètre |
|---|---|
| Sinistres habitation simples, sous seuil de délégation | Dommages corporels, sinistres complexes avec expertise |
| Déclaration, complétude, instruction, décision, information | Indemnisation et paiement (processus comptable inchangé) |
| Cellule pilote de 100 dossiers par mois | Déploiement à tout le réseau (décision ultérieure) |
| Outil de gestion existant, enrichi | Remplacement du système de gestion |
| Suspicion de fraude : détection du signal | Instruction de la fraude (circuit spécialisé existant) |

## 4. Parties prenantes

| Partie prenante | Attente principale | Influence | Intérêt |
|---|---|---|---|
| Assuré | Être indemnisé vite et savoir où en est son dossier | Faible | Fort |
| Gestionnaire sinistres | Moins de saisie et de relances, plus d'instruction | Moyenne | Fort |
| Responsable de délégation | Garder la maîtrise des montants élevés | Moyenne | Moyen |
| Directeur indemnisation (sponsor) | Délai réduit sans hausse des coûts | Forte | Fort |
| Contrôle de gestion | Gains chiffrés et vérifiables | Forte | Moyen |
| DSI | Intégration sans casser le système existant | Forte | Moyen |
| Délégué à la protection des données (DPO) | Données personnelles minimisées et tracées | Forte | Moyen |
| Représentants du personnel | Pas de réduction d'effectif déguisée | Moyenne | Fort |

### RACI des activités du projet

R : réalise · A : approuve · C : consulté · I : informé.

| Activité | Business analyst | Directeur indemnisation | Gestionnaires | Responsable délégation | DSI | Contrôle de gestion | DPO |
|---|---|---|---|---|---|---|---|
| Cartographier l'AS-IS | R | A | C | C | I | I | I |
| Définir le TO-BE et les règles | R | A | C | C | C | I | C |
| Rédiger les user stories | R | A | C | C | C | I | C |
| Chiffrer les hypothèses | R | A | C | I | C | C | I |
| Valider la conformité des données | C | A | I | I | C | I | R |
| Décider du pilote (go / no-go) | C | A | I | I | C | C | I |
| Mesurer les indicateurs du pilote | R | A | C | I | C | C | I |

## 5. Hypothèses chiffrées

Ces valeurs sont les paramètres par défaut du simulateur de l'application ; les modifier dans l'atelier recalcule tous les résultats.

| Hypothèse | Valeur | Nature | À valider avec |
|---|---|---|---|
| Volume de la cellule pilote | 100 dossiers / mois | Fictive | Pilotage de l'activité |
| Temps de traitement actuel | 30 min / dossier | Fictive, décomposée dans [processus.md](processus.md) | Chronométrage sur 30 dossiers |
| Temps de traitement cible | 24 min / dossier | Estimation fictive à partir des étapes automatisées | Pilote |
| Coût horaire chargé d'un gestionnaire | 30 € / h | Fictive | Contrôle de gestion |
| Coût récurrent de l'outillage | 100 € / mois | Fictive | DSI, éditeur |
| Investissement initial | 1 000 € | Fictive | DSI |
| Taux de concrétisation de la capacité libérée | 0 % par défaut | **Hypothèse clé**, volontairement prudente | Directeur indemnisation |
| Horizon d'analyse | 12 mois | Choix de cadrage | Sponsor |

Le **taux de concrétisation** mesure la part des heures libérées qui produisent une valeur réelle : dossiers supplémentaires traités sans heures supplémentaires, intérim évité, stock résorbé. Par défaut, il vaut 0 % : sans plan de réaffectation, une heure gagnée ne rapporte rien.

## 6. Échelle

100 dossiers par mois, c'est petit pour un assureur ; c'est volontaire. Le temps libéré évolue proportionnellement au volume (6 minutes par dossier) :

| Périmètre (volumes fictifs) | Dossiers par mois | Capacité libérée par mois |
|---|---|---|
| Équipe pilote | 100 | 10 h |
| Service sinistres | 2 000 | 200 h |
| Direction opérationnelle | 20 000 | 2 000 h |

En revanche, l'investissement, le coût récurrent et le taux de concrétisation atteignable changent avec le périmètre : toute extrapolation financière demande un nouveau chiffrage, pas une simple multiplication. Le simulateur permet de tester ces volumes, à condition d'ajuster aussi les coûts.

**Ordre de grandeur réel (source publique).** Les assureurs français ont indemnisé près de 4,2 millions de sinistres habitation en 2025, dont 39 % de dégâts des eaux, d'un coût moyen de 1 263 € ([France Assureurs, *L'assurance habitation en 2025*](https://www.franceassureurs.fr/nos-chiffres-cles/assurance-de-dommages-et-responsabilite/assurance-habitation-2025/)). Cela fait environ 350 000 sinistres habitation par mois pour l'ensemble du marché : la cellule pilote fictive en traite moins de 0,03 %, ce qui confirme qu'il s'agit d'un pilote et non d'un chiffrage de déploiement. Le même chiffre remet le gain en perspective : 30 minutes de gestion à 30 € de l'heure coûtent 15 €, soit environ 1 % de l'indemnité moyenne d'un dégât des eaux. L'enjeu du pilote est donc autant le délai et la qualité de service (KPI-02 à KPI-04) que le coût de gestion.

## 7. Risques

| Risque | Probabilité | Impact | Réponse |
|---|---|---|---|
| Le temps libéré n'est pas réaffecté | Forte | Fort | Plan de réaffectation écrit avant le pilote ; indicateur de concrétisation (voir [indicateurs.md](indicateurs.md)) |
| Le pré-remplissage introduit des erreurs | Moyenne | Moyen | Contrôle humain obligatoire de la saisie (RG-04) |
| Les assurés ne déclarent pas en ligne | Moyenne | Fort | Garder téléphone et e-mail ; mesurer le taux d'adoption |
| Perception d'une réduction d'effectif | Moyenne | Fort | Communication sur la réaffectation, pas sur les postes ; associer les représentants du personnel |
| Notification automatique mal formulée | Faible | Fort | Relecture humaine avant envoi (RG-05) ; aucun refus envoyé automatiquement |
| Données personnelles conservées trop longtemps | Faible | Fort | Durées de conservation fixées avec le DPO, pas inventées par le projet |
