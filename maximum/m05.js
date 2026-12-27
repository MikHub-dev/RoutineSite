/* Module 5 : l'énergie */
D(21,{t:"Tirer le plus de travail de la même chaleur",a:"Tu disposes de 1 000 joules de chaleur, pas un de plus. Combien de travail peux-tu en obtenir ? Tout dépend d'un seul réglage : la température.",
g:{r:"1 000 J de chaleur",b:"le plus de travail possible",u:"J",e:[["Départ : eau bouillante, 100 °C",214,"Trop peu d'écart avec les 20 °C du dehors."],["Vapeur sous pression, 300 °C",489,"Même chaleur, plus du double de travail."],["Vapeur très chaude, 600 °C",664,"C'est le niveau des meilleures centrales à vapeur."],["Réglage idéal : 1 000 °C",770,"Avec des alliages spéciaux, comme dans une turbine à gaz."]],l:["Limite absolue",1000,"Il faudrait un dehors à −273 °C : impossible."],f:"De 214 à 770 J avec la même chaleur : 3,6 fois plus (moteurs parfaits)."},
v:2,
lab:{x:['Température chaude','°C',50,1000,10,100],
y:['Travail obtenu','J',0],
f:t=>1000*(1-293/(t+273)),
yr:[0,1000],
m:t=>t===1000?"Le maximum ici : 770 J. Plus haut, le métal ne tient plus.":t<150?"Peu d'écart avec les 20 °C du dehors : presque toute la chaleur est perdue.":t<600?"Tu gagnes à chaque degré. Continue de chauffer.":"Très bon, mais les métaux ordinaires commencent à souffrir.",
d:t=>{const e=1-293/(t+273),w=e*110;return Re(110,14,140,54,'r','k',3,8)+Tx(180,47,fr(t)+' °C',20,'b')+Ci(180,165,46,'y','k',4)+Tx(180,171,'moteur',16,'o')+Re(110,272,140,54,'u','k',3,8)+Tx(180,305,'20 °C',20,'b')+Pa('M180 72V116','n','r',44)+Pa(`M236 165H300`,'n','v',Math.max(2,44*e))+Pa(`M318 165l-20 ${-10-22*e}v${20+44*e}Z`,'v')+Pa('M180 214V268','n','u',Math.max(2,44*(1-e)))+Tx(292,120,'travail',16,'v')+Tx(292,218,fr(100*e,0)+' %',22,'v')+Tx(96,245,'perdu : '+fr(100-100*e,0)+' %',16,'k')}},
c:[["Le geste qui fait gagner","<p>La chaleur va toute seule du chaud vers le froid. Un moteur se place sur son passage et en détourne une partie. Plus l'<b>écart</b> de température est grand, plus il peut en détourner.</p><p>Le geste n'est donc pas de brûler plus, mais de fournir la même chaleur à une température plus haute. De 100 °C à 1 000 °C, on obtient 3,6 fois plus de travail.</p>"],
["Un deuxième gain : la chaîne","<p>La chaleur rejetée par une turbine à gaz est encore très chaude. On la fait passer dans une seconde turbine, à vapeur. Ces centrales à <b>cycle combiné</b> transforment plus de 60 % de la chaleur en électricité, contre 33 % environ pour une centrale nucléaire.</p><p>Un troisième gain : utiliser la chaleur finale pour chauffer des immeubles. On ne jette presque plus rien.</p>"],
["Un plafond, pas un record à battre","<p>Sadi Carnot l'a montré en 1824 : à températures données, aucun moteur ne peut dépasser une certaine part. Ce plafond ne dépend ni de la marque, ni du carburant.</p><p>Pour savoir s'il reste quelque chose à gagner, compare une machine à <b>son plafond</b>, pas à 100 %.</p>"]],
l:["le théorème de Carnot","<p>Les températures se mesurent en kelvins : T(K) = T(°C) + 273.</p><p class='eq'>η max = 1 − T froide / T chaude</p><p>D'où vient cette formule ? L'entropie, qui mesure le désordre, ne peut pas diminuer au total. Le moteur reçoit Qc/Tc et doit rejeter au moins autant : Qf/Tf ≥ Qc/Tc. Comme le travail vaut W = Qc − Qf, on trouve W/Qc ≤ 1 − Tf/Tc.</p><p>L'égalité exige un moteur <b>réversible</b>, donc infiniment lent : il aurait le meilleur rendement et une puissance nulle. C'est un vrai dilemme, que tu retrouveras au jour 24.</p><p>Un rendement de 100 % demanderait une source froide à 0 K, soit −273 °C, impossible à atteindre.</p>"],
r:["Rendement = énergie utile ÷ énergie fournie.","Le plafond de Carnot ne dépend que des deux températures, en kelvins.","Je compare une machine à sa limite théorique, pas à 100 %."],
m:"Cherche l'étiquette énergie d'un appareil chez toi. Où part l'énergie qui ne sert pas ? Touche le chargeur d'un téléphone en charge.",
q:[N("Un moteur reçoit 100 J de chaleur et fournit 35 J de travail. Quel est son rendement ?",35,0,"%","35 ÷ 100 = 35 %."),
N("Combien de joules sont rejetés sous forme de chaleur ?",65,0,"J","100 − 35 = 65 J. L'énergie ne disparaît pas."),
M("De quoi dépend le plafond de Carnot ?",["Des deux températures seulement","De la marque du moteur","Du carburant utilisé","De la taille du moteur"],"Aucune invention ne peut le dépasser à températures données."),
M("Comment augmenter le plafond du rendement ?",["Augmenter l'écart entre le chaud et le froid","Construire un moteur plus grand","Réduire l'écart entre le chaud et le froid","Utiliser davantage de carburant"],"Source plus chaude ou milieu plus froid."),
N("Un moteur de rendement 25 % reçoit 400 J. Quel travail fournit-il ?",100,0,"J","400 × 0,25 = 100 J."),
M("Que mesure le mieux la qualité d'un moteur ?",["Son rendement comparé à son plafond","Son rendement comparé à 100 %","La chaleur qu'il rejette au total","La température de son carburant"],"30 % est médiocre si le plafond est 70 %, excellent si le plafond est 33 %."),
N("Combien font 20 °C en kelvins ?",293,.5,"K","20 + 273 = 293 K."),
N("Source chaude à 586 K, source froide à 293 K. Quel est le rendement maximal ?",50,0,"%","1 − 293/586 = 0,5, soit 50 %."),
N("Source chaude à 500 °C, froide à 20 °C. Quel est le rendement maximal, au dixième ?",100*(1-293/773),.2,"%","1 − 293/773 ≈ 0,621, soit 62,1 %."),
N("Un moteur atteint 30 % alors que son plafond est 50 %. Quelle fraction de sa limite atteint-il ?",60,0,"%","30 ÷ 50 = 0,6, soit 60 %.")],
py:{t:"mesurer l'écart à la limite",i:"Compare plusieurs machines à leur plafond de Carnot. Les valeurs sont des ordres de grandeur.",
c:`def carnot(chaud_c, froid_c=20):
    chaud, froid = chaud_c + 273, froid_c + 273
    return 1 - froid / chaud  #@ formule de Carnot, avec les kelvins

machines = [            # nom, température chaude (°C), rendement réel
    ("Géothermie", 150, 0.12),
    ("Centrale nucléaire", 325, 0.33),
    ("Centrale à charbon moderne", 600, 0.45),
    ("Turbine gaz + vapeur", 1500, 0.61),
]
for nom, chaud, reel in machines:
    limite = carnot(chaud)
    part = reel / limite  #@ fraction de la limite atteinte
    print(nom, ": plafond", round(100 * limite), "%, réel", round(100 * reel),
          "%, soit", round(100 * part), "% de la limite")`,
o:"la machine qui a le meilleur rendement n'est pas forcément très loin devant quand on la compare à sa limite. Laquelle progresserait le plus ?"}});

