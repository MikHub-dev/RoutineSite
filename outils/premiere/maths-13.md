# 51 | Vecteur normal et équation de droite

> Utiliser un vecteur normal pour écrire l'équation d'une droite.

Une droite peut être donnée par sa direction. On peut aussi la donner par la direction **perpendiculaire** : c'est souvent plus rapide.

:::def Vecteur normal
Un vecteur normal à une droite $d$ est un vecteur non nul orthogonal à la direction de $d$.
:::

:::prop Lire un vecteur normal
Dans un repère orthonormé, la droite d'équation $ax+by+c=0$ a pour vecteur normal $\vec n(a\,;b)$ et pour vecteur directeur $\vec u(-b\,;a)$.
:::

:::methode Équation avec un point et un vecteur normal
1. $\vec n(a\,;b)$ donne $ax+by+c=0$.
2. On remplace $x$ et $y$ par les coordonnées du point pour trouver $c$.
:::

:::exemple Droite passant par $A(2\,;1)$, de vecteur normal $\vec n(3\,;-4)$
$3x-4y+c=0$. Avec $A$ : $6-4+c=0$, donc $c=-2$. Équation : $3x-4y-2=0$.
:::

**Pourquoi ça marche ?** $M(x\,;y)$ est sur la droite exactement quand $\overrightarrow{AM}\cdot\vec n=0$, soit $3(x-2)-4(y-1)=0$.

### Droites perpendiculaires

$d$ et $d'$ sont perpendiculaires quand leurs vecteurs normaux sont orthogonaux. Avec des équations réduites $y=mx+p$ et $y=m'x+p'$, cela revient à $mm'=-1$.

:::exemple Une hauteur
La hauteur issue de $A$ dans un triangle $ABC$ passe par $A$ et a pour vecteur normal $\overrightarrow{BC}$. Une ligne de calcul suffit !
:::

@@ pieges

- **Normal $(a\,;b)$, directeur $(-b\,;a)$.** Ne pas les échanger.
- **Une équation a plusieurs écritures.** $3x-4y-2=0$ et $6x-8y-4=0$ décrivent la même droite.
- **Avec $y=2x+3$**, réécris $2x-y+3=0$ : normal $(2\,;-1)$.
- **Médiatrice et hauteur** : même vecteur normal $\overrightarrow{BC}$, mais la médiatrice passe par le **milieu**.

@@ 1 Lire et écrire

1. Donne un vecteur normal et un vecteur directeur de $5x+2y-7=0$.
2. Écris l'équation de la droite passant par $B(-1\,;3)$, de vecteur normal $\vec n(2\,;5)$.
3. Les droites $2x-3y+1=0$ et $6x+4y-5=0$ sont-elles perpendiculaires ?

==

1. Normal $(5\,;2)$, directeur $(-2\,;5)$.
2. $2x+5y+c=0$, $-2+15+c=0$ : $2x+5y-13=0$.
3. $2\times6+(-3)\times4=0$ : **oui**.

@@ 2 Médiatrice et hauteur

$A(1\,;5)$, $B(-1\,;1)$ et $C(5\,;3)$.

1. Écris l'équation de la hauteur issue de $A$.
2. Écris l'équation de la médiatrice de $[BC]$.
3. Que peut-on dire de ces deux droites ?

==

1. $\overrightarrow{BC}(6\,;2)$, ou plus simplement $\vec n(3\,;1)$. $3x+y+c=0$ avec $A$ : $c=-8$. $3x+y-8=0$.
2. Milieu $(2\,;2)$ : $6+2+c=0$, $c=-8$. $3x+y-8=0$.
3. Ce sont **les mêmes** : la hauteur issue de $A$ est la médiatrice de $[BC]$, donc $ABC$ est **isocèle en $A$**. Vérification : $AB=\sqrt{20}$ et $AC=\sqrt{20}$.

@@ 2 Perpendiculaire et parallèle

$d$ a pour équation $x-2y+4=0$, et $P(3\,;1)$.

1. Écris l'équation de la parallèle à $d$ passant par $P$.
2. Écris l'équation de la perpendiculaire à $d$ passant par $P$.
3. Calcule les coordonnées du point d'intersection de $d$ et de cette perpendiculaire.

==

