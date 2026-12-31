# 1 | Compter sans énumérer : le principe multiplicatif

> Choisir entre additionner et multiplier pour compter des possibilités.

Combien de codes à 4 chiffres ? Combien de menus possibles ? On ne fait pas la liste : on **raisonne**.

:::def Ensemble, cardinal, k-uplet
- Le **cardinal** d'un ensemble fini est son nombre d'éléments.
- Un **k-uplet** est une liste **ordonnée** de $k$ éléments, avec répétition possible. $(2,5,2)$ est un triplet.
- $A\times B$ est l'ensemble des couples $(a,b)$ avec $a$ dans $A$ et $b$ dans $B$.
:::

:::prop Les deux principes
- **Additif** : si $A$ et $B$ n'ont aucun élément commun, leur réunion a $\text{card}(A)+\text{card}(B)$ éléments. C'est un « **ou** ».
- **Multiplicatif** : $A\times B$ a $\text{card}(A)\times\text{card}(B)$ éléments. C'est un « **et ensuite** ».
- Un ensemble à $n$ éléments donne $n^k$ k-uplets.
:::

:::exemple Un code de téléphone
Quatre chiffres, chacun parmi 10 : $10^4=10\,000$ codes.
:::
%% 10**4===10000

### Combien de parties dans un ensemble ?

Pour construire une partie d'un ensemble à $n$ éléments, on répond « oui » ou « non » à chaque élément. Cela fait $2\times2\times\dots\times2=2^n$ parties, en comptant l'ensemble vide et l'ensemble entier.

:::methode Avant de calculer
1. Décrire **un** résultat possible avec des mots.
2. L'ordre compte-t-il ? Peut-on répéter ?
3. Découper en étapes (on multiplie) ou en cas séparés (on additionne).
:::

@@ pieges

- **Additionner au lieu de multiplier.** 3 entrées puis 4 plats : $12$ menus, pas $7$.
- **Des cas qui se recouvrent.** Si un résultat est dans deux cas, on le compte deux fois. Il faut alors retirer l'intersection : $\text{card}(A\cup B)=\text{card}(A)+\text{card}(B)-\text{card}(A\cap B)$.
- **Confondre $n^k$ et $k^n$.** L'exposant est le nombre d'**étapes**.
- **« Au moins un ».** On compte souvent plus vite le contraire : total moins « aucun ».
- **Couple et ensemble.** $(1,2)\neq(2,1)$, mais $\{1,2\}=\{2,1\}$.

@@ 1 Compter des listes

1. Un menu propose 3 entrées, 4 plats et 2 desserts. Combien de repas complets ?
2. Combien de mots de 5 lettres (avec ou sans sens) avec l'alphabet de 26 lettres ? Laisse une puissance.
3. Combien de parties possède un ensemble de 6 éléments ?

==

1. $3\times4\times2=$ **24** repas.
2. Un mot est un 5-uplet de lettres : $26^5$, soit **11 881 376** mots.
3. $2^6=$ **64** parties.
%% 26**5===11881376

@@ 2 Le mot de passe

Un mot de passe a 6 caractères, chacun choisi parmi 26 lettres minuscules et 10 chiffres.

1. Combien y a-t-il de mots de passe ?
2. Combien ne contiennent aucun chiffre ?
3. Combien contiennent **au moins un** chiffre ?
4. Un robot teste un milliard de mots par seconde. Combien de temps lui faut-il pour tout essayer ?

==

1. $36^6=$ **2 176 782 336**.
2. $26^6=$ **308 915 776**.
3. Total moins « aucun chiffre » : $36^6-26^6=$ **1 867 866 560**.
4. Environ $2{,}2$ milliards de tests : un peu plus de **2 secondes**. Un mot de passe si court ne protège pas.
%% 36**6===2176782336 && 26**6===308915776 && 36**6-26**6===1867866560

@@ 2 Deux langues

Dans une classe de 30 élèves, 18 étudient l'espagnol, 14 l'allemand et 5 les deux.

