# 13 | Limites à l'infini et asymptotes horizontales

> Étudier une fonction très loin à droite ou à gauche.

Un café refroidit et s'approche de la température de la pièce. Sa courbe s'aplatit contre une droite : une **asymptote**.

:::def Limites en l'infini
- $\lim\limits_{x\to+\infty}f(x)=\ell$ : tout intervalle ouvert autour de $\ell$ contient toutes les valeurs $f(x)$ dès que $x$ est assez grand.
- $\lim\limits_{x\to+\infty}f(x)=+\infty$ : $f(x)$ dépasse n'importe quel nombre dès que $x$ est assez grand.

On définit de même les limites en $-\infty$.
:::

:::def Asymptote horizontale
Si $\lim\limits_{x\to+\infty}f(x)=\ell$, la droite d'équation $y=\ell$ est **asymptote horizontale** à la courbe en $+\infty$.
:::

:::prop Limites de référence
| Fonction | en $-\infty$ | en $+\infty$ |
|---|---|---|
| $x^2$ | $+\infty$ | $+\infty$ |
| $x^3$ | $-\infty$ | $+\infty$ |
| $\frac1x$ | $0$ | $0$ |
| $e^x$ | $0$ | $+\infty$ |
| $\sqrt x$ | non définie | $+\infty$ |
:::

!courbe f=2+1/x ; -6,6,-3,7 ; horizontal 2 ; alt Courbe de 2 + 1/x et droite y = 2 ; legende La courbe de $2+\frac1x$ s'approche de la droite $y=2$ des deux côtés.

:::exemple $f(x)=2+\dfrac1x$
$\dfrac1x\to0$ en $+\infty$ et en $-\infty$. Donc $f(x)\to2$ des deux côtés : la droite $y=2$ est asymptote.
:::

@@ pieges

- **Une courbe peut couper son asymptote.** $\dfrac{\sin x}x$ traverse l'axe une infinité de fois en s'en approchant.
- **L'asymptote est une droite** : on écrit « $y=2$ », pas « $2$ ».
- **En $-\infty$, attention aux signes.** $x^3\to-\infty$, mais $x^2\to+\infty$.
- **$\cos$ et $\sin$ n'ont pas de limite en l'infini.**
- **$e^x$ est très dissymétrique** : $0$ à gauche, $+\infty$ à droite. Et $e^{-x}$, c'est l'inverse.

@@ 1 Lire les limites

1. $\lim\limits_{x\to+\infty}\left(5-\dfrac3x\right)$
2. $\lim\limits_{x\to-\infty}\left(e^x+4\right)$
3. $\lim\limits_{x\to-\infty}x^3$
4. Quelles asymptotes les réponses 1 et 2 donnent-elles ?

==

1. **5**. 2. **4**. 3. $-\infty$.
4. La droite $y=5$ en $+\infty$ pour la première, la droite $y=4$ en $-\infty$ pour la deuxième.

@@ 2 Le café

La température d'un café (en °C), $t$ minutes après le service, est $T(t)=20+60e^{-0{,}1t}$.

1. Quelle est la température au départ ?
2. Calcule $\lim\limits_{t\to+\infty}T(t)$. Interprète.
3. Quelle est la position de la courbe par rapport à son asymptote ?
4. Calcule $T(10)$ au degré près.

==

1. $T(0)=20+60=$ **80 °C**.
2. $e^{-0{,}1t}\to0$, donc $T(t)\to$ **20**. Le café s'approche de la température de la pièce.
3. $T(t)-20=60e^{-0{,}1t}>0$ : la courbe est **au-dessus** de la droite $y=20$.
4. $20+60e^{-1}\approx$ **42 °C**.
%% round(20+60*exp(-1))===42

@@ 2 Deux asymptotes

$f(x)=\dfrac{4}{1+e^{-x}}$, définie sur $\mathbb R$.

1. Calcule la limite en $+\infty$.
2. Calcule la limite en $-\infty$.
3. Donne les asymptotes. Montre que $0<f(x)<4$.
4. Cette courbe décrit la diffusion d'une vidéo (en millions de vues). Que représente 4 ?

