# 54 | Probabilités conditionnelles et arbres

> Calculer une probabilité conditionnelle et utiliser un arbre pondéré.

Il pleut un jour sur quatre. Mais si le ciel est noir ce matin ? La probabilité change, car on a une **information**. C'est l'idée des probabilités conditionnelles.

:::def Probabilité conditionnelle
Si $P(A)\neq0$, la probabilité de $B$ **sachant** $A$ est :
$$P_A(B)=\dfrac{P(A\cap B)}{P(A)}$$
$A\cap B$ se lit « $A$ et $B$ ».
:::

:::methode Lire et remplir un arbre
```svg
<svg viewBox="0 0 360 190" style="width:100%;max-width:440px" role="img" aria-label="Arbre pondéré à deux niveaux, avec les branches A et non A, puis B et non B"><g stroke="#8cb4ff" stroke-width="2.2"><path d="M20 95L120 45M20 95L120 145M150 45L250 20M150 45L250 70M150 145L250 120M150 145L250 170"/></g><g fill="#e8eaf2" font-size="16"><text x="128" y="50">A</text><text x="126" y="150">Ā</text><text x="256" y="25">B</text><text x="256" y="75">B̄</text><text x="256" y="125">B</text><text x="256" y="175">B̄</text></g><g fill="#f0b84f" font-size="13"><text x="48" y="60">0,3</text><text x="48" y="138">0,7</text><text x="190" y="25">0,9</text><text x="190" y="72">0,1</text><text x="190" y="125">0,2</text><text x="190" y="172">0,8</text></g></svg>
```
- La somme des branches partant d'un même point vaut 1.
- Deuxième niveau : ce sont des probabilités **sachant** ce qui précède.
- On **multiplie** le long d'un chemin : $P(A\cap B)=P(A)\times P_A(B)$.
- On **additionne** les chemins qui mènent à un même événement.
:::

:::prop Probabilités totales
$P(B)=P(A)\times P_A(B)+P(\overline A)\times P_{\overline A}(B)$
:::

:::exemple Avec l'arbre
$P(B)=0{,}3\times0{,}9+0{,}7\times0{,}2=0{,}27+0{,}14=0{,}41$.
Et dans l'autre sens : $P_B(A)=\dfrac{0{,}27}{0{,}41}\approx0{,}66$.
:::

@@ pieges

- **$P_A(B)$ et $P(A\cap B)$ sont différents.** « Parmi les malades, 90 % sont positifs » est conditionnel. « 27 % des gens sont malades et positifs » est une intersection.
- **$P_A(B)$ et $P_B(A)$ aussi.** Presque tous les footballeurs professionnels sont sportifs ; peu de sportifs sont footballeurs professionnels.
- **Les mots « parmi », « sachant que », « si » annoncent une probabilité conditionnelle.**
- **Multiplier sur un chemin, additionner entre les chemins.** Pas l'inverse.

@@ 1 Tableau croisé

Dans un lycée de 500 élèves, 280 sont des filles. 140 filles et 90 garçons font du sport. On choisit un élève au hasard.

1. Calcule la probabilité que ce soit une fille qui fait du sport.
2. Sachant que c'est une fille, quelle est la probabilité qu'elle fasse du sport ?
3. Sachant que l'élève fait du sport, quelle est la probabilité que ce soit une fille ?

==

1. $\dfrac{140}{500}=$ **0,28**.
2. $\dfrac{140}{280}=$ **0,5**.
3. $\dfrac{140}{230}\approx$ **0,61**.

@@ 2 Le test de dépistage

Une maladie touche 2 % d'une population. Un test est positif chez 95 % des malades, et chez 4 % des personnes saines.

1. Construis l'arbre (M : malade, T : test positif).
2. Calcule $P(T)$.
3. Une personne a un test positif. Quelle est la probabilité qu'elle soit malade ? Commente.

==

1. $P(M)=0{,}02$ ; $P_M(T)=0{,}95$ ; $P_{\overline M}(T)=0{,}04$.
2. $0{,}02\times0{,}95+0{,}98\times0{,}04=0{,}019+0{,}0392=$ **0,0582**.
3. $\dfrac{0{,}019}{0{,}0582}\approx$ **0,33**. Une chance sur trois seulement ! La maladie est rare : les 4 % de faux positifs parmi les nombreux sains sont plus nombreux que les vrais malades. C'est pourquoi on refait un test.
%% abs(0.019/0.0582-0.3265)<0.0001

@@ 2 Deux usines

Une usine A produit 60 % des téléphones d'une marque, l'usine B le reste. 3 % des téléphones de A ont un défaut. En tout, 3,8 % des téléphones ont un défaut.

1. Traduis les données avec des probabilités.
2. Calcule la probabilité qu'un téléphone vienne de B et ait un défaut.
3. Déduis-en la proportion de téléphones défectueux dans l'usine B.

