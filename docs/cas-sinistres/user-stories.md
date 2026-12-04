# User stories du pilote

> **Cas fictif.** Les stories décrivent l'outil cible du processus TO-BE ([processus.md](processus.md)). Les critères d'acceptation suivent le format Given / When / Then (Étant donné / Quand / Alors).

Priorités MoSCoW : **M** doit être livré pour le pilote, **S** devrait l'être, **C** pourrait l'être.

| Réf. | Story | Priorité | Irritant | Règle | Indicateur |
|---|---|---|---|---|---|
| US-01 | Déclarer un sinistre en ligne | M | I-1, I-3 | RG-01 | KPI-05 |
| US-02 | Pré-remplir le dossier | M | I-1 | RG-04 | KPI-01 |
| US-03 | Contrôler la saisie pré-remplie | M | I-1 | RG-04 | KPI-01, KPI-07 |
| US-04 | Détecter les pièces manquantes | M | I-2 | RG-01 | KPI-03 |
| US-05 | Relancer automatiquement l'assuré | M | I-2 | RG-03 | KPI-02, KPI-03 |
| US-06 | Aiguiller les dossiers hors circuit simple | M | — | RG-06 | — (garde-fou, suivi du nombre de dossiers aiguillés) |
| US-07 | Soumettre au responsable au-dessus du seuil | M | — | RG-02 | KPI-02 |
| US-08 | Générer la notification de décision | S | I-4 | RG-05 | KPI-01 |
| US-09 | Suivre son dossier en ligne | S | I-3 | — | KPI-04 |
| US-10 | Mesurer le temps de traitement et sa réaffectation | M | I-5 | — | KPI-01, KPI-06 |

---

### US-01 Déclarer un sinistre en ligne

**En tant qu'** assuré, **je veux** déclarer mon sinistre en ligne avec mes pièces, **afin de** ne pas attendre un rappel et de savoir tout de suite ce qu'il manque.

