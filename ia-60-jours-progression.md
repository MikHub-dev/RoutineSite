# Créer une IA de zéro en 60 jours

Une séance de 30 minutes par jour, au niveau de la Terminale. Chaque jour : une activité à manipuler, un cours avec deux schémas, les mots du jour, cinq questions et une réponse écrite, corrigée sur trois critères. Le cinquième jour de chaque module est un bilan.

## Module 1 · Prédire la suite en comptant

- **Jour 1 · Ta première IA devine le mot suivant** : Compter les suites dans un texte suffit pour obtenir des probabilités, dont la somme vaut 1 pour chaque mot de départ.
- **Jour 2 · Le tableau de ce que l’IA a lu** : Normaliser une ligne, c’est diviser chaque compte par le total de la ligne : on obtient des probabilités de somme 1.
- **Jour 3 · Tirer au sort sans tricher** : Pour tirer un mot, on empile les probabilités de 0 à 1 et on regarde dans quel secteur tombe un nombre u pris au hasard.
- **Jour 4 · Regarder deux mots au lieu d’un** : Un contexte plus long lève des doutes : la prédiction devient plus précise.
- **Jour 5 · Bilan : ton générateur de prénoms** : Des tokens spéciaux marquent le début et la fin : l’IA apprend aussi quand commencer et quand s’arrêter.

## Module 2 · Python, vecteurs et matrices

- **Jour 6 · Donner des ordres précis à la machine** : Une fonction reçoit une entrée, calcule et rend une sortie. Un GPT entier est une grande fonction.
- **Jour 7 · Un mot devient une liste de nombres** : Un mot est représenté par un vecteur : une liste de nombres, donc un point dans un espace.
- **Jour 8 · Le produit scalaire, détecteur d’accord** : Produit scalaire : on multiplie les coordonnées deux à deux, puis on additionne.
- **Jour 9 · La matrice, une machine à transformer** : Matrice × vecteur : chaque ligne fait un produit scalaire avec l’entrée et donne une coordonnée de la sortie.
- **Jour 10 · Bilan : un moteur qui compare les mots** : Diviser par les longueurs donne une ressemblance entre −1 et 1, qui ne dépend que de la direction.

## Module 3 · Un neurone apprend

- **Jour 11 · Un neurone pèse le pour et le contre** : Un neurone calcule une somme pondérée de ses entrées, plus un biais.
- **Jour 12 · Mesurer l’erreur** : On compare chaque réponse à la bonne valeur, et on met l’erreur au carré.
- **Jour 13 · La dérivée montre la direction** : On modifie un réglage dans le sens opposé au signe de la dérivée de la perte.
- **Jour 14 · Descendre la pente pas à pas** : Descente de gradient : nouveau réglage = ancien réglage − taux d’apprentissage × dérivée.
- **Jour 15 · Bilan : ton premier neurone entraîné** : Apprendre, c’est répéter quatre gestes : prédire, mesurer, dériver, corriger.

## Module 4 · Du neurone au réseau

- **Jour 16 · Le problème qu’un neurone seul ne résout pas** : Un neurone seul sépare les cas par une ligne droite, et rien d’autre.
- **Jour 17 · Deux couches pour résoudre l’impossible** : Une couche cachée calcule des réponses intermédiaires qui rendent le problème facile pour la couche suivante.
- **Jour 18 · Pourquoi il faut plier les droites** : Sans activation, empiler des couches revient à n’en avoir qu’une seule.
- **Jour 19 · Remonter les responsabilités** : La dérivée d’une chaîne de calculs est le produit des dérivées de chaque maillon.
- **Jour 20 · Bilan : ton réseau apprend XOR** : On initialise les réglages au hasard pour que les neurones puissent se spécialiser.

## Module 5 · Transformer le texte en nombres

- **Jour 21 · Ce que l’ordinateur voit quand tu écris « é »** : Un texte est stocké sous forme d’octets : des nombres de 0 à 255.
- **Jour 22 · Lettres, mots ou morceaux de mots ?** : Les morceaux de mots sont un compromis : un vocabulaire raisonnable et des textes pas trop longs.
- **Jour 23 · Coller les voisins les plus fréquents** : BPE colle encore et encore la paire de morceaux voisins la plus fréquente.
- **Jour 24 · Fabriquer des milliers d’exercices** : Les réponses attendues sont le texte d’entrée décalé d’un token.
- **Jour 25 · Bilan : ton propre découpeur de texte** : Un bon tokeniseur redonne exactement le texte de départ après encodage et décodage.

## Module 6 · Des scores aux probabilités, puis à la perte

- **Jour 26 · Transformer des scores en probabilités** : L’exponentielle rend tous les scores positifs et garde leur ordre.
- **Jour 27 · Le bouton « température »** : La température divise les scores : basse, elle renforce le favori ; haute, elle rapproche les chances.
- **Jour 28 · Mesurer la surprise avec le logarithme** : La surprise −ln(p) vaut 0 quand l’IA était sûre du bon mot, et devient énorme si elle le croyait impossible.
- **Jour 29 · La note d’un modèle de langage** : La perte d’un modèle de langage est la moyenne de ses surprises : l’entropie croisée.
- **Jour 30 · Bilan : ton premier modèle de langage neuronal** : Dérivée par rapport à un score = probabilité donnée − réponse attendue (1 ou 0).