{const f0=60/(2*Math.PI*Math.sqrt(2.5/9.81)),amp=f=>{const r=f/f0;return 1/Math.sqrt((1-r*r)**2+(r/8)**2)};
const bal=(a,x0=180,ex='')=>{const L=190,x=x0+L*Math.sin(a),y=40+L*Math.cos(a);return Pa('M70 330L110 34H250L290 330','n','k',7)+Li(x0-10,38,x-10,y,'g',3)+Li(x0+10,38,x+10,y,'g',3)+`<g transform="rotate(${fx(-a*57.3)} ${fx(x)} ${fx(y)})">`+Re(x-24,y,48,9,'r','k',2,3)+Ci(x,y-48,11,'k')+Li(x,y-36,x,y-6,'k',9)+Li(x,y-6,x+20,y-4,'k',7)+Li(x+20,y-4,x+24,y+20,'k',7)+'</g>'+ex};
D(22,{t:"La balançoire : pousser au bon moment",a:"Une petite poussée bien rythmée envoie la balançoire très haut. La même poussée au mauvais rythme ne donne rien.",
g:{r:"la même petite poussée",b:"la plus grande amplitude",u:"×",e:[["Départ : 10 poussées par minute",1.4,"Presque rien de plus qu'une poussée isolée."],["13 par minute",1.9,"Un peu mieux."],["17 par minute",4.5,"On approche du rythme naturel."],["Réglage idéal : 19 par minute",7.9,"Chaque poussée s'ajoute aux autres."]],l:["Limite fixée par les frottements",8,"Le facteur de qualité de la balançoire."],f:"Huit fois plus haut, sans pousser plus fort : seulement au bon moment."},
lab:{x:['Rythme des poussées','par minute',10,30,.5,13],y:['Amplitude','fois une poussée'],f:amp,yr:[0,10],fx:v=>fr(v)+' / min',fy:y=>'× '+fr(y,1),
m:f=>Math.abs(f-19)<.3?"Résonance ! Chaque poussée arrive au bon moment et s'ajoute aux précédentes.":f<19?"Trop lent : tu ne pousses pas en même temps qu'elle.":"Trop rapide : tu la freines une fois sur deux.",
d:f=>{const a=amp(f)/8*.8;return Op(.25,bal(-a))+bal(a)+Pa(`M${180-190*Math.sin(a)} ${40+190*Math.cos(a)}A190 190 0 0 0 ${180+190*Math.sin(a)} ${40+190*Math.cos(a)}`,'n','r',3,'5 6')}},
an:{t:"Pourquoi le rythme compte",s:[
[8,"Mauvais rythme : la poussée arrive parfois quand la balançoire revient. Elle la freine.",p=>{const t=p*8,a=.18*Math.sin(t*2)*Math.cos(t*.35)+.05;const k=(t*.62)%1<.18;return bal(a,180,k?Fl(8,215,64,215,'r',9)+Tx(38,196,'pousse',15,'r'):'')}],
[10,"Bon rythme : chaque poussée arrive quand elle repart vers l'avant. Les petits gains s'additionnent.",p=>{const t=p*10,A=mx(.08,.75,1-Math.exp(-t/4.5)),w=2,a=-A*Math.cos(t*w);const ph=(t*w/(2*Math.PI))%1;return bal(a,180,ph<.16?Fl(20,215-A*60,76,215-A*60,'r',9)+Tx(48,192-A*60,'pousse',15,'r'):'')+Tx(180,332,'amplitude : '+fr(A*57,0)+'°',17)}],
[7,"L'amplitude finit par se stabiliser : à chaque tour, les frottements reprennent autant d'énergie que la poussée en donne.",p=>{const a=-.62*Math.cos(p*14);const e=.5+.5*Math.sin(p*14);return bal(a)+Re(20,20,18,120,'b','k',2)+Re(20,20,18,120,'v')+Re(322,20,18,120,'r')+Tx(30,160,'reçu',14)+Tx(326,160,'perdu',14)}]]},
c:[["Un rythme à elle","<p>Une balançoire de 2,50 m fait toujours un aller-retour en 3,2 secondes environ, que l'enfant soit léger ou lourd. C'est son rythme <b>naturel</b> : 19 allers-retours par minute.</p><p>Si tu pousses à ce rythme, chaque poussée s'ajoute aux précédentes. L'amplitude devient 8 fois plus grande qu'avec une poussée isolée. C'est la <b>résonance</b>.</p>"],
["La même ressource, bien placée","<p>Tu n'as pas poussé plus fort. Tu as poussé <b>au bon moment</b>. Le temps est ici le réglage le plus précieux.</p><p>Une radio fait la même chose : elle s'accorde sur le rythme d'une seule station et ignore toutes les autres. Un four à induction, un instrument à cordes et l'imagerie par résonance magnétique utilisent aussi ce principe.</p>"],
["Quand il faut l'éviter","<p>La résonance peut casser. Un verre peut éclater si une voix très forte chante exactement sa note. Les soldats cessent de marcher au pas sur un pont. Les architectes calculent les immeubles pour que leur rythme naturel soit loin de celui des séismes : là, on cherche l'amplitude <b>minimale</b>.</p>"]],
l:["période propre et facteur de qualité","<p>Pour de petites oscillations, la période d'un pendule de longueur L est :</p><p class='eq'>T = 2π√(L/g)</p><p>Avec L = 2,5 m : T ≈ 3,17 s, soit 18,9 oscillations par minute. La masse n'y apparaît pas.</p><p>Pour un ressort : f = (1/2π)√(k/m).</p><p>Si on force l'oscillateur à la fréquence f, avec r = f/f₀, l'amplitude est multipliée par :</p><p class='eq'>1 / √((1 − r²)² + (r/Q)²)</p><p>Q est le <b>facteur de qualité</b>. Il vaut 8 dans notre schéma, environ 100 000 pour un quartz de montre. Plus Q est grand, plus le pic est haut, mais aussi étroit : l'optimum devient fragile, il faut un réglage très précis.</p>"],
r:["Tout objet qui oscille a un rythme naturel.","À la résonance, de petites poussées bien placées s'additionnent.","Plus le pic est haut, plus il est étroit : le réglage doit être précis."],
m:"Attache un petit objet à une ficelle et fais-le osciller en bougeant à peine la main. Trouve le rythme qui donne le plus grand mouvement, puis raccourcis la ficelle.",
q:[M("Quand faut-il pousser une balançoire ?",["Quand elle repart dans le sens de la poussée","Quand elle revient vers toi à toute vitesse","À n'importe quel moment, mais très fort","Uniquement quand elle est immobile"],"La poussée ajoute de l'énergie seulement si elle va dans le sens du mouvement."),
N("Une balançoire fait un aller-retour en 3 s. Combien de poussées par minute faut-il ?",20,0,"","60 ÷ 3 = 20 poussées par minute."),
M("Que devient le rythme si on allonge les cordes ?",["Il ralentit","Il accélère","Il ne change pas","Il s'arrête"],"Plus la corde est longue, plus l'aller-retour dure longtemps."),
M("Pourquoi les soldats rompent-ils le pas sur un pont ?",["Pour éviter la résonance","Pour marcher plus vite","Pour faire moins de bruit","Pour peser moins lourd"],"Des pas réguliers au rythme naturel du pont pourraient le faire osciller dangereusement."),
M("Qu'est-ce qui empêche l'amplitude de grandir sans fin ?",["Les frottements","La gravité seule","La couleur de la corde","Le poids de la personne qui pousse"],"Quand les pertes égalent l'énergie reçue, l'amplitude se stabilise."),
M("Comment une radio choisit-elle une station ?",["Elle s'accorde sur la fréquence de cette station","Elle éteint les autres stations","Elle se rapproche de l'antenne","Elle reçoit la station la plus chère"],"Son circuit résonne à une seule fréquence."),
N("Quelle est la période d'un pendule de 1 m, au dixième ? (g = 9,81)",2*Math.PI*Math.sqrt(1/9.81),.03,"s","2π × √(1/9,81) ≈ 2,0 s (plus précisément 2,006 s)."),
N("On multiplie la longueur d'un pendule par 4. Par combien sa période est-elle multipliée ?",2,0,"","La période varie comme la racine carrée de la longueur : √4 = 2."),
N("Un ressort a k = 400 N/m et porte 1 kg. Quelle est sa fréquence propre, au centième ?",20/(2*Math.PI),.02,"Hz","(1/2π) × √400 = 20 / 6,283 ≈ 3,18 Hz."),
M("Un facteur de qualité Q très élevé donne…",["un pic haut et étroit","un pic bas et large","aucune résonance","un pic haut et large"],"Peu de pertes : grande amplification, mais seulement tout près de la bonne fréquence.")],
py:{t:"simuler la balançoire",i:"Le programme avance par petits pas de temps. Complète la mise à jour de la vitesse et de l'angle, puis cherche le meilleur rythme.",
c:`from math import sin, pi

g, L, frottement = 9.81, 2.5, 0.25

def amplitude(poussees_par_minute):
    angle, vitesse, dt, maxi = 0.0, 0.0, 0.01, 0.0
    omega = 2 * pi * poussees_par_minute / 60
    for i in range(12000):
        t = i * dt
        acceleration = -g / L * angle - frottement * vitesse + 0.05 * sin(omega * t)
        vitesse = vitesse + acceleration * dt  #@ nouvelle vitesse
        angle = angle + vitesse * dt  #@ nouvel angle
        if t > 80:
            maxi = max(maxi, abs(angle))
    return maxi

for rythme in range(12, 29):
    a = amplitude(rythme)
    print(rythme, "par minute", "#" * round(a * 400))`,
o:"le pic est à 19 par minute. Divise le frottement par 2, puis multiplie-le par 3 : que deviennent la hauteur et la largeur du pic ?"}})}

