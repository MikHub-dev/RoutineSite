# 42 | Le radian et la longueur d'un arc

> Mesurer un angle en radians et calculer une longueur d'arc.

Le degré est un choix humain : 360, c'est pratique, mais arbitraire. Le **radian** vient du cercle lui-même. On prend un cercle de rayon 1 et on mesure l'angle par la longueur de l'arc.

:::def Radian
Sur un cercle de rayon $1$, un angle mesure $\theta$ **radians** s'il intercepte un arc de longueur $\theta$. Le tour complet fait donc $2\pi$ radians.
:::

| Degrés | 0 | 30 | 45 | 60 | 90 | 180 | 360 |
|---|---|---|---|---|---|---|---|
| Radians | $0$ | $\dfrac\pi6$ | $\dfrac\pi4$ | $\dfrac\pi3$ | $\dfrac\pi2$ | $\pi$ | $2\pi$ |

:::methode Convertir
Tout part de $180°=\pi$ rad.
- Degrés vers radians : on multiplie par $\dfrac{\pi}{180}$.
- Radians vers degrés : on multiplie par $\dfrac{180}{\pi}$. Ou bien on remplace $\pi$ par $180°$.
:::

:::exemple Dans les deux sens
$150°=150\times\dfrac\pi{180}=\dfrac{5\pi}6$. Et $\dfrac{3\pi}4=\dfrac{3\times180}4=135°$.
Un radian vaut $\dfrac{180}\pi\approx57{,}3°$.
:::

:::prop Arc et secteur
Sur un cercle de rayon $R$, un angle $\theta$ **en radians** donne :
- un arc de longueur $\ell=R\theta$
- un secteur (une part de tarte) d'aire $\dfrac{R^2\theta}2$
:::

@@ pieges

- **$\ell=R\theta$ ne marche qu'en radians.** Avec des degrés, le résultat est absurde.
- **La calculatrice a deux modes.** Pour ce chapitre, mets-la en radians. Test : $\sin\left(\frac\pi2\right)$ doit donner $1$.
- **$\pi$ n'est pas « 180 ».** $\pi\approx3{,}14$. C'est « $\pi$ radians » qui valent 180 degrés.
- **On garde $\pi$ dans les résultats exacts.** $\frac\pi6$ est plus précis que $0{,}52$.

@@ 1 Conversions

1. Convertis en radians : $120°$, $225°$, $15°$.
2. Convertis en degrés : $\dfrac{2\pi}5$, $\dfrac{7\pi}6$, $\dfrac\pi{12}$.

==

1. $\dfrac{2\pi}3$ ; $\dfrac{5\pi}4$ ; $\dfrac\pi{12}$.
2. $72°$ ; $210°$ ; $15°$.

@@ 2 La grande roue

Une grande roue a un rayon de 25 m et tourne régulièrement. Elle fait un tour en 8 minutes.

1. De quel angle, en radians, tourne-t-elle en 3 minutes ?
2. Quelle distance parcourt une cabine pendant ce temps ?
3. Quelle est la vitesse d'une cabine, en m/s ?

==

1. $\dfrac38\times2\pi=\dfrac{3\pi}4$.
2. $25\times\dfrac{3\pi}4\approx$ **58,9 m**.
3. $\dfrac{58{,}9}{180}\approx$ **0,33 m/s**.
%% abs(25*3*Math.PI/4-58.905)<0.001 && abs(58.905/180-0.327)<0.001

@@ 2 La part de pizza

Une pizza de rayon 16 cm est coupée en parts égales. Une part a un bord arrondi de 12,6 cm.

1. Quel est l'angle d'une part, en radians puis en degrés ?
2. Combien y a-t-il de parts ?
3. Quelle est l'aire d'une part ?

==

1. $\theta=\dfrac{\ell}R=\dfrac{12{,}6}{16}\approx0{,}79$ rad, soit environ **45°**.
2. $360\div45=$ **8 parts**.
3. $\dfrac{R^2\theta}{2}=\dfrac{256\times0{,}7875}{2}\approx$ **101 cm²**.
%% abs(12.6/16*180/Math.PI-45.1)<0.1 && abs(256*12.6/16/2-100.8)<1e-9

@@ retenir

$180°=\pi$ radians ; tour complet $=2\pi$.
Longueur d'arc : $\ell=R\theta$ avec $\theta$ en radians.
Calculatrice en mode radian pour tout le chapitre.

