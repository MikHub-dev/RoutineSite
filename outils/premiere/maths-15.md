# 58 | Espérance, variance et écart type

> Calculer et interpréter l'espérance et l'écart type d'une variable aléatoire.

Un jeu est-il intéressant ? Est-il risqué ? Deux nombres répondent.

:::def Espérance
$$E(X)=x_1p_1+x_2p_2+\dots+x_kp_k$$
C'est la moyenne qu'on observerait en répétant l'expérience un très grand nombre de fois.
:::

:::exemple Le jeu de dé du jour 57
$E(X)=-2\times\dfrac36+1\times\dfrac26+8\times\dfrac16=\dfrac{-6+2+8}6=\dfrac46\approx0{,}67$. En moyenne, on gagne 67 centimes par partie. Le jeu est **favorable** au joueur. Il serait **équitable** si l'espérance était nulle.
:::

:::def Variance et écart type
$$V(X)=p_1\big(x_1-E(X)\big)^2+\dots+p_k\big(x_k-E(X)\big)^2\qquad\sigma(X)=\sqrt{V(X)}$$
L'écart type mesure la **dispersion** autour de l'espérance. Il a la même unité que $X$.
:::

:::prop Formule de König-Huygens
$V(X)=E(X^2)-\big(E(X)\big)^2$ : la moyenne des carrés, moins le carré de la moyenne. C'est plus rapide à calculer.
:::

:::prop Transformation affine
$E(aX+b)=aE(X)+b$ ; $V(aX+b)=a^2V(X)$ ; $\sigma(aX+b)=|a|\,\sigma(X)$
:::

:::exemple Un calcul complet
$X$ vaut $0$, $1$ ou $4$, avec les probabilités $0{,}5$ ; $0{,}3$ ; $0{,}2$.
$E(X)=0{,}3+0{,}8=1{,}1$. $E(X^2)=0{,}3+3{,}2=3{,}5$. $V(X)=3{,}5-1{,}21=2{,}29$. $\sigma(X)\approx1{,}51$.
:::

@@ pieges

- **L'espérance n'est pas forcément une valeur possible.** Un dé a pour espérance 3,5.
- **La variance n'est jamais négative.** Si tu trouves un nombre négatif, il y a une erreur.
- **$E(X^2)\neq E(X)^2$** en général. C'est même leur différence qui donne la variance.
- **Ajouter $b$ ne change pas la dispersion** : tout se décale de la même façon.
- **Même espérance ne veut pas dire même risque.** Regarde l'écart type.

@@ 1 Calculer

| $x_i$ | $-3$ | $0$ | $5$ |
|---|---|---|---|
| $P(X=x_i)$ | $0{,}5$ | $0{,}2$ | $0{,}3$ |

1. Calcule $E(X)$.
2. Calcule $V(X)$ avec König-Huygens, puis $\sigma(X)$ au centième.

==

1. $-1{,}5+0+1{,}5=$ **0**.
2. $E(X^2)=4{,}5+0+7{,}5=12$, $V(X)=$ **12**, $\sigma(X)\approx$ **3,46**.

@@ 2 Deux placements

Pour 1 000 € placés un an, le gain (en €) suit ces lois.
Placement A : $20$ € ou $40$ €, avec une chance sur deux.
Placement B : $-200$ € avec la probabilité $0{,}4$, ou $200$ € avec la probabilité $0{,}6$.

1. Calcule l'espérance de chaque gain.
2. Calcule l'écart type de chaque gain.
3. Lequel conseiller à une personne prudente ? À une personne qui accepte de risquer ?

==

1. $E(A)=30$ €. $E(B)=-80+120=40$ €.
2. A : écarts de $\pm10$, donc $\sigma=$ **10 €**. B : $E(B^2)=40\,000$, $V=40\,000-1\,600=38\,400$, $\sigma\approx$ **196 €**.
3. Prudente : **A**, gain presque sûr. B rapporte un peu plus en moyenne, mais avec 4 chances sur 10 de perdre 200 €.

