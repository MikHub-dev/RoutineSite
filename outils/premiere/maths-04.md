# 9 | Une suite, c'est une liste numérotée

> Calculer les termes d'une suite donnée par une formule, par une récurrence ou par un motif.

Le solde d'un compte chaque mois, le nombre de carreaux d'un dessin qui grandit : ce sont des nombres rangés dans un ordre. C'est une **suite**.

:::def Suite numérique
Une suite $u$ associe à chaque entier naturel $n$ un nombre réel, noté $u_n$ ou $u(n)$. $u_n$ est le **terme de rang $n$**. La suite entière se note $(u_n)$.
:::

### Trois façons de fabriquer une suite

**1. Formule explicite.** On calcule $u_n$ directement à partir de $n$.
Exemple : $u_n=n^2+1$. Alors $u_{10}=101$, sans calculer les termes d'avant.

**2. Relation de récurrence.** On donne le premier terme, et la règle pour passer d'un terme au suivant.
Exemple : $u_0=3$ et $u_{n+1}=2u_n-1$. Alors $u_1=5$, $u_2=9$, $u_3=17$. Pour $u_{10}$, il faut tous les précédents.

**3. Un motif.** On compte des objets dans une figure qui grandit.

```svg
<svg viewBox="0 0 340 90" style="width:100%;max-width:420px" role="img" aria-label="Trois carrés faits d'allumettes placés en ligne : 4, 7 puis 10 allumettes"><g stroke="#f0b84f" stroke-width="3.5" stroke-linecap="round" fill="none"><path d="M12 20h30M12 50h30M12 20v30M42 20v30"/><path d="M80 20h60M80 50h60M80 20v30M110 20v30M140 20v30"/><path d="M190 20h90M190 50h90M190 20v30M220 20v30M250 20v30M280 20v30"/></g><g fill="#b3b9cd" font-size="13" text-anchor="middle"><text x="27" y="75">4</text><text x="110" y="75">7</text><text x="235" y="75">10</text></g></svg>
```

Chaque carré ajoute 3 allumettes : $u_1=4$ et $u_{n+1}=u_n+3$. On trouve aussi la formule $u_n=3n+1$.

:::python
```python
u = 3
for i in range(5):     # calcule u1, u2, ..., u5
    u = 2*u - 1
    print(u)
```
:::

@@ pieges

- **$u_{n+1}$ n'est pas $u_n+1$.** $u_{n+1}$ est le terme **suivant**. $u_n+1$ est le terme actuel plus un.
- **Regarde le premier rang.** Si la suite commence à $u_0$, le cinquième terme est $u_4$.
- **Pas de récurrence sans premier terme.** « $u_{n+1}=2u_n$ » seul ne définit rien.
- **Remplacer $n$ partout.** Si $u_n=n^2-3n$, alors $u_{n+1}=(n+1)^2-3(n+1)$, avec des parenthèses.

@@ 1 Premiers termes

Calcule les quatre premiers termes de chaque suite.

1. $u_n=5n-2$, à partir de $n=0$.
2. $v_0=1$ et $v_{n+1}=3v_n+2$.
3. $w_1=10$ et $w_{n+1}=w_n-n$.

==

1. $u_0=-2$, $u_1=3$, $u_2=8$, $u_3=13$.
2. $v_0=1$, $v_1=5$, $v_2=17$, $v_3=53$.
3. $w_1=10$, $w_2=10-1=9$, $w_3=9-2=7$, $w_4=7-3=4$.

@@ 2 Les tables du restaurant

Autour d'une table carrée, on assoit 4 personnes. On colle $n$ tables en ligne : personne ne peut s'asseoir sur les côtés collés. On note $p_n$ le nombre de places avec $n$ tables.

1. Calcule $p_1$, $p_2$, $p_3$.
2. Donne la relation entre $p_{n+1}$ et $p_n$.
3. Trouve une formule explicite, puis le nombre de tables nécessaires pour 50 personnes.

==

1. $p_1=4$, $p_2=6$, $p_3=8$.
2. Chaque table ajoute 2 places : $p_{n+1}=p_n+2$.
3. $p_n=2n+2$ : deux places par table, plus une à chaque bout. $2n+2=50$ donne $n=$ **24 tables**.

