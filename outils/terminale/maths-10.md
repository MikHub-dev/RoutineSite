# 52 | Épreuves indépendantes et schéma de Bernoulli

> Modéliser une répétition d'épreuves et calculer la probabilité d'une issue.

On lance un dé, puis une pièce. Le dé n'influence pas la pièce : les épreuves sont **indépendantes**.

:::prop Succession d'épreuves indépendantes
Une issue est une liste $(x_1,x_2,\dots,x_n)$. Sa probabilité est le **produit** des probabilités de chaque $x_i$. Sur un arbre, on multiplie le long du chemin.
:::

:::def Épreuve et loi de Bernoulli
Une épreuve de **Bernoulli** a deux issues : succès $S$ (probabilité $p$) et échec (probabilité $1-p$). La variable $X$ qui vaut 1 en cas de succès et 0 sinon suit la **loi de Bernoulli** de paramètre $p$. $E(X)=p$ et $V(X)=p(1-p)$.
:::

:::def Schéma de Bernoulli
Répétition de $n$ épreuves de Bernoulli **identiques et indépendantes**.
:::

:::exemple Trois tirs, $p=0{,}7$
$P(S\,S\,\overline S)=0{,}7\times0{,}7\times0{,}3=0{,}147$. L'ordre $S\,\overline S\,S$ a la même probabilité : seul compte le **nombre** de succès.
:::

:::methode Rédiger la modélisation
« On répète $n=\dots$ fois une épreuve à deux issues : succès « … » de probabilité $p=\dots$. Les épreuves sont identiques et indépendantes : c'est un schéma de Bernoulli de paramètres $n$ et $p$. »
:::

@@ pieges

- **Tirage sans remise** : les épreuves ne sont **pas** indépendantes. Mais si la population est très grande, on l'assimile à un tirage avec remise.
- **« Au moins un succès »** : on calcule $1-(1-p)^n$.
- **Succès n'est pas « bonne nouvelle »** : « pièce défectueuse » peut être le succès.
- **Le hasard n'a pas de mémoire.** Après 5 fois pile, face a toujours une chance sur deux.
- **Indépendant n'est pas incompatible.** Deux événements incompatibles ne peuvent pas arriver ensemble.

@@ 1 Schéma ou pas ?

Est-ce un schéma de Bernoulli ? Si oui, donne $n$ et $p$.

1. On lance 10 fois un dé et on regarde si on obtient 6.
2. On tire 3 cartes d'un jeu de 32, sans remise, et on regarde si ce sont des as.
3. On interroge 50 personnes au hasard en France, où 16 % des gens sont gauchers.

==

1. **Oui**, $n=10$, $p=\dfrac16$.
2. **Non** : sans remise, les probabilités changent à chaque tirage.
3. **Oui**, $n=50$, $p=0{,}16$ : la population est si grande que les tirages sont presque indépendants.

@@ 2 Le contrôle surprise

Un QCM a 4 questions, avec 3 réponses proposées, une seule juste. Un élève répond au hasard.

1. Modélise la situation.
2. Quelle est la probabilité de tout réussir ? de tout rater ?
3. Quelle est la probabilité d'avoir au moins une bonne réponse ?

==

1. Schéma de Bernoulli, $n=4$, succès « réponse juste », $p=\dfrac13$.
2. $\left(\dfrac13\right)^4=\dfrac1{81}\approx$ **0,012** ; $\left(\dfrac23\right)^4=\dfrac{16}{81}\approx$ **0,198**.
3. $1-\dfrac{16}{81}=\dfrac{65}{81}\approx$ **0,802**.
%% abs(16/81-0.198)<0.001 && abs(65/81-0.802)<0.001

@@ 2 Trois moteurs

Un système de sécurité a $n$ capteurs indépendants. Chacun tombe en panne dans l'année avec la probabilité $0{,}1$. Le système fonctionne si au moins un capteur fonctionne.

1. Avec 2 capteurs, quelle est la probabilité que le système tombe en panne ?
2. Combien de capteurs faut-il pour que cette probabilité soit inférieure à $0{,}000\,01$ ?
3. L'indépendance est-elle réaliste ? Donne un exemple où elle est fausse.

==

1. Les deux en panne : $0{,}1^2=$ **0,01**.
2. $0{,}1^n<10^{-5}$ : $n>5$, donc **6** capteurs.
3. Pas toujours : une **inondation** ou une coupure de courant peut toucher tous les capteurs en même temps. Le risque réel est alors bien plus grand que le calcul.

@@ retenir

Épreuves indépendantes : on multiplie les probabilités.
Schéma de Bernoulli : $n$ épreuves identiques et indépendantes, à deux issues.
Au moins un succès : $1-(1-p)^n$.

# 53 | La loi binomiale

> Calculer la probabilité d'obtenir exactement k succès.

:::prop Loi binomiale
Dans un schéma de Bernoulli de paramètres $n$ et $p$, le nombre $X$ de succès suit la **loi binomiale** $\mathcal B(n\,;p)$ :
$$P(X=k)=\dbinom nkp^k(1-p)^{n-k}$$
pour $k$ de 0 à $n$.
:::

:::info Démonstration (à connaître)
Une issue avec $k$ succès et $n-k$ échecs a pour probabilité $p^k(1-p)^{n-k}$ (on multiplie). Combien y a-t-il de telles issues ? Il faut choisir les places des $k$ succès parmi $n$ : $\binom nk$. On additionne $\binom nk$ probabilités égales.
:::