# 43 | Enrouler la droite sur le cercle

> Placer sur le cercle trigonométrique le point associé à un réel.

:::def Cercle trigonométrique
C'est le cercle de centre $O$ et de rayon $1$, parcouru dans le sens **direct** : le sens contraire des aiguilles d'une montre. Le départ est le point $I(1\,;0)$.
:::

Imagine une ficelle graduée, infinie, collée en $I$. On l'enroule autour du cercle. Chaque nombre réel $x$ arrive sur un point $M$ : son **image** sur le cercle.

- $x>0$ : on tourne dans le sens direct.
- $x<0$ : on tourne dans l'autre sens.
- Un tour fait $2\pi$ : $x$ et $x+2\pi$ arrivent au **même point**.

```svg
<svg viewBox="0 0 320 280" style="width:100%;max-width:380px" role="img" aria-label="Cercle trigonométrique avec les points associés à pi sur 6, pi sur 4, pi sur 3, pi sur 2, 2 pi sur 3, pi et moins pi sur 2"><circle cx="160" cy="140" r="95" fill="none" stroke="#8cb4ff" stroke-width="2.5"/><path d="M40 140h240M160 25v230" stroke="#6b7390"/><g fill="#f0b84f"><circle cx="255" cy="140" r="4.5"/><circle cx="242.3" cy="92.5" r="4.5"/><circle cx="227.2" cy="72.8" r="4.5"/><circle cx="207.5" cy="57.7" r="4.5"/><circle cx="160" cy="45" r="4.5"/><circle cx="112.5" cy="57.7" r="4.5"/><circle cx="65" cy="140" r="4.5"/><circle cx="160" cy="235" r="4.5"/></g><g fill="#e8eaf2" font-size="14"><text x="262" y="134">I (0)</text><text x="250" y="90">π/6</text><text x="234" y="68">π/4</text><text x="212" y="48">π/3</text><text x="166" y="36">π/2</text><text x="78" y="48">2π/3</text><text x="44" y="134">π</text><text x="166" y="254">−π/2</text></g><path d="M282 175a130 130 0 0 1-16 38" fill="none" stroke="#7dd3a0" stroke-width="0"/><path d="M268 60a130 130 0 0 0-30-32" fill="none" stroke="#7dd3a0" stroke-width="2.5"/><path d="M238 28l12 1-5 10z" fill="#7dd3a0"/><text x="262" y="38" fill="#7dd3a0" font-size="13">sens direct</text></svg>
```

:::methode Placer un grand nombre
On enlève des tours complets, c'est-à-dire des multiples de $2\pi$.
$\dfrac{17\pi}4=\dfrac{16\pi}4+\dfrac\pi4=4\pi+\dfrac\pi4$ : deux tours, puis $\dfrac\pi4$. Même point que $\dfrac\pi4$.
:::

:::exemple Un nombre négatif
$-\dfrac{\pi}3+2\pi=\dfrac{5\pi}3$ : les deux réels donnent le même point, dans le quart en bas à droite.
:::

@@ pieges

- **Un tour, c'est $2\pi$, pas $\pi$.** Enlever $\pi$ mène au point opposé.
- **Même dénominateur pour enlever des tours.** $2\pi=\dfrac{8\pi}4=\dfrac{6\pi}3=\dfrac{12\pi}6$.
- **Le sens direct monte à droite.** On passe d'abord en haut, comme une horloge à l'envers.
- **Plus le dénominateur est grand, plus l'angle est petit.** $\frac\pi6<\frac\pi3$.

@@ 1 Même point ou non ?

Pour chaque couple, dis si les deux réels ont la même image sur le cercle.

1. $\dfrac\pi3$ et $\dfrac{7\pi}3$
2. $\dfrac\pi4$ et $-\dfrac\pi4$
3. $-\dfrac\pi2$ et $\dfrac{3\pi}2$
4. $0$ et $5\pi$

==

1. Différence $2\pi$ : **oui**.
2. Différence $\dfrac\pi2$ : **non**, ils sont symétriques par rapport à l'axe horizontal.
3. Différence $2\pi$ : **oui**.
4. Différence $5\pi$, soit deux tours et demi : **non**, points opposés.

@@ 2 Ramener entre $-\pi$ et $\pi$

Trouve le réel de $]-\pi\,;\pi]$ qui a la même image.

