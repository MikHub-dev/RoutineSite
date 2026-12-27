/* Module 7 : algorithmes et IA */
{const bol=(X,Y)=>Cb(x=>x*x,-4.6,4.6,X,Y,'k',4),X=v=>180+v*36,Y=v=>290-v*11.5;
const pasD=(eta,n,x0=4)=>{const l=[x0];for(let i=0;i<n;i++)l.push(l[i]*(1-2*eta));return l};
const film=(eta,n)=>p=>{const l=pasD(eta,n),k=Math.min(n-.001,cl(p,.05,.9)*n),i=Math.floor(k),u=ez(k-i),x=mx(l[i],l[i+1],u);const bd=v=>Math.max(-4.6,Math.min(4.6,v));let g=bol(X,Y);for(let j=0;j<i;j++)g+=Li(X(bd(l[j])),Y(bd(l[j])**2),X(bd(l[j+1])),Y(bd(l[j+1])**2),'r',2.5,'5 5')+Ci(X(bd(l[j])),Y(bd(l[j])**2),5,'g');const yy=bd(x)**2;return g+Ci(X(bd(x)),Y(yy)-10,12,'r','b',2)+Tx(180,328,'pas n° '+Math.min(n,i+1),17)};
D(31,{t:"Descendre la pente : comment une IA apprend",a:"Une IA commence avec de mauvais réglages. À chaque erreur, elle fait un petit pas dans le sens qui la corrige. La taille du pas change tout.",
g:{k:'min',r:"le fond du bol, à 0,01 près",b:"le moins de pas",u:"pas",e:[["Départ : pas trop petit, 0,05",57,"Elle descend bien, mais lentement."],["Pas trop grand, 0,9",27,"Elle rebondit d'un bord à l'autre."],["Bon pas, 0,2",12,"Descente rapide et régulière."],["Réglage idéal : 0,5",1,"Droit au but, dans ce bol."]],l:["Limite",1,"On ne peut pas arriver sans bouger."],f:"De 57 pas à 1 pour le même résultat. Dans une vraie IA, ce gain se compte en jours de calcul."},
lab:{x:['Taille du pas','',.05,1.05,.05,.1],y:['Distance au fond après 10 pas',''],f:e=>4*Math.abs(1-2*e)**10,yr:[0,10],
m:e=>Math.abs(e-.5)<.01?"Pas idéal pour ce bol : le fond est atteint en un seul pas.":e>1.01?"Le pas est trop grand : elle rebondit de plus en plus haut.":e>.99?"Elle saute d'un bord à l'autre sans jamais descendre.":e<.15?"Pas trop petit : elle avance, mais lentement.":e<.5?"Bonne descente régulière.":"Elle dépasse le fond à chaque fois, mais finit par s'en approcher.",
d:e=>{const l=pasD(e,10),b=v=>Math.max(-4.6,Math.min(4.6,v));let g=bol(X,Y);for(let i=0;i<10;i++)g+=Li(X(b(l[i])),Y(b(l[i])**2),X(b(l[i+1])),Y(b(l[i+1])**2),'r',2.5);return g+l.map((x,i)=>Ci(X(b(x)),Y(b(x)**2),i==0?9:i==10?10:5,i==10?'r':'k','b',2)).join('')+Tx(X(4)-22,Y(16)+4,'départ',15,'k','end')}},
an:{t:"Trois tailles de pas",s:[
[7,"Pas trop petit : la bille descend bien, mais elle est encore loin du fond après 8 pas.",film(.06,8)],
[7,"Bon pas : elle avance vite au début, puis ralentit toute seule quand la pente s'adoucit.",film(.2,8)],
[8,"Pas trop grand : elle dépasse le fond, remonte de l'autre côté, et finit par sortir du bol.",film(1.04,8)]]},
c:[["Le même geste, des millions de fois","<p>Reviens au randonneur dans le brouillard, mais cette fois il veut descendre. Il regarde la pente sous ses pieds et fait un pas dans le sens de la descente. Puis il recommence.</p><p>Une IA fait la même chose. Son altitude, c'est son <b>erreur</b>. Sa position, ce sont ses réglages : parfois des milliards de nombres. Apprendre, c'est descendre.</p>"],
["La taille du pas","<p>Dans notre bol, le nouveau point vaut : position − pas × pente. Avec un pas minuscule, il faut des milliers d'étapes. Avec un pas trop grand, on saute par-dessus le fond, et l'erreur <b>augmente</b>.</p><p>Remarque l'avantage : près du fond, la pente devient faible, donc les pas raccourcissent d'eux-mêmes.</p>"],
["Pourquoi pas tout essayer ?","<p>Avec un seul réglage, on peut essayer 100 valeurs. Avec 10 réglages, il en faudrait 100 multiplié par lui-même 10 fois : cent milliards de milliards. La pente indique la bonne direction <b>sans tout essayer</b>. C'est ce qui rend l'apprentissage possible.</p>"]],
l:["la descente de gradient","<p>Pour minimiser f, on répète :</p><p class='eq'>x ← x − η f'(x)</p><p>η (êta) est le <b>taux d'apprentissage</b>. Avec f(x) = x², f'(x) = 2x, donc x est multiplié par (1 − 2η) à chaque étape. La suite est géométrique :</p><ul><li>0 < η < ½ : elle descend sans changer de côté ;</li><li>η = ½ : elle atteint le fond en un pas ;</li><li>½ < η < 1 : elle oscille et converge ;</li><li>η > 1 : elle diverge.</li></ul><p>Avec plusieurs réglages, la dérivée devient le <b>gradient</b> : la liste des dérivées par rapport à chaque réglage. Un réseau de neurones calcule la sienne par rétropropagation, pour un coût proche de celui d'un simple calcul de l'erreur. C'est une économie prodigieuse.</p>"],
r:["Apprendre, pour une IA, c'est faire baisser une erreur pas à pas.","Un pas trop petit est lent, un pas trop grand fait diverger.","La pente donne la direction sans avoir à tout essayer."],
m:"Règle l'eau de la douche à la bonne température en tournant très peu le robinet, puis beaucoup. Quel « pas » te mène le plus vite au bon réglage ?",
q:[M("Que cherche à diminuer une IA quand elle apprend ?",["Son erreur","Son nombre de réglages","Sa vitesse","La quantité de données"],"Les réglages changent pour que les réponses se rapprochent des bonnes."),
M("Que se passe-t-il si le pas est beaucoup trop grand ?",["On saute par-dessus le fond et l'erreur grandit","On atteint toujours le fond en un pas","On reste immobile","La courbe change de forme"],"La bille rebondit de plus en plus haut."),
M("Et si le pas est minuscule ?",["On descend, mais très lentement","On remonte la pente","On atteint un autre creux","L'erreur devient négative"],"Il faudra beaucoup plus d'étapes, donc de temps et d'énergie."),
N("Position 4, pente 8, pas 0,25. Quelle est la nouvelle position ? (position − pas × pente)",2,0,"","4 − 0,25 × 8 = 4 − 2 = 2."),
N("À la position 2, la pente vaut 4. Avec le même pas, quelle est la position suivante ?",1,0,"","2 − 0,25 × 4 = 1."),
M("Pourquoi les pas raccourcissent-ils près du fond ?",["Parce que la pente devient faible","Parce que l'IA est fatiguée","Parce que le pas change de valeur","Parce qu'il n'y a plus de données"],"Le déplacement est pas × pente : quand la pente tend vers 0, le déplacement aussi."),
N("Avec f(x) = x² et η = 0,1, par quel nombre x est-il multiplié à chaque étape ?",.8,0,"","1 − 2 × 0,1 = 0,8."),
N("En partant de x = 10 avec ce réglage, où est-on après 3 étapes ?",5.12,.001,"","10 × 0,8³ = 10 × 0,512 = 5,12."),
M("Pour f(x) = x², à partir de quelle valeur de η la méthode diverge-t-elle ?",["Dès que η dépasse 1","Dès que η dépasse 0,1","Dès que η dépasse 0,5","Jamais"],"Il faut |1 − 2η| < 1, donc 0 < η < 1. Entre 0,5 et 1, elle oscille mais converge."),
N("f(x) = (x − 3)², départ x = 0, η = 0,1. Quelle est la position après un pas ?",.6,0,"","f'(0) = 2 × (0 − 3) = −6, donc x = 0 − 0,1 × (−6) = 0,6.")],
py:{t:"apprendre une droite",i:"Une mini-IA cherche a et b pour que y = a·x + b passe au plus près des points. Complète la mise à jour des réglages.",
c:`points = [(1, 5.1), (2, 6.9), (3, 9.2), (4, 10.8), (5, 13.1)]   # à peu près y = 2x + 3

def erreur(a, b):
    return sum((a * x + b - y) ** 2 for x, y in points) / len(points)

def apprendre(pas, etapes=2000):
    a, b = 0.0, 0.0
    n = len(points)
    for i in range(etapes):
        pente_a = sum(2 * (a * x + b - y) * x for x, y in points) / n
        pente_b = sum(2 * (a * x + b - y) for x, y in points) / n
        a = a - pas * pente_a  #@ descends la pente pour a
        b = b - pas * pente_b  #@ descends la pente pour b
        if i in (0, 9, 99, 1999):
            print("  étape", i + 1, "a =", round(a, 3), "b =", round(b, 3), "erreur", round(erreur(a, b), 4))

for pas in (0.001, 0.05):
    print("pas", pas)
    apprendre(pas)`,
o:"compare les erreurs à l'étape 100 pour les deux pas. Essaie ensuite un pas de 0,09 avec 100 étapes : que se passe-t-il ?"}})}

