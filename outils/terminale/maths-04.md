# 17 | Dériver une fonction composée

> Reconnaître une fonction dans une fonction et la dériver.

$e^{x^2}$, $\sqrt{3x+1}$, $(x^2-1)^5$ : ce sont des fonctions emboîtées. On applique $u$, puis $v$. C'est la **composée** $v\circ u$ : $(v\circ u)(x)=v(u(x))$.

:::prop Dérivée d'une composée
$$(v\circ u)'=(v'\circ u)\times u'$$
« Dérivée de l'extérieur, prise en $u(x)$, **fois** dérivée de l'intérieur. »
:::

:::prop Les cas à connaître
| Fonction | Dérivée |
|---|---|
| $e^u$ | $u'e^u$ |
| $u^n$ | $nu'u^{n-1}$ |
| $\sqrt u$ | $\frac{u'}{2\sqrt u}$ |
| $\frac1u$ | $-\frac{u'}{u^2}$ |
:::

:::exemple $f(x)=e^{x^2-3x}$
$u(x)=x^2-3x$ et $u'(x)=2x-3$. Donc $f'(x)=(2x-3)e^{x^2-3x}$.
:::

:::methode Trois lignes
1. Écrire $u(x)$ et $u'(x)$.
2. Choisir la formule.
3. Remplacer, puis **factoriser** pour étudier le signe.
:::

### Pourquoi le facteur $u'$ ?

Une roue tourne 3 fois plus vite que la manivelle. Si la vitre monte de 2 cm par tour de roue, elle monte de $2\times3=6$ cm par tour de manivelle. Les vitesses se **multiplient**.

@@ pieges

- **Oublier $u'$.** C'est l'erreur la plus fréquente : la dérivée de $e^{5x}$ est $5e^{5x}$.
- **Dériver l'intérieur dans l'exponentielle.** L'exposant ne change pas : $e^{u}$ reste $e^{u}$.
- **Confondre produit et composée.** $x^2e^x$ est un produit, $e^{x^2}$ une composée.
- **$\sqrt u$ n'est pas dérivable quand $u=0$.** On écrit $u(x)>0$.
- **Le sens de $v\circ u$** : on applique $u$ **d'abord**.

@@ 1 Appliquer les formules

Dérive.

1. $f(x)=e^{-2x+1}$
2. $g(x)=(3x-4)^5$
3. $h(x)=\sqrt{x^2+1}$

==

1. $f'(x)=-2e^{-2x+1}$.
2. $g'(x)=5\times3\times(3x-4)^4=15(3x-4)^4$.
3. $h'(x)=\dfrac{2x}{2\sqrt{x^2+1}}=\dfrac{x}{\sqrt{x^2+1}}$.
%% abs((pow(3*2.0001-4,5)-32)/0.0001-15*16)<0.2

@@ 2 Produit et composée

$f(x)=x\,e^{-x^2}$.

1. Calcule $f'(x)$ et factorise-la.
2. Étudie son signe et donne les variations de $f$.
3. Donne le maximum de $f$ (valeur exacte et approchée).

==

1. $f'(x)=e^{-x^2}+x\times(-2x)e^{-x^2}=(1-2x^2)e^{-x^2}$.
2. Du signe de $1-2x^2$, nul en $\pm\dfrac1{\sqrt2}$. $f$ décroît, croît sur $\left[-\dfrac1{\sqrt2}\,;\dfrac1{\sqrt2}\right]$, puis décroît.
3. $f\left(\dfrac1{\sqrt2}\right)=\dfrac{1}{\sqrt2}e^{-1/2}\approx$ **0,43**.
%% abs(exp(-0.5)/sqrt(2)-0.43)<0.002

@@ 2 Le plus court chemin

Un sauveteur est sur la plage, à 30 m du bord. Un nageur est dans l'eau, à 40 m du bord, et 100 m plus loin le long de la rive. Le sauveteur entre dans l'eau à $x$ mètres de sa position, mesurés le long de la rive. Il court à 6 m/s et nage à 2 m/s.

1. Montre que le temps total est $T(x)=\dfrac{\sqrt{x^2+900}}6+\dfrac{\sqrt{(100-x)^2+1600}}2$.
2. Calcule $T'(x)$.
3. Avec la calculatrice, compare $T(43)$ (ligne presque droite), $T(85)$ et $T(100)$. Que conseilles-tu ?

==

1. Pythagore sur le sable : $\sqrt{x^2+30^2}$, divisé par 6. Dans l'eau : $\sqrt{(100-x)^2+40^2}$, divisé par 2.
2. $T'(x)=\dfrac{x}{6\sqrt{x^2+900}}-\dfrac{100-x}{2\sqrt{(100-x)^2+1600}}$.
3. $T(43)\approx43{,}6$ s ; $T(85)\approx36{,}4$ s ; $T(100)\approx37{,}4$ s. La ligne droite n'est pas la plus rapide : il vaut mieux **courir plus longtemps** et nager moins. La lumière fait de même quand elle entre dans l'eau.
%% abs(sqrt(43*43+900)/6+sqrt(57*57+1600)/2-43.6)<0.1 && abs(sqrt(85*85+900)/6+sqrt(225+1600)/2-36.4)<0.1 && abs(sqrt(10900)/6+20-37.4)<0.1

@@ retenir

$(v\circ u)'=(v'\circ u)\times u'$.
$(e^u)'=u'e^u$ ; $(u^n)'=nu'u^{n-1}$ ; $(\sqrt u)'=\dfrac{u'}{2\sqrt u}$.
On n'oublie jamais le facteur $u'$.

