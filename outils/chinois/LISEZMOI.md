# Routine « Parler chinois en 50 jours » : modifier le cours

Tout part de `cours.txt`. Ne modifiez pas à la main `chinois/jours.js`, `chinois/sons/*.json`, `data/chinois.json` ni `chinois-50-jours-progression.md` : ils sont refaits par `assembler.py`.

## Format de `cours.txt`

| Ligne | Contenu |
|---|---|
| `# n \| titre \| objectif` | début d'un jour (51 et 52 : bonus) |
| `A` ou `B` | réplique d'elle (A) ou de lui (B) : `chinois \| français`. `A*` : phrase à savoir dire (exercice 2 et révisions) |
| `M` | mots du jour : `chinois=français ; …` |
| `T` | quatre tons d'une syllabe (jours 1 à 4) |
| `K` | syllabes à distinguer, en pinyin chiffré |
| `S` | point de langue : `titre : texte`, le pinyin entre `**` |
| `E` | éléments de l'exercice 3 : `consigne=motif`. `\|` sépare les réponses acceptées, `…` remplace une ou plusieurs syllabes |
| `C` | question de la conversation : `chinois \| français \| motif \| aide` |

Le chinois est découpé en mots par des espaces. Une prononciation se force entre crochets : `有空[kong4]`. Les tons neutres et les cas particuliers sont dans `pin.py`, les astuces en français dans `dit.py`. Les changements de tons (yī, bù, suites de 3ᵉˢ tons) sont calculés.

## Refaire les fichiers

1. `pip install pypinyin`, puis `python3 lire.py` : affiche tout le pinyin, à relire.
2. Si une phrase est nouvelle, `python3 voix.py` crée les sons qui manquent (voir ci-dessous).
3. `python3 assembler.py`, puis `node worker/test/chinois.test.mjs` depuis la racine du dépôt.
4. Augmenter `?v=` de `chinois/jours.js` dans `chinois.html`, `seances.html` et `espace-enseignant.html`.

Changer un texte français ou un motif ne demande que les étapes 3 et 4 : les sons déjà en ligne sont repris.

## Voix

`voix.py` a besoin de `pip install sherpa-onnx soundfile numpy praat-parselmouth`, de ffmpeg et de quatre modèles, à mettre dans le dossier `modeles/` (ou dans celui indiqué par la variable `VOIX_ZH`), pris sur https://github.com/k2-fsa/sherpa-onnx/releases : `matcha-icefall-zh-baker`, `vocos-22khz-univ.onnx`, `kokoro-multi-lang-v1_1` et `sherpa-onnx-paraformer-zh-2023-09-14` (contrôle). La voix féminine (Baker) vient de données réservées à un usage **non commercial** ; la voix masculine (Kokoro) est sous licence Apache 2.0.