1. Combien étudient au moins une de ces langues ?
2. Combien n'en étudient aucune ?
3. On choisit un délégué qui fait de l'espagnol, puis un suppléant qui n'en fait pas. Combien de choix ?

==

1. $18+14-5=$ **27** : sans le « $-5$ », les élèves des deux groupes seraient comptés deux fois.
2. $30-27=$ **3**.
3. 18 choix **et ensuite** $30-18=12$ choix : $18\times12=$ **216**.
%% 18+14-5===27 && 18*12===216

@@ retenir

« Ou » sans recouvrement : on additionne. « Et ensuite » : on multiplie.
$n^k$ listes ordonnées de $k$ éléments avec répétition ; $2^n$ parties d'un ensemble à $n$ éléments.
« Au moins un » : total moins « aucun ».

# 2 | Ranger dans l'ordre : permutations et factorielle

> Compter les listes ordonnées sans répétition et utiliser la factorielle.

Trois amis montent sur un podium. Il y a 3 choix pour l'or, puis 2 pour l'argent, puis 1 pour le bronze : $3\times2\times1=6$ podiums.

:::def Factorielle
Pour $n\geq1$, $n!=n\times(n-1)\times\dots\times2\times1$. Par convention, $0!=1$.
$1!=1$, $2!=2$, $3!=6$, $4!=24$, $5!=120$, $6!=720$.
:::

:::prop Listes sans répétition
Avec un ensemble à $n$ éléments :
- une **permutation** range **tous** les éléments : il y en a $n!$ ;
- une liste ordonnée de $k$ éléments **distincts** ($k\leq n$) : il y en a
$$n(n-1)\cdots(n-k+1)=\dfrac{n!}{(n-k)!}$$
:::

:::exemple Une course à 8 coureurs
Podiums possibles : $8\times7\times6=336$. Classements complets : $8!=40\,320$.
:::
%% 8*7*6===336 && 8*7*6*5*4*3*2===40320

### Simplifier une factorielle

On n'effectue presque jamais tout le calcul : $\dfrac{10!}{8!}=10\times9=90$, car $10!=10\times9\times8!$.

:::python Engendrer une permutation au hasard
```python
from random import randint

def permutation(n):
    urne = list(range(1, n + 1))
    p = []
    while urne != []:
        i = randint(0, len(urne) - 1)
        p.append(urne.pop(i))    # on retire l'élément tiré
    return p
```
:::

@@ pieges

- **$0!=1$, pas $0$.** Il y a une seule façon de ranger « rien ».
- **Une factorielle ne se distribue pas.** $(2+3)!=120$, mais $2!+3!=8$.
- **Le nombre de facteurs.** Pour $k$ places, il y a $k$ facteurs : $8\times7\times6$ pour 3 places.
- **Avec ou sans remise ?** Si l'on peut reprendre le même élément, c'est $n^k$.
- **Des éléments identiques.** Pour les anagrammes de « ELLE », $4!$ compte plusieurs fois le même mot.

@@ 1 Calculer vite

1. Calcule $\dfrac{7!}{5!}$ et $\dfrac{12!}{11!}$.
2. De combien de façons peut-on ranger 5 livres différents sur une étagère ?
3. Combien de mots de 3 lettres **différentes** avec l'alphabet ?

==

1. $7\times6=$ **42** et **12**.
2. $5!=$ **120**.
3. $26\times25\times24=$ **15 600**.
%% 26*25*24===15600

@@ 2 Le bureau du club

Un club de 12 membres élit un président, un secrétaire et un trésorier. Personne ne cumule deux postes.

1. Combien de bureaux possibles ?
2. Alex veut absolument être président. Combien de bureaux restent possibles ?
3. Combien de bureaux contiennent Alex, à n'importe quel poste ?

==