1. $\dfrac{13\pi}6$
2. $\dfrac{11\pi}4$
3. $-\dfrac{20\pi}3$

==

1. $\dfrac{13\pi}6-2\pi=\dfrac\pi6$.
2. $\dfrac{11\pi}4-\dfrac{8\pi}4=\dfrac{3\pi}4$.
3. On ajoute trois tours : $-\dfrac{20\pi}3+\dfrac{18\pi}3=-\dfrac{2\pi}3$.

@@ 2 Polygones sur le cercle

1. On place les images de $0$, $\dfrac{2\pi}3$ et $\dfrac{4\pi}3$. Quelle figure obtient-on ?
2. Donne trois réels de $[0\,;2\pi[$ qui, avec $\dfrac\pi4$, forment un carré.
3. Un robot part de $I$ et avance de $\dfrac{5\pi}6$ à chaque étape. Au bout de combien d'étapes revient-il en $I$ pour la première fois ?

==

1. Les points sont espacés d'un tiers de tour : **triangle équilatéral**.
2. On ajoute $\dfrac\pi2$ à chaque fois : $\dfrac{3\pi}4$, $\dfrac{5\pi}4$, $\dfrac{7\pi}4$.
3. Il faut que $n\times\dfrac{5\pi}6$ soit un multiple de $2\pi$, donc que $\dfrac{5n}{12}$ soit entier. $5$ et $12$ n'ont pas de diviseur commun : $n=$ **12 étapes** (et 5 tours).

@@ retenir

Cercle de rayon 1, départ en $I$, sens contraire des aiguilles d'une montre.
$x$ et $x+2\pi$ ont la même image.
Pour placer un grand nombre, on enlève des tours complets.

# 44 | Cosinus et sinus d'un réel

> Définir $\cos x$ et $\sin x$ avec le cercle, et connaître les valeurs remarquables.

Jusqu’ici, le cosinus vivait dans un triangle rectangle. Sur le cercle, il existe pour **tout** réel.

:::def Cosinus et sinus
Si $M$ est l'image de $x$ sur le cercle trigonométrique, alors $\cos x$ est l'**abscisse** de $M$ et $\sin x$ est son **ordonnée**.
:::

:::prop Conséquences immédiates
Pour tout réel $x$ :
- $-1\leq\cos x\leq1$ et $-1\leq\sin x\leq1$
- $\cos^2x+\sin^2x=1$ (théorème de Pythagore)
- $\cos(x+2\pi)=\cos x$ et $\sin(x+2\pi)=\sin x$
:::

| $x$ | $0$ | $\dfrac\pi6$ | $\dfrac\pi4$ | $\dfrac\pi3$ | $\dfrac\pi2$ | $\pi$ |
|---|---|---|---|---|---|---|
| $\cos x$ | $1$ | $\dfrac{\sqrt3}2$ | $\dfrac{\sqrt2}2$ | $\dfrac12$ | $0$ | $-1$ |
| $\sin x$ | $0$ | $\dfrac12$ | $\dfrac{\sqrt2}2$ | $\dfrac{\sqrt3}2$ | $1$ | $0$ |

**Pour retenir** : les trois valeurs sont $\dfrac12<\dfrac{\sqrt2}2<\dfrac{\sqrt3}2$, soit $0{,}5$ ; $0{,}71$ ; $0{,}87$. Le sinus monte de $\frac\pi6$ à $\frac\pi3$, le cosinus descend.

**D'où vient $\cos\frac\pi3=\frac12$ ?** Le triangle $OIM$ a deux côtés de longueur 1 et un angle de 60° : il est équilatéral. $M$ est donc à la verticale du milieu de $[OI]$.

:::exemple Retrouver un sinus
$\cos x=0{,}6$ et $x$ est dans $[0\,;\pi]$. $\sin^2x=1-0{,}36=0{,}64$, donc $\sin x=0{,}8$ ou $-0{,}8$. Sur $[0\,;\pi]$, on est en haut du cercle : $\sin x=0{,}8$.
:::

@@ pieges

- **Cosinus = abscisse, sinus = ordonnée.** Pas l'inverse.
- **$\cos^2x$ veut dire $(\cos x)^2$.**
- **Deux signes possibles** après une racine : on regarde où se trouve $M$.
- **$\cos$ n'est pas un nombre à simplifier.** $\dfrac{\cos x}{x}$ ne donne pas « $\cos$ », et $\cos(2x)\neq2\cos x$.
- **Échanger $\frac\pi6$ et $\frac\pi3$** : $\frac\pi6$ est un petit angle, donc petit sinus.

@@ 1 Lire et calculer

1. Donne $\sin\dfrac\pi3$ et $\cos\dfrac\pi6$.
2. Donne $\cos\dfrac{9\pi}4$, en enlevant un tour.
3. Existe-t-il $x$ tel que $\sin x=1{,}2$ ?

==

1. $\dfrac{\sqrt3}2$ pour les deux.
2. $\dfrac{9\pi}4-2\pi=\dfrac\pi4$ : $\dfrac{\sqrt2}2$.
3. **Non** : un sinus est compris entre $-1$ et $1$.

@@ 2 Relation fondamentale

1. $\sin x=-\dfrac5{13}$ et $x\in\left[-\dfrac\pi2\,;0\right]$. Calcule $\cos x$.
2. Montre que $(\cos x+\sin x)^2=1+2\cos x\sin x$.
3. Montre que $(\cos x+\sin x)^2+(\cos x-\sin x)^2=2$.

==

1. $\cos^2x=1-\dfrac{25}{169}=\dfrac{144}{169}$. Sur cet intervalle, on est à droite : $\cos x=\dfrac{12}{13}$.
2. On développe : $\cos^2x+2\cos x\sin x+\sin^2x$, et $\cos^2x+\sin^2x=1$.
3. De même, $(\cos x-\sin x)^2=1-2\cos x\sin x$. La somme vaut $2$.

@@ 2 Résoudre avec le cercle

Résous sur $]-\pi\,;\pi]$ en t'aidant d'un cercle.

