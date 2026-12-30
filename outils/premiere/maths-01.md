# 1 | Les trois visages du second degré

> Reconnaître une fonction polynôme du second degré et passer d'une forme à l'autre.

Un jet d'eau, un pont suspendu, un bénéfice qui monte puis redescend : ces situations donnent souvent la même courbe, une **parabole**.

:::def Fonction polynôme du second degré
C'est une fonction qui peut s'écrire $f(x)=ax^2+bx+c$, avec $a$, $b$, $c$ réels et $a\neq 0$.
:::

La même fonction peut s'écrire de trois façons. Chacune montre quelque chose tout de suite.

| Forme | Écriture | Ce qu'on lit |
|---|---|---|
| Développée | $ax^2+bx+c$ | $f(0)=c$ |
| Factorisée | $a(x-x_1)(x-x_2)$ | les **racines** $x_1$ et $x_2$, où $f$ s'annule |
| Canonique | $a(x-\alpha)^2+\beta$ | le **sommet** $S(\alpha\,;\beta)$ |

:::exemple Une fonction, trois écritures
$f(x)=x^2-4x+3=(x-1)(x-3)=(x-2)^2-1$
On lit : $f(0)=3$, les racines sont $1$ et $3$, le sommet est $S(2\,;-1)$.
:::
%% [0,1,5,-2].every(x=>x*x-4*x+3===(x-1)*(x-3)&&(x-1)*(x-3)===(x-2)**2-1)

!courbe f=x*x-4*x+3 ; -1,5,-2,6 ; point 1,0 ; point 3,0 ; point 2,-1,S ; vertical 2 ; alt Parabole de f, qui coupe l'axe des abscisses en 1 et 3, sommet de coordonnées 2 et −1 ; legende Le sommet est à mi-chemin entre les deux racines.

- Si $a>0$, la parabole est tournée vers le haut. Si $a<0$, vers le bas.
- L'axe de symétrie est la droite $x=\alpha$, avec $\alpha=-\dfrac{b}{2a}$. S'il y a deux racines, $\alpha=\dfrac{x_1+x_2}{2}$.

:::methode Vérifier que deux formes sont égales
On développe la forme factorisée ou canonique, puis on compare les coefficients avec $ax^2+bx+c$.
:::

@@ pieges

- **Le signe dans les parenthèses.** Dans $(x-1)(x+3)$, les racines sont $1$ et $-3$, pas $1$ et $3$. On cherche ce qui **annule** chaque parenthèse.
- **Même chose pour le sommet.** $(x+2)^2-5$ s'écrit $(x-(-2))^2-5$ : le sommet est $(-2\,;-5)$.
- **L'oubli du coefficient $a$.** $2(x-1)(x-3)$ a les mêmes racines que $(x-1)(x-3)$, mais ce n'est pas la même fonction.
- **Le faux carré.** $(x-3)^2=x^2-6x+9$, et jamais $x^2-9$ ni $x^2+9$.
- **Toutes les fonctions du second degré n'ont pas de forme factorisée.** $x^2+1$ ne s'annule jamais dans $\mathbb{R}$.

@@ 1 Lire sans calculer

On donne $f(x)=2(x-5)(x+1)$, $g(x)=-3(x+4)^2+7$ et $h(x)=x^2-6x+2$.

1. Quelles sont les racines de $f$ ?
2. Quel est le sommet de la parabole de $g$ ? Est-elle tournée vers le haut ou vers le bas ?
3. Que vaut $h(0)$ ?

==

1. $x-5=0$ donne $5$ et $x+1=0$ donne $-1$. Les racines sont **−1 et 5**.
2. $x+4=x-(-4)$, donc le sommet est **(−4 ; 7)**. Comme $a=-3<0$, la parabole est tournée vers le **bas**.
3. $h(0)=c=$ **2**.

@@ 2 Trois écritures, une seule fonction

On donne $f(x)=2x^2-4x-6$.

1. Montre que $f(x)=2(x+1)(x-3)$.
2. Montre que $f(x)=2(x-1)^2-8$.
3. Choisis la bonne forme pour donner : l'image de $0$, les racines, les coordonnées du sommet.

==

1. $2(x+1)(x-3)=2(x^2-3x+x-3)=2(x^2-2x-3)=2x^2-4x-6$. C'est bien $f(x)$.
2. $2(x-1)^2-8=2(x^2-2x+1)-8=2x^2-4x+2-8=2x^2-4x-6$. C'est bien $f(x)$.
3. Forme développée : $f(0)=-6$. Forme factorisée : racines **−1 et 3**. Forme canonique : sommet **(1 ; −8)**.
  On vérifie que $1=\dfrac{-1+3}{2}$ : le sommet est à mi-chemin des racines.
%% [0,1,5,-2].every(x=>2*x*x-4*x-6===2*(x+1)*(x-3)&&2*x*x-4*x-6===2*(x-1)**2-8)

@@ 2 Retrouver la formule d'une parabole

Une parabole coupe l'axe des abscisses aux points d'abscisses $-2$ et $4$. Elle passe par le point $A(0\,;4)$.

1. Pourquoi peut-on écrire $f(x)=a(x+2)(x-4)$ ?
2. Utilise le point $A$ pour trouver $a$.
3. Donne les coordonnées du sommet.

==

1. Les racines sont $-2$ et $4$. La forme factorisée est donc $a(x-(-2))(x-4)=a(x+2)(x-4)$.
2. $f(0)=4$ donne $a\times 2\times(-4)=4$, soit $-8a=4$ et $a=$ **−0,5**.
3. $\alpha=\dfrac{-2+4}{2}=1$ et $f(1)=-0{,}5\times 3\times(-3)=4{,}5$. Le sommet est **(1 ; 4,5)**. La parabole est tournée vers le bas, ce qui est cohérent avec $a<0$.
%% -0.5*2*-4===4 && -0.5*3*-3===4.5

@@ retenir

Forme développée : on lit $f(0)$. Forme factorisée : on lit les racines. Forme canonique : on lit le sommet.
Le sommet a pour abscisse $-\dfrac{b}{2a}$, au milieu des racines quand elles existent.
Dans les parenthèses, le signe est « moins » : $(x+3)$ correspond à $-3$.
