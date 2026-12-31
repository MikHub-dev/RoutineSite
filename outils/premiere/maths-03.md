# 6 | Variations et extremum d'une parabole

> Dresser le tableau de variations d'une fonction du second degré et trouver son maximum ou son minimum.

Un ballon monte, s'arrête un instant, redescend. Son point le plus haut est le sommet de la parabole.

:::prop Variations de $f(x)=ax^2+bx+c$
On pose $\alpha=-\dfrac{b}{2a}$ et $\beta=f(\alpha)$.
- Si $a>0$ : $f$ décroît jusqu'à $\alpha$, puis croît. Son **minimum** est $\beta$.
- Si $a<0$ : $f$ croît jusqu'à $\alpha$, puis décroît. Son **maximum** est $\beta$.
:::

**Pourquoi ?** Avec la forme canonique, $f(x)=a(x-\alpha)^2+\beta$. Le carré est toujours positif ou nul. Si $a>0$, on ajoute à $\beta$ quelque chose de positif : $f(x)\geq\beta$, avec égalité seulement en $\alpha$.

:::exemple Le ballon
La hauteur (en m) après $t$ secondes est $h(t)=-5t^2+10t+1$.
$\alpha=-\dfrac{10}{2\times(-5)}=1$ et $h(1)=-5+10+1=6$.

| $t$ | $0$ | | $1$ | | $2$ |
|---|---|---|---|---|---|
| $h(t)$ | $1$ | ↗ | $6$ | ↘ | $1$ |

Le ballon atteint 6 m au bout d'une seconde.
:::
%% -5+10+1===6 && -20+20+1===1

:::methode Trouver le sommet
- On calcule $\alpha=-\dfrac{b}{2a}$.
- On calcule $\beta=f(\alpha)$ en remplaçant dans l'expression.
- On regarde le signe de $a$ pour savoir si c'est un maximum ou un minimum.
:::

La parabole est symétrique par rapport à la droite $x=\alpha$ : deux nombres à égale distance de $\alpha$ ont la même image. Ici, $h(0)=h(2)$.

@@ pieges

- **Confondre l'endroit et la valeur.** « Le maximum est $6$, **atteint en** $1$. » Le maximum est une ordonnée, pas une abscisse.
- **Le signe de $\alpha$.** $\alpha=-\dfrac b{2a}$ : si $a$ et $b$ sont de signes contraires, $\alpha$ est positif.
- **Attention à l'intervalle.** Si $x$ est limité (une longueur, un temps), le sommet peut être en dehors : le maximum est alors à une borne.
- **Croissante ne veut pas dire positive.** Une fonction peut croître en restant négative.

@@ 1 Sommets

Pour chaque fonction, donne $\alpha$, $\beta$ et la nature de l'extremum.

1. $f(x)=x^2-6x+10$
2. $g(x)=-2x^2+8x-3$

==

1. $\alpha=\dfrac62=3$, $\beta=9-18+10=1$. $a>0$ : **minimum** égal à $1$, atteint en $3$.
2. $\alpha=-\dfrac{8}{-4}=2$, $\beta=-8+16-3=5$. $a<0$ : **maximum** égal à $5$, atteint en $2$.

@@ 2 Comparer sans calculer

Soit $f(x)=x^2-4x+7$.

1. Dresse son tableau de variations.
2. Sans calculer les images, compare $f(3)$ et $f(5)$, puis $f(-1)$ et $f(0)$.
3. Explique pourquoi $f(1)=f(3)$.
4. L'équation $f(x)=2$ a-t-elle une solution ?

==