1. $12\times11\times10=$ **1 320**.
2. Il reste 2 postes et 11 personnes : $11\times10=$ **110**.
3. Trois postes possibles pour Alex, puis 110 façons : **330**. Vérification : sans Alex, $11\times10\times9=990$, et $990+330=1\,320$.
%% 12*11*10===1320 && 11*10*9+330===1320

@@ 2 Anagrammes

1. Combien d'anagrammes du mot MATHS ?
2. Combien commencent par une consonne ?
3. Dans combien le A et le M sont-ils côte à côte ? *Aide : colle les deux lettres.*
4. Combien d'anagrammes du mot ELLE ? *Aide : numérote les lettres identiques.*

==

1. Cinq lettres différentes : $5!=$ **120**.
2. 4 consonnes possibles, puis $4!$ : $4\times24=$ **96**.
3. Le bloc « AM » et 3 autres lettres : $4!=24$ rangements. Le bloc s'écrit AM ou MA : $24\times2=$ **48**.
4. $4!=24$ rangements avec des lettres numérotées. Chaque mot apparaît $2!\times2!=4$ fois. Il reste $24\div4=$ **6** mots.
%% 4*24===96 && 24*2===48 && 24/4===6

@@ retenir

$n!=n\times(n-1)\times\dots\times1$ compte les façons de ranger $n$ objets, et $0!=1$.
Listes ordonnées de $k$ éléments distincts : $\dfrac{n!}{(n-k)!}$, soit $k$ facteurs.
Avant de compter : ordre ? répétition ?

# 3 | Choisir sans ordre : les combinaisons

> Compter les groupes de k éléments et calculer un coefficient binomial.

Choisir 3 élèves pour nettoyer le tableau : l'ordre n'a aucune importance. {Ali, Zoé, Tom} et {Tom, Ali, Zoé} sont le même groupe. Il faut donc compter autrement.

:::def Combinaison
Une **combinaison** de $k$ éléments est une **partie** à $k$ éléments. Leur nombre, dans un ensemble à $n$ éléments, se note $\dbinom nk$ et se lit « $k$ parmi $n$ ».
:::

### D'où vient la formule ?

Chaque groupe de $k$ éléments peut être rangé de $k!$ façons. Les listes ordonnées sont donc $k!$ fois plus nombreuses que les groupes. D'où, pour $0\leq k\leq n$ :
$$\dbinom nk=\dfrac{n!}{k!\,(n-k)!}=\dfrac{n(n-1)\cdots(n-k+1)}{k!}$$

:::exemple Trois élèves parmi 10
$\dbinom{10}3=\dfrac{10\times9\times8}{3\times2\times1}=\dfrac{720}6=120$.
:::
%% 10*9*8/6===120

:::prop Valeurs à connaître
- $\dbinom n0=\dbinom nn=1$ ; $\dbinom n1=n$ ; $\dbinom n2=\dfrac{n(n-1)}2$.
- **Symétrie** : $\dbinom nk=\dbinom n{n-k}$. Choisir ceux qui viennent, c'est choisir ceux qui restent.
:::

:::methode Quel outil choisir ?
| Ordre ? | Répétition ? | Nombre |
|---|---|---|
| oui | oui | $n^k$ |
| oui | non | $\frac{n!}{(n-k)!}$ |
| non | non | $\binom nk$ |
:::

@@ pieges

- **$\binom nk$ n'est pas la fraction $\frac nk$.** $\binom62=15$, pas $3$.
- **Oublier de diviser par $k!$.** On compterait chaque groupe plusieurs fois.
- **« Et » entre deux choix.** Choisir 2 filles **et** 1 garçon : on **multiplie** les deux combinaisons.
- **« Au moins ».** Passe par l'événement contraire, ou additionne des cas bien séparés.
- **Un rôle différent, c'est un ordre.** Président et trésorier : ce n'est plus une combinaison.

@@ 1 Calculs directs

1. Calcule $\dbinom62$, $\dbinom73$ et $\dbinom{20}{19}$.
2. Dix personnes se serrent toutes la main une fois. Combien de poignées de main ?
3. Combien de mains de 5 cartes dans un jeu de 32 ?