1. $\cos x=\dfrac12$
2. $\sin x=\dfrac{\sqrt2}2$
3. $2\cos x+\sqrt3=0$

==

1. Deux points d'abscisse $\frac12$, en haut et en bas : $x=\dfrac\pi3$ ou $x=-\dfrac\pi3$.
2. Deux points d'ordonnée $\frac{\sqrt2}2$, à droite et à gauche : $x=\dfrac\pi4$ ou $x=\dfrac{3\pi}4$.
3. $\cos x=-\dfrac{\sqrt3}2$ : à gauche, $x=\dfrac{5\pi}6$ ou $x=-\dfrac{5\pi}6$.

@@ retenir

$\cos x$ : abscisse de $M$ ; $\sin x$ : ordonnée de $M$.
$\cos^2x+\sin^2x=1$.
$\frac\pi6$ : $\left(\frac{\sqrt3}2\,;\frac12\right)$. $\frac\pi4$ : $\left(\frac{\sqrt2}2\,;\frac{\sqrt2}2\right)$. $\frac\pi3$ : $\left(\frac12\,;\frac{\sqrt3}2\right)$.

# 45 | Angles associés : se servir des symétries

> Exprimer le cosinus et le sinus de $-x$, $\pi-x$, $\pi+x$ et $\frac\pi2-x$.

Pas besoin d'apprendre une longue liste : un dessin du cercle suffit. Chaque transformation de $x$ correspond à une **symétrie** du point $M$.

```svg
<svg viewBox="0 0 330 270" style="width:100%;max-width:380px" role="img" aria-label="Quatre points symétriques sur le cercle trigonométrique, associés à x, pi moins x, pi plus x et moins x"><circle cx="165" cy="135" r="95" fill="none" stroke="#8cb4ff" stroke-width="2.5"/><path d="M45 135h240M165 20v230" stroke="#6b7390"/><path d="M247.3 87.5v95M82.7 87.5v95M82.7 87.5h164.6M82.7 182.5h164.6" stroke="#f0b84f" stroke-dasharray="5 4" fill="none"/><g fill="#f0b84f"><circle cx="247.3" cy="87.5" r="5"/><circle cx="82.7" cy="87.5" r="5"/><circle cx="82.7" cy="182.5" r="5"/><circle cx="247.3" cy="182.5" r="5"/></g><g fill="#e8eaf2" font-size="15"><text x="257" y="84">x</text><text x="32" y="84">π − x</text><text x="30" y="200">π + x</text><text x="257" y="200">−x</text></g></svg>
```