==

1. $P(A)=0{,}6$, $P(B)=0{,}4$, $P_A(D)=0{,}03$, $P(D)=0{,}038$.
2. $P(A\cap D)=0{,}018$, donc $P(B\cap D)=0{,}038-0{,}018=$ **0,02**.
3. $P_B(D)=\dfrac{0{,}02}{0{,}4}=0{,}05$ : **5 %**.

@@ retenir

$P_A(B)=\dfrac{P(A\cap B)}{P(A)}$.
Arbre : on multiplie le long d'un chemin, on additionne les chemins.
Ne jamais confondre $P_A(B)$ et $P_B(A)$.

# 55 | Indépendance

> Savoir si deux événements sont indépendants, et enchaîner deux épreuves indépendantes.

Une pièce est tombée cinq fois sur pile. Face est-elle « en retard » ? Non : la pièce n'a pas de mémoire. Les lancers sont **indépendants**.

:::def Événements indépendants
$A$ et $B$ sont indépendants si $P(A\cap B)=P(A)\times P(B)$.
Si $P(A)\neq0$, cela revient à $P_A(B)=P(B)$ : savoir que $A$ est réalisé ne change rien pour $B$.
:::

:::exemple Avec un dé
$A$ : « nombre pair », $B$ : « multiple de 3 ». $P(A)=\frac12$, $P(B)=\frac13$. $A\cap B=\{6\}$, $P(A\cap B)=\frac16=\frac12\times\frac13$ : **indépendants**.
Avec $C$ : « au moins 4 », $A\cap C=\{4\,;6\}$ : $\frac13\neq\frac12\times\frac12$ : **pas indépendants**.
:::

:::prop Succession de deux épreuves indépendantes
Si une épreuve n'influence pas l'autre, la probabilité d'un couple de résultats est le **produit** des probabilités.
:::

:::exemple Deux tirs
Une joueuse réussit 80 % de ses lancers francs. Deux lancers indépendants :
- deux réussites : $0{,}8^2=0{,}64$ ;
- exactement une : $2\times0{,}8\times0{,}2=0{,}32$ ;
- aucune : $0{,}2^2=0{,}04$. Total : 1.
:::

:::methode « Au moins un »
On passe par l'événement contraire : $P(\text{au moins un})=1-P(\text{aucun})$.
:::

@@ pieges

- **Indépendants n'est pas incompatibles.** Incompatibles : ils ne peuvent pas arriver ensemble. Deux événements incompatibles de probabilités non nulles ne sont **jamais** indépendants.
- **Tirage sans remise : pas d'indépendance.** Le contenu de l'urne a changé.
- **« Exactement un » compte deux chemins** : réussi puis raté, ou raté puis réussi.
- **On additionne des probabilités seulement si les événements sont incompatibles.**

@@ 1 Vérifier l'indépendance

1. $P(A)=0{,}4$, $P(B)=0{,}5$, $P(A\cap B)=0{,}2$. Indépendants ?
2. $P(A)=0{,}3$, $P(B)=0{,}6$, $P(A\cap B)=0{,}1$. Indépendants ?
3. $A$ et $B$ sont indépendants, $P(A)=0{,}7$ et $P(B)=0{,}2$. Calcule $P(A\cap B)$ et $P(A\cup B)$.

==

1. $0{,}4\times0{,}5=0{,}2$ : **oui**.
2. $0{,}18\neq0{,}1$ : **non**.
3. $P(A\cap B)=$ **0,14**. $P(A\cup B)=0{,}7+0{,}2-0{,}14=$ **0,76**.

@@ 2 Les alarmes

Une maison a deux alarmes indépendantes. La première se déclenche en cas d'intrusion avec une probabilité de 0,9, la seconde avec une probabilité de 0,8.

1. Quelle est la probabilité que les deux se déclenchent ?
2. Et qu'au moins une se déclenche ?
3. On veut dépasser 0,999 en ajoutant des alarmes du second type. Combien en faut-il en plus ?

==

1. $0{,}9\times0{,}8=$ **0,72**.
2. $1-0{,}1\times0{,}2=$ **0,98**.
3. Avec $n$ alarmes en plus : $1-0{,}02\times0{,}2^n>0{,}999$, soit $0{,}2^n<0{,}05$. $0{,}2^1=0{,}2$ ; $0{,}2^2=0{,}04$ : **2 alarmes** de plus.

@@ 2 Une étude

Sur 1 000 personnes, 400 portent des lunettes et 250 jouent d'un instrument. 100 font les deux.

1. Porter des lunettes et jouer d'un instrument : ces événements sont-ils indépendants ?
2. Dans un autre groupe de 1 000 personnes, 300 ont un chien, 500 vont se promener chaque jour, et 240 font les deux. Même question.
3. Dans le deuxième groupe, peut-on dire qu'avoir un chien **cause** les promenades ?