==

1. $\dfrac{6\times5}2=$ **15** ; $\dfrac{7\times6\times5}6=$ **35** ; par symétrie $\dbinom{20}1=$ **20**.
2. Une poignée de main est une paire : $\dbinom{10}2=$ **45**.
3. $\dbinom{32}5=$ **201 376**.
%% 32*31*30*29*28/120===201376

@@ 2 L'équipe mixte

On forme une équipe de 5 élèves dans un groupe de 7 filles et 6 garçons.

1. Combien d'équipes en tout ?
2. Combien avec exactement 3 filles ?
3. Combien avec au moins une fille ?

==

1. $\dbinom{13}5=$ **1 287**.
2. 3 filles parmi 7 **et** 2 garçons parmi 6 : $35\times15=$ **525**.
3. Équipes sans fille : $\dbinom65=6$. Donc $1287-6=$ **1 281**.
%% 13*12*11*10*9/120===1287 && 35*15===525

@@ 2 Les chemins de la fourmi

Une fourmi va du coin en bas à gauche au coin en haut à droite d'un quadrillage de 4 cases de large et 3 de haut. Elle avance seulement vers la droite (D) ou vers le haut (H).

1. Écris un trajet possible avec des D et des H. Combien de lettres contient-il ?
2. Explique pourquoi choisir un trajet revient à choisir la place des H. Combien de trajets ?
3. Elle doit passer par le point situé à 2 cases à droite et 1 case en haut du départ. Combien de trajets ?

==

1. Par exemple DDHDHHD : toujours **7** lettres, 4 D et 3 H.
2. Quand on connaît la place des 3 H parmi 7, le reste est fait de D. Il y a $\dbinom73=$ **35** trajets.
3. Jusqu'au point : 3 pas dont 1 H, $\dbinom31=3$. Ensuite : 4 pas dont 2 H, $\dbinom42=6$. Au total $3\times6=$ **18** trajets.
%% 7*6*5/6===35 && 3*6===18

@@ retenir

$\dbinom nk$ compte les groupes de $k$ éléments parmi $n$, sans ordre ni répétition.
$\dbinom nk=\dfrac{n!}{k!(n-k)!}$ et $\dbinom nk=\dbinom n{n-k}$.
Ordre : on ne divise pas. Pas d'ordre : on divise par $k!$.

# 4 | Le triangle de Pascal

> Utiliser la relation de Pascal et démontrer que la somme d'une ligne vaut 2 puissance n.

Peut-on obtenir les coefficients binomiaux sans aucune multiplication ? Oui, avec des additions.

:::prop Relation de Pascal
Pour $1\leq k\leq n-1$ :
$$\dbinom nk=\dbinom{n-1}{k-1}+\dbinom{n-1}k$$
:::

:::info Démonstration (à connaître)
On isole un élément $a$ de l'ensemble à $n$ éléments. Une partie à $k$ éléments :
- soit contient $a$ : il reste $k-1$ éléments à choisir parmi $n-1$, soit $\binom{n-1}{k-1}$ parties ;
- soit ne contient pas $a$ : on choisit $k$ éléments parmi $n-1$, soit $\binom{n-1}k$ parties.

Les deux cas sont séparés : on additionne.
:::

### Le triangle

Chaque nombre est la somme de celui du dessus et de son voisin de gauche.

| $n$ | $k=0$ | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| 0 | 1 | | | | | |
| 1 | 1 | 1 | | | | |
| 2 | 1 | 2 | 1 | | | |
| 3 | 1 | 3 | 3 | 1 | | |
| 4 | 1 | 4 | 6 | 4 | 1 | |
| 5 | 1 | 5 | 10 | 10 | 5 | 1 |

