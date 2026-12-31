# 38 | L'intégrale : une aire sous une courbe

> Comprendre l'intégrale d'une fonction positive et l'estimer.

Une voiture roule à 20 m/s pendant 5 s : elle parcourt $20\times5=100$ m. C'est l'aire d'un rectangle, sous le graphique de la vitesse. Et si la vitesse change sans cesse ? La distance est toujours l'aire sous la courbe.

:::def Intégrale d'une fonction positive
Soit $f$ continue et positive sur $[a\,;b]$. L'**intégrale** de $a$ à $b$ de $f$, notée
$$\int_a^bf(x)\,dx$$
est l'aire du domaine compris entre la courbe, l'axe des abscisses et les droites $x=a$ et $x=b$. L'unité est l'**unité d'aire** : l'aire du rectangle formé par une unité de chaque axe.
:::

!courbe f=x*x/4+1 ; -1,5,-1,8 ; vertical 1 ; vertical 4 ; alt Courbe de x²/4+1 entre les droites x=1 et x=4 ; legende $\int_1^4f(x)\,dx$ est l'aire sous la courbe, entre les deux droites pointillées.

:::exemple Avec une figure connue
$\displaystyle\int_0^3(x+1)\,dx$ : le domaine est un trapèze de côtés 1 et 4, de hauteur 3. Aire : $\dfrac{(1+4)\times3}2=7{,}5$.
:::

:::methode Encadrer par des rectangles
On découpe $[a\,;b]$ en $n$ bandes de largeur $h=\dfrac{b-a}n$. Pour $f$ **croissante**, les rectangles calés à gauche passent sous la courbe, ceux calés à droite passent au-dessus. L'aire est entre les deux. Plus $n$ est grand, plus l'encadrement est serré.
:::

:::info La lettre x est muette
$\displaystyle\int_a^bf(x)\,dx=\int_a^bf(t)\,dt$. Le symbole $\int$ est un S allongé, comme « somme ».
:::

@@ pieges

- **L'intégrale est un nombre**, pas une fonction.
- **L'unité d'aire dépend du repère.** Si 1 unité vaut 2 cm sur un axe et 3 cm sur l'autre, l'unité d'aire vaut 6 cm².
- **Lire sur le graphique** : on compte les carreaux entiers, puis on encadre.
- **Compter les rectangles** : $n$ bandes, donc $n$ hauteurs, pas $n+1$.
- **Décroissante** : gauche et droite échangent leurs rôles.

@@ 1 Aires connues

Calcule avec une figure.

1. $\displaystyle\int_2^75\,dx$
2. $\displaystyle\int_0^42x\,dx$
3. $\displaystyle\int_{-1}^1\sqrt{1-x^2}\,dx$ *(la courbe est un demi-cercle)*

==

1. Rectangle $5\times5=$ **25**.
2. Triangle $\dfrac{4\times8}2=$ **16**.
3. Demi-disque de rayon 1 : $\dfrac\pi2$.

@@ 2 Encadrer

$f(x)=x^2$ sur $[0\,;1]$, avec 4 bandes.

1. Calcule la somme des aires des rectangles calés à gauche, puis à droite.
2. Donne un encadrement de $\displaystyle\int_0^1x^2\,dx$.
3. L'écart entre les deux sommes vaut combien ? Que devient-il avec $n$ bandes ?

==

1. Gauche : $\dfrac14\left(0+\dfrac1{16}+\dfrac4{16}+\dfrac9{16}\right)=\dfrac{14}{64}\approx$ **0,219**. Droite : $\dfrac14\left(\dfrac1{16}+\dfrac4{16}+\dfrac9{16}+1\right)=\dfrac{30}{64}\approx$ **0,469**.
2. L'intégrale est entre 0,219 et 0,469. (Valeur exacte, demain : $\frac13$.)
3. $\dfrac{16}{64}=\dfrac14$ : le rectangle de largeur $h$ et de hauteur $f(1)-f(0)$. Avec $n$ bandes, c'est $\dfrac1n$, qui tend vers 0.
%% abs(14/64-0.219)<0.001 && abs(30/64-0.469)<0.001

@@ 2 Une distance

La vitesse d'un cycliste (en m/s) augmente régulièrement de 2 à 8 pendant 10 s, puis reste à 8 pendant 20 s, puis tombe régulièrement à 0 en 5 s.

