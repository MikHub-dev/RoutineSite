# 19 | Le taux de variation : une pente entre deux points

> Calculer un taux de variation et le voir comme la pente d'une sécante.

Une voiture parcourt 150 km en 2 h : 75 km/h en moyenne. On vient de diviser une variation de distance par une variation de temps. C'est exactement un **taux de variation**.

:::def Taux de variation
Le taux de variation de $f$ entre $a$ et $b$ (avec $a\neq b$) est :
$$\dfrac{f(b)-f(a)}{b-a}$$
C'est la pente de la droite $(AB)$, appelée **sécante**, qui passe par les points $A(a\,;f(a))$ et $B(b\,;f(b))$.
:::

!courbe f=x*x/2 ; -1,4,-1,7 ; segment 0.33,-0.5,3.6,6 ; point 1,0.5,A ; point 3,4.5,B ; alt Une parabole et la sécante qui passe par A et B ; legende La sécante (AB) monte de 4 quand on avance de 2 : le taux de variation vaut 2.

:::exemple $f(x)=x^2$ entre $1$ et $4$
$\dfrac{f(4)-f(1)}{4-1}=\dfrac{16-1}{3}=5$. Entre ces deux points, la courbe monte en moyenne de 5 unités quand $x$ avance de 1.
:::

### L'écriture avec $h$

On fixe un point d'abscisse $a$, et on s'en écarte de $h$ ($h\neq0$). Le deuxième point a pour abscisse $a+h$. Le taux devient :
$$\dfrac{f(a+h)-f(a)}{h}$$

:::exemple $f(x)=x^2$ entre $3$ et $3+h$
$f(3+h)=9+6h+h^2$, donc $\dfrac{9+6h+h^2-9}{h}=\dfrac{h(6+h)}{h}=6+h$.
Avec $h=1$ : pente 7. Avec $h=0{,}1$ : pente 6,1. On sent venir la suite…
:::

@@ pieges

- **Même ordre en haut et en bas.** $\frac{f(b)-f(a)}{b-a}$ ou $\frac{f(a)-f(b)}{a-b}$, mais jamais un mélange des deux.
- **$f(a+h)$ n'est pas $f(a)+h$.** On remplace $x$ par $(a+h)$ avec des parenthèses : $(3+h)^2=9+6h+h^2$.
- **On simplifie par $h$ après avoir mis $h$ en facteur.** $\frac{6h+h^2}{h}=6+h$, et pas $6h+h$.
- **Moyenne n'est pas instant.** 75 km/h de moyenne n'empêche ni un arrêt, ni un passage à 130.

@@ 1 Calculer des taux

1. $f(x)=x^2-1$ entre $2$ et $5$.
2. $g(x)=\dfrac{12}{x}$ entre $2$ et $4$.
3. $k(x)=3x+7$ entre $1$ et $6$. Que remarques-tu ?

==

1. $\dfrac{24-3}{3}=$ **7**.
2. $\dfrac{3-6}{2}=$ **−1,5** : la fonction descend.
3. $\dfrac{25-10}{5}=$ **3** : c'est le coefficient directeur. Pour une fonction affine, le taux est toujours le même.

@@ 2 Avec $h$

On pose $f(x)=x^2+2x$.

1. Calcule $f(1)$ et développe $f(1+h)$.
2. Calcule le taux de variation entre $1$ et $1+h$ et simplifie-le.
3. Donne sa valeur pour $h=1$, $h=0{,}1$ et $h=0{,}01$. De quel nombre s'approche-t-il ?

==

1. $f(1)=3$. $f(1+h)=1+2h+h^2+2+2h=3+4h+h^2$.
2. $\dfrac{4h+h^2}{h}=4+h$.
3. $5$ ; $4{,}1$ ; $4{,}01$. Il s'approche de **4**.

@@ 2 La course

Un coureur parcourt $d(t)=0{,}5t^2+2t$ mètres en $t$ secondes, pour $t$ entre 0 et 6.

