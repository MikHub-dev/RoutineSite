/* Module 1 : poser la question */
D(1,{t:"Apprendre à poser la question",a:"Tu as une ficelle de 24 cm, pas un de plus. Forme un rectangle avec. Quelle largeur enferme la plus grande surface ?",
g:{r:"24 cm de ficelle",b:"la plus grande surface",u:"cm²",e:[["Départ : rectangle étroit, 1 × 11",11,"Presque toute la ficelle sert à la longueur."],["Plus large, 3 × 9",27,"On rapproche les deux dimensions."],["Réglage idéal : le carré, 6 × 6",36,"Le meilleur de tous les rectangles."]],l:["Limite, toutes formes permises : le cercle",45.8,"Aucune forme ne fait mieux avec 24 cm."],f:"De 11 à 36 cm² sans un centimètre de ficelle en plus."},
lab:{x:['Largeur','cm',1,11,.5,2],y:['Surface','cm²'],f:x=>x*(12-x),o:x=>[['Hauteur',fr(12-x)+' cm']],
m:x=>x==6?"C'est un carré, et tu ne trouveras pas mieux : 36 cm².":Math.abs(x-6)<=1?"Tu y es presque.":x<6?"Rectangle étroit : la ficelle est mal employée. Élargis.":"Trop large maintenant : la hauteur s'écrase.",
d:x=>{const u=24,X=40,Y=310,w=x*u,h=(12-x)*u;return seq(13,i=>Li(X+i*u,Y,X+i*u,Y-288,'l',1)+Li(X,Y-i*u,X+288,Y-i*u,'l',1))+Re(X,Y-h,w,h,'y','r',7)+[[X,Y],[X+w,Y],[X,Y-h],[X+w,Y-h]].map(p=>Ci(p[0],p[1],8,'k')+Ci(p[0]-2,p[1]-2,2.5,'b')).join('')+Tx(X+w/2,Y+25,fr(x),17)+Tx(X-24,Y-h/2+6,fr(12-x),17)}},
c:[["La surface monte, puis redescend","<p>La ficelle ne change jamais : 24 cm. Pourtant la surface change beaucoup. Avec une largeur de 1 cm, le rectangle mesure 1 × 11 et n'enferme que 11 cm². Avec 3 cm, on passe à 3 × 9 = 27 cm². Avec 6 cm, le rectangle devient un carré : 6 × 6 = <b>36 cm²</b>. Si on continue à élargir, la surface diminue.</p><p>Avec la même ficelle, on a plus que triplé la surface. On n'a rien dépensé en plus, on a juste mieux choisi. C'est toute l'idée de ces 50 jours.</p>"],
["Trois mots à repérer","<ul><li><b>La ressource :</b> ce que tu as en quantité limitée (ficelle, temps, argent, énergie). Ici, 24 cm de ficelle.</li><li><b>Le but :</b> ce que tu veux rendre le plus grand, ou le plus petit, possible. Ici, la surface enfermée.</li><li><b>Le réglage :</b> ce que tu as le droit de choisir. Ici, la largeur.</li></ul>"],
["Le piège : vouloir les deux à la fois","<p>« Le maximum de surface avec le minimum de ficelle », pris au mot, n'a pas de réponse : le minimum de ficelle, c'est zéro, et avec zéro ficelle on n'enferme rien. Une vraie question prend l'une de ces trois formes :</p><ul><li><b>Fixer la ressource</b> et chercher le but maximum : avec 24 cm, quelle est la plus grande surface ?</li><li><b>Fixer le but</b> et chercher la ressource minimum : pour enfermer 36 cm², quelle est la ficelle la plus courte ?</li><li><b>Comparer un rapport :</b> quelle voiture fait le plus de kilomètres par litre ?</li></ul>"],
["Le carré gagne dans les deux sens","<p>Essaie d'enfermer 36 cm² : un rectangle 4 × 9 demande 26 cm de ficelle, un rectangle 3 × 12 en demande 30, et le carré 6 × 6 seulement 24. À surface fixée, c'est donc encore le carré qui utilise le moins de ficelle.</p><p>La nature pose aussi la question dans ce sens. Une bulle de savon contient une quantité d'air donnée, et son film se resserre autant qu'il peut : elle devient une sphère.</p>"]],
l:["prouver qu'on ne fera jamais mieux","<p>Essayer des largeurs donne une bonne idée, pas une preuve. Appelons x la largeur. Largeur et hauteur font ensemble la moitié de la ficelle, soit 12 cm : la hauteur vaut 12 − x.</p><p class='eq'>A(x) = x(12 − x) = 36 − (x − 6)²</p><p>Un carré n'est jamais négatif. On retire donc toujours quelque chose à 36, sauf si x = 6. Cette ligne prouve deux choses : le maximum vaut <b>36</b>, et il est <b>unique</b>.</p><p>Pour la question inverse, on utilise (a + b)² = (a − b)² + 4ab. Si l'aire ab est fixée à 36, alors a + b est le plus petit possible quand a = b = 6.</p><p>Le carré est le meilleur rectangle, pas la meilleure forme : avec la même ficelle, le cercle fait mieux. Son périmètre est 2πR et son aire πR².</p>"],
r:["Avant de calculer, je nomme la ressource, le but et le réglage.","Je ne cherche jamais « le plus » et « le moins » en même temps : je fixe l'un et j'optimise l'autre.","À périmètre fixé, le carré est le rectangle de plus grande aire. À aire fixée, c'est celui de plus petit périmètre."],
m:"Trouve chez toi un objet qui fait beaucoup avec peu : une boîte, un pliage, un trajet, une recette. Écris en une phrase sa ressource, son but et son réglage.",
q:[N("Avec la ficelle de 24 cm, tu formes un rectangle de 2 cm de large. Quelle est sa surface ?",2*10,0,"cm²","Largeur et hauteur font 12 cm ensemble, donc la hauteur mesure 12 − 2 = 10 cm. La surface vaut 2 × 10 = 20 cm²."),
M("Dans l'expérience de la ficelle, quelle est la ressource ?",["La surface enfermée","La largeur choisie","La longueur de ficelle","La forme de carré"],"La ressource est ce qu'on a en quantité limitée : 24 cm de ficelle. La surface est le but, la largeur est le réglage.",2),
M("« Dépenser le moins possible et acheter le plus possible » : pourquoi cette question est-elle mal posée ?",["Parce que dépenser le moins possible, c'est ne rien acheter","Parce qu'il manque le nom et l'adresse du magasin","Parce qu'un maximum n'existe qu'en géométrie","Parce que les prix changent d'un jour à l'autre"],"Le minimum de dépense est 0 €, et avec 0 € on n'achète rien. Les deux objectifs se contredisent : il faut fixer l'un des deux.",0),
M("Laquelle de ces questions est bien posée ?",["Comment aller le plus vite en freinant le plus ?","Comment avoir la meilleure note sans aucun travail ?","Comment remplir le plus gros sac avec le moins de tissu ?","Avec 10 €, combien de kilos de pommes au maximum ?"],"Ici la ressource est fixée (10 €) et on maximise un seul but (les kilos). Les autres demandent deux extrêmes à la fois, sans rien fixer.",3),
N("Avec une ficelle de 40 cm, quelle est la plus grande surface d'un rectangle ?",(40/4)**2,0,"cm²","Le meilleur rectangle est le carré. Son côté mesure 40 ÷ 4 = 10 cm, donc sa surface vaut 10 × 10 = 100 cm²."),
N("Un enclos rectangulaire doit avoir une surface de 49 m². Quelle est la longueur minimale de clôture ?",4*7,0,"m","Le but est fixé et on minimise la ressource. Le carré gagne encore : côté 7 m car 7 × 7 = 49, donc 4 × 7 = 28 m de clôture."),
M("Avec 20 cm de ficelle, l'aire est A(x) = x(10 − x). Quelle écriture montre directement le maximum ?",["25 + (x − 5)²","25 − (x − 5)²","100 − (x − 10)²","10x − x²"],"25 − (x − 5)² = 10x − x². On retire un carré à 25 : le maximum est 25, atteint pour x = 5. L'écriture 10x − x² est juste aussi, mais elle ne montre pas le maximum.",1),
N("Tu as 24 m de clôture et un long mur qui sert de quatrième côté : il ne faut clôturer que trois côtés. Quelle est la plus grande surface d'un enclos rectangulaire ?",6*12,0,"m²","Si x est la profondeur, le côté parallèle au mur mesure 24 − 2x. A(x) = x(24 − 2x) = 72 − 2(x − 6)². Le maximum est 72 m², avec x = 6 et un côté de 12 m. Quand le problème change, la réponse change."),
M("A(x) = 36 − (x − 6)². Pourquoi le maximum est-il atteint une seule fois ?",["Parce que 36 est le carré d'un nombre entier","Parce que x ne peut pas dépasser 12","Parce que (x − 6)² est nul uniquement pour x = 6","Parce qu'on a essayé toutes les largeurs"],"A(x) = 36 exige (x − 6)² = 0, donc x = 6 et rien d'autre. Essayer des largeurs ne suffirait pas : il y en a une infinité.",2),
N("Avec la ficelle de 24 cm, tu formes un cercle. Quelle est sa surface, arrondie au cm² ?",46,.5,"cm²","2πR = 24 donne R = 12/π ≈ 3,82 cm. L'aire vaut πR² = 144/π ≈ 45,8, soit 46 cm². C'est environ 27 % de plus que le carré.")],
py:{t:"faire chercher l'ordinateur",i:"Le programme essaie toutes les largeurs de 1 à 11 et retient la meilleure. Complète le calcul de la surface et le test.",
c:`ficelle = 24
meilleure_aire = 0
meilleure_largeur = 0

for largeur in range(1, 12):
    hauteur = ficelle / 2 - largeur
    aire = largeur * hauteur  #@ calcule la surface du rectangle
    print(largeur, "cm ->", aire, "cm2")
    if aire > meilleure_aire:  #@ cette aire bat-elle le record ?
        meilleure_aire = aire
        meilleure_largeur = largeur

print("Meilleure largeur :", meilleure_largeur, "cm, aire :", meilleure_aire)`,
o:"change la longueur de la ficelle (30, 40, 100). La meilleure largeur est-elle toujours le quart de la ficelle ? Que se passe-t-il quand ce quart n'est pas un nombre entier ?"}});

