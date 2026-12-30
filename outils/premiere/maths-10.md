# 36 | La fonction exponentielle

> Connaître la définition et les règles de calcul de l'exponentielle.

Existe-t-il une fonction qui est sa propre dérivée ? Une grandeur dont la vitesse de croissance est égale à sa valeur ? Oui, et c'est l'une des fonctions les plus importantes des sciences.

:::def Fonction exponentielle
Il existe une unique fonction $f$ dérivable sur $\mathbb R$ telle que $f'=f$ et $f(0)=1$ (existence admise). On l'appelle **exponentielle**, notée $\exp(x)$ ou $\mathrm e^x$.
:::

Le nombre $\mathrm e=\mathrm e^1$ vaut environ $2{,}718$. La notation $\mathrm e^x$ vient de ce que l'exponentielle se calcule comme une puissance.

:::prop Règles de calcul
Pour tous réels $x$ et $y$, et tout entier $n$ :
- $\mathrm e^0=1$ et $\mathrm e^{x+y}=\mathrm e^x\times\mathrm e^y$
- $\mathrm e^{-x}=\dfrac1{\mathrm e^x}$ et $\mathrm e^{x-y}=\dfrac{\mathrm e^x}{\mathrm e^y}$
- $(\mathrm e^x)^n=\mathrm e^{nx}$
:::

:::prop Signe
Pour tout réel $x$, $\mathrm e^x>0$.
:::

**Pourquoi toujours positive ?** $\mathrm e^x\times\mathrm e^{-x}=\mathrm e^0=1$, donc $\mathrm e^x$ n'est jamais nul. Et $\mathrm e^x=\left(\mathrm e^{x/2}\right)^2$ est un carré.

:::exemple Simplifier
$\dfrac{\mathrm e^5\times\mathrm e^{-2}}{\mathrm e}=\mathrm e^{5-2-1}=\mathrm e^2$. Et $(\mathrm e^{x}+1)^2=\mathrm e^{2x}+2\mathrm e^x+1$.
:::

@@ pieges

- **$\mathrm e^{x+y}\neq\mathrm e^x+\mathrm e^y$.** Une somme en exposant donne un **produit**.
- **$\mathrm e^x$ n'est jamais négatif**, même si $x$ l'est : $\mathrm e^{-3}\approx0{,}05$.
- **$(\mathrm e^x)^2=\mathrm e^{2x}$**, et non $\mathrm e^{x^2}$.
- **$\mathrm e$ est un nombre**, comme $\pi$. $\mathrm e\times\mathrm e^x=\mathrm e^{x+1}$.
- **$\mathrm e^0=1$, pas $0$.**

@@ 1 Simplifier

Écris sous la forme $\mathrm e^{\dots}$ ou calcule.

1. $\mathrm e^3\times\mathrm e^4$
2. $\dfrac{\mathrm e^{2x}}{\mathrm e^{x-1}}$
3. $(\mathrm e^{-x})^3\times\mathrm e^{3x}$

==

1. $\mathrm e^7$
2. $\mathrm e^{2x-(x-1)}=\mathrm e^{x+1}$
3. $\mathrm e^{-3x+3x}=\mathrm e^0=1$

@@ 2 Développer et factoriser

1. Développe $(\mathrm e^x-2)(\mathrm e^x+3)$.
2. Factorise $\mathrm e^{2x}-9$.
3. Montre que $\dfrac{1}{1+\mathrm e^{-x}}=\dfrac{\mathrm e^x}{\mathrm e^x+1}$.

==

1. $\mathrm e^{2x}+3\mathrm e^x-2\mathrm e^x-6=\mathrm e^{2x}+\mathrm e^x-6$.
2. $(\mathrm e^x)^2-3^2=(\mathrm e^x-3)(\mathrm e^x+3)$.
3. On multiplie en haut et en bas par $\mathrm e^x$ : en bas, $\mathrm e^x(1+\mathrm e^{-x})=\mathrm e^x+\mathrm e^0=\mathrm e^x+1$.

@@ 2 Deux fonctions cousines

On pose $c(x)=\dfrac{\mathrm e^x+\mathrm e^{-x}}2$ et $s(x)=\dfrac{\mathrm e^x-\mathrm e^{-x}}2$.

1. Calcule $c(0)$ et $s(0)$.
2. Étudie la parité de $c$ et de $s$.
3. Montre que, pour tout $x$, $c(x)^2-s(x)^2=1$.

