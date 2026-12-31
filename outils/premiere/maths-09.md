# 33 | Prouver une inégalité avec une étude de fonction

> Comparer deux expressions et étudier la position relative de deux courbes.

Pour comparer $f(x)$ et $g(x)$, on ne regarde pas deux courbes à la fois. On étudie leur **différence**.

:::methode Position relative de deux courbes
On pose $d(x)=f(x)-g(x)$ et on étudie son signe.
- $d(x)>0$ : la courbe de $f$ est au-dessus de celle de $g$.
- $d(x)<0$ : elle est en dessous.
- $d(x)=0$ : elles se coupent.
:::

Si le signe de $d(x)$ se voit par factorisation, c'est fini. Sinon, on étudie les **variations** de $d$ : si son minimum est positif ou nul, alors $d$ est toujours positive ou nulle.

:::exemple Prouver que $x^3+2\geq3x$ pour tout $x\geq0$
On pose $d(x)=x^3-3x+2$. $d'(x)=3x^2-3=3(x-1)(x+1)$. Pour $x\geq0$, $d$ décroît sur $[0\,;1]$ puis croît. Son minimum est $d(1)=1-3+2=0$. Donc $d(x)\geq0$, soit $x^3+2\geq3x$.
:::

!courbe f=x*x*x+2 ; 0,2.5,0,8 ; segment 0,0,2.5,7.5 ; point 1,3,A ; alt La courbe de x cube plus 2 reste au-dessus de la droite y égale 3x et la touche en A ; legende La droite touche la courbe en A sans la traverser : c'est sa tangente.

### Courbe et tangente

Pour savoir si une courbe est au-dessus de sa tangente en $a$, on étudie le signe de $f(x)-[f'(a)(x-a)+f(a)]$.

:::exemple La parabole et sa tangente en 1
$x^2-(2x-1)=x^2-2x+1=(x-1)^2\geq0$ : la parabole est toujours au-dessus.
:::

@@ pieges

- **Un dessin ne prouve rien.** Il aide à deviner, puis on démontre avec $d(x)$.
- **« Croissante » ne veut pas dire « positive ».** Pour conclure $d\geq0$, il faut la valeur du minimum.
- **Ne jamais multiplier une inégalité par un nombre négatif sans changer son sens.**
- **Préciser l'intervalle.** $x^3+2\geq3x$ est faux pour $x=-3$ : $-25<-9$.

@@ 1 Position de deux paraboles

On pose $f(x)=x^2+x+1$ et $g(x)=2x^2-x-2$.

1. Calcule $f(x)-g(x)$ et factorise.
2. Sur quel intervalle la courbe de $f$ est-elle au-dessus de celle de $g$ ?

==

1. $f(x)-g(x)=-x^2+2x+3=-(x-3)(x+1)$.
2. Trinôme avec $a<0$ : positif entre les racines, donc sur $]-1\,;3[$. Les courbes se coupent en $-1$ et $3$.

@@ 2 Une inégalité célèbre

On veut prouver que, pour tout $x>0$, $x+\dfrac1x\geq2$.

1. Première preuve : étudie les variations de $f(x)=x+\dfrac1x$ sur $]0\,;+\infty[$.
2. Deuxième preuve : montre que $x+\dfrac1x-2=\dfrac{(x-1)^2}{x}$.
3. Que devient l'inégalité pour $x<0$ ?

==

1. $f'(x)=1-\dfrac1{x^2}=\dfrac{(x-1)(x+1)}{x^2}$ : négative sur $]0\,;1[$, positive ensuite. Minimum : $f(1)=2$.
2. $\dfrac{x^2+1-2x}{x}=\dfrac{(x-1)^2}{x}$, positif ou nul si $x>0$.
3. $\dfrac{(x-1)^2}{x}<0$ : on a toujours $x+\dfrac1x<2$. Mieux, $x+\dfrac1x\leq-2$ par symétrie, car la fonction est impaire.

@@ 2 Racine et tangente

On pose $f(x)=\sqrt x$ pour $x>0$.

1. Écris l'équation de la tangente au point d'abscisse 1.
2. Montre que $\dfrac{x+1}{2}-\sqrt x=\dfrac{(\sqrt x-1)^2}{2}$.
3. Déduis-en la position de la courbe par rapport à cette tangente. Quel lien avec le jour 22 ?

==

1. $f(1)=1$, $f'(1)=\dfrac12$ : $y=\dfrac12(x-1)+1=\dfrac{x+1}2$.
2. $\dfrac{(\sqrt x-1)^2}{2}=\dfrac{x-2\sqrt x+1}{2}=\dfrac{x+1}2-\sqrt x$.
3. La différence est positive ou nulle : la courbe est **sous** sa tangente. C'est pourquoi l'approximation de $\sqrt x$ par la tangente était toujours un peu trop grande.

@@ retenir

Pour comparer $f$ et $g$ : étudier le signe de $f-g$.
Si la factorisation ne marche pas, étudier les variations de $f-g$ et regarder son minimum.
Courbe et tangente : même méthode.

# 34 | La méthode de Newton

> Résoudre une équation de façon approchée en suivant les tangentes.

Comment ta calculatrice trouve-t-elle $\sqrt2$ ? L'idée de Newton : remplacer la courbe par sa tangente, regarder où elle coupe l'axe, recommencer.

!courbe f=x*x-2 ; 0,3,-3,5 ; segment 1.5,0,2.5,4 ; point 2,2,A ; point 1.5,0,B ; alt La courbe de x au carré moins 2 et sa tangente au point d'abscisse 2, qui coupe l'axe en 1,5 ; legende La tangente en A coupe l'axe des abscisses en B (1,5), déjà proche de la solution 1,414.

On cherche une solution de $f(x)=0$. On part d'une valeur $x_0$ proche. La tangente en $x_0$ a pour équation $y=f'(x_0)(x-x_0)+f(x_0)$. Elle coupe l'axe quand $y=0$, ce qui donne $x=x_0-\dfrac{f(x_0)}{f'(x_0)}$.