1. $\alpha=2$, $f(2)=4-8+7=3$. $f$ est décroissante sur $]-\infty\,;2]$, croissante sur $[2\,;+\infty[$, minimum $3$ en $2$.
2. Sur $[2\,;+\infty[$, $f$ est croissante : $f(3)<f(5)$. Sur $]-\infty\,;2]$, elle est décroissante : $f(-1)>f(0)$.
3. $1$ et $3$ sont à la même distance de $2$, l'axe de symétrie.
4. **Non** : le minimum de $f$ est $3$, donc $f(x)$ ne peut pas valoir $2$.

@@ 2 L'enclos contre le mur

Un fermier a 40 m de grillage pour faire un enclos rectangulaire contre un mur. Le côté sur le mur n'a pas besoin de grillage. On note $x$ la longueur des deux côtés perpendiculaires au mur.

1. Exprime le troisième côté en fonction de $x$. Entre quelles valeurs $x$ varie-t-il ?
2. Montre que l'aire est $A(x)=-2x^2+40x$.
3. Trouve les dimensions qui donnent l'aire la plus grande.

==

1. Le troisième côté mesure $40-2x$. Il faut $x\geq0$ et $40-2x\geq0$, donc $0\leq x\leq20$.
2. $A(x)=x(40-2x)=-2x^2+40x$.
3. $\alpha=-\dfrac{40}{-4}=10$, qui est bien dans $[0\,;20]$. $a<0$ : c'est un maximum. $A(10)=200$. L'enclos doit mesurer **10 m sur 20 m**, pour une aire de **200 m²**.
%% -200+400===200

@@ retenir

Le sommet a pour abscisse $\alpha=-\dfrac b{2a}$ et pour ordonnée $f(\alpha)$.
$a>0$ : minimum. $a<0$ : maximum.
Dans un problème, on vérifie que $\alpha$ appartient à l'intervalle autorisé.

# 7 | Choisir la bonne forme

> Résoudre un problème en choisissant la forme développée, factorisée ou canonique.

Tu connais maintenant trois outils. Le plus difficile n'est pas de calculer, c'est de choisir celui qui répond à la question en une ligne.

| Question posée | Forme à utiliser |
|---|---|
| Calculer $f(0)$, résoudre $f(x)=c$ | développée |
| Résoudre $f(x)=0$, étudier le signe | factorisée |
| Maximum, minimum, variations, $f(x)=k$ | canonique |

:::exemple Une fonction, quatre questions
$f(x)=x^2-6x+5=(x-1)(x-5)=(x-3)^2-4$.
- $f(x)=0$ : forme factorisée, $x=1$ ou $x=5$.
- $f(x)=5$ : forme développée, $x^2-6x=0$, soit $x(x-6)=0$, donc $x=0$ ou $x=6$.
- $f(x)=12$ : forme canonique, $(x-3)^2=16$, donc $x=7$ ou $x=-1$.
- Minimum : forme canonique, $-4$ en $3$.
:::
%% [0,2,9].every(x=>x*x-6*x+5===(x-1)*(x-5)&&(x-1)*(x-5)===(x-3)**2-4) && 49-42+5===12

:::methode Factoriser : du plus rapide au plus lent
- Un facteur commun : $3x^2-6x=3x(x-2)$.
- Une identité remarquable : $4x^2-9=(2x-3)(2x+3)$.
- Une racine évidente, ou la somme et le produit.
- En dernier, le discriminant.
:::

Pour mettre un problème en équation : nommer l'inconnue **avec son unité**, donner ses valeurs possibles, traduire la phrase, résoudre, puis **répondre à la question posée**.

@@ pieges

- **Développer une expression déjà factorisée.** Si on te demande $(x-1)(x-5)=0$, ne développe surtout pas.
- **« Produit égal à 3 » ne donne rien.** $(x-1)(x-5)=3$ n'entraîne pas $x-1=3$ ou $x-5=3$. La règle ne marche qu'avec $0$.
- **$(x-3)^2=16$ a deux solutions.** N'oublie pas $x-3=-4$.
- **Garder une solution impossible.** Une longueur négative, un nombre de personnes à virgule : on élimine, et on l'écrit.

@@ 1 Quel outil ?

Pour chaque équation, dis quelle méthode est la plus rapide, puis résous.

1. $5x^2-20x=0$
2. $x^2=49$
3. $(2x-1)(x+3)=0$
4. $(x+2)^2=25$

==

1. Facteur commun : $5x(x-4)=0$, donc $x=0$ ou $x=4$.
2. Identité remarquable ou racine carrée : $x=7$ ou $x=-7$.
3. Produit nul : $x=\dfrac12$ ou $x=-3$.
4. Carré : $x+2=5$ ou $x+2=-5$, donc $x=3$ ou $x=-7$.

@@ 2 Une même fonction sous trois angles

On donne $f(x)=-2(x-1)^2+18$.

1. Développe $f(x)$, puis factorise $f(x)$ (pense à $a^2-b^2$).
2. En choisissant chaque fois la meilleure forme, donne : le maximum de $f$, les solutions de $f(x)=0$, celles de $f(x)=16$, et le signe de $f$.

==

1. $f(x)=-2(x^2-2x+1)+18=-2x^2+4x+16$. $f(x)=-2[(x-1)^2-9]=-2(x-1-3)(x-1+3)=-2(x-4)(x+2)$.
2. Maximum : **18**, atteint en $1$ (canonique). $f(x)=0$ : $x=4$ ou $x=-2$ (factorisée). $f(x)=16$ : $-2x^2+4x=0$, soit $-2x(x-2)=0$, donc $x=0$ ou $x=2$ (développée). Signe : $a<0$, donc positif sur $]-2\,;4[$ et négatif à l'extérieur.
%% [0,3,5].every(x=>-2*(x-1)**2+18===-2*x*x+4*x+16&&-2*(x-1)**2+18===-2*(x-4)*(x+2))

@@ 2 Le prix de la place

Une salle vend 200 places à 20 €. On sait que chaque baisse de 1 € attire 20 spectateurs de plus. On note $x$ le nombre d'euros de baisse, avec $0\leq x\leq20$.

1. Exprime le prix d'une place et le nombre de spectateurs en fonction de $x$.
2. Montre que la recette est $R(x)=-20x^2+200x+4000$.
3. Quel prix donne la recette la plus grande ? Quelle est cette recette ?

==

1. Prix : $20-x$. Spectateurs : $200+20x$.
2. $R(x)=(20-x)(200+20x)=4000+400x-200x-20x^2=-20x^2+200x+4000$.
3. $\alpha=-\dfrac{200}{-40}=5$. $a<0$, donc maximum en $5$ : la place à **15 €**. $R(5)=15\times300=$ **4 500 €**.
%% -20*25+1000+4000===4500 && 15*300===4500

@@ retenir

Développée pour $f(0)$ et $f(x)=c$, factorisée pour les zéros et le signe, canonique pour l'extremum et $f(x)=k$.
Un produit nul se résout ; un produit égal à autre chose que zéro, non.
Toujours finir par une phrase qui répond au problème.

# 8 | Raisonner : si… alors…

> Utiliser l'implication, la réciproque, la contraposée et le contre-exemple, avec le vocabulaire des ensembles.

« S'il pleut, je prends mon parapluie. » Si tu me vois avec un parapluie, pleut-il ? Pas forcément. Toute la logique est là.

### Les ensembles

$x\in A$ : $x$ **appartient** à $A$. $A\subset B$ : tous les éléments de $A$ sont dans $B$. $A\cap B$ : dans $A$ **et** dans $B$. $A\cup B$ : dans $A$ **ou** dans $B$ (ou les deux). $\overline A$ : tout ce qui n'est pas dans $A$. $\varnothing$ : l'ensemble vide. $\text{Card}(A)$ : le nombre d'éléments de $A$.

### L'implication

:::def Implication « si P, alors Q », notée $P\Rightarrow Q$
Chaque fois que $P$ est vraie, $Q$ l'est aussi. On dit que $P$ est une condition **suffisante** pour $Q$, et que $Q$ est une condition **nécessaire** pour $P$.
:::

| Nom | Énoncé | Vrai en même temps que $P\Rightarrow Q$ ? |
|---|---|---|
| Réciproque | si Q, alors P | pas forcément |
| Contraposée | si non Q, alors non P | toujours |
| Équivalence $P\Leftrightarrow Q$ | l'implication et sa réciproque | les deux sont vraies |

:::exemple
« Si $x=3$, alors $x^2=9$ » est vraie. Sa réciproque « si $x^2=9$, alors $x=3$ » est **fausse** : $x=-3$ est un **contre-exemple**. Sa contraposée « si $x^2\neq9$, alors $x\neq3$ » est vraie.
:::

### Quatre façons de démontrer

- **Directement** : on part de $P$ et on arrive à $Q$.
- **Par contraposée** : on montre « non Q entraîne non P ».
- **Par disjonction des cas** : on traite chaque cas (pair, impair).
- **Par l'absurde** : on suppose le contraire et on arrive à une impossibilité.

@@ pieges

- **Confondre implication et réciproque.** C'est l'erreur de logique la plus fréquente, en maths comme dans la vie.
- **Un exemple ne prouve pas une phrase générale.** Mais un seul contre-exemple suffit à la détruire.
- **La négation de « tous » est « au moins un ne… pas ».** Pas « aucun ».
- **La négation de « et » donne « ou ».** Le contraire de « $x>0$ et $x<5$ » est « $x\leq0$ ou $x\geq5$ ».
- **Le « ou » mathématique autorise les deux à la fois.**

@@ 1 Vrai ou faux ?

Dis si la phrase est vraie. Si elle est fausse, donne un contre-exemple.

1. Si $x>2$, alors $x^2>4$.
2. Si $x^2>4$, alors $x>2$.
3. Tous les nombres premiers sont impairs.
4. $\{1\,;3\}\subset\{1\,;2\,;3\}$

==

1. **Vraie** : la fonction carré est croissante sur les positifs.
2. **Fausse** : $x=-5$ donne $x^2=25>4$, mais $-5<2$.
3. **Fausse** : $2$ est premier et pair.
4. **Vraie** : $1$ et $3$ sont tous deux dans $\{1\,;2\,;3\}$.

@@ 2 Contraposée et négation

1. Écris la réciproque et la contraposée de : « si un quadrilatère est un carré, alors c'est un losange ». Laquelle est vraie ?
2. Écris la négation de « tous les élèves de la classe ont un vélo ».
3. « Avoir 18 ans est une condition … pour voter en France. » Complète par *nécessaire* ou *suffisante* et justifie.

==

1. Réciproque : « si c'est un losange, alors c'est un carré », **fausse** (un losange peut être aplati). Contraposée : « si ce n'est pas un losange, alors ce n'est pas un carré », **vraie**, comme la phrase de départ.
2. « **Au moins un** élève de la classe n'a pas de vélo. »
3. **Nécessaire** : il faut avoir 18 ans, mais cela ne suffit pas. Il faut aussi, par exemple, avoir la nationalité et être inscrit sur les listes.

@@ 2 Pair ou impair ?

1. Démontre que si $n$ est impair, alors $n^2$ est impair (écris $n=2k+1$).
2. Déduis-en, sans nouveau calcul, que si $n^2$ est pair, alors $n$ est pair. Quel raisonnement utilises-tu ?
3. Montre, par disjonction des cas, que $n(n+1)$ est toujours pair.

==

1. $n^2=(2k+1)^2=4k^2+4k+1=2(2k^2+2k)+1$ : c'est bien un nombre impair.
2. C'est la **contraposée** de la première phrase : « non ($n^2$ impair) entraîne non ($n$ impair) ». Elle est donc vraie aussi.
3. Si $n$ est pair, le produit contient un facteur pair : il est pair. Si $n$ est impair, alors $n+1$ est pair, et le produit est encore pair. Dans tous les cas, $n(n+1)$ est pair.

@@ retenir

$P\Rightarrow Q$ et sa contraposée disent la même chose. La réciproque, c'est une autre phrase à vérifier.
Un contre-exemple suffit pour prouver qu'une phrase générale est fausse.
Nécessaire : il le faut. Suffisant : cela suffit.
