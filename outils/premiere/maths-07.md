# 23 | Les dérivées à connaître par cœur

> Passer du nombre dérivé à la fonction dérivée et utiliser les formules de base.

Recalculer une limite à chaque point serait long. Heureusement, le calcul marche pour un $a$ quelconque : on obtient une nouvelle **fonction**.

:::def Fonction dérivée
Si $f$ est dérivable en tout $x$ d'un intervalle, la fonction qui à $x$ associe $f'(x)$ s'appelle la **dérivée** de $f$. On la note $f'$.
:::

| $f(x)$ | $f'(x)$ | Sur |
|---|---|---|
| $k$ (constante) | $0$ | $\mathbb R$ |
| $x$ | $1$ | $\mathbb R$ |
| $x^2$ | $2x$ | $\mathbb R$ |
| $x^3$ | $3x^2$ | $\mathbb R$ |
| $x^n$ ($n$ entier) | $nx^{n-1}$ | $\mathbb R$, ou $x\neq0$ si $n<0$ |
| $\dfrac1x$ | $-\dfrac1{x^2}$ | $x\neq0$ |
| $\sqrt x$ | $\dfrac1{2\sqrt x}$ | $x>0$ |

**D'où vient $3x^2$ ?** $(x+h)^3=x^3+3x^2h+3xh^2+h^3$. On retire $x^3$, on divise par $h$ : $3x^2+3xh+h^2$. Quand $h$ tend vers $0$, il reste $3x^2$.

**Et la racine ?** On multiplie par la quantité conjuguée :
$$\dfrac{\sqrt{x+h}-\sqrt x}{h}=\dfrac{(x+h)-x}{h(\sqrt{x+h}+\sqrt x)}=\dfrac{1}{\sqrt{x+h}+\sqrt x}\to\dfrac1{2\sqrt x}$$

:::exemple Une seule formule pour les puissances
$x^5$ donne $5x^4$. Et $\dfrac1{x^2}=x^{-2}$ donne $-2x^{-3}=-\dfrac2{x^3}$.
:::

@@ pieges

- **La dérivée d'une constante est $0$**, pas la constante. $\pi$, $\sqrt3$ et $2^5$ sont des constantes.
- **L'exposant descend et perd 1.** $x^4$ donne $4x^3$, pas $4x^4$ ni $x^3$.
- **Avec un exposant négatif, enlever 1 éloigne de 0.** $-2-1=-3$, pas $-1$.
- **$\sqrt x$ est définie en $0$ mais pas dérivable en $0$.** On le verra au jour 27.
- **Calculer $f'(3)$** : on dérive d'abord, on remplace ensuite. Dériver $f(3)$ donnerait $0$.

@@ 1 Formules directes

Dérive, puis calcule la valeur demandée.

1. $f(x)=x^4$ ; $f'(2)$
2. $g(x)=\dfrac1x$ ; $g'(3)$
3. $k(x)=\sqrt x$ ; $k'(25)$
4. $m(x)=x^{-3}$ ; $m'(1)$

==

1. $4x^3$ ; $f'(2)=$ **32**.
2. $-\dfrac1{x^2}$ ; $g'(3)=-\dfrac19$.
3. $\dfrac1{2\sqrt x}$ ; $k'(25)=\dfrac1{10}$.
4. $-3x^{-4}=-\dfrac3{x^4}$ ; $m'(1)=$ **−3**.

@@ 2 Tangentes à la courbe du cube

On pose $f(x)=x^3$.

1. Écris l'équation de la tangente au point d'abscisse 1.
2. Vérifie que cette tangente recoupe la courbe au point d'abscisse $-2$.
3. En quels points la tangente a-t-elle pour pente 12 ?

==

1. $f(1)=1$, $f'(1)=3$ : $y=3x-2$.
2. Sur la courbe : $(-2)^3=-8$. Sur la droite : $3\times(-2)-2=-8$. C'est bien le même point.
3. $3x^2=12$ donne $x=2$ ou $x=-2$ : points $(2\,;8)$ et $(-2\,;-8)$.

@@ 2 Démontrer la dérivée de l'inverse

