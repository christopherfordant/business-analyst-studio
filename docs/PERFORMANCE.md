# Performance et accessibilité — critères proposés
Les contraintes matérielles sont déclarées, pas mesurées. Aucun gain RAM, FPS, tokens ou temps de build n'est revendiqué.

## Principes de conception
Contenu utile sans 3D ; chargement différé des scènes ; une seule scène active par défaut ; arrêt/pause hors écran et respect du mouvement réduit.
R3F documente un rendu à la demande pour les scènes au repos. C'est une option à examiner, pas une mesure de performance du projet. [Documentation officielle](https://r3f.docs.pmnd.rs/advanced/scaling-performance).
Réutiliser géométries/matériaux quand pertinent ; disposer les ressources en sortie de scène. Actifs et dépendances 3D séparés du contenu initial.
Si un calcul long bloque l'interface : mesurer, puis envisager worker et annulation/version de résultat. Ne pas ajouter de worker sans problème observé.

## Protocole proposé du prototype
Avant le lot : rouvrir les deux images de méthode ; préciser objectif, invariants et alternatives.
Mesurer sur l'appareil réel déclaré ou préciser le matériel utilisé : navigateur/version, viewport, données, réseau et mode production identiques.
Relever : poids initial et de scène, temps d'accès au contenu utile, durée des calculs, blocages d'interaction, cadence de rendu et mémoire si l'outil fournit une mesure fiable.
Budget de première preuve de concept proposé : au moins 30 images/s pendant le mouvement de caméra, aucune perte d'information quand l'animation est désactivée. Cible de conception non garantie ni observée ; arrêter et expliquer si le rendu exige un compromis.
Comparer avant/après sur le même scénario ; préserver unités, calculs, focus et compréhension. Une amélioration visuelle n'est pas une optimisation mesurée.
Si le matériel n'est pas accessible : décrire la limite et valider l'alternative légère ; aucune extrapolation depuis une machine plus puissante.

## Accessibilité à éprouver
Navigation et contrôles au clavier, focus visible, libellés, erreurs textuelles, information indépendante de la couleur, table/description équivalente, zoom et mobile.
Les animations au scroll ne doivent pas être l'unique moyen de lire les informations. Les visuels Canvas/WebGL ont une représentation textuelle/DOM équivalente.
Aucun niveau de conformité n'est déclaré sans audit approprié.
