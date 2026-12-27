/* Module 8 : décider */
{const O=[['A',6,13,'r','b'],['B',5,10,'y','o'],['C',5,9,'u','b'],['D',1,1,'v','b']],sel=n=>O.filter((_,i)=>n>>i&1),pd=n=>sel(n).reduce((s,o)=>s+o[1],0),va=n=>sel(n).reduce((s,o)=>s+o[2],0);
D(36,{t:"Le sac à dos",a:"Ton sac ne supporte que 10 kg. Quatre objets te tentent, chacun avec un poids et une valeur. Lesquels emporter ?",
g:{r:"un sac de 10 kg",b:"la plus grande valeur",u:"points",e:[["Départ : le meilleur objet seul, A",13,"4 kg de place perdue."],["Le glouton : A puis D",14,"Encore 3 kg perdus."],["Réglage idéal : B et C",19,"Le sac est exactement plein."]],l:["Limite vérifiée",19,"Les 16 sélections ont été comparées."],f:"De 13 à 19 points avec le même sac, en renonçant au meilleur objet."},
lab:{g:"Fais défiler les 16 sélections possibles",x:['Sélection','',0,15,1,1],y:['Valeur dans le sac','points'],disc:true,f:n=>pd(n)<=10?va(n):0,fx:n=>(n+1)+' sur 16',o:n=>[['Poids',pd(n)+' kg']],
m:n=>pd(n)>10?"Trop lourd : le sac craque. Cette sélection compte zéro.":va(n)==19?"Le maximum : 19 points, avec B et C. Pourtant, A semblait le meilleur objet.":n==0?"Sac vide.":"Autorisé, mais on peut faire mieux.",
d:n=>{let y=300,g=Pa('M110 60V304H250V60','n',pd(n)>10?'r':'k',8);sel(n).forEach(o=>{const h=o[1]*17;y-=h;g+=Re(116,y,128,h-3,o[3],'k',2,5)+Tx(180,y+h/2+5,o[0]+' : '+o[1]+' kg, '+o[2]+' pts',h<30?13:16,o[4])});g+=Li(100,130,260,130,'g',3,'7 7')+Tx(268,135,'10 kg',15,'k','start');return g+O.map((o,i)=>n>>i&1?'':Re(8,60+i*62,88,50,'b','g',2,6)+Tx(52,81+i*62,o[0]+' : '+o[1]+' kg',14)+Tx(52,100+i*62,o[2]+' pts',14)).join('')}},
c:[["Le meilleur objet n'est pas dans le meilleur sac","<p>L'objet A a la meilleure valeur par kilo : 13 points pour 6 kg. On a envie de le prendre d'abord. Mais il ne laisse que 4 kg, où seul D peut entrer : total <b>14 points</b>.</p><p>En renonçant à A, on prend B et C, qui remplissent exactement le sac : <b>19 points</b>. Un bon ensemble n'est pas la somme des meilleurs choix isolés.</p>"],
["La place perdue","<p>La règle « meilleure valeur par kilo » est un algorithme glouton. Elle échoue parce qu'elle laisse 3 kg vides. Si on pouvait couper les objets, comme du riz ou du sable, elle serait parfaite.</p><p>C'est l'obligation de prendre un objet <b>entier</b> qui rend le problème difficile.</p>"],
["Un problème partout","<p>Quels projets choisir avec un budget fixé ? Quels exercices réviser en deux heures ? Quelles expériences embarquer dans une sonde ? Quelles vidéos garder sur un téléphone plein ? À chaque fois, une capacité, des coûts et des valeurs.</p><p>Avec 4 objets, il y a 16 sélections. Avec 10, 1 024. Avec 50, plus d'un million de milliards.</p>"]],
l:["la programmation dynamique revient","<p>Chaque objet est pris ou non : 2ⁿ sélections pour n objets. Essayer tout devient vite impossible.</p><p>Soit V(i, c) la meilleure valeur avec les i premiers objets et une capacité c. Pour l'objet i, de poids p et de valeur v, il n'y a que deux choix :</p><p class='eq'>V(i, c) = max( V(i−1, c), V(i−1, c−p) + v )</p><p>On remplit un tableau de n lignes et C + 1 colonnes : environ n × C calculs. Pour 50 objets et 100 kg, 5 000 calculs au lieu de 10¹⁵.</p><p>Attention : cela reste lent si C est un nombre gigantesque. Le sac à dos est, comme la tournée du livreur, un problème <b>NP-difficile</b>.</p>"],
r:["Une capacité, des coûts, des valeurs : c'est un problème de sac à dos.","Le meilleur rapport valeur/poids ne donne pas toujours le meilleur sac.","La programmation dynamique évite d'essayer toutes les sélections."],
m:"Prépare un sac réel pour une journée avec une limite de 3 kg. Donne une valeur de 1 à 10 à chaque objet. Qu'est-ce qui reste à la maison ?",
q:[N("Avec 4 objets, chacun pris ou non, combien de sélections existe-t-il ?",16,0,"","2 × 2 × 2 × 2 = 16, y compris le sac vide."),
N("Quelle est la valeur du sac avec B (10 points) et C (9 points) ?",19,0,"points","10 + 9 = 19 points, pour 10 kg exactement."),
N("La règle gloutonne prend A (13), puis D (1). Quelle valeur obtient-elle ?",14,0,"points","13 + 1 = 14 points, pour 7 kg seulement."),
M("Pourquoi A et B ne peuvent-ils pas aller ensemble ?",["Ils pèsent 11 kg à eux deux","Ils ont la même valeur","Ils se ressemblent trop","Ils laissent trop de place"],"6 + 5 = 11 kg, plus que les 10 kg autorisés."),
M("Pourquoi la règle « meilleure valeur par kilo » échoue-t-elle ici ?",["Elle laisse de la place vide","Elle choisit l'objet le plus lourd","Elle oublie de compter les points","Elle prend trop d'objets"],"Après A, il reste 4 kg, et seul le petit D peut entrer."),
N("Et avec 10 objets, combien de sélections ?",1024,0,"","2¹⁰ = 1 024."),
N("Si le sac supportait 11 kg, quelle serait la meilleure valeur ?",23,0,"points","A et B : 6 + 5 = 11 kg et 13 + 10 = 23 points."),
M("Quelle relation résout le sac à dos ?",["V(i, c) = max(V(i−1, c), V(i−1, c−p) + v)","V(i, c) = max(V(i−1, c), V(i−1, c) + v)","V(i, c) = V(i−1, c−p) + v","V(i, c) = max(v, p)"],"Soit on laisse l'objet i, soit on le prend et il reste c − p."),
N("Et avec 12 kg ?",24,0,"points","A, B et D : 6 + 5 + 1 = 12 kg et 13 + 10 + 1 = 24 points."),
M("Dans quel cas la règle gloutonne est-elle toujours optimale ?",["Quand on peut couper les objets","Quand le sac est très petit","Quand tous les objets sont lourds","Quand il y a plus de dix objets"],"On remplit alors le sac jusqu'au bord avec la meilleure valeur par kilo.")],
py:{t:"remplir le sac",i:"Complète la relation du cours, puis compare avec la règle gloutonne.",
c:`objets = [("A", 6, 13), ("B", 5, 10), ("C", 5, 9), ("D", 1, 1)]   # nom, poids, valeur

def sac_optimal(objets, capacite):
    meilleur = [(0, "")] * (capacite + 1)        # meilleur[c] : (valeur, noms)
    for nom, poids, valeur in objets:
        for c in range(capacite, poids - 1, -1):
            v, noms = meilleur[c - poids]
            avec = (v + valeur, noms + nom)  #@ couple (valeur, noms) si on prend l'objet
            meilleur[c] = max(meilleur[c], avec)  #@ garde le meilleur entre sans et avec
    return meilleur[capacite]

def sac_glouton(objets, capacite):
    total, noms = 0, ""
    for nom, poids, valeur in sorted(objets, key=lambda o: o[2] / o[1], reverse=True):
        if poids <= capacite:
            total, noms, capacite = total + valeur, noms + nom, capacite - poids
    return total, noms

for capacite in range(5, 18):
    print(capacite, "kg : optimal", sac_optimal(objets, capacite), "glouton", sac_glouton(objets, capacite))`,
o:"pour quelles capacités le glouton se trompe-t-il ? Ajoute tes propres objets et cherche le plus grand écart possible."}})}