:::exemple Cinq tirs, $p=0{,}7$
$P(X=3)=\dbinom53\times0{,}7^3\times0{,}3^2=10\times0{,}343\times0{,}09\approx0{,}309$.
:::
%% abs(10*0.343*0.09-0.3087)<1e-9

:::prop Espérance, variance, écart type
$$E(X)=np\qquad V(X)=np(1-p)\qquad\sigma(X)=\sqrt{np(1-p)}$$
:::

:::methode Traduire l'énoncé
| Phrase | Calcul |
|---|---|
| exactement 3 | $P(X=3)$ |
| au plus 3 | $P(X\leq3)$ |
| moins de 3 | $P(X\leq2)$ |
| au moins 3 | $1-P(X\leq2)$ |
| plus de 3 | $1-P(X\leq3)$ |
| entre 3 et 7 inclus | $P(X\leq7)-P(X\leq2)$ |

La calculatrice donne $P(X=k)$ et $P(X\leq k)$ (menu « binomiale », souvent « binomFdp » et « binomFRép »).
:::

@@ pieges

- **Oublier $\binom nk$** : on ne compterait qu'un seul ordre.
- **« Au moins 3 » n'est pas $1-P(X\leq3)$.** Il faut retirer 0, 1 **et 2**, pas 3.
- **Justifier la loi** avant de calculer : identiques, indépendantes, deux issues, $n$ et $p$.
- **L'espérance n'est pas forcément possible** : 3,5 succès en moyenne, c'est normal.
- **Somme des exposants** : $k+(n-k)=n$.

@@ 1 Premier calcul

$X$ suit $\mathcal B(4\,;0{,}5)$.

1. Calcule $P(X=2)$ et $P(X=0)$.
2. Calcule $P(X\geq1)$.
3. Donne $E(X)$ et $\sigma(X)$.

==

1. $6\times0{,}5^4=$ **0,375** ; $0{,}5^4=$ **0,0625**.
2. $1-0{,}0625=$ **0,9375**.
3. $E(X)=$ **2** ; $\sigma(X)=\sqrt1=$ **1**.

@@ 2 Les graines

Une graine germe avec la probabilité 0,8. On en plante 10, indépendamment. $X$ est le nombre de graines qui germent.

1. Justifie que $X$ suit une loi binomiale.
2. Calcule $P(X=8)$ et $P(X=10)$.
3. Calcule la probabilité qu'au moins 9 graines germent.
4. Combien de graines germent en moyenne ?

==

1. 10 épreuves identiques et indépendantes, succès « la graine germe », $p=0{,}8$ : $\mathcal B(10\,;0{,}8)$.
2. $45\times0{,}8^8\times0{,}2^2\approx$ **0,302** ; $0{,}8^{10}\approx$ **0,107**.
3. $P(X=9)=10\times0{,}8^9\times0{,}2\approx0{,}268$. Total : **0,376**.
4. $10\times0{,}8=$ **8**.
%% abs(45*0.8**8*0.04-0.302)<0.0005 && abs(10*0.8**9*0.2+0.8**10-0.3758)<0.0005

@@ 2 Le code correcteur

Un message envoie chaque bit avec un risque d'erreur de 0,1. Pour se protéger, on envoie chaque bit **3 fois**, et on garde la valeur majoritaire.

1. $X$ est le nombre d'erreurs sur les 3 envois. Quelle est sa loi ?
2. Quelle est la probabilité que le bit retenu soit faux ?
3. Le système est-il efficace ? Et si le risque d'erreur était de 0,5 ?

==

1. $\mathcal B(3\,;0{,}1)$.
2. Il est faux si $X\geq2$ : $3\times0{,}1^2\times0{,}9+0{,}1^3=0{,}027+0{,}001=$ **0,028**.
3. Le risque passe de 0,1 à 0,028 : plus de **3 fois moins** d'erreurs. Avec 0,5 : $3\times0{,}125+0{,}125=0{,}5$, aucun gain. Répéter un message totalement brouillé ne sert à rien.
%% abs(0.027+0.001-0.028)<1e-9

@@ retenir

$P(X=k)=\dbinom nkp^k(1-p)^{n-k}$ : places × succès × échecs.
$E(X)=np$ ; $\sigma(X)=\sqrt{np(1-p)}$.
« Au moins $k$ » : $1-P(X\leq k-1)$.

# 54 | Seuils et intervalles avec la loi binomiale

> Prendre une décision en cherchant un seuil.

Un avion a 200 places. Combien de billets vendre, sachant que certains passagers ne viennent pas ? C'est un problème de **seuil**.

:::methode Trois problèmes types
1. **Trouver $k$** : le plus petit $k$ tel que $P(X>k)\leq\alpha$, ou $P(X\leq k)\geq1-\alpha$. On lit la table de la calculatrice.
2. **Trouver $n$** : par exemple $1-(1-p)^n\geq0{,}99$, avec le logarithme.
3. **Trouver un intervalle** $[a\,;b]$ tel que $P(a\leq X\leq b)\geq0{,}95$.
:::

:::exemple Un intervalle à 95 %
$X$ suit $\mathcal B(100\,;0{,}5)$. On prend le plus petit $a$ avec $P(X\leq a)>0{,}025$, et le plus petit $b$ avec $P(X\leq b)\geq0{,}975$. On trouve $[40\,;60]$. En lançant 100 fois une pièce équilibrée, on obtient presque toujours entre 40 et 60 piles.
:::