==

1. $e^{-x}\to0$, donc $f(x)\to\dfrac41=$ **4**.
2. $e^{-x}\to+\infty$, donc $f(x)\to$ **0**.
3. $y=4$ en $+\infty$ et $y=0$ en $-\infty$. Comme $e^{-x}>0$, $1+e^{-x}>1$, donc $0<f(x)<4$.
4. Le **plafond** : le nombre maximal de vues, jamais tout à fait atteint.

@@ retenir

$f(x)\to\ell$ en $\pm\infty$ : asymptote horizontale $y=\ell$.
$e^x\to0$ en $-\infty$ et $e^x\to+\infty$ en $+\infty$.
Une courbe peut couper son asymptote.

# 14 | Limites en un point et asymptotes verticales

> Étudier une fonction près d'une valeur interdite.

Que se passe-t-il quand on divise par un nombre presque nul ? Le résultat explose. Mais dans quel sens ?

:::def Limite infinie en un point
$\lim\limits_{x\to a}f(x)=+\infty$ : $f(x)$ dépasse n'importe quel nombre dès que $x$ est assez proche de $a$. La droite $x=a$ est alors **asymptote verticale**.
:::

On distingue parfois les deux côtés : $x\to a^+$ (à droite, $x>a$) et $x\to a^-$ (à gauche, $x<a$).

:::exemple La fonction inverse en 0
$\lim\limits_{x\to0^+}\dfrac1x=+\infty$ et $\lim\limits_{x\to0^-}\dfrac1x=-\infty$. L'axe des ordonnées est asymptote.
:::

!courbe f=1/(x-1)+1 ; -4,6,-5,7 ; vertical 1 ; horizontal 1 ; alt Courbe avec une asymptote verticale x=1 et une asymptote horizontale y=1 ; legende $f(x)=1+\dfrac1{x-1}$ : une asymptote verticale $x=1$ et une horizontale $y=1$.

:::methode Étudier la limite en une valeur interdite $a$
1. Limite du **numérateur** en $a$ (un nombre non nul).
2. **Signe** du dénominateur juste à gauche et juste à droite.
3. Conclure avec la règle des signes : $\dfrac{\ell}{0^+}$ ou $\dfrac{\ell}{0^-}$.
:::

:::exemple $f(x)=\dfrac{x+1}{x-3}$ en $3$
Le numérateur tend vers 4. À droite de 3, $x-3$ est positif et tend vers 0 : la limite est $+\infty$. À gauche, $x-3$ est négatif : la limite est $-\infty$.
:::

@@ pieges

- **Écrire « $\frac40=\infty$ ».** On ne divise jamais par 0. On écrit une **limite**, avec le signe du dénominateur.
- **Oublier de séparer les côtés.** Les deux limites sont souvent opposées.
- **Un carré au dénominateur** : $(x-3)^2$ est positif des deux côtés, même limite.
- **$\frac00$ est indéterminé.** $\dfrac{x^2-9}{x-3}=x+3$ pour $x\neq3$ : la limite en 3 vaut $6$, il n'y a **pas** d'asymptote.
- **Vertical et horizontal.** $x=a$ est verticale, $y=\ell$ est horizontale.

@@ 1 Trouver la bonne limite

1. $\lim\limits_{x\to2^+}\dfrac1{x-2}$
2. $\lim\limits_{x\to2^-}\dfrac1{x-2}$
3. $\lim\limits_{x\to5}\dfrac{3}{(x-5)^2}$
4. $\lim\limits_{x\to0^+}\left(1-\dfrac2x\right)$

==

1. $+\infty$. 2. $-\infty$. 3. $+\infty$ des deux côtés. 4. $-\infty$.

@@ 2 Une étude aux bornes

$f(x)=\dfrac{2x+1}{x-1}$, définie sur $\mathbb R$ privé de 1.

