# 2 | Compléter le carré

> Trouver la forme canonique d'un polynôme du second degré avec l'identité x² + 2ax = (x + a)² − a².

La forme canonique donne le sommet de la parabole. Pour l'obtenir, une seule idée : fabriquer un carré parfait, puis corriger ce qu'on a ajouté en trop.

:::prop L'identité à connaître
$x^2+2ax=(x+a)^2-a^2$
:::

Pourquoi ? $(x+a)^2=x^2+2ax+a^2$. Il y a $a^2$ en trop, donc on l'enlève.

:::methode Compléter le carré quand le coefficient de $x^2$ est 1
- On prend la **moitié** du coefficient de $x$ : c'est $a$.
- On remplace $x^2+2ax$ par $(x+a)^2-a^2$.
- On regroupe les constantes.
:::

:::exemple $f(x)=x^2+6x+2$
La moitié de $6$ est $3$, donc $x^2+6x=(x+3)^2-9$.
$f(x)=(x+3)^2-9+2=(x+3)^2-7$. Sommet : $S(-3\,;-7)$.
:::
%% [0,1,4].every(x=>x*x+6*x+2===(x+3)**2-7)

Si le coefficient $a$ de $x^2$ n'est pas 1, on le met en facteur dans les deux premiers termes.

:::exemple $g(x)=2x^2-12x+5$
$g(x)=2(x^2-6x)+5=2\big[(x-3)^2-9\big]+5=2(x-3)^2-13$.
Le sommet est $(3\,;-13)$. Comme $2>0$, c'est le point le plus bas : le **minimum** de $g$ est $-13$, atteint en $3$.
:::
%% [0,1,4].every(x=>2*x*x-12*x+5===2*(x-3)**2-13)

La forme canonique explique aussi le dessin : la courbe de $a(x-\alpha)^2+\beta$ est celle de $ax^2$, décalée de $\alpha$ horizontalement et de $\beta$ verticalement.

@@ pieges

- **Prendre la moitié, pas le coefficient entier.** $x^2+6x$ donne $(x+3)^2$, pas $(x+6)^2$.
- **Oublier d'enlever le carré.** $x^2+6x$ n'est pas égal à $(x+3)^2$ : il manque $-9$.
- **Oublier de multiplier la correction.** Dans $2[(x-3)^2-9]+5$, le $-9$ est aussi multiplié par $2$.
- **Le décalage semble inversé.** $(x-3)^2$ décale la parabole vers la **droite**, de $3$.
- Vérifie toujours avec $x=0$ : les deux formes doivent donner le même nombre.

@@ 1 Trois carrés à compléter

Écris sous forme canonique.

1. $x^2+4x$
2. $x^2-10x+3$
3. $x^2-2x+1$

==

1. $(x+2)^2-4$
2. $(x-5)^2-25+3=(x-5)^2-22$
3. $(x-1)^2-1+1=(x-1)^2$. C'était déjà un carré parfait.
%% [0,1,7].every(x=>x*x+4*x===(x+2)**2-4 && x*x-10*x+3===(x-5)**2-22)

@@ 2 Sommet et extremum

Soit $f(x)=3x^2+12x-1$ et $g(x)=-x^2+8x-10$.

1. Mets $f$ et $g$ sous forme canonique.
2. Donne le sommet de chaque parabole. Est-ce un minimum ou un maximum ?

==

1. $f(x)=3(x^2+4x)-1=3[(x+2)^2-4]-1=3(x+2)^2-13$.
  $g(x)=-(x^2-8x)-10=-[(x-4)^2-16]-10=-(x-4)^2+6$.
2. $f$ : sommet $(-2\,;-13)$, **minimum** car $3>0$. $g$ : sommet $(4\,;6)$, **maximum** car $-1<0$.
%% [0,1,7].every(x=>3*x*x+12*x-1===3*(x+2)**2-13 && -x*x+8*x-10===-((x-4)**2)+6)

@@ 2 Résoudre sans formule

Soit $f(x)=x^2+2x-8$.

1. Montre que $f(x)=(x+1)^2-9$.
2. Résous $f(x)=0$ à partir de cette forme.
3. Avec la même méthode, explique pourquoi $x^2+2x+5=0$ n'a pas de solution réelle.