1. Calcule sa vitesse moyenne entre $0$ et $6$ s.
2. Calcule sa vitesse moyenne entre $4$ et $4+h$ s, en fonction de $h$.
3. Quelle vitesse afficherait un radar à l'instant $t=4$ s ? Explique.

==

1. $d(6)=18+12=30$ m : $\dfrac{30}{6}=$ **5 m/s**.
2. $d(4)=8+8=16$. $d(4+h)=0{,}5(16+8h+h^2)+8+2h=16+6h+0{,}5h^2$. Taux : $6+0{,}5h$.
3. Le radar mesure sur une durée minuscule : $h$ presque nul, donc environ **6 m/s**.

@@ retenir

Taux de variation : $\dfrac{f(b)-f(a)}{b-a}$, la pente de la sécante.
Forme utile : $\dfrac{f(a+h)-f(a)}{h}$, qu'on simplifie par $h$.

# 20 | Le nombre dérivé : la pente en un seul point

> Calculer un nombre dérivé comme limite d'un taux de variation.

Le compteur d'une voiture donne la vitesse à un instant précis. Pourtant, une vitesse demande deux instants… L'astuce : prendre deux instants de plus en plus proches.

:::def Nombre dérivé
On calcule le taux $\dfrac{f(a+h)-f(a)}{h}$. Si, quand $h$ s'approche de $0$, ce taux s'approche d'un nombre réel, on dit que $f$ est **dérivable en $a$**. Ce nombre est le **nombre dérivé** de $f$ en $a$, noté $f'(a)$ :
$$f'(a)=\lim_{h\to0}\dfrac{f(a+h)-f(a)}{h}$$
:::

:::exemple $f(x)=x^2$ en $a=3$
Le taux vaut $6+h$ (jour 19). Quand $h$ tend vers $0$, il tend vers $6$. Donc $f'(3)=6$.
:::

:::methode Calculer $f'(a)$ avec la définition
1. Calculer $f(a+h)$ en développant.
2. Soustraire $f(a)$.
3. Mettre $h$ en facteur et simplifier par $h$.
4. Faire tendre $h$ vers $0$.
:::

### Ce que mesure $f'(a)$

- Géométriquement : la pente de la courbe **au point** d'abscisse $a$.
- En physique : une vitesse instantanée.
- En économie : ce que change « un tout petit peu plus ».

Si $f'(a)>0$, la courbe monte à cet endroit. Si $f'(a)<0$, elle descend. Plus $f'(a)$ est grand en valeur absolue, plus c'est raide.

:::python Approcher un nombre dérivé
```python
def f(x):
    return x**2

for h in [0.1, 0.01, 0.001]:
    print((f(3+h) - f(3)) / h)    # environ 6.1, 6.01, 6.001
```
:::

@@ pieges

- **On ne remplace pas $h$ par $0$ trop tôt.** On obtiendrait $\frac00$, qui n'a aucun sens. On simplifie d'abord.
- **$f(a)$ et $f'(a)$ ne disent pas la même chose.** $f(3)=9$ est une hauteur, $f'(3)=6$ est une pente.
- **$f'(a)$ est un nombre**, pas une droite ni une fonction.
- **La limite doit être un nombre.** Si le taux part vers l'infini, $f$ n'est pas dérivable en $a$.

@@ 1 Appliquer la méthode

Calcule avec la définition.

1. $f'(1)$ pour $f(x)=x^2$.
2. $g'(2)$ pour $g(x)=x^2-3x$.
3. $k'(5)$ pour $k(x)=4x-1$.

==

1. $\dfrac{1+2h+h^2-1}{h}=2+h$, donc $f'(1)=$ **2**.
2. $g(2)=-2$. $g(2+h)=4+4h+h^2-6-3h=-2+h+h^2$. Taux : $1+h$. Donc $g'(2)=$ **1**.
3. $\dfrac{4(5+h)-1-19}{h}=4$. Donc $k'(5)=$ **4**, comme partout sur cette droite.