1. Calcule les limites en $1^-$ et en $1^+$.
2. Montre que $f(x)=2+\dfrac3{x-1}$. Déduis-en les limites en $\pm\infty$.
3. Donne toutes les asymptotes.
4. Où la courbe est-elle au-dessus de la droite $y=2$ ?

==

1. Numérateur : $3$. En $1^+$, dénominateur $0^+$ : $+\infty$. En $1^-$ : $-\infty$.
2. $2+\dfrac3{x-1}=\dfrac{2x-2+3}{x-1}=\dfrac{2x+1}{x-1}$. Donc $f(x)\to$ **2** en $+\infty$ et en $-\infty$.
3. $x=1$ (verticale) et $y=2$ (horizontale).
4. $f(x)-2=\dfrac3{x-1}$ est positif pour $x>1$ : au-dessus pour $x>1$, en dessous pour $x<1$.

@@ 2 Asymptote ou pas ?

1. $g(x)=\dfrac{x^2-4}{x-2}$. Simplifie, puis donne la limite en 2. Y a-t-il une asymptote ?
2. $h(x)=\dfrac{x-5}{x^2-4}$. Donne les limites en $2^+$ et $2^-$.
3. Explique à un camarade pourquoi « le dénominateur s'annule » ne suffit pas pour avoir une asymptote.

==

1. $g(x)=x+2$ pour $x\neq2$. Limite : **4**. Pas d'asymptote : la courbe est une droite avec un point manquant.
2. Le numérateur tend vers $-3$. $x^2-4$ est positif juste après 2 et négatif juste avant. En $2^+$ : $-\infty$. En $2^-$ : $+\infty$.
3. Si le **numérateur** s'annule aussi, on a la forme $\frac00$. Après simplification, la limite peut être finie.

@@ retenir

$f(x)\to\pm\infty$ quand $x\to a$ : asymptote verticale $x=a$.
On regarde le signe du dénominateur de chaque côté.
$\frac00$ : on simplifie avant de conclure.

# 15 | Calculer une limite : opérations et terme dominant

> Choisir la bonne méthode devant une limite de fonction.

Les règles sont les mêmes que pour les suites (jour 8), avec les mêmes quatre formes indéterminées.

:::prop Polynômes et quotients, en $\pm\infty$ seulement
- Un polynôme se comporte comme son **terme de plus haut degré**.
- Un quotient de polynômes se comporte comme le quotient des termes de plus haut degré.

On le justifie en factorisant.
:::

:::exemple En $-\infty$
$f(x)=x^3-5x^2=x^3\left(1-\dfrac5x\right)$. Le premier facteur tend vers $-\infty$, le second vers $1$ : $f(x)\to-\infty$.
:::

:::prop Limite d'une composée
Si $u(x)\to b$ et $v(X)\to c$ quand $X\to b$, alors $v(u(x))\to c$.
:::

:::exemple $e^{1/x}$ en $+\infty$
$\dfrac1x\to0$ et $e^X\to1$ quand $X\to0$. Donc $e^{1/x}\to1$.
:::

:::methode Quel réflexe ?
| Je vois… | Je pense à… |
|---|---|
| des puissances, en l'infini | factoriser |
| une racine, $\infty-\infty$ | l'expression conjuguée |
| $\cos$ ou $\sin$ | encadrer |
| une fonction dans une fonction | poser $X=u(x)$ |
| $\frac00$ en $a$ | simplifier, ou reconnaître une dérivée |
:::

La dernière ligne est jolie : $\lim\limits_{x\to0}\dfrac{e^x-1}x$ est le taux de variation de $\exp$ en 0. C'est donc $\exp'(0)=1$.

@@ pieges

- **Le terme de plus haut degré, mais seulement en l'infini.** En $x\to0$, c'est le plus petit degré qui domine.
- **$\sqrt{x^2}=|x|$.** En $-\infty$, $\sqrt{x^2}=-x$.
- **Changer de variable sans changer la limite.** Quand $x\to0^+$, $X=\frac1x\to+\infty$.
- **Écrire $+\infty-\infty=0$.** Toujours interdit.
- **Oublier de conclure** : une limite sur la copie se termine par une phrase sur l'asymptote, si on la demande.