==

1. $x^2+2x=(x+1)^2-1$, donc $f(x)=(x+1)^2-1-8=(x+1)^2-9$.
2. $(x+1)^2=9$ donne $x+1=3$ ou $x+1=-3$, soit $x=$ **2** ou $x=$ **−4**.
3. $x^2+2x+5=(x+1)^2+4$. Un carré est positif ou nul, donc cette expression vaut au moins $4$ : elle ne s'annule jamais.
%% 4+4-8===0 && 16-8-8===0

@@ retenir

$x^2+2ax=(x+a)^2-a^2$ : on prend la moitié du coefficient de $x$, puis on enlève son carré.
La forme canonique $a(x-\alpha)^2+\beta$ donne le sommet et l'extremum.

# 3 | Le discriminant décide

> Résoudre toute équation du second degré avec le discriminant.

Compléter le carré marche toujours, mais on peut le faire une fois pour toutes avec des lettres. Le résultat est une formule universelle.

:::def Discriminant
Pour $ax^2+bx+c$ avec $a\neq0$, le discriminant est le nombre $\Delta=b^2-4ac$.
:::

:::prop Solutions de $ax^2+bx+c=0$
- Si $\Delta>0$ : deux solutions, $x_1=\dfrac{-b-\sqrt{\Delta}}{2a}$ et $x_2=\dfrac{-b+\sqrt{\Delta}}{2a}$.
- Si $\Delta=0$ : une seule solution, $x_0=-\dfrac{b}{2a}$.
- Si $\Delta<0$ : aucune solution réelle.
:::

**D'où vient cette formule ?** La forme canonique est $a\left[\left(x+\dfrac{b}{2a}\right)^2-\dfrac{\Delta}{4a^2}\right]$. L'équation revient donc à $\left(x+\dfrac{b}{2a}\right)^2=\dfrac{\Delta}{4a^2}$. Un carré ne peut pas être négatif : le signe de $\Delta$ décide de tout.

:::exemple $2x^2-3x-5=0$
$a=2$, $b=-3$, $c=-5$. $\Delta=(-3)^2-4\times2\times(-5)=9+40=49$, et $\sqrt{49}=7$.
$x_1=\dfrac{3-7}{4}=-1$ et $x_2=\dfrac{3+7}{4}=2{,}5$.
:::
%% 2+3-5===0 && 2*6.25-7.5-5===0

**Factorisation.** Quand $\Delta>0$, $ax^2+bx+c=a(x-x_1)(x-x_2)$. Ici : $2(x+1)(x-2{,}5)$. Quand $\Delta=0$, on obtient $a(x-x_0)^2$. Quand $\Delta<0$, on ne peut pas factoriser dans $\mathbb{R}$.

@@ pieges

- **Le signe de $b$.** Si $b=-3$, alors $-b=+3$ et $b^2=9$, toujours positif. Écris $(-3)^2$ avec des parenthèses.
- **Diviser tout le numérateur par $2a$.** Pas seulement la racine.
- **L'équation doit être sous la forme « $=0$ ».** Pour $x^2=4x+5$, on écrit d'abord $x^2-4x-5=0$.
- **Ne pas sortir l'artillerie pour rien.** $x^2-9=0$ et $x^2-5x=0$ se résolvent par factorisation, sans $\Delta$.
- **Diviser par $x$ fait perdre une solution.** Dans $x^2=5x$, on n'a pas le droit de simplifier : $0$ est aussi solution.

@@ 1 Compter les solutions

Calcule $\Delta$ et donne le nombre de solutions réelles.

1. $x^2-5x+6=0$
2. $x^2+2x+3=0$
3. $4x^2-12x+9=0$

==

1. $\Delta=25-24=1>0$ : **deux** solutions.
2. $\Delta=4-12=-8<0$ : **aucune** solution réelle.
3. $\Delta=144-144=0$ : **une** solution, $x_0=\dfrac{12}{8}=1{,}5$.

@@ 2 Résoudre et factoriser

Résous, puis factorise le premier membre quand c'est possible.