:::prop Somme d'une ligne
$$\dbinom n0+\dbinom n1+\dots+\dbinom nn=2^n$$
**Preuve.** On compte de deux façons toutes les parties d'un ensemble à $n$ éléments. En répondant oui ou non à chaque élément : $2^n$. En triant selon le nombre $k$ d'éléments : la somme des $\binom nk$.
:::

:::python Une ligne après l'autre
```python
def ligne(n):
    L = [1]
    for i in range(n):
        L = [1] + [L[j] + L[j+1] for j in range(len(L)-1)] + [1]
    return L
```
:::

@@ pieges

- **La première ligne est la ligne 0**, et la première colonne est $k=0$.
- **Le mauvais voisin.** $\binom52$ s'obtient avec $\binom41$ et $\binom42$, à la ligne du dessus.
- **Une vérification n'est pas une preuve.** Voir que la ligne 5 a pour somme 32 ne démontre pas la formule pour tout $n$.
- **Compter de deux façons** : il faut bien compter **le même** ensemble.

@@ 1 Lire et compléter

1. Écris la ligne $n=6$ à partir de la ligne 5.
2. Lis $\dbinom62$ et $\dbinom64$. Pourquoi sont-ils égaux ?
3. Vérifie la somme de cette ligne.

==

1. **1, 6, 15, 20, 15, 6, 1**.
2. Ils valent **15**. C'est la symétrie : $\binom62=\binom6{6-2}$.
3. $1+6+15+20+15+6+1=64=2^6$.
%% 1+6+15+20+15+6+1===64

@@ 2 Démontrer par le calcul

On veut retrouver la relation de Pascal pour $k=2$, avec $n\geq3$.

1. Écris $\dbinom{n-1}1$ et $\dbinom{n-1}2$ en fonction de $n$.
2. Calcule leur somme et conclus.

==

1. $\dbinom{n-1}1=n-1$ et $\dbinom{n-1}2=\dfrac{(n-1)(n-2)}2$.
2. $n-1+\dfrac{(n-1)(n-2)}2=\dfrac{(n-1)\left(2+n-2\right)}2=\dfrac{n(n-1)}2=\dbinom n2$. La relation est vraie pour $k=2$.

@@ 2 La pizzeria

Une pizzeria propose 8 garnitures. On peut en prendre autant qu'on veut, même aucune.

1. Combien de pizzas différentes ?
2. Combien avec exactement 3 garnitures ?
3. Combien avec au moins 2 garnitures ?
4. La pizzeria veut annoncer « plus de 1000 pizzas ». Combien de garnitures lui faut-il au minimum ?

==

1. $2^8=$ **256**.
2. $\dbinom83=$ **56**.
3. On retire celles à 0 ou 1 garniture : $256-1-8=$ **247**.
4. $2^9=512$ et $2^{10}=1024$ : il faut **10** garnitures.
%% 2**8-9===247 && 8*7*6/6===56

@@ retenir

$\dbinom nk=\dbinom{n-1}{k-1}+\dbinom{n-1}k$ : avec $a$, ou sans $a$.
$\displaystyle\sum_{k=0}^n\dbinom nk=2^n$ : toutes les parties, triées par taille.
Compter le même ensemble de deux façons donne une égalité.

# 5 | Bilan : choisir la bonne façon de compter

> Reconnaître le bon modèle de dénombrement et relier dénombrement et probabilités.

Le calcul est rarement difficile. Le vrai travail est de **reconnaître** la situation.

:::methode Trois questions, une réponse
1. À quoi ressemble **un** résultat ? Une liste ? Un groupe ?
2. L'**ordre** change-t-il le résultat ?
3. Peut-on **répéter** un élément ?
:::

| Situation | Modèle | Nombre |
|---|---|---|
| Digicode, dés, tirage avec remise | liste avec répétition | $n^k$ |
| Podium, tirage sans remise ordonné | liste sans répétition | $\frac{n!}{(n-k)!}$ |
| Tout ranger | permutation | $n!$ |
| Équipe, main de cartes, tirage simultané | combinaison | $\binom nk$ |
| Choisir un groupe de taille libre | partie | $2^n$ |

