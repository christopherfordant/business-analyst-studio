# SRC-003 / SRC-004 — analyser les conséquences avant de coder
Images utilisateur conservées à l'identique :
- SRC-003 : 31431.jpg ; SHA-256 1D423E74F1C84642D6DBABE76B54E94B5D3AF5EEE7E0197F66BD1F0FA7437782.
- SRC-004 : 36547.jpg ; SHA-256 757A63DD554E0D7A8D6428F2AED2ED33DB56C3109421B1623CB34C022F2DA6D0.

Ces images illustrent les effets cachés d'une demande de suppression. Elles sont utilisées comme méthode à la demande explicite de l'utilisateur. Elles ne constituent ni un besoin de suppression dans Business Analyst Studio, ni un avis juridique, ni une instruction de contacter leur auteur. Les éléments promotionnels et l'interface du réseau social sont hors périmètre.

## Protocole avant chaque lot de tests, régression ou optimisation
1. Ouvrir les deux images avec l'outil de lecture d'images ; ne pas se contenter de cette synthèse.
2. Nommer l'objectif utilisateur, le changement et les invariants à préserver.
3. Compléter les dimensions ci-dessous : applicable et scénario/preuve, ou non applicable avec motif.
4. Exécuter seulement les contrôles proportionnés. Une absence d'application exclut les tests d'API et de navigateur produit.
5. Conserver commande ou procédure, résultat observé, limites et prochaine action. Consulter à nouveau les images avant un nouveau lot.

| Dimension | Questions à résoudre | Exemple de preuve future |
|---|---|---|
| Besoin et alternatives | Pourquoi changer ? Corriger, fusionner, archiver plutôt que supprimer ? | Critère métier approuvé |
| Droits et règles | Qui peut agir, dans quel état, sur quel périmètre ? | Autorisé/refusé ; isolation |
| Relations | Quels objets ou calculs dépendent de la donnée ? | Intégrité et absence d'orphelins |
| Cycle de vie | Logique/physique, conservation, effacement à examiner ? | Politique applicable validée, pas de durée inventée |
| Traçabilité | Qui a fait quoi, quand, avec quel résultat ? | Journal minimal sans secret |
| Réversibilité | Annuler, restaurer, délai ou retour arrière ? | Restauration ou refus expliqué |
| Concurrence | Deux actions simultanées ou relance après interruption ? | Verrou/version/idempotence |
| Confirmation et volume | Action sensible, erreur, traitement en masse ? | Confirmation claire et échec partiel maîtrisé |
| Cohérence aval | Stats, exports, recherche et caches cohérents ? | Invariants avant/après |
| UX et accessibilité | Compréhensible au clavier, sans couleur seule, avec mouvement réduit ? | Navigation, texte, focus, alternative |
| Livraison | Les impacts ont-ils été traités avant la QA et la mise en production ? | Décision documentée et non-régression |

## Optimisation
Mesurer une référence avant le changement, annoncer la métrique et les invariants, puis comparer dans les mêmes conditions. Aucune affirmation de gain de tokens, mémoire, temps ou qualité sans mesure. Les exemples « 5 minutes » et « 30 secondes » des captures ne sont pas des estimations pour ce projet.
