# Atelier 3D — reprise du prototype existant

Sources React de notre preview Emergent `analyse-sinistre`, récupérées le 2026-12-01 depuis `/static/js/bundle.js.map` (sourcesContent). Le CSS compilé existant est conservé pour maintenir le design. Seuls les modules réellement importés sont installés ; Vite fournit le serveur local, React 19 reste inchangé. Aucun secret ou overlay Emergent copié.

Depuis `app/` : `npm ci`, `npm run dev`, ouvrir http://127.0.0.1:5173 . `npm test` pour les contrats numériques ; `npm run build` pour la production locale. Pas de publication implicite. Les tests navigateur sont dans tests/atelier.spec.js (`npx playwright test`).

La version locale et l'aperçu Emergent sont deux états distincts ; l'aperçu distant n'est pas mis à jour par une modification locale. Les changements de rendu sont dans src/components/visuals et src/lib/visualModel.js, intégrés dans CompositionAtelier.jsx. Le moteur récupéré reste la source des résultats.