:::methode Décider
Si le résultat observé est **hors** de l'intervalle, on met en doute l'hypothèse. 65 piles sur 100 ? La pièce est suspecte. Mais il reste un risque de se tromper, d'environ 5 %.
:::

:::python Chercher un seuil
```python
from math import comb

def binom(n, p, k):
    return comb(n, k) * p**k * (1-p)**(n-k)

def seuil(n, p, alpha):     # plus petit k tel que P(X > k) <= alpha
    k = 0
    cumul = binom(n, p, 0)
    while 1 - cumul > alpha:
        k = k + 1
        cumul = cumul + binom(n, p, k)
    return k
```
:::

@@ pieges

- **Diviser par $\ln(1-p)$**, qui est négatif : le sens de l'inégalité change.
- **Arrondir $n$ vers le haut** pour « au moins ».
- **Un rejet n'est pas une preuve** : une pièce équilibrée peut donner 65 piles, mais c'est très rare.
- **Rester dans l'intervalle ne prouve pas** que l'hypothèse est vraie.
- **Vérifier les deux valeurs** autour du seuil : $k$ convient et $k-1$ ne convient pas.

@@ 1 Trouver n

On lance un dé équilibré. Combien de lancers faut-il pour avoir au moins 99 % de chances d'obtenir au moins un 6 ?

==

$1-\left(\dfrac56\right)^n\geq0{,}99\iff\left(\dfrac56\right)^n\leq0{,}01\iff n\geq\dfrac{\ln0{,}01}{\ln\frac56}\approx25{,}3$. Il faut **26** lancers.
%% ceil(log(0.01)/log(5/6))===26

@@ 2 La surréservation

Un minibus a 8 places. Chaque client vient avec la probabilité 0,9, indépendamment. La compagnie vend 10 billets. $X$ est le nombre de clients présents.

1. Quelle est la loi de $X$ ?
2. Calcule la probabilité qu'il y ait trop de monde.
3. Et si elle vend seulement 9 billets ?
4. Que penses-tu de cette stratégie ?

==

1. $\mathcal B(10\,;0{,}9)$.
2. $P(X\geq9)=10\times0{,}9^9\times0{,}1+0{,}9^{10}\approx0{,}387+0{,}349=$ **0,736**.
3. $P(X=9)=0{,}9^9\approx$ **0,387**.
4. Trop risquée : même avec un seul billet en trop, il y a plus d'une chance sur trois de laisser quelqu'un. La surréservation marche mieux pour de **gros** avions, où les absences se compensent.
%% abs(10*0.9**9*0.1+0.9**10-0.736)<0.001 && abs(0.9**9-0.387)<0.001

@@ 2 Le parfumeur

Un parfumeur affirme reconnaître un parfum parmi 2. On lui fait passer 10 essais. S'il répond au hasard, son nombre de succès $X$ suit $\mathcal B(10\,;0{,}5)$.

1. Calcule $P(X\geq8)$ dans ce cas.
2. Il réussit 8 fois. Es-tu convaincu ?
3. Combien de succès faudrait-il exiger pour que le hasard ait moins de 2 % de chances de réussir le test ?

==

1. $\dfrac{45+10+1}{1024}=\dfrac{56}{1024}\approx$ **0,055**.
2. C'est rare au hasard (5,5 %), mais pas exceptionnel : on peut **douter**, et proposer plus d'essais.
3. $P(X\geq9)=\dfrac{11}{1024}\approx0{,}011<0{,}02$ : il faut au moins **9** succès.
%% abs(56/1024-0.0547)<0.0001 && 11/1024<0.02 && 56/1024>0.02

@@ retenir

Trouver $n$ : on isole $(1-p)^n$, puis on prend le logarithme.
Trouver $k$ : on cumule les probabilités jusqu'au seuil.
Un résultat hors de l'intervalle fait **douter** de l'hypothèse, sans la réfuter à coup sûr.

# 55 | Somme de variables aléatoires : l'espérance

> Calculer une espérance en découpant une variable en morceaux simples.

Quelle est la somme moyenne de 10 dés ? Inutile de lister $6^{10}$ cas : chaque dé vaut 3,5 en moyenne, donc la somme vaut 35.

:::def Somme de deux variables
Si $X$ et $Y$ sont définies sur la même expérience, $X+Y$ est la variable qui, à chaque issue, associe la somme des deux valeurs.
:::

:::prop Linéarité de l'espérance
$$E(X+Y)=E(X)+E(Y)\qquad E(aX)=aE(X)\qquad E(aX+b)=aE(X)+b$$
C'est vrai **toujours**, même si $X$ et $Y$ ne sont pas indépendantes.
:::

:::info Espérance de la loi binomiale (à connaître)
$X$ compte les succès. On pose $X_i=1$ si la $i$-ième épreuve est un succès, $0$ sinon. Alors $X=X_1+X_2+\dots+X_n$. Chaque $X_i$ suit une loi de Bernoulli : $E(X_i)=p$. Donc $E(X)=p+p+\dots+p=np$.
:::

:::methode Découper
1. Écrire la variable compliquée comme **somme** de variables simples (souvent valant 0 ou 1).
2. Calculer l'espérance de chacune.
3. Additionner.
:::

:::exemple Les chapeaux
10 personnes reprennent un chapeau au hasard. Combien retrouvent le leur, en moyenne ? On pose $X_i=1$ si la personne $i$ a le sien. $E(X_i)=\dfrac1{10}$. Donc $E(X)=10\times\dfrac1{10}=1$. En moyenne une seule personne, même avec un million de chapeaux !
:::

