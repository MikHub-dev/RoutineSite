# 30 | Sinus et cosinus : parité, période et courbes

> Passer du cercle trigonométrique aux courbes de cos et sin.

Le son d'un diapason, la marée, une balançoire : tout ce qui se répète ressemble à un sinus.

On enroule la droite des réels sur le cercle de rayon 1. Au réel $x$ correspond un point $M(\cos x\,;\sin x)$.

:::prop Propriétés
- $-1\leq\cos x\leq1$, $-1\leq\sin x\leq1$ et $\cos^2x+\sin^2x=1$.
- **Période $2\pi$** : $\cos(x+2\pi)=\cos x$ et $\sin(x+2\pi)=\sin x$.
- **$\cos$ est paire** : $\cos(-x)=\cos x$. Courbe symétrique par rapport à l'axe des ordonnées.
- **$\sin$ est impaire** : $\sin(-x)=-\sin x$. Courbe symétrique par rapport à l'origine.
:::

!courbe f=cos(x) ; f=sin(x) ; -6.5,6.5,-1.6,1.6 ; alt Courbes de cosinus et sinus ; legende En bleu $\cos$, en rouge $\sin$ : la même vague, décalée de $\dfrac\pi2$.

:::prop Valeurs à connaître
| $x$ | $0$ | $\frac\pi6$ | $\frac\pi4$ | $\frac\pi3$ | $\frac\pi2$ | $\pi$ |
|---|---|---|---|---|---|---|
| $\cos x$ | $1$ | $\frac{\sqrt3}2$ | $\frac{\sqrt2}2$ | $\frac12$ | $0$ | $-1$ |
| $\sin x$ | $0$ | $\frac12$ | $\frac{\sqrt2}2$ | $\frac{\sqrt3}2$ | $1$ | $0$ |
:::

:::methode Réduire l'intervalle d'étude
Période $T$ : on étudie sur un intervalle de longueur $T$. Paire ou impaire : la moitié suffit. On complète par symétrie, puis en répétant le motif.
:::

:::exemple Trouver une période
$f(x)=\cos(4x)$ : $f\left(x+\dfrac{2\pi}4\right)=\cos(4x+2\pi)=f(x)$. Période $\dfrac\pi2$. En général, $\cos(\omega x)$ a pour période $\dfrac{2\pi}\omega$.
:::

@@ pieges

- **Radians !** La calculatrice doit être en mode radian.
- **Tester la parité avec une seule valeur** ne prouve rien. On calcule $f(-x)$ pour tout $x$.
- **Ni paire ni impaire**, c'est possible : $\cos x+\sin x$.
- **Plus $\omega$ est grand, plus la période est petite.**
- **$\sin^2x$** veut dire $(\sin x)^2$, pas $\sin(x^2)$.

@@ 1 Parité et période

1. $f(x)=x\sin x$ : paire, impaire ?
2. $g(x)=\sin(3x)$ : période ? parité ?
3. Calcule $\cos\left(-\dfrac\pi3\right)$ et $\sin\left(\dfrac{13\pi}6\right)$.

==

1. $f(-x)=(-x)\times(-\sin x)=x\sin x$ : **paire**.
2. Période $\dfrac{2\pi}3$. $\sin(-3x)=-\sin(3x)$ : **impaire**.
3. $\cos\dfrac\pi3=\dfrac12$. $\dfrac{13\pi}6=2\pi+\dfrac\pi6$ : $\sin\dfrac\pi6=\dfrac12$.

@@ 2 La marée

La hauteur d'eau dans un port (en mètres) est $h(t)=5+3\cos\left(\dfrac{\pi t}6\right)$, $t$ en heures après minuit.

1. Quelles sont les hauteurs maximale et minimale ?
2. Quelle est la période ? Interprète.
3. Calcule $h(4)$. Un bateau a besoin de 3 m d'eau : passe-t-il à 4 h ? à 6 h ?

==