# 18 | L'étude complète d'une fonction

> Enchaîner limites, dérivée, variations et courbe.

C'est l'exercice d'analyse le plus classique du bac. Il suit toujours le même chemin.

:::methode Le plan en six étapes
1. Ensemble de définition (et parité éventuelle).
2. **Limites** aux bornes, asymptotes.
3. **Dérivée**, factorisée.
4. **Signe** de la dérivée.
5. **Tableau de variations** complet, avec limites et valeurs.
6. Courbe : asymptotes, tangentes horizontales, quelques points.
:::

### Un exemple entier : $f(x)=(x+1)e^{-x}$

- **Définition** : $\mathbb R$.
- **Limites** : en $+\infty$, $f(x)=\dfrac x{e^x}+\dfrac1{e^x}\to0$, donc $y=0$ est asymptote. En $-\infty$ : $x+1\to-\infty$ et $e^{-x}\to+\infty$, donc $f(x)\to-\infty$.
- **Dérivée** : $f'(x)=e^{-x}-(x+1)e^{-x}=-xe^{-x}$.
- **Signe** : $e^{-x}>0$, donc $f'(x)$ a le signe de $-x$ : positif avant 0, négatif après.
- **Variations** : $f$ croît sur $]-\infty\,;0]$, décroît sur $[0\,;+\infty[$. Maximum : $f(0)=1$.

!courbe f=(x+1)*exp(-x) ; -2,6,-3,2 ; point 0,1,max ; alt Courbe de (x+1) fois exponentielle de moins x ; legende Un maximum en $0$, puis la courbe s'approche de l'axe.

:::info Le tableau est un résumé
Tout doit être cohérent. Si le tableau dit « décroît vers $+\infty$ », il y a une erreur quelque part.
:::

@@ pieges

- **Dériver sans factoriser.** Le signe d'une somme ne se voit pas, celui d'un produit oui.
- **Oublier les valeurs interdites** dans le tableau : double barre.
- **Donner le signe de $f$ au lieu de celui de $f'$.**
- **$f'(a)=0$ ne garantit pas un extremum.** $x^3$ en 0 : la dérivée ne change pas de signe.
- **Négliger la cohérence.** Trace la courbe à la calculatrice pour contrôler, **après** le calcul.

@@ 1 Compléter une étude

$f(x)=x^2e^x$ sur $\mathbb R$.

1. Limites en $-\infty$ et $+\infty$.
2. Montre que $f'(x)=x(x+2)e^x$.
3. Donne les variations de $f$.

==

1. En $-\infty$ : **0** (croissances comparées). En $+\infty$ : $+\infty$.
2. $f'(x)=2xe^x+x^2e^x=x(x+2)e^x$.
3. Signe de $x(x+2)$ : positif à l'extérieur de $[-2\,;0]$. $f$ croît jusqu'à $-2$, avec $f(-2)=4e^{-2}\approx0{,}54$, décroît jusqu'à $0$, avec $f(0)=0$, puis croît.
%% abs(4*exp(-2)-0.54)<0.005

@@ 2 Étude d'un quotient

$f(x)=\dfrac{x^2+3}{x-1}$ sur $]1\,;+\infty[$.

1. Limites en $1^+$ et en $+\infty$.
2. Montre que $f'(x)=\dfrac{(x-3)(x+1)}{(x-1)^2}$.
3. Dresse le tableau et donne le minimum.

==

1. En $1^+$ : $\dfrac{4}{0^+}$ donne $+\infty$, asymptote $x=1$. En $+\infty$ : comme $\dfrac{x^2}x=x$, $+\infty$.
2. $f'(x)=\dfrac{2x(x-1)-(x^2+3)}{(x-1)^2}=\dfrac{x^2-2x-3}{(x-1)^2}$, et $x^2-2x-3=(x-3)(x+1)$.
3. Sur $]1\,;+\infty[$, $x+1>0$ : signe de $x-3$. $f$ décroît sur $]1\,;3]$, croît ensuite. Minimum : $f(3)=\dfrac{12}2=$ **6**.
%% (9+3)/2===6

@@ 2 La boîte de conserve

Une boîte cylindrique doit contenir 1 000 cm³. On note $r$ son rayon en cm.

1. Exprime la hauteur $h$ en fonction de $r$.
2. Montre que la surface de métal est $S(r)=2\pi r^2+\dfrac{2000}r$.
3. Trouve la valeur de $r$ qui minimise $S$. Compare $h$ et le diamètre.

==

1. $\pi r^2h=1000$, donc $h=\dfrac{1000}{\pi r^2}$.
2. Deux disques et un côté : $2\pi r^2+2\pi rh=2\pi r^2+\dfrac{2000}r$.
3. $S'(r)=4\pi r-\dfrac{2000}{r^2}=\dfrac{4\pi r^3-2000}{r^2}$, nulle pour $r^3=\dfrac{500}\pi$, soit $r\approx$ **5,42 cm**. $S$ décroît avant, croît après : c'est un minimum. Alors $h\approx10{,}84$ cm : la hauteur est **égale au diamètre**.
%% abs(cbrt(500/PI)-5.42)<0.005 && abs(1000/(PI*pow(500/PI,2/3))-10.84)<0.01