@@ 2 Rendre un jeu équitable

On lance deux pièces équilibrées. On reçoit 6 € pour deux piles, 2 € pour une seule pile, rien sinon. $R$ est la somme reçue, $m$ est la mise.

1. Donne la loi de $R$ et calcule $E(R)$ et $\sigma(R)$ au centième.
2. Quelle mise $m$ rend le jeu équitable ?
3. L'organisateur double toutes les sommes reçues. Que deviennent $E(R)$ et $\sigma(R)$ ?

==

1. $P(R=6)=\frac14$, $P(R=2)=\frac12$, $P(R=0)=\frac14$. $E(R)=1{,}5+1=$ **2,50 €**. $E(R^2)=9+2=11$, $V(R)=11-6{,}25=4{,}75$, $\sigma(R)\approx$ **2,18 €**.
2. $E(R-m)=2{,}5-m=0$ : **2,50 €**.
3. Les deux sont **multipliés par 2** : 5 € et environ 4,36 €.
%% abs(Math.sqrt(4.75)-2.179)<0.001

@@ retenir

$E(X)$ : moyenne à long terme. $\sigma(X)$ : dispersion, donc risque.
$V(X)=E(X^2)-E(X)^2$ et $\sigma(X)=\sqrt{V(X)}$.
$E(aX+b)=aE(X)+b$ et $\sigma(aX+b)=|a|\sigma(X)$.

# 59 | Simuler le hasard

> Simuler une variable aléatoire en Python et estimer une probabilité ou une aire.

Quand un calcul est trop difficile, on peut faire l'expérience des milliers de fois… avec un ordinateur.

:::python Les outils
```python
from random import random, randint

randint(1, 6)       # un entier entre 1 et 6, bornes comprises
random()            # un réel entre 0 et 1
random() < 0.3      # vrai avec la probabilité 0,3
```
:::

:::python Moyenne d'un échantillon
```python
def moyenne(n):               # n lancers du jeu de dé (jour 57)
    total = 0
    for i in range(n):
        d = randint(1, 6)
        if d == 6:
            total = total + 8
        elif d >= 4:
            total = total + 1
        else:
            total = total - 2
    return total / n
```
:::

Avec un petit $n$, le résultat varie beaucoup. Avec un grand $n$, il se rapproche de l'espérance, $0{,}67$ ici.

:::prop À quelle distance de l'espérance ?
Pour des échantillons de taille $n$, la moyenne observée $m$ se trouve le plus souvent à moins de $\dfrac{2\sigma}{\sqrt n}$ de l'espérance $\mu$. En simulant, on trouve environ 95 % des échantillons dans ce cas.
:::

Pour diviser l'écart par 2, il faut donc **4 fois plus** de tirages.

### La méthode de Monte-Carlo

On tire des points au hasard dans un carré. La proportion de points tombés dans une figure donne son aire. Avec un quart de disque de rayon 1, on estime $\dfrac\pi4$.

:::python Estimer $\pi$
```python
def estime_pi(n):
    c = 0
    for i in range(n):
        x, y = random(), random()
        if x**2 + y**2 <= 1:
            c = c + 1
    return 4 * c / n
```
:::

@@ pieges

- **Une simulation donne une estimation**, jamais une valeur exacte ni une preuve.
- **Deux exécutions donnent deux résultats différents.** C'est normal.
- **`randint(1, 6)` inclut 6**, alors que `range(1, 6)` s'arrête à 5.
- **`random() < p`** : c'est la façon de simuler un succès de probabilité $p$.
- **Remettre les compteurs à 0** avant la boucle, pas dedans.

@@ 1 Comprendre un programme

```python
def mystere():
    s = 0
    for i in range(3):
        if random() < 0.25:
            s = s + 1
    return s
```

1. Que simule cette fonction ? Pense au QCM du jour 56.
2. Quelles valeurs peut-elle renvoyer ?
3. Quelle est la probabilité qu'elle renvoie 0 ?

==

