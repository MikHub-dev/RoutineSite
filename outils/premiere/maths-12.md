# 47 | Le produit scalaire : multiplier deux vecteurs

> Calculer un produit scalaire avec une projection ou avec un angle.

Tirer une valise avec une laisse inclinée : seule une partie de ta force la fait avancer, celle qui est dans la direction du mouvement. Le **produit scalaire** mesure exactement cela.

:::def Avec l'angle
Pour deux vecteurs non nuls :
$$\vec u\cdot\vec v=\|\vec u\|\times\|\vec v\|\times\cos(\vec u,\vec v)$$
Si l'un des vecteurs est nul, $\vec u\cdot\vec v=0$. Le résultat est un **nombre**, pas un vecteur.
:::

$\|\vec u\|$ se lit « norme de $\vec u$ » : c'est sa longueur.

:::prop Avec la projection
$H$ est le projeté orthogonal de $C$ sur la droite $(AB)$ : le pied de la perpendiculaire.
- Si $H$ est du même côté que $B$ par rapport à $A$ : $\overrightarrow{AB}\cdot\overrightarrow{AC}=AB\times AH$.
- S'il est de l'autre côté : $\overrightarrow{AB}\cdot\overrightarrow{AC}=-AB\times AH$.
:::

```svg
<svg viewBox="0 0 330 150" style="width:100%;max-width:400px" role="img" aria-label="Triangle ABC avec H, projeté orthogonal de C sur la droite AB"><path d="M30 120h270" stroke="#8cb4ff" stroke-width="2.5"/><path d="M30 120L180 30" stroke="#8cb4ff" stroke-width="2.5"/><path d="M180 30v90" stroke="#f0b84f" stroke-width="2" stroke-dasharray="6 4"/><path d="M168 120v-12h12" stroke="#f0b84f" fill="none" stroke-width="1.8"/><path d="M30 120h150" stroke="#7dd3a0" stroke-width="5" opacity=".7"/><g fill="#e8eaf2" font-size="16"><text x="14" y="125">A</text><text x="305" y="125">B</text><text x="184" y="26">C</text><text x="176" y="140">H</text></g></svg>
```

Le signe renseigne sur l'angle : positif pour un angle aigu, **nul pour un angle droit**, négatif pour un angle obtus.

:::exemple Un triangle
$AB=6$, $AC=5$ et $\widehat{BAC}=60°$. $\overrightarrow{AB}\cdot\overrightarrow{AC}=6\times5\times\cos60°=15$.
:::

:::prop Deux cas à connaître
- $\vec u\cdot\vec u=\|\vec u\|^2$ : c'est le carré scalaire.
- $\vec u\perp\vec v$ équivaut à $\vec u\cdot\vec v=0$.
:::

@@ pieges

- **Un nombre, pas un vecteur.** On n'écrit jamais « $\vec u\cdot\vec v=\vec w$ ».
- **Les deux vecteurs doivent partir du même point** pour lire l'angle. $\overrightarrow{AB}\cdot\overrightarrow{BC}$ n'utilise pas l'angle $\widehat{ABC}$, mais son supplémentaire.
- **Le signe moins** quand la projection tombe de l'autre côté.
- **$\vec u\cdot\vec v=0$ ne veut pas dire qu'un vecteur est nul.** Ils peuvent être perpendiculaires.

@@ 1 Calculs directs

1. $\|\vec u\|=4$, $\|\vec v\|=7$, angle de 60°.
2. $\|\vec u\|=3$, $\|\vec v\|=2$, angle de 135°.
3. $ABCD$ est un carré de côté 5. Calcule $\overrightarrow{AB}\cdot\overrightarrow{AD}$ et $\overrightarrow{AB}\cdot\overrightarrow{AC}$.

==

1. $4\times7\times\dfrac12=$ **14**.
2. $6\times\left(-\dfrac{\sqrt2}2\right)=$ $-3\sqrt2$.
3. $\overrightarrow{AB}\cdot\overrightarrow{AD}=$ **0** (angle droit). $C$ se projette en $B$ : $\overrightarrow{AB}\cdot\overrightarrow{AC}=5\times5=$ **25**.

@@ 2 Dans un rectangle

$ABCD$ est un rectangle, $AB=8$ et $AD=6$. $I$ est le milieu de $[AB]$.