@@ 2 Lire et corriger un programme

Une suite est définie par $u_0=100$ et $u_{n+1}=0{,}5u_n+10$.

1. Calcule $u_1$, $u_2$ et $u_3$.
2. Un élève veut afficher $u_{10}$ avec ce programme. Trouve son erreur et corrige-la.

```python
u = 100
for i in range(9):
    u = 0.5*u + 10
print(u)
```

3. Exprime $u_{n+1}-u_n$ en fonction de $u_n$. Que vaut cette différence si $u_n=20$ ? Que se passe-t-il alors ?

==

1. $u_1=60$, $u_2=40$, $u_3=30$.
2. La boucle fait 9 tours, donc le programme affiche $u_9$. Il faut `range(10)` : dix passages pour aller de $u_0$ à $u_{10}$.
3. $u_{n+1}-u_n=-0{,}5u_n+10$. Si $u_n=20$, la différence est $0$ : la suite reste bloquée à $20$.

@@ retenir

Explicite : on calcule $u_n$ directement avec $n$. Récurrence : il faut le terme précédent et un premier terme.
$u_{n+1}$ est le terme suivant, à ne pas confondre avec $u_n+1$.

# 10 | Suites arithmétiques : on ajoute toujours pareil

> Reconnaître une suite arithmétique, calculer son terme général et modéliser un accroissement constant.

Tu mets 15 € de côté chaque semaine. Ta cagnotte grandit toujours du même pas : elle suit une suite arithmétique.

:::def Suite arithmétique
$(u_n)$ est arithmétique s'il existe un réel $r$, la **raison**, tel que pour tout $n$ : $u_{n+1}=u_n+r$.
:::

:::prop Terme général
$u_n=u_0+nr$. Plus généralement, $u_n=u_p+(n-p)r$ pour tous rangs $n$ et $p$.
:::

**Pourquoi ?** Pour aller de $u_0$ à $u_n$, on fait $n$ pas, et chaque pas ajoute $r$.

:::exemple La cagnotte
On part de 40 € et on ajoute 15 € par semaine : $u_n=40+15n$. Après 12 semaines : $u_{12}=40+180=220$ €.
:::

$u_n=u_0+nr$ ressemble à $f(x)=ax+b$ : les points $(n\,;u_n)$ sont **alignés**, sur une droite de pente $r$. On parle de **croissance linéaire**.

:::methode Prouver qu'une suite est arithmétique
On calcule $u_{n+1}-u_n$. Si le résultat est un nombre fixe, sans $n$, la suite est arithmétique et ce nombre est la raison.
Exemple : $u_n=7-3n$. $u_{n+1}-u_n=7-3(n+1)-7+3n=-3$. Raison : $-3$.
:::

@@ pieges

- **$n$ pas, pas $n+1$.** De $u_0$ à $u_{12}$, il y a 12 pas. De $u_1$ à $u_{12}$, il n'y en a que 11 : $u_{12}=u_1+11r$.
- **Vérifier deux différences ne suffit pas.** $1,2,3,5$ commence bien puis casse. Il faut calculer $u_{n+1}-u_n$ avec $n$ quelconque.
- **La raison peut être négative.** La suite diminue alors d'un pas constant.
- **Une baisse de 5 % n'est pas arithmétique.** 5 % de quoi ? Le pas change à chaque fois.

@@ 1 Terme général

1. $(u_n)$ est arithmétique, $u_0=7$, $r=4$. Calcule $u_{10}$ et $u_{100}$.
2. $(v_n)$ est arithmétique, $v_1=20$, $r=-3$. Calcule $v_{15}$.
3. La suite $w_n=n^2$ est-elle arithmétique ?

==

1. $u_{10}=7+40=47$ et $u_{100}=7+400=407$.
2. $v_{15}=v_1+14r=20-42=-22$.
3. **Non** : $w_1-w_0=1$ mais $w_2-w_1=3$. Un contre-exemple suffit.

@@ 2 Retrouver la suite

$(u_n)$ est arithmétique, avec $u_4=23$ et $u_{10}=53$.

