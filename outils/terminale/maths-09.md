# 44 | Vecteurs, droites et plans de l'espace

> Se repérer dans l'espace et reconnaître les positions relatives.

Dans l'espace, deux droites peuvent ne jamais se croiser **sans** être parallèles : une route et un pont au-dessus. C'est la grande nouveauté.

:::prop Vecteurs
Les règles du plan restent vraies : Chasles, somme, produit par un nombre. $\vec u$ et $\vec v$ sont **colinéaires** si $\vec v=k\vec u$ (ou $\vec u=\vec0$).
Une **combinaison linéaire** de $\vec u$ et $\vec v$ est un vecteur $a\vec u+b\vec v$.
:::

:::def Droite et plan
- La **droite** passant par $A$, de vecteur directeur $\vec u$, est l'ensemble des points $M$ tels que $\overrightarrow{AM}=t\vec u$.
- Le **plan** passant par $A$, dirigé par $\vec u$ et $\vec v$ **non colinéaires**, est l'ensemble des points $M$ tels que $\overrightarrow{AM}=a\vec u+b\vec v$.
:::

```svg
<svg viewBox="0 0 300 240" style="width:100%;max-width:380px" role="img" aria-label="Cube ABCDEFGH en perspective"><g fill="none" stroke="#93a8ff" stroke-width="2"><path d="M50 200H170V80H50Z"/><path d="M50 80L110 35H230L170 80M230 35V155L170 200"/><path d="M50 200L110 155H230M110 155V35" stroke-dasharray="5 4" stroke-opacity=".75"/></g><g fill="#e6e9f2" font-size="15"><text x="34" y="216">A</text><text x="174" y="217">B</text><text x="236" y="162">C</text><text x="116" y="149">D</text><text x="34" y="80">E</text><text x="154" y="98">F</text><text x="236" y="34">G</text><text x="98" y="29">H</text></g></svg>
```

:::prop Positions relatives
| Objets | Cas possibles |
|---|---|
| Deux droites | sécantes, parallèles, ou **non coplanaires** |
| Droite et plan | sécants en un point, ou parallèles |
| Deux plans | sécants selon une **droite**, ou parallèles |
:::

:::exemple Dans le cube
$(AB)$ et $(CG)$ sont non coplanaires. $(EF)$ est parallèle au plan $(ABC)$. Les plans $(ABF)$ et $(BCG)$ se coupent selon $(BF)$.
:::

@@ pieges

- **La perspective ment.** Deux droites qui se croisent sur le dessin ne se coupent pas forcément.
- **« Pas d'intersection » ne veut pas dire « parallèles »** pour deux droites.
- **Deux plans ne se coupent jamais en un seul point.**
- **Prouver que deux droites sont sécantes** : elles sont dans un même plan **et** ne sont pas parallèles.
- **Un vecteur directeur n'est pas unique** : tous ses multiples non nuls conviennent.

@@ 1 Dans le cube

Avec le cube ci-dessus, donne la position relative.

1. $(AB)$ et $(HG)$
2. $(AE)$ et $(BC)$
3. $(AF)$ et $(BE)$
4. $(AC)$ et le plan $(EFG)$

==

1. **Parallèles** : $\overrightarrow{AB}=\overrightarrow{HG}$.
2. **Non coplanaires**.
3. **Sécantes** : ce sont les diagonales du carré $ABFE$.
4. **Parallèles** : $\overrightarrow{AC}=\overrightarrow{EG}$.

@@ 2 Combinaisons linéaires

On note $\vec u=\overrightarrow{AB}$, $\vec v=\overrightarrow{AD}$, $\vec w=\overrightarrow{AE}$. $I$ est le milieu de $[FG]$.

1. Exprime $\overrightarrow{AC}$, $\overrightarrow{AG}$ et $\overrightarrow{EC}$ avec $\vec u$, $\vec v$, $\vec w$.
2. Exprime $\overrightarrow{AI}$.

==

1. $\overrightarrow{AC}=\vec u+\vec v$ ; $\overrightarrow{AG}=\vec u+\vec v+\vec w$ ; $\overrightarrow{EC}=\overrightarrow{EA}+\overrightarrow{AC}=\vec u+\vec v-\vec w$.
2. $\overrightarrow{AI}=\overrightarrow{AF}+\dfrac12\overrightarrow{FG}=\vec u+\vec w+\dfrac12\vec v$.

@@ 2 Prouver un parallélisme

$I$ est le milieu de $[AB]$ et $J$ celui de $[AD]$, dans le même cube.

1. Exprime $\overrightarrow{IJ}$ et $\overrightarrow{FH}$ avec $\vec u$ et $\vec v$.
2. Que peux-tu dire des droites $(IJ)$ et $(FH)$ ?
3. Les points $I$, $J$, $H$, $F$ sont-ils dans un même plan ?

==