| Réel | Symétrie | $\cos$ | $\sin$ |
|---|---|---|---|
| $-x$ | axe horizontal | $\cos x$ | $-\sin x$ |
| $\pi-x$ | axe vertical | $-\cos x$ | $\sin x$ |
| $\pi+x$ | centre $O$ | $-\cos x$ | $-\sin x$ |
| $\dfrac\pi2-x$ | droite $y=x$ | $\sin x$ | $\cos x$ |

La première ligne dit aussi que la fonction cosinus est **paire** et que la fonction sinus est **impaire**.

:::methode Calculer $\cos\dfrac{5\pi}6$
1. Reconnaître : $\dfrac{5\pi}6=\pi-\dfrac\pi6$.
2. Symétrie par rapport à l'axe vertical : l'abscisse change de signe.
3. $\cos\dfrac{5\pi}6=-\cos\dfrac\pi6=-\dfrac{\sqrt3}2$.
:::

:::exemple Simplifier une expression
$\cos(\pi+x)+\cos(-x)+\sin(\pi-x)=-\cos x+\cos x+\sin x=\sin x$.
:::

@@ pieges

- **Dessiner plutôt que réciter.** Le signe se lit sur le cercle en deux secondes.
- **$\cos(-x)=\cos x$** : pas de signe moins qui sort.
- **$\frac\pi2-x$ échange cosinus et sinus.** C'est la seule ligne qui échange.
- **$\cos(a+b)\neq\cos a+\cos b$.** $\cos\left(\frac\pi2+\frac\pi2\right)=-1$, alors que $0+0=0$.

@@ 1 Valeurs exactes

1. $\sin\left(-\dfrac\pi6\right)$
2. $\cos\dfrac{2\pi}3$
3. $\sin\dfrac{5\pi}4$
4. $\cos\left(-\dfrac{3\pi}4\right)$

==

1. $-\dfrac12$
2. $\dfrac{2\pi}3=\pi-\dfrac\pi3$ : $-\dfrac12$
3. $\dfrac{5\pi}4=\pi+\dfrac\pi4$ : $-\dfrac{\sqrt2}2$
4. $\cos\dfrac{3\pi}4=-\dfrac{\sqrt2}2$

@@ 2 Simplifier

1. $A=\sin(\pi+x)+\sin(-x)+2\sin(\pi-x)$
2. $B=\cos\left(\dfrac\pi2-x\right)\times\sin(\pi-x)+\cos^2x$
3. $C=\cos\dfrac\pi7+\cos\dfrac{6\pi}7$

==

1. $-\sin x-\sin x+2\sin x=$ **0**.
2. $\sin x\times\sin x+\cos^2x=$ **1**.
3. $\dfrac{6\pi}7=\pi-\dfrac\pi7$, donc $\cos\dfrac{6\pi}7=-\cos\dfrac\pi7$ : $C=$ **0**.

@@ 2 Vrai ou faux ?

1. « Si $\cos a=\cos b$, alors $a=b$. »
2. « Pour tout $x$, $\cos(x+\pi)=-\cos x$. »
3. « Si $\sin x=\dfrac12$ et $x\in\left[\dfrac\pi2\,;\pi\right]$, alors $\cos x=\dfrac{\sqrt3}2$. »

==

1. **Faux** : $\cos\dfrac\pi3=\cos\left(-\dfrac\pi3\right)$.
2. **Vrai** : ajouter $\pi$, c'est aller au point opposé.
3. **Faux** : sur cet intervalle, on est à gauche, le cosinus est négatif. $x=\dfrac{5\pi}6$ et $\cos x=-\dfrac{\sqrt3}2$.

@@ retenir

$-x$ : axe horizontal, le sinus change de signe. $\pi-x$ : axe vertical, le cosinus change de signe.
$\pi+x$ : point opposé, les deux changent. $\frac\pi2-x$ : on échange cosinus et sinus.

# 46 | Bilan : trigonométrie

> Mobiliser radians, cercle et symétries dans des situations variées (jours 42 à 45).

### Les trois réflexes

- **Dessiner le cercle.** Un croquis à main levée donne le signe et évite presque toutes les erreurs.
- **Enlever des tours** pour ramener le réel dans $]-\pi\,;\pi]$.
- **Reconnaître un angle associé** : $\pi-x$, $\pi+x$, $-x$.

### Encadrer avec le cercle