@@ retenir

Définition, limites, dérivée, signe, tableau, courbe : toujours dans cet ordre.
On factorise la dérivée avant d'étudier son signe.
Le tableau doit être cohérent avec les limites.

# 19 | Dérivée seconde et convexité

> Reconnaître une fonction convexe et le prouver avec la dérivée seconde.

Deux courbes montent. L'une accélère, l'autre ralentit. La dérivée ne suffit pas à les distinguer : on dérive **une deuxième fois**.

:::def Fonction convexe
$f$ est **convexe** sur $I$ si, entre deux points quelconques de sa courbe, la courbe est **sous** la corde (la sécante). Elle a la forme d'un bol. $f$ est **concave** si la courbe est **au-dessus** des cordes : une voûte.
:::

!courbe f=x*x/2 ; -3,3,-1,5 ; segment -2,2,2.4,2.88 ; point -2,2,A ; point 2.4,2.88,B ; alt Parabole convexe sous sa corde AB ; legende Fonction convexe : entre A et B, la courbe est sous la corde.

:::def Dérivée seconde
C'est la dérivée de $f'$, notée $f''$.
:::

:::prop Trois façons de dire la même chose
Pour $f$ deux fois dérivable sur un intervalle $I$ :
- $f$ est convexe sur $I$ ;
- $f'$ est **croissante** sur $I$ ;
- $f''\geq0$ sur $I$.

De plus, une fonction convexe est **au-dessus de ses tangentes**.
:::

:::exemple Deux références
$x^2$ : $f''(x)=2>0$, convexe sur $\mathbb R$. $e^x$ : $f''(x)=e^x>0$, convexe sur $\mathbb R$.
$\sqrt x$ est concave : la croissance ralentit.
:::

:::info Le sens concret
Si $f$ est une distance, $f'$ est la vitesse et $f''$ l'accélération. « Les prix augmentent moins vite » : $f'>0$, mais $f''<0$.
:::

@@ pieges

- **Convexe ne veut pas dire croissante.** $x^2$ est convexe et décroît sur $]-\infty\,;0]$.
- **Corde et tangente.** Convexe : sous les cordes, au-dessus des tangentes.
- **Le signe de $f''$, pas celui de $f'$.**
- **Un intervalle.** On dit « convexe **sur** … ».
- **« La hausse ralentit »** n'est pas une baisse.

@@ 1 Étudier la convexité

Calcule $f''$, puis donne la convexité.