{const eol=(x,y,t,e=1)=>Pa(`M${x-6} 320L${x-3} ${y}H${x+3}L${x+6} 320Z`,'b','k',3)+[0,1,2].map(i=>{const a=t+i*2*Math.PI/3,c=Math.cos(a)*e,s=Math.sin(a);return Pa(`M${x} ${y}L${fx(x+82*c-9*s*e)} ${fx(y+82*s+9*Math.cos(a))}L${fx(x+95*c)} ${fx(y+95*s)}Z`,'b','k',3)}).join('')+Ci(x,y,8,'r','k',3);
const vent=(p,va,vb,xm=180)=>seq(7,j=>{let g='';const y=62+j*30;for(let i=0;i<5;i++){let x=((i/5+p*.9*va+j*.13)%1)*(xm);g+=Li(x,y,x+20*va+4,y,'u',4)}for(let i=0;i<5;i++){let x=xm+((i/5+p*.9*vb+j*.13)%1)*(360-xm);if(vb>.02)g+=Li(x,y+(y-140)*.22*(x-xm)/180,x+20*vb+2,y+(y-140)*.22*(x-xm)/180,'u',4)}return g});
D(23,{t:"L'éolienne : ne surtout pas arrêter le vent",a:"Pour prendre toute l'énergie du vent, il faudrait l'arrêter. Mais si l'air s'arrête, il bouche le passage au suivant. Alors, combien peut-on prendre ?",
g:{r:"1 000 W de vent",b:"le plus de puissance",u:"W",e:[["Départ : un mur",0,"Le vent est arrêté, il ne donne plus rien."],["Éolienne qui freine trop peu",147,"Le vent sort à 92 % de sa vitesse."],["Bonne éolienne réelle",450,"Avec les pertes des pales et des machines."],["Réglage idéal : sortie au tiers",593,"Pales parfaites."]],l:["Limite de Betz",593,"16/27 de l'énergie du vent."],f:"De 0 à 593 W avec le même vent. Une vraie éolienne atteint déjà les trois quarts de la limite."},alt:"Le vent traverse une éolienne et ressort ralenti",
an:{t:"Freiner le vent, mais pas trop",s:[
[7,"Une éolienne qui ne freine presque pas le vent : il passe, et on ne récupère presque rien.",p=>vent(p*2,1,.92)+eol(180,150,p*4,.35)+Tx(180,30,'vent à la sortie : 92 %',17)],
[7,"Un mur arrête tout : l'air s'accumule devant, le vent le contourne. Énergie récupérée : zéro.",p=>seq(7,j=>{let g='';for(let i=0;i<4;i++){const u=(i/4+p*1.4+j*.13)%1,y0=48+j*32,s=j<3.5?-1:1;const x=u*360,k=ez(u,.25,.5);g+=Li(x,mx(y0,j<3.5?20+j*6:255+j*6,k),x+16,mx(y0,j<3.5?20+j*6:255+j*6,ez(u+.04,.25,.5)),'u',4)}return g})+Re(168,52,24,268,'r','k',4)],
[8,"Le meilleur compromis : laisser repartir le vent au tiers de sa vitesse. On récupère alors 59 % de son énergie, le maximum possible.",p=>vent(p*2,1,.34)+eol(180,150,p*11,.35)+Tx(180,30,'vent à la sortie : 33 %',17)],
[9,"La courbe le montre : le sommet est à 1/3, et vaut 59,3 %. Aucune éolienne à l'air libre ne peut le dépasser.",p=>{const X=v=>50+v*280,Y=v=>280-v*350,cp=a=>.5*(1+a)*(1-a*a)*100/100,a=mx(1,0,ez(p,.05,.55)),b=p>.6?mx(0,1/3,ez(p,.6,.85)):a;return Li(50,280,340,280)+Li(50,280,50,40)+Cb(cp,p>.55?0:a,1,X,Y,'k',4)+Li(X(1/3),Y(cp(1/3)),X(1/3),280,'r',2,'5 6')+Ci(X(b),Y(cp(b)),10,'r')+Tx(200,322,'vitesse de sortie ÷ vitesse d\u2019entrée',15)+Tx(58,34,'énergie captée',15,'k','start')+Tx(X(1/3),Y(.645),'59,3 %',17,'r')+Tx(X(1/3),299,'1/3',15)}]]},
c:[["Prendre sans bloquer","<p>L'énergie du vent est dans son mouvement. Le freiner, c'est lui en prendre. Mais l'air doit <b>repartir</b> pour laisser la place à celui qui arrive. Trop de freinage, et le vent contourne l'éolienne.</p><p>Le meilleur réglage : l'air ressort à <b>un tiers</b> de sa vitesse d'entrée. On récupère alors 59,3 % de l'énergie du vent qui passerait dans le disque des pales. C'est la limite de Betz, établie vers 1919.</p>"],
["Où est le vrai gain ?","<p>Les bonnes éoliennes atteignent 45 à 50 %. Elles sont donc déjà proches du plafond, et améliorer les pales ne rapportera plus beaucoup. En revanche :</p><ul><li>des pales <b>2 fois plus longues</b> balaient 4 fois plus de surface ;</li><li>un vent <b>2 fois plus rapide</b> porte 8 fois plus d'énergie.</li></ul><p>Voilà pourquoi on construit de très grandes éoliennes, là où il y a du vent. Quand tu es près d'une limite, cherche un autre réglage.</p>"],
["Et le record des 100 % ?","<p>Méfie-toi des annonces d'éoliennes miracles. Si un appareil prétend dépasser 59,3 % du vent qui traverse sa surface, il y a une erreur ou une surface mal comptée. Connaître les limites protège des arnaques.</p>"]],
l:["le calcul de Betz","<p>Soit v la vitesse d'entrée et av la vitesse de sortie (0 ≤ a ≤ 1). Au niveau des pales, l'air passe à la moyenne des deux : v(1 + a)/2. La masse d'air par seconde est ρS v(1 + a)/2, et chaque kilogramme perd l'énergie ½v²(1 − a²).</p><p>La puissance du vent dans le disque est ½ρSv³. La part captée est donc :</p><p class='eq'>C(a) = ½(1 + a)(1 − a²)</p><p>C'(a) = ½(1 − 2a − 3a²) = ½(1 + a)(1 − 3a). Sur [0 ; 1], elle s'annule en a = 1/3 : c'est le maximum.</p><p class='eq'>C(1/3) = ½ × 4/3 × 8/9 = 16/27 ≈ 59,3 %</p>"],
r:["Pour capter l'énergie du vent, il faut le freiner sans l'arrêter.","Limite de Betz : 16/27, soit 59,3 %, quand l'air ressort au tiers de sa vitesse.","Près d'une limite, mieux vaut changer de réglage : la taille ou l'emplacement."],
m:"Fabrique un moulinet en papier. Essaie des pales presque plates, puis très inclinées. Laquelle tourne le mieux devant un ventilateur ?",
q:[M("Pourquoi ne peut-on pas prendre toute l'énergie du vent ?",["L'air doit repartir pour laisser la place au suivant","Les pales sont toujours trop petites","Le vent est trop froid","L'air ne contient pas d'énergie"],"Arrêter complètement l'air boucherait le passage."),
N("Quel pourcentage maximal du vent une éolienne peut-elle capter ?",59.3,.4,"%","C'est la limite de Betz : 59,3 %."),
N("Le vent apporte 1 000 W dans le disque des pales. Quelle est la puissance maximale captée ?",592.6,4,"W","1 000 × 0,593 = 593 W."),
N("Le vent devient 2 fois plus rapide. Par combien sa puissance est-elle multipliée ?",8,0,"","Elle varie comme le cube de la vitesse : 2 × 2 × 2 = 8."),
N("Des pales 2 fois plus longues balaient une surface combien de fois plus grande ?",4,0,"","La surface d'un disque varie comme le carré du rayon : 2 × 2 = 4."),
M("Au meilleur réglage, à quelle vitesse l'air ressort-il ?",["Au tiers de sa vitesse d'entrée","À la moitié de sa vitesse d'entrée","À la même vitesse qu'à l'entrée","Il est complètement arrêté"],"Ni trop freiné, ni trop libre : un tiers."),
M("Quelle fonction donne la part captée selon a ?",["½(1 + a)(1 − a²)","½(1 − a)(1 + a²)","(1 + a)(1 − a)","½(1 − a)²"],"Le débit vaut (1 + a)/2, l'énergie perdue par l'air (1 − a²)."),
N("Calcule 16/27 en pourcentage, au dixième.",1600/27,.1,"%","16 / 27 ≈ 0,5926, soit 59,3 %."),
N("Puissance du vent : ½ρSv³ avec ρ = 1,2 kg/m³, S = 100 m², v = 10 m/s. Combien de watts ?",60000,0,"W","0,5 × 1,2 × 100 × 1 000 = 60 000 W, soit 60 kW."),
N("Une éolienne capte 45 % du vent. Quelle fraction de la limite de Betz atteint-elle ?",4500/59.26,.8,"%","45 ÷ 59,3 ≈ 0,759, soit environ 76 % de la limite.")],
py:{t:"retrouver 16/27",i:"Cherche le meilleur freinage, puis calcule la production selon le vent et la taille des pales.",
c:`from math import pi

def part_captee(a):
    return 0.5 * (1 + a) * (1 - a ** 2)  #@ formule de Betz : ½(1 + a)(1 − a²)

valeurs = [k / 10000 for k in range(10001)]
a = max(valeurs, key=part_captee)
print("Meilleure sortie :", a, "part captée :", round(part_captee(a), 5), "16/27 =", round(16 / 27, 5))

def puissance(vent, rayon, efficacite=0.45):
    surface = pi * rayon ** 2
    return efficacite * 0.5 * 1.2 * surface * vent ** 3  #@ efficacité × ½ × 1,2 × surface × vent au cube

for vent, rayon in [(6, 40), (12, 40), (6, 80)]:
    print("vent", vent, "m/s, pales", rayon, "m :", round(puissance(vent, rayon) / 1000), "kW")`,
o:"compare le gain obtenu en doublant le vent et en doublant les pales. Que rapporterait une efficacité de 0,50 au lieu de 0,45 ?"}})}