1. $\overrightarrow{IJ}=\overrightarrow{IA}+\overrightarrow{AJ}=-\dfrac12\vec u+\dfrac12\vec v$. $\overrightarrow{FH}=\overrightarrow{FE}+\overrightarrow{EH}=-\vec u+\vec v$.
2. $\overrightarrow{FH}=2\overrightarrow{IJ}$ : elles sont **parallèles**.
3. **Oui** : deux droites parallèles sont toujours dans un même plan. $IJHF$ est un trapèze.

@@ retenir

Une droite : un point et un vecteur. Un plan : un point et deux vecteurs non colinéaires.
Deux droites de l'espace peuvent être non coplanaires.
Deux plans non parallèles se coupent selon une droite.

# 45 | Coplanarité, bases et repères

> Décomposer un vecteur dans une base et tester la coplanarité.

:::def Vecteurs coplanaires
$\vec u$, $\vec v$, $\vec w$ sont **coplanaires** si l'un est combinaison linéaire des deux autres. Quatre points $A,B,C,D$ sont coplanaires quand $\overrightarrow{AB}$, $\overrightarrow{AC}$, $\overrightarrow{AD}$ le sont.
:::

:::def Base et repère
Trois vecteurs **non coplanaires** forment une **base** de l'espace. Tout vecteur s'écrit alors d'une seule façon $x\vec i+y\vec j+z\vec k$ : $(x\,;y\,;z)$ sont ses **coordonnées**. Un repère, c'est une origine et une base.
:::

:::prop Calculs en coordonnées
- $\overrightarrow{AB}\,(x_B-x_A\,;y_B-y_A\,;z_B-z_A)$
- Milieu de $[AB]$ : la moyenne des coordonnées.
- $\vec u$ et $\vec v$ colinéaires : coordonnées **proportionnelles**.
:::

:::methode Tester si trois vecteurs sont coplanaires
1. Vérifier que $\vec u$ et $\vec v$ ne sont pas colinéaires.
2. Chercher $a$ et $b$ tels que $\vec w=a\vec u+b\vec v$ : trois équations, deux inconnues.
3. Résoudre avec **deux** équations, puis **tester la troisième**.
:::

:::exemple $\vec u(1;0;2)$, $\vec v(0;1;1)$, $\vec w(2;3;7)$
$a=2$ et $b=3$ avec les deux premières lignes. Troisième : $2\times2+3\times1=7$. Vrai : $\vec w=2\vec u+3\vec v$. Les vecteurs sont **coplanaires**.
:::

@@ pieges

- **Oublier la troisième équation.** Deux équations donnent toujours un couple, qui ne marche peut-être pas pour la troisième.
- **Deux vecteurs sont toujours coplanaires**, trois points aussi. La question ne se pose qu'à partir de trois vecteurs ou quatre points.
- **Colinéaires et coplanaires** sont deux notions différentes.
- **L'ordre des coordonnées** : arrivée moins départ.
- **Une base de l'espace a trois vecteurs**, pas deux.

@@ 1 Coordonnées

$A(1;2;0)$, $B(3;-1;4)$, $C(5;-4;8)$.

1. Calcule $\overrightarrow{AB}$ et $\overrightarrow{AC}$.
2. Les points sont-ils alignés ?
3. Donne le milieu de $[AC]$.

==

1. $\overrightarrow{AB}(2;-3;4)$, $\overrightarrow{AC}(4;-6;8)$.
2. $\overrightarrow{AC}=2\overrightarrow{AB}$ : **oui**.
3. $(3;-1;4)$ : c'est $B$.

@@ 2 Une base ou pas ?

1. $\vec u(1;1;0)$, $\vec v(0;1;1)$, $\vec w(1;0;1)$ forment-ils une base ?
2. Même question avec $\vec w'(1;3;2)$ à la place de $\vec w$.

==

1. $\vec u$ et $\vec v$ ne sont pas colinéaires. $\vec w=a\vec u+b\vec v$ : $a=1$, $a+b=0$ donc $b=-1$, et la troisième donne $b=1$. Impossible : **non coplanaires**, donc une **base**.
2. $a=1$, $a+b=3$ donc $b=2$, et la troisième : $b=2$. Vrai. **Coplanaires** : ce n'est pas une base.

@@ 2 Quatre points

$A(1;0;0)$, $B(0;2;0)$, $C(0;0;3)$ et $D(-1;4;0)$, puis $E(2;-1;1)$.

1. $A,B,C,D$ sont-ils coplanaires ?
2. $A,B,C,E$ sont-ils coplanaires ?

==

1. $\overrightarrow{AB}(-1;2;0)$, $\overrightarrow{AC}(-1;0;3)$, $\overrightarrow{AD}(-2;4;0)$. $\overrightarrow{AD}=2\overrightarrow{AB}$ : **oui** ($D$ est même sur la droite $(AB)$).
2. $\overrightarrow{AE}(1;-1;1)$ : $-a-b=1$, $2a=-1$, $3b=1$. $a=-\dfrac12$, $b=\dfrac13$, et $-a-b=\dfrac16\neq1$. **Non** : $ABCE$ est un vrai tétraèdre.