const no=x=>4*Math.sqrt(x)+2*Math.sqrt(5-x);
D(37,{t:"Partager son temps : quand s'arrêter ?",a:"Tu as 5 heures pour réviser deux matières. L'une te rapporte plus que l'autre. Faut-il tout miser sur elle ?",
g:{r:"5 heures de travail",b:"le plus de points",u:"points",e:[["Départ : tout sur l'histoire",4.5,"La matière qui rapporte le moins."],["Tout sur les maths",8.9,"La dernière heure ne rapporte presque rien."],["Moitié-moitié",9.5,"Déjà mieux que tout miser."],["Réglage idéal : 4 h et 1 h",10,"La minute suivante rapporte autant partout."]],l:["Limite prouvée",10,"Les deux gains marginaux sont égaux."],f:"De 4,5 à 10 points avec les mêmes 5 heures."},
lab:{x:['Temps pour les maths','h',0,5,.25,0],y:['Points gagnés',''],f:no,yr:[0,12],o:x=>[['Histoire',fr(5-x)+' h']],
m:x=>x==4?"Le maximum : 10 points. Une heure de plus rapporterait autant dans les deux matières.":x<4?"Une heure de maths de plus rapporterait plus que l'heure d'histoire qu'elle remplace.":"La dernière heure de maths ne rapporte presque plus rien. Rends-la à l'histoire.",
d:x=>{const X=v=>40+v*58,Y=v=>300-v*26,b=(x0,v,c,t,s)=>Re(x0,300-v*24,96,v*24,c,'k',3)+Tx(x0+48,288-v*24,fr(v,1)+' pts',17)+Tx(x0+48,324,t,16);const m=x>0?2/Math.sqrt(x):9,h=x<5?1/Math.sqrt(5-x):9;return b(50,4*Math.sqrt(x),'r','maths')+b(210,2*Math.sqrt(5-x),'y','histoire')+Li(20,300,340,300,'k',4)+Tx(180,28,'une minute de plus rapporterait',15)+Tx(98,50,m>8.9?'énormément':fr(m/60,3)+' pt',15,'r')+Tx(258,50,h>8.9?'énormément':fr(h/60,3)+' pt',15)}},
c:[["La première heure vaut plus que la cinquième","<p>La première heure de maths rapporte 4 points. La cinquième, moins d'un. Au début, tu apprends l'essentiel ; ensuite, tu polis des détails. C'est le <b>rendement décroissant</b>.</p><p>Tout miser sur les maths donne 8,9 points. Tout sur l'histoire, 4,5. Le meilleur partage, 4 h et 1 h, donne <b>10 points</b>.</p>"],
["La règle de l'équilibre","<p>Quand le partage est idéal, <b>la minute suivante rapporte autant partout</b>. Si elle rapportait plus en histoire, il faudrait y transférer du temps, et on gagnerait.</p><p>Cette règle est d'une grande puissance. Elle s'applique à un budget, à un entraînement, à l'arrosage d'un champ.</p>"],
["La loi des 80/20","<p>L'économiste Vilfredo Pareto avait remarqué vers 1900 qu'environ 20 % des Italiens possédaient 80 % des terres. On retrouve souvent des partages semblables : une minorité de causes produit la plus grande partie des effets.</p><p>Conseil utile : cherche d'abord les 20 % qui comptent. Mais ce n'est <b>pas une loi exacte</b>. Les proportions varient beaucoup, et les derniers 20 % sont parfois indispensables, par exemple pour les freins d'un avion.</p>"]],
l:["égaliser les dérivées","<p>Avec x heures de maths et 5 − x d'histoire, les points gagnés sont :</p><p class='eq'>N(x) = 4√x + 2√(5 − x)</p><p>N'(x) = 2/√x − 1/√(5 − x). Elle s'annule quand 2√(5 − x) = √x, soit 4(5 − x) = x et x = 4.</p><p>N'(x) = 0 signifie que les deux <b>gains marginaux</b> sont égaux. La racine carrée est concave, donc N aussi : le maximum est unique.</p><p>Avec une ressource totale R partagée entre plusieurs usages, la condition générale est que toutes les dérivées soient égales à un même nombre λ, le <b>multiplicateur de Lagrange</b>. Il indique combien rapporterait une unité de ressource supplémentaire.</p>"],
r:["Les premiers efforts rapportent le plus : rendement décroissant.","Au meilleur partage, l'effort suivant rapporte autant partout.","80/20 est une observation fréquente, pas une loi exacte."],
m:"Note tes activités d'une heure de travail. Quelles 12 minutes (20 %) ont produit le plus de résultats ? Commence par elles demain.",
q:[N("La formule donne 4 × √4 points pour 4 h de maths. Combien ?",8,0,"points","4 × 2 = 8 points."),
N("Et 2 × √1 points pour 1 h d'histoire. Quel est le total des deux matières ?",10,0,"points","8 + 2 = 10 points."),
M("Que veut dire « rendement décroissant » ?",["Chaque heure de plus rapporte moins que la précédente","Plus on travaille, plus on perd de points","Toutes les heures rapportent la même chose","La première heure ne sert à rien"],"On progresse toujours, mais de moins en moins vite."),
M("Au partage idéal, que rapporte la minute suivante ?",["Autant dans une matière que dans l'autre","Rien dans aucune des deux matières","Beaucoup plus dans la matière préférée","Uniquement des points d'histoire"],"Sinon, il suffirait de déplacer une minute pour gagner."),
N("Un magasin a 200 produits. Si 20 % d'entre eux font l'essentiel des ventes, combien de produits est-ce ?",40,0,"produits","200 × 0,20 = 40 produits."),
M("La règle des 80/20 est…",["une observation fréquente, mais approximative","un théorème démontré pour tous les cas","une loi votée en Italie","une formule valable seulement à l'école"],"Les proportions réelles varient beaucoup d'un domaine à l'autre."),
M("Quelle condition caractérise le meilleur partage entre deux activités ?",["Les deux dérivées sont égales","Les deux temps sont égaux","Les deux gains sont égaux","Les deux dérivées sont nulles"],"Ici les temps (4 h et 1 h) et les gains (8 et 2) sont différents, mais les gains marginaux sont égaux."),
N("La dérivée de 4√x est 2/√x. Combien vaut-elle pour x = 4 ?",1,0,"point par heure","2 / √4 = 2 / 2 = 1. En histoire, 1/√1 = 1 : c'est bien égal."),
N("Avec 10 heures au lieu de 5, combien d'heures faut-il donner aux maths ?",8,0,"h","La condition reste maths = 4 × histoire : 8 h et 2 h."),
N("Si 20 % des causes font 80 % des effets, et qu'on applique la règle deux fois, 4 % des causes font quel pourcentage des effets ?",64,0,"%","0,8 × 0,8 = 0,64, soit 64 %.")],
py:{t:"distribuer les minutes une par une",i:"À chaque minute, on la donne à la matière où elle rapporte le plus. Complète le calcul du gain.",
c:`from math import sqrt

forces = {"maths": 4, "histoire": 2, "anglais": 3}     # points = force × racine(heures)
minutes = {m: 0 for m in forces}

def points(matiere, mn):
    return forces[matiere] * sqrt(mn / 60)

def gain(matiere):
    mn = minutes[matiere]
    return points(matiere, mn + 1) - points(matiere, mn)  #@ points avec une minute de plus, moins points actuels

for _ in range(5 * 60):
    choix = max(forces, key=gain)  #@ la matière où la minute rapporte le plus
    minutes[choix] += 1

for m in forces:
    print(m, ":", minutes[m], "min,", round(points(m, minutes[m]), 2), "points, prochaine minute :", round(gain(m), 4))
print("Total :", round(sum(points(m, minutes[m]) for m in forces), 2))`,
o:"les trois derniers gains sont presque égaux. Ici, le glouton est optimal, car les gains ne font que diminuer. Les temps sont proportionnels aux carrés des forces : 16, 4 et 9."}});