1. Combien y a-t-il de pas entre $u_4$ et $u_{10}$ ? Calcule la raison.
2. Calcule $u_0$ et donne $u_n$ en fonction de $n$.
3. Le nombre $2028$ est-il un terme de cette suite ?

==

1. 6 pas : $6r=53-23=30$, donc $r=5$.
2. $u_0=u_4-4r=23-20=3$. $u_n=3+5n$.
3. $3+5n=2028$ donne $n=\dfrac{2025}{5}=405$, un entier : **oui**, c'est $u_{405}$.
%% 3+5*405===2028

@@ 2 Deux abonnements

Salle A : 60 € d'inscription, puis 25 € par mois. Salle B : pas d'inscription, 33 € par mois. On note $a_n$ et $b_n$ le prix total payé après $n$ mois.

1. Donne la nature et l'expression de chaque suite.
2. À partir de combien de mois la salle A devient-elle la moins chère ?
3. Interprète la raison de $(a_n)$ sur un graphique.

==

1. $a_n=60+25n$, arithmétique de raison $25$. $b_n=33n$, arithmétique de raison $33$ et de premier terme $0$.
2. $60+25n<33n$ donne $60<8n$, soit $n>7{,}5$. À partir de **8 mois**. Contrôle : $a_8=260$ et $b_8=264$.
3. Les points sont alignés sur une droite de **pente 25** : chaque mois, le prix monte de 25 €.
%% 60+200===260 && 33*8===264

@@ retenir

Arithmétique : $u_{n+1}=u_n+r$ et $u_n=u_0+nr$.
On le prouve en montrant que $u_{n+1}-u_n$ est constant.
Accroissement constant = croissance linéaire = points alignés.

# 11 | Additionner de 1 à $n$ sans tout calculer

> Calculer $1+2+\dots+n$ et la somme de termes consécutifs d'une suite arithmétique.

On raconte que Gauss, enfant, additionna les nombres de 1 à 100 en quelques secondes. Son idée : lire la somme à l'endroit et à l'envers.

:::prop Somme des $n$ premiers entiers
$$1+2+3+\dots+n=\dfrac{n(n+1)}{2}$$
:::

**Démonstration.** On note $S=1+2+\dots+n$. On l'écrit aussi à l'envers : $S=n+(n-1)+\dots+1$. En additionnant colonne par colonne, chaque paire donne $n+1$, et il y a $n$ paires. Donc $2S=n(n+1)$.

:::exemple De 1 à 100
$\dfrac{100\times101}{2}=5050$.
:::

La même idée marche pour toute suite arithmétique, car les paires ont toujours la même somme.

:::prop Somme de termes consécutifs d'une suite arithmétique
$$S=\text{(nombre de termes)}\times\dfrac{\text{premier terme}+\text{dernier terme}}{2}$$
:::

:::exemple $S=5+8+11+\dots+62$
La raison est $3$. Nombre de pas : $\dfrac{62-5}{3}=19$, donc **20 termes**. $S=20\times\dfrac{5+62}{2}=670$.
:::
%% 20*67/2===670

:::python Vérifier avec une boucle
```python
S = 0
for k in range(1, 101):   # k va de 1 à 100
    S = S + k
print(S)                  # 5050
```
:::

@@ pieges

- **Compter les termes.** De $u_0$ à $u_n$, il y a $n+1$ termes. De $u_p$ à $u_n$, il y en a $n-p+1$. C'est l'erreur numéro un.
- **La formule $\frac{n(n+1)}2$ commence à 1.** Pour $50+51+\dots+100$, on soustrait : somme jusqu'à 100 moins somme jusqu'à **49**.
- **`range(1, 101)` s'arrête à 100.** La borne finale est exclue.
- **Ça ne marche pas pour une suite quelconque.** Il faut que la suite soit arithmétique.

@@ 1 Sommes directes

Calcule.

1. $1+2+3+\dots+40$
2. $2+4+6+\dots+80$ (mets $2$ en facteur)
3. $41+42+\dots+100$

==

1. $\dfrac{40\times41}{2}=$ **820**.
2. $2(1+2+\dots+40)=2\times820=$ **1 640**.
3. $5050-820=$ **4 230**.
%% 40*41/2===820 && 5050-820===4230