1. Dessine la vitesse en fonction du temps.
2. Calcule la distance parcourue dans chaque phase.
3. Quelle est la distance totale ? la vitesse moyenne ?

==

1. Un segment qui monte de $(0\,;2)$ à $(10\,;8)$, un palier jusqu'à 30 s, un segment jusqu'à $(35\,;0)$.
2. Trapèze : $\dfrac{(2+8)\times10}2=50$ m. Rectangle : $8\times20=160$ m. Triangle : $\dfrac{8\times5}2=20$ m.
3. **230 m** en 35 s : environ **6,6 m/s**.
%% abs(230/35-6.57)<0.01

@@ retenir

$\displaystyle\int_a^bf(x)\,dx$, avec $f$ positive : l'aire sous la courbe entre $a$ et $b$.
L'intégrale d'une vitesse est une distance.
Des rectangles donnent un encadrement, de plus en plus précis.

# 39 | Calculer une intégrale avec une primitive

> Relier aire et primitive, puis calculer des intégrales exactes.

Newton et Leibniz ont compris au XVIIe siècle que deux problèmes très différents, les **tangentes** et les **aires**, sont l'inverse l'un de l'autre.

:::prop Théorème fondamental
Si $f$ est continue et positive sur $[a\,;b]$, la fonction $F_a(x)=\displaystyle\int_a^xf(t)\,dt$ est dérivable et $F_a'=f$. C'est la primitive de $f$ qui s'annule en $a$.
:::

:::info Démonstration, $f$ croissante (à connaître)
Soit $h>0$. $F_a(x+h)-F_a(x)$ est l'aire d'une fine bande de largeur $h$. Cette bande est comprise entre deux rectangles :
$$h\,f(x)\leq F_a(x+h)-F_a(x)\leq h\,f(x+h)$$
On divise par $h$ : le taux de variation est entre $f(x)$ et $f(x+h)$. Quand $h\to0$, $f(x+h)\to f(x)$, car $f$ est continue. Les gendarmes donnent $F_a'(x)=f(x)$. (On fait de même avec $h<0$.)
:::

:::prop La formule de calcul
Si $F$ est **une** primitive de $f$ :
$$\int_a^bf(x)\,dx=\big[F(x)\big]_a^b=F(b)-F(a)$$
Cette formule **définit** l'intégrale d'une fonction continue de signe quelconque.
:::

:::exemple
$\displaystyle\int_0^1x^2\,dx=\left[\dfrac{x^3}3\right]_0^1=\dfrac13-0=\dfrac13$.
:::

:::exemple
$\displaystyle\int_0^{\pi}\sin x\,dx=\big[-\cos x\big]_0^\pi=-\cos\pi+\cos0=1+1=2$. L'aire d'une arche de sinus vaut exactement 2.
:::

@@ pieges

- **$F(b)-F(a)$**, dans cet ordre, avec des **parenthèses** : $F(a)$ est souvent négatif.
- **Oublier $F(a)$ parce que $a=0$.** $e^0=1$ et $\cos0=1$, pas 0.
- **La constante est inutile** : elle se simplifie.
- **Primitive et dérivée** : ne dérive pas $f$ !
- **Contrôler le signe** : si $f$ est positive et $a<b$, le résultat est positif.

@@ 1 Calculs directs

1. $\displaystyle\int_1^3(2x+1)\,dx$
2. $\displaystyle\int_0^2e^x\,dx$
3. $\displaystyle\int_1^e\dfrac1x\,dx$
4. $\displaystyle\int_1^4\dfrac1{\sqrt x}\,dx$

==

1. $[x^2+x]_1^3=12-2=$ **10**.
2. $e^2-1\approx6{,}39$.
3. $\ln e-\ln1=$ **1**.
4. $[2\sqrt x]_1^4=4-2=$ **2**.

@@ 2 Avec une composée

1. $\displaystyle\int_0^1e^{-2x}\,dx$
2. $\displaystyle\int_0^2\dfrac{2x}{x^2+1}\,dx$
3. $\displaystyle\int_0^{\pi/6}\cos(3x)\,dx$

==

1. $\left[-\dfrac12e^{-2x}\right]_0^1=\dfrac{1-e^{-2}}2\approx$ **0,43**.
2. $[\ln(x^2+1)]_0^2=\ln5\approx$ **1,61**.
3. $\left[\dfrac{\sin(3x)}3\right]_0^{\pi/6}=\dfrac{\sin\frac\pi2}3=\dfrac13$.
%% abs((1-exp(-2))/2-0.432)<0.001

