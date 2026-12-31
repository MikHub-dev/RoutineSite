# 6 | Le raisonnement par récurrence

> Démontrer qu'une propriété est vraie pour tous les entiers.

Une file infinie de dominos. Si le premier tombe, et si chaque domino fait tomber le suivant, alors tous tombent. C'est l'idée de la **récurrence**.

:::prop Principe de récurrence
Soit $P(n)$ une propriété qui dépend d'un entier $n$. Si
- **Initialisation** : $P(n_0)$ est vraie ;
- **Hérédité** : pour tout $n\geq n_0$, si $P(n)$ est vraie, alors $P(n+1)$ est vraie ;

alors $P(n)$ est vraie pour tout $n\geq n_0$.
:::

:::methode Rédiger en quatre temps
1. « Notons $P(n)$ la propriété : … »
2. **Initialisation** : je vérifie $P(n_0)$.
3. **Hérédité** : « Soit $n\geq n_0$. Supposons $P(n)$ vraie. Montrons $P(n+1)$. »
4. **Conclusion** : « $P(n_0)$ est vraie et $P$ est héréditaire, donc $P(n)$ est vraie pour tout $n\geq n_0$. »
:::

:::exemple Une suite sous contrôle
$u_0=1$ et $u_{n+1}=0{,}5u_n+3$. Montrons $P(n)$ : « $u_n\leq6$ ».
- $u_0=1\leq6$ : vrai.
- Soit $n\geq 0$. Supposons $u_n\leq6$. Alors $0{,}5u_n\leq3$, puis $u_{n+1}\leq6$.
- Conclusion : $u_n\leq6$ pour tout $n$.
:::

### L'inégalité de Bernoulli

Pour tout réel $a>0$ et tout entier $n$ : $(1+a)^n\geq1+na$. Elle servira au jour 10. On la démontre à l'exercice 3.

@@ pieges

- **Oublier l'initialisation.** « $2^n$ est un multiple de 3 » est héréditaire, et pourtant toujours faux : le premier domino ne tombe jamais.
- **Supposer ce qu'on veut prouver.** On suppose $P(n)$ pour **un** entier $n$ fixé, jamais « pour tout $n$ ».
- **Ne pas utiliser l'hypothèse.** Si elle ne sert pas, l'hérédité est sans doute mal faite.
- **Écrire $P(n+1)$ au brouillon.** On remplace partout $n$ par $n+1$ : c'est le but à atteindre.
- **Multiplier une inégalité** par un nombre négatif change son sens.

@@ 1 Une première récurrence

$u_0=2$ et $u_{n+1}=3u_n-2$. Démontre par récurrence que $u_n=3^n+1$ pour tout $n$.

==

$P(n)$ : « $u_n=3^n+1$ ».
- **Initialisation** : $3^0+1=2=u_0$. Vrai.
- **Hérédité** : soit $n\geq 0$, supposons $u_n=3^n+1$. Alors $u_{n+1}=3(3^n+1)-2=3^{n+1}+3-2=3^{n+1}+1$. Donc $P(n+1)$ est vraie.
- **Conclusion** : $u_n=3^n+1$ pour tout entier $n$.
%% 3*2-2===3+1 && 3*4-2===9+1

@@ 2 Encadrer et comparer

$u_0=0$ et $u_{n+1}=\sqrt{u_n+2}$.

1. Calcule $u_1$ et $u_2$ (valeurs approchées).
2. Démontre par récurrence que, pour tout $n$ : $0\leq u_n\leq u_{n+1}\leq2$.
3. Que peut-on en déduire sur la suite ?

==

1. $u_1=\sqrt2\approx1{,}41$ et $u_2=\sqrt{2+\sqrt2}\approx1{,}85$.
2. **Initialisation** : $0\leq0\leq\sqrt2\leq2$. Vrai.
  **Hérédité** : soit $n\geq 0$, supposons $0\leq u_n\leq u_{n+1}\leq2$. On ajoute 2 : $2\leq u_n+2\leq u_{n+1}+2\leq4$. La racine carrée est croissante : $\sqrt2\leq u_{n+1}\leq u_{n+2}\leq2$. Comme $\sqrt2\geq0$, la propriété est vraie au rang $n+1$.
  **Conclusion** : l'encadrement est vrai pour tout $n$.
3. La suite est **croissante** et **majorée par 2**.
%% abs(sqrt(2+sqrt(2))-1.85)<0.01