==

1. $c(0)=1$ et $s(0)=0$.
2. $c(-x)=c(x)$ : paire. $s(-x)=-s(x)$ : impaire.
3. $c^2-s^2=(c-s)(c+s)$. Or $c+s=\mathrm e^x$ et $c-s=\mathrm e^{-x}$. Leur produit vaut $\mathrm e^0=1$.

@@ retenir

$\exp'=\exp$ et $\mathrm e^0=1$. Toujours $\mathrm e^x>0$.
$\mathrm e^{x+y}=\mathrm e^x\mathrm e^y$ ; $\mathrm e^{-x}=\dfrac1{\mathrm e^x}$ ; $(\mathrm e^x)^n=\mathrm e^{nx}$.

# 37 | Équations et inéquations avec $\mathrm e^x$

> Résoudre des équations et des inéquations simples avec l'exponentielle.

L'exponentielle est strictement croissante sur $\mathbb R$ (sa dérivée est elle-même, toujours positive). Elle ne prend donc jamais deux fois la même valeur.

:::prop Comparer les exposants
Pour tous réels $a$ et $b$ :
- $\mathrm e^a=\mathrm e^b$ équivaut à $a=b$
- $\mathrm e^a<\mathrm e^b$ équivaut à $a<b$
:::

:::methode Résoudre
1. Écrire chaque membre sous la forme $\mathrm e^{\text{quelque chose}}$. Penser à $1=\mathrm e^0$ et $\mathrm e=\mathrm e^1$.
2. Comparer les exposants.
3. Résoudre l'équation obtenue.
:::

:::exemple Trois cas
- $\mathrm e^{2x-1}=\mathrm e^{x+3}$ donne $2x-1=x+3$, soit $x=4$.
- $\mathrm e^{x^2-4}=1$ donne $x^2-4=0$, soit $x=2$ ou $x=-2$.
- $\mathrm e^{3x}\geq\mathrm e$ donne $3x\geq1$, soit $x\geq\dfrac13$.
:::

:::exemple Avec un changement d'inconnue
$\mathrm e^{2x}+2\mathrm e^x-3=0$. On pose $X=\mathrm e^x$, avec $X>0$ : $X^2+2X-3=0$, donc $X=1$ ou $X=-3$. Comme $X>0$, seul $X=1$ convient : $\mathrm e^x=1$, donc $x=0$.
:::

Et $\mathrm e^x=5$ ? La solution existe et vaut environ $1{,}609$. On la trouve à la calculatrice : la fonction qui la donne, le logarithme, se voit en terminale.

@@ pieges

- **$\mathrm e^x=0$ et $\mathrm e^x=-2$ n'ont aucune solution**, car $\mathrm e^x>0$.
- **Une somme ne se compare pas.** $\mathrm e^x+\mathrm e^2=\mathrm e^5$ ne donne pas $x+2=5$.
- **Rejeter $X\leq0$** après un changement d'inconnue.
- **Le sens de l'inégalité ne change pas**, car l'exponentielle est croissante. Mais il change si l'on divise ensuite par un nombre négatif.

@@ 1 Équations directes

1. $\mathrm e^{x-5}=\mathrm e^{2}$
2. $\mathrm e^{4x}=1$
3. $\mathrm e^{x}+3=0$
4. $\mathrm e^{-x+1}<\mathrm e^{3}$

==