@@ 2 La fonction inverse en 2

On pose $f(x)=\dfrac1x$.

1. Montre que $f(2+h)-f(2)=\dfrac{-h}{2(2+h)}$.
2. Déduis-en le taux de variation, puis $f'(2)$.
3. Que dit le signe de $f'(2)$ sur la courbe ?

==

1. $\dfrac1{2+h}-\dfrac12=\dfrac{2-(2+h)}{2(2+h)}=\dfrac{-h}{2(2+h)}$.
2. On divise par $h$ : $\dfrac{-1}{2(2+h)}$. Quand $h$ tend vers $0$, on obtient $f'(2)=$ $-\dfrac14$.
3. $f'(2)<0$ : la courbe **descend** au point d'abscisse 2.

@@ 2 La pierre qui tombe

Une pierre lâchée d'un pont tombe de $d(t)=5t^2$ mètres en $t$ secondes.

1. Calcule la vitesse instantanée à $t=2$ s avec la définition.
2. Montre que, pour tout $a$, $d'(a)=10a$.
3. Le pont est haut de 45 m. À quelle vitesse la pierre touche-t-elle l'eau, en m/s puis en km/h ?

==

1. $\dfrac{5(2+h)^2-20}{h}=\dfrac{20h+5h^2}{h}=20+5h$, donc **20 m/s**.
2. $\dfrac{5(a+h)^2-5a^2}{h}=\dfrac{10ah+5h^2}{h}=10a+5h$, qui tend vers $10a$.
3. $5t^2=45$ donne $t=3$ s. $d'(3)=$ **30 m/s**, soit $30\times3{,}6=$ **108 km/h**.

@@ retenir

$f'(a)$ est la limite du taux $\dfrac{f(a+h)-f(a)}h$ quand $h$ tend vers $0$.
C'est la pente de la courbe au point d'abscisse $a$, ou une vitesse instantanée.
On simplifie par $h$ avant de faire tendre $h$ vers $0$.

# 21 | La tangente

> Lire un nombre dérivé sur un graphique et écrire l'équation d'une tangente.

Zoome très fort sur une courbe lisse : elle finit par ressembler à une droite. Cette droite est la **tangente**.

:::def Tangente
La tangente à la courbe de $f$ au point $A(a\,;f(a))$ est la droite qui passe par $A$ et dont la pente est $f'(a)$. C'est la position limite des sécantes $(AM)$ quand $M$ se rapproche de $A$.
:::

!courbe f=x*x ; -2,3,-2,6 ; segment -0.5,-2,3,5 ; point 1,1,A ; alt Une parabole et sa tangente au point d'abscisse 1 ; legende Tangente à la courbe de la fonction carré au point A. Sa pente est 2.

:::prop Équation de la tangente en $a$
$$y=f'(a)(x-a)+f(a)$$
:::

**Pourquoi ?** Une droite de pente $m$ qui passe par $(a\,;f(a))$ vérifie $\dfrac{y-f(a)}{x-a}=m$. On remplace $m$ par $f'(a)$ et on isole $y$.

:::exemple $f(x)=x^2$ en $a=1$
$f(1)=1$ et $f'(1)=2$. Tangente : $y=2(x-1)+1$, soit $y=2x-1$.
:::

:::methode Lire $f'(a)$ sur un graphique
On regarde la **tangente**, pas la courbe. On choisit deux points de la tangente, bien placés sur le quadrillage. On compte : $f'(a)=\dfrac{\text{variation verticale}}{\text{variation horizontale}}$.
:::

Une tangente **horizontale** signifie $f'(a)=0$ : c'est souvent un sommet ou un creux.

@@ pieges