D(2,{t:"Chercher sans se perdre : le prix qui rapporte le plus",a:"Tu tiens un stand de limonade. Plus tu montes le prix, moins tu vends de verres. Quel prix te rapporte le plus ?",
g:{r:"le même stand et les mêmes clients",b:"la plus grande recette",u:"€",e:[["Départ : un verre à 0,50 €",55,"110 verres vendus, mais ils rapportent peu."],["À 1 €",100,"100 verres."],["À 2 €",160,"80 verres."],["Réglage idéal : 3 €",180,"60 verres : le meilleur équilibre."]],l:["Limite prouvée",180,"La recette vaut 180 − 20(p − 3)²."],f:"De 55 à 180 € en changeant seulement le prix : plus du triple."},
lab:{x:['Prix du verre','€',.5,5.5,.1,1],y:['Recette','€'],f:p=>p*(120-20*p),o:p=>[['Verres vendus',fr(120-20*p,0)]],
m:p=>Math.abs(p-3)<.05?"Le sommet : 180 €. Ni le prix le plus bas, ni le plus haut.":p<3?"Beaucoup de clients, mais chaque verre rapporte peu. Monte le prix.":"Chaque verre rapporte bien, mais les clients s'en vont. Baisse le prix.",
d:p=>{const n=Math.round((120-20*p)),h=p*(120-20*p);let g='';for(let i=0;i<Math.round(n/2);i++){const x=26+(i%11)*20,y=300-Math.floor(i/11)*38;g+=Pa(`M${x-7} ${y-24}L${x+7} ${y-24}L${x+5} ${y}L${x-5} ${y}Z`,'y','k',2)}return g+Li(10,303,350,303)+Re(272,302-h*1.3,60,h*1.3,'r')+Li(262,302-180*1.3,342,302-180*1.3,'k',2,'5 6')+Tx(302,322,'recette',15)+Tx(302,58,'record',15)+Tx(120,324,'1 verre dessiné = 2 vendus',15)}},
c:[["Le meilleur prix est au milieu","<p>À 1 €, tu vends 100 verres : 100 €. À 5 €, tu n'en vends plus que 20 : encore 100 €. Entre les deux, à 3 €, tu en vends 60 et tu encaisses <b>180 €</b>.</p><p>Le but (la recette) est un produit de deux quantités qui tirent en sens contraire : quand l'une monte, l'autre descend. Dans ce cas, le meilleur réglage se trouve souvent entre les deux extrêmes.</p>"],
["La méthode du tableau qui se resserre","<p>Essayer tous les prix au centime près serait long. Une bonne méthode va du grossier au fin :</p><ul><li><b>Grand pas :</b> essaie 1, 2, 3, 4, 5 €. Le record est à 3 €.</li><li><b>Zone utile :</b> le sommet est forcément entre les deux voisins du record, donc entre 2 € et 4 €.</li><li><b>Petit pas :</b> recommence dans cette zone, avec un pas dix fois plus petit.</li></ul><p>Avec 5 essais puis une vingtaine, tu obtiens la réponse au dixième près.</p>"],
["Quand la méthode est-elle sûre ?","<p>Elle marche si la courbe ne fait que monter puis descendre, comme ici. S'il y a plusieurs bosses, tu peux rater la plus haute : ce sera le sujet du jour 3.</p><p>Attention aussi au but choisi. La recette n'est pas le bénéfice : si chaque verre te coûte 1 € à fabriquer, le meilleur prix change.</p>"]],
l:["le sommet se lit entre les racines","<p>La recette est R(p) = p(120 − 20p) = −20p² + 120p. C'est une parabole tournée vers le bas. Elle s'annule pour p = 0 et p = 6. Par symétrie, son sommet est au milieu : p = 3.</p><p class='eq'>ax² + bx + c a son sommet en x = −b / (2a)</p><p>Ici −120 / (−40) = 3, et R(3) = 180.</p><p>Si chaque verre coûte 1 €, le bénéfice est B(p) = (p − 1)(120 − 20p). Les racines deviennent 1 et 6, et le sommet passe à 3,50 €. Changer de but déplace l'optimum.</p>"],
r:["Quand deux effets s'opposent, le meilleur réglage est souvent entre les extrêmes.","Je cherche d'abord avec un grand pas, puis je resserre autour du record.","Une parabole a son sommet au milieu de ses deux racines."],
m:"Trouve un réglage du quotidien où « trop peu » et « trop » sont mauvais tous les deux : sel, volume, durée de révision. Où placerais-tu le sommet ?",
q:[N("Le stand vend 120 − 20 × prix verres. Combien de verres vends-tu à 2 € ?",120-40,0,"verres","120 − 20 × 2 = 80 verres."),
N("Quelle est la recette à 2 € ?",2*80,0,"€","80 verres × 2 € = 160 €."),
M("Pourquoi le prix le plus élevé ne donne-t-il pas la plus grande recette ?",["Parce qu'il reste trop peu d'acheteurs","Parce que la limonade devient moins bonne","Parce que la recette ne dépend pas du prix","Parce qu'il est interdit de vendre cher"],"La recette est un produit : prix × nombre de verres. Un prix très haut fait tomber le nombre de verres presque à zéro."),
M("Recettes pour 1, 2, 3, 4, 5 € : 100, 160, 180, 160, 100. Dans quelle zone chercher plus finement ?",["Entre 2 € et 4 €","Entre 1 € et 2 €","Entre 4 € et 5 €","Au-delà de 5 €"],"Le record est à 3 €. Le vrai sommet est entre ses deux voisins, 2 € et 4 €."),
N("Un autre stand vend 100 − 10 × prix gâteaux. Quel prix entier rapporte le plus ?",5,0,"€","À 4 € : 4 × 60 = 240. À 5 € : 5 × 50 = 250. À 6 € : 6 × 40 = 240. Le meilleur prix est 5 €."),
N("Quelle est cette meilleure recette ?",5*50,0,"€","5 € × 50 gâteaux = 250 €."),
N("Chaque verre de limonade coûte 1 € à fabriquer : B(p) = (p − 1)(120 − 20p). Quel prix maximise le bénéfice ?",3.5,.001,"€","Les racines sont 1 et 6. Le sommet est au milieu : (1 + 6) / 2 = 3,5, soit 3,50 €."),
N("Quel est ce bénéfice maximal ?",2.5*50,0,"€","B(3,5) = 2,5 × (120 − 70) = 2,5 × 50 = 125 €."),
M("Où se trouve le sommet de la parabole y = ax² + bx + c ?",["En x = −b / (2a)","En x = −b / a","En x = b² − 4ac","En x = c / a"],"C'est le milieu des racines, dont la somme vaut −b/a. L'expression b² − 4ac est le discriminant : il compte les racines."),
N("Quelle est la valeur maximale de f(x) = −2x² + 12x + 5 ?",-18+36+5,0,"","Sommet en x = −12 / (−4) = 3. f(3) = −18 + 36 + 5 = 23.")],
py:{t:"du grand pas au petit pas",i:"Le programme cherche le meilleur prix avec un pas de 1 €, puis recommence autour du record avec un pas dix fois plus petit.",
c:`def recette(p):
    return p * (120 - 20 * p)  #@ prix multiplié par nombre de verres

debut, fin, pas = 0, 6, 1.0
essais = 0
for tour in range(4):
    meilleur = debut
    p = debut
    while p <= fin + 1e-9:
        essais += 1
        if recette(p) > recette(meilleur):
            meilleur = p
        p += pas
    print("pas", pas, "-> prix", round(meilleur, 4), "recette", round(recette(meilleur), 4))
    debut, fin = meilleur - pas, meilleur + pas  #@ resserre la zone autour du record
    pas = pas / 10  #@ rends le pas dix fois plus petit

print("Nombre d'essais :", essais)`,
o:"compare le nombre d'essais avec celui d'une recherche directe au millième d'euro sur tout l'intervalle (6 000 essais). Remplace ensuite la recette par le bénéfice (p − 1)(120 − 20p)."}});