1. Calcule $\overrightarrow{AB}\cdot\overrightarrow{AI}$ et $\overrightarrow{AB}\cdot\overrightarrow{DC}$.
2. Calcule $\overrightarrow{IB}\cdot\overrightarrow{ID}$.
3. Calcule $ID$, puis une mesure de l'angle $\widehat{BID}$, au degré près.

==

1. $8\times4=$ **32**. $\overrightarrow{DC}=\overrightarrow{AB}$ : **64**.
2. $D$ se projette en $A$ sur $(IB)$, de l'autre côté de $I$ : $-4\times4=$ **−16**.
3. $ID=\sqrt{4^2+6^2}=\sqrt{52}$. $\cos\widehat{BID}=\dfrac{-16}{4\sqrt{52}}\approx-0{,}555$ : environ **124°**.
%% abs(Math.acos(-4/Math.sqrt(52))*180/Math.PI-123.69)<0.01

@@ 2 La valise

En physique, le travail d'une force constante $\vec F$ sur un déplacement $\overrightarrow{AB}$ est $W=\vec F\cdot\overrightarrow{AB}$, en joules. Tu tires une valise sur 50 m, avec une force de 40 N inclinée de 30° par rapport au sol.

1. Calcule le travail de ta force.
2. Pour quel angle serait-il maximal ? Nul ?
3. Quel est le signe du travail des frottements, qui s'opposent au mouvement ?

==

1. $W=40\times50\times\cos30°\approx$ **1 732 J**.
2. Maximal pour **0°** : 2 000 J. Nul pour **90°** : une force verticale ne fait pas avancer.
3. L'angle est de 180° et $\cos180°=-1$ : travail **négatif**.
%% round(2000*cos(Math.PI/6))===1732

@@ retenir

$\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos(\vec u,\vec v)$ : c'est un nombre.
Avec la projection : $\pm AB\times AH$.
Orthogonaux équivaut à produit scalaire nul.

# 48 | Le produit scalaire avec les coordonnées

> Calculer avec les coordonnées et prouver que deux droites sont perpendiculaires.

:::prop Formule analytique
Dans un repère **orthonormé**, si $\vec u(x\,;y)$ et $\vec v(x'\,;y')$ :
$$\vec u\cdot\vec v=xx'+yy'\qquad\|\vec u\|=\sqrt{x^2+y^2}$$
:::

:::exemple En une ligne
$\vec u(3\,;-2)$ et $\vec v(4\,;6)$ : $\vec u\cdot\vec v=12-12=0$. Ils sont **orthogonaux**.
:::

:::prop Règles de calcul
- $\vec u\cdot\vec v=\vec v\cdot\vec u$
- $\vec u\cdot(\vec v+\vec w)=\vec u\cdot\vec v+\vec u\cdot\vec w$
- $(k\vec u)\cdot\vec v=k(\vec u\cdot\vec v)$
:::

On développe donc comme avec des nombres.

:::methode Calculer un angle
On calcule le produit scalaire de deux façons :
$$\cos\widehat{BAC}=\dfrac{\overrightarrow{AB}\cdot\overrightarrow{AC}}{AB\times AC}$$
Les coordonnées donnent le numérateur, les normes donnent le dénominateur.
:::

:::exemple Avec $A(1\,;1)$, $B(5\,;2)$, $C(3\,;5)$
$\overrightarrow{AB}(4\,;1)$ et $\overrightarrow{AC}(2\,;4)$. Produit scalaire : $8+4=12$. $AB=\sqrt{17}$, $AC=\sqrt{20}$. $\cos\widehat{BAC}=\dfrac{12}{\sqrt{340}}\approx0{,}651$ : environ 49°.
:::
%% abs(Math.acos(12/Math.sqrt(340))*180/Math.PI-49.4)<0.1

@@ pieges

- **Le repère doit être orthonormé.** Sinon, la formule est fausse.
- **$xx'+yy'$, pas $xy'-x'y$.** Le deuxième est le déterminant : il teste si les vecteurs sont **colinéaires**.
- **On ne simplifie pas par un vecteur.** $\vec u\cdot\vec v=\vec u\cdot\vec w$ n'entraîne pas $\vec v=\vec w$.
- **Attention aux signes** : $\overrightarrow{AB}(x_B-x_A\,;y_B-y_A)$, arrivée moins départ.

@@ 1 Appliquer

1. $\vec u(2\,;5)$ et $\vec v(-3\,;4)$ : calcule $\vec u\cdot\vec v$.
2. $\vec u(6\,;-9)$ et $\vec v(3\,;2)$ sont-ils orthogonaux ?
3. Trouve $m$ pour que $\vec u(m\,;4)$ et $\vec v(2\,;-3)$ soient orthogonaux.