{const re=x=>150-55*Math.exp(-(((x-2.4)/1.1)**2))-115*Math.exp(-(((x-7)/1.25)**2))-22*Math.exp(-(((x-9.4)/.5)**2)),X=v=>10+v*34,Y=v=>300-v*1.35,sol=()=>{let d='M10 330';for(let i=0;i<=120;i++){const x=i/12;d+=`L${fx(X(x))} ${fx(Y(re(x)))}`}return Pa(d+'L350 330Z','y','k',4)},bi2=(x,h=0)=>Ci(X(x),Y(re(x))-13-h,12,'r','b',2),th=T=>Re(16,20,16,76,'b','k',2,8)+Re(19,23+70*(1-T),10,70*T,'r','n',0,5)+Tx(40,34,'chaleur',14,'k','start');
D(32,{t:"Secouer pour mieux ranger : le recuit simulé",a:"Une bille coincée dans un petit creux ne trouvera jamais le grand. Sauf si tu secoues la boîte, fort au début, puis de moins en moins.",
g:{r:"8 000 petits mouvements",b:"le plus de réussites sur 50 lancements",e:[["Départ : aucune secousse",0,"La bille reste toujours dans le premier creux."],["Secousse, puis refroidissement brutal",0,"Elle se fige trop tôt."],["Réglage idéal : refroidissement lent",44,"Elle explore, puis s'installe au fond."]],l:["Limite",50,"Réussir à tous les coups demanderait beaucoup plus de mouvements."],f:"De 0 à 44 réussites sur 50 avec le même nombre de mouvements."},alt:"Une bille secouée quitte un petit creux et finit dans le plus profond",
an:{t:"De la chaleur au repos",s:[
[7,"Sans secousse, la bille descend dans le premier creux et y reste. Pourtant, un creux plus profond existe à côté.",p=>{const x=mx(.9,2.4,ez(p,.05,.4))+.35*Math.exp(-p*7)*Math.sin(p*30);return sol()+bi2(x)+(p>.6?Tx(X(7),62,'le vrai fond',16)+Fl(X(7),72,X(7),Y(re(7))-20,'k',4):'')}],
[9,"On chauffe : la bille s'agite fort et accepte de remonter. Elle visite tout le paysage.",p=>{const x=4.9+3.6*Math.sin(p*13-1)*Math.cos(p*4.1);return sol()+bi2(x,34*Math.abs(Math.sin(p*46)))+th(1)}],
[9,"On refroidit lentement : elle s'agite de moins en moins. Elle quitte encore les petits creux, mais plus le grand.",p=>{const k=1-ez(p,0,.95),x=7+2.9*k*Math.sin(p*20);return sol()+bi2(x,30*k*Math.abs(Math.sin(p*46)))+th(Math.max(.03,k))}],
[7,"Refroidie trop vite, elle se fige n'importe où. Le temps passé à refroidir est le prix d'un bon résultat.",p=>{const k=1-ez(p,0,.18),x=mx(9.4,9.2,k)+k*Math.sin(p*60)*1.2;return sol()+bi2(Math.min(9.9,x),30*k*Math.abs(Math.sin(p*60)))+th(Math.max(.03,k))}]]},
c:[["Accepter de perdre un peu","<p>Au jour 3, le randonneur restait coincé sur une petite colline. Ici, la solution consiste à accepter <b>parfois</b> un pas qui empire la situation. C'est le seul moyen de sortir d'un creux.</p><p>Au début, on accepte presque tout : on explore. À la fin, on n'accepte plus que les améliorations : on affine.</p>"],
["Une idée venue des forgerons","<p>Le métal refroidi brutalement garde des défauts et devient cassant. Refroidi lentement, ses atomes ont le temps de se ranger dans une position de basse énergie. Cette opération s'appelle le <b>recuit</b>.</p><p>En 1983, des chercheurs ont transformé ce geste en algorithme. Depuis, le recuit simulé sert à placer les composants d'une puce, à faire des emplois du temps ou à trouver des tournées courtes.</p>"],
["Très bon, sans garantie","<p>Le résultat dépend en partie du hasard. La bonne pratique : lancer le programme plusieurs fois avec des départs différents, garder le meilleur, et regarder si les résultats se ressemblent. S'ils sont très dispersés, il faut refroidir plus lentement.</p>"]],
l:["la règle de Metropolis","<p>À chaque étape, on propose un petit changement. Soit Δ la variation du coût :</p><ul><li>si Δ ≤ 0, on accepte ;</li><li>sinon, on accepte avec la probabilité e^(−Δ/T).</li></ul><p>T est la <b>température</b>, dans la même unité que le coût. Pour Δ = 2 : à T = 2, on accepte 37 % du temps ; à T = 0,5, seulement 2 %.</p><p>Souvent, T est multipliée à chaque étape par un nombre un peu inférieur à 1, par exemple 0,9997. Après 1 000 étapes, il en reste 0,9997¹⁰⁰⁰ ≈ 74 %.</p><p>On démontre qu'un refroidissement extrêmement lent, en 1/log(étape), trouve le minimum global avec une probabilité qui tend vers 1. Il est trop lent en pratique : on échange la garantie contre du temps.</p>"],
r:["Accepter parfois une perte permet de sortir d'un creux local.","On explore d'abord, on affine ensuite.","On relance plusieurs fois et on compare les résultats."],
m:"Verse des billes ou du riz dans une boîte et tasse en secouant fort, puis doucement. Compare avec une boîte non secouée : combien de place gagnes-tu ?",
q:[M("Pourquoi la bille reste-t-elle coincée sans secousse ?",["Il faudrait d'abord remonter pour sortir du creux","Elle a déjà trouvé le fond le plus bas","Elle est trop lourde pour rouler","Le paysage change sans cesse"],"Elle est dans un minimum local : tout chemin commence par une montée."),
M("Que fait le recuit simulé quand la température est haute ?",["Il accepte souvent des changements défavorables","Il refuse tous les changements","Il choisit toujours le meilleur voisin","Il s'arrête aussitôt"],"C'est la phase d'exploration."),
M("Que se passe-t-il si l'on refroidit trop vite ?",["On se fige dans une solution moyenne","On trouve toujours le meilleur résultat","Le programme ne s'arrête jamais","La température remonte"],"Il n'y a pas eu assez de temps pour explorer."),
M("D'où vient le nom « recuit » ?",["Du travail des métaux","De la cuisine","De la météo","De la médecine"],"Le forgeron refroidit lentement le métal pour en retirer les défauts."),
N("Quatre lancements donnent des longueurs de 14,2, 13,8, 15,0 et 13,8 km. Laquelle garde-t-on ?",13.8,0,"km","On minimise : la plus petite, 13,8 km. La trouver deux fois est bon signe."),
M("Le recuit simulé garantit-il la meilleure solution en un temps court ?",["Non, mais il en donne souvent une très bonne","Oui, dans tous les cas","Oui, si l'ordinateur est rapide","Non, il donne toujours la pire"],"C'est une méthode approchée. On vérifie en la relançant."),
N("Un changement augmente le coût de 2, à la température T = 2. Quelle est la probabilité de l'accepter, au centième ?",Math.exp(-1),.006,"","e^(−2/2) = e⁻¹ ≈ 0,37."),
N("Et à la température T = 0,5, au centième ?",Math.exp(-4),.003,"","e^(−2/0,5) = e⁻⁴ ≈ 0,02."),
N("La température part de 2 et est multipliée par 0,9997 à chaque étape. Combien vaut-elle après 1 000 étapes, au centième ?",2*.9997**1000,.01,"","2 × 0,9997¹⁰⁰⁰ ≈ 2 × 0,741 ≈ 1,48."),
M("Un changement a Δ = −3 (le coût baisse). Quelle est la probabilité de l'accepter ?",["1, toujours","0, jamais","e⁻³","1/3"],"Une amélioration est toujours acceptée, quelle que soit la température.")],
py:{t:"programmer un recuit",i:"La bille cherche le point le plus bas d'un paysage à plusieurs creux. Complète la règle d'acceptation et le refroidissement.",
c:`import random
from math import exp

def cout(x):
    return 150 - 55 * exp(-((x - 2.4) / 1.1) ** 2) - 115 * exp(-((x - 7) / 1.25) ** 2) - 22 * exp(-((x - 9.4) / 0.5) ** 2)

def recuit(temperature, refroidissement, graine, etapes=8000):
    rng = random.Random(graine)
    x = 1.0
    for _ in range(etapes):
        candidat = min(10, max(0, x + rng.uniform(-0.5, 0.5)))
        delta = cout(candidat) - cout(x)
        if delta <= 0 or rng.random() < exp(-delta / temperature):  #@ accepte si ça baisse, ou avec la probabilité exp(-delta / temperature)
            x = candidat
        temperature = max(1e-6, temperature * refroidissement)  #@ refroidis un peu (garde au moins 1e-6)
    return x

for nom, T, r in [("sans chaleur", 1e-6, 1), ("trop rapide", 60, 0.95), ("lent", 60, 0.999)]:
    fins = [recuit(T, r, g) for g in range(50)]
    reussites = sum(cout(x) < 40 for x in fins)
    print(nom, ":", reussites, "réussites sur 50")`,
o:"sans chaleur, la bille reste toujours dans le premier creux. Change le nombre d'étapes, la température de départ et le refroidissement : arrives-tu à 48 réussites sur 50 ?"}})}

