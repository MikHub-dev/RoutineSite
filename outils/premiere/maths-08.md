# 29 | Fonctions paires, impaires et symétries

> Reconnaître la parité d'une fonction et s'en servir pour gagner du temps.

Certaines courbes ont un miroir. Le repérer divise le travail par deux.

:::def Parité
$f$ est définie sur un ensemble symétrique par rapport à $0$ (par exemple $\mathbb R$ ou $[-5\,;5]$).
- $f$ est **paire** si, pour tout $x$, $f(-x)=f(x)$. Sa courbe est symétrique par rapport à l'**axe des ordonnées**.
- $f$ est **impaire** si, pour tout $x$, $f(-x)=-f(x)$. Sa courbe est symétrique par rapport à l'**origine**.
:::

| Paires | Impaires | Ni l'une ni l'autre |
|---|---|---|
| $x^2$ ; $x^4$ ; valeur absolue ; constantes | $x$ ; $x^3$ ; $\dfrac1x$ | $x+1$ ; $x^2+x$ |

!courbe f=x*x*x-3*x ; -2.5,2.5,-4,4 ; point -1,2,A ; point 1,-2,B ; alt Courbe d'une fonction impaire, symétrique par rapport à l'origine ; legende La fonction qui à x associe x³ − 3x est impaire : A et B sont symétriques par rapport à l'origine.

:::methode Étudier la parité
1. Vérifier que l'ensemble de définition est symétrique.
2. Calculer $f(-x)$, avec des parenthèses.
3. Comparer à $f(x)$ et à $-f(x)$.
:::

:::exemple $f(x)=x^3-3x$
$f(-x)=(-x)^3-3(-x)=-x^3+3x=-(x^3-3x)=-f(x)$. $f$ est **impaire**.
:::

### À quoi ça sert ?