1. $x-5=2$ : $x=$ **7**.
2. $4x=0$ : $x=$ **0**.
3. $\mathrm e^x=-3$ : **aucune solution**.
4. $-x+1<3$, donc $-x<2$ et $x>-2$ : $S=]-2\,;+\infty[$.

@@ 2 Second degré et exponentielle

1. Résous $\mathrm e^{x^2}=\mathrm e^{3x+4}$.
2. Résous $\mathrm e^{x^2-x}\leq\mathrm e^{6}$.
3. Résous $(\mathrm e^x-1)(\mathrm e^{x}-\mathrm e^3)=0$.

==

1. $x^2-3x-4=0$, soit $(x-4)(x+1)=0$ : $x=$ **4 ou −1**.
2. $x^2-x-6\leq0$, soit $(x-3)(x+2)\leq0$ : $S=[-2\,;3]$.
3. $\mathrm e^x=1$ donne $x=0$ ; $\mathrm e^x=\mathrm e^3$ donne $x=3$. $S=\{0\,;3\}$.

@@ 2 Étudier un signe

On pose $f(x)=\mathrm e^{2x}-\mathrm e^x$.

1. Factorise $f(x)$ par $\mathrm e^x$.
2. Étudie le signe de $f(x)$.
3. Déduis-en la position des courbes de $x\mapsto\mathrm e^{2x}$ et de $x\mapsto\mathrm e^x$.

==

1. $f(x)=\mathrm e^x(\mathrm e^x-1)$.
2. $\mathrm e^x>0$, donc $f(x)$ a le signe de $\mathrm e^x-1$ : positif si $x>0$, nul si $x=0$, négatif si $x<0$.
3. La courbe de $\mathrm e^{2x}$ est **au-dessus** pour $x>0$, **en dessous** pour $x<0$. Elles se coupent au point $(0\,;1)$.

@@ retenir

$\mathrm e^a=\mathrm e^b$ équivaut à $a=b$, et l'ordre est conservé.
$1=\mathrm e^0$, $\mathrm e=\mathrm e^1$ : on ramène tout à des exponentielles.
$\mathrm e^x$ n'est jamais nul ni négatif.

# 38 | Étudier des fonctions avec $\mathrm e^x$

> Dériver et étudier des fonctions qui contiennent l'exponentielle.

!courbe f=exp(x) ; -3,2.2,-0.8,7 ; segment -1,0,2.2,3.2 ; point 0,1,A ; point 1,2.718,E ; alt Courbe de l'exponentielle et sa tangente au point d'abscisse 0 ; legende La courbe passe par A (0, 1) et E (1, e). Sa tangente en A a pour équation y = x + 1.

À gauche, la courbe se colle à l'axe des abscisses sans jamais le toucher. À droite, elle monte de plus en plus vite.

:::prop Croissance
L'exponentielle est strictement croissante sur $\mathbb R$. Quand $x$ devient très grand, $\mathrm e^x$ dépasse n'importe quelle puissance de $x$.
:::

Les formules de dérivation habituelles s'appliquent, avec $(\mathrm e^x)'=\mathrm e^x$.

:::exemple Un produit : $f(x)=(x-2)\mathrm e^x$
$u=x-2$, $u'=1$, $v=\mathrm e^x$, $v'=\mathrm e^x$.
$f'(x)=\mathrm e^x+(x-2)\mathrm e^x=(x-1)\mathrm e^x$.
$\mathrm e^x>0$ : le signe est celui de $x-1$. $f$ décroît sur $]-\infty\,;1]$, puis croît. Minimum : $f(1)=-\mathrm e$.
:::

:::methode Le réflexe
1. Dériver.
2. **Factoriser par $\mathrm e^x$.**
3. $\mathrm e^x$ est positif : on étudie seulement l'autre facteur.
:::

@@ pieges

- **$(\mathrm e^x)'=\mathrm e^x$, et pas $x\mathrm e^{x-1}$.** La règle de $x^n$ ne marche pas ici : c'est l'exposant qui varie.
- **Toujours factoriser par $\mathrm e^x$** avant d'étudier le signe.
- **$x\mathrm e^x$ est un produit** : deux termes dans la dérivée.
- **La tangente en $0$ est $y=x+1$**, pas $y=x$.

@@ 1 Dériver

1. $f(x)=3\mathrm e^x-5x$
2. $g(x)=x\mathrm e^x$
3. $k(x)=\dfrac{\mathrm e^x}{x}$ pour $x\neq0$

==

1. $3\mathrm e^x-5$
2. $\mathrm e^x+x\mathrm e^x=(x+1)\mathrm e^x$
3. $\dfrac{x\mathrm e^x-\mathrm e^x}{x^2}=\dfrac{(x-1)\mathrm e^x}{x^2}$

@@ 2 Prouver que $\mathrm e^x\geq x+1$

On pose $f(x)=\mathrm e^x-x-1$.

1. Calcule $f'(x)$ et étudie son signe.
2. Dresse le tableau de variations.
3. Conclus, et interprète avec la tangente en $0$.

==

1. $f'(x)=\mathrm e^x-1$ : négatif si $x<0$, nul en $0$, positif si $x>0$.
2. $f$ décroît sur $]-\infty\,;0]$, puis croît. Minimum : $f(0)=1-0-1=0$.
3. $f(x)\geq0$, donc $\mathrm e^x\geq x+1$ pour tout $x$. La courbe est toujours **au-dessus** de sa tangente en $0$.