{const P33=[1,3,4],glo=n=>{let r=[],k=n;for(const p of [4,3,1])while(k>=p){r.push(p);k-=p}return r},opt=n=>{const d=[[]];for(let i=1;i<=n;i++){let b=null;for(const p of P33)if(i>=p&&(!b||d[i-p].length+1<b.length))b=[...d[i-p],p];d.push(b)}return d[n].sort((a,b)=>b-a)};
const rang=(l,y)=>{let x=26,g='';const s=Math.min(1,300/l.reduce((a,p)=>a+(p===4?52:p===3?46:34)+6,0));l.forEach(p=>{const r=(p===4?26:p===3?23:17)*s;x+=r;g+=Ci(x,y,r,p===4?'r':p===3?'y':'b','k',3)+Tx(x,y+6*s,p,18*s,p===4?'b':p===3?'o':'k');x+=r+6*s});return g};
D(33,{t:"Le glouton et le malin",a:"Rendre la monnaie avec le moins de pièces possible : on commence par la plus grosse. Avec les euros, ça marche. Avec d'autres pièces, c'est un piège.",
g:{k:'min',r:"6 à rendre, avec des pièces de 1, 3 et 4",b:"le moins de pièces",u:"pièces",e:[["Départ : que des pièces de 1",6,"Ça marche, mais c'est lourd."],["Le glouton : 4 + 1 + 1",3,"La plus grosse d'abord."],["Réglage idéal : 3 + 3",2,"Il fallait renoncer à la pièce de 4."]],l:["Limite prouvée",2,"Une seule pièce vaut au plus 4."],f:"De 6 à 2 pièces pour rendre la même somme."},
lab:{g:"Choisis la somme à rendre (pièces de 1, 3 et 4)",x:['Somme','',1,20,1,5],y:['Pièces du glouton',''],disc:true,f:n=>glo(n).length,o:n=>[['Meilleur choix',opt(n).length+' pièce'+(opt(n).length>1?'s':'')]],
m:n=>glo(n).length>opt(n).length?"Le glouton perd ! Il a pris une pièce de 4 trop vite.":"Le glouton fait aussi bien que le meilleur choix.",
d:n=>{const a=glo(n),b=opt(n);return Tx(20,48,'Glouton : toujours la plus grosse',17,'k','start')+rang(a,96)+Tx(20,186,'Meilleur choix possible',17,'k','start')+rang(b,234)+Tx(180,312,a.length>b.length?a.length+' pièces contre '+b.length:'égalité',20,a.length>b.length?'r':'v')}},
c:[["Prendre le meilleur tout de suite","<p>Un algorithme <b>glouton</b> choisit à chaque étape ce qui semble le meilleur sur le moment, sans jamais revenir en arrière. Il est simple et très rapide.</p><p>Pour rendre 8 € avec nos pièces et billets, il prend 5, puis 2, puis 1 : trois objets, impossible de faire mieux. Le système de l'euro a été choisi pour que le glouton réussisse toujours.</p>"],
["Le contre-exemple","<p>Imagine un pays où il existe seulement des pièces de 1, 3 et 4. Pour rendre 6, le glouton prend 4, puis 1, puis 1 : trois pièces. Mais 3 + 3 n'en demande que <b>deux</b>.</p><p>Un bon premier pas peut mener à une mauvaise fin. Il suffit d'un seul contre-exemple pour savoir que la méthode n'est pas toujours la meilleure.</p>"],
["Construire à partir des petits cas","<p>La méthode sûre : trouver la meilleure façon de rendre 1, puis 2, puis 3… en réutilisant à chaque fois les réponses déjà connues. On ne recalcule jamais deux fois la même chose. C'est la <b>programmation dynamique</b>.</p><p>Elle est un peu plus longue que le glouton, mais toujours exacte, et infiniment plus rapide que d'essayer toutes les combinaisons.</p>"]],
l:["la programmation dynamique","<p>Soit C(n) le nombre minimal de pièces pour rendre n. La dernière pièce rendue vaut p, et le reste doit lui aussi être rendu de façon optimale :</p><p class='eq'>C(0) = 0, C(n) = 1 + min C(n − p)</p><p>où le minimum porte sur les pièces p ≤ n. C'est le <b>principe d'optimalité</b> de Bellman : un morceau d'une solution optimale est lui-même optimal.</p><p>Pour les pièces 1, 3, 4 : C(1) = 1, C(2) = 2, C(3) = 1, C(4) = 1, C(5) = 2, C(6) = 2.</p><p>Certains problèmes se prêtent au glouton, et on le <b>prouve</b> : le code de Huffman (jour 26) en est un. Pour choisir le plus d'activités compatibles dans une journée, le bon critère glouton est de prendre celle qui se termine le plus tôt.</p>"],
r:["Glouton : rapide, simple, mais pas toujours optimal.","Un seul contre-exemple suffit à le prouver.","La programmation dynamique réutilise les réponses des petits problèmes."],
m:"Regarde le programme de cinq émissions ou activités avec leurs horaires. Combien peux-tu en suivre au maximum ? Teste « celle qui finit le plus tôt ».",
q:[N("Avec des pièces de 1, 3 et 4, combien de pièces le glouton utilise-t-il pour rendre 6 ?",3,0,"pièces","4 + 1 + 1 : 3 pièces."),
N("Quel est le minimum possible pour rendre 6 ?",2,0,"pièces","3 + 3 : 2 pièces."),
N("Avec 1, 2 et 5 €, combien d'objets faut-il au minimum pour rendre 8 € ?",3,0,"","5 + 2 + 1 = 8 : 3 objets."),
M("Qu'est-ce qu'un algorithme glouton ?",["Il prend à chaque étape le meilleur choix immédiat","Il essaie toutes les possibilités","Il choisit toujours au hasard","Il revient en arrière à chaque erreur"],"Il ne remet jamais ses choix en question."),
M("Que suffit-il de trouver pour montrer qu'une méthode n'est pas toujours la meilleure ?",["Un seul contre-exemple","Cent exemples réussis","L'avis de deux experts","Un cas où elle est lente"],"Un seul cas d'échec ruine le mot « toujours »."),
M("Pourquoi le glouton réussit-il avec l'euro ?",["Les valeurs ont été choisies pour cela","Les pièces sont plus lourdes","Il n'y a que trois pièces","L'euro est une monnaie récente"],"La suite 1, 2, 5, 10, 20, 50 a la bonne propriété."),
N("Quel est le nombre minimal de pièces de 1, 3 et 4 pour rendre 10 ?",3,0,"pièces","4 + 3 + 3 = 10 : 3 pièces. Le glouton en utilise 4 (4 + 4 + 1 + 1)."),
M("Quelle relation définit le nombre minimal de pièces C(n) ?",["C(n) = 1 + min C(n − p)","C(n) = C(n − 1) + C(n − 2)","C(n) = n / max(p)","C(n) = 2 × C(n / 2)"],"On ajoute une pièce p à la meilleure façon de rendre n − p."),
N("Avec des pièces de 1, 7 et 10, quel est le minimum pour rendre 14 ?",2,0,"pièces","7 + 7 = 14 : 2 pièces."),
N("Et combien le glouton en utilise-t-il pour 14 ?",5,0,"pièces","10 + 1 + 1 + 1 + 1 : 5 pièces.")],
py:{t:"glouton contre programmation dynamique",i:"Complète la relation qui construit la meilleure réponse à partir des petites sommes.",
c:`def glouton(somme, pieces):
    choix = []
    for p in sorted(pieces, reverse=True):
        while somme >= p:
            choix.append(p)
            somme = somme - p  #@ retire la pièce rendue
    return choix

def optimal(somme, pieces):
    meilleur = [[]]                       # meilleur[n] : la liste de pièces pour rendre n
    for n in range(1, somme + 1):
        options = [meilleur[n - p] + [p] for p in pieces if p <= n]
        meilleur.append(min(options, key=len))  #@ ajoute l'option qui a le moins de pièces
    return meilleur[somme]

for pieces in ([1, 2, 5, 10, 20, 50], [1, 3, 4], [1, 7, 10]):
    echecs = [n for n in range(1, 101) if len(glouton(n, pieces)) > len(optimal(n, pieces))]
    print(pieces, ":", len(echecs), "échecs du glouton entre 1 et 100", echecs[:8])`,
o:"avec les valeurs de l'euro, aucun échec. Invente un système de trois pièces qui contient 1 et pour lequel le glouton ne se trompe jamais."}})}