@@ 2 L'énergie d'un panneau solaire

La puissance d'un panneau (en watts) entre 6 h et 18 h est $P(t)=300\sin\left(\dfrac{\pi t}{12}\right)$, où $t$ est le temps en heures depuis 6 h. L'énergie produite (en Wh) est l'intégrale de la puissance.

1. À quelle heure la puissance est-elle maximale ?
2. Calcule l'énergie produite dans la journée.
3. Combien de temps une ampoule de 10 W peut-elle éclairer avec cette énergie ?

==

1. $\sin$ vaut 1 pour $\dfrac{\pi t}{12}=\dfrac\pi2$, $t=6$ : à **midi**.
2. Primitive : $-\dfrac{3600}\pi\cos\left(\dfrac{\pi t}{12}\right)$. De 0 à 12 : $\dfrac{3600}\pi(1+1)=\dfrac{7200}\pi\approx$ **2 292 Wh**.
3. $\dfrac{2292}{10}\approx$ **229 heures**, plus de 9 jours.
%% abs(7200/PI-2291.8)<0.1

@@ retenir

$\displaystyle\int_a^bf(x)\,dx=F(b)-F(a)$, avec $F$ une primitive de $f$.
La dérivée de $x\mapsto\displaystyle\int_a^xf(t)\,dt$ est $f$.
On contrôle le signe et l'ordre de grandeur.

# 40 | Propriétés de l'intégrale et valeur moyenne

> Découper, comparer et calculer une moyenne avec l'intégrale.

:::prop Propriétés
Pour $f$ et $g$ continues :
- **Chasles** : $\displaystyle\int_a^bf+\int_b^cf=\int_a^cf$
- **Bornes** : $\displaystyle\int_a^af=0$ et $\displaystyle\int_b^af=-\int_a^bf$
- **Linéarité** : $\displaystyle\int_a^b(f+g)=\int_a^bf+\int_a^bg$ et $\displaystyle\int_a^bkf=k\int_a^bf$
- **Positivité** ($a\leq b$) : si $f\geq0$, alors $\displaystyle\int_a^bf\geq0$
- **Ordre** ($a\leq b$) : si $f\leq g$, alors $\displaystyle\int_a^bf\leq\int_a^bg$
:::

:::def Valeur moyenne
$$\mu=\dfrac1{b-a}\int_a^bf(x)\,dx$$
C'est la hauteur du rectangle de base $[a\,;b]$ qui a la **même aire** que le domaine sous la courbe.
:::

:::exemple Moyenne de $x^2$ sur $[0\,;3]$
$\mu=\dfrac13\left[\dfrac{x^3}3\right]_0^3=\dfrac13\times9=3$.
:::

:::methode Encadrer sans calculer
On encadre $f$ sur $[a\,;b]$, puis on **intègre** chaque membre. Si $m\leq f\leq M$ : $m(b-a)\leq\displaystyle\int_a^bf\leq M(b-a)$.
:::

:::exemple $I=\displaystyle\int_0^1e^{-x^2}dx$
On ne connaît pas de primitive simple. Mais sur $[0\,;1]$, $e^{-1}\leq e^{-x^2}\leq1$. Donc $0{,}36\leq I\leq1$. La positivité donne une information même sans calcul.
:::

@@ pieges

- **Pas de règle pour le produit.** $\int fg$ n'est pas $\int f\times\int g$.
- **La moyenne n'est pas la moyenne des deux bouts.** Pour $x^2$ sur $[0\,;3]$, $\dfrac{0+9}2=4{,}5$, mais $\mu=3$.
- **L'ordre exige $a\leq b$.**
- **La réciproque est fausse** : $\int f\geq0$ ne prouve pas que $f\geq0$.
- **Diviser par $b-a$**, la longueur, et pas par $b$.

@@ 1 Utiliser les propriétés

On donne $\displaystyle\int_0^2f=5$, $\displaystyle\int_2^6f=-1$ et $\displaystyle\int_0^2g=3$.

1. $\displaystyle\int_0^6f$
2. $\displaystyle\int_0^2(2f-g)$
3. $\displaystyle\int_6^2f$
4. La valeur moyenne de $f$ sur $[0\,;6]$

==