==

1. $-6+20=$ **14**.
2. $18-18=0$ : **oui**.
3. $2m-12=0$ : $m=$ **6**.

@@ 2 Nature d'un triangle

$A(-1\,;2)$, $B(3\,;4)$ et $C(1\,;-2)$.

1. Calcule $\overrightarrow{AB}\cdot\overrightarrow{AC}$. Conclus.
2. Calcule $AB$ et $AC$. Précise la nature du triangle.
3. Trouve $D$ pour que $ABDC$ soit un carré.

==

1. $\overrightarrow{AB}(4\,;2)$, $\overrightarrow{AC}(2\,;-4)$ : $8-8=0$. **Rectangle en A**.
2. $AB=\sqrt{20}$ et $AC=\sqrt{20}$ : **rectangle isocèle** en $A$.
3. $\overrightarrow{CD}=\overrightarrow{AB}$ : $D(1+4\,;-2+2)=(5\,;0)$.

@@ 2 Avec les règles de calcul

$\|\vec u\|=3$, $\|\vec v\|=2$ et $\vec u\cdot\vec v=-4$.

1. Calcule $\vec u\cdot(\vec u+2\vec v)$.
2. Calcule $(\vec u+\vec v)\cdot(\vec u-\vec v)$.
3. Trouve le réel $k$ pour que $\vec u+k\vec v$ soit orthogonal à $\vec v$.

==

1. $\|\vec u\|^2+2\vec u\cdot\vec v=9-8=$ **1**.
2. $\|\vec u\|^2-\|\vec v\|^2=9-4=$ **5**.
3. $\vec u\cdot\vec v+k\|\vec v\|^2=-4+4k=0$ : $k=$ **1**.

@@ retenir

Repère orthonormé : $\vec u\cdot\vec v=xx'+yy'$.
Orthogonaux : $xx'+yy'=0$. Colinéaires : $xy'-x'y=0$.
Pour un angle : diviser le produit scalaire par le produit des normes.

# 49 | Al-Kashi : Pythagore pour tous les triangles

> Calculer une longueur ou un angle dans un triangle quelconque.

Pythagore ne marche que dans un triangle rectangle. Al-Kashi, savant persan du XVe siècle, donne son nom à la version générale.

:::prop Développer un carré
$\|\vec u+\vec v\|^2=\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2$
$\|\vec u-\vec v\|^2=\|\vec u\|^2-2\,\vec u\cdot\vec v+\|\vec v\|^2$
:::

:::prop Formule d'Al-Kashi
Dans un triangle $ABC$, avec $a=BC$, $b=AC$, $c=AB$ :
$$a^2=b^2+c^2-2bc\cos\widehat A$$
:::

**Démonstration.** $\overrightarrow{BC}=\overrightarrow{AC}-\overrightarrow{AB}$. Donc $BC^2=AC^2-2\overrightarrow{AC}\cdot\overrightarrow{AB}+AB^2$, et $\overrightarrow{AC}\cdot\overrightarrow{AB}=bc\cos\widehat A$.

Si $\widehat A=90°$, le cosinus est nul : on retrouve Pythagore.

:::exemple Trouver un côté
$AB=5$, $AC=8$, $\widehat A=60°$. $BC^2=25+64-2\times5\times8\times\dfrac12=49$. $BC=7$.
:::

:::exemple Trouver un angle
Côtés 5, 6 et 7. L'angle opposé au côté 7 vérifie $49=25+36-60\cos\theta$, donc $\cos\theta=\dfrac{12}{60}=0{,}2$ et $\theta\approx78°$.
:::
%% abs(Math.acos(0.2)*180/Math.PI-78.46)<0.01

@@ pieges

- **Le côté isolé est en face de l'angle utilisé.** $a$ est en face de $\widehat A$.
- **Priorités de calcul.** $25+64-80\cos\theta$ n'est pas $9\cos\theta$.
- **Angle obtus : cosinus négatif**, donc on ajoute. $-2bc\cos\widehat A$ devient positif.
- **Ne pas oublier la racine carrée** à la fin.
- **Mode degré ou radian ?** Vérifie ta calculatrice selon l'énoncé.

@@ 1 Un côté, un angle

1. $AB=3$, $AC=4$, $\widehat A=120°$. Calcule $BC$.
2. Un triangle a pour côtés 4, 5 et 6. Calcule l'angle opposé au côté 6, au degré près.