const paysage=x=>10+30*Math.exp(-(((x-1.2)/.55)**2))+55*Math.exp(-(((x-3.6)/.7)**2))+40*Math.exp(-(((x-6)/.5)**2))+85*Math.exp(-(((x-8.3)/.78)**2));
const sond=n=>Array.from({length:n},(_,i)=>10*(i+1)/(n+1)),monte=x=>{for(;;){const a=Math.max(0,x-.02),b=Math.min(10,x+.02),m=paysage(a)>paysage(b)?a:b;if(paysage(m)<=paysage(x))return x;x=m}},arr=n=>monte(sond(n).reduce((a,b)=>paysage(b)>paysage(a)?b:a));
D(3,{t:"Trouver le vrai sommet avec le moins de sondages",a:"Le relief est caché par le brouillard. Chaque sondage coûte cher. Combien en faut-il, au minimum, pour être sûr d'atteindre le plus haut sommet ?",
g:{k:'min',r:"le vrai sommet, à coup sûr",b:"le moins de sondages possible",e:[["Départ : sonder tous les 10 m",999,"On trouve le sommet, mais à quel prix !"],["Sonder tous les 100 m, puis grimper",99,"Grimper depuis le meilleur sondage évite de tout mesurer."],["Sonder tous les 500 m",19,"Encore plus que nécessaire."],["Réglage idéal : un sondage par kilomètre",9,"La grande montagne fait 1 km de large au-dessus de 650 m : un sondage tombe forcément dessus."]],l:["Limite pour être sûr",9,"Avec 8 sondages, il reste un trou de plus de 1 km où elle pourrait se cacher."],f:"De 999 à 9 sondages pour le même sommet : 111 fois moins d'effort."},
v:2,
lab:{x:['Nombre de sondages','',1,12,1,1],y:['Altitude atteinte','m',0],disc:true,f:n=>Math.round(paysage(arr(n))*10),yr:[0,1000],o:n=>[['Écart',fr(10/(n+1),1)+' km']],
m:n=>n<3?"Raté : tu grimpes sur une petite colline et tu t'y arrêtes.":n<9?"Le vrai sommet, mais par chance. Avec un relief un peu décalé, tu pouvais le manquer.":n===9?"Le minimum pour être sûr : un sondage par kilomètre.":"Toujours sûr, mais tu dépenses des sondages pour rien.",
d:n=>{const X=v=>10+v*34,Y=v=>300-v*2.5,p=[];for(let i=0;i<=200;i++)p.push([X(i/20),Y(paysage(i/20))]);const s=sond(n),b=s.reduce((a,c)=>paysage(c)>paysage(a)?c:a),e=arr(n),ok=e>7.5;return Po([[10,300],...p,[350,300]],'g',2,'y',true)+s.map(v=>Li(X(v),36,X(v),Y(paysage(v))-5,v===b?'r':'k',v===b?4:2,'4 5')+Ci(X(v),Y(paysage(v)),5.5,v===b?'r':'k')).join('')+Ci(X(e),Y(paysage(e))-13,11,ok?'v':'r','k',3)+Tx(X(e),Y(paysage(e))-32<20?20:Y(paysage(e))-32,ok?'950 m':fr(paysage(e)*10,0)+' m',17,ok?'v':'r')+Tx(180,328,'pointillés : sondages, disque : point atteint',14)}}
,c:[["Le geste qui fait gagner","<p>Grimper est facile : on avance tant que ça monte. Mais on s'arrête au premier sommet venu, un <b>maximum local</b>, qui n'est pas forcément le plus haut, le <b>maximum global</b>.</p><p>Au lieu de tout mesurer, combine deux gestes : quelques <b>sondages</b> bien répartis pour choisir la bonne montagne, puis une seule montée depuis le meilleur sondage.</p>"],
["Combien en faut-il pour être sûr ?","<p>La montagne la plus haute dépasse 650 m sur environ 1 km de large. Aucune autre ne dépasse 650 m. Si deux sondages voisins sont séparés de 1 km ou moins, l'un d'eux tombe forcément sur cette partie haute : il bat tous les autres.</p><p>Sur 10 km, <b>9 sondages</b> suffisent. Avec 3, on y arrive ici aussi, mais par chance.</p>"],
["Une information vaut de l'or","<p>Savoir que la montagne fait au moins 1 km de large a divisé l'effort par 111. Sans cette information, rien ne garantit le résultat : un pic très fin peut se cacher entre deux sondages.</p><p>N'oublie pas non plus les <b>bords</b> : si le terrain monte encore à la fin du parcours, le plus haut point est tout au bout.</p>"]],
l:["la garantie et la dérivée","<p>Si la zone gagnante a une largeur w et que n sondages coupent un intervalle de longueur L en n + 1 parts égales, la garantie est :</p><p class='eq'>L/(n + 1) ≤ w, soit n ≥ L/w − 1</p><p>Avec L = 10 et w ≈ 1,03 : n ≥ 8,7, donc 9. Et avec moins de points, même placés autrement, il reste toujours un trou plus large que w : 9 est bien le <b>minimum</b>.</p><p>Quand on connaît une formule, la dérivée évite les sondages. Pour f(x) = x³ − 3x sur [−2 ; 3], f'(x) = 3x² − 3 s'annule en −1 et 1. Quatre calculs suffisent :</p><p class='eq'>f(−2) = −2, f(−1) = 2, f(1) = −2, f(3) = 18</p><p>Le maximum global vaut 18, au bord, là où la dérivée n'est pas nulle. Et g(x) = x³ a une dérivée nulle en 0 sans sommet ni creux.</p>"],
r:["Local : le plus haut parmi ses voisins. Global : le plus haut partout.","Quelques sondages bien répartis, puis une montée : beaucoup de résultat pour peu de mesures.","Pour garantir le résultat, il faut une information sur la largeur de ce qu'on cherche."],
m:"Cherche un objet perdu dans une pièce. Au lieu de fouiller partout, choisis cinq endroits bien répartis, puis approfondis le plus prometteur. Combien de temps gagnes-tu ?",
q:[M("Qu'est-ce qu'un maximum local ?",["Un point plus haut que ses voisins proches","Le point le plus haut de tout le parcours","Un point où la pente est la plus forte","Le point situé au milieu du parcours"],"Local veut dire « dans son voisinage ». Le plus haut de tous s'appelle le maximum global."),
M("Quelle méthode obtient le vrai sommet avec peu de mesures ?",["Quelques sondages répartis, puis une montée","Une montée depuis le bord gauche","Une mesure tous les 10 mètres","Un seul sondage au milieu"],"Les sondages choisissent la montagne, la montée trouve son sommet."),
N("Sur 10 km, tu sondes à chaque kilomètre, sans les deux bords. Combien de sondages ?",9,0,"","Aux kilomètres 1, 2, 3… jusqu'à 9 : 9 sondages."),
N("Tu passes de 999 sondages à 9. Par combien l'effort est-il divisé ?",999/9,0,"","999 ÷ 9 = 111."),
M("Pourquoi 3 sondages ne suffisent-ils pas pour être sûr ?",["La montagne pourrait se cacher entre deux sondages","Trois est un nombre impair","Les sondages sont toujours faux","Il faut toujours au moins 100 mesures"],"Avec 3 sondages, l'écart est de 2,5 km, plus large que la montagne."),
N("Altitudes relevées : 120, 340, 280, 410, 150, 390, 200. Quel est le maximum global ?",410,0,"m","340, 410 et 390 sont des sommets locaux. Le plus grand est 410."),
N("Une zone gagnante fait 2 km de large sur un parcours de 20 km. Combien de sondages au minimum pour être sûr ? Calcule 20/2 − 1.",9,0,"","n ≥ 20/2 − 1 = 9."),
N("Quel est le maximum de f(x) = x³ − 3x sur [−2 ; 3] ?",27-9,0,"","On compare f(−2) = −2, f(−1) = 2, f(1) = −2 et f(3) = 18. Le maximum est 18, au bord."),
M("On sait seulement que f'(a) = 0. Que peut-on conclure ?",["Rien de certain : sommet, creux ou simple palier","f a forcément un maximum global en a","f a forcément un minimum global en a","f est constante sur tout l'intervalle"],"x² a un creux en 0, −x² un sommet, x³ un simple palier. Il faut étudier le signe de la dérivée autour de a."),
N("Quel est le minimum de f(x) = x³ − 3x sur [0 ; 3] ?",1-3,0,"","f(0) = 0, f(1) = 1 − 3 = −2 et f(3) = 18. Le minimum est −2.")],
py:{t:"le sommet avec le moins de mesures",i:"Le programme compte chaque mesure d'altitude. Compare la fouille complète et la méthode « sondages puis montée ».",
c:`from math import exp

mesures = 0
def altitude(x):
    global mesures
    mesures += 1
    return (100 + 300 * exp(-((x - 1.2) / 0.55) ** 2) + 550 * exp(-((x - 3.6) / 0.7) ** 2)
            + 400 * exp(-((x - 6) / 0.5) ** 2) + 850 * exp(-((x - 8.3) / 0.78) ** 2))

def monter(x, pas=0.5):
    haut = altitude(x)
    while pas > 0.005:
        essais = [(altitude(v), v) for v in (x - pas, x + pas) if 0 <= v <= 10]
        if max(essais)[0] > haut:
            haut, x = max(essais)
        else:
            pas = pas / 2  #@ rien de mieux autour : divise le pas par 2
    return x, haut

fouille = max((altitude(k / 100), k / 100) for k in range(1001))
print("Fouille complète :", mesures, "mesures, sommet", round(fouille[0]), "m")

for n in (1, 2, 3, 9):
    mesures = 0
    points = [10 * (i + 1) / (n + 1) for i in range(n)]
    depart = max(points, key=altitude)  #@ le sondage le plus haut
    x, haut = monter(depart)
    print(n, "sondages :", mesures, "mesures en tout, altitude atteinte", round(haut), "m")`,
o:"avec 9 sondages, le nombre total de mesures est bien plus petit que 1 001, pour le même sommet. Déplace la grande montagne (8.3) : quels nombres de sondages échouent parfois ?"}});

