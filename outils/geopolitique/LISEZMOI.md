# Géopolitique : fonds de carte et relecture

## Fonds de carte
`geopolitique/cartes/fonds.js` contient tous les fonds, fabriqués à partir de Natural Earth (domaine public). `fonds.mjs` découpe les cartes régionales, `berlin.py` dessine les secteurs de Berlin, `surcouches.py` ajoute les tracés approchés, `assembler.py` réunit le tout. Ces scripts sont gardés pour mémoire : ils attendent les fichiers Natural Earth et les paquets npm `world-atlas`, `d3-geo` et `topojson-client`, et leurs chemins sont à adapter.

Tracés approchés, à ne pas prendre pour des limites officielles : front en Ukraine, plan de partage de 1947, secteurs et mur de Berlin, ligne chinoise en mer de Chine méridionale, zones maritimes (calculées). Les frontières de 1914, 1923 et 1955 sont composées à partir des régions actuelles.

## À relire
- Dates historiques, ordres de grandeur et listes (sanctions, bases militaires, mouvements indépendantistes, interdictions des cryptomonnaies) : connaissances générales, non vérifiées une par une. L'onglet « Sources » de chaque jour distingue ce qui a une source.
- Actualité arrêtée au 31 décembre 2026. Jours qui vieillissent le plus vite : 1 (Ormuz), 7 (OTAN), 12 (États-Unis), 26 (Ukraine), 27 (Israël et Palestine), 28 (Sahel), 29 (Taïwan), 34 (Arctique), 38 (droits de douane), 46 (climat), 48 (migrations) et 50 (bilan).
