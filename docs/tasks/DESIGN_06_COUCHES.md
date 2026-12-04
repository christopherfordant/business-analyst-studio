# DESIGN-06 · Cartographie 4 couches : matière et pile

Date : 2026-12-04. Demande utilisateur : la carte « Ce que touche le projet » (page Le cas) n'est ni belle ni assez réaliste en texture ; s'inspirer d'une infographie fournie (blocs empilés épais, brillants, avec des onglets numérotés en chevron). L'image de référence est un contenu tiers : elle reste locale, elle n'est ni copiée ni publiée.

## Ce qui est repris de la référence, et comment

| Idée de la référence | Réalisation (dans la palette du contrat, VISUAL_CONTRACT §2) |
|---|---|
| Blocs épais empilés serré | 4 blocs isométriques de 50 px d'épaisseur, 9 px d'écart, du processus (bas) à la décision (haut) |
| Matière plastique brillante | Faces en dégradé éclairé (dessus clair, gauche moyenne, droite ombrée), reflet diagonal sur la face gauche, arête avant spéculaire, biseau intérieur, grain fin (feTurbulence), ombre de contact dans l'écart entre blocs |
| Flèche au sommet | Pointe dorée sur le bloc Décision : l'aboutissement de la pile |
| Onglets en chevron numérotés 01 à 04 | Ruban par couche, du ton profond au ton de base, grand numéro en contour (Playfair), nom et rôle, panneau-flèche clair |
| Socle | Disque brillant sous la pile, lumière turquoise au sol |

Couleurs : or (décision), turquoise (données), ardoise (systèmes), sarcelle profonde (processus), les mêmes couches que l'inspecteur.

## Comportement

- La pile s'assemble une fois à l'apparition, bloc après bloc (110 ms d'écart).
- La couche choisie glisse vers l'avant comme un tiroir, un reflet balaie son dessus une fois ; les autres s'atténuent légèrement ; son onglet s'allume.
- Clic sur un bloc ou un onglet, ou sélection au clavier dans la liste (flèches, Début, Fin) ; l'inspecteur est inchangé.
- Mouvement réduit : pile assemblée, aucun déplacement, sélection par la lumière seulement. Aucune boucle continue.

## Vérifications

| Critère | Statut | Preuve |
|---|---|---|
| Rendu 1440 et 390 | Fait | Captures de la section relues, sélection « Données » et « Systèmes » ; textes des onglets agrandis sur mobile |
| Débordement | Aucun | Largeur de page 1440 et 390 |
| Erreurs JavaScript | Aucune | Script de capture |
| Tests | Fait | Playwright journey 9/9 ; class-check et build au vert |
| Détecteur impeccable | Aucune alerte | `impeccable detect --json --changed` |
| Scène 3D, moteur, données, §13 | Inchangés | Seuls IsometricDiagram.jsx et app.css modifiés |