1. Trois questions répondues au hasard, avec une chance sur 4 de réussite : elle renvoie le **nombre de bonnes réponses**.
2. **0, 1, 2 ou 3**.
3. $0{,}75^3\approx$ **0,42**.

@@ 2 Écrire une simulation

On lance deux dés à 6 faces et on s'intéresse à l'événement « la somme vaut 7 ».

1. Calcule la probabilité exacte.
2. Écris une fonction `frequence(n)` qui simule $n$ lancers et renvoie la fréquence de l'événement.
3. L'élève obtient 0,159 avec $n=1000$. Est-ce surprenant ? (L'écart type d'un essai, qui vaut 1 ou 0, est ici d'environ 0,37.)

==

1. 6 couples sur 36 : $\dfrac16\approx0{,}167$.
2.
  ```python
  def frequence(n):
      c = 0
      for i in range(n):
          if randint(1, 6) + randint(1, 6) == 7:
              c = c + 1
      return c / n
  ```
3. $\dfrac{2\times0{,}37}{\sqrt{1000}}\approx0{,}023$. L'écart observé est $0{,}008$ : **pas surprenant du tout**.
%% abs(Math.sqrt(1/6*5/6)-0.3727)<0.0001 && abs(2*0.37/Math.sqrt(1000)-0.0234)<0.0001

@@ 2 Une aire sous une parabole

On veut estimer l'aire de la zone située entre l'axe des abscisses et la courbe de $f(x)=x^2$, pour $x$ entre 0 et 1.

1. Dans quel carré peut-on tirer des points au hasard ? À quelle condition un point est-il dans la zone ?
2. Adapte `estime_pi` pour obtenir cette aire.
3. Avec 10 000 points, on trouve 3 348 points dans la zone. Donne l'estimation. De quelle fraction simple est-elle proche ?

==

1. Le carré $[0\,;1]\times[0\,;1]$. Le point $(x\,;y)$ est dans la zone si $y\leq x^2$.
2. On change le test en `if y <= x**2:` et on renvoie `c / n`, car le carré a pour aire 1.
3. **0,3348**, proche de $\dfrac13$, qui est la valeur exacte.

@@ retenir

`randint(a, b)` pour un entier, `random() < p` pour un succès de probabilité $p$.
Plus $n$ est grand, plus la moyenne se rapproche de l'espérance : écart typique de l'ordre de $\dfrac{2\sigma}{\sqrt n}$.
Une simulation estime, elle ne prouve pas.

# 60 | Bilan général : prêt pour la première

> Vérifier que l'essentiel des sept chapitres est en place.

Bravo, tu as parcouru tout le programme de spécialité maths de première. Tu ne maîtrises pas encore tout, et c'est normal : le but était de **comprendre** avant d'arriver en classe.

### L'essentiel en une page

| Chapitre | L'idée centrale |
|---|---|
| Second degré | choisir entre forme développée, canonique et factorisée |
| Suites | ajouter (arithmétique) ou multiplier (géométrique) |
| Dérivation | $f'(a)$ : pente, vitesse, limite d'un taux |
| Variations | signe de $f'$, puis tableau, puis extremum |
| Exponentielle | $f'=f$ ; $\mathrm e^{x+y}=\mathrm e^x\mathrm e^y$ ; toujours positive |
| Trigonométrie | abscisse et ordonnée sur le cercle de rayon 1 |
| Produit scalaire | orthogonal équivaut à nul ; Al-Kashi ; cercle |
| Probabilités | arbre, conditionnement, espérance, écart type |

:::methode Pour la rentrée
1. Refais de mémoire ce tableau, sans regarder.
2. Pour chaque ligne qui hésite, relis l'encadré « À retenir » des jours concernés.
3. Refais un exercice ⭐⭐ par chapitre, sans le corrigé.
:::

### Vers la suite

Tout se tient. Les suites et l'exponentielle décrivent la même croissance. La dérivée étudie toutes les fonctions. Le produit scalaire sert en physique pour le travail d'une force. En terminale, tu ajouteras les limites précises, le logarithme et les intégrales.

