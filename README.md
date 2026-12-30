# RoutineSite
Rituel de 30 minutes par jour sur un sujet à approfondir

## Routine « Fluidité verbale » (100 jours)
`parole.html` : jour 1 d'une routine orale (association de mots 60 s + discours de 2 min), mesures de voix faites dans le navigateur (Web Audio + reconnaissance vocale de Chrome). Accès par le même code élève que le reste du site. Chaque séance est enregistrée automatiquement (Worker, routes `/parole/…`), puis notée et commentée automatiquement par Cloudflare Workers AI (`worker/src/analyse.js` ; points mesurés par la page, points jugés par un modèle recoupé par un indice d'embeddings). L'élève voit son retour et ses notes dans « Mon suivi » et « Retour du jour » ; l'enseignant les valide ou les corrige dans `espace-enseignant.html`. La grille est dans `parole-grille.js`. Voir `worker/LISEZMOI.md`.

## Routine « Virelangues et articulation en 25 jours »
`articulation.html` : chaque jour, 2 virelangues et 2 phrases d'articulation, dits 3 fois chacun (très lentement, moyennement lentement, normalement). Les 100 phrases sont celles de CultureGSite (thème Langue), rangées dans `articulation-phrases.js` des plus courtes aux plus longues. Chaque répétition est notée sur 50 comme l'exercice 1 de « Fluidité verbale » (rythme 15, continuité 15, exactitude des mots 10, articulation des sons à soigner 10) ; le total du jour est sur 600, ramené aussi sur 100. Grille, comparaison des sons et notes : `articulation-mesures.js`. Les notes sont calculées par la page (enregistrement + reconnaissance vocale de Chrome), sans modèle de langage. Séances, enregistrements et corrections de l'enseignant : `worker/src/articulation.js` et `articulation-enseignant.js`. Test : `node worker/test/articulation.test.mjs`.

## Routine « La quantique en 20 jours »
`data/quantique.json` : 20 séances (cours avec figures SVG animées, quiz corrigé dans la page, 2 exercices). Même envoi et même correction par Claude que les deux autres routines écrites ; le score du quiz est joint à l'envoi et visible dans l'espace enseignant. Le corrigé des exercices ne s'affiche qu'une fois la note reçue (`corrigeApresNote` dans `jour.html`).

## Routine « Le maximum avec le minimum en 50 jours »
`maximum.html` : page propre à cette routine (schémas interactifs, animations, 10 questions, atelier Python), avec un choix collège / lycée (réglé au départ d'après la classe). Le moteur est `maximum/moteur.js`, les 50 jours sont dans `maximum/m01.js` à `m10.js` (un fichier par module). La page corrige elle-même les questions ; la première note du jour part avec `/valider` et s'affiche dans l'espace enseignant. Un jour remis à « non fait » par l'enseignant efface les réponses de ce jour chez l'élève. Après toute modification des jours : `node outils/donnees-maximum.mjs` refait `data/maximum.json` (liste des séances, recherche, corrigés de l'espace enseignant) et la progression en texte.

## Routine « SES, finance et économie en 50 jours »
`data/ses.json` (un jour par ligne) : 42 cours tirés des 55 fiches SES de CultureGSite, une révision tous les 7 jours et un bilan au jour 50, avec la même page (`jour.html`) et la même correction par Claude que la quantique. Les questions ratées sont gardées sur l'appareil (`routinesite:rates:ses:<code>`) et reposées aux jours de révision ; un jour de révision n'a ni `apprendre` ni `quiz`, mais des `cartes` et la liste des jours révisés (`revision`). Chiffres à actualiser : Smic, barème de l'impôt, livret A, inflation, dette, taux de la BCE.

## Routine « Se préparer à la 1ère »
Réservée au lycée. Une journée = 4 séances de 30 minutes (spé maths, spé physique-chimie, histoire-géo et EMC, français), à faire dans l'ordre et aux heures que l'élève veut ; 60 jours, donc 240 séances. `premiere.html` est la page du jour, chaque séance s'ouvre dans `jour.html` (mini-cours, pièges, 1 exercice ⭐, 2 exercices ⭐⭐) et les réponses sont corrigées par Claude. Pour le Worker, ce sont 4 routines (`premiere-maths`, `-pc`, `-hg`, `-fr`) ; un jour est « fait » quand ses 4 séances le sont.
Les séances s'écrivent dans `outils/premiere/<matière>-NN.md` (jamais dans les JSON). Après toute modification : `node outils/donnees-premiere.mjs`, qui refait `data/premiere-*.json` et la progression en texte, et vérifie le format, les formules et les calculs (lignes `%%`). Titres et objectifs : texte simple, sans formule. Programmes : spé maths du BO n° 14 du 2 avril 2026, les autres de 2019 (EMC 2024). Œuvres de français : Aragon, La Boétie, Corneille et Zola (jours 41 à 60), à changer si le professeur en choisit d'autres.

## Probabilités, Technologie numérique, Quantique et SES : correction par Claude
Après « Envoyer mes réponses » (`jour.html`), les réponses sont corrigées automatiquement par Claude (GitHub Action du dépôt privé d'archive, sur l'abonnement de l'enseignant) ; l'élève voit son score et le texte de correction quelques minutes après, l'enseignant peut les modifier dans `espace-enseignant.html`. Voir `worker/LISEZMOI.md`, section « Corriger les réponses écrites avec Claude ».

## Recherche
Dans « Mon espace » (après saisie du code), une zone de recherche parcourt les 270 séances de `data/probabilites.json`, `data/technologie.json`, `data/quantique.json`, `data/maximum.json` et `data/ses.json` : titre, objectif, partie « Apprendre » et énoncés des exercices (les corrigés et « À retenir » ne sont pas cherchés). Chaque résultat ouvre `jour.html` (ou `maximum.html`) sur la bonne partie (`#apprendre`, `#exercice-2`…).

## Jours d'affilée et badges
Dans « Mon espace » : badges à 1, 10, 30, 50 et 100 jours (1, 5, 15, 25 et 50 pour la technologie, le maximum et les SES, en 50 jours ; jours faits, gardés par le serveur) et série de jours d'affilée. Les dates viennent du serveur (`/progres/lire`, Worker 1.6) : la série suit l'élève sur tous ses appareils. Le même Worker garde la progression des jeux des autres sites FamZakSites (voir `worker/LISEZMOI.md`).