@@ 1 Termes dominants

1. $\lim\limits_{x\to+\infty}(3x^2-7x+1)$
2. $\lim\limits_{x\to-\infty}(2x^3+x^2)$
3. $\lim\limits_{x\to+\infty}\dfrac{6x^2+1}{2x^2-x}$
4. $\lim\limits_{x\to-\infty}\dfrac{x+1}{x^2+3}$

==

1. $+\infty$. 2. $-\infty$. 3. $\dfrac{6}{2}=$ **3**. 4. Comme $\dfrac1x$ : **0**.

@@ 2 Quatre méthodes

1. $\lim\limits_{x\to+\infty}e^{-x^2}$
2. $\lim\limits_{x\to+\infty}\dfrac{x+\cos x}{x}$
3. $\lim\limits_{x\to0}\dfrac{(1+x)^2-1}{x}$
4. $\lim\limits_{x\to+\infty}\left(\sqrt{x+3}-\sqrt x\right)$

==

1. $-x^2\to-\infty$ et $e^X\to0$ en $-\infty$ : **0**.
2. $\dfrac{x+\cos x}x=1+\dfrac{\cos x}x$, et $-\dfrac1x\leq\dfrac{\cos x}x\leq\dfrac1x$ pour $x>0$ : **1**.
3. $\dfrac{2x+x^2}x=2+x$ : **2**. C'est la dérivée de $x^2$ en 1.
4. On multiplie par la conjuguée : $\dfrac{3}{\sqrt{x+3}+\sqrt x}$ : **0**.

@@ 2 La lentille

Une lentille de focale 5 cm forme l'image d'un objet placé à $x$ cm ($x>5$). La distance de l'image est $d(x)=\dfrac{5x}{x-5}$.

1. Calcule $d(10)$ et $d(30)$.
2. Calcule la limite en $+\infty$. Interprète.
3. Calcule la limite en $5^+$. Que se passe-t-il pour l'image ?

==

1. $d(10)=$ **10 cm** et $d(30)=\dfrac{150}{25}=$ **6 cm**.
2. $\dfrac{5x}{x(1-\frac5x)}\to$ **5** : l'image d'un objet très lointain se forme à la focale.
3. Numérateur $25$, dénominateur $0^+$ : $+\infty$. L'image part **très loin** : on ne peut plus la capter sur un écran.
%% 5*10/5===10 && 150/25===6

@@ retenir

En $\pm\infty$, un polynôme suit son terme de plus haut degré (on factorise).
Composée : on pose $X=u(x)$ et on suit la limite de $X$.
$\dfrac{f(x)-f(a)}{x-a}$ en $a$ : c'est $f'(a)$.

# 16 | Croissances comparées : l'exponentielle gagne toujours

> Comparer l'exponentielle et les puissances, et le démontrer.

Entre $x^{100}$ et $e^x$, qui gagne ? Au début, $x^{100}$ écrase tout. Mais très loin, l'exponentielle l'emporte toujours.

:::prop Croissances comparées
Pour tout entier $n\geq1$ :
$$\lim_{x\to+\infty}\dfrac{e^x}{x^n}=+\infty\qquad\lim_{x\to-\infty}x^ne^x=0$$
« À l'infini, l'exponentielle l'emporte sur les puissances. »
:::

:::info Démonstration (à connaître)
**Étape 1.** Pour tout réel $t$, $e^t\geq1+t>t$ : la courbe de $\exp$ est au-dessus de sa tangente en 0.
**Étape 2.** Soit $x>0$. On prend $t=\dfrac x{n+1}$ : $e^{\frac x{n+1}}>\dfrac x{n+1}$.
**Étape 3.** On élève à la puissance $n+1$ (tout est positif) : $e^x>\dfrac{x^{n+1}}{(n+1)^{n+1}}$.
**Étape 4.** On divise par $x^n$ : $\dfrac{e^x}{x^n}>\dfrac{x}{(n+1)^{n+1}}$. Le membre de droite tend vers $+\infty$. Par comparaison, $\dfrac{e^x}{x^n}\to+\infty$.
:::