==

1. $BC^2=9+16-24\times\left(-\dfrac12\right)=37$ : $BC=\sqrt{37}\approx$ **6,08**.
2. $36=16+25-40\cos\theta$ : $\cos\theta=\dfrac5{40}=0{,}125$, $\theta\approx$ **83°**.
%% round(Math.acos(0.125)*180/Math.PI)===83

@@ 2 Mesurer à travers un lac

Deux points $B$ et $C$ sont de part et d'autre d'un lac. D'un point $A$, on mesure $AB=320$ m, $AC=450$ m et $\widehat{BAC}=72°$.

1. Calcule $BC$, au mètre près.
2. Calcule l'angle $\widehat{ABC}$, au degré près.

==

1. $BC^2=320^2+450^2-2\times320\times450\times\cos72°\approx304\,900-88\,997=215\,903$ : $BC\approx$ **465 m**.
2. $AC^2=AB^2+BC^2-2\,AB\times BC\cos\widehat B$ : $\cos\widehat B=\dfrac{102\,400+215\,903-202\,500}{2\times320\times464{,}65}\approx0{,}389$ : environ **67°**.
%% round(Math.sqrt(304900-288000*cos(72*Math.PI/180)))===465 && round(Math.acos((102400+215903-202500)/(640*464.65))*180/Math.PI)===67

@@ 2 L'identité du parallélogramme

$ABCD$ est un parallélogramme. On pose $\vec u=\overrightarrow{AB}$ et $\vec v=\overrightarrow{AD}$.

1. Exprime les diagonales $\overrightarrow{AC}$ et $\overrightarrow{DB}$ avec $\vec u$ et $\vec v$.
2. Montre que $AC^2+BD^2=2(AB^2+AD^2)$.
3. Déduis-en qu'un parallélogramme a des diagonales égales seulement si c'est un rectangle, en calculant $AC^2-BD^2$.

==

1. $\overrightarrow{AC}=\vec u+\vec v$ et $\overrightarrow{DB}=\vec u-\vec v$.
2. On développe et on additionne : les termes $\pm2\vec u\cdot\vec v$ s'annulent, il reste $2\|\vec u\|^2+2\|\vec v\|^2$.
3. $AC^2-BD^2=4\,\vec u\cdot\vec v$. Diagonales égales équivaut à $\vec u\cdot\vec v=0$, donc à un angle droit en $A$ : c'est un **rectangle**.

@@ retenir

$a^2=b^2+c^2-2bc\cos\widehat A$, avec $a$ en face de $\widehat A$.
$\|\vec u+\vec v\|^2=\|\vec u\|^2+2\vec u\cdot\vec v+\|\vec v\|^2$.
Al-Kashi sert à trouver un côté ou un angle dans tout triangle.

# 50 | L'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$

> Relier produit scalaire et cercle, et décomposer un vecteur avec un milieu.

Tu regardes un segment $[AB]$. De quels endroits le vois-tu exactement sous un angle droit ?

:::prop Cercle de diamètre $[AB]$
L'ensemble des points $M$ du plan tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ est le **cercle de diamètre $[AB]$**.
:::

```svg
<svg viewBox="0 0 280 210" style="width:100%;max-width:320px" role="img" aria-label="Cercle de diamètre AB, avec un point M sur le cercle et un angle droit en M"><circle cx="140" cy="110" r="85" fill="none" stroke="#8cb4ff" stroke-width="2.5"/><path d="M55 110h170" stroke="#e8eaf2" stroke-width="2"/><path d="M55 110L182.5 36.4L225 110" fill="none" stroke="#f0b84f" stroke-width="2.5"/><path d="M170 43.6l7.2 12.5l12.5-7.2" fill="none" stroke="#f0b84f" stroke-width="1.8"/><path d="M140 110L182.5 36.4" stroke="#7dd3a0" stroke-width="2" stroke-dasharray="6 4"/><circle cx="140" cy="110" r="3.5" fill="#7dd3a0"/><g fill="#e8eaf2" font-size="16"><text x="38" y="115">A</text><text x="231" y="115">B</text><text x="188" y="32">M</text><text x="136" y="130">I</text></g></svg>
```

