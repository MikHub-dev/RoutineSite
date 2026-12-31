# 25 | Le logarithme : défaire l'exponentielle

> Définir ln comme la fonction réciproque de l'exponentielle.

Pour quel exposant $x$ a-t-on $e^x=5$ ? L'exponentielle est continue, strictement croissante, et prend toutes les valeurs strictement positives : cette équation a **une seule** solution. On lui donne un nom.

:::def Logarithme népérien
Pour tout $a>0$, $\ln a$ est l'unique réel dont l'exponentielle vaut $a$ :
$$x=\ln a\iff e^x=a$$
La fonction $\ln$ est définie sur $]0\,;+\infty[$.
:::

:::prop Conséquences directes
- $\ln1=0$ et $\ln e=1$.
- $e^{\ln a}=a$ pour tout $a>0$.
- $\ln(e^x)=x$ pour tout réel $x$.
:::

!courbe f=exp(x) ; f=log(x) ; f=x ; -4,5,-4,5 ; point 0,1 ; point 1,0 ; alt Courbes de exp et de ln, symétriques par rapport à la droite y=x ; legende Les courbes de $\exp$ et de $\ln$ sont symétriques par rapport à la droite $y=x$.

:::prop Sens de variation
$\ln$ est **strictement croissante**. Donc, pour $a$ et $b$ strictement positifs : $\ln a<\ln b\iff a<b$. En particulier, $\ln a<0$ si $0<a<1$, et $\ln a>0$ si $a>1$.
:::

:::exemple Résoudre $e^{2x}=7$
On prend le logarithme : $2x=\ln7$, donc $x=\dfrac{\ln7}2\approx0{,}97$.
:::
%% abs(log(7)/2-0.973)<0.001

@@ pieges

- **$\ln$ d'un nombre négatif ou nul n'existe pas.** $\ln(-2)$ et $\ln0$ n'ont pas de sens.
- **Mais $\ln a$ peut être négatif** : $\ln0{,}5\approx-0{,}69$.
- **$\ln$ et $\log$.** La touche $\log$ est le logarithme décimal : $\log(10^x)=x$. Ne les confonds pas.
- **$e^x=-3$ n'a pas de solution**, car $e^x>0$.
- **$\ln x$ grandit très lentement** : $\ln(1\,000\,000)\approx13{,}8$.

@@ 1 Premiers calculs

Simplifie sans calculatrice.

1. $\ln(e^3)$
2. $e^{\ln8}$
3. $\ln\left(\dfrac1e\right)$
4. $e^{-\ln2}$

==

1. **3**. 2. **8**. 3. $\ln(e^{-1})=$ **−1**. 4. $\dfrac1{e^{\ln2}}=\dfrac12$.

@@ 2 Équations avec l'exponentielle

Résous dans $\mathbb R$.

1. $e^x=10$
2. $e^{3x-1}=4$
3. $e^x+5=2$
4. $e^{-0{,}2x}<0{,}5$

==

1. $x=\ln10\approx2{,}30$.
2. $3x-1=\ln4$ : $x=\dfrac{1+\ln4}3\approx0{,}80$.
3. $e^x=-3$ : **aucune solution**.
4. $-0{,}2x<\ln0{,}5$. On divise par $-0{,}2$, le sens change : $x>\dfrac{\ln0{,}5}{-0{,}2}\approx$ **3,47**.
%% abs((1+log(4))/3-0.795)<0.001 && abs(log(0.5)/-0.2-3.466)<0.001

@@ 2 Dater avec le carbone 14

La proportion de carbone 14 restant dans un os $t$ années après la mort est $p(t)=e^{-0{,}000121t}$.

1. Quelle proportion reste après 1 000 ans ?
2. Un os contient encore 25 % du carbone 14 initial. Quel est son âge ?
3. Au bout de combien de temps la proportion est-elle divisée par 2 ?

==

1. $e^{-0{,}121}\approx$ **0,886**, soit 88,6 %.
2. $-0{,}000121t=\ln0{,}25$ : $t=\dfrac{\ln0{,}25}{-0{,}000121}\approx$ **11 460 ans**.
3. $t=\dfrac{\ln0{,}5}{-0{,}000121}\approx$ **5 730 ans**, la moitié de l'âge précédent. Logique : $25\,\%=50\,\%\times50\,\%$.
%% abs(exp(-0.121)-0.886)<0.0005 && abs(log(0.25)/-0.000121-11457)<5 && abs(log(0.5)/-0.000121-5728)<3

@@ retenir

$x=\ln a\iff e^x=a$, avec $a>0$.
$\ln1=0$, $\ln e=1$, $\ln(e^x)=x$, $e^{\ln a}=a$.
$\ln$ est strictement croissante : elle garde l'ordre.

# 26 | Transformer les produits en sommes

> Utiliser les propriétés algébriques du logarithme.

Avant les calculatrices, on multipliait de grands nombres… en faisant des additions. Le secret : le logarithme.

:::prop Relation fonctionnelle
Pour tous $a>0$ et $b>0$ :
$$\ln(ab)=\ln a+\ln b$$
**Pourquoi ?** $e^{\ln a+\ln b}=e^{\ln a}\times e^{\ln b}=ab$. Donc $\ln a+\ln b$ est le logarithme de $ab$.
:::

:::prop Les autres formules
- $\ln\dfrac1b=-\ln b$ et $\ln\dfrac ab=\ln a-\ln b$
- $\ln(a^n)=n\ln a$, pour tout entier relatif $n$
- $\ln\sqrt a=\dfrac12\ln a$
:::

:::exemple Tout exprimer avec $\ln2$ et $\ln3$
$\ln72=\ln(2^3\times3^2)=3\ln2+2\ln3$.
:::
%% abs(log(72)-3*log(2)-2*log(3))<1e-9

:::methode Faire descendre un exposant
Quand l'inconnue est un exposant, on applique $\ln$ : $1{,}05^n>2$ devient $n\ln1{,}05>\ln2$.
:::

:::info Une échelle pour les très grands nombres
Décibels, pH, magnitude des séismes : ces échelles logarithmiques transforment « multiplier par 10 » en « ajouter une étape ».
:::

@@ pieges

- **$\ln(a+b)$ ne se développe pas.** $\ln(2+3)\neq\ln2+\ln3$, car $\ln2+\ln3=\ln6$.
- **$\ln a\times\ln b$** n'est pas $\ln(ab)$.
- **$(\ln a)^2$ et $\ln(a^2)$** : seul le second vaut $2\ln a$.
- **Diviser par un logarithme négatif.** $\ln0{,}9<0$ : le sens de l'inégalité **change**.
- **$\ln(x^2)=2\ln x$ seulement si $x>0$.** Sinon, $\ln(x^2)=2\ln|x|$.

@@ 1 Simplifier

1. $\ln6-\ln2$
2. $2\ln5+\ln4$
3. $\ln\sqrt{e^3}$
4. Écris $\ln\dfrac8{27}$ avec $\ln2$ et $\ln3$.

==

1. $\ln3$. 2. $\ln(25\times4)=\ln100$. 3. $\dfrac12\ln(e^3)=\dfrac32$. 4. $3\ln2-3\ln3$.

@@ 2 Trouver un exposant

1. Un placement rapporte 3 % par an. Au bout de combien d'années le capital a-t-il doublé ?
2. Trouve le plus petit entier $n$ tel que $0{,}9^n<0{,}01$.

==

1. $1{,}03^n\geq2\iff n\ln1{,}03\geq\ln2$, soit $n\geq\dfrac{\ln2}{\ln1{,}03}\approx23{,}4$ : **24 ans**.
2. $n\ln0{,}9<\ln0{,}01$. $\ln0{,}9<0$, le sens change : $n>\dfrac{\ln0{,}01}{\ln0{,}9}\approx43{,}7$ : **n = 44**.
%% ceil(log(2)/log(1.03))===24 && ceil(log(0.01)/log(0.9))===44

@@ 2 Les séismes

L'énergie $E$ d'un séisme (en joules) et sa magnitude $M$ sont liées par $\log E=1{,}5M+4{,}8$, où $\log$ est le logarithme décimal ($\log(10^x)=x$). Il a les mêmes propriétés algébriques que $\ln$.

1. Exprime $E$ en fonction de $M$.
2. Par combien l'énergie est-elle multipliée quand la magnitude augmente de 1 ?
3. Et quand elle passe de 5 à 7 ? Un séisme de magnitude 7 est-il « un peu plus fort » qu'un séisme de magnitude 5 ?

==

1. $E=10^{1{,}5M+4{,}8}$.
2. $\dfrac{10^{1{,}5(M+1)+4{,}8}}{10^{1{,}5M+4{,}8}}=10^{1{,}5}\approx$ **32**.
3. $10^3=$ **1 000** fois plus d'énergie. Pas du tout « un peu » : l'échelle est logarithmique.
%% abs(10**1.5-31.6)<0.1

@@ retenir

$\ln(ab)=\ln a+\ln b$ ; $\ln\dfrac ab=\ln a-\ln b$ ; $\ln(a^n)=n\ln a$.
Inconnue en exposant : on prend le logarithme.
$\ln(a+b)$ ne se simplifie pas.

# 27 | Équations et inéquations avec ln

> Résoudre une équation ou une inéquation en respectant le domaine.

Avec $\ln$, la première question n'est pas « combien vaut $x$ ? », mais « **pour quels $x$ l'équation a-t-elle un sens ?** »

:::prop Les deux clés
Pour $a>0$ et $b>0$ :
- $\ln a=\ln b\iff a=b$
- $\ln a<\ln b\iff a<b$

Et pour tout réel $k$ : $\ln x=k\iff x=e^k$ ; $\ln x\leq k\iff0<x\leq e^k$.
:::

:::methode Quatre étapes
1. **Domaine** : tout ce qui est dans un $\ln$ doit être strictement positif.
2. Se ramener à $\ln A=\ln B$ ou $\ln A=k$.
3. Résoudre l'équation sans logarithme.
4. **Garder** seulement les solutions du domaine.
:::

:::exemple $\ln(x)+\ln(x-3)=\ln10$
- **Domaine** : $x>0$ et $x-3>0$, donc $x>3$.
- $\ln(x(x-3))=\ln10$, donc $x^2-3x-10=0$.
- Solutions : $x=5$ ou $x=-2$.
- Seul $5$ est dans le domaine. **Solution : 5.**
:::

:::exemple Poser $X=\ln x$
$(\ln x)^2-3\ln x+2=0$ devient $X^2-3X+2=0$ : $X=1$ ou $X=2$. Donc $x=e$ ou $x=e^2$.
:::

@@ pieges

- **Oublier le domaine** : on accepte de fausses solutions, comme $-2$ ci-dessus.
- **Regrouper trop tôt.** $\ln x+\ln(x-3)$ demande $x>3$, alors que $\ln(x(x-3))$ a aussi un sens pour $x<0$.
- **$\ln x\leq2$ donne $0<x\leq e^2$** : ne perds pas le « $0<$ ».
- **$\ln x<0$ a des solutions** : $0<x<1$.
- **« Passer au ln » n'est permis que pour des nombres positifs.**

@@ 1 Équations simples

1. $\ln x=3$
2. $\ln(2x-1)=0$
3. $\ln(x+4)=\ln(3x)$
4. $\ln x<-1$

==

1. $x=e^3$.
2. Domaine $x>\dfrac12$. $2x-1=1$ : $x=$ **1**.
3. Domaine $x>0$. $x+4=3x$ : $x=$ **2**.
4. $0<x<e^{-1}$ : $S=\left]0\,;\dfrac1e\right[$.

@@ 2 Avec un domaine

1. Résous $\ln(x+1)+\ln(x-1)=\ln8$.
2. Résous $\ln(5-x)\geq\ln(x+1)$.

==

1. Domaine : $x>1$. $\ln(x^2-1)=\ln8$, $x^2=9$, $x=3$ ou $x=-3$. Dans le domaine : **3**.
2. Domaine : $x<5$ et $x>-1$. $5-x\geq x+1\iff x\leq2$. $S=$ $]-1\,;2]$.