==

1. $0{,}4\times0{,}25=0{,}1$, et $\dfrac{100}{1000}=0{,}1$ : **indépendants**.
2. $0{,}3\times0{,}5=0{,}15\neq0{,}24$ : **pas indépendants**. Parmi ceux qui ont un chien, 80 % se promènent.
3. Le calcul montre un **lien**, pas une cause. Ici, la cause est plausible. Mais il se peut aussi que ceux qui aiment marcher adoptent plus souvent un chien.

@@ retenir

Indépendants : $P(A\cap B)=P(A)\times P(B)$.
Indépendants et incompatibles sont deux idées différentes.
« Au moins un » : passer par « aucun ».

# 56 | Répéter une épreuve à deux issues

> Modéliser une répétition d'épreuves de Bernoulli par un arbre, jusqu'à 4 épreuves.

:::def Épreuve de Bernoulli
C'est une expérience à **deux issues** : succès (S), de probabilité $p$, et échec (É), de probabilité $1-p$.
:::

Réussir ou rater un tir, avoir une pièce bonne ou défectueuse, deviner ou non une réponse : à toi de décider ce que tu appelles « succès ».

Quand on répète $n$ fois la même épreuve, de façon indépendante, on dessine un arbre. Toutes les branches « succès » portent $p$, toutes les branches « échec » portent $1-p$.

:::methode Probabilité de $k$ succès
1. Compter les chemins qui ont exactement $k$ succès.
2. Calculer la probabilité d'**un** de ces chemins : $p^k(1-p)^{n-k}$.
3. Multiplier les deux.
:::

:::exemple Trois questions au hasard
Un QCM a 3 questions, 4 réponses possibles à chaque fois. On répond au hasard : $p=\dfrac14$.
Exactement 2 bonnes réponses : trois chemins, SSÉ, SÉS, ÉSS. Chacun a pour probabilité $\left(\dfrac14\right)^2\times\dfrac34=\dfrac3{64}$.
Donc $P=3\times\dfrac3{64}=\dfrac9{64}\approx0{,}14$.
:::

### Compter les chemins

| Succès | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| $n=2$ | 1 | 2 | 1 | | |
| $n=3$ | 1 | 3 | 3 | 1 | |
| $n=4$ | 1 | 4 | 6 | 4 | 1 |

Chaque nombre est la somme des deux nombres au-dessus (celui juste au-dessus et celui à sa gauche). La formule générale viendra en terminale.

@@ pieges

- **Oublier de multiplier par le nombre de chemins.** « Exactement un succès » ne se produit pas forcément au premier essai.
- **Même épreuve, indépendance.** Un tirage sans remise ne convient pas.
- **Bien définir le succès.** Dans « au moins une pièce défectueuse », le succès peut être « défectueuse ».
- **Vérifier que la somme fait 1.**

@@ 1 Trois pièces de monnaie

On lance trois fois une pièce équilibrée. Calcule la probabilité d'obtenir :

1. trois fois pile ;
2. exactement une fois pile ;
3. au moins une fois pile.

==

1. $\left(\dfrac12\right)^3=\dfrac18$.
2. 3 chemins : $\dfrac38$.
3. $1-\dfrac18=\dfrac78$.

@@ 2 Le gardien de but

Un gardien arrête 30 % des penaltys. On tire 4 penaltys, de façon indépendante.

1. Calcule la probabilité qu'il n'en arrête aucun.
2. Calcule la probabilité qu'il en arrête exactement 2.
3. Calcule la probabilité qu'il en arrête au moins 1.

==

1. $0{,}7^4\approx$ **0,240**.
2. 6 chemins : $6\times0{,}3^2\times0{,}7^2\approx$ **0,265**.
3. $1-0{,}2401\approx$ **0,760**.
%% abs(0.7**4-0.2401)<1e-9 && abs(6*0.09*0.49-0.2646)<1e-9

@@ 2 Le contrôle qualité

5 % des ampoules d'une grande production sont défectueuses. On en prend 3 au hasard. La production est si grande qu'on peut supposer les tirages indépendants.

1. Quelle est la probabilité qu'elles soient toutes bonnes ?
2. Quelle est la probabilité d'en avoir exactement une défectueuse ?
3. On rejette le lot si au moins 2 sont défectueuses. Quelle est la probabilité de rejet ?

==

1. $0{,}95^3\approx$ **0,857**.
2. $3\times0{,}05\times0{,}95^2\approx$ **0,135**.
3. $1-0{,}857375-0{,}135375=$ **0,00725**, soit 0,7 %.
%% abs(1-0.95**3-3*0.05*0.95**2-0.00725)<1e-9