@@ retenir

Coplanaires : l'un des vecteurs s'écrit avec les deux autres.
Base de l'espace : trois vecteurs non coplanaires.
On résout avec deux équations, on **teste** la troisième.

# 46 | Le produit scalaire dans l'espace

> Calculer angles et longueurs dans l'espace.

Bonne nouvelle : deux vecteurs sont toujours dans un même plan. Le produit scalaire de première fonctionne donc sans changement.

:::def Produit scalaire
$$\vec u\cdot\vec v=\|\vec u\|\times\|\vec v\|\times\cos(\vec u,\vec v)$$
et $0$ si l'un des vecteurs est nul. Dans un repère **orthonormé** :
$$\vec u\cdot\vec v=xx'+yy'+zz'\qquad\|\vec u\|=\sqrt{x^2+y^2+z^2}$$
:::

:::prop Règles
- $\vec u\perp\vec v\iff\vec u\cdot\vec v=0$
- $\vec u\cdot\vec v=\vec v\cdot\vec u$ et $\vec u\cdot(a\vec v+b\vec w)=a\,\vec u\cdot\vec v+b\,\vec u\cdot\vec w$
- $\|\vec u+\vec v\|^2=\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2$
- Polarisation : $\vec u\cdot\vec v=\dfrac12\left(\|\vec u+\vec v\|^2-\|\vec u\|^2-\|\vec v\|^2\right)$
:::

:::prop Distance
$AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2+(z_B-z_A)^2}$ : c'est Pythagore, utilisé deux fois.
:::

:::methode Trouver un angle
On calcule $\vec u\cdot\vec v$ avec les coordonnées, puis les normes :
$$\cos(\vec u,\vec v)=\dfrac{\vec u\cdot\vec v}{\|\vec u\|\,\|\vec v\|}$$
:::

:::exemple Dans un cube de côté 1
Angle entre la grande diagonale $\overrightarrow{AG}(1;1;1)$ et l'arête $\overrightarrow{AB}(1;0;0)$ : $\cos=\dfrac1{\sqrt3}$, soit environ $54{,}7°$. Ce n'est pas 45° !
:::
%% abs(acos(1/sqrt(3))*180/PI-54.7)<0.05

@@ pieges

- **Le repère doit être orthonormé** pour utiliser les coordonnées.
- **Le résultat est un nombre**, pas un vecteur.
- **Droites orthogonales** : dans l'espace, elles peuvent être orthogonales **sans se couper**. « Perpendiculaires » veut dire orthogonales **et** sécantes.
- **Un produit scalaire négatif** signifie un angle obtus, pas une erreur.
- **Même origine** : pour l'angle $\widehat{BAC}$, on prend $\overrightarrow{AB}$ et $\overrightarrow{AC}$.

@@ 1 Calculs

$\vec u(2;-1;3)$, $\vec v(1;5;1)$, $\vec w(4;0;-1)$.

1. Calcule $\vec u\cdot\vec v$ et $\vec u\cdot\vec w$.
2. Quels vecteurs sont orthogonaux ?
3. Calcule $\|\vec u\|$.

==

1. $2-5+3=$ **0** ; $8+0-3=$ **5**.
2. $\vec u$ et $\vec v$.
3. $\sqrt{4+1+9}=$ $\sqrt{14}$.

@@ 2 Un triangle dans l'espace

$A(1;0;2)$, $B(3;1;0)$, $C(2;2;4)$.

1. Calcule $\overrightarrow{AB}\cdot\overrightarrow{AC}$, $AB$ et $AC$.
2. Quelle est la nature du triangle ? Son aire ?

==

1. $\overrightarrow{AB}(2;1;-2)$, $\overrightarrow{AC}(1;2;2)$ : $2+2-4=$ **0**. $AB=3$, $AC=3$.
2. Rectangle et isocèle en $A$. Aire : $\dfrac{3\times3}2=$ **4,5**.

@@ 2 La molécule de méthane

Le carbone est au centre d'un cube, les quatre hydrogènes sur des sommets. On prend le centre $O(0;0;0)$, $H_1(1;1;1)$ et $H_2(1;-1;-1)$.

1. Calcule $\overrightarrow{OH_1}\cdot\overrightarrow{OH_2}$ et les deux normes.
2. Trouve l'angle entre deux liaisons, au dixième de degré.
3. Les deux autres hydrogènes sont $H_3(-1;1;-1)$ et $H_4(-1;-1;1)$. Vérifie que $\overrightarrow{OH_1}+\overrightarrow{OH_2}+\overrightarrow{OH_3}+\overrightarrow{OH_4}=\vec0$. Que dit cette égalité sur la forme de la molécule ?

==