@@ pieges

- **$E(X\times Y)$ n'est pas $E(X)\times E(Y)$** en général.
- **$E(X^2)\neq E(X)^2$.**
- **$2X$ et $X_1+X_2$ sont différents.** Doubler le résultat d'un dé, ou lancer deux dés : même espérance, mais pas les mêmes valeurs possibles.
- **La mise** : le gain algébrique est « ce qu'on reçoit moins la mise ».
- **Pas besoin d'indépendance** pour l'espérance. Il en faudra pour la variance.

@@ 1 Appliquer la linéarité

$E(X)=4$ et $E(Y)=-1$. Calcule :

1. $E(X+Y)$
2. $E(3X-2)$
3. $E(2X-5Y)$

==

1. **3**. 2. $12-2=$ **10**. 3. $8+5=$ **13**.

@@ 2 Le jeu de la kermesse

On mise 2 €. On lance deux dés équilibrés. On reçoit en euros le tiers de la somme obtenue.

1. $S$ est la somme. Calcule $E(S)$ sans dresser sa loi.
2. Exprime le gain algébrique $G$ avec $S$, puis calcule $E(G)$.
3. Le jeu est-il favorable au joueur ? Quelle mise le rendrait équitable ?

==

1. Chaque dé : $\dfrac{1+2+3+4+5+6}6=3{,}5$. $E(S)=$ **7**.
2. $G=\dfrac S3-2$. $E(G)=\dfrac73-2=\dfrac13\approx$ **0,33 €**.
3. **Oui** : le joueur gagne environ 33 centimes en moyenne. Mise équitable : $\dfrac73\approx$ **2,33 €**.

@@ 2 La collection de cartes

Un paquet de céréales contient une carte au hasard parmi 5 modèles, tous aussi probables. On achète 8 paquets. $X$ est le nombre de modèles **différents** obtenus.

1. On pose $X_1=1$ si on a au moins une fois le modèle 1, $0$ sinon. Calcule $P(X_1=1)$, puis $E(X_1)$.
2. Exprime $X$ avec des variables de ce type et calcule $E(X)$.
3. Les variables $X_1$ et $X_2$ sont-elles indépendantes ? Est-ce gênant ?

==

1. Contraire : aucun modèle 1 en 8 paquets, $0{,}8^8\approx0{,}168$. $E(X_1)=1-0{,}8^8\approx$ **0,832**.
2. $X=X_1+\dots+X_5$ : $E(X)=5\times(1-0{,}8^8)\approx$ **4,16** modèles.
3. **Non** : si le modèle 1 manque, les 8 paquets se partagent entre 4 modèles, et le modèle 2 est plus probable. Ce n'est **pas gênant** : la linéarité reste vraie.
%% abs(5*(1-0.8**8)-4.16)<0.005

@@ retenir

$E(X+Y)=E(X)+E(Y)$, toujours.
Découper en variables 0 ou 1 évite de longs calculs.
Loi binomiale : $E(X)=np$, car $X$ est une somme de $n$ variables de Bernoulli.

# 56 | Variance d'une somme et moyenne d'un échantillon

> Comprendre pourquoi une moyenne varie moins qu'une seule mesure.

Un seul élève mesure une table : il peut se tromper de 1 cm. La moyenne de 100 élèves est bien plus fiable. De combien ? Exactement **10 fois** plus.

:::prop Variance
- $V(aX)=a^2V(X)$ et $\sigma(aX)=|a|\,\sigma(X)$.
- Si $X$ et $Y$ sont **indépendantes** : $V(X+Y)=V(X)+V(Y)$ (admis).
:::

:::info Variance de la loi binomiale (à connaître)
$X=X_1+\dots+X_n$, avec des variables de Bernoulli **indépendantes**, chacune de variance $p(1-p)$. Donc $V(X)=np(1-p)$.
(Pour une Bernoulli : $E(X_i^2)=p$, donc $V(X_i)=p-p^2=p(1-p)$.)
:::

:::prop Échantillon de taille $n$
$X_1,\dots,X_n$ sont indépendantes et de même loi que $X$, d'espérance $\mu$ et d'écart type $\sigma$.
| | Somme $S_n$ | Moyenne $M_n=\frac{S_n}n$ |
|---|---|---|
| Espérance | $n\mu$ | $\mu$ |
| Variance | $n\sigma^2$ | $\frac{\sigma^2}n$ |
| Écart type | $\sqrt n\,\sigma$ | $\frac\sigma{\sqrt n}$ |
:::

**À lire ainsi** : la moyenne vise juste ($\mu$) et se disperse $\sqrt n$ fois moins.

:::exemple Des pommes
Une pomme pèse en moyenne 150 g, avec un écart type de 20 g. Un sac de 25 pommes pèse en moyenne 3 750 g, avec un écart type de $5\times20=100$ g. La masse **moyenne** par pomme a un écart type de $\dfrac{20}5=4$ g.
:::

@@ pieges

- **Les écarts types ne s'additionnent pas**, ce sont les **variances**.
- **$V(X-Y)=V(X)+V(Y)$** (indépendantes) : on ajoute, on ne soustrait pas.
- **$V(2X)=4V(X)$, mais $V(X_1+X_2)=2V(X)$.** Doubler une valeur est plus risqué que faire deux tirages.
- **Pour diviser l'écart type par 2, il faut 4 fois plus de données.**
- **Sans indépendance**, la formule de la somme est fausse.