{const xs=Array.from({length:12},(_,i)=>i/11),br=[.12,-.2,.22,-.12,.2,-.25,.08,.22,-.2,.15,-.18,.1],ff=x=>Math.sin(2*Math.PI*x)*.9,ys=xs.map((x,i)=>ff(x)+br[i]*1.15);
const fit=deg=>{const phi=[],nm=[],rec=[];const ev=x=>{const p=[];const z=2*x-1;for(let k=0;k<=deg;k++){if(k===0)p.push(1);else{let v=(z-rec[k][0])*p[k-1];if(k>1)v-=rec[k][1]*p[k-2];p.push(v)}}return p};
 const val=[];rec[0]=0;for(let k=0;k<=deg;k++){let v;if(k===0)v=xs.map(()=>1);else{const pv=val[k-1],a=xs.reduce((s,x,i)=>s+(2*x-1)*pv[i]**2,0)/nm[k-1],b=k>1?nm[k-1]/nm[k-2]:0;rec[k]=[a,b];v=xs.map((x,i)=>(2*x-1-a)*pv[i]-(k>1?b*val[k-2][i]:0))}val.push(v);nm.push(v.reduce((s,q)=>s+q*q,0))}
 const c=val.map((v,k)=>v.reduce((s,q,i)=>s+q*ys[i],0)/nm[k]);return x=>ev(x).reduce((s,p,k)=>s+p*c[k],0)};
const mod=Array.from({length:11},(_,d)=>fit(d)),rms=(g,l)=>Math.sqrt(l.reduce((s,x)=>s+(g(x)-ff(x))**2,0)/l.length)*100,tes=Array.from({length:101},(_,i)=>i/100);
const te=d=>Math.min(100,rms(mod[d],tes)),tr=d=>Math.sqrt(xs.reduce((s,x,i)=>s+(mod[d](x)-ys[i])**2,0)/12)*100;
D(34,{t:"Prévoir le mieux avec le modèle le plus simple",a:"Tu as 12 mesures un peu fausses. Il faut prévoir ce qui se passe entre elles. Quel modèle donne la plus petite erreur ?",
g:{k:'min',r:"les 12 mêmes mesures",b:"la plus petite erreur sur du nouveau",u:"%",e:[["Départ : le plus compliqué, complexité 10",92,"Il récite les mesures et se trompe partout ailleurs."],["Le plus simple, complexité 0",63.3,"Une ligne plate ignore tout."],["Une droite, complexité 1",41.8,"Elle ne peut pas suivre une vague."],["Réglage idéal : complexité 5",3.5,"Il suit la tendance et ignore les petits défauts."]],l:["Limite : la vraie loi",0,"Jamais atteinte avec des mesures imparfaites."],f:"De 92 % à 3,5 % d'erreur avec les mêmes mesures : 26 fois moins."},
lab:{g:"Règle la complexité du modèle",x:['Complexité','',0,10,1,0],y:['Erreur sur du nouveau','%'],disc:true,f:te,yr:[0,100],o:d=>[['Erreur sur le connu',fr(tr(d),0)+' %']],
m:d=>d<3?"Trop simple : la courbe rouge ignore la forme des points.":d<6?"Bon niveau : elle suit la tendance et ignore les petits défauts.":d<8?"Elle commence à suivre le hasard des mesures.":"Par cœur : elle passe tout près des points connus et fait n'importe quoi entre eux.",
d:d=>{const X=v=>24+v*312,Y=v=>170-v*92;return Re(4,14,352,312,'b','k',3,8)+`<clipPath id="cp34"><rect x="6" y="16" width="348" height="308"/></clipPath><g clip-path="url(#cp34)">`+Cb(ff,0,1,X,Y,'g',3,100,'7 7')+Cb(mod[d],0,1,X,Y,'r',5,200)+'</g>'+xs.map((x,i)=>Ci(X(x),Y(ys[i]),7,'k')).join('')+Tx(180,316,'pointillés : la vraie loi, à deviner',14)}},
c:[["Le geste qui fait gagner","<p>Le modèle le plus compliqué semble toujours gagner sur les données <b>connues</b>. Pour obtenir la meilleure prévision, il faut le juger sur des données <b>nouvelles</b>. Là, il s'effondre : il a appris les erreurs par cœur. C'est le <b>surapprentissage</b>.</p><p>Le geste : augmente la complexité tant que l'erreur sur du nouveau baisse, puis arrête-toi. Ici, c'est à 5.</p>"],
["Le seul test honnête","<p>Avant de commencer, mets de côté une partie des exemples. L'IA ne les voit jamais pendant l'apprentissage. À la fin, évalue-la sur eux.</p><p>C'est comme à l'école : refaire exactement les mêmes exercices ne prouve pas qu'on a compris. Un contrôle avec de nouveaux énoncés, si.</p>"],
["Moins cher et meilleur","<p>Entre deux modèles qui prévoient aussi bien, prends le plus simple : il coûte moins de mémoire et de calcul, et il a moins de place pour retenir le hasard. Ce vieux principe s'appelle le rasoir d'Ockham.</p><p>Ici, le modèle idéal n'est pas seulement le plus juste : il est deux fois plus petit que le plus compliqué.</p>"]],
l:["mesurer la complexité","<p>Un polynôme de degré n − 1 passe exactement par n points d'abscisses distinctes : erreur nulle sur le connu, sans aucune garantie ailleurs.</p><p>Pour éviter cela, on ajoute au coût une pénalité, la <b>régularisation</b> :</p><p class='eq'>coût = erreur + λ × complexité</p><p>λ règle le compromis. Le principe de <b>longueur de description minimale</b> (MDL) donne un sens précis à cette addition : le meilleur modèle est celui qui minimise</p><p class='eq'>bits du modèle + bits des erreurs</p><p>Compresser les données et les comprendre deviennent la même chose.</p><p>Nuance : de très grands réseaux de neurones échappent en partie à la courbe en U. L'erreur peut remonter puis redescendre quand on grossit encore (« double descente »). Les chercheurs étudient toujours pourquoi.</p>"],
r:["Un modèle se juge sur des données qu'il n'a jamais vues.","Trop simple : il rate la règle. Trop complexe : il apprend le hasard.","À résultat égal, on préfère le modèle le plus simple."],
m:"Explique une leçon à quelqu'un sans tes notes, avec un exemple inventé. Si tu n'y arrives pas, tu l'as peut-être seulement apprise par cœur.",
q:[M("Qu'est-ce que le surapprentissage ?",["Retenir par cœur au lieu de comprendre la règle","Apprendre pendant trop peu de temps","Utiliser trop d'exemples","Oublier les exemples connus"],"Le modèle reproduit même les petites erreurs des mesures."),
M("Sur quelles données faut-il juger une IA ?",["Sur des données qu'elle n'a jamais vues","Sur ses données d'apprentissage","Sur les données les plus faciles","Sur aucune donnée"],"Sinon, on mesure sa mémoire, pas sa compréhension."),
M("Une droite est ajustée à des points qui forment une vague. Quel est le problème ?",["Le modèle est trop simple","Le modèle est trop complexe","Il y a trop de points","La vague est fausse"],"Une droite ne peut pas monter puis descendre."),
M("Erreur de 0 % sur le connu et de 30 % sur le nouveau. Quel est le diagnostic ?",["Surapprentissage","Modèle trop simple","Apprentissage parfait","Données trop nombreuses"],"Le grand écart entre les deux erreurs est le signe du par cœur."),
N("Tu as 1 000 images et tu en gardes 20 % pour le test. Combien d'images mets-tu de côté ?",200,0,"images","1 000 × 0,20 = 200 images."),
M("Deux modèles ont la même erreur sur du nouveau. Lequel préférer ?",["Le plus simple","Le plus compliqué","Le plus récent","Le plus long à calculer"],"Il coûte moins cher et risque moins de se tromper sur la suite."),
N("Quel degré de polynôme suffit toujours pour passer exactement par 10 points d'abscisses différentes ?",9,0,"","Un degré de moins que le nombre de points : 10 − 1 = 9."),
M("À quoi sert la régularisation ?",["À pénaliser les modèles trop complexes","À augmenter le nombre de points","À supprimer toutes les erreurs","À accélérer l'ordinateur"],"Le coût devient erreur + λ × complexité."),
N("Trois modèles : (complexité 2, erreur 10), (5, 4), (20, 3). Avec λ = 0,5, quel est le plus petit coût ?",6.5,0,"","10 + 1 = 11 ; 4 + 2,5 = 6,5 ; 3 + 10 = 13. Le minimum est 6,5."),
M("Que minimise le principe MDL ?",["Les bits du modèle plus les bits des erreurs","Uniquement les bits du modèle","Uniquement les bits des erreurs","Le nombre de données"],"Un modèle minuscule laisse beaucoup d'erreurs à décrire, un modèle énorme coûte cher lui-même.")],
py:{t:"voir le surapprentissage",lib:"numpy",i:"On ajuste des polynômes de plus en plus compliqués, puis on mesure l'erreur sur des points mis de côté.",
c:`import numpy as np

rng = np.random.default_rng(3)
x = np.linspace(0, 1, 40)
y = np.sin(2 * np.pi * x) + rng.normal(0, 0.25, x.size)

melange = rng.permutation(x.size)
connus, nouveaux = melange[:15], melange[15:]

def erreur(coefs, indices):
    ecarts = np.polyval(coefs, x[indices]) - y[indices]
    return np.sqrt(np.mean(ecarts ** 2))  #@ racine de la moyenne des écarts au carré

resultats = {}
for degre in range(0, 11):
    coefs = np.polyfit(x[connus], y[connus], degre)
    resultats[degre] = erreur(coefs, nouveaux)  #@ erreur sur les points jamais vus
    print("degré", degre, "connu", round(erreur(coefs, connus), 3), "nouveau", round(resultats[degre], 3))

print("Meilleur degré :", min(resultats, key=resultats.get))`,
o:"l'erreur sur le connu ne fait que baisser, l'erreur sur le nouveau baisse puis remonte. Que se passe-t-il avec 200 points au lieu de 40 ?"}})}