1. $-1\leq\cos\leq1$ : maximum $5+3=$ **8 m**, minimum $5-3=$ **2 m**.
2. $\dfrac{2\pi}{\pi/6}=$ **12 h** : deux marées hautes par jour.
3. $\cos\dfrac{4\pi}6=\cos\dfrac{2\pi}3=-\dfrac12$ : $h(4)=$ **3,5 m**, il passe. À 6 h : $\cos\pi=-1$, $h=2$ m, il **ne passe pas**.
%% abs(5+3*cos(4*PI/6)-3.5)<1e-9

@@ 2 Deux notes ensemble

Un haut-parleur produit $f(x)=\sin(2x)+\sin(3x)$.

1. Donne la période de chaque terme.
2. Montre que $2\pi$ est une période de $f$.
3. Montre que $f$ est impaire. Sur quel intervalle suffit-il de l'étudier ?

==

1. $\pi$ et $\dfrac{2\pi}3$.
2. $\sin(2x+4\pi)+\sin(3x+6\pi)=\sin(2x)+\sin(3x)$. $2\pi$ contient 2 périodes de l'un et 3 périodes de l'autre.
3. $f(-x)=-\sin(2x)-\sin(3x)=-f(x)$. Il suffit de l'étudier sur $[0\,;\pi]$.

@@ retenir

$\cos$ paire, $\sin$ impaire, toutes deux de période $2\pi$.
$\cos(\omega x)$ et $\sin(\omega x)$ ont pour période $\dfrac{2\pi}\omega$.
Période et parité réduisent l'intervalle d'étude.

# 31 | Équations et inéquations trigonométriques

> Résoudre cos x = a et cos x ≤ a en lisant le cercle.

Une équation comme $\cos x=\dfrac12$ a une infinité de solutions : on travaille donc sur **un tour**, le plus souvent $[-\pi\,;\pi]$ (parfois noté $]-\pi\,;\pi]$).

:::prop Les deux règles
- $\cos x=\cos a$ : $x=a$ ou $x=-a$ (à $2\pi$ près).
- $\sin x=\sin a$ : $x=a$ ou $x=\pi-a$ (à $2\pi$ près).

Sur le cercle : même abscisse, symétrie **haut-bas** ; même ordonnée, symétrie **gauche-droite**.
:::

```svg
<svg viewBox="0 0 320 250" style="width:100%;max-width:400px" role="img" aria-label="Cercle trigonométrique avec la droite verticale d'abscisse un demi"><circle cx="150" cy="125" r="95" fill="none" stroke="#868da6" stroke-width="1.5"/><line x1="35" y1="125" x2="265" y2="125" stroke="#868da6"/><line x1="150" y1="15" x2="150" y2="235" stroke="#868da6"/><path d="M197.5 42.7 A95 95 0 1 0 197.5 207.3" fill="none" stroke="#74d3a5" stroke-width="5"/><line x1="197.5" y1="20" x2="197.5" y2="230" stroke="#f0b84f" stroke-dasharray="5 4"/><circle cx="197.5" cy="42.7" r="5" fill="#ff8d7a"/><circle cx="197.5" cy="207.3" r="5" fill="#ff8d7a"/><text x="207" y="42" fill="#ff8d7a" font-size="14">π/3</text><text x="207" y="218" fill="#ff8d7a" font-size="14">−π/3</text><text x="202" y="140" fill="#f0b84f" font-size="13">1/2</text><text x="6" y="84" fill="#74d3a5" font-size="13">cos x ≤ 1/2</text></svg>
```

:::methode Une inéquation $\cos x\leq a$
1. Tracer le cercle et la droite **verticale** d'abscisse $a$ (horizontale pour $\sin$).
2. Placer les deux points de l'équation $\cos x=a$.
3. Colorier l'arc qui convient : à gauche de la droite pour $\leq$.
4. Lire l'arc dans l'intervalle demandé, dans le sens croissant.
:::

:::exemple $\cos x\leq\dfrac12$ sur $[-\pi\,;\pi]$
Les points sont $\dfrac\pi3$ et $-\dfrac\pi3$. L'arc de gauche donne $\left[-\pi\,;-\dfrac\pi3\right]\cup\left[\dfrac\pi3\,;\pi\right]$.
:::

@@ pieges