1. $5-1=$ **4**. 2. $10-3=$ **7**. 3. **1**. 4. $\dfrac46=\dfrac23$.

@@ 2 La température moyenne

La température (en °C) entre 0 h et 24 h est $T(t)=12-5\cos\left(\dfrac{\pi t}{12}\right)$.

1. Calcule la température moyenne sur la journée.
2. Calcule la température moyenne entre 6 h et 18 h.
3. Pourquoi la première réponse était-elle prévisible ?

==

1. Primitive : $12t-\dfrac{60}\pi\sin\left(\dfrac{\pi t}{12}\right)$. De 0 à 24 : $288$. $\mu=\dfrac{288}{24}=$ **12 °C**.
2. De 6 à 18 : $144-\dfrac{60}\pi(-1-1)=144+\dfrac{120}\pi$. $\mu=12+\dfrac{10}\pi\approx$ **15,2 °C**.
3. Sur une période complète, le cosinus passe autant de temps au-dessus qu'en dessous de 0 : sa moyenne est nulle.
%% abs(12+10/PI-15.18)<0.01

@@ 2 Encadrer une intégrale

$I=\displaystyle\int_0^1\dfrac{x^2}{1+x}\,dx$.

1. Montre que, pour $x\in[0\,;1]$ : $\dfrac{x^2}2\leq\dfrac{x^2}{1+x}\leq x^2$.
2. Déduis-en un encadrement de $I$.
3. Vérifie que $\dfrac{x^2}{1+x}=x-1+\dfrac1{1+x}$, puis calcule $I$ exactement.

==

1. $1\leq1+x\leq2$, donc $\dfrac12\leq\dfrac1{1+x}\leq1$. On multiplie par $x^2\geq0$.
2. On intègre : $\dfrac16\leq I\leq\dfrac13$.
3. $\dfrac{(x-1)(x+1)+1}{1+x}=\dfrac{x^2}{1+x}$. $I=\left[\dfrac{x^2}2-x+\ln(1+x)\right]_0^1=\ln2-\dfrac12\approx$ **0,193**. C'est bien entre 0,167 et 0,333.
%% abs(log(2)-0.5-0.193)<0.001

@@ retenir

Chasles, linéarité, positivité : les trois outils.
Valeur moyenne : $\mu=\dfrac1{b-a}\displaystyle\int_a^bf$.
Pour encadrer une intégrale, on encadre la fonction, puis on intègre.

# 41 | Aire entre deux courbes

> Calculer une aire quand la fonction change de signe ou entre deux courbes.

:::prop Fonction négative
Si $f\leq0$ sur $[a\,;b]$, $\displaystyle\int_a^bf$ est **négative** : c'est l'opposé de l'aire. Quand $f$ change de signe, l'intégrale est une aire **algébrique** : ce qui est au-dessus de l'axe, moins ce qui est en dessous.
:::

:::prop Entre deux courbes
Si $f\geq g$ sur $[a\,;b]$, l'aire comprise entre les deux courbes et les droites $x=a$, $x=b$ est
$$\int_a^b\big(f(x)-g(x)\big)\,dx$$
« Celle du dessus **moins** celle du dessous. »
:::

!courbe f=4-x*x ; f=x+2 ; -3,3,-3,5 ; point -2,0 ; point 1,3 ; alt Parabole et droite qui se coupent en deux points ; legende $4-x^2$ et $x+2$ se coupent en $-2$ et en $1$.

:::methode Cinq étapes
1. Trouver les points d'intersection : $f(x)=g(x)$.
2. Étudier le **signe** de $f-g$ entre ces points.
3. Découper si le signe change.
4. Intégrer « dessus moins dessous » sur chaque morceau.
5. Additionner, avec l'unité.
:::

:::exemple La figure ci-dessus
$4-x^2=x+2\iff x^2+x-2=0$ : $x=1$ ou $x=-2$. Entre les deux, $4-x^2$ est au-dessus.
$$\int_{-2}^1(2-x-x^2)\,dx=\left[2x-\dfrac{x^2}2-\dfrac{x^3}3\right]_{-2}^1$$

$$=\dfrac76-\left(-\dfrac{10}3\right)=\dfrac92$$
:::
%% abs((2-0.5-1/3)-(-4-2+8/3)-4.5)<1e-9

@@ pieges