1. $1-1-1=$ **−1**. Les normes valent $\sqrt3$.
2. $\cos=-\dfrac13$ : angle $\approx$ **109,5°**.
3. Chaque coordonnée a une somme nulle : par exemple $1+1-1-1=0$. La molécule est **parfaitement équilibrée** autour du carbone : c'est pourquoi le méthane est apolaire.
%% abs(acos(-1/3)*180/PI-109.47)<0.01

@@ retenir

Repère orthonormé : $\vec u\cdot\vec v=xx'+yy'+zz'$.
Orthogonaux : produit scalaire nul.
Angle : $\cos=\dfrac{\vec u\cdot\vec v}{\|\vec u\|\|\vec v\|}$.

# 47 | Vecteur normal et orthogonalité

> Prouver qu'une droite est perpendiculaire à un plan.

Un poteau est bien vertical s'il est perpendiculaire à **toutes** les droites du sol. Faut-il toutes les tester ? Non : deux suffisent.

:::prop Droite orthogonale à un plan
Une droite est orthogonale à un plan dès qu'elle est orthogonale à **deux droites sécantes** de ce plan. Elle est alors orthogonale à **toutes** les droites du plan.
:::

:::def Vecteur normal
Un vecteur $\vec n\neq\vec0$ est **normal** au plan $P$ s'il est orthogonal à tous les vecteurs de $P$. Il suffit de le vérifier sur **deux vecteurs non colinéaires** de $P$.
:::

:::prop Le plan par un point et un vecteur normal
Le plan passant par $A$ de vecteur normal $\vec n$ est l'ensemble des points $M$ tels que $\overrightarrow{AM}\cdot\vec n=0$.
:::

:::prop Traduire avec les vecteurs normaux
| Situation | Condition |
|---|---|
| Droite ($\vec u$) $\perp$ plan ($\vec n$) | $\vec u$ et $\vec n$ colinéaires |
| Droite ($\vec u$) $\parallel$ plan ($\vec n$) | $\vec u\cdot\vec n=0$ |
| Plans parallèles | $\vec n$ et $\vec n'$ colinéaires |
| Plans perpendiculaires | $\vec n\cdot\vec n'=0$ |
:::

:::methode Trouver un vecteur normal
On cherche $\vec n(a;b;c)$ avec $\vec n\cdot\vec u=0$ et $\vec n\cdot\vec v=0$. Deux équations, trois inconnues : on **choisit** une valeur simple pour l'une et on trouve les autres.
:::

:::exemple $\vec u(1;0;-1)$, $\vec v(0;1;2)$
$a-c=0$ et $b+2c=0$. On choisit $c=1$ : $a=1$, $b=-2$. $\vec n(1;-2;1)$ convient.
:::

@@ pieges

- **Une seule droite ne suffit pas.** Un poteau penché peut être orthogonal à une droite du sol.
- **Deux droites parallèles ne suffisent pas** non plus : il faut qu'elles soient sécantes.
- **Droite et plan : c'est « l'inverse ».** $\vec u\cdot\vec n=0$ veut dire **parallèle**, pas perpendiculaire.
- **Un vecteur normal n'est pas unique** : $(2;-4;2)$ convient aussi.
- **Deux plans perpendiculaires** ne veut pas dire que toutes leurs droites sont orthogonales.

@@ 1 Vérifier

$A(0;0;1)$, $B(1;0;2)$, $C(0;2;0)$ et $\vec n(2;-1;-2)$.

1. Calcule $\overrightarrow{AB}$ et $\overrightarrow{AC}$.
2. Montre que $\vec n$ est normal au plan $(ABC)$.

==

1. $\overrightarrow{AB}(1;0;1)$, $\overrightarrow{AC}(0;2;-1)$ : non colinéaires.
2. $\vec n\cdot\overrightarrow{AB}=2-2=0$ et $\vec n\cdot\overrightarrow{AC}=-2+2=0$ : normal au plan.

@@ 2 La grande diagonale du cube

Cube $ABCDEFGH$ de côté 1, repère $(A\,;\overrightarrow{AB},\overrightarrow{AD},\overrightarrow{AE})$. Donc $B(1;0;0)$, $D(0;1;0)$, $E(0;0;1)$, $G(1;1;1)$.

1. Montre que $(AG)$ est orthogonale au plan $(BDE)$.
2. Quelle est la nature du triangle $BDE$ ?

==

1. $\overrightarrow{AG}(1;1;1)$, $\overrightarrow{BD}(-1;1;0)$, $\overrightarrow{BE}(-1;0;1)$. Les deux produits scalaires sont nuls, et $\overrightarrow{BD}$, $\overrightarrow{BE}$ ne sont pas colinéaires : $(AG)\perp(BDE)$.
2. Trois diagonales de faces : $BD=BE=DE=\sqrt2$. Il est **équilatéral**.

@@ 2 Construire un vecteur normal

$A(1;1;0)$, $B(2;0;1)$, $C(0;3;2)$.

1. Trouve un vecteur normal au plan $(ABC)$.
2. La droite de vecteur directeur $\vec d(1;2;-1)$ est-elle parallèle à ce plan ? orthogonale ?
3. Le plan de vecteur normal $\vec m(1;1;-2)$ est-il perpendiculaire à $(ABC)$ ?