- **Lire $f(a)$ sur la courbe et $f'(a)$ sur la tangente.** La confusion coûte cher dans les QCM.
- **La tangente peut recouper la courbe ailleurs.** « Toucher en un seul point » n'est pas une bonne définition.
- **Attention aux échelles.** Si une graduation vaut 2 en vertical et 1 en horizontal, on compte en unités, pas en carreaux.
- **Une descente donne une pente négative.** Vérifie le signe avant de conclure.

@@ 1 Trois équations

Écris l'équation de la tangente à la courbe de $f$ au point d'abscisse $a$.

1. $a=2$, $f(2)=5$, $f'(2)=3$.
2. $a=-1$, $f(-1)=4$, $f'(-1)=-2$.
3. $a=3$, $f(3)=7$, $f'(3)=0$.

==

1. $y=3(x-2)+5=3x-1$.
2. $y=-2(x+1)+4=-2x+2$.
3. $y=7$ : la tangente est **horizontale**.

@@ 2 Lecture graphique

La courbe de $f$ est tracée, avec sa tangente au point $A$ d'abscisse 1.

!courbe f=-x*x+4*x+1 ; -1,5,-2,7 ; segment -1,0,2.5,7 ; point 1,4,A ; point 2,5,S ; alt Une parabole tournée vers le bas, sa tangente en A et son sommet S ; legende La tangente en A passe par les points de coordonnées (0, 2) et (1, 4).

1. Lis $f(1)$ et $f'(1)$.
2. Écris l'équation de la tangente en $A$.
3. Que vaut $f'(2)$ ? Quel est le signe de $f'(4)$ ?

==

1. $f(1)=4$ (hauteur de $A$). La tangente passe de $(0\,;2)$ à $(1\,;4)$ : pente $f'(1)=2$.
2. $y=2(x-1)+4=2x+2$.
3. $S$ est le sommet, la tangente y est horizontale : $f'(2)=0$. En $4$, la courbe descend : $f'(4)<0$.

@@ 2 Trouver la bonne tangente

Pour $f(x)=x^2$, on admet que $f'(a)=2a$ pour tout $a$.

1. Écris l'équation de la tangente au point d'abscisse $a$.
2. En quel point la tangente est-elle parallèle à la droite d'équation $y=6x+5$ ?
3. Quelles tangentes passent par le point $P(0\,;-4)$ ?

==

1. $y=2a(x-a)+a^2=2ax-a^2$.
2. Même pente : $2a=6$, donc $a=3$. C'est le point $(3\,;9)$.
3. On remplace $x$ par $0$ et $y$ par $-4$ : $-a^2=-4$, donc $a=2$ ou $a=-2$. Deux tangentes : $y=4x-4$ et $y=-4x-4$.

@@ retenir

Tangente en $a$ : $y=f'(a)(x-a)+f(a)$.
$f(a)$ se lit sur la courbe, $f'(a)$ est la pente de la tangente.
Tangente horizontale : $f'(a)=0$.

# 22 | Calculer vite avec la tangente

> Utiliser l'approximation $f(a+h)\approx f(a)+f'(a)h$.

Combien vaut $3{,}02^2$ ? Et $\sqrt{16{,}2}$ ? Près de son point de contact, la tangente est presque confondue avec la courbe. On remplace donc une fonction compliquée par une fonction affine, facile à calculer.

:::prop Approximation linéaire
Si $f$ est dérivable en $a$ et si $h$ est proche de $0$ :
$$f(a+h)\approx f(a)+f'(a)\times h$$
:::

**Pourquoi ?** Pour $h$ petit, le taux $\dfrac{f(a+h)-f(a)}{h}$ est proche de $f'(a)$. On multiplie par $h$, puis on ajoute $f(a)$.

:::exemple $3{,}02^2$
$f(x)=x^2$, $a=3$, $h=0{,}02$, $f(3)=9$, $f'(3)=6$. Donc $3{,}02^2\approx9+6\times0{,}02=9{,}12$. La valeur exacte est $9{,}1204$ : l'erreur vaut $h^2=0{,}0004$.
:::