### Du dénombrement à la probabilité

Quand tous les résultats ont la même chance :
$$P(A)=\dfrac{\text{nombre de cas favorables}}{\text{nombre de cas possibles}}$$

:::exemple Deux as
On tire 2 cartes d'un jeu de 32. $P(\text{2 as})=\dfrac{\binom42}{\binom{32}2}=\dfrac6{496}\approx0{,}012$.
:::
%% 32*31/2===496 && abs(6/496-0.0121)<0.0001

:::attention Un raisonnement utile : l'absurde
Avec 13 personnes, deux au moins sont nées le même mois. Sinon, il y aurait 13 mois différents, ce qui est impossible.
:::

@@ pieges

- **Mélanger les modèles.** Le haut et le bas de la fraction doivent compter la même sorte d'objets : deux listes ordonnées, ou deux groupes.
- **Des cas qui n'ont pas la même chance.** Avec deux dés, la somme 7 et la somme 12 ne sont pas équiprobables.
- **Compter deux fois.** « On choisit un as, puis 4 cartes quelconques » compte plusieurs fois les mains à deux as.
- **Oublier de vérifier.** Une probabilité dépasse 1 ? Le dénombrement est faux.

@@ 1 Quel modèle ?

Donne le modèle, puis le nombre.

1. Tirer 3 boules à la fois dans une urne de 9 boules.
2. Lancer 4 fois un dé.
3. Donner l'or, l'argent et le bronze à 3 personnes parmi 9.
4. Ranger 6 personnes en file.

==

1. Combinaison : $\dbinom93=$ **84**.
2. Liste avec répétition : $6^4=$ **1 296**.
3. Liste sans répétition : $9\times8\times7=$ **504**.
4. Permutation : $6!=$ **720**.
%% 9*8*7/6===84 && 6**4===1296

@@ 2 Contrôle qualité

Un carton contient 20 ampoules, dont 3 défectueuses. On en prélève 4 au hasard, en même temps.

1. Combien de prélèvements possibles ?
2. Quelle est la probabilité de n'avoir aucune ampoule défectueuse ?
3. Quelle est la probabilité d'en avoir exactement une ?

==

1. $\dbinom{20}4=$ **4 845**.
2. 4 bonnes parmi 17 : $\dfrac{\binom{17}4}{4845}=\dfrac{2380}{4845}\approx$ **0,491**.
3. 1 mauvaise parmi 3 et 3 bonnes parmi 17 : $\dfrac{3\times680}{4845}=\dfrac{2040}{4845}\approx$ **0,421**.
%% 20*19*18*17/24===4845 && 17*16*15*14/24===2380 && 17*16*15/6===680 && abs(2380/4845-0.491)<0.001 && abs(2040/4845-0.421)<0.001

@@ 2 Le paradoxe des anniversaires

On suppose qu'une année a 365 jours, tous aussi probables. On réunit 5 personnes.

1. Combien de listes de 5 dates d'anniversaire ?
2. Combien de listes de 5 dates toutes différentes ?
3. Déduis-en la probabilité qu'au moins deux personnes aient le même anniversaire.
4. Avec 23 personnes, cette probabilité dépasse 0,5. Pourquoi est-ce surprenant, et comment l'expliquer ?

==

1. $365^5$.
2. $365\times364\times363\times362\times361$.
3. $1-\dfrac{365\times364\times363\times362\times361}{365^5}\approx$ **0,027**.
4. On pense à **son** anniversaire, donc à 22 comparaisons. Mais on compare toutes les **paires** : $\binom{23}2=253$ comparaisons.
%% abs(1-365*364*363*362*361/365**5-0.027)<0.001 && 23*22/2===253

@@ retenir

Ordre ? Répétition ? Ces deux questions donnent le modèle.
Équiprobabilité : cas favorables sur cas possibles, comptés avec le **même** modèle.
« Au moins un » : on passe par le contraire.