1. Pour $x\neq0$ et $h$ proche de $0$, réduis $\dfrac1{x+h}-\dfrac1x$ au même dénominateur.
2. Déduis-en le taux de variation, puis la dérivée de la fonction inverse.
3. Existe-t-il une tangente de pente positive à la courbe de la fonction inverse ?

==

1. $\dfrac{x-(x+h)}{x(x+h)}=\dfrac{-h}{x(x+h)}$.
2. Taux : $\dfrac{-1}{x(x+h)}$. Quand $h$ tend vers $0$ : $-\dfrac1{x^2}$.
3. **Non** : $-\dfrac1{x^2}<0$ pour tout $x\neq0$. Toutes les tangentes descendent.

@@ retenir

$(x^n)'=nx^{n-1}$, y compris pour $n$ négatif.
$\left(\dfrac1x\right)'=-\dfrac1{x^2}$ et $(\sqrt x)'=\dfrac1{2\sqrt x}$ pour $x>0$.
La dérivée d'une constante est nulle.

# 24 | Dériver une somme et un polynôme

> Dériver n'importe quel polynôme, terme par terme.

:::prop Somme et produit par un nombre
Si $u$ et $v$ sont dérivables et si $k$ est un nombre :
$$(u+v)'=u'+v'\qquad\text{et}\qquad(ku)'=k\,u'$$
:::

On dérive donc terme par terme, et les coefficients restent devant.

:::exemple Un polynôme
$f(x)=4x^3-5x^2+7x-9$. On obtient $f'(x)=4\times3x^2-5\times2x+7-0=12x^2-10x+7$.
:::

### Le cas du second degré

Si $f(x)=ax^2+bx+c$, alors $f'(x)=2ax+b$. Cette dérivée s'annule en $-\dfrac b{2a}$ : on retrouve l'abscisse du **sommet** de la parabole. La tangente y est horizontale.

:::methode Dériver sans se tromper
- Réécrire chaque terme sous forme de puissance : $\dfrac5x=5\times\dfrac1x$ ; $\dfrac{x^2}{4}=\dfrac14x^2$.
- Dériver chaque terme, en gardant le coefficient et le signe.
- Réduire.
:::