- **Étant donné** un contrat habitation actif, **quand** je choisis « dégât des eaux », **alors** le formulaire affiche la liste des pièces attendues pour ce type (RG-01).
- **Étant donné** une déclaration sans date de sinistre, **quand** je valide, **alors** l'envoi est refusé et le champ manquant est signalé par un texte, pas seulement par une couleur.
- **Étant donné** une déclaration envoyée, **quand** l'envoi réussit, **alors** je reçois un numéro de dossier et un accusé de réception par e-mail.
- *Ajouté après la recette ([AN-02](recette.md#5-anomalies)) :* **étant donné** le formulaire de déclaration, **quand** je valide, **alors** la question « Y a-t-il une personne blessée ? » doit avoir une réponse ; « oui » oriente le dossier vers le circuit existant (RG-06).

### US-02 Pré-remplir le dossier

**En tant que** gestionnaire, **je veux** que le dossier soit créé à partir de la déclaration en ligne, **afin de** ne plus ressaisir les informations.

- **Étant donné** une déclaration en ligne reçue, **quand** le dossier est créé, **alors** le contrat, la date, le type de sinistre, la description et les pièces sont repris sans saisie.
- **Étant donné** un numéro de contrat introuvable, **quand** le dossier est créé, **alors** il est marqué « à rapprocher » et n'entre pas dans la file d'instruction.

### US-03 Contrôler la saisie pré-remplie

**En tant que** gestionnaire, **je veux** contrôler les champs pré-remplis avant l'instruction, **afin que** une erreur de reprise ne fausse pas la décision (RG-04).

- **Étant donné** un dossier pré-rempli, **quand** je l'ouvre, **alors** les champs repris sont distingués des champs saisis à la main.
- **Étant donné** un dossier non contrôlé, **quand** je tente de l'instruire, **alors** l'instruction est bloquée avec le message « Saisie à contrôler ».
- **Étant donné** que je corrige un champ, **quand** j'enregistre, **alors** la correction est historisée (valeur initiale, nouvelle valeur, auteur, date).

### US-04 Détecter les pièces manquantes

**En tant que** gestionnaire, **je veux** que l'outil compare les pièces reçues à la liste attendue, **afin de** savoir dès le dépôt si le dossier est complet.

- **Étant donné** un dégât des eaux sans constat ni attestation, **quand** le contrôle s'exécute, **alors** le dossier est « incomplet » et la pièce manquante est nommée.
- **Étant donné** toutes les pièces attendues, **quand** le contrôle s'exécute, **alors** le dossier passe « complet » et entre dans la file d'instruction.
- **Étant donné** une pièce présente mais signalée illisible par le gestionnaire, **quand** il la rejette, **alors** elle est traitée comme manquante.

### US-05 Relancer automatiquement l'assuré

**En tant que** gestionnaire, **je veux** que l'assuré soit relancé automatiquement, **afin de** ne plus écrire les relances moi-même.

- **Étant donné** un dossier incomplet, **quand** le contrôle se termine, **alors** l'assuré reçoit un message listant uniquement les pièces manquantes.
- **Étant donné** une première relance restée sans réponse pendant le délai fixé par le métier, **quand** le délai expire, **alors** une seconde relance part.
- **Étant donné** une seconde relance restée sans réponse, **quand** le délai expire, **alors** le dossier est signalé au gestionnaire et aucune troisième relance automatique ne part.

### US-06 Aiguiller les dossiers hors circuit simple

**En tant que** responsable de la cellule, **je veux** que les dossiers à risque sortent du circuit simple, **afin que** l'automatisation ne traite que ce pour quoi elle est conçue (RG-06).

- **Étant donné** une déclaration mentionnant un dommage corporel, **quand** le dossier est créé, **alors** il est orienté vers le circuit existant et n'est jamais relancé automatiquement.
- **Étant donné** un signal de fraude levé par le gestionnaire, **quand** il l'enregistre, **alors** le dossier quitte le circuit simple et le motif est historisé.

### US-07 Soumettre au responsable au-dessus du seuil

**En tant que** responsable de délégation, **je veux** valider tout règlement au-dessus du seuil, **afin de** garder la maîtrise des montants élevés (RG-02).

- **Étant donné** un montant de 1 500,01 € et un seuil de 1 500 €, **quand** le gestionnaire propose la décision, **alors** le dossier attend la validation du responsable.
- **Étant donné** un montant de 1 500,00 €, **quand** le gestionnaire propose la décision, **alors** aucune validation n'est demandée.
- **Étant donné** un dossier en attente de validation, **quand** le responsable le refuse, **alors** il revient au gestionnaire avec un commentaire obligatoire.

### US-08 Générer la notification de décision

**En tant que** gestionnaire, **je veux** une notification pré-rédigée à partir de la décision, **afin de** gagner du temps sans perdre la maîtrise du message (RG-05).

- **Étant donné** une décision d'accord, **quand** la notification est générée, **alors** elle reprend le montant, la franchise et le délai de paiement.
- **Étant donné** une décision de refus, **quand** la notification est générée, **alors** elle ne peut pas partir sans motif renseigné.
- **Étant donné** une notification générée, **quand** je ne l'ai pas relue et validée, **alors** elle n'est pas envoyée.

### US-09 Suivre son dossier en ligne

**En tant qu'** assuré, **je veux** voir l'état de mon dossier, **afin de** ne pas appeler pour savoir où il en est.

- **Étant donné** un dossier ouvert, **quand** je me connecte à mon espace, **alors** je vois son étape (reçu, incomplet, en instruction, décidé) et la date du dernier changement.
- **Étant donné** un dossier incomplet, **quand** je le consulte, **alors** je vois les pièces manquantes et je peux les déposer depuis cette page.

### US-10 Mesurer le temps de traitement et sa réaffectation

**En tant que** directeur indemnisation, **je veux** mesurer le temps gagné et ce qu'il devient, **afin de** décider de la généralisation sur des faits (I-5).

- **Étant donné** le pilote en cours, **quand** un mois se termine, **alors** le tableau de bord affiche le temps gestionnaire moyen par dossier, comparé à la mesure de référence.
- **Étant donné** le plan de réaffectation, **quand** un mois se termine, **alors** le taux de concrétisation est calculé selon la définition de [indicateurs.md](indicateurs.md) et saisi dans le simulateur.
- **Étant donné** un taux de concrétisation inférieur à 33,3 %, **quand** le tableau de bord est consulté, **alors** il signale que le pilote coûte plus qu'il ne rapporte ce mois-là.
