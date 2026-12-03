# Protocole — performances (Lenovo GTX 1050 3 Go, 8 Go RAM)
- Mesure : `VIEWPORT=1920x1080 node app/tools/measure-gpu.mjs <label> <horizon>` (Edge, ANGLE D3D11, GPU réel confirmé par `UNMASKED_RENDERER`). Résultats cumulés : `artifacts/atelier-3d/perf.json`.
- Échantillon : 150 trames de rotation clavier, chacune = 2 ticks rAF (plancher 33,3 ms à 60 Hz) suivis de `gl.finish()`.
- Cas obligatoires : horizon 12 et 60 ; ville et réseau ; noter `quality`.
- Avant toute optimisation : mesure de référence dans les mêmes conditions (ANALYSIS_GUIDE, Optimisation).
- Leviers par ordre : instanciation/fusion de géométrie, rendu à la demande, qualité adaptative (AO → bloom/ambiance), résolution des passes, textures. Ne pas dégrader l'art sans mesure montrant un dépassement du seuil P1.
- Limite connue : mesures headless ; si Windows attribue Edge à l'iGPU, les résultats diffèrent (voir Paramètres graphiques Windows).