@@ 2 Changement d'inconnue

1. Résous $(\ln x)^2-\ln x-6=0$.
2. Résous $e^{2x}-5e^x+6=0$. *Aide : pose $X=e^x$.*

==

1. $X^2-X-6=0$ : $X=3$ ou $X=-2$. Donc $x=e^3$ ou $x=e^{-2}$. Les deux conviennent, car $x>0$.
2. $X=2$ ou $X=3$, tous deux positifs : $x=\ln2$ ou $x=\ln3$.
%% 9-3-6===0 && 4+2-6===0

@@ retenir

Domaine d'abord : ce qui est dans $\ln$ est strictement positif.
$\ln a=\ln b\iff a=b$ ; $\ln x=k\iff x=e^k$.
On vérifie que chaque solution est dans le domaine.

# 28 | Dériver et étudier avec ln

> Connaître la dérivée de ln et étudier des fonctions qui le contiennent.

:::prop Dérivée
$\ln$ est dérivable sur $]0\,;+\infty[$ et
$$\ln'(x)=\dfrac1x$$

**Démonstration (à connaître).** On admet que $\ln$ est dérivable. Pour $x>0$, $e^{\ln x}=x$. On dérive les deux membres : $\ln'(x)\times e^{\ln x}=1$, donc $\ln'(x)\times x=1$ et $\ln'(x)=\dfrac1x$.
:::

:::prop Composée
Si $u$ est dérivable et **strictement positive** : $(\ln u)'=\dfrac{u'}u$.
:::

