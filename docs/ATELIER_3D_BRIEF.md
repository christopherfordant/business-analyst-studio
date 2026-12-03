# Prompt — Atelier B : visualisations 3D pilotées par les statistiques

Statut : reformulation de la demande utilisateur du 2026-12-01, prête pour l'implémentation ; scènes non encore réalisées. Source SRC-012.

## Objectif
Faire évoluer le prototype Business Analyst Studio en conservant l'interface **B · Atelier**, ses critères, ses commandes et ses calculs. Intégrer deux scènes 3D interactives reproduisant aussi fidèlement que possible les références sélectionnées :
- REF-3D-17 : `references/original-3d/ref-17.jpg`, ville de bâtiments orange/corail et cyan/bleu sur socle cartographique.
- REF-3D-23 : `references/original-3d/ref-23.jpg`, réseau en volume de nœuds lumineux cyan/vert sur fond sombre.

Prototype existant : https://analyse-sinistre--0juzdt2a.preview.emergentagent.com/

## Fidélité artistique
Analyser les références et rechercher les sources utiles pour retrouver composition, formes, proportions, matériaux, textures, éclairage, ombres, perspective, couleurs et typographie. Reconstruire des scènes interactives, plutôt que déformer les images plates. Conserver l'identité sombre de B autour des scènes et les palettes propres à chaque référence à l'intérieur.

Viser une reproduction visuelle très fidèle. Documenter les éléments identifiés, les approximations et les écarts ; ne pas annoncer une copie exacte ou une police identifiée sans preuve. Remplacer les inscriptions illisibles des illustrations par de vrais libellés lisibles. Consigner provenance et conditions d'utilisation des ressources retenues.

## Scène 1 — Diagramme en bâtiments
Chaque bâtiment représentant une barre doit correspondre à un indicateur ou une catégorie explicitement défini. Lorsqu'un critère du simulateur change, animer progressivement sa hauteur et actualiser les informations associées. Afficher nom, valeur et unité, avec détails au survol, au clic et au focus clavier. Distinguer clairement les éléments décoratifs des bâtiments porteurs de données.

Définir une échelle compréhensible : ne pas comparer directement euros, heures et pourcentages sur une même hauteur. Regrouper les unités, proposer un indicateur sélectionnable ou annoncer explicitement une normalisation. Représenter correctement valeurs négatives, nulles et résultats non définis.

## Scène 2 — Réseau en volume
Reproduire la composition sphérique, les connexions et les effets lumineux de la seconde référence. Définir précisément ce que représentent les nœuds et leurs liens dans le modèle métier existant. Faire varier taille, couleur, intensité ou poids des connexions uniquement lorsqu'une donnée réelle du simulateur le justifie. Ne pas inventer de dépendance ou de causalité. Afficher les informations de chaque nœud à la sélection.

## Synchronisation et interactions
Les deux scènes utilisent la même source de résultats que les statistiques du site. Préserver les formules existantes, la distinction entre capacité libérée et économies réalisées, les contrôles et la réinitialisation. Interpoler les transitions entre états sans redistribuer aléatoirement les objets à chaque changement. Garder des identifiants et un cadrage stables. Prévoir rotation, zoom et retour à la vue initiale si cela facilite la lecture.

## Réalisation et sobriété
Continuité : lorsque le quota hebdomadaire restant de l'outil actif atteint 1 % ou moins, préparer le relais vers Claude afin de permettre la poursuite du travail. Déclencher cette règle sur un indicateur fiable ou sur mon signalement ; ne pas inventer le solde. Enregistrer un checkpoint complet dans STATE/HANDOFF et une consigne de reprise via CLAUDE.md avant de quitter l'outil courant. Effectuer le relais uniquement si Claude est accessible et autorisé ; sinon indiquer clairement que la reprise est prête et nécessite son ouverture. Ne pas confondre ce seuil avec la taille de la fenêtre de contexte ou les crédits du service de génération. Aucune dépense supplémentaire implicite.
Réutiliser le projet et sa stack existante. Choisir les outils après inspection du code, sans installation ou orchestration superflue. Prévoir chargement différé, animations suspendues hors écran, mouvement réduit et alternative légère accessible. Évaluer les performances sur le matériel disponible, sans promettre un débit d'images non mesuré. Aucun achat, abonnement, recharge, publication ou transfert de données sensibles sans autorisation.

## Validation et livrables
Procéder par preuve de concept, raccordement des données, finition visuelle puis vérification. Avant chaque lot de tests, régression ou optimisation, consulter les deux images de méthode et `references/methodology/ANALYSIS_GUIDE.md` conformément à AGENTS.md.

Utiliser Playwright pour vérifier changements de critères, valeurs affichées, cohérence des deux scènes, réinitialisation, cas limites, clavier, mobile et mouvement réduit. Comparer les rendus aux références avec un cadrage comparable. Une animation fluide ne suffit pas à valider sa fidélité graphique ou la justesse des données.

Livrer : deux scènes intégrées à B, tableau de correspondance données/objets, paramètres visuels documentés, captures comparatives, preuves des contrôles et limites restantes. Ne déclarer les scènes conformes qu'avec des preuves fonctionnelles et visuelles.

## État du sourcing
La référence de ville est associée à la page [Infographics — Midjourney Compendium](https://www.midjourneycompendium.ch/categories/infographics). Cela ne fournit pas un modèle 3D éditable ni une identification certaine des polices. La seconde porte la légende « IBM Bob Hackathon team: Repo-Archi-Graph Team » dans la conversation source ; son code, ses matériaux et sa typographie exacts ne sont pas établis. La provenance des copies est conservée dans `references/original-3d/INDEX.json`.

## Décisions et propositions
Choix utilisateur : interface B, deux références et animations dépendant des statistiques. Propositions de réalisation : échelles explicites, sélection des objets, caméra réinitialisable, interpolation stable et solution de repli. La correspondance exacte des indicateurs avec les bâtiments/nœuds reste à définir à partir du modèle métier ; aucune topologie n'est validée par ce brief.