@@ 1 Appliquer les formules

$X$ et $Y$ sont indépendantes, $V(X)=9$, $V(Y)=16$.

1. $V(X+Y)$ et $\sigma(X+Y)$
2. $\sigma(2X)$
3. $V(3X-Y)$

==

1. **25** et **5** (et non $3+4=7$).
2. $2\times3=$ **6**.
3. $9\times9+16=$ **97**.

@@ 2 L'ascenseur

La masse d'une personne a une espérance de 70 kg et un écart type de 12 kg. Un ascenseur accepte 9 personnes, dont les masses sont indépendantes.

1. Calcule l'espérance et l'écart type de la masse totale.
2. La charge maximale est de 750 kg. À combien d'écarts types de la moyenne se trouve-t-elle ?
3. Cela te semble-t-il sûr ?

==

1. $9\times70=$ **630 kg** ; $\sqrt9\times12=$ **36 kg**.
2. $\dfrac{750-630}{36}\approx$ **3,3** écarts types.
3. Dépasser une moyenne de plus de 3 écarts types est **très rare**. Mais l'indépendance est discutable : une équipe de rugby peut monter ensemble !

@@ 2 Placer son argent

Un placement de 1 000 € rapporte un gain d'espérance 50 € et d'écart type 200 €. Tu as 4 000 €.

1. Stratégie A : tout sur un seul placement (gain $4X$). Espérance et écart type ?
2. Stratégie B : 1 000 € sur 4 placements indépendants du même type. Espérance et écart type ?
3. Laquelle est la moins risquée ? Que faut-il supposer, et est-ce toujours vrai pendant une crise ?

==

1. **200 €** et $4\times200=$ **800 €**.
2. **200 €** et $\sqrt4\times200=$ **400 €**.
3. La **B** : même gain moyen, risque deux fois plus petit. C'est la diversification. On suppose l'**indépendance** ; pendant une crise, tout baisse souvent en même temps, et l'avantage diminue.

@@ retenir

$V(aX)=a^2V(X)$ ; si $X$ et $Y$ sont indépendantes, $V(X+Y)=V(X)+V(Y)$.
Moyenne d'un échantillon : espérance $\mu$, écart type $\dfrac\sigma{\sqrt n}$.
Quatre fois plus de données : deux fois plus de précision.

# 57 | Bienaymé-Tchebychev et concentration

> Majorer la probabilité de s'éloigner de la moyenne.

On ne connaît que la moyenne et l'écart type d'une variable. Peut-on déjà dire quelque chose des valeurs extrêmes ? Oui, grâce à une inégalité valable pour **toutes** les lois.

:::prop Inégalité de Bienaymé-Tchebychev
Pour une variable $X$ d'espérance $\mu$, et pour tout $\delta>0$ :
$$P(|X-\mu|\geq\delta)\leq\dfrac{V(X)}{\delta^2}$$
« La probabilité de s'écarter de la moyenne d'au moins $\delta$ est petite si $\delta$ est grand. »
:::

:::exemple Avec $\delta=2\sigma$
$P(|X-\mu|\geq2\sigma)\leq\dfrac{\sigma^2}{4\sigma^2}=\dfrac14$. **Quelle que soit la loi**, au moins 75 % des valeurs sont à moins de 2 écarts types de la moyenne.
:::

:::prop Inégalité de concentration
Pour la moyenne $M_n$ d'un échantillon de taille $n$ ($V$ est la variance d'une observation) :
$$P(|M_n-\mu|\geq\delta)\leq\dfrac{V}{n\delta^2}$$
C'est la même inégalité, appliquée à $M_n$, dont la variance est $\dfrac Vn$.
:::

:::methode Trouver une taille d'échantillon
On veut une **précision** $\delta$ avec un **risque** $\alpha$ : il suffit que $\dfrac V{n\delta^2}\leq\alpha$, soit
$$n\geq\dfrac V{\alpha\delta^2}$$
:::

:::info Un sondage
Pour une proportion $p$, $V=p(1-p)\leq\dfrac14$. On peut utiliser $\dfrac14$ si $p$ est inconnue : c'est le pire des cas.
:::

@@ pieges

- **C'est une majoration**, souvent très large. La vraie probabilité peut être bien plus petite.
- **$\delta$ au carré.** Deux fois plus de précision demande 4 fois plus de données.
- **Le contraire** : $P(|X-\mu|<\delta)\geq1-\dfrac V{\delta^2}$. Le sens change.
- **Un majorant supérieur à 1** n'apprend rien.
- **$|X-\mu|\geq\delta$** : $X\leq\mu-\delta$ **ou** $X\geq\mu+\delta$, les deux côtés.

@@ 1 Appliquer directement

$X$ a pour espérance 50 et pour variance 16.

1. Majore $P(|X-50|\geq10)$.
2. Minore $P(40<X<60)$.

==

1. $\dfrac{16}{100}=$ **0,16**.
2. C'est le contraire : au moins $1-0{,}16=$ **0,84**.

@@ 2 Comparer avec la réalité

On lance 100 fois une pièce équilibrée. $X$ est le nombre de piles.

1. Donne l'espérance et la variance de $X$.
2. Majore la probabilité que $X$ s'écarte de 50 d'au moins 10.
3. La vraie probabilité est d'environ 0,057. Commente.

==