:::exemple $f(x)=\ln(x^2+1)$
$u(x)=x^2+1>0$, $u'(x)=2x$. Donc $f'(x)=\dfrac{2x}{x^2+1}$, du signe de $x$.
:::

### Étudier $f(x)=x\ln x$

$f'(x)=\ln x+x\times\dfrac1x=\ln x+1$. $f'(x)>0\iff\ln x>-1\iff x>\dfrac1e$. Donc $f$ décroît sur $\left]0\,;\dfrac1e\right]$, puis croît. Minimum : $f\left(\dfrac1e\right)=-\dfrac1e$.

!courbe f=x*log(x) ; f=log(x) ; -1,5,-3,4 ; point 0.368,-0.368 ; alt Courbes de x ln x et de ln x ; legende En bleu $x\ln x$, avec son minimum. En rouge, $\ln x$, qui est concave.

$\ln''(x)=-\dfrac1{x^2}<0$ : $\ln$ est **concave**. Elle est sous sa tangente en 1 : $\ln x\leq x-1$ pour tout $x>0$.

@@ pieges

- **$(\ln u)'=\dfrac{u'}u$, pas $\dfrac1u$.**
- **Le domaine** : on étudie $\ln(2x-6)$ seulement pour $x>3$.
- **Signe de $\ln x+1$** : on résout $\ln x>-1$, soit $x>e^{-1}$. Ce n'est pas $x>-1$.
- **$x\ln x$ est un produit**, pas une composée.
- **$\dfrac1x$ est positif ici** car $x>0$ : dis-le.