1. $f(x)=x^3$ sur $\mathbb R$
2. $f(x)=\dfrac1x$ sur $]0\,;+\infty[$
3. $f(x)=-x^2+4x$ sur $\mathbb R$

==

1. $f''(x)=6x$ : **concave** sur $]-\infty\,;0]$, **convexe** sur $[0\,;+\infty[$.
2. $f''(x)=\dfrac2{x^3}>0$ : **convexe**.
3. $f''(x)=-2<0$ : **concave** sur $\mathbb R$.

@@ 2 Lire l'actualité

Pendant une épidémie, $N(t)$ est le nombre total de personnes infectées au jour $t$. On a $N''(t)>0$ avant le jour 20, et $N''(t)<0$ après. $N'$ reste toujours positive.

1. Le nombre total de cas baisse-t-il un jour ?
2. Que représente $N'(t)$ ? Que se passe-t-il au jour 20 ?
3. Un journal écrit : « Après le jour 20, l'épidémie ralentit. » Un autre : « Les cas continuent d'augmenter. » Qui a raison ?

==

1. Non : $N'>0$, donc $N$ est toujours **croissante**.
2. $N'(t)$ est la vitesse : à peu près le nombre de **nouveaux cas par jour**. Il augmente jusqu'au jour 20, atteint son **maximum**, puis diminue.
3. **Les deux.** Le total augmente encore ($N'>0$), mais de moins en moins vite ($N''<0$).

@@ 2 Convexe où ?

$f(x)=(x-2)e^x$.

1. Calcule $f'(x)$, puis $f''(x)$, sous forme factorisée.
2. Donne les intervalles où $f$ est convexe, concave.
3. Donne le minimum de $f$ et vérifie qu'il est dans la zone convexe. Est-ce normal ?

==

1. $f'(x)=e^x+(x-2)e^x=(x-1)e^x$. $f''(x)=e^x+(x-1)e^x=xe^x$.
2. $f''$ a le signe de $x$ : **concave** sur $]-\infty\,;0]$, **convexe** sur $[0\,;+\infty[$.
3. $f'$ s'annule en 1, négative avant, positive après : minimum $f(1)=-e$. $1$ est bien dans $[0\,;+\infty[$. C'est normal : près d'un minimum, la courbe a une forme de **bol**.

@@ retenir

$f''\geq0$ : $f'$ croissante, $f$ **convexe**, courbe en bol.
Convexe : sous ses cordes, au-dessus de ses tangentes.
$f'$ dit si on monte ; $f''$ dit si on accélère.

# 20 | Points d'inflexion et inégalités

> Trouver un point d'inflexion et utiliser la convexité pour prouver une inégalité.

En vélo, un virage à gauche puis à droite : à un instant précis, le guidon est droit. Sur une courbe, c'est un **point d'inflexion**.

:::def Point d'inflexion
Point où la courbe **traverse sa tangente**. La fonction y change de convexité. Si $f$ est deux fois dérivable, c'est un point où $f''$ **s'annule en changeant de signe**.
:::

!courbe f=x*x*x/4 ; -3,3,-4,4 ; point 0,0,I ; alt Courbe de x au cube sur 4 avec un point d'inflexion à l'origine ; legende En I, la courbe passe de la voûte au bol et traverse sa tangente.

:::info Démonstration (à connaître) : si $f''\geq0$, la courbe est au-dessus de ses tangentes
Soit $a$ dans $I$. On pose $g(x)=f(x)-\left[f'(a)(x-a)+f(a)\right]$ : c'est l'écart entre la courbe et la tangente.
$g'(x)=f'(x)-f'(a)$. Comme $f''\geq0$, $f'$ est croissante : $g'(x)\leq0$ si $x\leq a$ et $g'(x)\geq0$ si $x\geq a$.
Donc $g$ a un minimum en $a$, et $g(a)=0$. Ainsi $g(x)\geq0$ : la courbe est au-dessus.
:::

:::methode Prouver une inégalité par convexité
1. Montrer que $f$ est convexe ($f''\geq0$).
2. Écrire l'équation d'une tangente **bien choisie**.
3. Conclure : $f(x)\geq$ (expression de la tangente).
:::

:::exemple $e^x\geq1+x$
$\exp$ est convexe. Sa tangente en 0 est $y=x+1$. Donc $e^x\geq x+1$ pour tout réel $x$.
:::

@@ pieges

- **$f''(a)=0$ ne suffit pas.** Pour $x^4$, $f''(0)=0$, mais $f''$ ne change pas de signe : pas d'inflexion.
- **Donner seulement l'abscisse.** Un point a deux coordonnées.
- **Inflexion et extremum.** En une inflexion, la tangente n'est pas forcément horizontale.
- **Concave : tout s'inverse.** La courbe est **sous** ses tangentes.
- **Choisir la tangente.** L'inégalité à prouver donne souvent l'indice : la droite proposée touche la courbe quelque part.

@@ 1 Trouver l'inflexion

$f(x)=x^3-6x^2+5$.

1. Calcule $f''(x)$ et étudie son signe.
2. Donne les coordonnées du point d'inflexion.
3. Écris l'équation de la tangente en ce point.

==

1. $f'(x)=3x^2-12x$, $f''(x)=6x-12$ : négative avant 2, positive après.
2. $f(2)=8-24+5=-11$. Point $I(2\,;-11)$.
3. $f'(2)=12-24=-12$. $y=-12(x-2)-11$, soit $y=-12x+13$.
%% 8-24+5===-11 && -12*2+13===-11

@@ 2 Une inégalité avec la racine

On pose $f(x)=\sqrt x$ sur $]0\,;+\infty[$.

1. Montre que $f$ est concave. *Aide : $f'(x)=\dfrac12x^{-1/2}$, ou dérive $\dfrac1{2\sqrt x}$.*
2. Écris la tangente en 1.
3. Déduis-en que $\sqrt x\leq\dfrac{x+1}2$ pour tout $x>0$.
4. Applique-la à $x=1{,}1$. La valeur obtenue est-elle proche de $\sqrt{1{,}1}$ ?

==

1. $f''(x)=-\dfrac1{4x\sqrt x}<0$ : **concave**.
2. $f(1)=1$, $f'(1)=\dfrac12$ : $y=\dfrac12(x-1)+1=\dfrac{x+1}2$.
3. Une fonction concave est sous ses tangentes : $\sqrt x\leq\dfrac{x+1}2$.
4. $\dfrac{2{,}1}2=1{,}05$ et $\sqrt{1{,}1}\approx1{,}0488$ : écart d'environ **0,001**.
%% abs(1.05-sqrt(1.1)-0.0012)<0.0002

@@ 2 La courbe en S

Le nombre de vues d'une vidéo (en millions) est $f(t)=\dfrac{4}{1+e^{-t}}$. On admet que $f''(t)=\dfrac{4e^{-t}(e^{-t}-1)}{(1+e^{-t})^3}$.

1. Étudie le signe de $f''$.
2. Donne le point d'inflexion.
3. Que se passe-t-il concrètement à cet instant ?

==

1. Tout est positif sauf $e^{-t}-1$, positif si $t<0$, négatif si $t>0$. $f$ est convexe avant 0, concave après.
2. $f(0)=\dfrac42=2$ : le point $(0\,;2)$.
3. La vitesse de diffusion est **maximale** : la vidéo a atteint la moitié de son public et va ensuite ralentir.

@@ retenir

Inflexion : $f''$ s'annule **en changeant de signe**.
Convexe : au-dessus de toutes ses tangentes ; concave : en dessous.
Une tangente bien choisie donne une inégalité, comme $e^x\geq1+x$.

# 21 | Continuité et valeurs intermédiaires

> Comprendre la continuité et prouver qu'une équation a une solution.

Ce matin il faisait 2 °C, à midi 15 °C. Il a donc fait exactement 10 °C à un moment. Cette évidence est un théorème.

:::def Continuité
$f$ est **continue en $a$** si $\lim\limits_{x\to a}f(x)=f(a)$. Elle est continue sur un intervalle si elle l'est en chacun de ses points. On trace alors la courbe sans lever le crayon.
:::

:::prop Fonctions continues
- Toute fonction **dérivable** est continue. La réciproque est fausse : $|x|$ est continue en 0, mais pas dérivable.
- Polynômes, $\exp$, $\cos$, $\sin$, racine carrée, et leurs sommes, produits, quotients et composées sont continus sur chaque intervalle où ils sont définis.
:::

:::prop Théorème des valeurs intermédiaires (TVI)
Si $f$ est continue sur $[a\,;b]$, alors pour tout réel $k$ compris entre $f(a)$ et $f(b)$, l'équation $f(x)=k$ a **au moins une** solution dans $[a\,;b]$.
:::

!courbe f=x*x*x-3*x+1 ; -3,3,-4,6 ; horizontal 2 ; alt Courbe continue coupée par la droite y=2 ; legende Entre deux valeurs, une fonction continue passe par toutes les valeurs intermédiaires.

:::exemple Prouver qu'une solution existe
$f(x)=x^3+x-1$ est continue sur $[0\,;1]$. $f(0)=-1$ et $f(1)=1$. $0$ est entre $-1$ et $1$ : l'équation $f(x)=0$ a au moins une solution dans $[0\,;1]$.
:::

@@ pieges

- **Oublier « continue ».** Sans continuité, la fonction peut sauter par-dessus $k$.
- **« Au moins une »** ne veut pas dire « une seule ».
- **Le TVI ne donne pas la solution**, il dit qu'elle existe.
- **La partie entière** (l'entier juste en dessous) n'est pas continue : le prix d'un timbre saute quand le poids passe un seuil.
- **La fonction inverse** : $\frac1{-1}<0<\frac11$, mais $\frac1x=0$ n'a pas de solution. $\frac1x$ n'est pas définie sur tout $[-1\,;1]$.

@@ 1 Appliquer le TVI

1. $f$ est continue sur $[2\,;5]$, $f(2)=-3$, $f(5)=4$. L'équation $f(x)=0$ a-t-elle une solution ?
2. Et l'équation $f(x)=6$ ?
3. Montre que $x^3-5x+1=0$ a une solution dans $[0\,;1]$.

==

1. **Oui**, au moins une : $0$ est entre $-3$ et $4$.
2. **On ne sait pas** : $6$ n'est pas entre $-3$ et $4$. Le théorème ne dit rien.
3. $f(x)=x^3-5x+1$ est continue (polynôme), $f(0)=1$, $f(1)=-3$. $0$ est entre les deux : au moins une solution.

@@ 2 Raccorder deux morceaux

Un forfait coûte $10+2x$ euros pour $x$ Go si $x\leq5$, et $a+x$ euros si $x>5$.

1. Quel prix paie-t-on pour 5 Go ?
2. Pour quelle valeur de $a$ le prix est-il une fonction continue ?
3. Si $a=10$, que se passe-t-il juste après 5 Go ? Est-ce réaliste ?

==

1. $10+10=$ **20 €**.
2. Il faut $a+5=20$ : $a=$ **15**.
3. Le prix **saute** de 20 € à environ 15 € : consommer un peu plus coûterait moins cher. C'est possible en réalité (tarif par paliers), mais étrange.

@@ 2 Le point fixe

Soit $f$ une fonction continue sur $[0\,;1]$, à valeurs dans $[0\,;1]$. On pose $g(x)=f(x)-x$.

1. Quel est le signe de $g(0)$ ? de $g(1)$ ?
2. Montre qu'il existe un $c$ dans $[0\,;1]$ tel que $f(c)=c$.
3. Interprète sur un graphique avec la droite $y=x$.

==

1. $g(0)=f(0)\geq0$ et $g(1)=f(1)-1\leq0$.
2. $g$ est continue (différence de fonctions continues) et $0$ est compris entre $g(1)$ et $g(0)$. Par le TVI, il existe $c$ avec $g(c)=0$, soit $f(c)=c$.
3. La courbe part au-dessus (ou sur) la droite $y=x$ et arrive en dessous (ou dessus) : elle doit la **croiser**.

@@ retenir

Continue en $a$ : $\lim\limits_{x\to a}f(x)=f(a)$. Dérivable entraîne continue.
TVI : continue sur $[a\,;b]$ et $k$ entre $f(a)$ et $f(b)$ : **au moins** une solution.
Sans continuité, on ne peut rien dire.

# 22 | Une seule solution : la trouver de plus en plus près

> Prouver qu'une solution est unique et l'encadrer avec un algorithme.

$x^3+x=1$ n'a pas de solution simple à écrire. Mais on peut prouver qu'elle existe, qu'elle est unique, et la calculer avec autant de décimales qu'on veut.

:::prop Corollaire du TVI
Si $f$ est **continue** et **strictement monotone** sur $[a\,;b]$, et si $k$ est compris entre $f(a)$ et $f(b)$, alors $f(x)=k$ a **une unique** solution dans $[a\,;b]$.
:::

Le résultat reste vrai sur un intervalle ouvert ou infini, en remplaçant $f(a)$ et $f(b)$ par les limites.

:::methode La phrase à écrire
« Sur $[a\,;b]$, $f$ est **continue** et **strictement croissante**. $f(a)=\dots$ et $f(b)=\dots$, et $k$ est compris entre ces valeurs. Donc l'équation $f(x)=k$ a une **unique** solution $\alpha$ dans $[a\,;b]$. »
:::

### Trois algorithmes d'approche

- **Dichotomie** : on coupe l'intervalle en deux et on garde la moitié où $f$ change de signe. Lent, mais sûr.
- **Newton** : on suit la tangente jusqu'à l'axe : $x_{n+1}=x_n-\dfrac{f(x_n)}{f'(x_n)}$. Très rapide.
- **Sécante** : comme Newton, mais avec la droite passant par deux points. Pas besoin de $f'$.

:::python Dichotomie
```python
def f(x):
    return x**3 + x - 1

a, b = 0, 1
while b - a > 0.001:
    m = (a + b) / 2
    if f(a) * f(m) <= 0:
        b = m        # la solution est à gauche
    else:
        a = m        # elle est à droite
print(a, b)          # environ 0.682 et 0.683
```
:::

@@ pieges

- **« Monotone » sans « strictement ».** Si $f$ est constante quelque part, il peut y avoir une infinité de solutions.
- **Oublier la continuité** dans la phrase : c'est un point perdu.
- **Une solution par intervalle de monotonie.** Pour les compter toutes, on suit le tableau de variations.
- **Newton peut échouer** si $f'(x_n)$ est proche de 0.
- **Encadrer, ce n'est pas arrondir.** $0{,}682<\alpha<0{,}683$ est un encadrement d'amplitude $10^{-3}$.

@@ 1 Existence et unicité

$f(x)=x^3+x-1$.

1. Montre que $f$ est strictement croissante sur $\mathbb R$.
2. Montre que $f(x)=0$ a une unique solution $\alpha$ dans $[0\,;1]$.
3. Fais deux étapes de dichotomie à la main.

==

1. $f'(x)=3x^2+1>0$.
2. $f$ est continue et strictement croissante sur $[0\,;1]$, $f(0)=-1<0<1=f(1)$ : une **unique** solution.
3. $f(0{,}5)=-0{,}375<0$ : $\alpha$ est dans $[0{,}5\,;1]$. $f(0{,}75)\approx0{,}17>0$ : $\alpha$ est dans $[0{,}5\,;0{,}75]$.
%% 0.125+0.5-1===-0.375 && abs(0.75**3+0.75-1-0.17)<0.005

@@ 2 Compter les solutions

$f(x)=x^3-3x+1$ sur $\mathbb R$.

1. Dresse le tableau de variations.
2. Combien de solutions a l'équation $f(x)=0$ ? Justifie.
3. Encadre à $0{,}1$ près celle qui est entre 0 et 1.

==

1. $f'(x)=3(x-1)(x+1)$. $f$ croît de $-\infty$ à $f(-1)=3$, décroît jusqu'à $f(1)=-1$, puis croît vers $+\infty$.
2. Sur chacun des trois intervalles, $f$ est continue, strictement monotone, et change de signe : **trois** solutions.
3. $f(0{,}3)=0{,}127$ et $f(0{,}4)=-0{,}136$ : la solution est entre **0,3 et 0,4**.
%% abs(0.027-0.9+1-0.127)<1e-9 && abs(0.064-1.2+1+0.136)<1e-9

@@ 2 Newton et la racine de 2

On cherche $\sqrt2$, solution positive de $f(x)=x^2-2=0$.

1. Montre que la formule de Newton donne $x_{n+1}=\dfrac12\left(x_n+\dfrac2{x_n}\right)$.
2. Pars de $x_0=2$ et calcule $x_1$, $x_2$, $x_3$.
3. Compare avec $\sqrt2\approx1{,}414213$. Combien d'étapes de dichotomie sur $[1\,;2]$ faudrait-il pour une amplitude inférieure à $10^{-5}$ ?

==

1. $x_n-\dfrac{x_n^2-2}{2x_n}=\dfrac{2x_n^2-x_n^2+2}{2x_n}=\dfrac{x_n^2+2}{2x_n}=\dfrac12\left(x_n+\dfrac2{x_n}\right)$.
2. $x_1=1{,}5$ ; $x_2=\dfrac{17}{12}\approx1{,}41667$ ; $x_3\approx1{,}414216$.
3. Trois étapes de Newton donnent déjà 5 décimales exactes. En dichotomie, l'amplitude est $\dfrac1{2^n}$ : il faut $2^n>10^5$, donc **17** étapes.
%% abs((17/12+24/17)/2-1.414216)<1e-6 && 2**16<1e5 && 2**17>1e5

@@ retenir

Continue **et** strictement monotone : solution **unique**.
Dichotomie : on divise l'intervalle par 2 à chaque étape.
Newton : $x_{n+1}=x_n-\dfrac{f(x_n)}{f'(x_n)}$, très rapide.

# 23 | Suites du type u(n+1) = f(u(n))

> Étudier une suite avec une fonction, du dessin à la limite.

Tape un nombre sur la calculatrice, puis appuie sans fin sur la touche $\cos$ (en radians). L'écran se fige vers $0{,}739$. Pourquoi ?

:::prop Image d'une suite convergente
Si $u_n\to\ell$ et si $f$ est continue en $\ell$, alors $f(u_n)\to f(\ell)$.
:::

:::prop Théorème du point fixe
Si $u_{n+1}=f(u_n)$, si $(u_n)$ **converge** vers $\ell$ et si $f$ est **continue** en $\ell$, alors $f(\ell)=\ell$.

**Pourquoi ?** $u_{n+1}\to\ell$ et $f(u_n)\to f(\ell)$. Or $u_{n+1}=f(u_n)$, et la limite est unique.
:::

### Le dessin en escalier

On trace $y=f(x)$ et $y=x$. On part de $u_0$ sur l'axe, on monte à la courbe (on lit $u_1$), on va horizontalement jusqu'à la droite $y=x$, et on recommence.

!courbe f=sqrt(x+2) ; f=x ; 0,3,0,3 ; segment 0,0,0,1.414 ; segment 0,1.414,1.414,1.414 ; segment 1.414,1.414,1.414,1.848 ; segment 1.414,1.848,1.848,1.848 ; point 2,2,ℓ ; alt Construction en escalier entre la courbe racine de x+2 et la droite y=x ; legende $u_{n+1}=\sqrt{u_n+2}$ : l'escalier monte vers $\ell=2$.

:::methode Le plan complet
1. Variations de $f$ sur un intervalle $I$ qui contient les termes.
2. Récurrence : $u_n$ reste dans $I$, et $u_n\leq u_{n+1}$ (ou l'inverse). On **applique $f$** à l'inégalité, dont le sens est gardé si $f$ est croissante.
3. Monotone et bornée : elle converge.
4. $f$ continue : résoudre $f(\ell)=\ell$ et choisir la bonne solution.
:::

@@ pieges

- **$f$ croissante ne veut pas dire $(u_n)$ croissante.** Tout dépend de l'ordre de $u_0$ et $u_1$.
- **Résoudre $f(\ell)=\ell$ avant d'avoir prouvé la convergence.**
- **Si $f$ est décroissante**, appliquer $f$ **renverse** les inégalités : la suite oscille.
- **Garder toutes les solutions.** L'encadrement élimine les mauvaises.
- **Confondre avec $u_n=f(n)$**, qui est une formule directe.

@@ 1 Point fixe

La suite converge. Trouve la limite.

1. $u_{n+1}=\dfrac14u_n+6$
2. $u_{n+1}=\sqrt{3u_n}$, avec $u_n\geq1$

==

1. $\ell=\dfrac14\ell+6$ : $\dfrac34\ell=6$, $\ell=$ **8**.
2. $\ell^2=3\ell$ : $\ell=0$ ou $\ell=3$. Comme $\ell\geq1$, $\ell=$ **3**.

@@ 2 L'étude complète

$u_0=0$ et $u_{n+1}=f(u_n)$ avec $f(x)=\sqrt{2x+3}$ sur $[0\,;3]$.

1. Montre que $f$ est croissante sur $[0\,;3]$. Calcule $f(0)$ et $f(3)$.
2. Démontre par récurrence que $0\leq u_n\leq u_{n+1}\leq3$.
3. Conclus sur la convergence et la limite.

==

1. $f'(x)=\dfrac{2}{2\sqrt{2x+3}}=\dfrac1{\sqrt{2x+3}}>0$. $f(0)=\sqrt3$, $f(3)=3$.
2. **Initialisation** : $0\leq0\leq\sqrt3\leq3$. **Hérédité** : si $0\leq u_n\leq u_{n+1}\leq3$, on applique $f$, croissante : $\sqrt3\leq u_{n+1}\leq u_{n+2}\leq3$, donc $0\leq u_{n+1}\leq u_{n+2}\leq3$. **Conclusion** : vrai pour tout $n$.
3. Croissante et majorée : elle converge. $f$ est continue : $\ell=\sqrt{2\ell+3}$, donc $\ell^2-2\ell-3=0$, $\ell=3$ ou $\ell=-1$. Comme $\ell\geq0$ : $\ell=$ **3**.

@@ 2 La population de poissons

Un lac contient $u_n$ milliers de poissons l'année $n$. $u_0=1$ et $u_{n+1}=f(u_n)$ avec $f(x)=x\left(1{,}5-0{,}1x\right)$.

1. Calcule $u_1$ et $u_2$.
2. Résous $f(x)=x$. Que signifient ces valeurs pour le lac ?
3. On admet que $1\leq u_n\leq u_{n+1}\leq5$. Quelle est la limite ? Interprète.

==

1. $u_1=1{,}4$ et $u_2=1{,}4\times1{,}36=1{,}904$.
2. $1{,}5x-0{,}1x^2=x$ donne $x(0{,}5-0{,}1x)=0$ : $x=$ **0** ou $x=$ **5**. Ce sont les populations **stables**.
3. Croissante et majorée : elle converge vers un point fixe supérieur ou égal à 1, donc **5**. La population se stabilise à 5 000 poissons.
%% abs(1.4*(1.5-0.14)-1.904)<1e-9 && 5*(1.5-0.5)===5

@@ retenir

$(u_n)$ converge vers $\ell$ et $f$ continue : $f(\ell)=\ell$.
Récurrence type : on applique $f$ croissante à $u_n\leq u_{n+1}$.
On prouve la convergence avant de chercher la limite.

# 24 | Bilan : analyse, première partie

> Réunir limites, dérivation, convexité et continuité dans un même problème.

:::prop Ce que chaque outil apporte
| Question | Outil |
|---|---|
| Que se passe-t-il au bord ? | limite, asymptote |
| Ça monte ou ça descend ? | signe de $f'$ |
| Ça accélère ou ça ralentit ? | signe de $f''$ |
| L'équation a-t-elle une solution ? | TVI |
| Une seule ? | + stricte monotonie |
| Où exactement ? | dichotomie, Newton |
:::

:::methode Quand on bloque
1. Relire la question précédente : elle sert presque toujours.
2. « En déduire » : utiliser le résultat **juste au-dessus**.
3. Regarder la courbe sur la calculatrice pour savoir **quoi** prouver.
4. Un résultat admis peut servir, même sans l'avoir démontré.
:::

:::exemple La fonction auxiliaire
Pour le signe de $f'(x)=\dfrac{g(x)}{x^2}$, on étudie d'abord $g$. Si $g$ s'annule en un seul $\alpha$ (TVI), on connaît le signe de $g$ avant et après $\alpha$, donc les variations de $f$. C'est un grand classique du bac.
:::

:::info Écrire pour être compris
Une bonne copie contient des mots : « donc », « car », « d'après le théorème… ». Les calculs seuls ne sont pas un raisonnement.
:::

@@ pieges

- **Appliquer un théorème sans citer ses conditions.**
- **Confondre limite et valeur.** La limite en $a$ peut exister même si $f(a)$ n'existe pas.
- **Oublier l'intervalle** : « croissante » sur quoi ?
- **Utiliser le résultat à démontrer.**
- **Croire la calculatrice sans preuve** : elle suggère, elle ne démontre pas.

@@ 1 Vrai ou faux

Justifie en une phrase.

1. Si $f'$ est croissante sur $I$, $f$ est convexe sur $I$.
2. Une fonction continue est toujours dérivable.
3. Si $f''(3)=0$, la courbe a un point d'inflexion en 3.
4. $\lim\limits_{x\to+\infty}\dfrac{x^{10}}{e^x}=0$.

==

1. **Vrai** : c'est une caractérisation de la convexité.
2. **Faux** : $|x|$ en 0.
3. **Faux** : il faut un changement de signe, comme le montre $(x-3)^4$.
4. **Vrai** : croissances comparées.

@@ 2 La fonction auxiliaire

On pose $g(x)=e^x+x-2$ sur $\mathbb R$.

1. Montre que $g$ est strictement croissante.
2. Montre que $g(x)=0$ a une unique solution $\alpha$ dans $[0\,;1]$.
3. Vérifie que $0{,}44<\alpha<0{,}45$.
4. Donne le signe de $g(x)$ sur $\mathbb R$.

==

1. $g'(x)=e^x+1>0$.
2. $g$ est continue, strictement croissante, $g(0)=-1<0$ et $g(1)=e-1>0$ : unique solution dans $[0\,;1]$.
3. $g(0{,}44)\approx-0{,}007$ et $g(0{,}45)\approx0{,}018$ : changement de signe.
4. $g$ est croissante et s'annule en $\alpha$ : **négative** avant $\alpha$, **positive** après.
%% exp(0.44)+0.44-2<0 && exp(0.45)+0.45-2>0 && abs(exp(0.45)-1.55-0.018)<0.001

@@ 2 Le bénéfice

Le bénéfice (en milliers d'euros) pour $x$ centaines d'objets vendus est $B(x)=(8-x)e^{0{,}5x}-9$ sur $[0\,;8]$.

1. Montre que $B'(x)=(3-0{,}5x)e^{0{,}5x}$ et donne les variations de $B$.
2. Quel est le bénéfice maximal ?
3. Montre que $B(x)=0$ a une unique solution sur $[0\,;6]$. Encadre-la à $0{,}1$ près. Interprète.

==

1. $B'(x)=-e^{0{,}5x}+(8-x)\times0{,}5e^{0{,}5x}=(3-0{,}5x)e^{0{,}5x}$, positif si $x<6$. $B$ croît sur $[0\,;6]$, décroît sur $[6\,;8]$.
2. $B(6)=2e^3-9\approx$ **31,2** milliers d'euros, pour 600 objets.
3. $B$ est continue et strictement croissante sur $[0\,;6]$, $B(0)=-1<0$ et $B(6)>0$ : unique solution. $B(0{,}3)\approx-0{,}05$ et $B(0{,}4)\approx0{,}28$ : entre **0,3 et 0,4**. L'entreprise gagne de l'argent à partir d'environ 30 à 40 objets.
%% abs(2*exp(3)-9-31.2)<0.05 && 7.7*exp(0.15)-9<0 && 7.6*exp(0.2)-9>0 && abs(7.6*exp(0.2)-9-0.28)<0.01 && abs(7.7*exp(0.15)-9+0.05)<0.01

@@ retenir

$f'$ donne les variations, $f''$ la convexité, les limites donnent les bords.
TVI pour l'existence, stricte monotonie pour l'unicité.
On cite toujours les conditions d'un théorème.
