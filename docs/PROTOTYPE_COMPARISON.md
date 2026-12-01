# Comparaison des maquettes — prototype Emergent
Preview : https://analyse-sinistre--0juzdt2a.preview.emergentagent.com/
Un projet, sélecteur A/Récit et B/Atelier ; aucune option C. Comparaison UX, pas certification de Next.js ou Vite. Direction artistique exploratoire, sans fidélité à des références artistiques validées.
Mise à jour utilisateur SRC-010 : préférence pour les scènes 3D des images originales, retrouvées dans references/original-3d/INDEX.json. Les deux maquettes actuelles ne sont pas retenues comme direction artistique approuvée.

| Critère observé | A · Récit | B · Atelier |
|---|---|---|
| Structure | Page éditoriale, hero, narration et diagramme en couches | Navigation de travail, panneau de contexte et canevas/simulateur |
| Lecture initiale | Présentation du problème avant manipulation | Accès orienté processus et paramètres |
| Direction graphique | Ivoire, vert, titres serif | Bleu nuit, turquoise, typographie sans-serif |
| Simulation | Valeurs initiales et scénario100% vérifiés | Mêmes valeurs et état conservé en basculant |
| Réversibilité | Reset partagé, huit paramètres | Même reset ; cas limites vérifiés |
| Mobile390px | Contenu empilé et sélecteur accessible | Contexte repliable, espace de travail accessible plus tôt après correction |
| Accessibilité examinée | Bascule clavier, focus, fermeture modale, mouvement réduit | Mêmes commandes ; panneau mobile clavier et pulse arrêté en mouvement réduit |

## Lecture des résultats
Les deux maquettes partagent données et moteur : l'égalité des valeurs est vérifiée ; ce n'est pas un benchmark de frameworks. Aucun score de performance, FPS ou temps de build comparatif n'est inventé.
A est ma recommandation de départ pour le portfolio public, car le contexte et la démarche apparaissent avant les contrôles. B constitue une piste pour l'exploration détaillée par un décideur ou expert. Ce jugement de conception reste à confronter à la préférence utilisateur.

## Preuves et limites
Résultats détaillés : [tâche et QA](tasks/PROTOTYPE_01.md) ; données de contrôle et captures dans artifacts/prototype-01, indexées au manifeste.
Les saisies sont bornées par des sliders ; les cas zéro et dégradation ont été testés. Aucun audit exhaustif de conformité, contraste, lecteur d'écran, performance matérielle ou sécurité de production n'est revendiqué.
Le code du prototype est dans Emergent, pas dans ce dépôt. Aucun export GitHub, publication de production ou achat n'a été exécuté. La preview peut dépendre de la disponibilité de l'environnement Emergent.
Corrections vérifiées : cartes KPI, textes fictifs, titre, contexte mobile, pulse en mouvement réduit et synchronisation de la navigation globale Atelier. Dernier lot de routage :8contrôles réussis, avec conservation du scénario entre panneaux.

## Captures finales
- [A · Récit — desktop](../artifacts/prototype-01/a-desktop-final.png)
- [B · Atelier — desktop, simulateur](../artifacts/prototype-01/b-desktop-final.png)
- [A · Récit — mobile](../artifacts/prototype-01/a-mobile-final.png)
- [B · Atelier — mobile](../artifacts/prototype-01/b-mobile-final.png)
Même scénario initial, mode Recruteur ; viewports1440×1000 et390×844. Les captures montrent les compositions, pas une comparaison chronométrée de frameworks.