@@ 2 L'amphithéâtre

Le premier rang d'un amphithéâtre a 18 places. Chaque rang en a 4 de plus que le précédent. Il y a 25 rangs.

1. Combien de places y a-t-il au dernier rang ?
2. Combien y a-t-il de places en tout ?
3. Combien de rangs faut-il remplir, à partir du premier, pour asseoir 450 personnes ?

==

1. $u_1=18$, $r=4$ : $u_{25}=18+24\times4=$ **114**.
2. $S=25\times\dfrac{18+114}{2}=25\times66=$ **1 650 places**.
3. Après $n$ rangs : $S_n=n\times\dfrac{18+18+4(n-1)}{2}=n(16+2n)$. On veut $2n^2+16n\geq450$. Avec $n=11$ : $242+176=418$. Avec $n=12$ : $288+192=480$. Il faut **12 rangs**.
%% 18+96===114 && 25*66===1650 && 2*121+176===418 && 288+192===480

@@ 2 Le défi de la lecture

Léna lit 6 pages le premier jour, puis 2 pages de plus chaque jour. Son livre a 300 pages.

1. Exprime $u_n$, le nombre de pages lues le jour $n$, avec $u_1=6$.
2. Montre que le total lu après $n$ jours est $S_n=n^2+5n$.
3. Résous $S_n=300$ et conclus.

==