:::exemple Résoudre $\cos x\geq\dfrac12$ sur $]-\pi\,;\pi]$
On cherche les points d'abscisse au moins $\frac12$ : la partie droite du cercle. Elle est limitée par $-\dfrac\pi3$ et $\dfrac\pi3$. Donc $S=\left[-\dfrac\pi3\,;\dfrac\pi3\right]$.
:::

### Un peu d'histoire : approcher $\pi$

Archimède encadre le cercle par des polygones réguliers. Le périmètre d'un polygone à $n$ côtés, inscrit dans un cercle de rayon $1$, vaut $2n\sin\dfrac\pi n$ : il se rapproche de $2\pi$. Avec 96 côtés, il obtient $\pi\approx3{,}14$, il y a plus de 2 200 ans.

:::exemple Avec un hexagone
$n=6$ : $12\sin\dfrac\pi6=6$, donc $\pi\approx3$. Avec $n=12$ : $24\sin\dfrac\pi{12}\approx6{,}21$, donc $\pi\approx3{,}106$.
:::
%% abs(24*sin(Math.PI/12)/2-3.106)<0.0005 && abs(96*sin(Math.PI/96)-3.141)<0.0005

@@ pieges

- **Calculatrice en degrés** : si $\sin\frac\pi6$ ne donne pas $0{,}5$, change de mode.
- **Deux solutions en général** pour $\cos x=k$ ou $\sin x=k$ sur un tour.
- **L'intervalle demandé change la réponse.** Sur $[0\,;2\pi[$, $-\frac\pi3$ s'écrit $\frac{5\pi}3$.
- **Le signe après une racine** : on le choisit avec la position de $M$.

@@ 1 Questions éclair

1. Convertis $\dfrac{4\pi}5$ en degrés.
2. Calcule $\sin\dfrac{7\pi}2$.
3. Calcule $\cos^2\dfrac\pi8+\sin^2\dfrac\pi8$.
4. Quelle est la longueur d'un arc d'angle $\dfrac\pi3$ sur un cercle de rayon 6 ?

==

1. **144°**
2. $\dfrac{7\pi}2=4\pi-\dfrac\pi2$ : $\sin\left(-\dfrac\pi2\right)=$ **−1**
3. **1**
4. $2\pi\approx$ **6,28**

@@ 2 Équation du second degré déguisée

On veut résoudre $2\sin^2x-\sin x-1=0$ sur $]-\pi\,;\pi]$.

1. Pose $X=\sin x$ et résous l'équation en $X$.
2. Déduis-en les solutions en $x$.

==

1. $2X^2-X-1=0$. $X=1$ est évident, le produit des racines vaut $-\dfrac12$ : l'autre est $X=-\dfrac12$.
2. $\sin x=1$ : $x=\dfrac\pi2$. $\sin x=-\dfrac12$ : $x=-\dfrac\pi6$ ou $x=-\dfrac{5\pi}6$. Trois solutions.

@@ 2 La marée

Dans un port, la hauteur d'eau, en mètres, est $h(t)=5+3\cos\left(\dfrac{\pi t}{6}\right)$, avec $t$ en heures depuis minuit.

1. Quelles sont les hauteurs maximale et minimale ?
2. Calcule $h(0)$, $h(3)$ et $h(4)$.
3. Au bout de combien de temps la situation se répète-t-elle ?
4. Un bateau a besoin de 6,5 m d'eau. Peut-il entrer à 2 h ? Jusqu'à quelle heure la nuit reste-t-elle favorable ?

==

1. Le cosinus varie entre $-1$ et $1$ : **8 m** et **2 m**.
2. $h(0)=8$ ; $h(3)=5+3\cos\dfrac\pi2=5$ ; $h(4)=5+3\cos\dfrac{2\pi}3=3{,}5$.
3. Il faut un tour complet : $\dfrac{\pi t}6=2\pi$ donne $t=$ **12 h**.
4. $h(2)=5+3\cos\dfrac\pi3=6{,}5$ m : **oui, tout juste**. De minuit à 2 h, l'angle va de $0$ à $\dfrac\pi3$, la hauteur baisse de 8 à 6,5 m : favorable **jusqu'à 2 h**.

@@ retenir

Toujours dessiner le cercle : il donne les signes, les symétries et les solutions.
$\cos x=k$ ou $\sin x=k$ : en général deux solutions par tour.
Radians partout, calculatrice réglée.
