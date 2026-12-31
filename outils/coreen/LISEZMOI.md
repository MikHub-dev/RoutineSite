# Routine « Parler, lire et écrire le coréen en 50 jours » : modifier le cours

Tout part de `cours.txt`. Ne modifiez pas à la main `coreen/jours.js`, `coreen/sons/*.json`, `data/coreen.json` ni `coreen-50-jours-progression.md` : ils sont refaits par `assembler.py`.

## Format de `cours.txt`

| Ligne | Contenu |
|---|---|
| `# n \| titre \| objectif` | début d'un jour (51 et 52 : bonus) |
| `A` ou `B` | réplique d'elle (A) ou de lui (B) : `hangeul \| français`. `A*` : phrase à savoir dire (exercice 3 et révisions), 4 par jour |
| `M` | mots du jour : `hangeul=français ; …` |
| `L` | lettres nouvelles (jours 1 à 10) |
| `H` | leçon d'écriture : `titre : texte`, le coréen entre `**` |
| `X` | mots à tracer sur modèle |
| `D` | les 4 mots de la dictée |
| `K` | syllabes à distinguer |
| `S` | point de langue : `titre : texte` |
| `E` | éléments de l'exercice 4 : `consigne=motif`. `\|` sépare les réponses acceptées, `…` remplace une ou plusieurs syllabes |
| `C` | question de la conversation : `hangeul \| français \| motif \| aide` |

La prononciation (liaisons, sons qui changent) est calculée par `hangeul.py` ; un cas particulier se force entre crochets : `몇[면] 명`. Les sons des 40 lettres et leurs astuces sont dans `lettres.py`, l'ordre des traits dans `coreen/mesures.js` (`FORMES`).

## Refaire les fichiers

1. `python3 lire.py` affiche toutes les prononciations, à relire.
2. Si une phrase est nouvelle, `python3 voix.py` crée les sons qui manquent (voir ci-dessous).
3. `python3 assembler.py`, puis `node worker/test/coreen.test.mjs` depuis la racine du dépôt.
4. Augmenter `?v=` de `coreen/jours.js` dans `coreen.html`, `seances.html` et `espace-enseignant.html`.

Changer un texte français ou un motif ne demande que les étapes 3 et 4 : les sons déjà en ligne sont repris.

## Voix

`voix.py` a besoin de `pip install sherpa-onnx soundfile numpy praat-parselmouth`, de ffmpeg et de deux modèles, à mettre dans le dossier `modeles/` (ou dans celui indiqué par la variable `VOIX_KO`), pris sur https://github.com/k2-fsa/sherpa-onnx/releases : Supertonic 3 (les deux voix, fichier LICENSE du modèle : MIT) et SenseVoice (contrôle). Une ligne `ECART` signale un son que le contrôle n'a pas reconnu : il faut l'écouter.