{const S38=[62,48,75,55,70,58,91,66,84,52],Pr=r=>{let s=0;for(let k=r;k<=9;k++)s+=1/k;return r===0?10:100*r/10*s},vis=(x,y,v,c,o=1,cache=false)=>Op(o,Ci(x,y,17,c,'k',3)+Pa(`M${x-24} ${y+50}a24 26 0 0 1 48 0Z`,c,'k',3)+(cache?Tx(x,y+6,'?',18,c==='y'?'o':'b'):Tx(x,y+42,v,17,c==='y'?'o':'b')));
D(38,{t:"Quand arrêter de chercher ?",a:"Dix appartements se visitent l'un après l'autre. À chaque visite, il faut dire oui ou non, sans retour possible. Comment avoir la meilleure chance de choisir le meilleur ?",
g:{r:"10 candidats vus une seule fois",b:"la plus grande chance d'obtenir le meilleur",u:"%",e:[["Départ : choisir au hasard",10,"Une chance sur dix."],["En observer 1 d'abord",28.3,"Un premier repère."],["Réglage idéal : en observer 3",39.9,"Puis prendre le premier qui fait mieux."]],l:["Limite prouvée",39.9,"Aucune stratégie ne fait mieux sans revenir en arrière."],f:"De 10 à 40 % de chances avec les mêmes candidats : quatre fois plus."},alt:"Dix candidats se présentent un par un",
an:{t:"Observer, puis choisir",s:[
[8,"Phase 1 : on observe les 3 premiers sans rien choisir. On retient seulement la meilleure note vue : 75.",p=>{const k=Math.min(3,Math.floor(p*4));return S38.map((v,i)=>vis(40+(i%5)*70,60+Math.floor(i/5)*110,v,i<k?'g':'y',1,i>=k)).join('')+Tx(180,282,'meilleure note vue : '+(k?Math.max(...S38.slice(0,k)):'—'),19)+Tx(180,316,'je regarde, je ne choisis pas',16)}],
[8,"Phase 2 : on prend le premier qui dépasse 75. Ici, le septième, avec 91. C'était bien le meilleur.",p=>{const k=3+Math.min(4,Math.floor(p*5.5));return S38.map((v,i)=>vis(40+(i%5)*70,60+Math.floor(i/5)*110,v,i===6&&k===7?'r':i<k?'g':'y',1,i>=k)).join('')+Tx(180,282,k===7?'91 est plus grand que 75 : oui !':'note à dépasser : 75',19,k===7?'r':'k')+(k===7?Tx(180,316,'on s\u2019arrête là',16):'')}],
[9,"Observer trop peu : on n'a aucun repère. Trop : le meilleur est déjà passé. Avec 10 candidats, en observer 3 donne 40 % de réussite.",p=>seq(10,r=>{const h=Pr(r)*5.6*ez(p,r*.06,r*.06+.25);return Re(26+r*32,280-h,24,h,r===3?'r':'y','k',2)+Tx(38+r*32,300,r,15)})+Li(18,280,346,280)+Tx(180,326,'nombre de candidats observés',15)+Op(ez(p,.7,.8),Tx(135,40,'39,9 %',18,'r'))]]},
c:[["Regarder, puis se décider","<p>Choisir le premier est risqué : on n'a aucun point de comparaison. Attendre la fin l'est aussi : le meilleur est sans doute déjà passé.</p><p>La meilleure stratégie a deux temps. <b>Observer</b> sans choisir environ 37 % des candidats, puis prendre <b>le premier</b> qui bat tous ceux qu'on a vus.</p>"],
["Un résultat étonnant","<p>Au hasard parmi 100, on tomberait sur le meilleur 1 fois sur 100. Avec cette règle, on réussit <b>37 fois sur 100</b>. Et ce pourcentage reste presque le même avec 1 000 ou un million de candidats.</p><p>On ne peut pas faire mieux : c'est un maximum démontré. Remarque qu'on échoue quand même plus d'une fois sur deux. Une stratégie optimale n'est pas une stratégie gagnante à tous les coups.</p>"],
["À manier avec prudence","<p>La règle suppose que l'ordre est au hasard, qu'on ne peut pas revenir en arrière et que seul le meilleur compte. Dans la vie, on peut souvent rappeler, comparer, ou se contenter d'un très bon choix. Il faut alors observer <b>moins</b> longtemps.</p>"]],
l:["d'où vient le 37 %","<p>On observe r candidats sur n. On gagne si le meilleur est en position k > r et si le meilleur des k − 1 premiers se trouve parmi les r observés, ce qui a pour probabilité r/(k − 1) :</p><p class='eq'>P(r) = (r/n) × (1/r + 1/(r+1) + … + 1/(n−1))</p><p>Pour n grand, avec x = r/n, cette somme s'approche de :</p><p class='eq'>P(x) = −x ln x</p><p>La dérivée −ln x − 1 s'annule en x = 1/e ≈ 0,368. Et P(1/e) = 1/e aussi : on observe 37 % des candidats et on réussit dans 37 % des cas. Le nombre e apparaît deux fois.</p><p>Ce problème classique est connu sous le nom de « problème de la secrétaire ».</p>"],
r:["Observer d'abord environ 37 %, puis prendre le premier meilleur que tous les précédents.","La meilleure stratégie possible échoue encore souvent.","Une règle optimale ne vaut que si ses hypothèses sont vraies."],
m:"Écris dix nombres au hasard sur dix papiers, mélange, et joue la règle « 3 puis le premier meilleur ». Recommence dix fois et compte tes réussites.",
q:[M("Quelle est la meilleure stratégie ?",["Observer une partie, puis prendre le premier qui fait mieux","Prendre toujours le premier candidat","Attendre toujours le dernier candidat","Choisir au hasard sans rien regarder"],"La phase d'observation donne un repère."),
N("Avec 100 candidats, combien faut-il en observer d'abord ?",37,1,"","Environ 37 % : 37 candidats."),
M("Pourquoi ne pas observer 90 candidats sur 100 ?",["Le meilleur est sans doute déjà passé","Les derniers sont toujours mauvais","On oublie les premières notes","Cela prend trop de papier"],"Il y a 90 % de chances que le meilleur soit parmi les observés."),
N("Notes observées : 12, 15, 9. Ensuite viennent 14, 13, 17, 18. Laquelle choisis-tu ?",17,0,"","Le repère est 15. Le premier qui le dépasse est 17. (18 arrive trop tard.)"),
M("Pourquoi ne pas choisir sans observer ?",["On n'a aucun point de comparaison","Le premier est toujours le pire","C'est interdit par la règle du jeu","Le premier est toujours pris"],"Une note de 12 est-elle bonne ? Impossible de le savoir sans repère."),
N("En choisissant au hasard parmi 100 candidats, quelle est la chance d'avoir le meilleur, en % ?",1,0,"%","1 sur 100, soit 1 %."),
N("Calcule 1/e en pourcentage, au dixième.",100/Math.E,.1,"%","1 / 2,71828 ≈ 0,3679, soit 36,8 %."),
N("Avec 3 candidats, on en observe 1. P = (1/3)(1/1 + 1/2). Combien en % ?",50,0,"%","(1/3) × 1,5 = 0,5, soit 50 %, contre 33 % au hasard."),
M("Quelle fonction faut-il maximiser quand n est grand ?",["−x ln x","x²(1 − x)","1/x","x − ln x"],"Sa dérivée −ln x − 1 s'annule en x = 1/e."),
M("Quelle situation respecte les hypothèses de la règle ?",["Des offres dans un ordre aléatoire, sans retour possible","Des vêtements que l'on peut tous essayer deux fois","Des candidats classés du meilleur au moins bon","Des achats que l'on peut rendre pendant un mois"],"Ordre au hasard et décision définitive : ce sont les deux conditions clés.")],
py:{t:"tester la règle des 37 %",i:"Simule des milliers de recherches et mesure la réussite selon le nombre de candidats observés.",
c:`import random

random.seed(0)

def essai(n, r):
    notes = random.sample(range(1000), n)
    repere = max(notes[:r], default=-1)  #@ meilleure note parmi les r premiers (default=-1)
    for note in notes[r:]:
        if note > repere:  #@ ce candidat fait-il mieux que le repère ?
            return note == max(notes)
    return False

n, parties = 20, 20000
for r in range(0, n, 2):
    taux = 100 * sum(essai(n, r) for _ in range(parties)) / parties
    print("observer", r, "sur", n, ":", round(taux, 1), "%", "#" * round(taux))`,
o:"le sommet est plat autour de 6 à 8 : se tromper un peu ne coûte presque rien. Modifie le but : compte comme réussite « l'un des trois meilleurs ». Le sommet se déplace-t-il ?"}})}