1. Même vecteur normal : $x-2y+c=0$, $3-2+c=0$ : $x-2y-1=0$.
2. Normal $(2\,;1)$ : $2x+y+c=0$, $6+1+c=0$ : $2x+y-7=0$.
3. $y=7-2x$ dans $d$ : $x-14+4x+4=0$, $x=2$, $y=3$. Point $(2\,;3)$.

@@ retenir

$ax+by+c=0$ : vecteur normal $(a\,;b)$, vecteur directeur $(-b\,;a)$.
Point + vecteur normal = équation en deux lignes.
Hauteur issue de $A$ : elle passe par $A$, de vecteur normal $\overrightarrow{BC}$.

# 52 | Projeté orthogonal et distance à une droite

> Trouver les coordonnées d'un projeté orthogonal et la distance d'un point à une droite.

Tu es sur une plage et tu veux rejoindre l'eau par le chemin le plus court. Tu vas tout droit, perpendiculairement au rivage. Le point d'arrivée est le **projeté orthogonal**.

:::prop Le plus court chemin
Le projeté orthogonal $H$ du point $A$ sur la droite $d$ est le point de $d$ le plus proche de $A$. La distance de $A$ à $d$ est $AH$.
:::

**Pourquoi ?** Pour tout autre point $M$ de $d$, le triangle $AHM$ est rectangle en $H$, et l'hypoténuse $AM$ est plus longue que $AH$.

:::methode Coordonnées de $H$
1. Écrire l'équation de la perpendiculaire à $d$ passant par $A$.
2. Résoudre le système formé par les deux droites.
3. Pour la distance, calculer $AH$.
:::

:::exemple $A(5\,;5)$ et $d:x+2y-5=0$
La perpendiculaire a pour vecteur directeur $\vec n(1\,;2)$, donc pour vecteur normal $(2\,;-1)$ : $2x-y+c=0$, avec $A$ : $c=-5$.
Système : $x+2y=5$ et $2x-y=5$. $y=2x-5$, donc $x+4x-10=5$, $x=3$ et $y=1$. $H(3\,;1)$.
$AH=\sqrt{2^2+4^2}=\sqrt{20}\approx4{,}47$.
:::

@@ pieges

- **Vérifier $H$ dans les deux équations.** Dix secondes, et tu es sûr.
- **Le vecteur normal de $d$ est directeur de la perpendiculaire.** C'est là que l'on se trompe.
- **La distance n'est pas la longueur jusqu'à un point pris au hasard** sur la droite.
- **Si $A$ est sur $d$**, alors $H=A$ et la distance est nulle.

@@ 1 Un premier projeté

$d$ a pour équation $y=x$, et $A(6\,;2)$.

1. Écris l'équation de la perpendiculaire à $d$ passant par $A$.
2. Trouve $H$ et la distance de $A$ à $d$.

==

1. $d$ : $x-y=0$, normal $(1\,;-1)$. La perpendiculaire a pour normal $(1\,;1)$ : $x+y-8=0$.
2. $x=y$ donne $2x=8$ : $H(4\,;4)$. $AH=\sqrt{4+4}=2\sqrt2\approx$ **2,83**.

@@ 2 Le chemin vers la route

Sur une carte (1 unité = 1 km), une route suit la droite $3x+4y-24=0$. Une maison est en $M(1\,;-1)$.

1. Calcule le point de la route le plus proche de la maison.
2. Quelle longueur de chemin faut-il construire ?
3. Le chemin coûte 45 000 € par km. Quel est son prix ?

==

1. Perpendiculaire de normal $(4\,;-3)$ : $4x-3y+c=0$, $4+3+c=0$, $c=-7$. Système $3x+4y=24$ et $4x-3y=7$. On multiplie par 3 et par 4, puis on additionne : $25x=100$, $x=4$, $y=3$. Point $(4\,;3)$.
2. $\sqrt{3^2+4^2}=$ **5 km**.
3. $5\times45\,000=$ **225 000 €**.

@@ 2 L'aire d'un triangle

$A(4\,;6)$, $B(0\,;-2)$ et $C(3\,;1)$.

1. Écris une équation de la droite $(BC)$.
2. Trouve le projeté $H$ de $A$ sur $(BC)$.
3. Calcule l'aire du triangle $ABC$.

==

1. Pente $\dfrac{1+2}{3}=1$ : $y=x-2$, soit $x-y-2=0$.
2. Perpendiculaire : $x+y-10=0$. $x=6$, $y=4$ : $H(6\,;4)$.
3. $BC=\sqrt{18}=3\sqrt2$, $AH=\sqrt{4+4}=2\sqrt2$. Aire : $\dfrac{3\sqrt2\times2\sqrt2}2=$ **6**. $H$ est en dehors de $[BC]$, mais la formule marche quand même.

