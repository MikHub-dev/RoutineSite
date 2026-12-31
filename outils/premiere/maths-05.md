# 14 | Une suite monte ou descend ?

> Déterminer le sens de variation d'une suite.

Pour savoir si une suite monte, il suffit de comparer chaque terme au suivant.

:::def Sens de variation
$(u_n)$ est **croissante** si, pour tout $n$, $u_{n+1}\geq u_n$. Elle est **décroissante** si, pour tout $n$, $u_{n+1}\leq u_n$.
:::

### Trois méthodes

:::methode 1. La différence (marche toujours)
On calcule $u_{n+1}-u_n$ et on étudie son signe. Positif : croissante. Négatif : décroissante.
:::

:::methode 2. La fonction
Si $u_n=f(n)$ et si $f$ est croissante sur $[0\,;+\infty[$, alors $(u_n)$ est croissante. Même chose avec décroissante.
:::

:::methode 3. Le quotient
Si tous les termes sont **strictement positifs**, on compare $\dfrac{u_{n+1}}{u_n}$ à $1$.
:::

### Les suites connues

- Arithmétique : croissante si $r>0$, décroissante si $r<0$.
- Géométrique avec $u_0>0$ : croissante si $q>1$, décroissante si $0<q<1$. Si $q<0$, les signes alternent : elle n'est ni croissante ni décroissante.

:::exemple $u_n=n^2-3n$
$u_{n+1}-u_n=(n+1)^2-3(n+1)-n^2+3n=2n-2$.
C'est négatif pour $n=0$, nul pour $n=1$, positif après. La suite est croissante **à partir du rang 1**.
:::
%% [0,1,5].every(n=>((n+1)**2-3*(n+1))-(n*n-3*n)===2*n-2)

@@ pieges

- **Quelques termes ne prouvent rien.** $u_0<u_1<u_2$ donne une idée, une **conjecture**, pas une démonstration.
- **Le quotient demande des termes positifs.** Avec $-1,-2,-4$, le quotient vaut $2>1$, et pourtant la suite décroît.
- **Géométrique avec $u_0<0$ : tout s'inverse.** Si $u_0=-3$ et $q=2$, la suite décroît.
- **« À partir d'un certain rang » compte.** Une suite peut descendre puis monter.

@@ 1 Reconnaître au premier coup d'œil

Donne le sens de variation, en justifiant en une ligne.

1. $u_n=12-5n$
2. $v_n=3\times1{,}2^n$
3. $w_n=100\times0{,}9^n$
4. $z_n=(-2)^n$

==

1. Arithmétique de raison $-5<0$ : **décroissante**.
2. Géométrique, $v_0=3>0$ et $q=1{,}2>1$ : **croissante**.
3. Géométrique, premier terme positif et $0<0{,}9<1$ : **décroissante**.
4. $1,-2,4,-8$ : **ni croissante ni décroissante**.

@@ 2 Avec la différence

1. Étudie le sens de variation de $u_n=n^2+n+1$.
2. Étudie celui de $v_0=5$ et $v_{n+1}=v_n-n^2-1$.
3. Étudie celui de $w_n=\dfrac{1}{n+1}$.

==

1. $u_{n+1}-u_n=(n+1)^2+(n+1)+1-n^2-n-1=2n+2>0$ : **croissante**.
2. $v_{n+1}-v_n=-(n^2+1)<0$ : **décroissante**. Avec une récurrence, la différence est souvent immédiate.
3. $w_{n+1}-w_n=\dfrac1{n+2}-\dfrac1{n+1}=\dfrac{-1}{(n+1)(n+2)}<0$ : **décroissante**.

@@ 2 Le médicament

Un patient a 200 mg de médicament dans le sang. Chaque heure, il en élimine 15 %. On note $m_n$ la quantité après $n$ heures.

1. Donne $m_n$ en fonction de $n$ et le sens de variation de $(m_n)$.
2. Le médicament n'agit plus sous 60 mg. Avec la calculatrice, trouve après combien d'heures entières cela arrive.
3. Un ami dit : « 15 % par heure, donc tout est éliminé en moins de 7 heures. » Explique son erreur.

==

1. $m_n=200\times0{,}85^n$. $0<0{,}85<1$ et $m_0>0$ : **décroissante**.
2. $m_7\approx64{,}1$ et $m_8\approx54{,}5$ : après **8 heures**.
3. Il raisonne comme si l'on perdait toujours 15 % de la quantité **de départ** (30 mg par heure). En fait, on perd 15 % de ce qui **reste** : la perte diminue et la quantité n'atteint jamais tout à fait zéro.
%% abs(200*0.85**7-64.1)<0.1 && abs(200*0.85**8-54.5)<0.1

@@ retenir

Méthode générale : signe de $u_{n+1}-u_n$.
Arithmétique : signe de $r$. Géométrique à termes positifs : $q$ comparé à $1$.
Calculer quelques termes permet de deviner, pas de prouver.

# 15 | Modéliser : linéaire ou exponentiel ?

> Choisir entre une suite arithmétique et une suite géométrique pour décrire une situation.

Un placement qui rapporte 30 € par an ou 3 % par an ? Une forêt qui perd 50 arbres ou 5 % de ses arbres ? Le bon modèle dépend d'un seul mot.

| On dit | On fait | Suite | Croissance |
|---|---|---|---|
| « 30 € de plus chaque année » | on ajoute 30 | arithmétique | linéaire |
| « 3 % de plus chaque année » | on multiplie par 1,03 | géométrique | exponentielle |

:::exemple Deux placements de 1 000 €
Placement A : +30 € par an, $a_n=1000+30n$. Placement B : +2,5 % par an, $b_n=1000\times1{,}025^n$.

| Années | 0 | 5 | 10 | 20 | 30 |
|---|---|---|---|---|---|
| A (€) | 1 000 | 1 150 | 1 300 | 1 600 | 1 900 |
| B (€) | 1 000 | 1 131 | 1 280 | 1 639 | 2 098 |

A est d'abord meilleur, puis B le dépasse et ne sera plus jamais rattrapé.
:::
%% round(1000*1.025**5)===1131 && round(1000*1.025**10)===1280 && round(1000*1.025**20)===1639 && round(1000*1.025**30)===2098

:::methode À partir de données
- On calcule les **différences** entre termes consécutifs. Presque constantes : modèle arithmétique.
- On calcule les **quotients**. Presque constants : modèle géométrique.
- On teste le modèle sur une donnée qu'on n'a pas utilisée.
:::

Un modèle n'est pas la réalité : aucune population ne croît de 2 % pendant mille ans. On précise toujours sur quelle durée il est raisonnable.

:::prop Taux moyen
Si une grandeur est multipliée par $k$ en $n$ périodes, le taux moyen $t$ par période vérifie $(1+t)^n=k$, soit $1+t=k^{1/n}$.
:::

@@ pieges

- **Diviser le taux global par le nombre d'années est faux.** +44 % en 2 ans, c'est +20 % par an ($1{,}2^2=1{,}44$), pas +22 %.
- **L'exponentielle commence doucement.** Au début, les deux modèles se ressemblent. La différence se voit sur la durée.
- **Données réelles : « presque constant » suffit.** On écrit « environ » et on garde un regard critique.
- **Taux réciproque.** Pour annuler une hausse de 25 %, il faut une baisse de 20 %, car $\frac1{1{,}25}=0{,}8$.

@@ 1 Quel modèle ?

Pour chaque situation, donne le type de suite et sa raison.

1. Une citerne perd 12 L par jour.
2. Un prix augmente de 4 % par an.
3. Une bactérie se divise en deux toutes les 20 minutes (une étape = 20 min).
4. Un glacier recule de 8 % tous les dix ans (une étape = 10 ans).

==

1. **Arithmétique**, $r=-12$.
2. **Géométrique**, $q=1{,}04$.
3. **Géométrique**, $q=2$.
4. **Géométrique**, $q=0{,}92$.

@@ 2 Faire parler les données

Nombre d'abonnés d'une chaîne, en fin de mois :

| Mois | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Abonnés | 2 000 | 2 300 | 2 645 | 3 042 |

1. Calcule les différences, puis les quotients. Quel modèle choisis-tu ?
2. Exprime $a_n$ et prévois le nombre d'abonnés au bout de 12 mois.
3. Ce modèle est-il crédible au bout de 10 ans ? Justifie par un calcul.

==

1. Différences : 300, 345, 397 : elles augmentent. Quotients : $1{,}15$ ; $1{,}15$ ; environ $1{,}15$. Modèle **géométrique** de raison $1{,}15$.
2. $a_n=2000\times1{,}15^n$, et $a_{12}\approx$ **10 700 abonnés**.
3. $a_{120}=2000\times1{,}15^{120}$, soit environ $3{,}8\times10^{10}$ : 38 milliards, plus que la population mondiale. **Non**, la croissance finira par ralentir.
%% round(2000*1.15**12/100)===107 && abs(2000*1.15**120/3.84e10-1)<0.02 && 2300*1.15===2645

@@ 2 Taux moyen

Le prix d'un abonnement passe de 10 € à 12,10 € en 2 ans.

1. Calcule le taux d'évolution global.
2. Calcule le taux annuel moyen $t$, en résolvant $(1+t)^2=1{,}21$.
3. Quelle baisse, en pourcentage, ramènerait le prix à 10 € ? Arrondis à 0,1 %.

==

1. $\dfrac{12{,}10-10}{10}=0{,}21$ : **+21 %**.
2. $1+t=\sqrt{1{,}21}=1{,}1$ (la solution négative est impossible) : **+10 % par an**.
3. Coefficient : $\dfrac{1}{1{,}21}\approx0{,}826$ : une baisse d'environ **17,4 %**.
%% abs(1-1/1.21-0.1736)<0.0001

@@ retenir

On ajoute toujours autant : arithmétique, croissance linéaire. On multiplie toujours par autant : géométrique, croissance exponentielle.
Sur des données : différences constantes ou quotients constants ?
Un modèle a une durée de validité.

# 16 | Vers l'infini : la limite et les seuils

> Deviner la limite d'une suite et trouver à partir de quel rang elle dépasse un seuil.

Que devient une suite quand $n$ devient très grand ? En première, on l'observe avec des calculs et des graphiques, sans démonstration.

### Trois comportements

- **Elle s'approche d'un nombre.** $u_n=2+\dfrac1n$ vaut $2{,}1$ ; $2{,}01$ ; $2{,}001$… Sa limite est $2$. On note $\lim u_n=2$.
- **Elle part à l'infini.** $n^2$ dépasse n'importe quel nombre : sa limite est $+\infty$.
- **Elle n'a pas de limite.** $(-1)^n$ saute sans fin de $1$ à $-1$.

:::prop À connaître (admis)
- Arithmétique : limite $+\infty$ si $r>0$, $-\infty$ si $r<0$.
- Géométrique $q^n$ : limite $0$ si $-1<q<1$, limite $+\infty$ si $q>1$.
:::

### Chercher un seuil

:::python Quand le capital double-t-il ?
```python
def seuil():
    u = 1000
    n = 0
    while u < 2000:       # tant que le seuil n'est pas atteint
        u = u * 1.03
        n = n + 1
    return n              # 24
```
:::
%% 1000*1.03**24>=2000 && 1000*1.03**23<2000

On ne sait pas d'avance combien de tours il faut : on utilise `while`, pas `for`. La condition décrit la situation **tant qu'on n'a pas fini**.

:::exemple Une récurrence qui se stabilise
$u_0=0$ et $u_{n+1}=0{,}5u_n+3$ donne $0$ ; $3$ ; $4{,}5$ ; $5{,}25$ ; $5{,}625$… Les termes semblent s'approcher de $6$. Et si $u_n=6$, alors $u_{n+1}=6$ : le nombre $6$ est un point d'équilibre.
:::

@@ pieges

- **S'approcher n'est pas atteindre.** $2+\frac1n$ ne vaut jamais $2$, et pourtant sa limite est $2$.
- **Croissante ne veut pas dire « tend vers l'infini ».** $2-\frac1n$ est croissante et reste sous $2$.
- **Écrire le contraire de la condition.** Pour atteindre $u\geq2000$, on boucle tant que $u<2000$.
- **Une boucle peut ne jamais finir.** Avec $u=u\times0{,}9$, attendre $u>2000$ bloque le programme.
- **Conjecturer, ce n'est pas prouver.** On écrit « il semble que ».

@@ 1 Deviner la limite

Donne la limite qui semble être celle de chaque suite, ou dis qu'il n'y en a pas.

1. $u_n=5\times0{,}2^n$
2. $v_n=3n-100$
3. $w_n=7-\dfrac{4}{n+1}$
4. $z_n=(-3)^n$

==

1. **0**, car $-1<0{,}2<1$.
2. **$+\infty$** : arithmétique de raison $3>0$.
3. **7** : la fraction devient minuscule.
4. **Pas de limite** : les termes changent de signe et grandissent en taille.

@@ 2 Le lac pollué

Un lac contient 500 kg d'un polluant. Chaque année, 12 % s'élimine naturellement.

1. Exprime $p_n$, la masse restante après $n$ années.
2. Quelle est la limite de $(p_n)$ ? Le lac sera-t-il un jour totalement propre d'après ce modèle ?
3. Écris un programme Python qui donne le nombre d'années pour passer sous 100 kg.
4. Trouve ce nombre avec la calculatrice.

==

1. $p_n=500\times0{,}88^n$.
2. Limite **0**. D'après le modèle, la masse n'est jamais exactement nulle, mais elle devient négligeable.
3.
  ```python
  p = 500
  n = 0
  while p >= 100:
      p = p * 0.88
      n = n + 1
  print(n)
  ```
4. $p_{12}\approx107{,}8$ et $p_{13}\approx94{,}9$ : **13 ans**.
%% 500*0.88**12>100 && 500*0.88**13<100 && abs(500*0.88**12-107.8)<0.1

@@ 2 La médiathèque

Une médiathèque a 1 200 abonnés. Chaque année, 80 % renouvellent leur abonnement et 400 nouveaux arrivent.

1. Écris la relation entre $a_{n+1}$ et $a_n$. Calcule $a_1$, $a_2$, $a_3$.
2. Cherche le nombre $L$ tel que $L=0{,}8L+400$.
3. Quelle semble être la limite de la suite ? Que cela signifie-t-il pour la médiathèque ?

==

1. $a_{n+1}=0{,}8a_n+400$. $a_1=1360$, $a_2=1488$, $a_3\approx1590$.
2. $0{,}2L=400$, donc $L=2000$.
3. La limite semble être **2 000**. Le nombre d'abonnés augmente de moins en moins vite et se stabilise vers 2 000 : les départs (20 % de 2 000, soit 400) compensent alors les arrivées.
%% 0.8*1200+400===1360 && 0.8*1360+400===1488 && abs(0.8*1488+400-1590.4)<1e-9

@@ retenir

$q^n$ tend vers $0$ si $-1<q<1$, vers $+\infty$ si $q>1$.
Pour un seuil : une boucle `while` avec la condition « pas encore atteint ».
Croissante ne veut pas dire infinie.

# 17 | Les listes Python au service des suites

> Créer, lire et parcourir une liste, puis l'utiliser pour étudier une suite.

Une variable garde un seul nombre. Une **liste** en garde autant qu'on veut, dans l'ordre : idéal pour une suite.

### Trois façons de créer une liste

```python
L = [2, 5, 8, 11]                    # en extension : on écrit tout

M = []                               # par ajouts successifs
for n in range(4):
    M.append(3*n + 2)

P = [3*n + 2 for n in range(4)]      # en compréhension
```

Les trois listes sont égales. L'écriture en compréhension ressemble à la notation d'un ensemble. On peut y ajouter une condition : `[n for n in range(20) if n % 3 == 0]` donne les multiples de 3 inférieurs à 20.

### Lire et modifier

| Écriture | Résultat avec L = [2, 5, 8, 11] |
|---|---|
| `L[0]` | 2 (le premier) |
| `L[3]` ou `L[-1]` | 11 (le dernier) |
| `len(L)` | 4 |
| `sum(L)` | 26 |
| `L.append(14)` | ajoute 14 à la fin |
| `L.remove(5)` | enlève le premier 5 rencontré |

### Parcourir

```python
for x in L:                  # x prend chaque valeur
    print(x)

for i in range(len(L)):      # i prend chaque indice
    print(i, L[i])
```

:::exemple Fibonacci
Chaque terme est la somme des deux précédents : $1,1,2,3,5,8\dots$
```python
F = [1, 1]
for i in range(8):
    F.append(F[-1] + F[-2])
```
La liste `F` contient alors 10 termes. Le dernier est 55.
:::

@@ pieges

- **Les indices commencent à 0.** Une liste de 4 éléments a les indices 0, 1, 2, 3. `L[4]` provoque une erreur.
- **Valeur ou indice ?** `for x in L` donne les valeurs, `for i in range(len(L))` donne les positions.
- **`range(n)` s'arrête à $n-1$.**
- **`append` se met sans égal.** `L = L.append(3)` détruit ta liste : on écrit seulement `L.append(3)`.
- **`=` affecte, `==` compare.**

@@ 1 Que contient la liste ?

Donne le contenu de chaque liste, ou la valeur affichée.

1. `A = [2*n for n in range(5)]`
2. `B = [n**2 for n in range(1, 5)]`
3. `C = [n for n in range(10) if n % 2 == 1]`
4. Avec `B` : que valent `B[1]`, `len(B)` et `sum(B)` ?

==

1. `[0, 2, 4, 6, 8]`
2. `[1, 4, 9, 16]`
3. `[1, 3, 5, 7, 9]`
4. `B[1]` vaut **4** (deuxième élément), `len(B)` vaut **4**, `sum(B)` vaut **30**.

@@ 2 La suite de Syracuse

On part d'un entier. S'il est pair, on le divise par 2. S'il est impair, on le multiplie par 3 et on ajoute 1. On recommence jusqu'à 1.

1. Écris à la main la suite qui part de 6.
2. Complète la fonction :

```python
def syracuse(n):
    L = [n]
    while ......... :
        if n % 2 == 0:
            n = n // 2
        else:
            n = .........
        L.append(n)
    return L
```

3. Comment obtenir, à partir de la liste, le nombre d'étapes et la plus grande valeur atteinte ?

==

1. $6,3,10,5,16,8,4,2,1$.
2. `while n != 1:` et `n = 3*n + 1`.
3. Nombre d'étapes : `len(L) - 1` (la valeur de départ n'est pas une étape). Plus grande valeur : `max(L)`, ici 16.

@@ 2 Une épargne en liste

Un livret contient 500 €. Chaque année, il rapporte 2 % puis on verse 100 €.

1. Écris une fonction `epargne(n)` qui renvoie la liste des soldes, de l'année 0 à l'année $n$.
2. Calcule à la main les trois premiers éléments.
3. Écris une instruction qui donne la liste des années où le solde dépasse 1 000 €, avec `S = epargne(10)`.

==

1.
  ```python
  def epargne(n):
      L = [500]
      for i in range(n):
          L.append(L[-1]*1.02 + 100)
      return L
  ```
2. $500$ ; $500\times1{,}02+100=610$ ; $610\times1{,}02+100=722{,}20$.
3. `[i for i in range(len(S)) if S[i] > 1000]`. On a besoin de l'**indice**, car il donne l'année.
%% 500*1.02+100===610 && abs(610*1.02+100-722.2)<1e-9

@@ retenir

Trois façons de créer une liste : tout écrire, `append` dans une boucle, compréhension.
Premier élément : `L[0]`. Dernier : `L[-1]`. Longueur : `len(L)`.
`for` quand on connaît le nombre de tours, `while` pour un seuil.

# 18 | Bilan : second degré, logique et suites

> Revoir les jours 1 à 17 et repérer ce qui n'est pas encore solide.

Pas de nouvelle notion aujourd'hui. Lis chaque question, réponds de tête, puis vérifie. Si tu hésites, retourne au jour indiqué.

### Second degré

- *Trouver le sommet* (jours 2 et 6) : $\alpha=-\dfrac{b}{2a}$, puis $f(\alpha)$.
- *Résoudre $=0$* (jours 3 et 4) : factorisation évidente, sinon $\Delta=b^2-4ac$.
- *Signe* (jour 5) : celui de $a$ à l'extérieur des racines.

### Suites

| | Arithmétique | Géométrique |
|---|---|---|
| Récurrence | $u_{n+1}=u_n+r$ | $u_{n+1}=qu_n$ |
| Terme général | $u_0+nr$ | $u_0q^n$ |
| Somme | nb de termes × moyenne des extrêmes | premier × $\dfrac{1-q^{\text{nb}}}{1-q}$ |
| Modèle | « + 30 € par an » | « + 3 % par an » |

### Logique

- La réciproque est une autre phrase ; la contraposée dit la même chose.
- Un contre-exemple suffit pour démolir une phrase générale.

:::methode Avant de calculer, pose-toi trois questions
- Que cherche-t-on : une valeur, un signe, un rang, un maximum ?
- Quelle forme ou quelle formule répond le plus vite ?
- Mon résultat est-il plausible (signe, ordre de grandeur, unité) ?
:::

@@ pieges

- **$-b$ quand $b$ est négatif** : le signe change.
- **Le nombre de termes** d'une somme : $n-p+1$.
- **Les pourcentages successifs se multiplient.**
- **Le rang du premier terme** : $u_0$ ou $u_1$ ? La formule change.
- **Une solution doit avoir un sens** : on élimine une longueur négative, on arrondit un rang au bon entier.

@@ 1 Questions éclair

1. Quelles sont les racines de $x^2+3x-10$ ?
2. Donne le sommet de la parabole d'équation $y=x^2-8x+1$.
3. $(u_n)$ est arithmétique, $u_0=12$, $r=-2$. Calcule $u_{30}$.
4. $(v_n)$ est géométrique, $v_0=6$, $q=2$. Calcule $v_4$.
5. Combien vaut $1+2+\dots+60$ ?

==

1. Produit $-10$, somme $-3$ : **2 et −5**.
2. $\alpha=4$, $16-32+1=-15$ : **(4 ; −15)**.
3. $12-60=$ **−48**.
4. $6\times16=$ **96**.
5. $\dfrac{60\times61}{2}=$ **1 830**.

@@ 2 Le pont

L'arche d'un pont est une parabole. Sa hauteur au-dessus de l'eau, en mètres, est $h(x)=-0{,}1x^2+2{,}4x-4{,}4$, où $x$ est la distance à la rive gauche.

1. À quelles distances l'arche touche-t-elle l'eau ?
2. Quelle est sa hauteur maximale ?
3. Un bateau large de 8 m et haut de 7 m passe bien au milieu. Peut-il passer ?

==

1. $h(x)=0$ : on multiplie par $-10$ : $x^2-24x+44=0$. Produit $44$, somme $24$ : $x=2$ ou $x=22$. L'arche touche l'eau à **2 m et 22 m** de la rive.
2. $\alpha=12$ (milieu de 2 et 22). $h(12)=-14{,}4+28{,}8-4{,}4=$ **10 m**.
3. Le bateau occupe $x$ de $8$ à $16$. $h(8)=-6{,}4+19{,}2-4{,}4=8{,}4$ m, et $h(16)=8{,}4$ m par symétrie. Entre les deux, l'arche est encore plus haute. $8{,}4>7$ : **oui**, il passe.
%% abs(-14.4+28.8-4.4-10)<1e-9 && abs(-6.4+19.2-4.4-8.4)<1e-9 && 4-48+44===0

@@ 2 Deux offres d'emploi

Offre A : 24 000 € la première année, puis +600 € chaque année. Offre B : 23 000 € la première année, puis +4 % chaque année. On note $a_n$ et $b_n$ le salaire de l'année $n$, avec $n\geq1$.

1. Exprime $a_n$ et $b_n$.
2. Avec la calculatrice, à partir de quelle année le salaire B dépasse-t-il le salaire A ?
3. Compare le total gagné sur 10 ans.

==

1. $a_n=24\,000+600(n-1)$ et $b_n=23\,000\times1{,}04^{\,n-1}$.
2. $a_4=25\,800$ et $b_4\approx25\,872$ ; $a_3=25\,200$ et $b_3\approx24\,877$. À partir de la **4e année**.
3. A : $10\times\dfrac{24\,000+29\,400}{2}=$ **267 000 €**. B : $23\,000\times\dfrac{1-1{,}04^{10}}{1-1{,}04}\approx$ **276 140 €**. L'offre B rapporte plus sur 10 ans.
%% abs(23000*1.04**3-25872)<1 && abs(23000*1.04**2-24877)<1 && abs(23000*(1.04**10-1)/0.04-276140)<5

@@ retenir

Second degré : choisir la forme qui répond à la question.
Suites : on ajoute (arithmétique) ou on multiplie (géométrique).
Si une question éclair t'a bloqué, refais l'exercice ⭐ du jour correspondant.