On étudie la fonction sur $[0\,;+\infty[$ et on complète par symétrie. Si $f$ est paire et croissante sur $[0\,;+\infty[$, elle est **décroissante** sur $]-\infty\,;0]$. Si $f$ est impaire et croissante d'un côté, elle est croissante de l'autre aussi.

@@ pieges

- **Tester une seule valeur ne prouve pas la parité.** $f(-1)=f(1)$ ne suffit pas. Par contre, $f(-1)\neq f(1)$ suffit pour dire « pas paire ».
- **Non paire ne veut pas dire impaire.** La plupart des fonctions ne sont ni l'une ni l'autre.
- **$(-x)^2=x^2$ mais $(-x)^3=-x^3$.**
- **Vérifier l'ensemble de définition.** $\sqrt x$ n'est définie que d'un côté : la question ne se pose même pas.
- **Une fonction impaire définie en $0$ vérifie $f(0)=0$.** Sinon, elle n'est pas impaire.

@@ 1 Paire, impaire ou rien ?

1. $f(x)=3x^2+5$
2. $g(x)=x^3+x$
3. $k(x)=x^2-2x$
4. $m(x)=\dfrac{1}{x^2+1}$

==

1. $f(-x)=3x^2+5=f(x)$ : **paire**.
2. $g(-x)=-x^3-x=-g(x)$ : **impaire**.
3. $k(1)=-1$ et $k(-1)=3$ : ni égaux ni opposés, donc **ni l'une ni l'autre**.
4. $m(-x)=m(x)$ : **paire**.

@@ 2 Compléter grâce à la symétrie

$f$ est définie sur $[-6\,;6]$. Elle est impaire. On sait que $f(2)=5$, que $f(6)=1$, que $f$ est croissante sur $[0\,;2]$ et décroissante sur $[2\,;6]$.

1. Donne $f(0)$, $f(-2)$ et $f(-6)$.
2. Donne le sens de variation de $f$ sur $[-6\,;-2]$ puis sur $[-2\,;0]$.
3. Quel est le minimum de $f$ sur $[-6\,;6]$ ?

==

1. $f(0)=0$, $f(-2)=-5$, $f(-6)=-1$.
2. La symétrie par rapport à l'origine garde le sens de variation : décroissante sur $[-6\,;-2]$, croissante sur $[-2\,;0]$.
3. **−5**, atteint en $-2$.

@@ 2 Parité et dérivée

1. Dérive $f(x)=x^4-2x^2$ (paire). Étudie la parité de $f'$.
2. Dérive $g(x)=x^3-3x$ (impaire). Étudie la parité de $g'$.
3. Quelle conjecture peux-tu faire ? Explique-la avec les pentes des tangentes.

==

1. $f'(x)=4x^3-4x$, qui est **impaire**.
2. $g'(x)=3x^2-3$, qui est **paire**.
3. Conjecture : la dérivée d'une fonction paire est impaire, et celle d'une fonction impaire est paire. Dans un miroir vertical, une montée devient une descente : les pentes changent de signe. Avec une symétrie centrale, une montée reste une montée : les pentes sont égales.

@@ retenir

Paire : $f(-x)=f(x)$, symétrie par rapport à l'axe des ordonnées.
Impaire : $f(-x)=-f(x)$, symétrie par rapport à l'origine.
On étudie sur $[0\,;+\infty[$, puis on complète.

# 30 | Le signe de la dérivée donne les variations

> Dresser le tableau de variations d'une fonction grâce à sa dérivée.

C'est le résultat le plus utile de l'année. Si la pente est positive partout, la courbe monte. Il suffit donc d'étudier le **signe** de $f'$.

:::prop Théorème (admis)
$f$ est dérivable sur un intervalle $I$.
- Si $f'(x)>0$ sur $I$ (sauf peut-être en quelques points où elle est nulle), $f$ est strictement croissante sur $I$.
- Si $f'(x)<0$ sur $I$ (sauf peut-être en quelques points), $f$ est strictement décroissante sur $I$.
- Si $f'(x)=0$ partout sur $I$, $f$ est constante sur $I$.
:::

:::methode L'étude complète
1. Calculer $f'(x)$ et la **factoriser**.
2. Étudier le signe de $f'(x)$ : affine, second degré ou produit.
3. Dresser le tableau : une ligne pour $f'$, une ligne pour $f$.
4. Calculer les valeurs aux changements de sens.
:::

:::exemple $f(x)=x^3-3x^2-9x+5$
$f'(x)=3x^2-6x-9=3(x+1)(x-3)$. Trinôme avec $a>0$ : positif à l'extérieur des racines.

| $x$ | $-\infty$ | | $-1$ | | $3$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| $f'(x)$ | | + | 0 | − | 0 | + | |
| $f$ | | ↗ | 10 | ↘ | −22 | ↗ | |
:::

!courbe f=x*x*x-3*x*x-9*x+5 ; -4,6,-25,14 ; point -1,10,A ; point 3,-22,B ; alt Courbe d'une fonction du troisième degré qui monte, descend puis remonte ; legende La courbe monte jusqu'en A, descend jusqu'en B, puis remonte.

@@ pieges

- **Signe de $f'$, variations de $f$.** On ne mélange pas : « $f'$ est positive » donne « $f$ est croissante », pas « $f$ est positive ».
- **Dans la ligne de $f$, on écrit $f(-1)$**, pas $f'(-1)$.
- **Croissante sur chaque morceau, pas sur la réunion.** On ne dit pas que $\frac1x$ est décroissante sur $\mathbb R$ privé de $0$ : elle passe de $-1$ à $1$ entre $-1$ et $1$.
- **Une dérivée nulle en un seul point ne casse rien.** $x^3$ est strictement croissante sur $\mathbb R$, alors que sa dérivée vaut $0$ en $0$.
- **Factoriser avant tout.** Le signe d'une somme est difficile, celui d'un produit est facile.

@@ 1 Deux tableaux

Dresse le tableau de variations.

1. $f(x)=x^2-6x+4$
2. $g(x)=x^3+3x$

==

1. $f'(x)=2x-6$, négatif avant $3$, positif après. $f$ décroît sur $]-\infty\,;3]$, croît sur $[3\,;+\infty[$. Valeur en $3$ : $f(3)=-5$.
2. $g'(x)=3x^2+3>0$ : $g$ est **strictement croissante sur $\mathbb R$**.

@@ 2 Un quotient

On pose $f(x)=\dfrac{x^2+4}{x}$ sur $]0\,;+\infty[$.

1. Montre que $f'(x)=\dfrac{(x-2)(x+2)}{x^2}$.
2. Dresse le tableau de variations.
3. Montre que, pour tout $x>0$, $f(x)\geq4$.

==

1. $f'(x)=\dfrac{2x\times x-(x^2+4)}{x^2}=\dfrac{x^2-4}{x^2}$, puis identité remarquable.
2. Pour $x>0$, $x^2$ et $x+2$ sont positifs : le signe est celui de $x-2$. $f$ décroît sur $]0\,;2]$ puis croît sur $[2\,;+\infty[$. $f(2)=4$.
3. La plus petite valeur est $f(2)=4$, donc $f(x)\geq4$ partout.

@@ 2 Lire à l'envers

Voici le tableau de signes de la **dérivée** d'une fonction $f$ définie sur $[-4\,;5]$.

| $x$ | $-4$ | | $-1$ | | $2$ | | $5$ |
|---|---|---|---|---|---|---|---|
| $f'(x)$ | | − | 0 | + | 0 | + | |

1. Donne les variations de $f$.
2. $f$ a-t-elle un maximum ou un minimum en $2$ ? Explique.
3. Compare $f(0)$ et $f(3)$, puis $f(-4)$ et $f(-2)$.

==

1. $f$ décroît sur $[-4\,;-1]$, puis croît sur $[-1\,;5]$ tout entier.
2. **Non** : la dérivée s'annule en $2$ mais **ne change pas de signe**. La courbe fait seulement une pause horizontale.
3. $0<3$ dans la zone croissante : $f(0)<f(3)$. $-4<-2$ dans la zone décroissante : $f(-4)>f(-2)$.

@@ retenir

$f'>0$ : $f$ monte. $f'<0$ : $f$ descend.
Méthode : dériver, factoriser, signe, tableau, valeurs.
Une dérivée nulle sans changement de signe ne donne ni maximum ni minimum.

# 31 | Extremums : les sommets et les creux

> Trouver le maximum et le minimum d'une fonction.

:::def Extremums
- $f$ a un **maximum** en $a$ sur $I$ si, pour tout $x$ de $I$, $f(x)\leq f(a)$.
- $f$ a un **minimum** en $a$ sur $I$ si, pour tout $x$ de $I$, $f(x)\geq f(a)$.
- L'extremum est **local** si c'est vrai seulement au voisinage de $a$ : un petit sommet à côté d'une plus haute montagne.
:::

:::prop Le lien avec la dérivée
Soit $a$ un point à l'intérieur de $I$, et $f$ dérivable.
- Si $f$ a un extremum local en $a$, alors $f'(a)=0$.
- Si $f'$ s'annule en $a$ **en changeant de signe**, alors $f$ a un extremum local en $a$.
:::

La réciproque de la première phrase est fausse. Pour $f(x)=x^3$, $f'(0)=0$, mais la courbe continue de monter : pas d'extremum.

:::methode Maximum et minimum sur un intervalle $[a\,;b]$
1. Dresser le tableau de variations.
2. Comparer les valeurs aux extremums locaux **et aux deux bornes**.
:::

:::exemple $f(x)=x^3-12x$ sur $[-3\,;5]$
$f'(x)=3x^2-12=3(x-2)(x+2)$.

| $x$ | $-3$ | | $-2$ | | $2$ | | $5$ |
|---|---|---|---|---|---|---|---|
| $f'(x)$ | | + | 0 | − | 0 | + | |
| $f$ | 9 | ↗ | 16 | ↘ | −16 | ↗ | 65 |

Maximum : **65**, atteint en $5$, au bord. Le $16$ n'est qu'un maximum local. Minimum : **−16**, atteint en $2$.
:::

@@ pieges

- **Oublier les bornes.** Dans l'exemple, le vrai maximum est au bord et la dérivée n'y est pas nulle ($f'(5)=63$).
- **« Le maximum est 5 » ou « 65 » ?** Le maximum est la **valeur** $65$. Il est **atteint en** $5$.
- **$f'(a)=0$ ne suffit pas.** Il faut un changement de signe.
- **Un extremum peut ne pas exister.** Sur $\mathbb R$, $x^3$ n'a ni maximum ni minimum.

@@ 1 Lire un tableau

| $x$ | $0$ | | $3$ | | $7$ | | $10$ |
|---|---|---|---|---|---|---|---|
| $f$ | 4 | ↘ | −1 | ↗ | 8 | ↘ | 6 |

1. Donne le maximum et le minimum de $f$ sur $[0\,;10]$, et où ils sont atteints.
2. Donne le maximum de $f$ sur $[0\,;3]$.
3. Combien l'équation $f(x)=0$ a-t-elle de solutions ?

==

1. Maximum **8**, atteint en $7$. Minimum **−1**, atteint en $3$.
2. **4**, atteint en $0$.
3. **Deux** : une entre $0$ et $3$ (de $4$ à $-1$), une entre $3$ et $7$ (de $-1$ à $8$).

@@ 2 Étude complète sur un intervalle

On pose $f(x)=x^3-6x^2+9x+1$ sur $[0\,;5]$.

1. Calcule et factorise $f'(x)$.
2. Dresse le tableau de variations, bornes comprises.
3. Donne le maximum et le minimum sur $[0\,;5]$.

==

1. $f'(x)=3x^2-12x+9=3(x-1)(x-3)$.
2. $f(0)=1$ ; $f(1)=5$ ; $f(3)=1$ ; $f(5)=125-150+45+1=21$. $f$ croît sur $[0\,;1]$, décroît sur $[1\,;3]$, croît sur $[3\,;5]$.
3. Maximum **21**, atteint en $5$. Minimum **1**, atteint en $0$ **et** en $3$.

@@ 2 Trouver les coefficients

$f(x)=x^3+ax^2+bx+2$ a un extremum local en $1$ et un autre en $-3$.

1. Traduis ces informations avec $f'$.
2. Trouve $a$ et $b$.
3. Précise s'il s'agit d'un maximum ou d'un minimum en chaque point.

==

1. $f'(1)=0$ et $f'(-3)=0$, avec $f'(x)=3x^2+2ax+b$.
2. $f'(x)=3(x-1)(x+3)=3x^2+6x-9$. Donc $2a=6$ et $b=-9$ : $a=3$, $b=-9$.
3. $f'$ est positive avant $-3$, négative entre $-3$ et $1$, positive après. **Maximum local en −3**, **minimum local en 1**.

@@ retenir

Extremum à l'intérieur : la dérivée s'annule en changeant de signe.
Sur $[a\,;b]$, toujours comparer avec les valeurs aux bornes.
Le maximum est une valeur ; on dit ensuite où il est atteint.

# 32 | Optimiser : trouver le meilleur choix

> Modéliser un problème par une fonction et trouver sa valeur optimale.

La plus grande boîte avec un carton donné, le trajet le plus rapide, le bénéfice le plus élevé : ce sont des problèmes d'**optimisation**.

:::methode En cinq étapes
1. Choisir la variable $x$, et dire entre quelles valeurs elle peut varier.
2. Exprimer la quantité à optimiser en fonction de $x$ **seulement**.
3. Dériver et étudier le signe.
4. Lire l'extremum sur le tableau.
5. Répondre avec une phrase et une unité.
:::

:::exemple La boîte sans couvercle
Dans un carton carré de 12 cm de côté, on coupe un carré de côté $x$ à chaque coin, puis on relève les bords.

```svg
<svg viewBox="0 0 340 165" style="width:100%;max-width:420px" role="img" aria-label="Un carré de 12 centimètres avec quatre petits carrés découpés aux coins, puis la boîte obtenue"><rect x="15" y="15" width="130" height="130" fill="rgba(140,180,255,.15)" stroke="#8cb4ff" stroke-width="2"/><g fill="rgba(240,120,120,.35)" stroke="#f07878" stroke-dasharray="4 3"><rect x="15" y="15" width="28" height="28"/><rect x="117" y="15" width="28" height="28"/><rect x="15" y="117" width="28" height="28"/><rect x="117" y="117" width="28" height="28"/></g><g fill="#e8eaf2" font-size="13" text-anchor="middle"><text x="29" y="34">x</text><text x="80" y="11">12</text><text x="80" y="85">12 − 2x</text></g><g fill="rgba(125,211,160,.15)" stroke="#7dd3a0" stroke-width="2"><path d="M195 75h85v45h-85z"/><path d="M280 75l35-28v45l-35 28z"/><path d="M195 75l35-28h85l-35 28z"/></g><text x="186" y="102" fill="#e8eaf2" font-size="13" text-anchor="middle">x</text></svg>
```

Le fond a pour côté $12-2x$, la hauteur est $x$, avec $0<x<6$. Volume : $V(x)=x(12-2x)^2=4x^3-48x^2+144x$.

$V'(x)=12x^2-96x+144=12(x-2)(x-6)$. Sur $]0\,;6[$, $x-6<0$ : $V'$ est positive avant $2$, négative après. Le volume est maximal pour $x=2$ cm : $V(2)=2\times64=128$ cm³.
:::

### Quand il y a deux inconnues

On utilise la **contrainte** pour en éliminer une. Exemple : une aire de 100 m² impose $xy=100$, donc $y=\dfrac{100}x$.

@@ pieges

- **Une seule variable avant de dériver.** S'il reste $x$ et $y$, il manque une étape.
- **L'intervalle compte.** Une longueur est positive, un côté découpé est limité par le carton.
- **Vérifier que c'est bien un maximum** (ou un minimum), avec le signe de $V'$.
- **Répondre à la question posée.** Demande-t-on $x$, les dimensions, ou la valeur optimale ?

@@ 1 L'enclos contre le mur

On dispose de 40 m de grillage pour faire un enclos rectangulaire contre un mur. Le mur sert de quatrième côté. On note $x$ la longueur des deux côtés perpendiculaires au mur.

1. Exprime le troisième côté, puis l'aire $A(x)$.
2. Pour quel $x$ l'aire est-elle maximale ? Donne les dimensions et l'aire.

==

1. Troisième côté : $40-2x$. $A(x)=x(40-2x)=40x-2x^2$, avec $0<x<20$.
2. $A'(x)=40-4x$, positive avant $10$, négative après. Maximum en $x=10$ : enclos de **10 m sur 20 m**, aire **200 m²**.

@@ 2 Le jardin clôturé

Un jardin rectangulaire doit avoir une aire de 144 m². On veut la clôture la plus courte. On note $x$ un côté.

1. Exprime l'autre côté, puis le périmètre $P(x)$, pour $x>0$.
2. Montre que $P'(x)=\dfrac{2(x-12)(x+12)}{x^2}$.
3. Conclus.

==

1. Autre côté : $\dfrac{144}{x}$. $P(x)=2x+\dfrac{288}{x}$.
2. $P'(x)=2-\dfrac{288}{x^2}=\dfrac{2(x^2-144)}{x^2}$, puis identité remarquable.
3. Pour $x>0$, signe de $x-12$ : $P$ décroît puis croît. Minimum en $x=12$ : un **carré de 12 m**, périmètre **48 m**.

@@ 2 La boîte de conserve

Une boîte cylindrique doit contenir 500 cm³. On note $r$ son rayon et $h$ sa hauteur, en cm. L'aire de métal est $S=2\pi r^2+2\pi rh$.

1. Exprime $h$ en fonction de $r$, puis montre que $S(r)=2\pi r^2+\dfrac{1000}{r}$.
2. Calcule $S'(r)$ et montre qu'elle s'annule quand $r^3=\dfrac{250}{\pi}$.
3. Calcule $r$ et $h$ au dixième. Que remarques-tu ?

==

1. $\pi r^2h=500$, donc $h=\dfrac{500}{\pi r^2}$ et $2\pi rh=\dfrac{1000}{r}$.
2. $S'(r)=4\pi r-\dfrac{1000}{r^2}=\dfrac{4\pi r^3-1000}{r^2}$. Elle s'annule quand $r^3=\dfrac{1000}{4\pi}=\dfrac{250}{\pi}$. Elle est négative avant, positive après : c'est un minimum.
3. $r\approx$ **4,3 cm** et $h\approx$ **8,6 cm** : la hauteur est égale au diamètre.
%% abs(Math.cbrt(250/Math.PI)-4.301)<0.001 && abs(500/(Math.PI*Math.cbrt(250/Math.PI)**2)-8.603)<0.001

@@ retenir

Choisir $x$ et son intervalle, tout exprimer avec $x$, dériver, conclure avec une unité.
Une contrainte (aire, volume, longueur imposée) sert à éliminer la deuxième inconnue.
On justifie le maximum ou le minimum par le signe de la dérivée.