1. $E(X)=50$ ; $V(X)=100\times0{,}25=25$.
2. $\dfrac{25}{100}=$ **0,25**.
3. L'inégalité est vraie, mais peu précise : elle ne connaît pas la loi. C'est le prix à payer pour marcher avec **toutes** les lois.
%% (()=>{let c=1,s=0;for(let k=0;k<=40;k++){s+=c;c=c*(100-k)/(k+1)}return abs(2*s/2**100-0.0569)<0.0005})()

@@ 2 Organiser un sondage

On veut estimer la proportion $p$ d'élèves qui viennent à vélo, à $0{,}05$ près, avec un risque d'au plus 5 %.

1. Pourquoi peut-on prendre $V=0{,}25$ ?
2. Combien d'élèves suffit-il d'interroger, d'après l'inégalité de concentration ?
3. On veut une précision de $0{,}01$. Combien en faut-il ? Commente.

==

1. $p(1-p)$ est maximal pour $p=0{,}5$, et vaut alors 0,25.
2. $n\geq\dfrac{0{,}25}{0{,}05\times0{,}05^2}=$ **2 000**.
3. $\dfrac{0{,}25}{0{,}05\times0{,}01^2}=$ **50 000** : 5 fois plus précis, **25 fois** plus de réponses. En pratique, d'autres méthodes montrent que des échantillons plus petits suffisent.
%% round(0.25/(0.05*0.0025))===2000 && round(0.25/(0.05*0.0001))===50000

@@ retenir

$P(|X-\mu|\geq\delta)\leq\dfrac{V(X)}{\delta^2}$, pour toute loi.
Pour la moyenne : $\dfrac V{n\delta^2}$, donc $n\geq\dfrac V{\alpha\delta^2}$.
L'inégalité est sûre, mais souvent très large.

# 58 | La loi des grands nombres

> Comprendre pourquoi une fréquence se rapproche d'une probabilité.

Un casino peut perdre une partie. Il ne perd jamais sur un million de parties. La loi des grands nombres est son meilleur employé.

:::prop Loi des grands nombres
$M_n$ est la moyenne d'un échantillon de taille $n$ d'une variable d'espérance $\mu$. Pour tout $\delta>0$ :
$$\lim_{n\to+\infty}P(|M_n-\mu|\geq\delta)=0$$

**Pourquoi ?** $0\leq P(|M_n-\mu|\geq\delta)\leq\dfrac V{n\delta^2}$, et le membre de droite tend vers 0. Gendarmes !
:::

En clair : plus on répète, plus il est improbable que la moyenne observée soit loin de l'espérance.

:::python Le voir en simulant
```python
from random import randint

def moyenne(n):
    s = 0
    for i in range(n):
        s = s + randint(1, 6)
    return s / n

for n in [10, 100, 10000]:
    print(n, moyenne(n))    # se rapproche de 3,5
```
:::

:::info Vérifier l'écart type
On simule $N$ échantillons de taille $n$ et on calcule l'écart type des $N$ moyennes. On trouve une valeur proche de $\dfrac\sigma{\sqrt n}$, comme prévu au jour 56.
:::

:::attention L'erreur du joueur
La loi ne dit **pas** que le hasard compense. Après 10 fois rouge, noir n'est pas « en retard ». Les 10 rouges sont simplement noyés dans les milliers de parties suivantes.
:::

@@ pieges

- **« Tend vers 0 » n'est pas « égal à 0 »** : un écart reste possible, mais de moins en moins probable.
- **La fréquence se rapproche, pas l'effectif.** Après 10 000 lancers, l'écart entre le nombre de piles et 5 000 peut être de 50 ; en proportion, c'est 0,5 %.
- **Il faut l'indépendance** et la même loi.
- **Quelques essais ne prouvent rien.**
- **L'échantillon doit être représentatif** : interroger 10 000 abonnés d'un site de vélo ne mesure pas l'avis des Français.

@@ 1 Vrai ou faux ?

1. Après 5 naissances de garçons, la 6e a plus de chances d'être une fille.
2. En lançant un dé 100 000 fois, la moyenne sera presque sûrement proche de 3,5.
3. La loi des grands nombres garantit exactement 50 % de piles.

==

1. **Faux** : le hasard n'a pas de mémoire.
2. **Vrai** : c'est la loi des grands nombres.
3. **Faux** : la fréquence s'approche de 50 %, sans garantie d'égalité.

@@ 2 La roulette

À la roulette, on mise 1 € sur rouge. On gagne 1 € avec la probabilité $\dfrac{18}{37}$, sinon on perd sa mise.

1. Calcule l'espérance du gain du joueur.
2. Que gagne le casino, en moyenne, sur 1 million de parties ?
3. Pourquoi le casino est-il presque sûr de gagner, alors que chaque partie est incertaine ?

==

1. $\dfrac{18}{37}-\dfrac{19}{37}=-\dfrac1{37}\approx$ **−0,027 €**.
2. $\dfrac{10^6}{37}\approx$ **27 000 €**.
3. Avec un million de parties, la moyenne par partie est presque sûrement très proche de 0,027 €. L'écart type du total n'est que d'environ $\sqrt{10^6}\times1=1\,000$ €, tout petit devant 27 000 €.
%% abs(1e6/37-27027)<1

@@ 2 La marche au hasard

On part de 0. À chaque pas, on avance de 1 ou on recule de 1, avec la même probabilité. $S_n$ est la position après $n$ pas.