{const vg=x=>.5+.42*Math.sin(x*5.2)+.06*Math.sin(x*17);
D(35,{t:"L'IA poids plume",a:"Une IA contient des milliards de nombres très précis. Et si on les arrondissait ? Elle devient minuscule, et se trompe à peine plus.",
g:{k:'min',r:"la même IA de 7 milliards de réglages, erreur d'arrondi sous 1 %",b:"la plus petite taille",u:"Go",e:[["Départ : 32 bits par réglage",28,"Une précision inutile."],["16 bits",14,"Deux fois moins, erreur invisible."],["8 bits",7,"Tient dans un bon téléphone."],["Réglage idéal : 6 bits",5.3,"L'erreur reste à 0,78 %."]],l:["Limite pour rester sous 1 %",5.3,"Avec 5 bits, l'erreur atteint 1,6 %."],f:"De 28 à 5,3 Go : plus de 5 fois moins de mémoire."},
lab:{x:['Bits par nombre','',1,10,1,1],y:['Erreur d\u2019arrondi maximale','%'],disc:true,f:n=>50/2**n,o:n=>[['Niveaux',fr(2**n,0)],['Taille',fr(100*n/32,0)+' % de l\u2019original']],
m:n=>n==6?"Le plus petit nombre de bits qui donne une erreur sous 1 %.":n<3?"Très léger, mais l'image est grossière.":n<6?"On reconnaît bien la forme, l'erreur dépasse encore 1 %.":"Presque parfait. Chaque bit de plus coûte sans se voir.",
d:n=>{const L=2**n,X=v=>20+v*320,Y=v=>300-v*270,q=v=>(Math.floor(Math.min(.9999,v)*L)+.5)/L;let g='';if(n<6)for(let i=0;i<L;i++)g+=Li(20,Y((i+.5)/L),340,Y((i+.5)/L),'l',1);const p=[];for(let i=0;i<=320;i++){const v=i/320;p.push([X(v),Y(q(vg(v)))])}return g+Cb(vg,0,1,X,Y,'k',2.5)+Po(p,'r',4)+Tx(180,328,'trait fin : original, trait épais : arrondi',15)}},
c:[["Arrondir intelligemment","<p>Dans une IA classique, chaque réglage occupe 32 bits. En le remplaçant par un niveau parmi 256, il n'en faut plus que 8 : quatre fois moins de mémoire, d'électricité et de temps. Avec 4 bits, huit fois moins.</p><p>Chaque bit ajouté divise l'erreur par 2. Les premiers changent tout, les derniers ne se voient plus. On cherche le <b>plus petit nombre de bits</b> qui garde une erreur acceptable.</p>"],
["Trois autres régimes minceur","<ul><li><b>Élaguer :</b> supprimer les connexions presque inutiles, comme on taille un arbre.</li><li><b>Distiller :</b> une petite IA apprend en imitant une grande. Elle reçoit non seulement la bonne réponse, mais aussi les hésitations de son professeur.</li><li><b>L'entonnoir :</b> forcer l'information à passer par un passage étroit. L'IA doit oublier le mur derrière le chat et garder les oreilles et les moustaches.</li></ul>"],
["Pourquoi c'est important","<p>Une IA légère tient dans un téléphone, marche sans connexion et garde tes données chez toi. Elle consomme aussi moins d'électricité, à condition de ne pas s'en servir dix fois plus pour autant.</p><p><b>Bilan du module 7 :</b> descendre la pente, secouer pour sortir des creux, se méfier du glouton, juger sur du nouveau, alléger.</p>"]],
l:["erreur, bits et goulot d'étranglement","<p>Avec n bits, l'intervalle [0 ; 1] est partagé en 2ⁿ niveaux de largeur 2⁻ⁿ. En arrondissant au milieu, l'erreur est au plus :</p><p class='eq'>ε = 2⁻⁽ⁿ⁺¹⁾</p><p>Pour ε < 1 %, il faut 2ⁿ⁺¹ > 100, donc n = 6. Pour ε < 0,1 %, n = 9.</p><p>Le <b>goulot d'étranglement de l'information</b> formalise l'entonnoir. On cherche un résumé Z de l'entrée X qui permette de prédire Y :</p><p class='eq'>minimiser I(X ; Z) − β I(Z ; Y)</p><p>I est l'information mutuelle, en bits. Le premier terme demande d'oublier, le second de garder ce qui sert. β règle le compromis : on retrouve la forme « coût − bénéfice » de toutes nos optimisations.</p>"],
r:["Chaque bit de précision en plus divise l'erreur par 2.","On garde le plus petit nombre de bits qui suffit au but.","Oublier l'inutile est une façon d'apprendre l'essentiel."],
m:"Résume ta journée en 30 mots, puis en 10, puis en 3. Qu'est-ce qui survit à chaque étape ? C'est ton goulot d'étranglement.",
q:[N("Combien de niveaux différents peut-on coder avec 3 bits ?",8,0,"","2 × 2 × 2 = 8 niveaux."),
N("On passe de 32 bits à 8 bits par nombre. Par combien la taille de l'IA est-elle divisée ?",4,0,"","32 ÷ 8 = 4."),
M("Qu'est-ce que la distillation ?",["Une petite IA apprend en imitant une grande","Une IA efface ses données chaque nuit","Une IA est copiée sur plusieurs machines","Une grande IA absorbe une petite"],"L'élève récupère l'essentiel du savoir du professeur avec beaucoup moins de réglages."),
M("Qu'est-ce qu'élaguer une IA ?",["Supprimer les connexions presque inutiles","Ajouter des couches supplémentaires","Augmenter le nombre de données","Changer la langue des réponses"],"On enlève ce qui ne contribue presque pas au résultat."),
N("Une IA contient 7 milliards de nombres codés sur 4 bits. Quelle est sa taille en Go ? (8 bits = 1 octet)",3.5,0,"Go","7 milliards × 4 ÷ 8 = 3,5 milliards d'octets, soit 3,5 Go."),
N("Révision : position 5, pente 10, pas 0,1. Quelle est la position suivante ?",4,0,"","5 − 0,1 × 10 = 4."),
N("Avec 6 bits, quelle est l'erreur maximale 2⁻⁷ en %, au centième ?",50/64,.01,"%","1/128 ≈ 0,0078, soit 0,78 %."),
N("Combien de bits faut-il au minimum pour une erreur inférieure à 0,1 % ?",9,0,"bits","Il faut 2ⁿ⁺¹ > 1 000. 2¹⁰ = 1 024 convient, donc n = 9."),
M("Que demande le goulot d'étranglement de l'information ?",["Oublier l'entrée, sauf ce qui sert à prédire","Garder toute l'entrée sans rien perdre","Prédire sans regarder l'entrée","Ajouter du bruit à toutes les réponses"],"On minimise I(X ; Z) tout en gardant I(Z ; Y) élevé."),
N("Un réseau passe de 400 Mo à 50 Mo en perdant 1 point de réussite. Par combien sa taille est-elle divisée ?",8,0,"","400 ÷ 50 = 8. Selon l'usage, un point de réussite peut valoir ce gain, ou pas.")],
py:{t:"quantifier un réseau miniature",i:"On arrondit les réglages d'un petit calcul sur n bits et on mesure l'erreur du résultat final.",
c:`import random

random.seed(0)
poids = [random.uniform(-1, 1) for _ in range(1000)]
entrees = [[random.uniform(-1, 1) for _ in range(1000)] for _ in range(50)]

def arrondir(w, bits):
    niveaux = 2 ** bits  #@ nombre de niveaux disponibles avec ces bits
    largeur = 2 / niveaux
    case = min(niveaux - 1, int((w + 1) / largeur))
    return -1 + (case + 0.5) * largeur

def sortie(p, x):
    return sum(a * b for a, b in zip(p, x))

reference = [sortie(poids, x) for x in entrees]
taille = max(abs(r) for r in reference)
for bits in (1, 2, 3, 4, 6, 8):
    petits = [arrondir(w, bits) for w in poids]  #@ arrondis chaque réglage de la liste poids
    ecart = sum(abs(sortie(petits, x) - r) for x, r in zip(entrees, reference)) / len(entrees)
    print(bits, "bits : taille", round(100 * bits / 32), "%, erreur moyenne", round(100 * ecart / taille, 2), "%")`,
o:"l'erreur est à peu près divisée par 2 à chaque bit. Quel est le plus petit nombre de bits qui garde l'erreur moyenne sous 1 % ?"}})}