{
const TP=[['A',100,40],['B',200,70],['C',400,85],['D',800,95],['E',500,75],['F',430,60]],qu39=b=>TP.filter(t=>t[1]<=b).reduce((a,t)=>t[2]>a[2]?t:a,['aucun',0,0]);
D(39,{t:"La meilleure qualité avec un budget fixé",a:"Tu as 450 € pour un téléphone. Six modèles te tentent, et le plus cher n'est pas le meilleur. Comment obtenir le plus de qualité pour ton argent ?",
g:{r:"450 € au maximum",b:"la meilleure qualité",u:"/100",e:[["Départ : le moins cher, A à 100 €",40,"Économe, mais décevant."],["Le plus cher possible, F à 430 €",60,"Payer plus ne garantit rien."],["Un bon rapport, B à 200 €",70,"Meilleur que F, et deux fois moins cher."],["Réglage idéal : C à 400 €",85,"Aucun modèle à ce budget ne fait mieux."]],l:["Limite avec ce budget",85,"Pour 95, il faudrait 800 €."],f:"De 60 à 85 de qualité en dépensant 30 € de moins que pour F."},
v:2,
lab:{g:"Règle ton budget",x:['Budget','€',100,900,50,150],y:['Qualité obtenue','sur 100',0],f:b=>qu39(b)[2],yr:[0,100],o:b=>[['Choix',qu39(b)[0]+' à '+qu39(b)[1]+' €']],
m:b=>b<200?"Seul A est accessible. Avec 200 €, tu gagnerais 30 points.":b<400?"B est le meilleur choix. Garde le reste de ton argent.":b<800?"C : 85 points. Augmenter le budget jusqu'à 799 € ne t'apporterait rien.":"D : seulement 10 points de plus que C, pour le double du prix.",
d:b=>{const X=v=>50+v*.32,Y=v=>300-(v-30)*3.7,c=qu39(b);return Re(50,30,X(b)-50,270,'y','n',0)+Li(X(b),30,X(b),300,'r',4,'7 6')+Tx(Math.min(300,Math.max(100,X(b))),22,'budget : '+b+' €',16,'r')+Li(50,300,345,300)+Li(50,300,50,30)+Po(TP.slice(0,4).map(t=>[X(t[1]),Y(t[2])]),'g',3)+TP.map((t,i)=>Ci(X(t[1]),Y(t[2]),t===c?19:14,t===c?'r':i>3?'l':'b','k',3)+Tx(X(t[1]),Y(t[2])+6,t[0],16,t===c?'b':'k')).join('')+Tx(345,326,'prix',15,'k','end')+Tx(44,326,'qualité vers le haut',15,'k','start')}},
c:[["Le geste qui fait gagner","<p>D'abord, <b>élimine</b>. F coûte 430 € et vaut 60 ; B coûte 200 € et vaut 70. B est moins cher <b>et</b> meilleur : F est <b>dominé</b>, personne n'a de raison de l'acheter. E est dominé par C.</p><p>Ensuite, <b>fixe ton budget</b> et prends le meilleur des survivants. C'est la règle du jour 1 : on fixe la ressource, on maximise le but.</p>"],
["La frontière des bons choix","<p>Il reste A, B, C et D, reliés par une ligne : la <b>frontière de Pareto</b>. Sur cette ligne, on ne gagne en qualité qu'en payant plus. En dehors, on gaspille.</p><p>Cinq secondes de tri suffisent pour ne plus jamais acheter un modèle dominé.</p>"],
["Où s'arrêter ?","<p>Regarde ce que rapporte chaque tranche de 100 € :</p><ul><li>de A à B : 30 points ;</li><li>de B à C : 7,5 points ;</li><li>de C à D : 2,5 points.</li></ul><p>Le rendement diminue. Si ton budget est libre, c'est à toi de dire combien vaut un point. Aucun calcul ne le fera à ta place.</p>"]],
l:["dominance et front non convexe","<p>Un choix x <b>domine</b> y s'il est au moins aussi bon sur tous les critères et strictement meilleur sur au moins un. La frontière de Pareto est l'ensemble des choix non dominés.</p><p>La méthode des poids maximise :</p><p class='eq'>w·q(x) + (1 − w)·e(x)</p><p>avec q la qualité et e l'économie. Le passage de B à C se fait quand 15w = 20(1 − w), soit w ≈ 57 %.</p><p>Limite importante : la méthode des poids ne trouve que les points situés sur l'<b>enveloppe convexe</b> du nuage. Un bon compromis placé dans un creux du front n'est choisi pour aucune valeur de w. La méthode de la contrainte (budget fixé) peut, elle, atteindre tous les points du front.</p>"],
r:["Un choix dominé est moins bon partout : on l'élimine d'abord.","Budget fixé : on prend le meilleur des choix qui restent.","Payer plus n'apporte pas toujours plus, et de moins en moins."],
m:"Compare cinq articles que tu voudrais acheter selon le prix et ta note. Barre ceux qui sont dominés. Combien aurais-tu pu perdre ?",
q:[M("Pourquoi F (430 €, qualité 60) est-il éliminé ?",["B est moins cher et meilleur","Il est le plus cher de tous","Sa qualité est la plus basse","Son prix n'est pas rond"],"B coûte 200 € et vaut 70 : il fait mieux sur les deux critères."),
M("Avec 450 €, quel téléphone donne la meilleure qualité ?",["C","A","B","F"],"A, B, C et F respectent le budget. C a la meilleure qualité, 85."),
N("Combien de points de qualité gagnes-tu en choisissant C (85) plutôt que F (60) ?",25,0,"points","85 − 60 = 25 points, et 30 € économisés."),
M("Ton budget passe de 450 € à 700 €. Que gagnes-tu ?",["Rien : C reste le meilleur","Dix points de qualité","Le téléphone D","Le téléphone E, qui est meilleur"],"D coûte 800 €. Entre 400 et 799 €, le meilleur choix est toujours C."),
N("Combien de téléphones sont sur la frontière, parmi A, B, C, D, E et F ?",4,0,"","E et F sont dominés : il en reste 4."),
N("De A (100 €, 40) à B (200 €, 70), combien de points gagne-t-on pour 100 € ?",30,0,"points","70 − 40 = 30 points."),
N("Score = w × qualité + (1 − w) × économie. C bat B quand 15w > 20(1 − w). À partir de quel w, en %, à l'unité ?",2000/35,.6,"%","35w = 20 donne w ≈ 0,571, soit 57 %."),
N("Avec w = 90 %, quel est le score de D (qualité 95, économie 20) ?",87.5,0,"","0,9 × 95 + 0,1 × 20 = 85,5 + 2 = 87,5."),
M("Quel est l'avantage de la méthode du budget fixé sur celle des poids ?",["Elle peut atteindre tous les points de la frontière","Elle trouve toujours le téléphone le moins cher","Elle évite de comparer les prix","Elle donne la même réponse pour tous les budgets"],"La méthode des poids ignore les bons compromis placés dans un creux du front."),
M("Quand deux buts s'opposent, l'ensemble des optimums est en général…",["une courbe de compromis","un point unique","un ensemble vide","un cercle"],"Il n'y a un point unique que si le même choix est le meilleur partout, ou si l'on fixe l'un des buts.")],
py:{t:"obtenir le meilleur pour son budget",i:"Élimine les produits dominés, puis calcule la meilleure qualité pour chaque budget.",
c:`import random

random.seed(2)
produits = [(random.randint(50, 900), random.randint(10, 100)) for _ in range(30)]   # prix, qualité

def domine(a, b):
    au_moins = a[0] <= b[0] and a[1] >= b[1]
    return au_moins and a != b  #@ a est au moins aussi bon partout, et différent de b

front = [p for p in produits if not any(domine(q, p) for q in produits)]  #@ garde les produits qu'aucun autre ne domine
print(len(front), "bons choix sur", len(produits), ":", sorted(front))

for budget in (100, 200, 300, 500, 900):
    possibles = [p for p in produits if p[0] <= budget]
    if possibles:
        cher = max(possibles)                               # le plus cher que l'on peut payer
        ideal = max(possibles, key=lambda p: (p[1], -p[0]))  #@ meilleure qualité, puis prix le plus bas
        print("budget", budget, ": le plus cher donne", cher[1], "| l'idéal donne", ideal[1], "pour", ideal[0], "euros")`,
o:"compare les deux colonnes : combien de points perd-on en choisissant le plus cher ? À partir de quel budget la qualité ne progresse-t-elle plus ?"}})}