1. Calcule l'espérance et la variance d'un pas, puis de $S_n$.
2. Donne l'écart type de $S_{100}$ et de $S_{10\,000}$.
3. Que devient $\dfrac{S_n}n$ quand $n$ grandit ? Et $S_n$ reste-t-il proche de 0 ?

==

1. Un pas : espérance 0, variance $\dfrac{1+1}2=1$. $S_n$ : espérance **0**, variance **n**.
2. **10** et **100**.
3. $\dfrac{S_n}n$ se rapproche de 0 (loi des grands nombres). Mais $S_n$ s'écarte typiquement de $\sqrt n$ : la position **s'éloigne**, alors que la moyenne se stabilise.

@@ retenir

Plus $n$ est grand, plus la moyenne observée a de chances d'être proche de $\mu$.
Preuve : concentration, puis gendarmes.
Le hasard ne compense pas : il se dilue.

# 59 | Bilan de probabilités

> Relier dénombrement, loi binomiale, espérance et concentration.

:::methode Reconnaître la situation
| Je vois… | J'utilise… |
|---|---|
| tirage simultané, équiprobabilité | combinaisons |
| « sachant que », plusieurs étapes | arbre, probabilités conditionnelles |
| $n$ répétitions, deux issues | loi binomiale |
| une moyenne de plusieurs variables | linéarité de l'espérance |
| seulement $\mu$ et $\sigma$ | Bienaymé-Tchebychev |
| « combien faut-il de… ? » | seuil, logarithme ou concentration |
:::

:::prop Rappel de première
- $P_A(B)=\dfrac{P(A\cap B)}{P(A)}$
- **Probabilités totales** : $P(B)=P(A)P_A(B)+P(\overline A)P_{\overline A}(B)$
- $A$ et $B$ indépendants : $P(A\cap B)=P(A)P(B)$
:::

:::exemple Deux idées dans un même exercice
Une usine a deux machines. 60 % des pièces viennent de A (2 % de défauts), 40 % de B (5 %). Probabilité qu'une pièce soit défectueuse : $0{,}6\times0{,}02+0{,}4\times0{,}05=0{,}032$. On prélève ensuite 50 pièces : le nombre de défauts suit $\mathcal B(50\,;0{,}032)$. **La première partie donne le $p$ de la seconde.** C'est la structure la plus classique au bac.
:::

@@ pieges

- **$P_A(B)$ et $P_B(A)$** sont différentes : « malade sachant positif » n'est pas « positif sachant malade ».
- **Oublier de justifier la loi binomiale.**
- **Arrondir trop tôt.** On garde 4 chiffres dans les calculs intermédiaires.
- **Répondre sans phrase** : interprète toujours le nombre dans le contexte.
- **Une probabilité supérieure à 1** : reprends tout.

@@ 1 Choisir l'outil

Quel outil ? Ne calcule pas.

1. La probabilité d'avoir 3 as dans une main de 5 cartes.
2. La probabilité qu'au moins 5 personnes sur 200 aient une maladie touchant 1 % des gens.
3. Le nombre moyen de paires de même couleur dans un tirage compliqué.
4. Un majorant de $P(|X-10|\geq3)$ quand on ne connaît que $V(X)=2$.

==

1. **Combinaisons**.
2. **Loi binomiale** $\mathcal B(200\,;0{,}01)$, avec $1-P(X\leq4)$.
3. **Linéarité de l'espérance**, avec des variables 0 ou 1.
4. **Bienaymé-Tchebychev** : $\dfrac29$.

@@ 2 Le test de dépistage

Une maladie touche 2 % d'une population. Un test est positif chez 95 % des malades et chez 4 % des personnes saines.

1. Calcule la probabilité qu'une personne ait un test positif.
2. Une personne est positive. Quelle est la probabilité qu'elle soit malade ? Commente.
3. On teste 20 personnes au hasard. Quelle est la probabilité qu'au moins une soit positive ?

==

1. $0{,}02\times0{,}95+0{,}98\times0{,}04=0{,}019+0{,}0392=$ **0,0582**.
2. $\dfrac{0{,}019}{0{,}0582}\approx$ **0,33**. Deux positifs sur trois sont en bonne santé : la maladie est rare, et les faux positifs viennent de la foule des personnes saines. Il faut un **second test**.
3. $\mathcal B(20\,;0{,}0582)$ : $1-0{,}9418^{20}\approx$ **0,70**.
%% abs(0.019/0.0582-0.3265)<0.0005 && abs(1-0.9418**20-0.699)<0.002

@@ 2 Le temps d'attente

Un élève attend un premier bus, puis un second. Les durées $X$ et $Y$ (en minutes) sont indépendantes. $E(X)=8$, $V(X)=9$, $E(Y)=6$, $V(Y)=16$.

1. Calcule l'espérance et l'écart type de l'attente totale $T$.
2. Majore la probabilité que $T$ s'écarte de sa moyenne d'au moins 15 minutes.
3. Il part de chez lui avec 29 minutes d'attente prévues. Que peut-on dire de son risque d'être en retard ?

==

1. $E(T)=$ **14 min** ; $V(T)=25$, $\sigma=$ **5 min**.
2. $\dfrac{25}{225}=\dfrac19\approx$ **0,11**.
3. Être en retard signifie $T>29$, soit un écart de plus de 15 minutes, d'un seul côté. Le risque est donc **inférieur à 11 %**, et sans doute bien plus petit.

@@ retenir