@@ 1 Dériver

1. $f(x)=3\ln x-x$ sur $]0\,;+\infty[$
2. $g(x)=\ln(5x+2)$ sur $[0\,;+\infty[$
3. $h(x)=\dfrac{\ln x}x$ sur $]0\,;+\infty[$

==

1. $f'(x)=\dfrac3x-1=\dfrac{3-x}x$.
2. $g'(x)=\dfrac5{5x+2}$.
3. $h'(x)=\dfrac{\frac1x\times x-\ln x}{x^2}=\dfrac{1-\ln x}{x^2}$.

@@ 2 Une étude

$f(x)=x-2\ln x$ sur $]0\,;+\infty[$.

1. Calcule $f'(x)$ et donne les variations.
2. Quel est le minimum ? Est-il positif ?
3. Déduis-en que $\ln x<\dfrac x2$ pour tout $x>0$.

==

1. $f'(x)=1-\dfrac2x=\dfrac{x-2}x$, du signe de $x-2$ car $x>0$. $f$ décroît sur $]0\,;2]$, croît ensuite.
2. $f(2)=2-2\ln2\approx$ **0,61**, positif.
3. $f(x)\geq2-2\ln2>0$, donc $2\ln x<x$, soit $\ln x<\dfrac x2$.
%% abs(2-2*log(2)-0.614)<0.001

@@ 2 Quel est le plus grand ?

On compare $e^\pi$ et $\pi^e$, sans calculatrice.

1. Avec $h(x)=\dfrac{\ln x}x$ (exercice 1), montre que $h$ a un maximum en $e$.
2. Déduis-en que $\dfrac{\ln\pi}\pi<\dfrac1e$.
3. Conclus.

==

1. $h'(x)$ a le signe de $1-\ln x$ : positif si $x<e$, négatif si $x>e$. Maximum en $e$ : $h(e)=\dfrac1e$.
2. $\pi\neq e$, et $h$ est strictement décroissante après $e$ : $h(\pi)<h(e)$.
3. On multiplie par $\pi e>0$ : $e\ln\pi<\pi$, soit $\ln(\pi^e)<\ln(e^\pi)$. Comme $\ln$ est croissante : $\pi^e<e^\pi$.
%% pow(PI,E)<exp(PI)

@@ retenir

$\ln'(x)=\dfrac1x$ et $(\ln u)'=\dfrac{u'}u$ avec $u>0$.
$\ln$ est concave, et $\ln x\leq x-1$.
La preuve dérive l'égalité $e^{\ln x}=x$.

# 29 | Limites du logarithme et croissances comparées

> Connaître les limites de ln et savoir qui l'emporte à l'infini.

:::prop Limites
$$\lim_{x\to+\infty}\ln x=+\infty\qquad\lim_{x\to0^+}\ln x=-\infty$$
L'axe des ordonnées est asymptote à la courbe. $\ln$ grandit sans limite, mais très lentement.
:::

:::prop Croissances comparées
Pour tout entier $n\geq1$ :
$$\lim_{x\to+\infty}\dfrac{\ln x}{x^n}=0\qquad\lim_{x\to0^+}x^n\ln x=0$$
« Les puissances l'emportent sur le logarithme. »
:::

:::info Démonstration de $x\ln x\to0$ en $0^+$ (à connaître)
On pose $X=\ln x$. Alors $x=e^X$, et quand $x\to0^+$, $X\to-\infty$.
Donc $x\ln x=Xe^X$. Par croissances comparées avec l'exponentielle, $Xe^X\to0$ quand $X\to-\infty$.
:::

:::prop L'ordre à l'infini
$$\ln x\ \ll\ \sqrt x\ \ll\ x\ \ll\ x^2\ \ll\ e^x$$
Le symbole $\ll$ se lit « est négligeable devant » : le quotient tend vers 0.
:::

:::exemple Une forme $\infty-\infty$
$x-\ln x=x\left(1-\dfrac{\ln x}x\right)$ en $+\infty$ : le facteur tend vers 1, donc la limite est $+\infty$.
:::

:::exemple Une limite cachée
$\lim\limits_{x\to0}\dfrac{\ln(1+x)}x$ est le taux de variation de $\ln$ en 1 : elle vaut $\ln'(1)=1$.
:::

@@ pieges

- **$\ln x\to+\infty$, même si la courbe semble plate.** Il n'y a pas d'asymptote horizontale.
- **En $0^+$, pas d'indétermination pour $\dfrac{\ln x}x$** : $-\infty\times+\infty$ donne $-\infty$.
- **$x\ln x$ en 0** est bien une forme indéterminée, $0\times(-\infty)$ : la puissance gagne.
- **Vérifier le côté** : $x\to0^+$ seulement.
- **$\dfrac{\ln x}{x-1}$ en 1** : ce n'est pas une croissance comparée, mais un taux de variation.

@@ 1 Limites directes

1. $\lim\limits_{x\to+\infty}(3-2\ln x)$
2. $\lim\limits_{x\to0^+}\left(\dfrac1x-\ln x\right)$
3. $\lim\limits_{x\to+\infty}\dfrac{\ln x}{x^2}$
4. $\lim\limits_{x\to0^+}(x^3\ln x+5)$

==

1. $-\infty$. 2. $+\infty+\infty$ : $+\infty$. 3. **0**. 4. **5**.

@@ 2 Étude complète

$f(x)=\dfrac{1+\ln x}x$ sur $]0\,;+\infty[$.

1. Calcule les limites en $0^+$ et en $+\infty$. Donne les asymptotes.
2. Montre que $f'(x)=-\dfrac{\ln x}{x^2}$ et dresse le tableau.
3. Combien de solutions a l'équation $f(x)=\dfrac12$ ?

==

1. En $0^+$ : $1+\ln x\to-\infty$ et $\dfrac1x\to+\infty$ : $-\infty$ ($x=0$ asymptote). En $+\infty$ : $\dfrac1x+\dfrac{\ln x}x\to$ **0** ($y=0$ asymptote).
2. $f'(x)=\dfrac{\frac1x\times x-(1+\ln x)}{x^2}=\dfrac{-\ln x}{x^2}$, positive si $x<1$. $f$ croît de $-\infty$ à $f(1)=1$, puis décroît vers $0$.
3. $f$ est continue et strictement monotone sur chaque intervalle. $\dfrac12$ est entre $-\infty$ et $1$, puis entre $0$ et $1$ : **deux** solutions.

@@ 2 Combien de nombres premiers ?

Entre 1 et $N$, il y a environ $\dfrac N{\ln N}$ nombres premiers (théorème des nombres premiers).

1. Estime leur nombre jusqu'à 1 000, puis jusqu'à 1 000 000 000.
2. La valeur exacte jusqu'à 1 000 est 168. L'estimation est-elle bonne ?
3. Montre que la proportion $\dfrac1{\ln N}$ tend vers 0, mais que le nombre $\dfrac N{\ln N}$ tend vers $+\infty$. Interprète.

==

1. $\dfrac{1000}{\ln1000}\approx$ **145** ; $\dfrac{10^9}{\ln10^9}\approx$ **48 millions**.
2. L'écart est d'environ 14 % : l'ordre de grandeur est bon. L'estimation s'améliore quand $N$ augmente.
3. $\ln N\to+\infty$, donc $\dfrac1{\ln N}\to0$. Et $\dfrac N{\ln N}$ est l'inverse de $\dfrac{\ln N}N$, qui tend vers $0$ en restant positif : il tend vers $+\infty$. Les nombres premiers deviennent de plus en plus **rares**, mais il y en a une **infinité**.
%% round(1000/log(1000))===145 && abs(1e9/log(1e9)/1e6-48.25)<0.1 && abs((168-145)/168-0.137)<0.002

@@ retenir

$\ln x\to+\infty$ en $+\infty$, $\ln x\to-\infty$ en $0^+$.
$\dfrac{\ln x}x\to0$ en $+\infty$ ; $x\ln x\to0$ en $0^+$.
Ordre à l'infini : logarithme, puissances, exponentielle.