:::exemple Avec d'autres fonctions
$g(x)=3\sqrt x+\dfrac2x-x$ sur $]0\,;+\infty[$. On trouve $g'(x)=\dfrac{3}{2\sqrt x}-\dfrac2{x^2}-1$.
:::

Pour l'instant, un produit comme $(2x+1)(x-3)$ se développe avant d'être dérivé. Demain, on aura une formule directe.

@@ pieges

- **$-9$ disparaît**, mais $-9x$ devient $-9$. Ne pas confondre.
- **$\dfrac{x^2}{4}$ donne $\dfrac{2x}4=\dfrac x2$.** Le $4$ est un coefficient, on ne le dérive pas.
- **Un produit ne se dérive pas terme par terme.** $(x\times x)'=2x$, alors que $x'\times x'=1$.
- **Le signe moins suit son terme.** $-x^2$ donne $-2x$.

@@ 1 Dériver des polynômes

1. $f(x)=5x^2-3x+8$
2. $g(x)=x^3+2x^2-x$
3. $k(x)=-\dfrac{x^4}{2}+6x-\pi$
4. $m(x)=(x+3)^2$, en développant

==

1. $10x-3$
2. $3x^2+4x-1$
3. $-2x^3+6$
4. $m(x)=x^2+6x+9$, donc $m'(x)=2x+6$.

@@ 2 Tangentes horizontales

On pose $f(x)=x^3-3x^2-9x+5$.

1. Calcule $f'(x)$.
2. Résous $f'(x)=0$.
3. Donne les points de la courbe où la tangente est horizontale.
4. Écris l'équation de la tangente au point d'abscisse $0$.

==

1. $f'(x)=3x^2-6x-9=3(x^2-2x-3)$.
2. $x^2-2x-3=(x-3)(x+1)$ : solutions **3 et −1**.
3. $f(3)=27-27-27+5=-22$ et $f(-1)=-1-3+9+5=10$ : points $(3\,;-22)$ et $(-1\,;10)$.
4. $f(0)=5$, $f'(0)=-9$ : $y=-9x+5$.

@@ 2 Reconstituer une fonction

La courbe de $f(x)=ax^2+bx+c$ passe par $A(0\,;3)$. Sa tangente en $A$ a pour pente $-4$. Elle passe aussi par $B(1\,;1)$.

1. Traduis chaque information par une égalité.
2. Trouve $a$, $b$ et $c$.
3. Quelle est l'abscisse du point où la tangente est horizontale ?

==

1. $f(0)=3$ ; $f'(0)=-4$ ; $f(1)=1$.
2. $c=3$. $f'(x)=2ax+b$, donc $b=-4$. $a-4+3=1$, donc $a=2$. $f(x)=2x^2-4x+3$.
3. $f'(x)=4x-4=0$ donne $x=$ **1** : c'est le sommet, au point $B$.

@@ retenir

On dérive une somme terme par terme, et les coefficients restent.
$(ax^2+bx+c)'=2ax+b$, nulle au sommet de la parabole.
Un produit ne se dérive pas terme par terme.

# 25 | Dériver un produit

> Utiliser la formule $(uv)'=u'v+uv'$.

Un rectangle a pour côtés $u$ et $v$, qui grandissent tous les deux un petit peu. Son aire gagne une bande sur un côté **et** une bande sur l'autre.

```svg
<svg viewBox="0 0 300 170" style="width:100%;max-width:340px" role="img" aria-label="Un rectangle de côtés u et v auquel on ajoute une bande à droite et une bande en bas"><rect x="30" y="20" width="190" height="95" fill="rgba(140,180,255,.18)" stroke="#8cb4ff" stroke-width="2"/><rect x="220" y="20" width="26" height="95" fill="rgba(240,184,79,.35)" stroke="#f0b84f" stroke-width="2"/><rect x="30" y="115" width="190" height="22" fill="rgba(125,211,160,.35)" stroke="#7dd3a0" stroke-width="2"/><rect x="220" y="115" width="26" height="22" fill="none" stroke="#b3b9cd" stroke-dasharray="4 3"/><g fill="#e8eaf2" font-size="15" text-anchor="middle"><text x="125" y="72">u × v</text><text x="125" y="14">u</text><text x="16" y="72">v</text><text x="272" y="66" font-size="12">+ en u</text><text x="125" y="154" font-size="12">+ en v</text></g></svg>
```

Le petit coin en pointillés est négligeable. Il reste deux bandes : l'augmentation de $u$ multipliée par $v$, et $u$ multiplié par l'augmentation de $v$.

:::prop Dérivée d'un produit
$$(uv)'=u'v+uv'$$
:::

:::methode Présenter le calcul
On écrit toujours quatre lignes : $u=\dots$, $u'=\dots$, $v=\dots$, $v'=\dots$. Puis on applique la formule et on simplifie.
:::

:::exemple $f(x)=(3x+1)(x^2-2)$
$u=3x+1$, $u'=3$, $v=x^2-2$, $v'=2x$.
$f'(x)=3(x^2-2)+(3x+1)\times2x=3x^2-6+6x^2+2x=9x^2+2x-6$.
:::

:::exemple $g(x)=x\sqrt x$ pour $x>0$
$u=x$, $u'=1$, $v=\sqrt x$, $v'=\dfrac1{2\sqrt x}$.
$g'(x)=\sqrt x+\dfrac{x}{2\sqrt x}=\sqrt x+\dfrac{\sqrt x}2=\dfrac32\sqrt x$.
:::

@@ pieges

- **$(uv)'$ n'est pas $u'v'$.** C'est l'erreur la plus fréquente de toute l'année.
- **Des parenthèses partout.** $u'v+uv'$ avec $v=x-5$ s'écrit $u'(x-5)+\dots$
- **Un simple coefficient ne mérite pas la formule.** $(5x^2)'=10x$, directement.
- **$\dfrac x{\sqrt x}=\sqrt x$.** Cette simplification revient souvent.
- **Factoriser la réponse** si l'on doit ensuite étudier son signe.

@@ 1 Appliquer la formule

1. $f(x)=(2x+1)(x-3)$
2. $g(x)=x^2(4x-5)$
3. Vérifie la question 1 en développant d'abord.

==

1. $2(x-3)+(2x+1)=4x-5$.
2. $2x(4x-5)+4x^2=12x^2-10x$.
3. $f(x)=2x^2-5x-3$, donc $f'(x)=4x-5$. C'est bien pareil.

@@ 2 Un produit avec une racine

On pose $f(x)=(x-3)\sqrt x$ pour $x>0$.

1. Montre que $f'(x)=\dfrac{3x-3}{2\sqrt x}$.
2. En quel point la tangente est-elle horizontale ?
3. Écris l'équation de la tangente au point d'abscisse 4.

==

1. $u'=1$ et $v'=\dfrac1{2\sqrt x}$. $f'(x)=\sqrt x+\dfrac{x-3}{2\sqrt x}=\dfrac{2x+x-3}{2\sqrt x}=\dfrac{3x-3}{2\sqrt x}$.
2. $3x-3=0$ donne $x=1$. $f(1)=-2$ : point $(1\,;-2)$.
3. $f(4)=2$ et $f'(4)=\dfrac94$. $y=\dfrac94(x-4)+2=\dfrac94x-7$.

@@ 2 Le prix et la demande

Un club vend $q(x)=200-4x$ entrées quand le prix est de $x$ euros ($0\leq x\leq50$). La recette est $R(x)=x\,q(x)$.

1. Calcule $R'(x)$ avec la formule du produit.
2. Que vaut $R'(10)$ ? Interprète : si on part de 10 € et qu'on augmente un peu le prix, que fait la recette ?
3. Pour quel prix a-t-on $R'(x)=0$ ? Quelle est alors la recette ?

==

1. $R'(x)=1\times(200-4x)+x\times(-4)=200-8x$.
2. $R'(10)=120>0$ : la recette **augmente**, d'environ 120 € pour 1 € de plus.
3. $x=25$ €. $R(25)=25\times100=$ **2 500 €**.

@@ retenir

$(uv)'=u'v+uv'$, jamais $u'v'$.
On écrit d'abord $u$, $u'$, $v$, $v'$, puis on applique la formule avec des parenthèses.

# 26 | Dériver un inverse et un quotient

> Dériver $\dfrac1v$ et $\dfrac uv$.

:::prop Deux formules
Sur un intervalle où $v$ ne s'annule pas :
$$\left(\dfrac1v\right)'=-\dfrac{v'}{v^2}\qquad\text{et}\qquad\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$$
:::