1. $x^2-5x+6=0$
2. $3x^2+5x-2=0$
3. $x^2=6x-4$

==

1. $\Delta=1$ : $x_1=\dfrac{5-1}{2}=2$ et $x_2=\dfrac{5+1}{2}=3$. Factorisation : $(x-2)(x-3)$.
2. $\Delta=25+24=49$ : $x_1=\dfrac{-5-7}{6}=-2$ et $x_2=\dfrac{-5+7}{6}=\dfrac13$. Factorisation : $3(x+2)\left(x-\dfrac13\right)$.
3. On écrit $x^2-6x+4=0$. $\Delta=36-16=20$, $\sqrt{20}=2\sqrt5$. Donc $x_1=3-\sqrt5$ et $x_2=3+\sqrt5$. Factorisation : $(x-3+\sqrt5)(x-3-\sqrt5)$.
%% abs(3*4-10-2)<1e-9 && abs(3/9+5/3-2)<1e-9 && abs((3+sqrt(5))**2-6*(3+sqrt(5))+4)<1e-9

@@ 2 Le cadre de la photo

Une photo de 10 cm sur 15 cm est entourée d'un cadre de largeur constante $x$ (en cm). L'ensemble photo + cadre a une aire de 266 cm².

1. Exprime les dimensions extérieures en fonction de $x$.
2. Montre que $x$ vérifie $4x^2+50x-116=0$.
3. Trouve la largeur du cadre.

==

1. Le cadre ajoute $x$ de chaque côté : $10+2x$ et $15+2x$.
2. $(10+2x)(15+2x)=266$ donne $150+20x+30x+4x^2=266$, soit $4x^2+50x-116=0$.
3. $\Delta=50^2-4\times4\times(-116)=2500+1856=4356=66^2$. Donc $x_1=\dfrac{-50-66}{8}=-14{,}5$ et $x_2=\dfrac{-50+66}{8}=2$. Une largeur est positive : le cadre mesure **2 cm**. Vérification : $14\times19=266$.
%% 14*19===266 && 66*66===4356

@@ retenir

$\Delta=b^2-4ac$. Son signe donne le nombre de solutions : deux, une ou zéro.
$x=\dfrac{-b\pm\sqrt\Delta}{2a}$.
Avant de calculer $\Delta$, regarde si une factorisation saute aux yeux.

# 4 | Somme et produit : factoriser de tête

> Utiliser la somme et le produit des racines pour factoriser rapidement ou vérifier un calcul.

Avec un peu d'habitude, $x^2-7x+12$ se factorise en cinq secondes, sans discriminant.

:::prop Somme et produit des racines
Si $ax^2+bx+c$ a deux racines $x_1$ et $x_2$ (éventuellement égales), alors
$$x_1+x_2=-\dfrac{b}{a}\qquad\text{et}\qquad x_1x_2=\dfrac{c}{a}$$
:::

**Pourquoi ?** On développe $a(x-x_1)(x-x_2)=ax^2-a(x_1+x_2)x+ax_1x_2$ et on compare les coefficients avec $ax^2+bx+c$.

:::methode Factoriser $x^2+bx+c$ de tête
On cherche deux nombres dont le **produit** est $c$ et la **somme** est $-b$. On commence par le produit : il y a peu de possibilités.
:::

:::exemple $x^2-7x+12$
Produit $12$, somme $7$ : c'est $3$ et $4$. Donc $x^2-7x+12=(x-3)(x-4)$.
:::

:::methode Racine évidente
On teste $1$, $-1$, $2$, $-2$. Si $x_1$ est racine, l'autre s'obtient par le produit : $x_2=\dfrac{c}{a\,x_1}$.
Exemple : $5x^2-3x-2$ s'annule en $1$ car $5-3-2=0$. L'autre racine est $-\dfrac25$.
:::
%% abs(5*0.16+1.2-2)<1e-9

Dans l'autre sens, deux nombres de somme $s$ et de produit $p$ sont les solutions de $x^2-sx+p=0$.

@@ pieges