const amis=[1,2,4,8,10],dist4=x=>amis.reduce((s,a)=>s+Math.abs(x-a),0);
D(4,{t:"Une seule réponse, ou plusieurs ?",a:"Cinq amis habitent la même rue, aux numéros 1, 2, 4, 8 et 10. Où se retrouver pour que le total des pas soit le plus petit ?",
g:{k:'min',r:"la réunion des cinq amis",b:"le moins de pas au total",u:"pas",e:[["Départ : chez l'ami du numéro 10",25,"Tous les autres viennent de loin."],["Chez l'ami du numéro 8",19,"Déjà mieux."],["À la moyenne, au numéro 5",16,"L'idée naturelle, mais pas la meilleure."],["Réglage idéal : au numéro 4",15,"Chez l'ami du milieu, la médiane."]],l:["Limite prouvée",15,"Les amis 1 et 10 sont séparés de 9, les amis 2 et 8 de 6 : 9 + 6 = 15."],f:"De 25 à 15 pas pour la même réunion : 40 % de marche en moins."},
lab:{g:"Déplace le point de rendez-vous",x:['Rendez-vous','',0,11,.5,9],y:['Total des distances','pas'],f:dist4,yr:[0,35],
m:x=>x==4?"Le minimum : 15. C'est chez l'ami du milieu, pas à la moyenne.":x<4?"Trois amis au moins habitent à droite : décale-toi vers eux.":"Trois amis au moins habitent à gauche : décale-toi vers eux.",
d:x=>{const X=v=>22+v*29;return Li(8,170,352,170,'k',4)+amis.map((a,i)=>{const y=70;return Pa(`M${X(a)-12} ${y+100}V${y+74}L${X(a)} ${y+60}L${X(a)+12} ${y+74}V${y+100}Z`,'y','k',3)+Tx(X(a),y+94,a,14,'o')+Li(X(a),200+i*22,X(x),200+i*22,'r',6)+Ci(X(a),200+i*22,4,'k')}).join('')+Li(X(x),110,X(x),300,'k',2,'4 5')+Ci(X(x),100,13,'r')+Tx(X(x)<60?70:X(x)>300?290:X(x),78,'rendez-vous',16)+Tx(180,326,'chaque trait rouge est un trajet',15)}},
c:[["L'ami du milieu gagne","<p>On pense d'abord à la moyenne : (1 + 2 + 4 + 8 + 10) ÷ 5 = 5. Au numéro 5, le total vaut 4 + 3 + 1 + 3 + 5 = 16. Mais au numéro <b>4</b>, il vaut 3 + 2 + 0 + 4 + 6 = <b>15</b>.</p><p>Pourquoi ? Si tu fais un pas vers la droite, tu rapproches les amis de droite et tu éloignes ceux de gauche. Le total ne baisse que s'il y a plus d'amis du côté où tu vas. L'équilibre est atteint chez celui du milieu : la <b>médiane</b>.</p>"],
["Et avec quatre amis ?","<p>Aux numéros 1, 3, 7 et 10, il n'y a plus d'ami du milieu. Entre 3 et 7, chaque pas rapproche deux amis et en éloigne deux : le total reste à 13. <b>Tous</b> les endroits entre 3 et 7 sont aussi bons.</p><p>La plus petite valeur (13) est unique, mais les endroits où on l'atteint sont nombreux.</p>"],
["La forme de bol","<p>Pose une bille dans un bol bien rond : elle finit toujours au même point. Dans une casserole à fond plat, elle peut s'arrêter n'importe où sur le fond.</p><p>C'est le bon test pour savoir si la meilleure solution est unique : la courbe a-t-elle un seul creux, et ce creux est-il arrondi ou plat ?</p>"]],
l:["convexité et unicité","<p>Une fonction est <b>convexe</b> si toute corde joignant deux points de sa courbe passe au-dessus de la courbe. Elle est <b>strictement convexe</b> si la corde passe strictement au-dessus entre ces deux points.</p><p>Une fonction strictement convexe a <b>au plus un</b> minimum. Preuve : si deux points différents donnaient la même valeur minimale, le milieu serait strictement plus bas, ce qui est impossible.</p><p>« Au plus un » ne garantit pas qu'il existe : eˣ est strictement convexe et n'atteint jamais son plus petit niveau.</p><p>La somme des |x − a| est convexe, mais pas strictement : le fond peut être plat. La somme des (x − a)² est strictement convexe : son minimum est unique, et c'est la <b>moyenne</b>.</p>"],
r:["La médiane minimise la somme des distances. La moyenne minimise la somme des carrés des distances.","La valeur optimale est unique, mais plusieurs réglages peuvent l'atteindre.","Un creux arrondi donne une solution unique, un fond plat en donne plusieurs."],
m:"Avec trois personnes de ta famille, trouve le point de rendez-vous le plus économe dans ton logement ou ta rue. Est-il unique ?",
q:[N("Amis aux numéros 1, 2, 4, 8, 10. Quel est le total des distances si le rendez-vous est au 5 ?",dist4(5),0,"pas","4 + 3 + 1 + 3 + 5 = 16."),
N("Pour ces cinq amis, quel numéro donne le total le plus petit ?",4,0,"","C'est la médiane, l'ami du milieu : le numéro 4, avec un total de 15."),
M("L'ami du 10 déménage au 30. Où est maintenant le meilleur point ?",["Toujours au 4","Au 9, la nouvelle moyenne","Au 30","Au 15"],"L'ordre des amis n'a pas changé : celui du milieu habite toujours au 4. La médiane résiste aux valeurs extrêmes, pas la moyenne."),
N("Trois amis habitent aux numéros 2, 5 et 20. Quel est le meilleur numéro ?",5,0,"","L'ami du milieu habite au 5."),
N("Quel est alors le total des distances ?",3+0+15,0,"pas","3 + 0 + 15 = 18."),
M("Quatre amis habitent aux numéros 1, 3, 7 et 10. Quels points donnent le plus petit total ?",["Tous les points entre 3 et 7","Uniquement le numéro 5","Uniquement les numéros 1 et 10","Uniquement le numéro 3"],"Entre 3 et 7, chaque pas rapproche deux amis et en éloigne deux : le total ne bouge pas."),
N("Pour ces quatre amis, quelle est la valeur minimale du total ?",9+4,0,"pas","Les amis 1 et 10 sont séparés de 9, les amis 3 et 7 de 4. Total : 9 + 4 = 13."),
N("Quel x minimise (x−1)² + (x−2)² + (x−4)² + (x−8)² + (x−10)² ?",5,0,"","La somme des carrés est minimale à la moyenne : 25 / 5 = 5."),
M("Que garantit la convexité stricte ?",["Qu'il y a au plus un minimum","Que le minimum vaut zéro","Que la fonction est toujours positive","Qu'il y a au moins deux minimums"],"Elle interdit deux minimums différents. Elle ne garantit pas l'existence : eˣ n'atteint jamais 0."),
M("Laquelle de ces fonctions est strictement convexe sur tous les réels ?",["x² + 1","|x|","x³","−x²"],"x² + 1 est un bol arrondi. |x| a des côtés droits, x³ change de courbure, −x² est un bol renversé.")],
py:{t:"moyenne contre médiane",i:"Calcule le total des distances pour chaque numéro de la rue, puis affiche tous les numéros à égalité.",
c:`def total(rdv, amis):
    return sum(abs(rdv - a) for a in amis)  #@ additionne les distances entre rdv et chaque ami

def meilleurs(amis):
    totaux = {rdv: total(rdv, amis) for rdv in range(min(amis), max(amis) + 1)}
    mini = min(totaux.values())  #@ trouve le plus petit total
    return mini, [rdv for rdv in totaux if totaux[rdv] == mini]

for amis in ([1, 2, 4, 8, 10], [1, 2, 4, 8, 30], [1, 3, 7, 10]):
    mini, points = meilleurs(amis)
    print("amis", amis, "-> total", mini, "aux numéros", points)
    print("   moyenne :", sum(amis) / len(amis))`,
o:"entre les deux premières listes, la moyenne passe de 5 à 9, mais le meilleur point ne bouge pas. Remplace abs(rdv - a) par (rdv - a) ** 2 : que devient la réponse ?"}});