- **Une aire est positive.** Résultat négatif ? Les courbes sont inversées.
- **Ne pas découper.** $\displaystyle\int_{-1}^1x^3dx=0$, mais l'aire vaut $\dfrac12$.
- **Peu importe que $f$ ou $g$ soit négative** : seule compte la **différence**.
- **Parenthèses** autour de $g(x)$ dans la soustraction.
- **L'unité** : unités d'aire, ou cm² si l'échelle est donnée.

@@ 1 Position et aire

$f(x)=x$ et $g(x)=x^2$ sur $[0\,;1]$.

1. Quelle courbe est au-dessus ?
2. Calcule l'aire entre les deux courbes.

==

1. $x-x^2=x(1-x)\geq0$ sur $[0\,;1]$ : celle de $f$.
2. $\left[\dfrac{x^2}2-\dfrac{x^3}3\right]_0^1=\dfrac12-\dfrac13=\dfrac16$ unité d'aire.

@@ 2 Avec découpage

$f(x)=x^2-4$ sur $[0\,;3]$.

1. Étudie le signe de $f$.
2. Calcule $\displaystyle\int_0^3f(x)\,dx$.
3. Calcule l'aire totale entre la courbe et l'axe des abscisses. Pourquoi est-ce différent ?

==

1. Négative sur $[0\,;2]$, positive sur $[2\,;3]$.
2. $\left[\dfrac{x^3}3-4x\right]_0^3=9-12=$ **−3**.
3. $\displaystyle\int_0^2f=\dfrac83-8=-\dfrac{16}3$ : aire $\dfrac{16}3$. $\displaystyle\int_2^3f=-3+\dfrac{16}3=\dfrac73$. Aire totale : $\dfrac{23}3\approx$ **7,67**. Dans l'intégrale, la partie sous l'axe compte **en négatif**.
%% abs(16/3+7/3-7.667)<0.001

@@ 2 Le partage des richesses

La courbe de Lorenz d'un pays est modélisée par $L(x)=x^3$ : les $x$ les plus pauvres (en proportion) possèdent la part $L(x)$ des richesses.

1. Quelle part possèdent les 50 % les plus pauvres ? les 10 % les plus riches ?
2. Si tout le monde avait la même chose, on aurait $L(x)=x$. Calcule l'aire entre les deux courbes sur $[0\,;1]$.
3. L'indice de Gini est le double de cette aire. Calcule-le. Que vaudrait-il dans un pays parfaitement égalitaire ?

==

1. $0{,}5^3=$ **12,5 %**. Les 10 % les plus riches : $1-0{,}9^3=$ **27,1 %**.
2. $x\geq x^3$ sur $[0\,;1]$ : $\left[\dfrac{x^2}2-\dfrac{x^4}4\right]_0^1=\dfrac14$.
3. Gini : **0,5**. Dans un pays égalitaire : **0**.
%% abs(1-0.9**3-0.271)<1e-9

@@ retenir

Aire entre deux courbes : $\displaystyle\int_a^b(\text{dessus}-\text{dessous})$.
Sous l'axe, l'intégrale compte en négatif : on découpe.
On étudie d'abord le signe de $f-g$.

# 42 | L'intégration par parties

> Calculer l'intégrale d'un produit.

Comment calculer $\displaystyle\int_0^1xe^x\,dx$ ? Aucune forme $u'e^u$. On utilise la dérivée d'un produit, à l'envers.

:::prop Intégration par parties (IPP)
Si $u$ et $v$ sont dérivables, avec $u'$ et $v'$ continues :
$$\int_a^bu(x)v'(x)\,dx=\big[u(x)v(x)\big]_a^b-\int_a^bu'(x)v(x)\,dx$$

**Démonstration (à connaître).** $(uv)'=u'v+uv'$. On intègre de $a$ à $b$ : $\big[uv\big]_a^b=\displaystyle\int_a^bu'v+\int_a^buv'$. On isole $\displaystyle\int_a^buv'$.
:::

:::methode Bien choisir
- $u$ : la partie qui se **simplifie** quand on la dérive ($x$, $x^2$, $\ln x$).
- $v'$ : la partie dont on connaît une **primitive** ($e^x$, $\cos x$, $\sin x$, $x$).

On écrit les quatre fonctions dans un petit tableau **avant** de calculer.
:::