**D'où vient la deuxième ?** $\dfrac uv=u\times\dfrac1v$. On applique la formule du produit : $u'\times\dfrac1v+u\times\left(-\dfrac{v'}{v^2}\right)$. On met sur le même dénominateur $v^2$ et c'est fini.

:::exemple Un quotient
$f(x)=\dfrac{2x+1}{x-3}$ pour $x\neq3$. $u=2x+1$, $u'=2$, $v=x-3$, $v'=1$.
$$f'(x)=\dfrac{2(x-3)-(2x+1)}{(x-3)^2}=\dfrac{-7}{(x-3)^2}$$
Le dénominateur est un carré, donc positif : $f'(x)$ est toujours négatif.
:::

:::exemple Un inverse
$g(x)=\dfrac1{x^2+1}$. $v=x^2+1$, $v'=2x$. Donc $g'(x)=\dfrac{-2x}{(x^2+1)^2}$.
:::

:::methode Bien choisir sa formule
- Numérateur constant, comme $\dfrac5{x+2}$ : formule de l'inverse avec un coefficient.
- Dénominateur constant, comme $\dfrac{x^2+3}{4}$ : simple coefficient $\dfrac14$.
- $x$ en haut et en bas : formule du quotient.
:::

**Ne développe pas le dénominateur.** On garde $(x-3)^2$ : son signe est évident, et c'est le signe de $f'$ qui nous intéressera bientôt.

@@ pieges

- **L'ordre compte à cause du moins.** C'est $u'v-uv'$, en commençant par $u'v$.
- **Parenthèses après le moins.** $-(2x+1)$ donne $-2x-1$.
- **On ne simplifie pas un terme isolé.** Dans $\frac{2(x-3)-(2x+1)}{(x-3)^2}$, on ne barre pas $(x-3)$ : il n'est pas en facteur de tout le numérateur.
- **Dire où l'on travaille.** On exclut les valeurs qui annulent $v$.

@@ 1 Choisir la formule

Dérive chaque fonction, sur un intervalle où elle est définie.

1. $f(x)=\dfrac{1}{3x+2}$
2. $g(x)=\dfrac{x^2-5}{4}$
3. $k(x)=\dfrac{x}{x+1}$

==

1. $-\dfrac{3}{(3x+2)^2}$
2. $\dfrac{2x}4=\dfrac x2$, sans formule du quotient.
3. $\dfrac{(x+1)-x}{(x+1)^2}=\dfrac1{(x+1)^2}$.

@@ 2 Tangentes et quotient

On pose $f(x)=\dfrac{x^2+3}{x+1}$ pour $x\neq-1$.

1. Montre que $f'(x)=\dfrac{x^2+2x-3}{(x+1)^2}$.
2. Trouve les points où la tangente est horizontale.
3. Écris l'équation de la tangente au point d'abscisse 0.

==

1. $u'=2x$, $v'=1$. Numérateur : $2x(x+1)-(x^2+3)=2x^2+2x-x^2-3=x^2+2x-3$.
2. $x^2+2x-3=(x-1)(x+3)=0$ : $x=1$ ou $x=-3$. $f(1)=2$ et $f(-3)=\dfrac{12}{-2}=-6$ : points $(1\,;2)$ et $(-3\,;-6)$.
3. $f(0)=3$ et $f'(0)=-3$ : $y=-3x+3$.

@@ 2 La concentration

Après une piqûre, la concentration d'un médicament dans le sang, en mg/L, est $C(t)=\dfrac{6t}{t^2+4}$ ($t$ en heures, $t\geq0$).

1. Calcule $C'(t)$.
2. Calcule $C'(0)$ et $C'(4)$, et interprète leurs signes.
3. À quel instant a-t-on $C'(t)=0$ ? Quelle est alors la concentration ?

==

1. $C'(t)=\dfrac{6(t^2+4)-6t\times2t}{(t^2+4)^2}=\dfrac{24-6t^2}{(t^2+4)^2}$.
2. $C'(0)=\dfrac{24}{16}=1{,}5>0$ : la concentration monte. $C'(4)=\dfrac{24-96}{400}=-0{,}18<0$ : elle descend.
3. $24-6t^2=0$ donne $t=2$ h. $C(2)=\dfrac{12}{8}=$ **1,5 mg/L** : c'est le pic.

@@ retenir

$\left(\dfrac1v\right)'=-\dfrac{v'}{v^2}$ et $\left(\dfrac uv\right)'=\dfrac{u'v-uv'}{v^2}$.
On commence par $u'v$, on met des parenthèses après le moins, on garde $v^2$ non développé.

# 27 | Quand la dérivée n'existe pas

> Comprendre pourquoi la valeur absolue et la racine carrée ne sont pas dérivables en 0.

Une route bien lisse a une direction à chaque instant. Mais à un angle vif, quelle est la direction ? Il n'y en a pas une seule. Certaines courbes ont de tels accidents.

:::def Rappel : la valeur absolue
$|x|=x$ si $x\geq0$, et $|x|=-x$ si $x<0$. C'est la distance entre $x$ et $0$. Exemples : $|5|=5$, $|-3|=3$.
:::

!courbe f=abs(x) ; -3,3,-1,3 ; point 0,0,O ; alt Courbe de la valeur absolue, en forme de V, avec une pointe à l'origine ; legende La valeur absolue : une pointe en 0. À gauche la pente est −1, à droite elle est 1.

### Une pointe : $f(x)=|x|$ en $0$

Le taux de variation entre $0$ et $h$ vaut $\dfrac{|h|}{h}$.
- Si $h>0$, il vaut $1$.
- Si $h<0$, il vaut $\dfrac{-h}{h}=-1$.

Il ne s'approche pas d'un seul nombre : $|x|$ **n'est pas dérivable en 0**.

### Une tangente verticale : $f(x)=\sqrt x$ en $0$

Pour $h>0$, le taux vaut $\dfrac{\sqrt h}{h}=\dfrac1{\sqrt h}$.

| $h$ | 0,01 | 0,0001 | 0,000001 |
|---|---|---|---|
| Taux | 10 | 100 | 1 000 |

Il part vers l'infini : la racine **n'est pas dérivable en 0**. La courbe démarre à la verticale, et une verticale n'a pas de pente.

:::prop Bilan
Une fonction peut être définie en $a$, avoir une courbe sans trou, et ne pas être dérivable en $a$.
:::

@@ pieges

- **Définie ne veut pas dire dérivable.** $|x|$ et $\sqrt x$ existent en $0$, mais pas leur dérivée en $0$.
- **$|x|$ est dérivable partout ailleurs.** Sa dérivée vaut $1$ pour $x>0$ et $-1$ pour $x<0$.
- **$|-x|=|x|$, et $\sqrt{x^2}=|x|$**, pas $x$. Avec $x=-3$ : $\sqrt9=3$.
- **Il faut regarder des deux côtés.** Ne tester que $h>0$ cacherait la pointe.

@@ 1 Valeurs absolues

1. Calcule $|-7|$, $|2-5|$ et $|\sqrt2-1|$.
2. Écris sans valeur absolue $|x-3|$, selon la valeur de $x$.
3. Où se trouve la pointe de la courbe de $x\mapsto|x-3|$ ?

==

1. $7$ ; $3$ ; $\sqrt2-1$ (car $\sqrt2>1$, le nombre est déjà positif).
2. $x-3$ si $x\geq3$, et $3-x$ si $x<3$.
3. Au point $(3\,;0)$, là où l'expression change.

@@ 2 Dérivable ou non ?

On pose $f(x)=x|x|$.

1. Écris $f(x)$ sans valeur absolue, selon le signe de $x$.
2. Calcule le taux de variation entre $0$ et $h$.
3. $f$ est-elle dérivable en $0$ ? Si oui, donne $f'(0)$.

==

1. $f(x)=x^2$ si $x\geq0$, et $f(x)=-x^2$ si $x<0$.
2. $\dfrac{h|h|-0}{h}=|h|$.
3. $|h|$ tend vers $0$ des deux côtés : **oui**, $f'(0)=0$. Une valeur absolue ne crée pas toujours une pointe.

@@ 2 Vrai ou faux ?

Réponds en justifiant.

1. « Si $f$ n'est pas dérivable en $a$, alors $f(a)$ n'existe pas. »
2. « La fonction $x\mapsto x\sqrt x$ est dérivable en $0$. »
3. « La fonction $x\mapsto|x^2+1|$ n'est pas dérivable en $0$, car il y a une valeur absolue. »

==

1. **Faux** : $|x|$ en $0$ est un contre-exemple, $|0|=0$ existe.
2. **Vrai** : pour $h>0$, le taux vaut $\dfrac{h\sqrt h}{h}=\sqrt h$, qui tend vers $0$. La dérivée en $0$ vaut $0$.
3. **Faux** : $x^2+1$ est toujours positif, donc $|x^2+1|=x^2+1$, dérivable partout.

@@ retenir

$|x|$ n'est pas dérivable en $0$ : deux pentes différentes, une pointe.
$\sqrt x$ n'est pas dérivable en $0$ : le taux part vers l'infini, tangente verticale.
Être définie ne suffit pas pour être dérivable.

# 28 | La dérivée dans la vraie vie

> Interpréter une dérivée comme une vitesse ou un coût marginal, et faire le bilan sur la dérivation.

Une dérivée répond toujours à la même question : **à quelle vitesse ça change ?** Son unité est l'unité de $f$ divisée par l'unité de $x$.

| $f$ | $x$ | $f'$ | Unité |
|---|---|---|---|
| distance (m) | temps (s) | vitesse | m/s |
| vitesse (m/s) | temps (s) | accélération | m/s² |
| température (°C) | temps (min) | rapidité du réchauffement | °C/min |
| coût (€) | quantité | coût marginal | € par objet |

:::def Coût marginal
Si $C(q)$ est le coût pour produire $q$ objets, le coût marginal est le coût de l'objet suivant : $C(q+1)-C(q)$. Pour une grande production, il est très proche de $C'(q)$.
:::

:::exemple Des vélos
$C(q)=0{,}1q^2+50q+2000$. $C'(q)=0{,}2q+50$, donc $C'(100)=70$ : le 101e vélo coûte environ 70 €. Le calcul exact $C(101)-C(100)$ donne 70,10 €.
:::
%% abs((0.1*101**2+50*101)-(0.1*100**2+50*100)-70.1)<1e-9

### Le tableau de bord de la dérivation

| Opération | Dérivée |
|---|---|
| $ku$ | $ku'$ |
| $u+v$ | $u'+v'$ |
| $uv$ | $u'v+uv'$ |
| $\dfrac1v$ | $-\dfrac{v'}{v^2}$ |
| $\dfrac uv$ | $\dfrac{u'v-uv'}{v^2}$ |

@@ pieges

- **Coût moyen et coût marginal sont différents.** Moyen : $\frac{C(q)}q$. Marginal : $C'(q)$, le prix du suivant.
- **Donner l'unité.** « $f'(3)=6$ » ne dit rien ; « 6 m/s à la 3e seconde » dit tout.
- **$f'$ diminue ne veut pas dire que $f$ diminue.** Si une voiture ralentit de 50 à 30 km/h, elle avance toujours.
- **Une vitesse négative** signifie que la grandeur diminue, ou qu'on revient en arrière.

@@ 1 Questions éclair

Dérive.

1. $x^3-4x+1$
2. $\dfrac5x$
3. $(x+2)(x^2-1)$
4. $\dfrac{x-1}{x+1}$

==

1. $3x^2-4$
2. $-\dfrac5{x^2}$
3. $(x^2-1)+(x+2)\times2x=3x^2+4x-1$
4. $\dfrac{(x+1)-(x-1)}{(x+1)^2}=\dfrac2{(x+1)^2}$

@@ 2 Le métro

Entre deux stations, la distance parcourue par un métro, en mètres, est $d(t)=-\dfrac{t^3}{90}+t^2$, pour $t$ entre 0 et 60 s.

1. Calcule la distance entre les deux stations.
2. Exprime la vitesse $v(t)=d'(t)$. Vérifie que le métro est à l'arrêt au début et à la fin.
3. Exprime l'accélération $a(t)=v'(t)$. À quel instant est-elle nulle ? Quelle est alors la vitesse, en km/h ?

==

1. $d(60)=-\dfrac{216\,000}{90}+3600=-2400+3600=$ **1 200 m**.
2. $v(t)=-\dfrac{t^2}{30}+2t$. $v(0)=0$ et $v(60)=-120+120=0$.
3. $a(t)=-\dfrac t{15}+2$, nulle pour $t=30$ s. $v(30)=-30+60=30$ m/s, soit **108 km/h** : c'est la vitesse maximale.

@@ 2 L'atelier de bijoux

Le coût de fabrication de $q$ bijoux est $C(q)=0{,}5q^2+4q+50$ (en euros). Chaque bijou est vendu 24 €.

1. Exprime le coût marginal $C'(q)$.
2. Pour quelles quantités fabriquer un bijou de plus coûte-t-il moins que son prix de vente ?
3. Exprime le bénéfice $B(q)$ et vérifie que $B'(q)=0$ pour la quantité limite trouvée. Calcule ce bénéfice.

==

1. $C'(q)=q+4$.
2. $q+4<24$ donne $q<20$ : jusqu'à environ **20 bijoux**.
3. $B(q)=24q-0{,}5q^2-4q-50=-0{,}5q^2+20q-50$. $B'(q)=-q+20$, nulle pour $q=20$. $B(20)=-200+400-50=$ **150 €**.

@@ retenir

La dérivée mesure la rapidité d'un changement ; son unité est « unité de $f$ par unité de $x$ ».
Vitesse = dérivée de la distance. Accélération = dérivée de la vitesse.
Coût marginal $\approx C'(q)$ : le coût d'un objet de plus.