**Démonstration.** On appelle $I$ le milieu de $[AB]$. On passe par $I$ : $\overrightarrow{MA}=\overrightarrow{MI}+\overrightarrow{IA}$ et $\overrightarrow{MB}=\overrightarrow{MI}+\overrightarrow{IB}=\overrightarrow{MI}-\overrightarrow{IA}$. Donc :
$$\overrightarrow{MA}\cdot\overrightarrow{MB}=(\overrightarrow{MI}+\overrightarrow{IA})\cdot(\overrightarrow{MI}-\overrightarrow{IA})=MI^2-IA^2$$
C'est nul exactement quand $MI=IA$ : $M$ est sur le cercle de centre $I$ et de rayon $IA$.

:::methode Passer par un point
Pour transformer un produit scalaire, on fait apparaître un point pratique (milieu, sommet, projeté) avec la relation de Chasles. C'est **la** technique du chapitre.
:::

:::exemple Une autre valeur
$AB=6$. Cherchons $M$ tel que $\overrightarrow{MA}\cdot\overrightarrow{MB}=16$. $MI^2-9=16$, donc $MI=5$ : c'est le cercle de centre $I$ et de rayon 5.
:::

@@ pieges

- **Le cercle a pour diamètre $[AB]$**, pas pour centre $A$ ou $B$.
- **$A$ et $B$ font partie de l'ensemble** : si $M=A$, le vecteur $\overrightarrow{MA}$ est nul.
- **Chasles** : $\overrightarrow{MA}=\overrightarrow{MI}+\overrightarrow{IA}$, le point $I$ se répète au milieu.
- **Un carré ne peut pas être négatif.** Si $MI^2=-4$, l'ensemble est vide.

@@ 1 Utiliser la propriété

$A(1\,;2)$ et $B(7\,;2)$.

1. Quel est l'ensemble des points $M$ tels que $\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ ? Donne son centre et son rayon.
2. Le point $C(4\,;5)$ en fait-il partie ? Vérifie avec un produit scalaire.

==

1. Cercle de diamètre $[AB]$ : centre $I(4\,;2)$, rayon $3$.
2. $\overrightarrow{CA}(-3\,;-3)$ et $\overrightarrow{CB}(3\,;-3)$ : $-9+9=0$. **Oui**, le triangle $ABC$ est rectangle en $C$.

@@ 2 Selon la valeur

$AB=10$ et $I$ est le milieu de $[AB]$. Décris l'ensemble des points $M$ dans chaque cas.

1. $\overrightarrow{MA}\cdot\overrightarrow{MB}=11$
2. $\overrightarrow{MA}\cdot\overrightarrow{MB}=-25$
3. $\overrightarrow{MA}\cdot\overrightarrow{MB}=-30$

==

$\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-25$.

1. $MI^2=36$ : **cercle** de centre $I$ et de rayon 6.
2. $MI^2=0$ : le seul point **$I$**.
3. $MI^2=-5$ : **aucun point**.

@@ 2 Les hauteurs se coupent

Dans un triangle $ABC$, on appelle $H$ le point d'intersection des hauteurs issues de $A$ et de $B$.

1. Traduis par deux produits scalaires que $(AH)$ et $(BH)$ sont des hauteurs.
2. On admet que, pour tout point $H$, $\overrightarrow{HA}\cdot\overrightarrow{BC}+\overrightarrow{HB}\cdot\overrightarrow{CA}+\overrightarrow{HC}\cdot\overrightarrow{AB}=0$. Que peux-tu en déduire ?
3. Pour vérifier cette égalité, écris chaque côté avec $H$ (par exemple $\overrightarrow{BC}=\overrightarrow{HC}-\overrightarrow{HB}$) et développe.

==

1. $\overrightarrow{HA}\cdot\overrightarrow{BC}=0$ et $\overrightarrow{HB}\cdot\overrightarrow{CA}=0$.
2. Il reste $\overrightarrow{HC}\cdot\overrightarrow{AB}=0$ : $(CH)$ est la troisième hauteur. Les trois hauteurs passent par le même point.
3. Avec $\vec a,\vec b,\vec c$ pour $\overrightarrow{HA},\overrightarrow{HB},\overrightarrow{HC}$ : $\vec a\cdot(\vec c-\vec b)+\vec b\cdot(\vec a-\vec c)+\vec c\cdot(\vec b-\vec a)$. Les six termes s'annulent deux à deux : **0**.

@@ retenir

$\overrightarrow{MA}\cdot\overrightarrow{MB}=0$ : cercle de diamètre $[AB]$.
$\overrightarrow{MA}\cdot\overrightarrow{MB}=MI^2-IA^2$, avec $I$ milieu de $[AB]$.
Technique clé : introduire un point avec Chasles.