:::exemple $\displaystyle\int_0^1xe^x\,dx$
$u=x$, $u'=1$ ; $v'=e^x$, $v=e^x$.
$$\big[xe^x\big]_0^1-\int_0^1e^x\,dx=e-(e-1)=1$$
:::

:::exemple Une primitive de $\ln$
Sur $[1\,;b]$ : $u=\ln x$, $u'=\dfrac1x$ ; $v'=1$, $v=x$.
$\displaystyle\int_1^b\ln x\,dx=[x\ln x]_1^b-\int_1^b1\,dx=b\ln b-b+1$. Donc $x\ln x-x$ est une primitive de $\ln x$.
:::

@@ pieges

- **Le signe moins** devant la deuxième intégrale.
- **Mauvais choix** : si la nouvelle intégrale est plus compliquée, on échange $u$ et $v'$.
- **Oublier le crochet** ou ses deux bornes.
- **Avec $\ln x$, c'est lui qu'on dérive** : on prend $u=\ln x$.
- **Parfois il en faut deux** : avec $x^2e^x$, une IPP donne $xe^x$, puis une autre.

@@ 1 Appliquer la formule

1. $\displaystyle\int_0^\pi x\sin x\,dx$
2. $\displaystyle\int_1^ex\ln x\,dx$

==

1. $u=x$, $v'=\sin x$, $v=-\cos x$. $[-x\cos x]_0^\pi+\displaystyle\int_0^\pi\cos x\,dx=\pi+0=$ $\pi$.
2. $u=\ln x$, $v'=x$, $v=\dfrac{x^2}2$. $\left[\dfrac{x^2}2\ln x\right]_1^e-\displaystyle\int_1^e\dfrac x2\,dx=\dfrac{e^2}2-\dfrac{e^2-1}4=\dfrac{e^2+1}4\approx2{,}10$.
%% abs((exp(2)+1)/4-2.097)<0.001

@@ 2 Deux fois de suite

Calcule $J=\displaystyle\int_0^1x^2e^x\,dx$ en utilisant le résultat du cours.

==

$u=x^2$, $u'=2x$, $v'=v=e^x$. $J=[x^2e^x]_0^1-2\displaystyle\int_0^1xe^x\,dx=e-2\times1=$ $e-2\approx$ **0,718**.
Contrôle : sur $[0\,;1]$, $0\leq x^2e^x\leq e$, donc $J$ est positif et raisonnable.
%% (()=>{let s=0;for(let i=0;i<10000;i++){const x=(i+.5)/10000;s+=x*x*exp(x)/10000}return abs(s-(E-2))<1e-6})()

@@ 2 La quantité de médicament

La vitesse d'élimination d'un médicament (en mg/h) est $r(t)=8te^{-t}$, $t$ en heures. La quantité éliminée entre 0 et $T$ est $Q(T)=\displaystyle\int_0^T8te^{-t}\,dt$.

1. Avec une IPP, montre que $Q(T)=8-8(T+1)e^{-T}$.
2. Calcule $Q(3)$.
3. Trouve $\lim\limits_{T\to+\infty}Q(T)$ et interprète.

==

1. $u=8t$, $v'=e^{-t}$, $v=-e^{-t}$. $[-8te^{-t}]_0^T+8\displaystyle\int_0^Te^{-t}\,dt=-8Te^{-T}+8(1-e^{-T})=8-8(T+1)e^{-T}$.
2. $8-32e^{-3}\approx$ **6,4 mg**.
3. $Te^{-T}\to0$ et $e^{-T}\to0$ : **8 mg**. C'est la quantité totale qui finit par être éliminée.
%% abs(8-32*exp(-3)-6.407)<0.001

@@ retenir

$\displaystyle\int uv'=[uv]-\int u'v$.
$u$ : ce qui se simplifie en dérivant. $v'$ : ce qu'on sait intégrer.
Avec $\ln x$, on choisit $u=\ln x$.

# 43 | Suites d'intégrales, calcul numérique, et bilan

> Étudier une suite définie par une intégrale et approcher une intégrale avec Python.

:::methode Suite $I_n=\displaystyle\int_a^bf_n(x)\,dx$
- **Signe et variations** : on compare les fonctions, $f_{n+1}-f_n$, **sous** l'intégrale.
- **Limite** : on encadre $f_n$, on intègre, puis gendarmes.
- **Relation de récurrence** : souvent une IPP.
:::