@@ 2 Bernoulli

Soit $a>0$. Démontre par récurrence que $(1+a)^n\geq1+na$ pour tout $n\geq0$.

==

$P(n)$ : « $(1+a)^n\geq1+na$ ».
- **Initialisation** : $(1+a)^0=1$ et $1+0\times a=1$. Vrai.
- **Hérédité** : soit $n\geq 0$, supposons $P(n)$. On multiplie par $1+a>0$ :
$$(1+a)^{n+1}\geq(1+na)(1+a)=1+(n+1)a+na^2$$
  Or $na^2\geq0$, donc $(1+a)^{n+1}\geq1+(n+1)a$. $P(n+1)$ est vraie.
- **Conclusion** : l'inégalité est vraie pour tout entier $n$.

@@ retenir

Initialisation, hérédité, conclusion : les trois sont obligatoires.
Dans l'hérédité, on suppose $P(n)$ pour un $n$ fixé et on démontre $P(n+1)$.
Bernoulli : $(1+a)^n\geq1+na$ pour $a>0$.

# 7 | Limite infinie, limite finie

> Donner un sens précis à la limite d'une suite.

Que devient $u_n$ quand $n$ est très grand ? Trois comportements sont possibles.

:::def Limite infinie
$u_n$ tend vers $+\infty$ si tout intervalle $]A\,;+\infty[$ contient tous les termes à partir d'un certain rang. Aussi haut qu'on place la barre $A$, la suite finit par rester au-dessus. On note $\lim\limits_{n\to+\infty}u_n=+\infty$.
:::

:::def Limite finie
$u_n$ tend vers le réel $\ell$ si tout intervalle ouvert contenant $\ell$ contient tous les termes à partir d'un certain rang. On dit que la suite **converge** vers $\ell$. Cette limite est unique.
:::

Une suite qui ne converge pas **diverge** : elle tend vers l'infini, ou elle n'a **pas de limite**, comme $(-1)^n$.

:::prop Limites de référence
- $n$, $n^2$, $n^3$, $\sqrt n$, $e^n$ tendent vers $+\infty$.
- $\dfrac1n$, $\dfrac1{n^2}$, $\dfrac1{\sqrt n}$, $e^{-n}$ tendent vers $0$.
:::

:::exemple Trouver le rang
$u_n=\dfrac1n$. À partir de quel rang a-t-on $0<u_n<0{,}01$ ? Il faut $n>100$, donc à partir de $n=101$. Pour toute précision, on trouve un rang : la limite est bien $0$.
:::

:::python Un seuil
```python
n = 0
while n**2 <= 5000:     # premier rang où n² dépasse 5000
    n = n + 1
print(n)                # 71
```
:::
%% 70**2<=5000 && 71**2>5000

@@ pieges

- **« De plus en plus grand » ne suffit pas.** $u_n=3-\frac1n$ augmente toujours, mais reste sous 3.
- **« De plus en plus proche » ne suffit pas.** $3-\frac1n$ se rapproche aussi de 10, sans jamais y aller.
- **Divergente ne veut pas dire infinie.** $(-1)^n$ diverge en restant entre $-1$ et $1$.
- **La calculatrice ne prouve rien.** Elle aide à deviner une limite.
- **Une limite n'est pas toujours atteinte.** $\frac1n$ ne vaut jamais $0$.

@@ 1 Lire le comportement

Donne la limite, ou dis qu'il n'y en a pas.

1. $u_n=5+\dfrac1n$
2. $v_n=n^2+3$
3. $w_n=(-1)^n\times2$
4. $t_n=-\sqrt n$

==

1. **5**. 2. $+\infty$. 3. **Pas de limite** : la suite saute de $2$ à $-2$. 4. $-\infty$.

@@ 2 Trouver un rang

$u_n=\dfrac{2n+1}{n}$ pour $n\geq1$.

1. Montre que $u_n=2+\dfrac1n$. Quelle limite devines-tu ?
2. À partir de quel rang $u_n$ est-il dans $]1{,}999\,;2{,}001[$ ?
3. Soit $e>0$ un écart très petit. À partir de quel rang a-t-on $|u_n-2|<e$ ? Conclus.

==

1. $\dfrac{2n+1}n=\dfrac{2n}n+\dfrac1n=2+\dfrac1n$. Limite : **2**.
2. $\dfrac1n<0{,}001$ équivaut à $n>1000$ : à partir de $n=$ **1001**.
3. $\dfrac1n<e$ équivaut à $n>\dfrac1e$. Pour tout écart, ce rang existe : la suite converge vers **2**.

@@ 2 Vrai ou faux ?

Justifie avec un argument ou un contre-exemple.

1. Si une suite tend vers $+\infty$, elle est croissante.
2. Une suite convergente est bornée.
3. Si une suite n'est pas majorée, elle tend vers $+\infty$.

==

1. **Faux.** $u_n=n+2(-1)^n$ tend vers $+\infty$, mais $u_0=2$, $u_1=-1$ : elle n'est pas croissante.
2. **Vrai.** À partir d'un certain rang, tous les termes sont dans $]\ell-1\,;\ell+1[$. Il reste un nombre fini de termes avant, qui ont un plus petit et un plus grand.
3. **Faux.** $u_n=n$ si $n$ est pair, $0$ si $n$ est impair : elle revient toujours à $0$.

@@ retenir

$+\infty$ : tout seuil $A$ finit par être dépassé, définitivement.
$\ell$ : tout intervalle ouvert autour de $\ell$ finit par contenir tous les termes.
Diverger, c'est ne pas avoir de limite **finie**.

# 8 | Calculer avec les limites

> Utiliser les opérations sur les limites et lever une forme indéterminée.

On connaît les limites de $n^2$ et de $\frac1n$. On en déduit celles de presque toutes les expressions.

:::prop Opérations
| $\lim u_n$ | $\lim v_n$ | $\lim(u_n+v_n)$ | $\lim(u_nv_n)$ |
|---|---|---|---|
| $\ell$ | $\ell'$ | $\ell+\ell'$ | $\ell\ell'$ |
| $\ell>0$ | $+\infty$ | $+\infty$ | $+\infty$ |
| $\ell<0$ | $+\infty$ | $+\infty$ | $-\infty$ |
| $+\infty$ | $+\infty$ | $+\infty$ | $+\infty$ |
| $+\infty$ | $-\infty$ | **?** | $-\infty$ |
| $0$ | $+\infty$ | $+\infty$ | **?** |

Pour un quotient : $\dfrac{\ell}{\infty}$ donne $0$, et $\dfrac{\ell}{0^+}$ avec $\ell>0$ donne $+\infty$.
:::

:::attention Quatre formes indéterminées
« $\infty-\infty$ », « $0\times\infty$ », « $\dfrac\infty\infty$ », « $\dfrac00$ ». Le tableau ne répond pas : il faut **transformer** l'expression.
:::

:::methode Lever l'indétermination
On met en facteur le **terme dominant** (la plus grande puissance), en haut et en bas, puis on simplifie.
:::

:::exemple $u_n=\dfrac{3n^2-n}{n^2+5}$
$$u_n=\dfrac{n^2\left(3-\frac1n\right)}{n^2\left(1+\frac5{n^2}\right)}=\dfrac{3-\frac1n}{1+\frac5{n^2}}$$
Le numérateur tend vers $3$, le dénominateur vers $1$. Donc $\lim u_n=3$.
:::

@@ pieges

- **$\infty-\infty$ n'est pas égal à $0$.** $n^2-n$ tend vers $+\infty$, $(n+1)-n$ tend vers $1$.
- **« Indéterminée » ne veut pas dire « pas de limite ».** Cela veut dire « continue à travailler ».
- **Le signe du zéro.** $\dfrac1{0^+}$ donne $+\infty$, $\dfrac1{0^-}$ donne $-\infty$.
- **Ne garder qu'un terme sans justifier.** On écrit la factorisation.
- **Avec une racine**, l'expression conjuguée aide souvent : $\sqrt{n+1}-\sqrt n=\dfrac1{\sqrt{n+1}+\sqrt n}$.

@@ 1 Sans indétermination

1. $\lim\left(4-\dfrac3n\right)$
2. $\lim\left(n^2+5n\right)$
3. $\lim\dfrac{7}{n+2}$
4. $\lim\left(-2n^3+1\right)$

==

1. **4**. 2. $+\infty$. 3. **0**. 4. $-\infty$.

@@ 2 Avec indétermination

1. $\lim\left(n^2-10n\right)$
2. $\lim\dfrac{5n+1}{2n-3}$
3. $\lim\dfrac{n+4}{n^2+1}$

==

1. $n^2\left(1-\dfrac{10}n\right)$ : $+\infty\times1$, donc $+\infty$.
2. $\dfrac{n(5+\frac1n)}{n(2-\frac3n)}=\dfrac{5+\frac1n}{2-\frac3n}$, donc $\dfrac52$.
3. $\dfrac{n(1+\frac4n)}{n^2(1+\frac1{n^2})}=\dfrac1n\times\dfrac{1+\frac4n}{1+\frac1{n^2}}$, donc $0\times1=$ **0**.

@@ 2 Le coût moyen

Une imprimante 3D coûte 600 €. Chaque pièce coûte ensuite 1,50 €.

1. Exprime le coût moyen $c_n$ d'une pièce quand on en fabrique $n$.
2. Calcule $c_{10}$ et $c_{1000}$.
3. Détermine $\lim c_n$ et interprète.
4. À partir de combien de pièces le coût moyen passe-t-il sous 2 € ?

==

1. $c_n=\dfrac{600+1{,}5n}n=\dfrac{600}n+1{,}5$.
2. $c_{10}=$ **61,50 €** ; $c_{1000}=$ **2,10 €**.
3. $\dfrac{600}n$ tend vers $0$, donc $\lim c_n=$ **1,5**. Pour une très grande production, le prix de la machine ne compte presque plus.
4. $\dfrac{600}n<0{,}5$ équivaut à $n>1200$ : à partir de **1 201** pièces.
%% 600/10+1.5===61.5 && abs(600/1000+1.5-2.1)<1e-9 && 600/1200+1.5===2

@@ retenir

Quatre formes indéterminées : $\infty-\infty$, $0\times\infty$, $\frac\infty\infty$, $\frac00$.
On factorise par le terme dominant, puis on simplifie.
$\frac{\ell}{\infty}$ donne $0$ ; $\frac{1}{0^+}$ donne $+\infty$.

# 9 | Comparaison et gendarmes

> Trouver une limite en encadrant une suite.

Comment trouver la limite de $\dfrac{\cos n}n$ ? $\cos n$ n'a pas de limite, le tableau ne dit rien. On **encadre**.

:::prop Théorème de comparaison
On suppose $u_n\leq v_n$ à partir d'un certain rang.
- Si $u_n\to+\infty$, alors $v_n\to+\infty$ : la suite du dessous pousse vers le haut.
- Si $v_n\to-\infty$, alors $u_n\to-\infty$.
:::

:::prop Théorème des gendarmes
Si $u_n\leq v_n\leq w_n$ à partir d'un certain rang, et si $u_n$ et $w_n$ tendent vers **le même** réel $\ell$, alors $v_n\to\ell$.
:::

:::info Démonstration de la comparaison (à connaître)
Soit $A$ un réel. Comme $u_n\to+\infty$, à partir d'un certain rang $u_n>A$. Comme $v_n\geq u_n$, on a aussi $v_n>A$ à partir d'un certain rang. C'est vrai pour tout $A$ : donc $v_n\to+\infty$.
:::

:::exemple $v_n=\dfrac{\cos n}n$
On sait que $-1\leq\cos n\leq1$. On divise par $n>0$ : $-\dfrac1n\leq v_n\leq\dfrac1n$. Les deux bords tendent vers $0$, donc $v_n\to0$.
:::

:::methode Encadrer
On part toujours de $-1\leq\cos n\leq1$, $-1\leq\sin n\leq1$ ou $-1\leq(-1)^n\leq1$. On construit l'expression **étape par étape**, en surveillant le signe quand on multiplie.
:::

@@ pieges

- **Deux limites différentes.** Si $0\leq v_n\leq1$, on ne peut **rien** conclure sur la limite.
- **Un seul côté suffit pour l'infini**, il en faut **deux** pour une limite finie.
- **Le mauvais côté.** $v_n\leq w_n$ et $w_n\to+\infty$ : aucune information sur $v_n$.
- **Gendarmes et existence.** Le théorème donne deux choses : la limite **existe**, et elle vaut $\ell$.
- **Passer à la limite dans $<$** donne $\leq$ : $\frac1n>0$, mais la limite vaut $0$.

@@ 1 Encadrements directs

1. Pour tout $n\geq1$, $3-\dfrac1n\leq u_n\leq3+\dfrac2n$. Limite de $u_n$ ?
2. Pour tout $n$, $v_n\geq n^2$. Limite de $v_n$ ?
3. Pour tout $n$, $w_n\leq n$. Que dire de la limite de $w_n$ ?

==

1. Les deux bords tendent vers 3 : $u_n\to$ **3** (gendarmes).
2. $n^2\to+\infty$, donc $v_n\to+\infty$ (comparaison).
3. **Rien.** Par exemple $w_n=0$, $w_n=n$ et $w_n=-n$ conviennent toutes.

@@ 2 Construire l'encadrement

1. $u_n=n+2\sin n$. Encadre $u_n$, puis trouve sa limite.
2. $v_n=\dfrac{5+(-1)^n}{n^2}$ pour $n\geq1$. Encadre $v_n$, puis trouve sa limite.

==

1. $-2\leq2\sin n\leq2$, donc $u_n\geq n-2$. Comme $n-2\to+\infty$, $u_n\to+\infty$.
2. $4\leq5+(-1)^n\leq6$, donc $\dfrac4{n^2}\leq v_n\leq\dfrac6{n^2}$. Les bords tendent vers 0 : $v_n\to$ **0**.

@@ 2 Une somme mystérieuse

Pour $n\geq1$ : $S_n=\dfrac1{\sqrt1}+\dfrac1{\sqrt2}+\dots+\dfrac1{\sqrt n}$.

1. Combien y a-t-il de termes ? Quel est le plus petit ?
2. Déduis-en que $S_n\geq\sqrt n$.
3. Quelle est la limite de $S_n$ ? Pourquoi est-ce surprenant ?

==

1. Il y a $n$ termes. Le plus petit est le dernier, $\dfrac1{\sqrt n}$.
2. Chaque terme vaut au moins $\dfrac1{\sqrt n}$, donc $S_n\geq n\times\dfrac1{\sqrt n}=\sqrt n$.
3. $\sqrt n\to+\infty$, donc $S_n\to+\infty$. On ajoute pourtant des nombres de plus en plus proches de $0$ : ils ne diminuent pas assez vite.

@@ retenir

Plus grand qu'une suite qui tend vers $+\infty$ : tend vers $+\infty$.
Coincé entre deux suites de **même** limite $\ell$ : tend vers $\ell$.
Avec $\cos n$, $\sin n$ ou $(-1)^n$ : on encadre entre $-1$ et $1$.

# 10 | La limite de q puissance n

> Connaître la limite d'une suite géométrique et la démontrer.

Une feuille pliée en deux double d'épaisseur. Une balle qui rebondit perd 20 % de hauteur. Dans les deux cas, on étudie $q^n$.

:::prop Limite de $q^n$
| Valeur de $q$ | Limite de $q^n$ |
|---|---|
| $q>1$ | $+\infty$ |
| $q=1$ | $1$ |
| $-1<q<1$ | $0$ |
| $q\leq-1$ | pas de limite |
:::

:::info Démonstration pour $q>1$ (à connaître)
On écrit $q=1+a$ avec $a>0$. L'inégalité de Bernoulli (jour 6) donne $q^n=(1+a)^n\geq1+na$. Or $1+na\to+\infty$. Par comparaison, $q^n\to+\infty$.

**Conséquence pour $0<q<1$** : $\dfrac1q>1$, donc $\left(\dfrac1q\right)^n\to+\infty$, et $q^n$, qui est son inverse, tend vers $0$.
:::

### Somme infinie de termes géométriques

Pour $q\neq1$ : $1+q+\dots+q^n=\dfrac{1-q^{n+1}}{1-q}$. Si $-1<q<1$, alors $q^{n+1}\to0$ et la somme tend vers $\dfrac1{1-q}$.

:::exemple Une tablette de chocolat
On mange la moitié, puis la moitié du reste, et ainsi de suite : $\frac12+\frac14+\frac18+\dots$ On s'approche de $1$, toute la tablette, sans jamais la finir.
:::

@@ pieges

- **$q^n$ avec $q=0{,}99$ tend vers $0$**, même si cela paraît lent. Avec $q=1{,}01$, la limite est $+\infty$.
- **Le facteur devant.** $-3\times2^n\to-\infty$, à cause du signe de $-3$.
- **Plusieurs puissances.** Pour $\dfrac{3^n}{5^n}$, on écrit $\left(\dfrac35\right)^n$.
- **$3^n-5^n$ est une forme indéterminée.** On factorise par la plus grande : $5^n\left(\left(\frac35\right)^n-1\right)\to-\infty$.
- **Le nombre de termes.** $1+q+\dots+q^n$ a $n+1$ termes.

@@ 1 Limites directes

1. $\lim0{,}8^n$
2. $\lim4\times1{,}05^n$
3. $\lim\left(7-3\times0{,}5^n\right)$
4. $\lim(-2)^n$

==

1. **0**. 2. $+\infty$. 3. $7-3\times0=$ **7**. 4. **Pas de limite**.

@@ 2 Le médicament

Un patient reçoit une injection de 10 mg de médicament au départ. Chaque heure, son corps élimine 20 % de la quantité présente, et une perfusion ajoute 1 mg. $u_n$ est la quantité après $n$ heures : $u_0=10$ et $u_{n+1}=0{,}8u_n+1$.

1. Calcule $u_1$ et $u_2$.
2. On pose $v_n=u_n-5$. Montre que $(v_n)$ est géométrique.
3. Exprime $u_n$ en fonction de $n$.
4. Trouve la limite et interprète.

==

1. $u_1=$ **9** et $u_2=$ **8,2**.
2. $v_{n+1}=0{,}8u_n+1-5=0{,}8u_n-4=0{,}8(u_n-5)=0{,}8v_n$. Raison **0,8**, $v_0=5$.
3. $v_n=5\times0{,}8^n$, donc $u_n=$ $5+5\times0{,}8^n$.
4. $0{,}8^n\to0$, donc $u_n\to$ **5**. La quantité se stabilise à 5 mg : ce qui entre compense ce qui sort.
%% abs(0.8*9+1-8.2)<1e-9 && abs(5+5*0.8**2-8.2)<1e-9

@@ 2 La balle qui rebondit

Une balle est lâchée de 2 m. Après chaque rebond, elle remonte à 75 % de la hauteur précédente.

1. Quelle hauteur $h_n$ atteint-elle après le $n$-ième rebond ?
2. Quelle distance totale $D_n$ parcourt-elle jusqu'à la fin de la $n$-ième remontée et redescente ? *Aide : 2 m, puis chaque hauteur compte deux fois.*
3. Vers quelle valeur tend $D_n$ ?

==

1. $h_n=2\times0{,}75^n$ (en mètres).
2. $D_n=2+2(h_1+\dots+h_n)=2+4\left(0{,}75+\dots+0{,}75^n\right)$. La somme entre parenthèses vaut $0{,}75\times\dfrac{1-0{,}75^n}{0{,}25}=3(1-0{,}75^n)$. Donc $D_n=2+12(1-0{,}75^n)$.
3. $0{,}75^n\to0$, donc $D_n\to$ **14 m**. Une infinité de rebonds, mais une distance finie.
%% abs(2+4*0.75-(2+12*(1-0.75)))<1e-9

@@ retenir

$q>1$ : $q^n\to+\infty$. $-1<q<1$ : $q^n\to0$. $q\leq-1$ : pas de limite.
La preuve utilise $q=1+a$ et l'inégalité de Bernoulli.
Si $-1<q<1$, $1+q+q^2+\dots+q^n\to\dfrac1{1-q}$.

# 11 | Croissante et majorée, donc convergente

> Prouver qu'une suite converge sans connaître sa limite.

Imagine un ascenseur qui ne fait que monter, dans un immeuble dont le toit bloque. Il finit forcément par s'approcher d'un étage. C'est un des théorèmes les plus utiles du programme.

:::prop Convergence monotone (admis)
- Une suite **croissante et majorée** converge.
- Une suite **décroissante et minorée** converge.
:::

:::prop Croissante et non majorée
Une suite croissante **non majorée** tend vers $+\infty$.

**Démonstration (à connaître).** Soit $A$ un réel. $(u_n)$ n'est pas majorée par $A$ : il existe un rang $N$ avec $u_N>A$. La suite est croissante : pour tout $n\geq N$, $u_n\geq u_N>A$. C'est vrai pour tout $A$, donc $u_n\to+\infty$.
:::

:::methode Le plan classique
1. Par récurrence, montrer que $(u_n)$ est monotone et bornée.
2. Conclure : elle converge vers un réel $\ell$.
3. Trouver $\ell$ : si $u_{n+1}=f(u_n)$ avec $f$ continue, alors $\ell=f(\ell)$ (jour 23).
:::

:::exemple $u_0=1$, $u_{n+1}=0{,}5u_n+3$
On montre par récurrence que $u_n\leq u_{n+1}\leq6$. La suite est croissante et majorée par 6 : elle converge vers $\ell$. En passant à la limite : $\ell=0{,}5\ell+3$, d'où $\ell=6$.
:::

@@ pieges

- **Le majorant n'est pas forcément la limite.** Majorée par 10 et croissante : elle converge, mais peut-être vers 7.
- **Croissante ne suffit pas**, majorée non plus : $(-1)^n$ est majorée et n'a pas de limite.
- **Résoudre $\ell=f(\ell)$ trop tôt.** On prouve **d'abord** la convergence. Pour $u_{n+1}=2u_n$ avec $u_0=1$, l'équation donne $\ell=0$, alors que la suite tend vers $+\infty$.
- **Un majorant fixe.** « $u_n\leq n$ » ne prouve pas que la suite est majorée : $n$ change.
- **Croissante est minorée** par son premier terme : c'est automatique.

@@ 1 Converge ou pas ?

Que peut-on conclure ?

1. $(u_n)$ est décroissante et positive.
2. $(v_n)$ est croissante et $v_n\leq100$.
3. $(w_n)$ est croissante, et non majorée.
4. $(t_n)$ est majorée par 5.

==

1. Décroissante et minorée par 0 : elle **converge** (vers un réel positif ou nul).
2. Elle **converge**, vers un réel inférieur ou égal à 100.
3. Elle tend vers $+\infty$.
4. **Rien** : il manque la monotonie.

@@ 2 La méthode complète

$u_0=5$ et $u_{n+1}=\dfrac13u_n+2$.

1. Démontre par récurrence que $3\leq u_{n+1}\leq u_n$ pour tout $n$.
2. Pourquoi la suite converge-t-elle ?
3. Trouve sa limite.

==

1. **Initialisation** : $u_1=\dfrac53+2=\dfrac{11}3\approx3{,}67$, et $3\leq\dfrac{11}3\leq5$. Vrai.
  **Hérédité** : si $3\leq u_{n+1}\leq u_n$, on multiplie par $\dfrac13$ et on ajoute 2 : $3\leq u_{n+2}\leq u_{n+1}$. Vrai au rang suivant.
  **Conclusion** : c'est vrai pour tout $n$.
2. Elle est **décroissante** et **minorée par 3**.
3. $\ell=\dfrac13\ell+2$ donne $\dfrac23\ell=2$, soit $\ell=$ **3**.

@@ 2 La somme des inverses des carrés

$S_n=1+\dfrac1{2^2}+\dfrac1{3^2}+\dots+\dfrac1{n^2}$.

1. Montre que $(S_n)$ est croissante.
2. Vérifie que, pour $k\geq2$ : $\dfrac1{k^2}\leq\dfrac1{k-1}-\dfrac1k$.
3. Déduis-en que $S_n\leq2$, puis conclus.

==

1. $S_{n+1}-S_n=\dfrac1{(n+1)^2}>0$ : croissante.
2. $\dfrac1{k-1}-\dfrac1k=\dfrac1{k(k-1)}$. Or $k(k-1)\leq k^2$, donc $\dfrac1{k(k-1)}\geq\dfrac1{k^2}$.
3. On additionne de $k=2$ à $n$. Les termes se simplifient en cascade : il reste $1-\dfrac1n$. Donc $S_n\leq1+1-\dfrac1n\leq2$. La suite est croissante et majorée : elle **converge**. (Euler a montré que la limite est $\frac{\pi^2}6\approx1{,}645$.)

@@ retenir

Croissante et majorée, ou décroissante et minorée : la suite converge.
Croissante et non majorée : elle tend vers $+\infty$.
Un majorant n'est pas forcément la limite.

# 12 | Seuils avec Python, et bilan sur les suites

> Trouver un seuil avec une boucle et réunir les méthodes sur les suites.

« À partir de quand… ? » C'est une question de **seuil**. Une boucle `while` y répond, à condition de savoir qu'elle s'arrêtera.

:::python Le modèle à retenir
```python
def seuil(A):
    n = 0
    u = 1
    while u < A:          # tant que le seuil n'est pas atteint
        u = 1.2*u + 5     # terme suivant
        n = n + 1
    return n
```
Si la suite tend vers $+\infty$, la boucle s'arrête : c'est la définition de la limite.
:::

### La carte des méthodes

| Je veux… | J'utilise… |
|---|---|
| prouver une formule ou un encadrement | une récurrence |
| une limite avec des puissances de $n$ | la factorisation du terme dominant |
| une limite avec $\cos n$ ou $(-1)^n$ | un encadrement |
| une limite avec $q^n$ | la position de $q$ par rapport à 1 et $-1$ |
| prouver la convergence sans formule | monotone et bornée |
| la limite quand $u_{n+1}=f(u_n)$ | $\ell=f(\ell)$, **après** la convergence |

:::methode Suite arithmético-géométrique $u_{n+1}=au_n+b$
1. Résoudre $\ell=a\ell+b$ au brouillon.
2. Poser $v_n=u_n-\ell$ : elle est géométrique de raison $a$.
3. Écrire $u_n=\ell+(u_0-\ell)a^n$.
:::

@@ pieges

- **L'ordre dans la boucle.** On change $u$ **et** $n$, une fois chacun.
- **La mauvaise condition.** On écrit la condition pour **continuer**, pas celle pour s'arrêter.
- **Une boucle infinie.** Si $u_n\to6$, chercher $u_n\geq7$ ne finira jamais.
- **Le décalage.** Que vaut $n$ à la sortie : le premier rang où le seuil est atteint, ou le précédent ? Teste sur un petit cas.
- **Un seuil n'est pas une preuve de limite.**

@@ 1 Lire un programme

```python
n = 0
u = 100
while u > 20:
    u = 0.5*u + 2
    n = n + 1
print(n, u)
```

1. Écris la suite étudiée (premier terme et relation de récurrence).
2. Fais tourner le programme à la main. Qu'affiche-t-il ?

==

1. $u_0=100$ et $u_{n+1}=0{,}5u_n+2$.
2. $u_1=52$, $u_2=28$, $u_3=16$. On s'arrête quand $u\leq20$ : il affiche **3** et **16.0**.
%% 0.5*100+2===52 && 0.5*52+2===28 && 0.5*28+2===16

@@ 2 Les abonnés

Un site a 2 000 abonnés. Chaque mois, il en perd 10 % et en gagne 500. On note $u_n$ le nombre d'abonnés après $n$ mois.

1. Donne $u_0$ et la relation de récurrence.
2. Montre que $v_n=u_n-5000$ est géométrique et exprime $u_n$.
3. Quelle est la limite ? Interprète.
4. Écris une boucle qui donne le premier mois où le site dépasse 4 000 abonnés.

==

1. $u_0=2000$ et $u_{n+1}=0{,}9u_n+500$.
2. $v_{n+1}=0{,}9u_n-4500=0{,}9(u_n-5000)=0{,}9v_n$, avec $v_0=-3000$. Donc $u_n=$ $5000-3000\times0{,}9^n$.
3. $0{,}9^n\to0$ : $u_n\to$ **5 000**. Le site plafonne, car il perd 10 % de 5 000, soit exactement 500.
4. Une solution :
  ```python
  n = 0
  u = 2000
  while u <= 4000:
      u = 0.9*u + 500
      n = n + 1
  print(n)
  ```
  Il affiche **11**.
%% 5000-3000*0.9**10<=4000 && 5000-3000*0.9**11>4000

@@ 2 Sujet de synthèse

$u_0=1$ et $u_{n+1}=\dfrac{4u_n}{u_n+2}$.

1. Calcule $u_1$ et $u_2$.
2. On admet que $1\leq u_n\leq u_{n+1}\leq2$ pour tout $n$. Que peut-on en conclure ?
3. Trouve la limite, en justifiant le choix de la solution.

==

1. $u_1=\dfrac43$ ; $u_2=\dfrac{16/3}{10/3}=\dfrac85$.
2. La suite est croissante et majorée par 2 : elle **converge** vers un réel $\ell$ avec $1\leq\ell\leq2$.
3. $\ell=\dfrac{4\ell}{\ell+2}$ donne $\ell^2+2\ell=4\ell$, soit $\ell(\ell-2)=0$. Donc $\ell=0$ ou $\ell=2$. Comme $\ell\geq1$, $\ell=$ **2**.
%% abs((4*4/3)/(4/3+2)-1.6)<1e-9

@@ retenir

Une boucle `while` cherche un seuil ; elle s'arrête si la suite le dépasse vraiment.
$u_{n+1}=au_n+b$ : on pose $v_n=u_n-\ell$ avec $\ell=a\ell+b$.
D'abord prouver la convergence, ensuite calculer $\ell$.