==

1. $\overrightarrow{AB}(1;-1;1)$, $\overrightarrow{AC}(-1;2;2)$. $a-b+c=0$ et $-a+2b+2c=0$. La somme donne $b+3c=0$. Avec $c=-1$ : $b=3$, $a=4$. $\vec n(4;3;-1)$.
2. $\vec d\cdot\vec n=4+6+1=11\neq0$ : pas parallèle. Coordonnées non proportionnelles : pas orthogonale. Elle est **sécante**.
3. $\vec m\cdot\vec n=4+3+2=9\neq0$ : **non**.
%% 4-3-1===0 && -4+6-2===0

@@ retenir

Droite $\perp$ plan : orthogonale à **deux droites sécantes** du plan.
$\vec n$ normal : $\vec n\cdot\vec u=\vec n\cdot\vec v=0$, avec $\vec u$, $\vec v$ non colinéaires.
$\vec u\cdot\vec n=0$ : la droite est **parallèle** au plan.

# 48 | Représentation paramétrique d'une droite

> Décrire une droite de l'espace avec un paramètre.

Un drone part de $A$ et vole en ligne droite. À l'instant $t$, il est au point $A+t\vec u$. Le paramètre joue le rôle du temps.

:::prop Représentation paramétrique
La droite passant par $A(x_A;y_A;z_A)$, de vecteur directeur $\vec u(a;b;c)$, est l'ensemble des points $M(x;y;z)$ tels que
$$\begin{cases}x=x_A+at\\y=y_A+bt\\z=z_A+ct\end{cases}\qquad t\in\mathbb R$$
:::

**Pourquoi ?** $M$ est sur la droite quand $\overrightarrow{AM}=t\vec u$. On écrit cette égalité pour chaque coordonnée.

:::exemple Lire une représentation
$\begin{cases}x=2+3t\\y=-t\\z=5\end{cases}$ : la droite passe par $(2;0;5)$ et a pour vecteur directeur $(3;-1;0)$.
:::

:::methode Le point est-il sur la droite ?
On remplace $x,y,z$ par les coordonnées et on cherche $t$. Il faut le **même** $t$ dans les trois équations.
:::

:::methode Position de deux droites
1. Vecteurs directeurs colinéaires ? Si oui, parallèles (ou confondues).
2. Sinon, on cherche un point commun, avec **deux lettres différentes** $t$ et $s$.
3. Une solution : sécantes. Aucune : **non coplanaires**.
:::

@@ pieges

- **Utiliser $t$ pour les deux droites.** Deux drones peuvent passer au même point à des instants différents : il faut $t$ et $s$.
- **Confondre point et vecteur** : les nombres seuls donnent le point, les coefficients de $t$ donnent le vecteur.
- **Un coefficient absent vaut 0** : « $z=5$ » veut dire $z=5+0t$.
- **Une même droite a une infinité de représentations.** Deux écritures différentes ne prouvent pas que les droites sont différentes.
- **Trois équations** : on n'en oublie aucune.

@@ 1 Écrire et tester

$A(1;-2;3)$, $B(4;0;2)$.

1. Donne une représentation paramétrique de $(AB)$.
2. $C(7;2;1)$ est-il sur $(AB)$ ? Et $D(-2;-4;5)$ ?

==

1. $\overrightarrow{AB}(3;2;-1)$ : $x=1+3t$, $y=-2+2t$, $z=3-t$.
2. $C$ : $t=2$ partout. **Oui**. $D$ : $x$ donne $t=-1$, $y$ donne $t=-1$, $z$ donne $t=-2$. **Non**.

@@ 2 Se croisent-elles ?

$d_1$ : $x=1+t$, $y=2t$, $z=3-t$. $d_2$ : $x=4-s$, $y=1+s$, $z=s$.

1. Sont-elles parallèles ?
2. Ont-elles un point commun ?

==

1. $(1;2;-1)$ et $(-1;1;1)$ ne sont pas proportionnels : **non**.
2. $1+t=4-s$, $2t=1+s$, $3-t=s$. La première donne $s=3-t$, comme la troisième. La deuxième : $2t=4-t$, $t=\dfrac43$, $s=\dfrac53$. Point commun : $\left(\dfrac73\,;\dfrac83\,;\dfrac53\right)$. Elles sont **sécantes**.
%% abs(1+4/3-(4-5/3))<1e-9 && abs(8/3-(1+5/3))<1e-9 && abs(3-4/3-5/3)<1e-9

@@ 2 Deux drones

À l'instant $t$ (en secondes), le drone 1 est en $(2t\,;10\,;20+t)$ et le drone 2 en $(40\,;50-2t\,;60-2t)$, en mètres.

1. Leurs trajectoires se coupent-elles ? *Aide : utilise $t$ et $s$.*
2. Vont-ils se heurter ?
3. À quelle distance sont-ils l'un de l'autre à $t=20$ s ?