:::prop Méthode de Newton
$$x_{n+1}=x_n-\dfrac{f(x_n)}{f'(x_n)}$$
C'est une suite définie par récurrence, avec $f'(x_n)\neq0$.
:::

:::exemple $\sqrt2$, solution de $x^2-2=0$
$f(x)=x^2-2$ et $f'(x)=2x$. On part de $x_0=2$.
$x_1=2-\dfrac24=1{,}5$. $x_2=1{,}5-\dfrac{0{,}25}{3}\approx1{,}4167$. $x_3\approx1{,}41422$. Et $\sqrt2=1{,}41421…$ : trois étapes suffisent pour quatre décimales justes !
:::
%% abs(1.5-0.25/3-1.416667)<1e-5 && abs((17/12)-((17/12)**2-2)/(2*17/12)-1.414216)<1e-6

:::python Le programme
```python
def newton(f, fprime, x, precision):
    while abs(f(x)) > precision:
        x = x - f(x) / fprime(x)
    return x

print(newton(lambda x: x**2 - 2, lambda x: 2*x, 2, 0.000001))
```
:::

`lambda x: x**2 - 2` est une façon courte d'écrire une fonction, sans lui donner de nom.

@@ pieges

- **Le bon départ compte.** Trop loin de la solution, la suite peut s'échapper ou viser une autre solution.
- **Une tangente presque horizontale est dangereuse.** On divise par $f'(x_n)$ : si elle est nulle, tout s'arrête.
- **On a une valeur approchée**, pas une valeur exacte.
- **Mettre l'équation sous la forme $f(x)=0$.** Pour $x^3=5$, on prend $f(x)=x^3-5$.
- **Le signe moins.** $x_{n+1}=x_n-\dots$, pas $+$.

@@ 1 Une étape à la main

On cherche $\sqrt{10}$, solution positive de $x^2-10=0$. On part de $x_0=3$.

1. Donne $f(x)$, $f'(x)$ et calcule $x_1$.
2. Calcule $x_2$, arrondi à $10^{-5}$, et compare à la calculatrice.

==

1. $f(x)=x^2-10$, $f'(x)=2x$. $x_1=3-\dfrac{-1}{6}\approx3{,}16667$.
2. $x_2\approx3{,}16667-\dfrac{0{,}02778}{6{,}33333}\approx$ **3,16228**. La calculatrice donne $3{,}16228$ : déjà cinq décimales justes.
%% abs(19/6-((19/6)**2-10)/(19/3)-3.16228)<1e-5

@@ 2 Une équation du troisième degré

On pose $f(x)=x^3+x-3$.

1. Montre que $f$ est strictement croissante sur $\mathbb R$.
2. Calcule $f(1)$ et $f(2)$. Que peut-on en déduire pour l'équation $f(x)=0$ ?
3. Pars de $x_0=1$. Calcule $x_1$ et $x_2$ (arrondi à 0,001).

==

1. $f'(x)=3x^2+1>0$.
2. $f(1)=-1$ et $f(2)=7$. La courbe monte et passe de négatif à positif : il y a **une seule solution**, entre $1$ et $2$.
3. $x_1=1-\dfrac{-1}{4}=1{,}25$. $f(1{,}25)=0{,}203125$ et $f'(1{,}25)=5{,}6875$, donc $x_2\approx$ **1,214**.
%% 1.25**3+1.25-3===0.203125 && 3*1.25**2+1===5.6875 && abs(1.25-0.203125/5.6875-1.214)<0.0005

@@ 2 La formule des Babyloniens

Il y a presque 4 000 ans, on calculait $\sqrt a$ avec $x_{n+1}=\dfrac12\left(x_n+\dfrac a{x_n}\right)$.

1. Applique la méthode de Newton à $f(x)=x^2-a$ et retrouve cette formule.
2. Explique-la avec un rectangle d'aire $a$ dont un côté est $x_n$ : que représentent $\dfrac a{x_n}$ et leur moyenne ?
3. Calcule $\sqrt{50}$ en deux étapes, en partant de $7$.

==

1. $x_n-\dfrac{x_n^2-a}{2x_n}=\dfrac{2x_n^2-x_n^2+a}{2x_n}=\dfrac{x_n^2+a}{2x_n}=\dfrac12\left(x_n+\dfrac a{x_n}\right)$.
2. $\dfrac a{x_n}$ est l'autre côté du rectangle. En prenant la moyenne des deux côtés, on obtient un rectangle plus proche d'un **carré**, dont le côté est $\sqrt a$.
3. $x_1=\dfrac12\left(7+\dfrac{50}7\right)\approx7{,}071429$ ; $x_2\approx$ **7,071068**.
%% abs((7+50/7)/2-7.0714286)<1e-6 && abs(Math.sqrt(50)-7.0710678)<1e-6

@@ retenir

Newton : $x_{n+1}=x_n-\dfrac{f(x_n)}{f'(x_n)}$, on suit les tangentes.
Bien choisir le départ, éviter une dérivée nulle.
Le résultat est une valeur approchée, souvent excellente en quelques étapes.

# 35 | Bilan : dérivation et étude de fonctions

> Mener une étude complète et repérer les points à revoir (jours 19 à 34).

### Le chemin complet

1. **Dériver.** Quelle est la forme : somme, produit, quotient ?
2. **Factoriser** $f'(x)$ et réduire au même dénominateur.
3. **Signe** de $f'(x)$ : un carré est positif, un trinôme change de signe en ses racines.
4. **Tableau** de variations avec les valeurs.
5. **Utiliser** le tableau : extremum, nombre de solutions, inégalité, optimisation.

### Quel outil pour quelle question ?

| On te demande… | Tu calcules… |
|---|---|
| la pente, la tangente, une vitesse | $f'(a)$ |
| où la fonction monte | le signe de $f'(x)$ |
| le meilleur choix | un extremum |
| $f(x)\geq g(x)$ ? | le minimum de $f-g$ |
| une valeur approchée de solution | Newton ou un balayage |

:::exemple Nombre de solutions
$f$ croît de $-3$ à $5$ sur $[0\,;4]$. Elle prend une seule fois chaque valeur comprise entre $-3$ et $5$ : l'équation $f(x)=0$ a une seule solution sur $[0\,;4]$.
:::

@@ pieges

- **$(uv)'\neq u'v'$**, encore et toujours.
- **Signe de $f'$ et signe de $f$** sont deux choses différentes.
- **Étudier $f'$, pas $f''$ ni $f$**, pour les variations.
- **Les bornes** pour un maximum sur $[a\,;b]$.
- **Une phrase de conclusion** avec l'unité.

@@ 1 Questions éclair

1. Dérive $f(x)=2x^3-\dfrac4x$ pour $x\neq0$.
2. $f'(5)=-2$ et $f(5)=3$ : équation de la tangente ?
3. $f'(x)=(x-1)(x-6)$ : où $f$ est-elle décroissante ?
4. $f$ est paire et $f(3)=7$. Que vaut $f(-3)$ ?

==

1. $6x^2+\dfrac4{x^2}$
2. $y=-2(x-5)+3=-2x+13$
3. Sur $[1\,;6]$, entre les racines.
4. **7**

@@ 2 Une étude complète

On pose $f(x)=\dfrac{x^2-3x+6}{x-2}$ sur $]2\,;+\infty[$.

1. Montre que $f'(x)=\dfrac{x(x-4)}{(x-2)^2}$.
2. Dresse le tableau de variations et donne le minimum.
3. Montre que $f(x)=x-1+\dfrac4{x-2}$. Compare $f(x)$ et $x-1$ pour $x>2$.

==

1. $(2x-3)(x-2)-(x^2-3x+6)=2x^2-7x+6-x^2+3x-6=x^2-4x$.
2. Pour $x>2$, le signe est celui de $x-4$ : décroissante sur $]2\,;4]$, croissante ensuite. Minimum : $f(4)=\dfrac{10}{2}=$ **5**.
3. $\dfrac{(x-1)(x-2)+4}{x-2}=\dfrac{x^2-3x+6}{x-2}$. Comme $\dfrac4{x-2}>0$, on a $f(x)>x-1$ : la courbe est au-dessus de la droite $y=x-1$, et s'en rapproche quand $x$ grandit.

@@ 2 Le colis postal

Un colis a la forme d'un pavé droit à base carrée de côté $x$ (en dm) et de longueur $\ell$. La poste impose $\ell+4x=18$.

1. Exprime le volume $V(x)$, et l'intervalle où varie $x$.
2. Pour quelles dimensions le volume est-il maximal ? Donne ce volume en litres.
3. Un client veut un volume de 100 L. Combien de colis de formes différentes sont possibles ?

==

1. $\ell=18-4x>0$, donc $0<x<4{,}5$. $V(x)=x^2(18-4x)=18x^2-4x^3$.
2. $V'(x)=36x-12x^2=12x(3-x)$ : positive avant $3$, négative après. Maximum en $x=3$ dm, $\ell=6$ dm : $V(3)=9\times6=54$ dm³, soit **54 L**.
3. Le maximum est 54 L : **aucun** colis ne peut contenir 100 L.

@@ retenir

Dériver, factoriser, signe, tableau, conclusion.
Le tableau de variations répond à presque tout : extremum, inégalité, nombre de solutions.