:::exemple Trois utilisations
- $\dfrac{x^2}{e^x}\to0$ en $+\infty$ : c'est l'inverse de $\dfrac{e^x}{x^2}$.
- $xe^{-x}=\dfrac x{e^x}\to0$ en $+\infty$.
- $e^x-x^3=e^x\left(1-\dfrac{x^3}{e^x}\right)\to+\infty$.
:::

:::methode Avec une exponentielle
On met en facteur le terme **le plus fort**, l'exponentielle, puis on fait apparaître $\dfrac{x^n}{e^x}$.
:::

@@ pieges

- **Utiliser le théorème quand il n'y a pas d'indétermination.** $xe^x$ en $+\infty$ : c'est simplement $+\infty\times+\infty$.
- **Le mauvais côté.** $xe^x\to0$ en $-\infty$, pas en $+\infty$.
- **$e^{2x}$ et $e^x$.** Pour $\dfrac{e^{2x}}{x}$, écris $e^{2x}=e^x\times e^x$, ou pose $X=2x$.
- **Citer la règle.** Sur la copie : « par croissances comparées ».
- **« Gagner » à l'infini** ne dit rien pour les petites valeurs : $e^5\approx148$, mais $5^{10}\approx9{,}8$ millions.

@@ 1 Application directe

1. $\lim\limits_{x\to+\infty}\dfrac{e^x}{x^5}$
2. $\lim\limits_{x\to+\infty}x^3e^{-x}$
3. $\lim\limits_{x\to-\infty}(x^2e^x+7)$

==

1. $+\infty$. 2. $\dfrac{x^3}{e^x}\to$ **0**. 3. $x^2e^x\to0$, donc **7**.

@@ 2 Lever l'indétermination

1. $\lim\limits_{x\to+\infty}(e^x-5x^2)$
2. $\lim\limits_{x\to+\infty}\dfrac{e^x+x}{e^x-1}$
3. $\lim\limits_{x\to+\infty}\dfrac{e^{3x}}{x}$

==

1. $e^x\left(1-5\dfrac{x^2}{e^x}\right)$ : $+\infty\times1$, donc $+\infty$.
2. $\dfrac{e^x\left(1+\frac x{e^x}\right)}{e^x\left(1-e^{-x}\right)}\to\dfrac{1+0}{1-0}=$ **1**.
3. $\dfrac{e^{3x}}x=3\times\dfrac{e^{3x}}{3x}$. Avec $X=3x$, $\dfrac{e^X}X\to+\infty$ : $+\infty$.

@@ 2 Un médicament dans le sang

La concentration (en mg/L), $t$ heures après la prise, est $C(t)=6t\,e^{-t}$.

1. Calcule $C(0)$ et $\lim\limits_{t\to+\infty}C(t)$. Interprète.
2. Calcule $C'(t)$ et dresse le tableau de variations.
3. Quand la concentration est-elle maximale ? Combien vaut-elle ?

==

1. $C(0)=$ **0**. $C(t)=6\dfrac t{e^t}\to$ **0** par croissances comparées : le médicament finit par être éliminé.
2. $C'(t)=6e^{-t}-6te^{-t}=6(1-t)e^{-t}$, du signe de $1-t$. $C$ croît sur $[0\,;1]$, puis décroît.
3. À $t=$ **1 h**, avec $C(1)=6e^{-1}\approx$ **2,2 mg/L**.
%% abs(6*exp(-1)-2.2)<0.01

@@ retenir

$\dfrac{e^x}{x^n}\to+\infty$ en $+\infty$ ; $x^ne^x\to0$ en $-\infty$.
On factorise par l'exponentielle, puis on cite « par croissances comparées ».
La preuve part de $e^t>t$.