## Module 7 · L’attention, calculée à la main

- **Jour 31 · Un mot change de sens avec ses voisins** : L’attention modifie le vecteur d’un mot selon les mots qui l’entourent.
- **Jour 32 · Une question, des étiquettes, des contenus** : Chaque mot produit une requête Q (ce qu’il cherche), une clé K (son étiquette) et une valeur V (son contenu).
- **Jour 33 · Le calcul complet, à la main** : Attention : scores, division par √d, softmax, puis mélange des valeurs.
- **Jour 34 · Interdiction de regarder le futur** : Le masque causal empêche chaque token de regarder ceux qui viennent après lui.
- **Jour 35 · Bilan : ta propre attention** : L’attention calcule tous les scores d’une phrase en même temps, ce qui convient parfaitement aux cartes graphiques.

## Module 8 · Assembler le Transformer

- **Jour 36 · Plusieurs regards en même temps** : Plusieurs têtes d’attention travaillent en parallèle, chacune avec ses propres matrices Q, K et V.
- **Jour 37 · Où suis-je dans la phrase ?** : Sans information de position, l’attention voit un sac de mots et ne distingue pas leur ordre.
- **Jour 38 · Réfléchir seul, sans rien oublier** : Un étage alterne deux temps : l’attention, où les mots échangent, et le bloc de calcul, où chacun est traité seul.
- **Jour 39 · Le trajet complet d’un mot** : Un GPT : plongement, étages identiques empilés (attention puis calcul), puis scores et softmax.
- **Jour 40 · Bilan : compter 1 315 968 réglages** : On peut prévoir le nombre de réglages à la main et vérifier que le programme donne le même total.

## Module 9 · Vérifier, entraîner, surveiller

- **Jour 41 · Un bug qui ne dit rien** : Avant l’entraînement, la perte doit être proche de ln V : sinon, il y a une erreur.
- **Jour 42 · Cinq gestes, deux mille fois** : Un pas d’entraînement : tirer un lot, prédire, dériver, écrêter, corriger.
- **Jour 43 · Aller vite sans se tromper** : Le taux d’apprentissage monte pendant l’échauffement, puis redescend doucement.
- **Jour 44 · Comprendre ou réciter ?** : Quand la perte d’entraînement baisse mais que celle de l’examen remonte, le modèle récite : c’est le sur-apprentissage.
- **Jour 45 · Bilan : lance ton mini-GPT** : Ton mini-GPT a les mêmes pièces qu’un grand : seules les tailles changent.

## Module 10 · Faire écrire son IA et la juger

- **Jour 46 · Écrire un token à la fois** : Un GPT écrit token après token : chaque token produit devient une entrée pour la suite.
- **Jour 47 · Doser le hasard** : top-p ne garde que les tokens les plus probables, jusqu’à un total de p, puis renormalise.
- **Jour 48 · Ce que le modèle a vraiment appris** : Un petit modèle apprend d’abord la forme du texte ; le sens demande beaucoup plus de données et de réglages.
- **Jour 49 · Juger sans se laisser impressionner** : Un modèle de langage vise le plausible, pas le vrai : une réponse bien écrite peut être fausse.
- **Jour 50 · Bilan : ton IA écrit un texte** : L’entraînement ne change pas le plan du réseau, seulement les valeurs de ses réglages.

## Module 11 · Du modèle à l’assistant

- **Jour 51 · Continuer un texte n’est pas répondre** : Le pré-entraînement apprend la langue ; le post-entraînement apprend à répondre à une demande.
- **Jour 52 · Apprendre à répondre par l’exemple** : L’affinage supervisé reprend la boucle d’entraînement sur des conversations modèles.
- **Jour 53 · Corriger un géant avec presque rien** : LoRA garde la grande matrice figée et n’entraîne que deux petites matrices, dont le produit sert de correction.
- **Jour 54 · Apprendre des préférences** : La probabilité de préférer A à B est la sigmoïde de l’écart entre leurs scores.
- **Jour 55 · Bilan : ton jeu de dialogues** : Un bon jeu d’exemples est exact, varié et équilibré : le modèle imite tout, défauts compris.

## Module 12 · Outils, agents, sécurité, limites

- **Jour 56 · Le modèle demande, le programme agit** : Le modèle écrit une demande d’outil ; c’est le programme qui vérifie et exécute.
- **Jour 57 · La boucle de l’agent** : Un agent est un modèle dans une boucle décider, vérifier, exécuter, relire, avec un nombre maximal de tours.
- **Jour 58 · Lire n’est pas obéir** : Un texte lu par l’agent est une donnée, jamais un ordre : seul l’utilisateur donne des consignes.
- **Jour 59 · Des neuf réglages aux géants** : Agrandir ensemble modèle, données et calcul améliore les capacités, mais augmente les coûts et ne supprime pas les erreurs.
- **Jour 60 · Bilan final : explique une IA en cinq minutes** : Du comptage à l’agent, chaque étape s’appuie sur la précédente : tokens, réglages, perte, attention, outils.
