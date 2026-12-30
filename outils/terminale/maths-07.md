# 33 | Primitives : dériver à l'envers

> Trouver une fonction quand on connaît sa dérivée.

On connaît la vitesse d'une voiture à chaque instant. Peut-on retrouver sa position ? Oui, à condition de savoir d'où elle est partie.

:::def Primitive
$F$ est une **primitive** de $f$ sur un intervalle $I$ si $F'=f$ sur $I$. On dit aussi que $F$ est solution de l'équation $y'=f$.
:::

:::exemple
$F(x)=x^3$ est une primitive de $f(x)=3x^2$. $x^3+7$ aussi : la constante disparaît quand on dérive.
:::

:::prop Toutes les primitives
Toute fonction continue sur un intervalle a des primitives. Deux primitives de $f$ sur un **intervalle** diffèrent d'une **constante**.

**Démonstration (à connaître).** Si $F'=G'=f$, alors $(F-G)'=0$. Une fonction de dérivée nulle sur un intervalle est constante. Donc $F-G=C$.
:::

:::prop Primitives de référence
| $f(x)$ | Une primitive $F(x)$ |
|---|---|
| $k$ | $kx$ |
| $x^n$ ($n\neq-1$) | $\frac{x^{n+1}}{n+1}$ |
| $\frac1x$ (sur $x>0$) | $\ln x$ |
| $\frac1{\sqrt x}$ | $2\sqrt x$ |
| $e^x$ | $e^x$ |
| $\cos x$ | $\sin x$ |
| $\sin x$ | $-\cos x$ |

On peut additionner les primitives et les multiplier par un nombre.
:::

:::methode Avec une condition initiale
On écrit la primitive générale $F(x)+C$, puis on trouve $C$ avec la valeur donnée.
:::

@@ pieges

- **Primitive d'un produit** : $F\times G$ est **faux**. Pas de règle simple.
- **Le signe de $\sin$.** Une primitive de $\sin x$ est $-\cos x$.
- **$\dfrac1{x^2}=x^{-2}$** : primitive $-\dfrac1x$, pas $\ln(x^2)$.
- **Toujours vérifier** en dérivant : 10 secondes, et tu es sûr.
- **« La » primitive** n'existe pas : il y en a une infinité, sauf si on impose une condition.

@@ 1 Tableau en main

Donne une primitive.