- **Le signe de la somme.** La somme vaut $-\dfrac ba$, pas $\dfrac ba$. Pour $x^2-7x+12$, la somme est $+7$.
- **Ne pas oublier de diviser par $a$.** Pour $2x^2-6x+4$, la somme est $3$, pas $6$.
- **Ne pas oublier le facteur $a$ dans la factorisation.** $2x^2-6x+4=2(x-1)(x-2)$.
- **Vérifier que les racines existent.** $x^2+x+1$ « aurait » une somme de $-1$, mais $\Delta<0$ : pas de racine réelle.
- **Produit négatif = racines de signes contraires.** C'est un bon contrôle.

@@ 1 De tête

Factorise sans discriminant.

1. $x^2-8x+15$
2. $x^2+x-6$
3. $x^2+9x+20$

==

1. Produit $15$, somme $8$ : $3$ et $5$. Donc $(x-3)(x-5)$.
2. Produit $-6$, somme $-1$ : $2$ et $-3$. Donc $(x-2)(x+3)$.
3. Produit $20$, somme $-9$ : $-4$ et $-5$. Donc $(x+4)(x+5)$.
%% [0,1,6].every(x=>x*x-8*x+15===(x-3)*(x-5)&&x*x+x-6===(x-2)*(x+3)&&x*x+9*x+20===(x+4)*(x+5))

@@ 2 Une racine offerte

1. Vérifie que $2$ est racine de $3x^2-4x-4$, puis trouve l'autre racine sans discriminant.
2. Factorise $3x^2-4x-4$.
3. Même question pour $4x^2+7x+3$, en testant $-1$.

==

1. $3\times4-8-4=0$. Le produit des racines est $-\dfrac43$, donc $x_2=-\dfrac43\div2=-\dfrac23$. Contrôle : la somme $2-\dfrac23=\dfrac43$ est bien $-\dfrac ba$.
2. $3(x-2)\left(x+\dfrac23\right)=(x-2)(3x+2)$.
3. $4-7+3=0$, donc $-1$ est racine. Produit $\dfrac34$, donc l'autre racine est $-\dfrac34$. Factorisation : $4(x+1)\left(x+\dfrac34\right)=(x+1)(4x+3)$.
%% [0,1,6].every(x=>3*x*x-4*x-4===(x-2)*(3*x+2)&&4*x*x+7*x+3===(x+1)*(4*x+3))

@@ 2 Retrouver un rectangle

Un rectangle a un périmètre de 34 m et une aire de 60 m².

1. Quelles sont la somme et le produit de ses deux dimensions ?
2. Écris l'équation dont ces dimensions sont solutions, puis résous-la.
3. Existe-t-il un rectangle de périmètre 34 m et d'aire 80 m² ?

==

1. Somme : $34\div2=17$. Produit : $60$.
2. $x^2-17x+60=0$. On cherche deux nombres de produit $60$ et de somme $17$ : $5$ et $12$. Le rectangle mesure **5 m sur 12 m**.
3. Il faudrait $x^2-17x+80=0$. $\Delta=289-320=-31<0$ : **non**, un tel rectangle n'existe pas.
%% 17*17-320===-31

@@ retenir

$x_1+x_2=-\dfrac ba$ et $x_1x_2=\dfrac ca$.
On cherche d'abord le produit, puis on contrôle la somme.
Une racine évidente suffit : l'autre vient du produit.

# 5 | Le signe d'un trinôme

> Dresser le tableau de signes d'un polynôme du second degré et résoudre une inéquation.

Quand une entreprise gagne-t-elle de l'argent ? Quand un ballon est-il à plus de 2 m de haut ? Ces questions demandent un **signe**, pas une valeur.

:::prop Signe de $ax^2+bx+c$
- $\Delta>0$ : le trinôme est du signe de $a$ **à l'extérieur** des racines, du signe contraire **entre** les racines.
- $\Delta=0$ : du signe de $a$, et nul en $x_0$.
- $\Delta<0$ : toujours du signe de $a$, jamais nul.
:::

Pas besoin d'apprendre par cœur : imagine la parabole. Si $a>0$, elle est tournée vers le haut, donc elle ne passe sous l'axe qu'entre ses racines.