==

1. $2t=40$ : $t=20$. $10=50-2s$ : $s=20$. $20+t=40$ et $60-2s=20$ : différents. **Non**, elles ne se coupent pas.
2. **Non**, puisqu'il n'y a aucun point commun.
3. Drone 1 : $(40;10;40)$. Drone 2 : $(40;10;20)$. Ils sont l'un au-dessus de l'autre, à **20 m**.

@@ retenir

Point $A$ et vecteur $\vec u$ : $x=x_A+at$, $y=y_A+bt$, $z=z_A+ct$.
Un point est sur la droite si le même $t$ convient aux trois lignes.
Intersection de deux droites : deux paramètres différents.

# 49 | Équation cartésienne d'un plan

> Écrire l'équation d'un plan et lire un vecteur normal.

:::prop Équation d'un plan
Dans un repère orthonormé, un plan de vecteur normal $\vec n(a;b;c)$ a une équation de la forme
$$ax+by+cz+d=0$$
Réciproquement, si $a,b,c$ ne sont pas tous nuls, cette équation est celle d'un plan de vecteur normal $\vec n(a;b;c)$.
:::

:::info Démonstration (à connaître)
$M(x;y;z)$ est dans le plan passant par $A$, normal à $\vec n$, si et seulement si $\overrightarrow{AM}\cdot\vec n=0$, soit
$$a(x-x_A)+b(y-y_A)+c(z-z_A)=0$$
On développe : $ax+by+cz+d=0$ avec $d=-(ax_A+by_A+cz_A)$.
:::

:::methode Écrire l'équation
1. Vecteur normal : il donne $a$, $b$, $c$.
2. Remplacer $x,y,z$ par les coordonnées d'un point du plan pour trouver $d$.
:::

:::exemple Par $A(1;2;-1)$, normal à $\vec n(3;-1;2)$
$3x-y+2z+d=0$. Avec $A$ : $3-2-2+d=0$, $d=1$. Plan : $3x-y+2z+1=0$.
:::

:::prop Intersection droite et plan
On remplace $x$, $y$, $z$ par leurs expressions en $t$ dans l'équation du plan. On obtient une équation en $t$ : une solution (sécants), aucune (parallèles), ou toujours vraie (droite incluse dans le plan).
:::

:::exemple
Plan $x+y+z-6=0$ et droite $x=t$, $y=1+t$, $z=2t-3$. $t+1+t+2t-3-6=0$ : $4t=8$, $t=2$. Point $(2;3;1)$.
:::
%% 2+3+1===6

@@ pieges

- **$ax+by+cz+d=0$ est un plan, pas une droite.** Même $x+y=1$, dans l'espace, est un plan (vertical).
- **Oublier un coefficient nul** : $2x-z+3=0$ a pour vecteur normal $(2;0;-1)$.
- **Vérifier avec un autre point** du plan : c'est rapide.
- **Des équations proportionnelles** désignent le même plan : $x+y+z-1=0$ et $2x+2y+2z-2=0$.
- **$d$ n'est pas la distance à l'origine.**

@@ 1 Lire et écrire

1. Donne un vecteur normal du plan $4x-3z+7=0$.
2. $A(2;1;5)$ est-il dans ce plan ?
3. Écris l'équation du plan passant par $B(0;1;2)$, normal à $\vec n(1;4;-2)$.

==

1. $(4;0;-3)$.
2. $8-15+7=0$ : **oui**.
3. $x+4y-2z+d=0$, $4-4+d=0$ : $x+4y-2z=0$.

@@ 2 Un plan par trois points

$A(1;0;0)$, $B(0;2;0)$, $C(0;0;3)$.

1. Vérifie que $\vec n(6;3;2)$ est normal au plan $(ABC)$.
2. Donne une équation du plan.
3. Où la droite $x=t$, $y=t$, $z=t$ coupe-t-elle ce plan ?

==

1. $\overrightarrow{AB}(-1;2;0)$ : $-6+6=0$. $\overrightarrow{AC}(-1;0;3)$ : $-6+6=0$. Normal.
2. $6x+3y+2z+d=0$, avec $A$ : $d=-6$. $6x+3y+2z-6=0$.
3. $11t=6$ : $t=\dfrac6{11}$. Point $\left(\dfrac6{11};\dfrac6{11};\dfrac6{11}\right)$.

@@ 2 Le rayon de soleil

Un toit est dans le plan $x+2y+2z-12=0$. Un rayon passe par $S(1;0;10)$ et a pour vecteur directeur $\vec u(0;1;-3)$. Le sol est le plan $z=0$ (en mètres).

1. Donne une représentation paramétrique du rayon.
2. En quel point touche-t-il le toit ?
3. Si le toit n'était pas là, où toucherait-il le sol ?

==