@@ 2 Étude complète

On pose $f(x)=(x^2-3)\mathrm e^x$ sur $\mathbb R$.

1. Montre que $f'(x)=(x-1)(x+3)\mathrm e^x$.
2. Dresse le tableau de variations, avec les valeurs exactes.
3. Pour quels $x$ la courbe est-elle sous l'axe des abscisses ?

==

1. $f'(x)=2x\mathrm e^x+(x^2-3)\mathrm e^x=(x^2+2x-3)\mathrm e^x=(x-1)(x+3)\mathrm e^x$.
2. $f$ croît sur $]-\infty\,;-3]$, décroît sur $[-3\,;1]$, croît sur $[1\,;+\infty[$. $f(-3)=6\mathrm e^{-3}$ et $f(1)=-2\mathrm e$.
3. Signe de $x^2-3$ : négatif sur $]-\sqrt3\,;\sqrt3[$.

@@ retenir

$(\mathrm e^x)'=\mathrm e^x$, fonction strictement croissante et toujours positive.
Réflexe : factoriser la dérivée par $\mathrm e^x$, puis étudier l'autre facteur.
Tangente en $0$ : $y=x+1$, toujours sous la courbe.

# 39 | Les fonctions $\mathrm e^{kx}$

> Dériver $\mathrm e^{kx}$ et étudier la croissance ou la décroissance exponentielle.

Un café refroidit, une population grandit, un noyau radioactif se désintègre : on retrouve chaque fois $\mathrm e^{kt}$.

:::prop Dérivée
Pour tout réel $k$ (et plus généralement pour $kx+b$) :
$$\left(\mathrm e^{kx}\right)'=k\,\mathrm e^{kx}\qquad\left(\mathrm e^{kx+b}\right)'=k\,\mathrm e^{kx+b}$$
:::

Le signe de la dérivée est donc celui de $k$.
- $k>0$ : $x\mapsto\mathrm e^{kx}$ est croissante. **Croissance exponentielle.**
- $k<0$ : elle est décroissante et se rapproche de $0$. **Décroissance exponentielle.**

!courbe f=exp(-0.7*x) ; -1,6,-0.4,2.2 ; point 0,1,A ; alt Courbe décroissante d'une exponentielle qui se rapproche de l'axe des abscisses ; legende Décroissance exponentielle : on part de 1 en A, puis la courbe se rapproche de 0 sans l'atteindre.

:::exemple Un café qui refroidit
La température, en °C, après $t$ minutes : $T(t)=20+60\mathrm e^{-0{,}05t}$.
- Au départ : $T(0)=80$.
- $T'(t)=60\times(-0{,}05)\mathrm e^{-0{,}05t}=-3\mathrm e^{-0{,}05t}<0$ : il refroidit.
- Au début, il perd $3$ °C par minute. Puis de moins en moins vite.
- Après très longtemps, il s'approche de $20$ °C : la température de la pièce.
:::

La propriété typique : la vitesse de variation est **proportionnelle** à la grandeur. Si $f(t)=A\mathrm e^{kt}$, alors $f'(t)=k\,f(t)$.

@@ pieges

- **Ne pas oublier le facteur $k$.** $(\mathrm e^{3x})'=3\mathrm e^{3x}$.
- **L'exposant ne change pas** quand on dérive. Pas de $\mathrm e^{3x-1}$ !
- **$\mathrm e^{-x}$ n'est pas négatif.** Il est positif et décroissant.
- **$(\mathrm e^{-x})'=-\mathrm e^{-x}$** : le facteur est $-1$.
- **Décroître vers $0$ n'est pas atteindre $0$.**

@@ 1 Dériver

1. $f(x)=\mathrm e^{5x}$
2. $g(x)=4\mathrm e^{-2x}+1$
3. $k(x)=\mathrm e^{3-x}$
4. $m(x)=x\mathrm e^{-x}$

==

1. $5\mathrm e^{5x}$
2. $-8\mathrm e^{-2x}$
3. $-\mathrm e^{3-x}$
4. $\mathrm e^{-x}-x\mathrm e^{-x}=(1-x)\mathrm e^{-x}$

@@ 2 Le pic du médicament

La concentration d'un comprimé dans le sang, en mg/L, est $C(t)=4t\,\mathrm e^{-0{,}5t}$ ($t$ en heures, $t\geq0$).

1. Montre que $C'(t)=(4-2t)\mathrm e^{-0{,}5t}$.
2. À quelle heure la concentration est-elle maximale ? Donne sa valeur au centième.
3. À quelle vitesse la concentration change-t-elle au tout début, et à $t=4$ h ?

==

1. $C'(t)=4\mathrm e^{-0{,}5t}+4t\times(-0{,}5)\mathrm e^{-0{,}5t}=(4-2t)\mathrm e^{-0{,}5t}$.
2. Signe de $4-2t$ : positif avant $2$, négatif après. Maximum à **2 h** : $C(2)=8\mathrm e^{-1}\approx$ **2,94 mg/L**.
3. $C'(0)=4$ : elle monte de **4 mg/L par heure**. $C'(4)=-4\mathrm e^{-2}\approx-0{,}54$ : elle baisse d'environ **0,54 mg/L par heure**.
%% abs(8/Math.E-2.943)<0.001 && abs(4*exp(-2)-0.541)<0.001

@@ 2 Trouver $A$ et $k$

Une population de bactéries suit $N(t)=A\mathrm e^{kt}$. Au départ, il y en a 1 000. Une heure plus tard, 1 500.

1. Trouve $A$, puis la valeur de $\mathrm e^k$.
2. Calcule $N(2)$ et $N(5)$ sans chercher $k$.
3. À la calculatrice, trouve $k$ à 0,001 près. Combien de bactéries apparaissent par heure à $t=0$, d'après $N'(0)$ ?

==

1. $N(0)=A=1000$. $N(1)=1000\mathrm e^k=1500$, donc $\mathrm e^k=1{,}5$.
2. $N(t)=1000(\mathrm e^k)^t$ : $N(2)=1000\times1{,}5^2=$ **2 250**, $N(5)=1000\times1{,}5^5\approx$ **7 594**.
3. $\mathrm e^{0{,}405}\approx1{,}499$ et $\mathrm e^{0{,}406}\approx1{,}501$ : $k\approx0{,}405$. $N'(0)=1000k\approx$ **405 bactéries par heure**.
%% round(1000*1.5**5)===7594 && abs(Math.log(1.5)-0.4055)<0.0001

@@ retenir

$(\mathrm e^{kx})'=k\,\mathrm e^{kx}$ : $k>0$ croissance, $k<0$ décroissance vers $0$.
$f(t)=A\mathrm e^{kt}$ vérifie $f'=kf$ : la vitesse est proportionnelle à la grandeur.

# 40 | Exponentielle et suites géométriques

> Relier $\mathrm e^{kn}$ aux suites géométriques et choisir un modèle discret ou continu.

Un relevé par an, c'est une suite. Un phénomène qui évolue à chaque instant, c'est une fonction. L'exponentielle fait le pont.

:::prop Le pont
Pour tout réel $a$, la suite $u_n=\mathrm e^{na}$ est **géométrique** de raison $\mathrm e^a$ et de premier terme $1$.
:::

**Preuve.** $u_{n+1}=\mathrm e^{(n+1)a}=\mathrm e^{na}\times\mathrm e^a=u_n\times\mathrm e^a$.

Dans l'autre sens, une suite géométrique de raison $q>0$ s'écrit $u_0\,\mathrm e^{kn}$, avec $\mathrm e^k=q$. Les points de la suite sont posés sur la courbe de l'exponentielle.

| | Suite (discret) | Fonction (continu) |
|---|---|---|
| Variable | $n=0,1,2\dots$ | $t$ réel |
| Écriture | $u_0q^n$ | $A\mathrm e^{kt}$ |
| Croît si | $q>1$ | $k>0$ |
| Exemple | capital chaque année | température d'un café |

:::def Demi-vie
Pour une décroissance $A\mathrm e^{-kt}$, la demi-vie $T$ est la durée au bout de laquelle la quantité est **divisée par 2**, quel que soit l'instant de départ : $\mathrm e^{-kT}=\dfrac12$.
:::

:::exemple Le carbone 14
Sa demi-vie est d'environ 5 730 ans. Un os contient $\dfrac14$ du carbone 14 d'un os neuf. $\dfrac14=\left(\dfrac12\right)^2$ : deux demi-vies, soit environ 11 460 ans.
:::

@@ pieges

- **Après deux demi-vies, il reste un quart, pas zéro.**
- **$k$ et le pourcentage sont différents.** $\mathrm e^{0{,}05}\approx1{,}0513$ : avec $k=0{,}05$, la hausse est de 5,13 % par unité de temps, pas de 5 %.
- **La raison est $\mathrm e^a$**, et pas $a$.
- **Unités de temps cohérentes.** Si $k$ est « par heure », $t$ est en heures.

@@ 1 Passer de l'une à l'autre

1. $u_n=\mathrm e^{2n}$ : donne la raison et le sens de variation.
2. $v_n=5\mathrm e^{-0{,}1n}$ : donne la raison (à 0,001 près) et le pourcentage de baisse à chaque étape.
3. Écris $\mathrm e^{3n+1}$ sous la forme $u_0\times q^n$.

==

1. $q=\mathrm e^2\approx7{,}39>1$ : **croissante**.
2. $q=\mathrm e^{-0{,}1}\approx0{,}905$ : baisse d'environ **9,5 %**.
3. $\mathrm e\times(\mathrm e^3)^n$.
%% abs(exp(-0.1)-0.905)<0.0005

@@ 2 L'iode 131

L'iode 131, utilisé en médecine, a une demi-vie de 8 jours. On injecte 40 unités.

1. Quelle quantité reste-t-il après 8, 16 et 24 jours ?
2. Exprime la quantité après $n$ périodes de 8 jours.
3. On écrit $Q(t)=40\mathrm e^{-kt}$, $t$ en jours. Vérifie que $k=0{,}0866$ convient.
4. Combien reste-t-il après 30 jours ?

==

1. 20, 10, puis **5 unités**.
2. $40\times0{,}5^n$.
3. $\mathrm e^{-0{,}0866\times8}=\mathrm e^{-0{,}6928}\approx0{,}500$ : la quantité est bien divisée par 2 en 8 jours.
4. $40\mathrm e^{-0{,}0866\times30}\approx$ **3,0 unités**.
%% abs(exp(-0.6928)-0.5)<0.001 && abs(40*exp(-2.598)-2.977)<0.01

@@ 2 Intérêts annuels ou continus

On place 1 000 €. Formule A : +4 % par an. Formule B : $B(t)=1000\mathrm e^{0{,}04t}$, $t$ en années.

1. Exprime la formule A après $n$ années, et calcule les deux valeurs après 10 ans.
2. À quel taux annuel la formule B équivaut-elle ?
3. Avec la formule B, à quelle vitesse le capital augmente-t-il au bout de 10 ans, en € par an ?

==

1. $A_n=1000\times1{,}04^n$. $A_{10}\approx$ **1 480 €** et $B(10)=1000\mathrm e^{0{,}4}\approx$ **1 492 €**.
2. $\mathrm e^{0{,}04}\approx1{,}0408$ : **4,08 %** par an.
3. $B'(t)=40\mathrm e^{0{,}04t}$, donc $B'(10)=40\mathrm e^{0{,}4}\approx$ **59,7 € par an**.
%% round(1000*1.04**10)===1480 && round(1000*exp(0.4))===1492 && abs(40*exp(0.4)-59.67)<0.01

@@ retenir

$(\mathrm e^{na})$ est géométrique de raison $\mathrm e^a$.
Suite géométrique = modèle par étapes ; $A\mathrm e^{kt}$ = modèle continu.
Demi-vie : durée pour diviser par 2, toujours la même.

# 41 | Euler et le nombre $\mathrm e$ : bilan

> Approcher l'exponentielle avec un algorithme et faire le bilan du module.

On sait que $f'=f$ et $f(0)=1$, mais pas de formule. Peut-on quand même tracer la courbe ? Oui, avec l'approximation du jour 22.

:::methode La méthode d'Euler
$f(x+h)\approx f(x)+f'(x)h$. Comme $f'=f$ : $f(x+h)\approx f(x)+hf(x)=(1+h)f(x)$.
On part de $f(0)=1$ et on avance par petits pas $h$ : **à chaque pas, on multiplie par $(1+h)$**.
:::

C'est une suite géométrique ! Pour aller de $0$ à $1$ en $n$ pas de longueur $h=\dfrac1n$ :
$$\mathrm e\approx\left(1+\dfrac1n\right)^n$$

| $n$ | 1 | 10 | 100 | 1 000 |
|---|---|---|---|---|
| $(1+\frac1n)^n$ | 2 | 2,594 | 2,705 | 2,717 |

:::python Tracer la courbe approchée
```python
def euler(n):                 # n pas entre 0 et 1
    h = 1 / n
    x, y = 0, 1
    X, Y = [x], [y]
    for i in range(n):
        y = y + h * y         # on suit la tangente
        x = x + h
        X.append(x)
        Y.append(y)
    return X, Y
```
Le dernier élément de `Y` est une valeur approchée de $\mathrm e$.
:::
%% abs(1.1**10-2.594)<0.0005 && abs(1.01**100-2.705)<0.0005 && abs(1.001**1000-2.717)<0.0005

### Bilan du module

- $(\mathrm e^x)'=\mathrm e^x$ ; $(\mathrm e^{kx+b})'=k\,\mathrm e^{kx+b}$.
- $\mathrm e^x>0$ et l'exponentielle est strictement croissante.
- $\mathrm e^a=\mathrm e^b$ équivaut à $a=b$.
- Étude de fonction : on factorise par l'exponentielle.

@@ pieges

- **Plus $h$ est petit, meilleure est l'approximation**, mais plus il y a de calculs.
- **Euler donne ici une valeur trop petite**, car la courbe est au-dessus de ses tangentes.
- **$\left(1+\frac1n\right)^n$ ne tend pas vers $1$.** La parenthèse s'approche de $1$, mais on la multiplie de plus en plus de fois.
- **Dans une boucle, l'ordre compte.** On met `y` à jour avec l'ancienne valeur.

@@ 1 Questions éclair

1. Simplifie $\dfrac{\mathrm e^{x+2}}{\mathrm e^{x-1}}$.
2. Résous $\mathrm e^{2x-6}=1$.
3. Dérive $f(x)=(x+1)\mathrm e^{-x}$.
4. Quel est le signe de $-3\mathrm e^{-2x}$ ?

==

1. $\mathrm e^3$
2. $x=3$
3. $\mathrm e^{-x}-(x+1)\mathrm e^{-x}=-x\mathrm e^{-x}$
4. **Toujours négatif**, car $\mathrm e^{-2x}>0$.

@@ 2 Euler à la main

1. Avec $h=0{,}5$, calcule les valeurs approchées de $\mathrm e^{0{,}5}$ et de $\mathrm e^1$.
2. Recommence avec $h=0{,}25$ jusqu'à $1$.
3. Compare avec $\mathrm e\approx2{,}718$ et calcule l'erreur en pourcentage dans chaque cas.

==

1. $1\to1{,}5\to$ **2,25**.
2. $1{,}25$ ; $1{,}5625$ ; $1{,}953$ ; **2,441**.
3. Erreurs : $\dfrac{2{,}718-2{,}25}{2{,}718}\approx$ **17 %**, puis $\dfrac{2{,}718-2{,}441}{2{,}718}\approx$ **10 %**. En divisant $h$ par 2, l'erreur est presque divisée par 2.
%% 1.25**4===2.44140625 && abs((Math.E-2.25)/Math.E-0.172)<0.001 && abs((Math.E-2.4414)/Math.E-0.102)<0.001

@@ 2 La rumeur

Dans un lycée de 1 000 élèves, le nombre d'élèves au courant d'une rumeur après $t$ heures est $R(t)=1000\left(1-\mathrm e^{-0{,}3t}\right)$.

1. Calcule $R(0)$ et $R(5)$.
2. Calcule $R'(t)$ et donne les variations de $R$.
3. À quelle vitesse la rumeur se propage-t-elle au début ? Au bout de 10 h ?
4. Tout le lycée finira-t-il par la connaître, d'après ce modèle ?

==

1. $R(0)=0$. $R(5)=1000(1-\mathrm e^{-1{,}5})\approx$ **777 élèves**.
2. $R'(t)=300\mathrm e^{-0{,}3t}>0$ : $R$ est croissante.
3. $R'(0)=$ **300 élèves par heure**. $R'(10)=300\mathrm e^{-3}\approx$ **15 élèves par heure**.
4. $\mathrm e^{-0{,}3t}$ se rapproche de $0$ : $R(t)$ se rapproche de **1 000** sans l'atteindre. En pratique, quand il manque moins d'un élève, on peut dire que tout le monde est au courant.
%% round(1000*(1-exp(-1.5)))===777 && round(300*exp(-3))===15

@@ retenir

Euler : à chaque pas, on suit la tangente, donc on multiplie par $(1+h)$.
$\left(1+\dfrac1n\right)^n$ se rapproche de $\mathrm e\approx2{,}718$.