const Pp=R=>100*R/(R+2)**2;
D(24,{t:"Le plus puissant ou le plus économe ?",a:"Une pile alimente une lampe. Pour avoir le plus de lumière, il faut accepter d'en perdre la moitié. Pour ne rien gaspiller, il faut accepter peu de lumière.",
g:{r:"la même pile",b:"le plus de puissance dans la lampe",u:"W",e:[["Départ : lampe de 12 Ω",6.1,"Peu de pertes, mais presque pas de courant."],["Lampe de 0,5 Ω",8,"Gros courant, mais la pile garde presque tout pour elle."],["Lampe de 4 Ω",11.1,"On s'approche."],["Réglage idéal : 2 Ω",12.5,"Égale à la résistance interne."]],l:["Limite de cette pile",12.5,"E²/(4r)."],f:"De 6,1 à 12,5 W avec la même pile : deux fois plus de puissance."},
lab:{x:['Résistance de la lampe','Ω',.5,12,.5,.5],y:['Puissance utile','W'],f:Pp,o:R=>[['Rendement',fr(100*R/(R+2),0)+' %']],
m:R=>R==2?"Puissance maximale : 12,5 W. Mais seulement 50 % de rendement.":R<2?"La pile chauffe plus que la lampe n'éclaire.":R>7?"Très bon rendement, mais peu de puissance.":"La puissance baisse doucement, le rendement monte.",
d:R=>{const p=Pp(R)/12.5,pr=100*4/(R+2)**2/2/12.5;return Pa('M70 120V60H290V110M70 210V280H290V220','n','k',5)+Re(38,120,64,90,'y','k',4,8)+Re(56,108,28,12,'k')+Tx(70,172,'10 V',18,'o')+Op(Math.min(1,pr*.55),Ci(70,240,0)+[0,1,2].map(i=>Pa(`M${112+i*14} 200q-8 -14 0 -28t0 -28`,'n','r',5)).join(''))+Op(.6*p,Ci(290,165,40+29*p,'y'))+Ci(290,165,36+22*p,'y')+Ci(290,165,36,'b','k',4)+Pa('M264 191V170l10 -18l10 18l10 -18l10 18l10 -18V191','n','r',4)+Tx(180,316,'courant : '+fr(10/(R+2),1)+' A',18)}},
c:[["Une partie reste dans la pile","<p>Une pile a une petite résistance interne (ici 2 Ω). Le courant la chauffe : cette énergie est perdue. Le reste arrive à la lampe.</p><p>Lampe de faible résistance : gros courant, mais la pile garde presque tout. Lampe de grande résistance : presque rien n'est perdu, mais le courant est minuscule. La puissance utile est maximale quand les deux résistances sont <b>égales</b> : 12,5 W.</p>"],
["Deux « meilleurs » réglages","<p>À ce maximum, le rendement n'est que de 50 % : autant d'énergie chauffe la pile qu'il en éclaire. Si tu veux 80 % de rendement, il faut une lampe de 8 Ω, et la puissance descend à 8 W.</p><p>« Le maximum avec le minimum » cache donc deux questions : le plus de puissance <b>tout de suite</b>, ou le plus d'énergie utile <b>au total</b> ?</p>"],
["Qui choisit quoi ?","<ul><li>Une antenne de radio reçoit un signal minuscule : elle veut le maximum de puissance et accepte 50 % de pertes.</li><li>Un réseau électrique transporte des quantités énormes : il veut le rendement, et perd moins de 10 %.</li><li>Un sprinteur choisit la puissance, un marathonien le rendement.</li></ul>"]],
l:["l'adaptation d'impédance","<p>Avec une pile de tension E et de résistance interne r, le courant est I = E/(R + r). La puissance reçue par la charge R est :</p><p class='eq'>P(R) = R·E²/(R + r)²</p><p>P'(R) est du signe de r − R : la fonction croît jusqu'à R = r, puis décroît. Le maximum vaut E²/(4r).</p><p>Le rendement η = R/(R + r) est, lui, strictement croissant : il tend vers 1 quand R devient très grand, sans l'atteindre. À R = r, il vaut ½.</p><p>On retrouve l'idée du moteur de Carnot : rendement maximal et puissance maximale sont deux buts incompatibles.</p>"],
r:["Puissance maximale : la charge est égale à la résistance interne, avec 50 % de rendement.","Rendement maximal et puissance maximale ne se produisent pas au même réglage.","Avant d'optimiser, je précise si je veux « vite » ou « sans perte »."],
m:"Pense à trois activités (devoirs, sport, trajet). Dans chacune, préfères-tu la puissance ou le rendement ? Écris pourquoi.",
q:[N("La pile fait 10 V avec 2 Ω internes, la lampe 3 Ω. Quel est le courant ? (10 ÷ résistance totale)",2,0,"A","10 ÷ (3 + 2) = 2 A."),
N("Quelle puissance reçoit la lampe ? (R × I²)",12,0,"W","3 × 2² = 3 × 4 = 12 W."),
N("Quelle résistance de lampe donne la puissance maximale ?",2,0,"Ω","Il faut une lampe égale à la résistance interne : 2 Ω."),
N("À ce réglage, quel est le rendement ?",50,0,"%","2 ÷ (2 + 2) = 50 % : autant d'énergie perdue qu'utile."),
M("Une entreprise transporte de l'électricité sur 500 km. Que doit-elle surtout chercher ?",["Le meilleur rendement","La puissance maximale de la source","Le plus gros courant possible","La plus petite tension possible"],"Perdre 50 % serait un désastre. Elle utilise une haute tension pour réduire le courant et les pertes."),
N("Avec une lampe de 8 Ω, quel est le rendement ?",80,0,"%","8 ÷ (8 + 2) = 0,8, soit 80 %."),
M("Quelle est la puissance reçue par la charge R ?",["RE²/(R + r)²","E²/(R + r)","rE²/R²","E/(R + r)²"],"P = R·I² avec I = E/(R + r)."),
N("Calcule E²/(4r) pour E = 10 V et r = 2 Ω.",12.5,0,"W","100 / 8 = 12,5 W."),
N("Et pour E = 12 V et r = 0,5 Ω ?",72,0,"W","144 / 2 = 72 W."),
M("Quand R augmente sans fin, le rendement R/(R + r)…",["tend vers 100 % sans l'atteindre","atteint 100 % pour R = r","diminue vers 0 %","reste bloqué à 50 %"],"C'est une fonction croissante, de borne supérieure 1.")],
py:{t:"puissance contre rendement",i:"Trace les deux grandeurs en barres de texte, puis trouve la lampe la plus puissante qui respecte un rendement imposé.",
c:`E, r = 10, 2

def puissance(R):
    courant = E / (R + r)
    return R * courant ** 2  #@ puissance de la lampe : R fois le courant au carré

def rendement(R):
    return R / (R + r)  #@ part de l'énergie qui arrive à la lampe

for R in (0.5, 1, 2, 4, 8, 16):
    print("R =", R, " puissance", "#" * round(3 * puissance(R)), round(puissance(R), 1), "W, rendement", round(100 * rendement(R)), "%")

lampes = [k / 100 for k in range(1, 5000)]
permises = [R for R in lampes if rendement(R) >= 0.9]  #@ garde les lampes avec au moins 90 % de rendement
choix = max(permises, key=puissance)
print("Avec 90 % de rendement : R =", choix, "ohms, puissance", round(puissance(choix), 2), "W")`,
o:"exiger 90 % de rendement fait passer la puissance de 12,5 W à 4,5 W. Trace la liste des couples (rendement, puissance) : c'est une frontière de Pareto, comme au jour 39."}});