1. $f(x)=4x^3-6x+1$
2. $g(x)=\dfrac3x$ sur $]0\,;+\infty[$
3. $h(x)=2\cos x+e^x$
4. $k(x)=\dfrac1{x^3}$ sur $]0\,;+\infty[$

==

1. $F(x)=x^4-3x^2+x$.
2. $G(x)=3\ln x$.
3. $H(x)=2\sin x+e^x$.
4. $x^{-3}$ donne $\dfrac{x^{-2}}{-2}=-\dfrac1{2x^2}$.

@@ 2 Une condition en plus

1. Trouve la primitive $F$ de $f(x)=6x^2-4x$ telle que $F(1)=5$.
2. Trouve la primitive $G$ de $g(x)=\sin x$ telle que $G(0)=0$.

==

1. $F(x)=2x^3-2x^2+C$. $F(1)=C=5$ : $F(x)=2x^3-2x^2+5$.
2. $G(x)=-\cos x+C$. $G(0)=-1+C=0$ : $G(x)=1-\cos x$.

@@ 2 Le lancer vertical

Une balle est lancée vers le haut depuis 2 m, à 15 m/s. Son accélération est $a(t)=-10$ m/s².

1. Trouve la vitesse $v(t)$, primitive de $a$ avec $v(0)=15$.
2. Trouve la hauteur $h(t)$, primitive de $v$ avec $h(0)=2$.
3. Quelle hauteur maximale atteint-elle, et quand ?

==

1. $v(t)=-10t+15$.
2. $h(t)=-5t^2+15t+2$.
3. $v(t)=0$ pour $t=$ **1,5 s**. $h(1{,}5)=-11{,}25+22{,}5+2=$ **13,25 m**.
%% -5*2.25+15*1.5+2===13.25

@@ retenir

$F$ primitive de $f$ : $F'=f$.
Sur un intervalle, deux primitives diffèrent d'une constante.
On vérifie toujours en dérivant.

# 34 | Primitives de fonctions composées

> Reconnaître la forme u' × v'(u) pour trouver une primitive.

La formule $(v\circ u)'=u'\times(v'\circ u)$ se lit aussi de droite à gauche. Si on **reconnaît** la forme, la primitive est immédiate.

:::prop Les formes à reconnaître
| Forme | Une primitive |
|---|---|
| $u'e^u$ | $e^u$ |
| $u'u^n$ ($n\neq-1$) | $\frac{u^{n+1}}{n+1}$ |
| $\frac{u'}u$ ($u>0$) | $\ln u$ |
| $\frac{u'}{\sqrt u}$ ($u>0$) | $2\sqrt u$ |
| $u'\cos u$ | $\sin u$ |
| $u'\sin u$ | $-\cos u$ |
:::

:::methode Ajuster la constante
1. Repérer $u$ (dans l'exponentielle, sous la racine, au dénominateur…).
2. Calculer $u'$.
3. Faire apparaître $u'$ en multipliant et en divisant par un **nombre**.
4. Écrire la primitive, puis vérifier en dérivant.
:::

:::exemple $f(x)=xe^{x^2}$
$u=x^2$, $u'=2x$. On écrit $f(x)=\dfrac12\times2xe^{x^2}$. Primitive : $F(x)=\dfrac12e^{x^2}$.
:::

:::exemple $f(x)=\dfrac{x}{x^2+3}$
$u=x^2+3>0$, $u'=2x$. $f=\dfrac12\times\dfrac{u'}u$. Primitive : $\dfrac12\ln(x^2+3)$.
:::

:::info Certaines fonctions résistent
$e^{-x^2}$ a des primitives (elle est continue), mais aucune ne s'écrit avec les fonctions usuelles. C'est pourtant la fameuse courbe en cloche.
:::

@@ pieges

- **On ne sort que des nombres.** On ne peut pas « compenser » un $x$ manquant : $e^{x^2}$ n'est pas $\dfrac1{2x}\times2xe^{x^2}$ avec une primitive $\dfrac{e^{x^2}}{2x}$.
- **Oublier de diviser.** Une primitive de $e^{3x}$ est $\dfrac{e^{3x}}3$, pas $3e^{3x}$.
- **$\dfrac{u'}{u^2}$** donne $-\dfrac1u$, pas un logarithme.
- **$\ln u$ exige $u>0$** : écris-le.
- **Simplifier d'abord.** $\dfrac{x^2+1}x=x+\dfrac1x$ : aucune composée ici.

@@ 1 Reconnaître la forme

1. $f(x)=e^{5x}$
2. $g(x)=2x(x^2+1)^3$
3. $h(x)=\dfrac{3}{3x+4}$ sur $[0\,;+\infty[$
4. $k(x)=\cos(2x)$

==

1. $\dfrac{e^{5x}}5$. 2. $\dfrac{(x^2+1)^4}4$. 3. $\ln(3x+4)$. 4. $\dfrac{\sin(2x)}2$.

@@ 2 Ajuster

1. $f(x)=x\,e^{-x^2}$
2. $g(x)=\dfrac{e^x}{e^x+1}$
3. $h(x)=\dfrac{x}{\sqrt{x^2+4}}$
4. $k(x)=\dfrac{\ln x}x$ sur $]0\,;+\infty[$

==

1. $u'=-2x$ : $-\dfrac12e^{-x^2}$.
2. $\dfrac{u'}u$ avec $u=e^x+1>0$ : $\ln(e^x+1)$.
3. $\dfrac12\times\dfrac{2x}{\sqrt{x^2+4}}$ : $\dfrac12\times2\sqrt{x^2+4}=\sqrt{x^2+4}$.
4. $u=\ln x$, $u'=\dfrac1x$ : forme $u'u$, donc $\dfrac{(\ln x)^2}2$.

@@ 2 Remplir un réservoir

Le débit d'eau dans un réservoir (en L/min) est $d(t)=20e^{-0{,}1t}$. Le volume $V$ vérifie $V'(t)=d(t)$ et $V(0)=50$.

1. Trouve $V(t)$.
2. Quel volume contient le réservoir après 10 minutes ?
3. Le réservoir a une capacité de 260 L. Va-t-il déborder ?

==

1. $V(t)=-200e^{-0{,}1t}+C$. $V(0)=-200+C=50$ : $C=250$. $V(t)=$ $250-200e^{-0{,}1t}$.
2. $250-200e^{-1}\approx$ **176 L**.
3. $e^{-0{,}1t}>0$, donc $V(t)<250$ : il **ne déborde pas**. Sa limite est 250 L.
%% abs(250-200*exp(-1)-176.4)<0.1

@@ retenir

On repère $u$, on calcule $u'$, on ajuste avec un **nombre**.
$u'e^u\to e^u$ ; $\dfrac{u'}u\to\ln u$ ; $u'u^n\to\dfrac{u^{n+1}}{n+1}$.
On vérifie en dérivant.

# 35 | L'équation y' = ay

> Résoudre l'équation des phénomènes dont la vitesse est proportionnelle à la quantité.

Plus il y a de bactéries, plus elles se multiplient vite. Plus il y a d'atomes radioactifs, plus il s'en désintègre. À chaque fois, la vitesse d'évolution est **proportionnelle** à la quantité.

:::def Équation différentielle
Équation dont l'inconnue est une **fonction** $y$, reliée à sa dérivée $y'$.
:::

:::prop Solutions de $y'=ay$
Les solutions sur $\mathbb R$ sont les fonctions
$$y(x)=Ce^{ax}$$
où $C$ est un réel quelconque. Une condition $y(x_0)=y_0$ donne **une seule** solution.
:::

:::info Démonstration (à connaître)
**Elles conviennent** : si $y=Ce^{ax}$, alors $y'=aCe^{ax}=ay$.
**Il n'y en a pas d'autres** : soit $y$ une solution. On pose $z(x)=y(x)e^{-ax}$. Alors
$$z'=y'e^{-ax}-aye^{-ax}=(y'-ay)e^{-ax}=0$$
Donc $z$ est constante : $z=C$, et $y(x)=Ce^{ax}$.
:::

!courbe f=exp(0.5*x) ; f=2*exp(0.5*x) ; f=-exp(0.5*x) ; -4,4,-5,7 ; alt Trois solutions de l'équation y'=0,5y ; legende Trois solutions de $y'=0{,}5y$, pour $C=1$, $C=2$ et $C=-1$.

:::exemple $y'=-3y$ et $y(0)=4$
$y(x)=Ce^{-3x}$ et $y(0)=C=4$. Donc $y(x)=4e^{-3x}$.
:::

- $a>0$ : croissance exponentielle. $a<0$ : décroissance vers 0.
- La somme de deux solutions est une solution, et un multiple aussi.

@@ pieges

- **Mettre d'abord sous la forme $y'=ay$.** $2y'+6y=0$ devient $y'=-3y$.
- **Le signe de $a$.** $y'+5y=0$ donne $a=-5$.
- **$C$ n'est $y(0)$ que si la condition est en 0.** Sinon, on résout.
- **Oublier $C$** : il y a une infinité de solutions.
- **L'inconnue est une fonction**, pas un nombre.

@@ 1 Résoudre

1. $y'=2y$
2. $y'+4y=0$
3. $3y'=y$ avec $y(0)=5$

==

1. $y=Ce^{2x}$. 2. $y=Ce^{-4x}$. 3. $y'=\dfrac13y$ : $y=5e^{x/3}$.

@@ 2 Les bactéries

Une population $N(t)$ (en milliers, $t$ en heures) vérifie $N'=0{,}6N$ et $N(0)=2$.

1. Exprime $N(t)$.
2. Combien y a-t-il de bactéries après 5 heures ?
3. Au bout de combien de temps la population a-t-elle doublé ? Ce temps dépend-il de la population de départ ?

==

1. $N(t)=2e^{0{,}6t}$.
2. $2e^3\approx40{,}2$ : environ **40 000**.
3. $e^{0{,}6t}=2$ : $t=\dfrac{\ln2}{0{,}6}\approx$ **1,16 h**. Le 2 du départ s'est simplifié : ce temps **ne dépend pas** de la population initiale.
%% abs(2*exp(3)-40.17)<0.01 && abs(log(2)/0.6-1.155)<0.001

@@ 2 La lumière sous l'eau

L'intensité lumineuse $I(x)$ à $x$ mètres de profondeur vérifie $I'=-kI$. En surface, $I(0)=100$. À 5 m, $I(5)=60$.

1. Exprime $I(x)$ en fonction de $k$.
2. Calcule $k$ (arrondi au millième).
3. Les algues ont besoin d'une intensité d'au moins 10. Jusqu'à quelle profondeur peuvent-elles vivre ?

==

1. $I(x)=100e^{-kx}$.
2. $100e^{-5k}=60$ : $k=-\dfrac{\ln0{,}6}5\approx$ **0,102**.
3. $100e^{-0{,}102x}\geq10\iff x\leq\dfrac{\ln10}{0{,}102}\approx$ **22,5 m**.
%% abs(-log(0.6)/5-0.1022)<0.0001 && abs(log(10)/0.102-22.57)<0.02

@@ retenir

$y'=ay\iff y=Ce^{ax}$.
Une condition initiale fixe $C$.
La preuve utilise $z=ye^{-ax}$, dont la dérivée est nulle.

# 36 | L'équation y' = ay + b

> Résoudre une équation avec second membre constant ou avec solution particulière.

Un café à 80 °C dans une pièce à 20 °C : il refroidit d'autant plus vite que l'écart avec la pièce est grand. L'équation est $T'=-0{,}1(T-20)$, soit $T'=-0{,}1T+2$.

:::methode Résoudre $y'=ay+b$ ($a\neq0$)
1. Chercher la solution **constante** : si $y$ est constante, $y'=0$, donc $ay+b=0$ et $y=-\dfrac ba$.
2. Ajouter les solutions de $y'=ay$ :
$$y(x)=Ce^{ax}-\dfrac ba$$
3. Utiliser la condition initiale pour trouver $C$.
:::

**Pourquoi ça marche ?** Si $y$ est solution et si $p$ est la solution constante, alors $(y-p)'=ay+b-(ap+b)=a(y-p)$. L'**écart** $y-p$ vérifie l'équation du jour 35.

:::exemple Le café
Solution constante : $-0{,}1T+2=0$, $T=20$. Donc $T(t)=Ce^{-0{,}1t}+20$. $T(0)=80$ donne $C=60$ : $T(t)=60e^{-0{,}1t}+20$.
:::

:::prop Second membre variable : $y'=ay+f$
On connaît **une** solution particulière $p$ (donnée ou guidée). Toutes les solutions sont $y(x)=Ce^{ax}+p(x)$.
:::

:::exemple $y'=2y-4x$
On cherche $p(x)=mx+q$. $m=2mx+2q-4x$ pour tout $x$ : $2m-4=0$ et $m=2q$. $m=2$, $q=1$. Solutions : $Ce^{2x}+2x+1$.
:::

@@ pieges

- **Trouver $C$ trop tôt.** On ajoute **d'abord** la solution particulière, **puis** on utilise la condition initiale.
- **Le signe de $-\dfrac ba$.** Plus sûr : refaire $ay+b=0$ à chaque fois.
- **$C$ n'est pas $y(0)$** ici, car il y a une constante en plus.
- **Vérifier une solution** : calculer $y'$ d'un côté, $ay+b$ de l'autre, et comparer.
- **Interpréter** : si $a<0$, $y$ tend vers $-\dfrac ba$, la valeur d'**équilibre**.

@@ 1 Appliquer la méthode

1. $y'=2y-6$
2. $y'=-y+4$ avec $y(0)=1$
3. $y'+5y=10$

==

1. Constante : 3. $y=Ce^{2x}+3$.
2. $y=Ce^{-x}+4$, $C+4=1$ : $y=4-3e^{-x}$.
3. $y'=-5y+10$, constante 2 : $y=Ce^{-5x}+2$.

@@ 2 Le parachutiste

La vitesse $v$ (en m/s) d'un parachutiste, voile ouverte, vérifie $v'=-2v+10$. À l'ouverture, $v(0)=50$.

1. Exprime $v(t)$.
2. Calcule $v(1)$.
3. Vers quelle vitesse tend-il ? Quel sens physique a cette valeur ?

==

1. Constante : 5. $v=Ce^{-2t}+5$, $C=45$ : $v(t)=45e^{-2t}+5$.
2. $45e^{-2}+5\approx$ **11,1 m/s**.
3. $e^{-2t}\to0$ : **5 m/s**, soit 18 km/h. C'est la vitesse limite : le frottement compense exactement le poids, et la vitesse ne change plus.
%% abs(45*exp(-2)+5-11.09)<0.01

@@ 2 Avec une solution particulière

On considère $(E)$ : $y'=y+e^{2x}$.

1. Vérifie que $p(x)=e^{2x}$ est une solution de $(E)$.
2. Donne toutes les solutions.
3. Trouve celle qui vérifie $y(0)=3$.

==

1. $p'(x)=2e^{2x}$ et $p(x)+e^{2x}=2e^{2x}$ : égalité.
2. $y(x)=Ce^x+e^{2x}$.
3. $C+1=3$ : $y(x)=2e^x+e^{2x}$.

@@ retenir

$y'=ay+b$ : solution constante $-\dfrac ba$, plus $Ce^{ax}$.
$y'=ay+f$ : une solution particulière, plus $Ce^{ax}$.
La condition initiale se place **à la fin**.

# 37 | La méthode d'Euler, et bilan

> Construire pas à pas une solution approchée d'une équation différentielle.

Beaucoup d'équations différentielles n'ont pas de solution qu'on sait écrire. On avance alors à petits pas : c'est ce que font les prévisions météo.

:::methode La méthode d'Euler
On choisit un petit pas $h$. Près de $x$, la courbe ressemble à sa tangente :
$$y(x+h)\approx y(x)+h\,y'(x)$$
L'équation différentielle donne $y'(x)$. On recommence depuis le nouveau point.
Pour $y'=ay+b$ : $y_{n+1}=y_n+h(ay_n+b)$.
:::

:::exemple $y'=y$, $y(0)=1$, $h=0{,}5$
$y_1=1+0{,}5\times1=1{,}5$. $y_2=1{,}5+0{,}5\times1{,}5=2{,}25$. La valeur exacte en 1 est $e\approx2{,}718$. Avec $h=0{,}01$, on trouve $1{,}01^{100}\approx2{,}705$ : bien mieux.
:::
%% abs(pow(1.01,100)-2.705)<0.001

:::python Le programme
```python
def euler(a, b, y0, h, n):
    x, y = 0, y0
    points = [(x, y)]
    for i in range(n):
        y = y + h * (a*y + b)
        x = x + h
        points.append((x, y))
    return points
```
:::

### Bilan : primitives et équations

| Équation | Solutions |
|---|---|
| $y'=f$ | $F+C$ |
| $y'=ay$ | $Ce^{ax}$ |
| $y'=ay+b$ | $Ce^{ax}-\frac ba$ |
| $y'=ay+f$ | $Ce^{ax}+p$ |

@@ pieges

- **Changer $x$ avant $y$** quand $y'$ dépend de $x$ : l'ordre des lignes compte.
- **Un pas trop grand** donne n'importe quoi. Un pas plus petit est plus précis, mais demande plus de calculs.
- **Une valeur approchée** n'est pas une solution exacte.
- **Les erreurs s'accumulent** : plus on va loin, plus l'écart grandit souvent.
- **Reconnaître le type d'équation** avant de se lancer.

@@ 1 Deux pas à la main

$y'=-2y$, $y(0)=10$, $h=0{,}1$.

1. Calcule $y_1$, $y_2$.
2. Compare à la valeur exacte de $y(0{,}2)$.

==

1. $y_1=10+0{,}1\times(-20)=$ **8**. $y_2=8+0{,}1\times(-16)=$ **6,4**.
2. $y(x)=10e^{-2x}$, $y(0{,}2)=10e^{-0{,}4}\approx$ **6,70**. Écart : 0,3.
%% abs(10*exp(-0.4)-6.703)<0.001

@@ 2 Euler cache une suite

On applique Euler à $y'=y$, $y(0)=1$, avec $n$ pas de longueur $h=\dfrac1n$ pour arriver en $x=1$.

1. Montre que $y_{k+1}=\left(1+\dfrac1n\right)y_k$.
2. Déduis-en la valeur approchée de $y(1)$.
3. Calcule-la pour $n=10$ et $n=1000$. Vers quel nombre tend-elle ?

==

1. $y_{k+1}=y_k+\dfrac1ny_k$.
2. Suite géométrique : $y_n=\left(1+\dfrac1n\right)^n$.
3. $1{,}1^{10}\approx$ **2,594** ; $1{,}001^{1000}\approx$ **2,717**. Elle tend vers $e$.
%% abs(1.1**10-2.594)<0.001 && abs(1.001**1000-2.717)<0.001

@@ 2 Synthèse : la rumeur

Dans un lycée de 1 000 élèves, $y(t)$ élèves connaissent une nouvelle après $t$ heures. On suppose que la vitesse est proportionnelle au nombre d'élèves qui **ne** la connaissent **pas** : $y'=0{,}3(1000-y)$, avec $y(0)=0$.

1. Écris l'équation sous la forme $y'=ay+b$ et résous-la.
2. Quand la moitié des élèves est-elle au courant ?
3. Critique du modèle : au tout début, est-ce réaliste que la vitesse soit maximale ?

==

1. $y'=-0{,}3y+300$. Constante : 1000. $y=Ce^{-0{,}3t}+1000$, $C=-1000$ : $y(t)=1000(1-e^{-0{,}3t})$.
2. $e^{-0{,}3t}=0{,}5$ : $t=\dfrac{\ln2}{0{,}3}\approx$ **2,3 h**.
3. Pas pour une rumeur : au départ, peu d'élèves peuvent la raconter, donc elle devrait démarrer lentement. Ce modèle convient mieux à une **annonce** affichée ou diffusée à tous.
%% abs(log(2)/0.3-2.31)<0.01

@@ retenir

Euler : nouveau $y$ = ancien $y$ + pas × pente.
Plus le pas est petit, plus c'est précis.
$y'=f$, $y'=ay$, $y'=ay+b$ : trois types, trois formules.