!courbe f=x*x-2*x-3 ; -3,5,-5,8 ; point -1,0 ; point 3,0 ; alt Parabole positive avant −1, négative entre −1 et 3, positive après 3 ; legende Ici, a est positif : la courbe est sous l'axe entre −1 et 3, au-dessus ailleurs.

:::methode Résoudre $ax^2+bx+c>0$
- Tout mettre d'un seul côté.
- Trouver les racines.
- Dresser le tableau de signes (ou esquisser la parabole).
- Lire l'intervalle demandé, en faisant attention aux bornes.
:::

:::exemple $x^2-2x-3\leq0$
Racines : $-1$ et $3$ (produit $-3$, somme $2$). $a=1>0$.

| $x$ | $-\infty$ à $-1$ | $-1$ | entre $-1$ et $3$ | $3$ | $3$ à $+\infty$ |
|---|---|---|---|---|---|
| Signe | $+$ | $0$ | $-$ | $0$ | $+$ |

$S=[-1\,;3]$.
:::

@@ pieges

- **« $x^2>9$ donc $x>3$ » est faux.** Les nombres inférieurs à $-3$ conviennent aussi : $S=\,]-\infty\,;-3[\,\cup\,]3\,;+\infty[$.
- **Crochets ouverts ou fermés.** $\leq$ et $\geq$ gardent les racines, $<$ et $>$ les excluent.
- **Ne jamais diviser une inégalité par une expression dont on ignore le signe.** On ne simplifie pas par $x$.
- **Multiplier par un nombre négatif retourne l'inégalité.**
- **$\Delta<0$ ne veut pas dire « pas de solution » pour une inéquation.** $x^2+1>0$ est vrai pour tout réel.

@@ 1 Lire le signe

1. Donne le signe de $f(x)=(x-2)(x-7)$ selon les valeurs de $x$.
2. Même question pour $g(x)=-3(x+1)(x-4)$.
3. Quel est le signe de $h(x)=x^2+x+5$ ?

==

1. Racines $2$ et $7$, $a=1>0$ : **positif** sur $]-\infty\,;2[$ et sur $]7\,;+\infty[$, **négatif** sur $]2\,;7[$.
2. Racines $-1$ et $4$, $a=-3<0$ : **négatif** à l'extérieur, **positif** sur $]-1\,;4[$.
3. $\Delta=1-20=-19<0$ et $a>0$ : **toujours strictement positif**.

@@ 2 Trois inéquations

Résous dans $\mathbb{R}$.

1. $x^2-5x+4>0$
2. $-2x^2+8x\geq0$
3. $x^2\leq x+6$

==

1. Racines $1$ et $4$, $a>0$ : $S=\,]-\infty\,;1[\,\cup\,]4\,;+\infty[$.
2. $-2x^2+8x=-2x(x-4)$. Racines $0$ et $4$, $a<0$ : positif entre les racines. $S=[0\,;4]$.
3. $x^2-x-6\leq0$. Racines $-2$ et $3$. $S=[-2\,;3]$.
%% 4-(-2)-6===0 && 9-3-6===0

@@ 2 Le bénéfice

Un atelier fabrique $x$ dizaines d'objets par jour, avec $0\leq x\leq 12$. Son bénéfice, en euros, est $B(x)=-10x^2+130x-300$.

1. Résous $B(x)=0$.
2. Pour quelles productions l'atelier gagne-t-il de l'argent ?
3. Combien d'objets cela représente-t-il ?

==

1. On divise par $-10$ : $x^2-13x+30=0$. Produit $30$, somme $13$ : $3$ et $10$.
2. $a=-10<0$, donc $B(x)>0$ **entre** les racines : pour $3<x<10$.
3. L'atelier gagne de l'argent entre **30 et 100 objets** par jour, bornes exclues. À 30 ou à 100 objets, il ne gagne ni ne perd rien.
%% -10*9+390-300===0 && -1000+1300-300===0

@@ retenir

Un trinôme est du signe de $a$ à l'extérieur de ses racines, et du signe contraire entre elles.
S'il n'a pas de racine, il garde toujours le signe de $a$.
Pour résoudre une inéquation : tout d'un côté, racines, tableau, intervalle.