:::exemple $I_n=\displaystyle\int_0^1x^ne^x\,dx$
Sur $[0\,;1]$, $0\leq x^ne^x\leq e\,x^n$. On intègre : $0\leq I_n\leq\dfrac e{n+1}$. Donc $I_n\to0$.
:::

### Trois méthodes pour approcher une intégrale

On coupe $[a\,;b]$ en $n$ bandes de largeur $h$.

| Méthode | Aire d'une bande |
|---|---|
| Rectangles à gauche | $h\,f(x_k)$ |
| Points milieux | $h\,f\left(\frac{x_k+x_{k+1}}2\right)$ |
| Trapèzes | $h\,\frac{f(x_k)+f(x_{k+1})}2$ |

:::python Trapèzes, et hasard
```python
from random import random

def trapezes(f, a, b, n):
    h = (b - a) / n
    s = 0
    for k in range(n):
        s = s + h * (f(a + k*h) + f(a + (k+1)*h)) / 2
    return s

def monte_carlo(f, n):     # f entre 0 et 1 sur [0;1]
    c = 0
    for k in range(n):
        if random() <= f(random()):
            c = c + 1
    return c / n           # proportion de points sous la courbe
```
:::

@@ pieges

- **Comparer les intégrales sans comparer les fonctions.** On part toujours d'une inégalité vraie sur **tout** $[a\,;b]$.
- **$x^{n+1}\leq x^n$ sur $[0\,;1]$**, mais c'est l'inverse pour $x\geq1$.
- **Dans $I_n$, la variable est $n$**, pas $x$.
- **Une fonction convexe** est sous ses cordes : les trapèzes **surestiment**.
- **Monte-Carlo** est lent : pour une précision 10 fois meilleure, il faut 100 fois plus de points.

@@ 1 Une suite simple

$I_n=\displaystyle\int_0^1x^n\,dx$.

1. Calcule $I_n$.
2. Montre de deux façons que la suite est décroissante.
3. Donne sa limite.

==

1. $I_n=\dfrac1{n+1}$.
2. Par la formule ; ou bien : $x^{n+1}\leq x^n$ sur $[0\,;1]$, donc $I_{n+1}\leq I_n$.
3. **0**.

@@ 2 Récurrence par IPP

$I_n=\displaystyle\int_0^1x^ne^x\,dx$.

1. Calcule $I_0$.
2. Montre que $I_{n+1}=e-(n+1)I_n$.
3. Calcule $I_1$, $I_2$ et $I_3$. Vérifie que $0\leq I_3\leq\dfrac e4$.

==

1. $I_0=e-1$.
2. $u=x^{n+1}$, $v'=e^x$ : $[x^{n+1}e^x]_0^1-(n+1)\displaystyle\int_0^1x^ne^x\,dx=e-(n+1)I_n$.
3. $I_1=e-(e-1)=1$ ; $I_2=e-2$ ; $I_3=e-3(e-2)=6-2e\approx$ **0,563**. Et $\dfrac e4\approx0{,}68$ : correct.
%% abs(6-2*E-0.5634)<0.0001

@@ 2 Approcher ln 2

$\ln2=\displaystyle\int_1^2\dfrac1x\,dx$.

1. Applique la méthode des trapèzes avec 2 bandes.
2. La valeur trouvée est-elle trop grande ou trop petite ? Pourquoi ?
3. Applique les points milieux avec 2 bandes. Que remarques-tu ?

==

1. $h=0{,}5$. $\dfrac{0{,}5}2\left(1+\dfrac1{1{,}5}\right)+\dfrac{0{,}5}2\left(\dfrac1{1{,}5}+\dfrac12\right)=\dfrac{17}{24}\approx$ **0,7083**.
2. Trop **grande** ($\ln2\approx0{,}6931$) : $\dfrac1x$ est **convexe**, la courbe est sous les cordes.
3. $0{,}5\left(\dfrac1{1{,}25}+\dfrac1{1{,}75}\right)\approx$ **0,6857**, trop petite, et deux fois plus proche. Les deux méthodes **encadrent** la vraie valeur.
%% abs(17/24-0.7083)<0.0001 && abs(0.5*(0.8+1/1.75)-0.6857)<0.0001

@@ retenir

Suite d'intégrales : on encadre la fonction, on intègre, on passe à la limite.
Rectangles, milieux, trapèzes : on remplace la courbe par des figures simples.
Convexe : les trapèzes donnent une valeur trop grande.
