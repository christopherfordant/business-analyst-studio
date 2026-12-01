# Stratégie de vérification proportionnée
Référence obligatoire : references/methodology/ANALYSIS_GUIDE.md et les deux JPG.
Avant tout lot : rouvrir les images, préciser pourquoi et impacts applicables. Après : preuves, limites, invariants et checkpoint.

## Maintenant : documentation
Contrôler parse JSON, chemins indexés, références et identifiants, cohérence du statut, limites des synthèses, intégrité des copies d'images, exclusions Git, diff et contenu à versionner.
Pas de test d'application, de charge ou de suppression : aucun code produit n'existe.
Une relecture de risque ne vaut pas un test de sécurité de compte ou une validation réglementaire.

## Lors de l'implémentation autorisée
- Moteur de simulation : unités, bornes, cas zéro, données manquantes, résultats déterministes et reset ; critères approuvés avant code.
- Régression : cas métier de référence identiques avant/après et invariants entre texte, graphiques et exports si implémentés.
- Playwright : parcours recruteur/décideur/expert, clavier, mouvement réduit, responsive et états d'erreur sur produit réel.
- Visuel : captures à positions de scroll et instants reproductibles, comparaison aux références artistiques validées ; revue utilisateur avant généralisation.
- Concurrence/permissions/suppression : seulement si fonctions concernées existent ; couvrir refus, relations, restauration et rejouabilité.
- Optimisation : même jeu de données, même appareil, métrique avant/après ; aucune répétition de suite sans changement ou doute justifié.