:::methode En trois temps
1. Choisir un nombre $a$ **facile** et proche.
2. Calculer $h$, avec son signe.
3. Appliquer la formule et vérifier l'ordre de grandeur.
:::

### Une lecture très utile

$f'(a)\times h$ est la variation approximative de $f$ quand $x$ varie de $h$. Un cube de côté 10 cm a pour volume $1000$ cm³. Pour $V(x)=x^3$, on admet $V'(10)=300$. Si le côté est mesuré à $0{,}1$ cm près, l'erreur sur le volume est d'environ $300\times0{,}1=30$ cm³.

En physique, on s'en sert pour estimer des incertitudes. En informatique, c'est l'idée de base de l'apprentissage automatique : regarder l'effet d'un tout petit changement.

@@ pieges

- **$h$ peut être négatif.** Pour $2{,}97$ avec $a=3$, on a $h=-0{,}03$.
- **Seulement près de $a$.** Avec $a=3$ et $h=2$, on trouverait $25\approx21$ : faux.
- **On garde le signe $\approx$.** Ce n'est pas une égalité.
- **Bien choisir $a$.** Pour $\sqrt{16{,}2}$, on prend $16$, dont la racine est connue.

@@ 1 Carrés de tête

Avec $f(x)=x^2$ et $f'(a)=2a$, donne une valeur approchée, puis compare à la calculatrice.

1. $5{,}01^2$
2. $9{,}98^2$
3. $20{,}1^2$

==

1. $25+10\times0{,}01=$ **25,1** (exact : 25,1001).
2. $h=-0{,}02$ : $100-20\times0{,}02=$ **99,6** (exact : 99,6004).
3. $400+40\times0{,}1=$ **404** (exact : 404,01).

@@ 2 Racines carrées

On admet que, pour $f(x)=\sqrt x$ et $a>0$, $f'(a)=\dfrac{1}{2\sqrt a}$.

1. Donne une valeur approchée de $\sqrt{16{,}2}$.
2. Donne une valeur approchée de $\sqrt{98}$.
3. Compare à la calculatrice. Les approximations sont-elles trop grandes ou trop petites ? Explique avec la position de la tangente.

==

1. $4+\dfrac18\times0{,}2=$ **4,025**.
2. $a=100$, $h=-2$ : $10-\dfrac{2}{20}=$ **9,9**.
3. Valeurs exactes : $4{,}02492…$ et $9{,}89949…$. Les approximations sont légèrement **trop grandes**, car la courbe de la racine est sous ses tangentes.
%% abs(Math.sqrt(16.2)-4.02492)<1e-5 && abs(Math.sqrt(98)-9.89949)<1e-5

@@ 2 La bille d'acier

Le volume d'une bille de rayon $r$ est $V(r)=\dfrac43\pi r^3$. On admet que $V'(r)=4\pi r^2$.

1. Calcule $V(5)$ et $V'(5)$, arrondis au dixième (en cm).
2. Le rayon est mesuré à $5$ cm, à $0{,}05$ cm près. Estime l'erreur sur le volume.
3. Exprime cette erreur en pourcentage du volume. Compare avec l'erreur en pourcentage sur le rayon.

==

1. $V(5)\approx$ **523,6 cm³** et $V'(5)=100\pi\approx$ **314,2**.
2. $314{,}2\times0{,}05\approx$ **15,7 cm³**.
3. $\dfrac{15{,}7}{523{,}6}\approx$ **3 %**. Sur le rayon : $\dfrac{0{,}05}{5}=1$ %. L'erreur est **multipliée par 3**, à cause du cube.
%% abs(4/3*Math.PI*125-523.6)<0.05 && abs(100*Math.PI*0.05/(4/3*Math.PI*125)-0.03)<1e-9

@@ retenir

Près de $a$ : $f(a+h)\approx f(a)+f'(a)h$.
On choisit $a$ facile et proche ; $h$ peut être négatif.
$f'(a)\times h$ estime l'effet d'un petit changement.