- **Une seule solution au lieu de deux.** La calculatrice n'en donne qu'une.
- **$\pi-a$, c'est pour le sinus** ; $-a$ pour le cosinus.
- **$\cos x=2$ n'a pas de solution.**
- **L'intervalle change la réponse.** Sur $[0\,;2\pi]$, $-\dfrac\pi3$ devient $\dfrac{5\pi}3$.
- **L'arc peut être coupé en deux morceaux**, comme dans l'exemple.

@@ 1 Équations sur un tour

Résous sur $]-\pi\,;\pi]$.

1. $\cos x=\dfrac{\sqrt2}2$
2. $\sin x=\dfrac12$
3. $\sin x=-1$

==

1. $x=\dfrac\pi4$ ou $x=-\dfrac\pi4$.
2. $x=\dfrac\pi6$ ou $x=\pi-\dfrac\pi6=\dfrac{5\pi}6$.
3. $x=-\dfrac\pi2$, seule solution.

@@ 2 Inéquations

1. Résous $\sin x\geq\dfrac{\sqrt3}2$ sur $]-\pi\,;\pi]$.
2. Résous $\cos x<0$ sur $[0\,;2\pi]$.
3. Résous $2\cos x+1>0$ sur $]-\pi\,;\pi]$.

==

1. Points $\dfrac\pi3$ et $\dfrac{2\pi}3$, arc du haut : $\left[\dfrac\pi3\,;\dfrac{2\pi}3\right]$.
2. Moitié gauche du cercle : $\left]\dfrac\pi2\,;\dfrac{3\pi}2\right[$.
3. $\cos x>-\dfrac12$. Points $\pm\dfrac{2\pi}3$, arc de droite : $\left]-\dfrac{2\pi}3\,;\dfrac{2\pi}3\right[$.

@@ 2 La grande roue

La hauteur d'une nacelle (en mètres) après $t$ minutes est $h(t)=25-20\cos\left(\dfrac{\pi t}5\right)$.

1. Quelle est la hauteur au départ ? la hauteur maximale ? la durée d'un tour ?
2. On voit la mer quand $h(t)\geq35$. Montre que cela revient à $\cos\left(\dfrac{\pi t}5\right)\leq-\dfrac12$.
3. Pendant combien de temps voit-on la mer à chaque tour ?

==

1. $h(0)=$ **5 m**. Maximum $25+20=$ **45 m**. Période $\dfrac{2\pi}{\pi/5}=$ **10 min**.
2. $25-20\cos(\dots)\geq35\iff-20\cos(\dots)\geq10\iff\cos(\dots)\leq-\dfrac12$ (on divise par un nombre négatif).
3. Sur un tour, $X=\dfrac{\pi t}5$ parcourt $[0\,;2\pi]$ et $\cos X\leq-\dfrac12$ pour $X\in\left[\dfrac{2\pi}3\,;\dfrac{4\pi}3\right]$. Donc $t\in\left[\dfrac{10}3\,;\dfrac{20}3\right]$ : $\dfrac{10}3$ min, soit **3 min 20 s**.
%% abs(25-20*cos(PI*(10/3)/5)-35)<1e-9

@@ retenir

$\cos x=\cos a$ : $\pm a$. $\sin x=\sin a$ : $a$ ou $\pi-a$. À $2\pi$ près.
Inéquation : on lit un **arc** sur le cercle.
On respecte l'intervalle demandé.

# 32 | Dériver et étudier une fonction trigonométrique

> Connaître les dérivées de sin et cos et étudier une fonction périodique.

Quand la balançoire est au plus haut, sa vitesse est nulle. Quand elle passe en bas, elle est maximale. La vitesse suit la même vague, décalée : c'est ce que dit la dérivée.

:::prop Dérivées
$$\sin'(x)=\cos x\qquad\cos'(x)=-\sin x$$
Avec une composée : $(\sin u)'=u'\cos u$ et $(\cos u)'=-u'\sin u$.
:::

Conséquence en 0 : $\lim\limits_{x\to0}\dfrac{\sin x}x=\sin'(0)=1$. Pour un petit angle en radians, $\sin x\approx x$.

:::prop Variations sur $[0\,;\pi]$
- $\cos$ décroît de $1$ à $-1$, car $-\sin x\leq0$.
- $\sin$ croît sur $\left[0\,;\dfrac\pi2\right]$, puis décroît, car $\cos x$ change de signe en $\dfrac\pi2$.
:::

:::exemple $f(x)=x+2\cos x$ sur $[0\,;\pi]$
$f'(x)=1-2\sin x$. $f'(x)\geq0\iff\sin x\leq\dfrac12\iff x\leq\dfrac\pi6$ ou $x\geq\dfrac{5\pi}6$.
Donc $f$ croît, décroît sur $\left[\dfrac\pi6\,;\dfrac{5\pi}6\right]$, puis croît.
:::

:::methode Étudier une fonction trigonométrique
1. Période et parité : réduire l'intervalle.
2. Dériver, factoriser.
3. Signe de la dérivée : lire une inéquation sur le **cercle**.
4. Tableau, puis courbe complétée.
:::

@@ pieges

- **Le signe moins de $\cos'$.** $(\cos x)'=-\sin x$.
- **Oublier $u'$** : $(\sin(3x))'=3\cos(3x)$.
- **Radians obligatoires** : ces formules sont fausses en degrés.
- **Le signe de $\cos x$** se lit sur le cercle, il ne se devine pas.
- **$\sin x\approx x$** ne vaut que pour de **petits** angles : $\sin1\approx0{,}84$.

@@ 1 Dériver

1. $f(x)=3\sin x-\cos x$
2. $g(x)=\cos(2x+1)$
3. $h(x)=x\sin x$

==

1. $f'(x)=3\cos x+\sin x$.
2. $g'(x)=-2\sin(2x+1)$.
3. $h'(x)=\sin x+x\cos x$.

@@ 2 Étude guidée

$f(x)=\sin x+\cos x$ sur $[0\,;\pi]$.

1. Calcule $f'(x)$.
2. À l'aide du cercle, résous $\cos x\geq\sin x$ sur $[0\,;\pi]$.
3. Donne les variations et le maximum de $f$.

==

1. $f'(x)=\cos x-\sin x$.
2. Égalité en $\dfrac\pi4$. L'abscisse dépasse l'ordonnée pour $x\in\left[0\,;\dfrac\pi4\right]$.
3. $f$ croît sur $\left[0\,;\dfrac\pi4\right]$, puis décroît. Maximum : $f\left(\dfrac\pi4\right)=\dfrac{\sqrt2}2+\dfrac{\sqrt2}2=$ $\sqrt2$.

@@ 2 La gouttière

On plie une tôle de 30 cm de large en trois bandes de 10 cm. Les côtés font un angle $x$ avec l'horizontale, $x\in\left[0\,;\dfrac\pi2\right]$. L'aire de la section est $A(x)=100\sin x\,(1+\cos x)$ en cm².

1. Calcule $A(0)$ et $A\left(\dfrac\pi2\right)$. Interprète.
2. Montre que $A'(x)=100(2\cos x-1)(\cos x+1)$. *Aide : $\sin^2x=1-\cos^2x$.*
3. Pour quel angle la gouttière transporte-t-elle le plus d'eau ? Donne l'aire maximale.

==

1. $A(0)=$ **0** : la tôle est à plat. $A\left(\dfrac\pi2\right)=$ **100 cm²** : section carrée.
2. $A'(x)=100[\cos x(1+\cos x)-\sin^2x]=100[\cos x+2\cos^2x-1]$. En développant $(2\cos x-1)(\cos x+1)$, on retrouve $2\cos^2x+\cos x-1$.
3. $\cos x+1>0$, donc signe de $2\cos x-1$ : positif si $x<\dfrac\pi3$. Maximum en $x=\dfrac\pi3$ (**60°**) : $A=100\times\dfrac{\sqrt3}2\times\dfrac32\approx$ **130 cm²**.
%% abs(100*sin(PI/3)*1.5-129.9)<0.1

@@ retenir

$\sin'=\cos$ ; $\cos'=-\sin$ ; $(\sin u)'=u'\cos u$ ; $(\cos u)'=-u'\sin u$.
$\dfrac{\sin x}x\to1$ en 0.
Le signe de la dérivée se lit sur le cercle.