const e25=V=>V*V+.02*V*V/(V-.25)**2;
D(25,{t:"Calculer autant avec le moins d'énergie",a:"Une puce doit faire un milliard d'opérations. Le résultat sera toujours le même. Quelle tension électrique dépense le moins d'énergie ?",
g:{k:'min',r:"le même milliard d'opérations",b:"le moins d'énergie possible",u:"mJ",e:[["Départ : tension élevée, 1,2 V",1.47,"Rapide, mais très gourmand."],["Tension habituelle, 0,8 V",.68,"Déjà deux fois moins."],["Tension basse, 0,6 V",.42,"Le calcul est plus lent, mais bien plus économe."],["Réglage idéal : 0,42 V",.30,"En dessous, la puce devient si lente que ses fuites coûtent plus."]],l:["Limite de cette puce",.30,"Le minimum de la courbe."],f:"De 1,47 à 0,30 mJ pour le même calcul : presque 5 fois moins."},
v:2,
lab:{x:['Tension','V',.3,1.2,.02,1.2],y:['Énergie','mJ'],f:e25,yr:[0,1.5],
m:v=>Math.abs(v-.42)<.011?"Le minimum : 0,30 mJ. Presque 5 fois moins qu'à 1,2 V.":v>.42?"Chaque opération coûte cher : baisse la tension.":"Trop bas : la puce est si lente que le courant qui fuit domine.",
d:v=>{const a=v*v,b=e25(v)-a,s=170,t=v-.25;return Re(110,24,140,110,'g','k',4,8)+Tx(180,86,'puce',20,'b')+seq(5,i=>Li(128+i*26,8,128+i*26,22,'k',5)+Li(128+i*26,136,128+i*26,150,'k',5))+Tx(20,186,'calculer',16,'k','start')+Re(110,170,Math.min(240,a*s*.95),22,'y','k',2)+Tx(20,222,'fuites',16,'k','start')+Re(110,206,Math.min(240,b*s*.95),22,'u','k',2)+Tx(20,258,'total',16,'k','start')+Re(110,242,Math.min(240,(a+b)*s*.95),22,'r','k',2)+Tx(180,312,'durée du calcul : × '+fr((v/t**1.5)/(1.2/.95**1.5),1),17)}},
c:[["Le geste qui fait gagner","<p>L'énergie d'une opération varie comme le <b>carré</b> de la tension. Diviser la tension par 2 divise cette dépense par 4. Le résultat du calcul, lui, ne change pas.</p><p>Mais à basse tension, la puce ralentit. Et pendant qu'elle travaille, un petit courant fuit sans arrêt. Trop lente, elle perd par les fuites ce qu'elle gagne sur le calcul. Le minimum est entre les deux.</p>"],
["Ce que cela coûte","<p>Au réglage idéal, le calcul est plusieurs fois plus lent. C'est parfait pour une montre, un capteur ou un téléphone en veille, pas pour un jeu vidéo.</p><p>Ton téléphone change de tension sans arrêt : haute quand tu joues, basse quand il attend. Les chiffres du schéma viennent d'un modèle simplifié, mais ce creux existe dans les vraies puces.</p>"],
["Jusqu'où peut-on descendre ?","<p>Même la puce parfaite aurait un prix minimal. <b>Effacer</b> un bit dégage toujours un peu de chaleur : c'est le principe de Landauer (1961). Pour un milliard de bits, il est environ cent millions de fois plus petit que nos 0,30 mJ. Il reste une immense marge.</p>"],
["Bilan du module 5","<ul><li>Chaleur : le plus grand écart de température.</li><li>Balançoire : la poussée au bon moment.</li><li>Éolienne : laisser repartir le vent au tiers de sa vitesse.</li><li>Pile : une lampe égale à la résistance interne.</li><li>Puce : la tension juste suffisante.</li></ul>"]],
l:["un creux entre deux effets, et un plancher","<p>Modèle de l'énergie pour un travail donné (en unités pratiques) :</p><p class='eq'>E(V) = V² + 0,02·V²/(V − 0,25)²</p><p>Le premier terme est l'énergie de calcul, proportionnelle à CV². Le second est l'énergie de fuite : elle explose quand V s'approche du seuil (0,25 V), car la durée devient très longue. E'(V) s'annule vers 0,42 V.</p><p><b>Le plancher de Landauer.</b> Effacer un bit fait passer de 2 états possibles à 1. L'entropie perdue doit être rendue à l'environnement :</p><p class='eq'>Q ≥ k<sub>B</sub> T ln 2 ≈ 2,87 × 10⁻²¹ J à 300 K</p><p>k<sub>B</sub> ≈ 1,38 × 10⁻²³ J/K. Ce principe a été vérifié en 2012 dans une expérience menée à Lyon. Seul l'<b>effacement</b> a ce prix : un calcul réversible, qui n'oublie rien, pourrait en théorie descendre plus bas.</p>"],
r:["Baisser la tension réduit l'énergie comme son carré.","Trop lent coûte aussi : les fuites créent un creux.","Effacer un bit coûte au moins k_B T ln 2 : c'est le plancher physique."],
m:"Active le mode économie d'énergie de ton téléphone ou de ton ordinateur pendant une journée. Note ce que tu perds vraiment et la batterie que tu gagnes.",
q:[N("L'énergie de calcul varie comme le carré de la tension. Par combien est-elle divisée si la tension est divisée par 2 ?",4,0,"","2 × 2 = 4."),
M("Pourquoi ne pas baisser la tension jusqu'à presque zéro ?",["La puce devient trop lente et ses fuites dominent","Le résultat du calcul devient faux","La puce chauffe de plus en plus vite","L'écran deviendrait trop sombre"],"Un calcul très long laisse au courant de fuite le temps de tout gaspiller."),
N("On passe de 1,5 mJ à 0,3 mJ pour le même calcul. Par combien l'énergie est-elle divisée ?",5,0,"","1,5 ÷ 0,3 = 5."),
M("Pour quel appareil le réglage le plus économe convient-il le mieux ?",["Un capteur qui mesure la température chaque heure","Une console pendant un jeu très rapide","Un ordinateur qui monte un film en urgence","Un simulateur de vol en temps réel"],"Il n'est pas pressé : il peut être lent et durer des années sur une pile."),
N("Révision : un moteur de rendement 30 % reçoit 200 J de chaleur. Quel travail fournit-il ?",60,0,"J","200 × 0,30 = 60 J."),
N("Révision : le vent apporte 2 000 W à une éolienne. Quel est le maximum captable ?",2000*16/27,10,"W","2 000 × 0,593 ≈ 1 185 W."),
N("Calcule k_B T ln 2 à 300 K, en zJ, au centième. (k_B = 1,38 × 10⁻²³, ln 2 ≈ 0,693, 1 zJ = 10⁻²¹ J)",2.871,.02,"zJ","1,38 × 10⁻²³ × 300 × 0,693 ≈ 2,87 × 10⁻²¹ J = 2,87 zJ."),
N("Avec E(V) = V² + 0,02·V²/(V − 0,25)², calcule E(0,45), au centième.",e25(.45),.006,"mJ","0,2025 + 0,02 × 0,2025/0,04 = 0,2025 + 0,101 ≈ 0,30 mJ."),
M("Quel type de calcul échappe en théorie au plancher de Landauer ?",["Un calcul réversible, qui n'efface rien","Un calcul fait la nuit","Un calcul avec de petits nombres","Un calcul écrit sur papier"],"Sans perte d'information, pas de prix obligatoire."),
N("Une puce dépense 2,87 × 10⁻¹³ J par bit effacé. Combien de fois le plancher est-ce, en millions ?",100,1,"millions","10⁻¹³ / 10⁻²¹ = 10⁸, soit 100 millions de fois.")],
py:{t:"la tension la plus économe",i:"Trouve la tension qui dépense le moins, puis la plus économe quand le calcul doit être fini à temps.",
c:`def energie(V):
    calcul = V ** 2
    fuites = 0.02 * V ** 2 / (V - 0.25) ** 2
    return calcul + fuites  #@ additionne les deux dépenses

def duree(V):
    return V / (V - 0.25) ** 1.5 / (1.2 / 0.95 ** 1.5)      # vaut 1 à 1,2 V

tensions = [k / 1000 for k in range(300, 1201)]
ideale = min(tensions, key=energie)
print("Sans urgence :", ideale, "V, énergie", round(energie(ideale), 2), "mJ, durée x", round(duree(ideale), 1))
print("Gain par rapport à 1,2 V :", round(energie(1.2) / energie(ideale), 1), "fois moins")

for maximum in (1.2, 1.5, 2, 3):
    permises = [V for V in tensions if duree(V) <= maximum]  #@ garde les tensions assez rapides
    V = min(permises, key=energie)
    print("Durée permise x", maximum, "->", V, "V, énergie", round(energie(V), 2), "mJ")`,
o:"accepter un calcul 1,5 fois plus long fait déjà gagner beaucoup. À partir de quelle durée le gain devient-il négligeable ?"}});