Un exercice de bac enchaîne souvent arbre, puis loi binomiale.
On justifie la loi, on calcule, on interprète avec une phrase.
$P_A(B)$ n'est pas $P_B(A)$.

# 60 | Bilan général : prêt pour la Terminale

> Vérifier que l'essentiel de l'année est en place.

Soixante jours, dix chapitres. Voici la carte.

| Chapitre | L'idée à garder |
|---|---|
| Dénombrement | ordre ? répétition ? |
| Suites | récurrence, limites, monotone et bornée |
| Limites | terme dominant, croissances comparées |
| Dérivation | $u'\times(v'\circ u)$, et $f''$ pour la convexité |
| Continuité | TVI et solution unique |
| Logarithme | produit en somme, exposant qui descend |
| Trigonométrie | on lit le cercle |
| Primitives | $y'=ay+b$ : constante, plus $Ce^{ax}$ |
| Intégrales | aire, $F(b)-F(a)$, par parties |
| Espace | vecteur normal, paramètre $t$ |
| Probabilités | binomiale, espérance, grands nombres |

:::methode Pendant une épreuve
1. Lis **tout** le sujet. Commence par l'exercice le plus facile.
2. Une question « montrer que » donne la réponse : si tu bloques, **admets-la** et continue.
3. Contrôle à la calculatrice chaque limite, dérivée ou intégrale.
4. Garde 10 minutes pour relire les conclusions.
:::

:::info Vers les études scientifiques
Les démonstrations apprises cette année (récurrence, $q^n$, $e^x/x^n$, $y'=ay$, projeté orthogonal, loi binomiale) sont le socle des classes préparatoires. Sache les refaire **sans modèle**.
:::

@@ pieges

- **Réviser en relisant.** Refaire un exercice, stylo en main, est bien plus efficace.
- **Négliger la rédaction** : les conditions des théorèmes rapportent des points.
- **Vouloir tout faire.** Trois exercices propres valent mieux que quatre bâclés.
- **Rester 20 minutes** sur une question.
- **Oublier les unités** et le sens concret.

@@ 1 Dix questions éclair

1. $\lim\limits_{n\to+\infty}0{,}3^n$
2. Dérivée de $\ln(x^2+1)$
3. $\dbinom82$
4. Une primitive de $e^{4x}$
5. Un vecteur normal du plan $x-5z+2=0$
6. $E(X)$ si $X$ suit $\mathcal B(30\,;0{,}2)$
7. $\displaystyle\int_0^13x^2\,dx$
8. Solutions de $y'=-y$
9. $\lim\limits_{x\to0^+}x\ln x$
10. Convexité de $e^x$

==

1. **0**. 2. $\dfrac{2x}{x^2+1}$. 3. **28**. 4. $\dfrac{e^{4x}}4$. 5. $(1;0;-5)$. 6. **6**. 7. **1**. 8. $Ce^{-x}$. 9. **0**. 10. **Convexe** sur $\mathbb R$.

@@ 2 Problème d'analyse

$f(x)=x-\ln(x+1)$ sur $[0\,;+\infty[$.

1. Montre que $f$ est croissante, et que $f(x)\geq0$.
2. On pose $u_0=1$ et $u_{n+1}=f(u_n)$. Montre par récurrence que $0\leq u_{n+1}\leq u_n$.
3. Conclus sur la convergence, puis trouve la limite.

==

1. $f'(x)=1-\dfrac1{x+1}=\dfrac x{x+1}\geq0$. $f(0)=0$ et $f$ est croissante, donc $f(x)\geq0$.
2. **Initialisation** : $u_1=1-\ln2\approx0{,}31$, et $0\leq u_1\leq1$. **Hérédité** : si $0\leq u_{n+1}\leq u_n$, on applique $f$ croissante : $f(0)\leq f(u_{n+1})\leq f(u_n)$, soit $0\leq u_{n+2}\leq u_{n+1}$. **Conclusion** : vrai pour tout $n$.
3. Décroissante et minorée par 0 : elle converge vers $\ell\geq0$. $f$ est continue : $\ell=\ell-\ln(\ell+1)$, donc $\ln(\ell+1)=0$ et $\ell=$ **0**.

@@ 2 Problème mêlant les chapitres

Un réservoir se vide. Son volume (en litres) vérifie $V'=-0{,}2V$, avec $V(0)=500$, $t$ en heures.

1. Exprime $V(t)$.
2. Quand reste-t-il 50 L ?
3. Calcule le volume moyen pendant les 5 premières heures.
4. Un capteur tombe en panne chaque jour avec la probabilité 0,02, indépendamment. Quelle est la probabilité qu'il fonctionne 30 jours de suite ?

==

1. $V(t)=500e^{-0{,}2t}$.
2. $e^{-0{,}2t}=0{,}1$ : $t=5\ln10\approx$ **11,5 h**.
3. $\dfrac15\displaystyle\int_0^5500e^{-0{,}2t}\,dt=\dfrac15\left[-2500e^{-0{,}2t}\right]_0^5=500(1-e^{-1})\approx$ **316 L**.
4. $0{,}98^{30}\approx$ **0,545**.
%% abs(5*log(10)-11.51)<0.01 && abs(500*(1-exp(-1))-316)<0.2 && abs(0.98**30-0.545)<0.001

@@ retenir

Tu as vu tout le programme : tu ne découvriras rien, tu approfondiras.
Pour chaque théorème : ses conditions, sa conclusion, un exemple.
Refaire vaut mieux que relire. Bonne année de Terminale !