1. $x=1$, $y=t$, $z=10-3t$.
2. $1+2t+20-6t-12=0$ : $4t=9$, $t=2{,}25$. Point $(1\,;2{,}25\,;3{,}25)$.
3. $10-3t=0$, $t=\dfrac{10}3$ : $\left(1\,;\dfrac{10}3\,;0\right)$.
%% 1+4.5+6.5-12===0

@@ retenir

$ax+by+cz+d=0$ : plan de vecteur normal $(a;b;c)$.
On trouve $d$ avec un point du plan.
Droite et plan : on remplace $x,y,z$ par leurs expressions en $t$.

# 50 | Projeté orthogonal et distances

> Trouver le point le plus proche d'un plan ou d'une droite.

Quel est le chemin le plus court de ta tête au plafond ? La verticale. C'est vrai pour tous les plans.

:::def Projeté orthogonal sur un plan
Le projeté orthogonal de $M$ sur le plan $P$ est le point $H$ de $P$ tel que $(MH)$ soit orthogonale à $P$.
:::

:::prop $H$ est le point de $P$ le plus proche de $M$
**Démonstration (à connaître).** Soit $N$ un point de $P$ différent de $H$. $(MH)$ est orthogonale à toutes les droites de $P$, donc à $(HN)$. Le triangle $MHN$ est rectangle en $H$. Pythagore : $MN^2=MH^2+HN^2>MH^2$. Donc $MN>MH$.
:::

La **distance** de $M$ à $P$ est donc $MH$.

:::methode Projeté sur un plan
1. Écrire la droite passant par $M$, dirigée par le vecteur **normal** $\vec n$.
2. Trouver son intersection avec le plan : c'est $H$.
3. Calculer $MH$.
:::

:::methode Projeté sur une droite
1. Un point $H$ de la droite s'écrit avec $t$.
2. On impose $\overrightarrow{MH}\cdot\vec u=0$ : une équation en $t$.
3. On trouve $H$, puis $MH$.
:::

:::exemple $M(3;4;5)$ et $P$ : $x+2y+2z-3=0$
Droite : $x=3+t$, $y=4+2t$, $z=5+2t$. On remplace : $3+t+8+4t+10+4t-3=0$, $9t=-18$, $t=-2$. $H(1;0;1)$. $MH=\sqrt{4+16+16}=6$.
:::
%% 1+0+2-3===0 && sqrt(4+16+16)===6

@@ pieges

- **La droite est dirigée par $\vec n$**, pas par un vecteur du plan.
- **Sur une droite**, on n'utilise pas de vecteur normal (il y en a une infinité) : on écrit $\overrightarrow{MH}\cdot\vec u=0$.
- **Vérifier que $H$ est dans le plan.**
- **La distance n'est pas une différence de coordonnées**, sauf si le plan est parallèle à un plan du repère.
- **Si $M$ est dans le plan**, $H=M$ et la distance est nulle.

@@ 1 Projeter simplement

$M(2;-3;7)$.

1. Donne son projeté orthogonal sur le plan $z=0$, et la distance.
2. Même question avec le plan $x=5$.

==

1. $(2;-3;0)$, distance **7**.
2. $(5;-3;7)$, distance **3**.

@@ 2 Sur un plan quelconque

$P$ : $2x-y+2z-1=0$ et $M(4;1;6)$.

1. Donne la droite orthogonale à $P$ passant par $M$.
2. Trouve le projeté $H$.
3. Calcule la distance de $M$ à $P$.

==

1. $x=4+2t$, $y=1-t$, $z=6+2t$.
2. $8+4t-1+t+12+4t-1=0$ : $9t=-18$, $t=-2$. $H(0;3;2)$.
3. $\overrightarrow{MH}(-4;2;-4)$ : $\sqrt{16+4+16}=$ **6**.
%% 0-3+4-1===0

@@ 2 Le câble et l'avion

Un câble rectiligne passe par $A(0;0;1)$, de vecteur directeur $\vec u(1;2;2)$. Un oiseau est en $M(5;4;1)$ (en mètres).

1. Exprime les coordonnées d'un point $H$ du câble avec $t$.
2. Trouve $t$ pour que $\overrightarrow{MH}\cdot\vec u=0$.
3. À quelle distance du câble se trouve l'oiseau ?

==

1. $H(t\,;2t\,;1+2t)$.
2. $\overrightarrow{MH}(t-5\,;2t-4\,;2t)$. $t-5+4t-8+4t=0$ : $9t=13$, $t=\dfrac{13}9$.
3. $\overrightarrow{MH}\left(-\dfrac{32}9\,;-\dfrac{10}9\,;\dfrac{26}9\right)$. $MH=\dfrac{\sqrt{1024+100+676}}9=\dfrac{\sqrt{1800}}9\approx$ **4,7 m**.
%% abs(sqrt(1800)/9-4.714)<0.001

@@ retenir

Le projeté orthogonal est le point **le plus proche** (preuve : Pythagore).
Plan : on suit la droite dirigée par $\vec n$.
Droite : on impose $\overrightarrow{MH}\cdot\vec u=0$.