@@ pieges

- **Aller trop vite sur les signes.** C'est la première cause d'erreurs, à tous les niveaux.
- **Réciter une formule sans vérifier ses conditions** : $q\neq1$, repère orthonormé, événements indépendants, radians.
- **Répondre à côté.** Relis toujours la question après ton calcul.
- **Un résultat impossible doit t'alerter** : probabilité de 1,3, longueur négative, variance négative.

@@ 1 Huit questions, huit chapitres

1. Factorise $x^2-9x+20$.
2. $u_0=5$ et $u_{n+1}=1{,}1u_n$. Exprime $u_n$.
3. Dérive $x^3-6x$.
4. Pour quelles valeurs de $x$ la fonction de la question 3 est-elle décroissante ?
5. Résous $\mathrm e^{x-2}=1$.
6. Donne $\cos\dfrac{3\pi}4$.
7. $\vec u(4\,;-1)$ et $\vec v(2\,;8)$ sont-ils orthogonaux ?
8. $X$ vaut 10 avec la probabilité 0,2 et 0 sinon. Calcule $E(X)$.

==

1. $(x-4)(x-5)$
2. $5\times1{,}1^n$
3. $3x^2-6$
4. $3x^2-6\leq0$ : sur $[-\sqrt2\,;\sqrt2]$
5. $x=2$
6. $-\dfrac{\sqrt2}2$
7. $8-8=0$ : **oui**
8. **2**

@@ 2 La tyrolienne

Dans un repère orthonormé (unité : 1 m), un câble suit la courbe de $f(x)=0{,}01x^2-0{,}8x+30$, pour $x$ entre 0 et 50.

1. À quelle hauteur part-on, et à quelle hauteur arrive-t-on ?
2. Où est le point le plus bas ? Quelle est sa hauteur ?
3. Quelle est la pente du câble au départ ? Quel angle fait-il alors avec l'horizontale, au degré près ? (La pente est la tangente de l'angle.)

==

1. $f(0)=$ **30 m** et $f(50)=25-40+30=$ **15 m**.
2. $f'(x)=0{,}02x-0{,}8$, nulle en $x=40$, négative avant et positive après. $f(40)=16-32+30=$ **14 m**.
3. $f'(0)=-0{,}8$. $\tan\theta=0{,}8$ donne $\theta\approx$ **39°** vers le bas.
%% round(Math.atan(0.8)*180/Math.PI)===39

@@ 2 L'appli de révision

Une appli compte 2 000 utilisateurs. Chaque mois, leur nombre augmente de 10 %. Un utilisateur sur cinq choisit la version payante, à 3 € par mois, indépendamment des autres.

1. Exprime le nombre $u_n$ d'utilisateurs après $n$ mois. Au bout de combien de mois dépasse-t-il 5 000 ?
2. On note $X$ la somme payée chaque mois par un utilisateur choisi au hasard. Donne sa loi, son espérance et son écart type.
3. Quelle recette mensuelle peut-on espérer au bout de 10 mois ?
4. On choisit 3 utilisateurs au hasard. Quelle est la probabilité qu'au moins un paie ?

==

1. $u_n=2000\times1{,}1^n$. $u_9\approx4\,716$ et $u_{10}\approx5\,187$ : **10 mois**.
2. $P(X=3)=0{,}2$ et $P(X=0)=0{,}8$. $E(X)=$ **0,60 €**. $V(X)=0{,}2\times9-0{,}36=1{,}44$ : $\sigma(X)=$ **1,20 €**.
3. $5\,187\times0{,}6\approx$ **3 112 €**.
4. $1-0{,}8^3=$ **0,488**.
%% round(2000*1.1**9)===4716 && round(2000*1.1**10)===5187 && round(5187*0.6)===3112 && abs(1-0.8**3-0.488)<1e-9

@@ retenir

Comprendre l'idée centrale de chaque chapitre vaut mieux que réciter vingt formules.
Vérifier signes, conditions et ordre de grandeur, puis répondre à la question posée.