@@ retenir

Le projeté $H$ est le point de la droite le plus proche de $A$.
Méthode : perpendiculaire passant par $A$, puis système.
Distance de $A$ à $d$ : la longueur $AH$.

# 53 | L'équation d'un cercle

> Écrire l'équation d'un cercle et retrouver son centre et son rayon.

Un cercle, c'est l'ensemble des points situés à la même distance d'un centre. On traduit cette phrase avec des coordonnées.

:::prop Équation du cercle
Dans un repère orthonormé, le cercle de centre $\Omega(a\,;b)$ et de rayon $r$ a pour équation :
$$(x-a)^2+(y-b)^2=r^2$$
:::

C'est simplement $\Omega M^2=r^2$.

:::exemple Centre $(2\,;-1)$, rayon $3$
$(x-2)^2+(y+1)^2=9$. Le point $(2\,;2)$ est sur le cercle, car $0+9=9$.
:::

:::methode Retrouver le centre et le rayon
Avec une équation développée comme $x^2+y^2-6x+4y-3=0$, on complète les carrés (comme pour la forme canonique) :
- $x^2-6x=(x-3)^2-9$
- $y^2+4y=(y+2)^2-4$

On obtient $(x-3)^2+(y+2)^2=9+4+3=16$ : centre $(3\,;-2)$, rayon $4$.
:::

### Tangente à un cercle

La tangente en un point $T$ est perpendiculaire au rayon : elle a pour vecteur normal $\overrightarrow{\Omega T}$.

@@ pieges

- **Signes inversés.** $(x+5)^2$ correspond à un centre d'abscisse $-5$.
- **$r^2$ à droite.** Si l'équation finit par $=7$, le rayon vaut $\sqrt7$.
- **Toute équation de ce type n'est pas un cercle.** $x^2+y^2=-4$ n'a aucun point.
- **Un cercle n'est pas la courbe d'une fonction** : une abscisse peut donner deux points.

@@ 1 Dans les deux sens

1. Écris l'équation du cercle de centre $(-3\,;4)$ et de rayon $5$. Passe-t-il par l'origine ?
2. Donne le centre et le rayon de $(x-1)^2+y^2=12$.

==

1. $(x+3)^2+(y-4)^2=25$. À l'origine : $9+16=25$, **oui**.
2. Centre $(1\,;0)$, rayon $\sqrt{12}=2\sqrt3$.

@@ 2 Compléter les carrés

Quel est l'ensemble des points dont les coordonnées vérifient l'équation ?

1. $x^2+y^2+2x-10y+1=0$
2. $x^2+y^2-4x+6y+13=0$
3. $x^2+y^2-2x+5=0$

==

1. $(x+1)^2+(y-5)^2=1+25-1=25$ : **cercle** de centre $(-1\,;5)$ et de rayon 5.
2. $(x-2)^2+(y+3)^2=4+9-13=0$ : le **point** $(2\,;-3)$.
3. $(x-1)^2+y^2=1-5=-4$ : **aucun point**.

@@ 2 Cercle et droites

Le cercle $\mathcal C$ a pour diamètre $[AB]$, avec $A(-1\,;1)$ et $B(5\,;9)$.

1. Donne son centre, son rayon et son équation.
2. Écris l'équation de la tangente en $B$.
3. En quels points $\mathcal C$ coupe-t-il l'axe des ordonnées ?

==

1. Centre $\Omega(2\,;5)$. $\Omega B=\sqrt{9+16}=5$. $(x-2)^2+(y-5)^2=25$.
2. Normal $\overrightarrow{\Omega B}(3\,;4)$ : $3x+4y+c=0$, $15+36+c=0$ : $3x+4y-51=0$.
3. $x=0$ : $4+(y-5)^2=25$, $y=5\pm\sqrt{21}$. Points $(0\,;5+\sqrt{21})$ et $(0\,;5-\sqrt{21})$.

@@ retenir

Cercle : $(x-a)^2+(y-b)^2=r^2$, centre $(a\,;b)$, rayon $r$.
Équation développée : on complète les carrés.
Tangente en $T$ : vecteur normal $\overrightarrow{\Omega T}$.