{const Dm=[11,12,13,14,15,16,17,18,19,20],eb=Q=>Dm.reduce((s,d)=>s+Math.min(d,Q),0)/10-.35*Q;
D(40,{t:"Décider sans connaître l'avenir",a:"Une boulangère prépare ses brioches avant de savoir combien de clients viendront. Trop : elle jette. Pas assez : elle rate des ventes.",
g:{r:"une seule fournée, avant de connaître la demande",b:"le plus de bénéfice moyen",u:"€",e:[["Départ : 10 brioches, sans risque",6.5,"Toutes vendues, mais des clients repartent déçus."],["15 brioches, la demande moyenne",8.75,"L'idée naturelle."],["Réglage idéal : 17 brioches",8.95,"Rater une vente coûte plus que jeter une brioche."]],l:["Limite si l'on connaissait l'avenir",10.08,"0,65 € pour chacun des 15,5 clients."],f:"38 % de bénéfice en plus, juste en choisissant le nombre de brioches."},
lab:{x:['Brioches préparées','',10,22,1,12],y:['Bénéfice moyen','€'],disc:true,f:eb,yr:[6,10],
m:q=>q==17?"Le maximum : 8,95 € par jour en moyenne. C'est plus que la demande moyenne (15,5).":q<17?"Elle rate des ventes : une brioche de plus rapporterait en moyenne.":"Elle jette trop de brioches invendues.",
d:Q=>Dm.map((d,i)=>{let g='';const y=22+i*29;for(let k=0;k<Math.max(Q,d);k++){const c=k<Math.min(Q,d)?'y':k<Q?'r':'n';g+=Ci(62+k*13.2,y+8,5.6,c,c==='n'?'g':'k',c==='n'?1.5:1.5)}return Tx(44,y+13,d,14,'k','end')+g}).join('')+Tx(20,328,'jaune : vendue',13,'k','start')+Tx(136,328,'rouge : jetée',13,'k','start')+Tx(238,328,'vide : vente ratée',13,'k','start')},alt:"Pour chaque nombre de clients, les brioches vendues, jetées ou manquantes",
c:[["Dix avenirs possibles","<p>Chaque ligne du dessin est une journée possible, de 11 à 20 clients, toutes aussi probables. Une brioche coûte 0,35 € et se vend 1 €. On ne peut pas gagner tous les jours ; on cherche la quantité qui rapporte le plus <b>en moyenne</b>.</p><p>Préparer 17 brioches donne 8,95 € par jour. Ce n'est pas la demande moyenne (15,5), mais un peu plus.</p>"],
["Deux erreurs qui n'ont pas le même prix","<p>Une brioche jetée fait perdre 0,35 €. Une vente ratée fait perdre 0,65 € de bénéfice. Rater coûte presque deux fois plus cher que jeter : il vaut donc mieux en préparer un peu trop.</p><p>Si la brioche coûtait 0,80 €, ce serait l'inverse. Avant de viser « le milieu », demande-toi quelle erreur coûte le plus.</p>"],
["Viser la moyenne ou éviter le pire ?","<p>La moyenne convient quand on rejoue la situation chaque jour. Pour une décision unique et grave, on préfère souvent rendre le <b>pire cas</b> le moins mauvais possible. C'est ainsi qu'on dimensionne une digue.</p><p><b>Bilan du module 8 :</b> sac à dos, partage, arrêt, compromis, incertitude. Il n'y a pas une bonne décision, mais une bonne décision pour un but clairement écrit.</p>"]],
l:["le problème du vendeur de journaux","<p>Soit Q la quantité, D la demande aléatoire, c le coût, v le prix de vente. Le bénéfice moyen est :</p><p class='eq'>B(Q) = v·E[min(D, Q)] − c·Q</p><p>La brioche numéro Q se vend si D ≥ Q. Il vaut la peine de la préparer tant que v·P(D ≥ Q) > c. On en déduit la règle : choisir le plus petit Q tel que</p><p class='eq'>P(D ≤ Q) ≥ (v − c)/v</p><p>Ici (1 − 0,35)/1 = 0,65. Comme P(D ≤ 16) = 0,6 et P(D ≤ 17) = 0,7, on choisit Q = 17.</p><p>Pour se protéger du pire, on maximise plutôt le minimum : c'est le critère <b>maximin</b>. Il donne Q = 11, la seule quantité vendue à coup sûr sans perte.</p>"],
r:["Face au hasard, on peut maximiser le résultat moyen.","On penche du côté de l'erreur la moins coûteuse.","Pour une décision unique et grave, on regarde plutôt le pire cas."],
m:"Combien de temps d'avance prends-tu pour aller à un rendez-vous important ? Compare le prix d'une attente et celui d'un retard, puis justifie ton choix.",
q:[N("Elle prépare 15 brioches à 0,35 € et n'en vend que 12 à 1 €. Quel est son bénéfice ?",12-15*.35,0,"€","12 − 15 × 0,35 = 12 − 5,25 = 6,75 €."),
N("Combien perd-elle de bénéfice pour chaque vente ratée ?",.65,0,"€","1 − 0,35 = 0,65 €."),
M("Pourquoi en préparer plus que la demande moyenne ?",["Rater une vente coûte plus que jeter une brioche","Les clients arrivent toujours en grand nombre","Les brioches se gardent une semaine","Les invendus rapportent de l'argent"],"0,65 € contre 0,35 € : mieux vaut se tromper vers le haut."),
M("Si la brioche coûtait 0,80 € à fabriquer, que faudrait-il faire ?",["En préparer moins","En préparer plus","En préparer autant","Ne rien changer au prix ni au nombre"],"Jeter coûterait 0,80 €, rater seulement 0,20 €."),
M("Que veut dire « bénéfice moyen de 8,95 € » ?",["La moyenne sur un grand nombre de jours","Le bénéfice garanti chaque jour","Le plus grand bénéfice possible","Le bénéfice du premier jour"],"Certains jours rapportent plus, d'autres moins."),
N("Révision : tu coupes un gâteau en deux, l'autre choisit sa part en premier. Quel pourcentage peux-tu t'assurer au mieux ?",50,0,"%","L'autre prendra la plus grosse part. En coupant au milieu, tu garantis 50 % : c'est un maximin."),
N("Calcule le rapport critique (v − c)/v avec v = 1 et c = 0,35.",.65,0,"","(1 − 0,35) / 1 = 0,65."),
N("Pour Q = 17, calcule E[min(D, 17)] : (11 + 12 + 13 + 14 + 15 + 16 + 17 × 4) / 10.",14.9,0,"brioches","(81 + 68) / 10 = 14,9 brioches vendues en moyenne."),
N("Quel est alors le bénéfice moyen ? 14,9 − 17 × 0,35.",8.95,.001,"€","14,9 − 5,95 = 8,95 €."),
M("Que cherche le critère « maximin » ?",["Le pire résultat le moins mauvais possible","Le meilleur résultat possible","Le résultat moyen le plus élevé","Le résultat le plus fréquent"],"On maximise le minimum garanti.")],
py:{t:"mille matins à la boulangerie",i:"Simule des journées avec une demande au hasard et cherche la meilleure quantité selon le prix de revient.",
c:`import random

random.seed(5)
jours = [random.randint(11, 20) for _ in range(20000)]     # nombre de clients chaque jour

def benefice_moyen(quantite, cout, prix=1.0):
    total = 0
    for clients in jours:
        vendues = min(clients, quantite)  #@ on ne peut vendre ni plus que la demande, ni plus que le stock
        total += vendues * prix - quantite * cout  #@ recette moins dépense
    return total / len(jours)

for cout in (0.10, 0.35, 0.80):
    q = max(range(8, 24), key=lambda n: benefice_moyen(n, cout))
    print("coût", cout, "-> préparer", q, "brioches, bénéfice moyen", round(benefice_moyen(q, cout), 2))`,
o:"plus la brioche est chère à fabriquer, moins on prend de risques. Que devient la réponse si les invendus sont revendus 0,20 € le soir ?"}})}