@@ retenir

Bernoulli : deux issues, succès $p$ et échec $1-p$.
Exactement $k$ succès : nombre de chemins × $p^k(1-p)^{n-k}$.
Il faut répéter la même épreuve de façon indépendante.

# 57 | Variables aléatoires et lois

> Définir une variable aléatoire et dresser sa loi de probabilité.

Dans un jeu, ce n'est pas l'issue qui compte, c'est ce qu'elle rapporte. Une **variable aléatoire** transforme une issue en nombre.

:::def Variable aléatoire
Une variable aléatoire réelle $X$ associe un nombre à chaque issue d'une expérience aléatoire.
$\{X=3\}$ est l'événement « $X$ prend la valeur 3 », et $\{X\leq3\}$ : « $X$ prend une valeur inférieure ou égale à 3 ».
:::

:::def Loi de probabilité
Donner la loi de $X$, c'est donner toutes ses valeurs possibles et la probabilité de chacune, souvent dans un tableau.
:::

:::exemple Un jeu de dé
On mise 2 €. Si on fait 6, on reçoit 10 €. Si on fait 4 ou 5, on reçoit 3 €. Sinon, rien. $X$ est le **gain algébrique** : ce qu'on reçoit moins la mise.

| $x_i$ | $-2$ | $1$ | $8$ |
|---|---|---|---|
| $P(X=x_i)$ | $\dfrac36$ | $\dfrac26$ | $\dfrac16$ |

$P(X>0)=\dfrac26+\dfrac16=\dfrac12$ : une chance sur deux de gagner de l'argent.
:::

:::methode Trouver une loi
1. Lister les valeurs possibles de $X$.
2. Pour chacune, rassembler les issues qui y mènent.
3. Calculer les probabilités, et vérifier que leur somme vaut 1.
:::

@@ pieges

- **Ne pas oublier la mise** dans un gain algébrique.
- **$X$ est un nombre, pas une probabilité.** On peut avoir $X=-2$, mais jamais $P=-2$.
- **$P(X\leq3)$ et $P(X<3)$** ne sont pas toujours égales : la valeur 3 compte ou ne compte pas.
- **$P(X\geq1)=1-P(X=0)$** quand les valeurs sont $0,1,2\dots$ : le contraire est souvent plus rapide.

@@ 1 Compléter et lire une loi

| $x_i$ | $-1$ | $0$ | $2$ | $5$ |
|---|---|---|---|---|
| $P(X=x_i)$ | $0{,}3$ | $0{,}25$ | $?$ | $0{,}1$ |

1. Trouve la probabilité manquante.
2. Calcule $P(X\geq0)$, $P(X>0)$ et $P(X\leq2)$.

==

1. $1-0{,}65=$ **0,35**.
2. **0,7** ; **0,45** ; **0,9**.

@@ 2 Somme de deux dés

On lance deux dés équilibrés à 4 faces, numérotées de 1 à 4. $S$ est la somme.

1. Fais un tableau à double entrée et donne la loi de $S$.
2. Calcule $P(S\geq6)$.
3. On gagne si $S$ est un nombre premier. Quelle est la probabilité de gagner ?

==

1. 16 issues équiprobables.

| $s$ | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|
| $P$ | $\frac1{16}$ | $\frac2{16}$ | $\frac3{16}$ | $\frac4{16}$ | $\frac3{16}$ | $\frac2{16}$ | $\frac1{16}$ |

2. $\dfrac{3+2+1}{16}=\dfrac38$.
3. Premiers : 2, 3, 5, 7. $\dfrac{1+2+4+2}{16}=\dfrac9{16}$.

@@ 2 Tirage sans remise

Un sac contient 3 jetons rouges et 2 jetons verts. On en tire 2 sans remise. $X$ est le nombre de jetons rouges obtenus.

1. Dessine l'arbre et donne la loi de $X$.
2. On reçoit 4 € par jeton rouge, et le jeu coûte 5 €. On note $G$ le gain algébrique. Exprime $G$ en fonction de $X$ et donne sa loi.
3. Quelle est la probabilité de gagner de l'argent ?

==

1. $P(X=0)=\dfrac25\times\dfrac14=\dfrac1{10}$. $P(X=2)=\dfrac35\times\dfrac24=\dfrac3{10}$. $P(X=1)=1-\dfrac4{10}=\dfrac6{10}$.
2. $G=4X-5$. Valeurs $-5$, $-1$ et $3$, avec les probabilités $0{,}1$ ; $0{,}6$ ; $0{,}3$.
3. $P(G>0)=$ **0,3**.

@@ retenir

Une variable aléatoire associe un nombre à chaque issue.
Loi : tableau des valeurs et de leurs probabilités, de somme 1.
Gain algébrique = ce qu'on reçoit moins la mise.