# 51 | Bilan de géométrie dans l'espace

> Choisir la bonne méthode et mener un problème complet.

:::methode Le tableau de bord
| Question | Méthode |
|---|---|
| Points alignés ? | vecteurs colinéaires |
| Points coplanaires ? | $\vec w=a\vec u+b\vec v$, ou équation du plan |
| Droite $\perp$ plan ? | $\vec u$ colinéaire à $\vec n$ |
| Droite $\parallel$ plan ? | $\vec u\cdot\vec n=0$ |
| Droites sécantes ? | système avec $t$ et $s$ |
| Droite $\cap$ plan ? | remplacer dans l'équation |
| Distance à un plan ? | projeté orthogonal |
| Angle ? | produit scalaire |
:::

:::prop Volume d'un tétraèdre
$V=\dfrac13\times\text{aire de la base}\times\text{hauteur}$. La hauteur est la distance du sommet au plan de la base.
:::

:::info Deux plans sécants
$x+y+z-3=0$ et $x-y+1=0$. On choisit $y=t$ : $x=t-1$, puis $z=3-x-y=4-2t$. On obtient la représentation paramétrique de la **droite** d'intersection, dirigée par $(1;1;-2)$.
:::

:::info Un plan qui coupe en deux
L'ensemble des points à égale distance de $A$ et $B$ est le **plan médiateur** de $[AB]$ : il passe par le milieu et a pour vecteur normal $\overrightarrow{AB}$.
:::

@@ pieges

- **Se lancer sans plan.** Écris d'abord : « je cherche…, je connais… ».
- **Mélanger les deux types d'équations** : paramétrique pour une droite, cartésienne pour un plan.
- **Oublier de vérifier** qu'un point trouvé convient aux deux objets.
- **Prendre n'importe quelle hauteur** pour un volume : elle est orthogonale à la base.
- **Confondre l'énoncé et la figure** : on ne prouve rien en regardant le dessin.

@@ 1 Quiz rapide

1. Les plans $x+2y-z=0$ et $2x+4y-2z+5=0$ sont-ils parallèles ?
2. Les plans $x+2y-z=0$ et $3x-y+z=1$ sont-ils perpendiculaires ?
3. La droite dirigée par $(1;0;1)$ est-elle parallèle au plan $x+2y-z=0$ ?

==

1. Normaux $(1;2;-1)$ et $(2;4;-2)$, colinéaires : **oui**, et distincts.
2. $3-2-1=0$ : **oui**.
3. $1+0-1=0$ : **oui**.

@@ 2 Problème de type bac

$A(2;0;0)$, $B(0;2;0)$, $C(0;0;1)$ et $D(3;3;5)$.

1. Montre que $\vec n(1;1;2)$ est normal au plan $(ABC)$, et donne son équation.
2. Trouve le projeté orthogonal $H$ de $D$ sur ce plan.
3. L'aire du triangle $ABC$ est $\sqrt6$. Calcule le volume du tétraèdre $ABCD$.

==

1. $\overrightarrow{AB}(-2;2;0)$, $\overrightarrow{AC}(-2;0;1)$ : $-2+2=0$ et $-2+2=0$. Équation : $x+y+2z-2=0$.
2. $x=3+t$, $y=3+t$, $z=5+2t$ : $3+t+3+t+10+4t-2=0$, $6t=-14$, $t=-\dfrac73$. $H\left(\dfrac23;\dfrac23;\dfrac13\right)$.
3. $DH=\dfrac73\|\vec n\|=\dfrac{7\sqrt6}3$. $V=\dfrac13\times\sqrt6\times\dfrac{7\sqrt6}3=\dfrac{42}9\approx$ **4,67**.
%% abs(2/3+2/3+2/3-2)<1e-9 && abs(42/9-4.667)<0.001

@@ 2 Le plan médiateur

$A(1;2;3)$ et $B(3;4;1)$.

1. Trouve le milieu $I$ de $[AB]$, puis une équation du plan médiateur.
2. Le point $K(0;0;-1)$ est-il à égale distance de $A$ et de $B$ ? Vérifie de deux façons.
3. À quoi peut servir un plan médiateur en pratique ?

==

1. $I(2;3;2)$, $\overrightarrow{AB}(2;2;-2)$, donc $\vec n(1;1;-1)$. $x+y-z+d=0$ avec $I$ : $d=-3$. $x+y-z-3=0$.
2. Équation : $0+0+1-3=-2\neq0$ : **non**. Distances : $KA=\sqrt{1+4+16}=\sqrt{21}$ et $KB=\sqrt{9+16+4}=\sqrt{29}$ : différentes.
3. Par exemple, séparer les zones de deux antennes : chaque téléphone se connecte à la plus **proche**.

@@ retenir

Droite : représentation paramétrique. Plan : équation cartésienne.
Le vecteur normal répond à presque toutes les questions sur un plan.
On écrit son plan avant de calculer.