1. $u_n=6+2(n-1)=2n+4$.
2. $S_n=n\times\dfrac{6+2n+4}{2}=n(n+5)=n^2+5n$.
3. $n^2+5n-300=0$ : $\Delta=25+1200=1225=35^2$. $n=\dfrac{-5+35}{2}=15$ (l'autre solution, $-20$, est impossible). Elle finit son livre en **15 jours** exactement.
%% 225+75===300

@@ retenir

$1+2+\dots+n=\dfrac{n(n+1)}2$.
Somme arithmétique = nombre de termes × moyenne du premier et du dernier.
De $u_p$ à $u_n$, il y a $n-p+1$ termes.

# 12 | Suites géométriques : on multiplie toujours pareil

> Reconnaître une suite géométrique, calculer son terme général et modéliser une évolution à taux constant.

Une vidéo double ses vues chaque jour. Un téléphone perd 20 % de sa valeur chaque année. On ne fait plus une addition, mais une **multiplication**.

:::def Suite géométrique
$(u_n)$ est géométrique s'il existe un réel $q$, la **raison**, tel que pour tout $n$ : $u_{n+1}=q\times u_n$.
:::

:::prop Terme général
$u_n=u_0\times q^n$. Plus généralement, $u_n=u_p\times q^{\,n-p}$.
:::

### Le lien avec les pourcentages

Augmenter de $t$ %, c'est multiplier par $1+\dfrac{t}{100}$. Diminuer de $t$ %, c'est multiplier par $1-\dfrac{t}{100}$. Une évolution à **taux constant** donne donc une suite géométrique.

:::exemple Le téléphone
Il vaut 800 € et perd 20 % par an : $q=0{,}8$ et $u_n=800\times0{,}8^n$. Après 3 ans : $800\times0{,}512=409{,}60$ €.
:::
%% abs(800*0.8**3-409.6)<1e-9

!courbe f=0 ; -0.5,8.5,-1,9 ; point 0,1 ; point 1,1.3 ; point 2,1.69 ; point 3,2.197 ; point 4,2.856 ; point 5,3.713 ; point 6,4.827 ; point 7,6.275 ; point 8,8.157 ; alt Points d'une suite géométrique de raison 1,3, de plus en plus espacés ; legende Suite géométrique de raison 1,3 : les points montent de plus en plus vite. C'est une croissance exponentielle.

:::methode Prouver qu'une suite est géométrique
On écrit $u_{n+1}$ et on le met sous la forme « nombre fixe × $u_n$ ».
Exemple : $u_n=5\times3^n$. $u_{n+1}=5\times3^{n+1}=3\times(5\times3^n)=3u_n$. Raison $3$.
:::

@@ pieges

- **Les pourcentages ne s'additionnent pas.** Deux hausses de 10 % font $1{,}1^2=1{,}21$, soit +21 %, pas +20 %.
- **Une baisse de 20 %, c'est $q=0{,}8$**, pas $q=0{,}2$ ni $q=-0{,}2$.
- **Les priorités.** Dans $5\times3^n$, seule la base $3$ est à la puissance $n$. Ce n'est pas $15^n$.
- **+20 % puis −20 % ne ramène pas au départ.** $1{,}2\times0{,}8=0{,}96$ : on a perdu 4 %.

@@ 1 Terme général

1. $(u_n)$ est géométrique, $u_0=3$, $q=2$. Calcule $u_5$.
2. $(v_n)$ est géométrique, $v_1=200$, $q=0{,}5$. Calcule $v_4$.
3. Quelle est la raison d'une suite qui modélise une hausse de 3 % par an ? Une baisse de 12 % ?

==

1. $u_5=3\times2^5=96$.
2. $v_4=v_1\times q^3=200\times0{,}125=25$.
3. $q=1{,}03$ et $q=0{,}88$.

@@ 2 La ville qui grandit

Une ville de 50 000 habitants gagne 2 % d'habitants par an. On note $p_n$ sa population après $n$ années.

1. Justifie que $(p_n)$ est géométrique et donne $p_n$ en fonction de $n$.
2. Calcule la population après 10 ans, arrondie à la centaine.
3. Quel est le taux d'évolution global sur 10 ans ? Pourquoi n'est-ce pas 20 % ?

==

1. Chaque année, on multiplie par $1{,}02$ : $p_{n+1}=1{,}02p_n$. Donc $p_n=50\,000\times1{,}02^n$.
2. $1{,}02^{10}\approx1{,}219$ : environ **60 900 habitants**.
3. Environ **+21,9 %**. Chaque hausse de 2 % s'applique à une population déjà augmentée : les 2 % portent aussi sur les nouveaux habitants.
%% abs(1.02**10-1.219)<0.0005 && abs(50000*1.02**10-60950)<1

@@ 2 Arithmétique, géométrique ou rien ?

Donne la nature de chaque suite, avec une justification.

1. $u_n=4\times0{,}7^n$
2. $v_n=3n+8$
3. $w_n=2^n+1$
4. Un salaire qui augmente chaque année de 1 %, puis d'une prime fixe de 100 €.

==

1. **Géométrique** : $u_{n+1}=0{,}7u_n$, raison $0{,}7$.
2. **Arithmétique** : $v_{n+1}-v_n=3$.
3. **Ni l'une ni l'autre.** $w_0=2$, $w_1=3$, $w_2=5$. Les différences sont $1$ et $2$, les quotients $1{,}5$ et environ $1{,}67$ : rien n'est constant.
4. $s_{n+1}=1{,}01s_n+100$ : **ni l'une ni l'autre**, car on multiplie et on ajoute.

@@ retenir

Géométrique : $u_{n+1}=qu_n$ et $u_n=u_0q^n$.
Évolution à taux constant = suite géométrique, avec $q=1\pm\dfrac t{100}$.
Pas constant : arithmétique. Rapport constant : géométrique.

# 13 | La somme $1+q+q^2+\dots+q^n$

> Calculer la somme de termes consécutifs d'une suite géométrique.

La légende dit que l'inventeur des échecs demanda 1 grain de blé sur la première case, 2 sur la deuxième, 4 sur la troisième… Combien au total ? Il faut additionner 64 puissances de 2.

:::prop Somme de puissances
Pour $q\neq1$ :
$$1+q+q^2+\dots+q^n=\dfrac{1-q^{\,n+1}}{1-q}$$
:::

**Démonstration.** On note $S=1+q+\dots+q^n$. Alors $qS=q+q^2+\dots+q^{n+1}$. En soustrayant, presque tout disparaît : $S-qS=1-q^{n+1}$. Donc $S(1-q)=1-q^{n+1}$, et on divise par $1-q$, qui n'est pas nul.

:::exemple Les échecs
$1+2+\dots+2^{63}=\dfrac{1-2^{64}}{1-2}=2^{64}-1$, environ $1{,}8\times10^{19}$ grains. C'est bien plus que toute la récolte mondiale de blé en un an.
:::

:::prop Somme de termes d'une suite géométrique
$$S=\text{premier terme}\times\dfrac{1-q^{\text{nombre de termes}}}{1-q}$$
:::

:::exemple Des économies qui augmentent
Tu mets 10 € le premier mois, puis chaque mois 5 % de plus. En 12 mois : $S=10\times\dfrac{1-1{,}05^{12}}{1-1{,}05}\approx159$ €.
:::
%% abs(10*(1-1.05**12)/(1-1.05)-159.17)<0.01

@@ pieges

- **L'exposant est le nombre de termes.** De $q^0$ à $q^n$, il y a $n+1$ termes, d'où $q^{n+1}$.
- **Le cas $q=1$ est à part.** Tous les termes valent $1$, la somme est simplement $n+1$.
- **Ne pas oublier le premier terme en facteur.** La formule sans facteur suppose qu'on commence à $1$.
- **Terme ou total ?** « Combien le 12e mois ? » et « combien en 12 mois ? » sont deux questions différentes.

@@ 1 Appliquer la formule

1. $1+3+9+\dots+3^7$
2. $1+\dfrac12+\dfrac14+\dots+\dfrac1{2^{10}}$ (valeur exacte puis arrondi à 0,001)
3. $5+10+20+\dots+640$

==

1. 8 termes : $\dfrac{1-3^8}{1-3}=\dfrac{6560}{2}=$ **3 280**.
2. 11 termes : $\dfrac{1-\frac1{2^{11}}}{\frac12}=2-\dfrac1{2^{10}}\approx$ **1,999**.
3. $640=5\times2^7$, donc 8 termes : $5\times\dfrac{1-2^8}{1-2}=5\times255=$ **1 275**.
%% (3**8-1)/2===3280 && 5*2**7===640 && 5*255===1275

@@ 2 La chaîne de messages

Lundi, une personne envoie un message à 4 amis. Chaque jour, chaque personne qui l'a reçu la veille l'envoie à 4 nouvelles personnes.

1. Combien de personnes reçoivent le message le 5e jour ?
2. Combien l'ont reçu en tout après 5 jours ?
3. Après combien de jours le total dépasse-t-il un million ? Aide-toi de la calculatrice.

==

1. Le jour $n$ : $4^n$ personnes. Le 5e jour : $4^5=$ **1 024**.
2. $4+4^2+\dots+4^5=4\times\dfrac{1-4^5}{1-4}=4\times\dfrac{1023}{3}=$ **1 364**.
3. Total après $n$ jours : $\dfrac{4(4^n-1)}{3}$. Pour $n=9$ : $349\,524$. Pour $n=10$ : $1\,398\,100$. Il faut **10 jours**. Dans la réalité, beaucoup de gens reçoivent le message deux fois.
%% 4*1023/3===1364 && 4*(4**9-1)/3===349524 && 4*(4**10-1)/3===1398100

@@ 2 La balle qui rebondit

Une balle tombe de 2 m. À chaque rebond, elle remonte à 60 % de la hauteur précédente. On note $h_n$ la hauteur après le $n$-ième rebond ($h_0=2$).

1. Exprime $h_n$ en fonction de $n$.
2. Quelle hauteur atteint-elle après le 4e rebond ?
3. Calcule la distance totale parcourue jusqu'au moment où elle touche le sol pour la 5e fois.

==

1. $h_n=2\times0{,}6^n$.
2. $h_4=2\times0{,}1296\approx0{,}26$ m.
3. Elle descend 2 m, puis monte et redescend de $h_1$, $h_2$, $h_3$, $h_4$. Distance : $2+2(h_1+h_2+h_3+h_4)$. Or $h_1+\dots+h_4=1{,}2\times\dfrac{1-0{,}6^4}{0{,}4}=2{,}6112$. Total : $2+5{,}2224\approx$ **7,2 m**.
%% abs(1.2*(1-0.6**4)/0.4-2.6112)<1e-9

@@ retenir

$1+q+\dots+q^n=\dfrac{1-q^{n+1}}{1-q}$ si $q\neq1$.
Somme géométrique = premier terme × $\dfrac{1-q^{\text{nombre de termes}}}{1-q}$.
Toujours compter les termes avant de calculer.