{
const four5=t=>40+58*Math.exp(-(((t-63)/30)**2)),FB=[1,1,2,3,5,8,13,21,34,55,89,144],et5=(()=>{let a=0,k=11;const vu=[],E=[],m=x=>{if(x>=1&&x<=100&&!vu.includes(x))vu.push(x);return x<1||x>100?-x:four5(x)};while(k>2){const x=a+FB[k-2],y=a+FB[k-1],u=m(x),v=m(y);E.push({a,b:a+FB[k],vu:[...vu]});if(!(u>v))a=x;k--}E.push({a,b:a+FB[k],vu:[...vu]});return E})(),b5=(vu,a,b,best)=>seq(100,i=>{const n=i+1,x=20+i*3.2,on=n>a&&n<b;return Re(x,40,2.6,240,on?'y':'l','n',0)})+vu.map(n=>Re(20+(n-1)*3.2-1,280-four5(n)*2.3,5,four5(n)*2.3,n===best?'r':'k','n',0)).join('')+Li(20,281,340,281);
D(5,{t:"Trouver le meilleur réglage avec le moins d'essais",a:"Un four a 100 températures possibles, et chaque essai coûte un gâteau. Comment trouver la meilleure avec seulement 10 gâteaux ?",
g:{k:'min',r:"la meilleure température parmi 100",b:"le moins de gâteaux d'essai",e:[["Départ : tout essayer",100,"Sûr, mais ruineux."],["De 10 en 10, puis de 1 en 1",28,"10 essais larges, puis 18 autour du meilleur : la méthode du jour 2."],["Regarder la pente au milieu",14,"Deux essais voisins disent de quel côté ça monte. On garde la bonne moitié, 7 fois."],["Réglage idéal : la méthode de Fibonacci",10,"Chaque essai sert deux fois."]],l:["Limite prouvée",10,"Avec 9 essais, on ne peut départager que 88 températures."],f:"De 100 à 10 gâteaux pour trouver la même température : 10 fois moins."},
v:2,
alt:"Des essais successifs éliminent des températures jusqu'à la meilleure",
an:{t:"Dix essais au lieu de cent",s:[
[7,"Essayer les 100 températures une par une : on trouve la meilleure, mais on gâche 99 gâteaux.",p=>{const k=Math.max(1,Math.floor(p*100)),v=Array.from({length:k},(_,i)=>i+1);return b5(v,0,101,p>.98?63:0)+Tx(180,322,k+' gâteau'+(k>1?'x':''),20)}],
[10,"Méthode de Fibonacci : on compare deux essais. Le meilleur sommet ne peut pas être au-delà du moins bon : cette partie (en gris) est éliminée.",p=>{const i=Math.min(et5.length-1,Math.floor(p*(et5.length+.6))),e=et5[i],b=e.vu.reduce((x,y)=>four5(y)>four5(x)?y:x);return b5(e.vu,e.a,e.b,b)+Tx(180,322,e.vu.length+' gâteaux',20,'r')}],
[7,"Pourquoi si peu ? L'un des deux essais reste bien placé pour l'étape suivante. À chaque étape, un seul gâteau nouveau suffit.",p=>{const k=ez(p,.25,.55),q=ez(p,.6,.85);return Li(30,110,330,110,'k',6)+Ci(145,110,11,'k')+Ci(215,110,11,'r')+Tx(145,86,'essai 1',15)+Tx(215,86,'essai 2',15,'r')+Op(k,Li(30,110,145,110,'l',9)+Li(145,220,330,220,'k',6)+Ci(215,220,11,'r')+Tx(215,196,'déjà fait',15,'r')+Li(215,124,215,204,'r',2,'4 6'))+Op(q,Ci(260,220,11,'y','k',3)+Tx(268,250,'seul nouvel essai',15))+Tx(180,310,'un essai sert deux fois',17)}],
[9,"Et si l'on connaît la formule, zéro gâteau : au sommet, la pente est nulle. On cherche l'endroit où la règle devient horizontale.",p=>{const h=t=>20*t-5*t*t,X=t=>40+t*70,Y=v=>300-v*12,t=.3+3.4*p,m=20-10*t,k=.55/Math.hypot(1,m*12/70);return Li(40,300,335,300)+Li(40,300,40,40)+Cb(h,0,4,X,Y,'k',4)+Li(X(t)-k*130,Y(h(t))+k*130*m*12/70,X(t)+k*130,Y(h(t))-k*130*m*12/70,'r',5)+Ci(X(t),Y(h(t)),8,'k')+Tx(180,230,'pente : '+fr(m,0),19,Math.abs(m)<1?'r':'k')}]]},
c:[["Le geste qui fait gagner","<p>La qualité du gâteau monte avec la température, puis redescend : il y a un seul sommet. Alors chaque <b>comparaison</b> élimine des températures. Si le gâteau du réglage 55 est meilleur que celui du réglage 89, le sommet n'est pas au-delà de 89.</p><p>Le secret : placer les essais pour que l'un des deux serve encore à l'étape suivante. Les bons écarts sont les nombres de <b>Fibonacci</b> : 1, 2, 3, 5, 8, 13, 21, 34, 55, 89…</p>"],
["Au sommet, la pente est nulle","<p>Une autre façon de gagner : regarder la pente. Avant le sommet, ça monte. Après, ça descend. Au sommet, c'est plat. Deux essais voisins suffisent pour savoir de quel côté aller.</p><p>Et comme c'est presque plat autour du sommet, une petite erreur de réglage coûte très peu. Inutile de payer dix essais de plus pour un gain invisible.</p>"],
["La condition à vérifier","<p>Tout repose sur une seule bosse. S'il y en a plusieurs, il faut d'abord des sondages, comme au jour 3.</p><p><b>Bilan du module 1 :</b> je nomme la ressource, le but et le réglage ; je pars d'un premier résultat ; je l'améliore ; je m'arrête quand j'ai atteint la limite.</p>"]],
l:["avec une formule, zéro essai","<p>Si f est connue, la dérivée donne le sommet par un seul calcul. Pour une balle de hauteur h(t) = 20t − 5t² :</p><p class='eq'>h'(t) = 20 − 10t = 0, donc t = 2 et h(2) = 20</p><p>h' est positive avant 2 et négative après : c'est bien un maximum.</p><p>Exemple de minimum : f(x) = x + 16/x pour x > 0. La dérivée 1 − 16/x² s'annule en x = 4. Le minimum vaut 8.</p><p><b>Sans formule</b>, on compte les essais. Avec n essais, on peut départager au plus F(n+2) − 1 valeurs, où F est la suite de Fibonacci (1, 1, 2, 3, 5…). Pour n = 9 : 89 − 1 = 88. Pour n = 10 : 144 − 1 = 143, donc 100 valeurs passent. Jack Kiefer a prouvé en 1953 qu'aucune méthode ne fait mieux dans le pire des cas.</p>"],
r:["S'il n'y a qu'une bosse, chaque comparaison élimine une partie des réglages.","Bien placé, un essai sert deux fois : 10 essais suffisent pour 100 réglages.","Au sommet d'une courbe lisse, la pente est nulle."],
m:"Trouve le meilleur réglage de quelque chose (volume, dose de sirop, luminosité) avec 5 essais au maximum. Note chaque essai et ce qu'il élimine.",
q:[M("Pourquoi une comparaison permet-elle d'éliminer des températures ?",["Parce qu'il n'y a qu'une seule bosse","Parce que les gâteaux sont identiques","Parce que le four est très précis","Parce qu'on connaît déjà la réponse"],"Le sommet ne peut pas se trouver au-delà du moins bon des deux essais."),
N("Tu passes de 100 gâteaux à 10. Combien de gâteaux économises-tu ?",90,0,"gâteaux","100 − 10 = 90 gâteaux."),
N("La méthode « de 10 en 10 » demande 10 essais, puis 18 autour du meilleur. Combien en tout ?",28,0,"essais","10 + 18 = 28 essais."),
N("Suite de Fibonacci : 13, 21, 34, 55… Quel est le nombre suivant ?",89,0,"","34 + 55 = 89."),
M("Que vaut la pente exactement au sommet d'une courbe lisse ?",["Zéro","Sa valeur maximale","Un nombre négatif","On ne peut pas savoir"],"Avant, ça monte ; après, ça descend ; au sommet, c'est plat."),
N("Révision : avec une ficelle de 32 cm, quelle est la plus grande surface d'un rectangle ?",64,0,"cm²","Le carré : 32 ÷ 4 = 8 cm de côté, soit 8 × 8 = 64 cm²."),
N("h(t) = 30t − 5t². À quel instant la dérivée h'(t) = 30 − 10t s'annule-t-elle ?",3,0,"s","30 − 10t = 0 donne t = 3 s."),
N("Quelle est alors la hauteur maximale ?",90-45,0,"m","h(3) = 90 − 45 = 45 m."),
N("Avec 9 essais, combien de valeurs peut-on départager au plus ? Calcule 89 − 1.",88,0,"","F(11) − 1 = 89 − 1 = 88. C'est moins que 100 : il faut 10 essais."),
N("Quel est le minimum de f(x) = x + 16/x pour x > 0 ?",4+4,0,"","f'(x) = 1 − 16/x² s'annule en x = 4. f(4) = 4 + 4 = 8.")],
py:{t:"dix essais pour cent réglages",i:"Chaque appel à gateau() coûte un essai. Complète la méthode de Fibonacci et vérifie le nombre d'essais.",
c:`from math import exp

MEILLEUR = 63            # caché : à changer pour tester
essais = {}

def gateau(t):
    if t < 1 or t > 100:
        return -t                    # hors du four : jamais bon, et gratuit
    if t not in essais:
        essais[t] = 40 + 58 * exp(-((t - MEILLEUR) / 30) ** 2)
    return essais[t]

fib = [1, 1]
while fib[-1] < 101:
    fib.append(fib[-1] + fib[-2])  #@ ajoute la somme des deux derniers nombres

a, k = 0, len(fib) - 1
while k > 2:
    x, y = a + fib[k - 2], a + fib[k - 1]
    if gateau(x) > gateau(y):  #@ le premier essai est-il meilleur que le second ?
        k -= 1                       # le sommet est avant y
    else:
        a = x                        # le sommet est après x
        k -= 1
    print("entre", max(1, a + 1), "et", min(100, a + fib[k] - 1), "après", len(essais), "essais")

gagnant = max(essais, key=essais.get)  #@ le réglage qui a la meilleure note
print("Meilleur réglage :", gagnant, "trouvé en", len(essais), "essais")`,
o:"change MEILLEUR (1, 50, 88, 100). Le nombre d'essais ne dépasse jamais 10. Que se passe-t-il si tu cherches parmi 1 000 réglages ?"}})}
