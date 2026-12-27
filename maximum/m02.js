/* Module 2 : les formes */
D(6,{t:"La boîte sans couvercle",a:"Dans un carton carré de 30 cm, tu découpes un petit carré à chaque coin, puis tu relèves les bords. Quelle découpe donne la boîte qui contient le plus ?",
g:{r:"une feuille de carton de 30 cm sur 30",b:"le plus grand volume",u:"cm³",e:[["Départ : découpe de 1 cm",784,"Grand fond, bords ridicules."],["Découpe de 3 cm",1728,"Plus du double."],["Découpe de 7 cm",1792,"On a dépassé le sommet."],["Réglage idéal : 5 cm",2000,"Un sixième du côté."]],l:["Limite pour cette boîte",2000,"La dérivée le prouve."],f:"De 784 à 2 000 cm³ avec la même feuille : 2,5 fois plus."},
lab:{x:['Côté découpé','cm',1,14,.5,1],y:['Volume','cm³',0],f:x=>x*(30-2*x)**2,o:x=>[['Fond',fr(30-2*x)+' cm']],
m:x=>x==5?"Le maximum : 2 000 cm³, soit 2 litres, avec un sixième du côté.":x<5?"Boîte très plate : grand fond, mais bords trop bas.":"Boîte haute et étroite : le fond disparaît.",
d:x=>{const s=5,X=16,Y=20,L=150,c=x*s;const f=(30-2*x)*4.6,h=x*9,bx=95,by=325;return Re(X,Y,L,L,'y','k',3)+[[0,0],[L-c,0],[0,L-c],[L-c,L-c]].map(p=>Re(X+p[0],Y+p[1],c,c,'r')).join('')+Li(X+c,Y+c,X+L-c,Y+c,'k',2,'5 5')+Li(X+c,Y+L-c,X+L-c,Y+L-c,'k',2,'5 5')+Li(X+c,Y+c,X+c,Y+L-c,'k',2,'5 5')+Li(X+L-c,Y+c,X+L-c,Y+L-c,'k',2,'5 5')+Tx(260,70,'le carton',16)+Tx(260,92,'à plat',16)+Pa(`M${bx} ${by}H${bx+f}V${by-h}H${bx}Z`,'y','k',3)+Pa(`M${bx+f} ${by}L${bx+f*1.35} ${by-f*.22}V${by-h-f*.22}L${bx+f} ${by-h}Z`,'r','k',3)+Pa(`M${bx} ${by-h}L${bx+f*.35} ${by-h-f*.22}H${bx+f*1.35}L${bx+f} ${by-h}Z`,'b','k',3)+Tx(46,by-10,'la boîte',16)}},
c:[["Un bon fond ou de bons bords ?","<p>Si tu découpes 1 cm, le fond est grand (28 × 28) mais les bords sont ridicules : 784 cm³. Si tu découpes 14 cm, les bords sont hauts mais le fond ne fait plus que 2 × 2 : 56 cm³. À <b>5 cm</b>, le volume atteint 20 × 20 × 5 = <b>2 000 cm³</b>.</p><p>La ressource (le carton) est la même à chaque fois. Seul le pliage change.</p>"],
["La règle du sixième","<p>Essaie avec un carton de 12 cm : le meilleur découpage est de 2 cm. Avec 60 cm, c'est 10 cm. À chaque fois, un <b>sixième</b> du côté.</p><p>C'est un phénomène fréquent : quand on agrandit un problème, la meilleure proportion ne change pas. Tu résous une fois, tu réutilises partout.</p>"],
["Faut-il jeter le moins possible ?","<p>Les quatre coins découpés partent à la poubelle : 100 cm² sur 900, soit 11 % du carton. Découper moins réduirait les chutes, mais aussi le volume. Le minimum de déchets et le maximum de volume sont deux buts différents : il faut choisir lequel on optimise.</p>"]],
l:["un maximum avec la dérivée d'un produit","<p>Le volume est V(x) = x(30 − 2x)², pour x entre 0 et 15.</p><p>On dérive le produit : V'(x) = (30 − 2x)² − 4x(30 − 2x).</p><p class='eq'>V'(x) = (30 − 2x)(30 − 6x)</p><p>Deux racines : x = 15 et x = 5. En x = 15 le fond est réduit à rien : V = 0, c'est un minimum. En x = 5, V' passe de positive à négative : c'est le maximum.</p><p>Avec un côté c quelconque, V'(x) = (c − 2x)(c − 6x), d'où la règle x = c/6. Le volume maximal vaut 2c³/27.</p>"],
r:["Un volume est un compromis entre le fond et la hauteur.","Pour un carton carré, on découpe un sixième du côté.","Une racine de la dérivée n'est pas toujours la bonne réponse : je vérifie chacune."],
m:"Fabrique deux boîtes avec deux feuilles carrées identiques, l'une avec la règle du sixième, l'autre au hasard. Remplis-les de riz et compare.",
q:[N("Carton de 30 cm, découpe de 3 cm. Quel est le volume de la boîte ?",24*24*3,0,"cm³","Le fond mesure 30 − 6 = 24 cm. 24 × 24 × 3 = 1 728 cm³."),
M("Pourquoi une découpe de 14 cm donne-t-elle un petit volume ?",["Le fond devient minuscule","Les bords deviennent trop bas","Il ne reste plus de carton à plier","Le carton devient plus lourd"],"Le fond ne mesure plus que 30 − 28 = 2 cm de côté : 2 × 2 × 14 = 56 cm³."),
N("Quel est le volume maximal avec le carton de 30 cm ?",2000,0,"cm³","Avec une découpe de 5 cm : 20 × 20 × 5 = 2 000 cm³."),
M("Quel est le réglage dans ce problème ?",["Le côté du petit carré découpé","La surface totale du carton","Le volume de la boîte","La couleur du carton"],"La surface du carton est la ressource, le volume est le but. On choisit librement la découpe."),
M("Volumes pour 4, 5 et 6 cm : 1 936, 2 000 et 1 944 cm³. Que peut-on affirmer ?",["Le sommet est entre 4 et 6 cm","Le sommet est après 6 cm","Le sommet est avant 4 cm","Il n'y a pas de sommet"],"Le volume monte jusqu'à 5 puis redescend : le sommet est entre les deux voisins du record."),
N("Avec un carton de 12 cm de côté et la règle du sixième, quel volume obtiens-tu ?",8*8*2,0,"cm³","Découpe : 12 ÷ 6 = 2 cm. Fond : 12 − 4 = 8 cm. 8 × 8 × 2 = 128 cm³."),
M("Quelle est la dérivée de V(x) = x(30 − 2x)², factorisée ?",["(30 − 2x)(30 − 6x)","(30 − 2x)(30 + 2x)","2x(30 − 2x)","(30 − 6x)²"],"(30 − 2x)² − 4x(30 − 2x) = (30 − 2x)(30 − 2x − 4x) = (30 − 2x)(30 − 6x)."),
M("Pourquoi écarte-t-on la racine x = 15 ?",["Le fond est réduit à rien, donc le volume est nul","Parce que 15 est un nombre impair","Parce que la dérivée n'y est pas nulle","Parce que le volume y est infini"],"30 − 2 × 15 = 0 : il n'y a plus de fond. C'est un minimum, pas un maximum."),
N("Quelle est la meilleure découpe pour un carton carré de 60 cm ?",10,0,"cm","Un sixième du côté : 60 ÷ 6 = 10 cm."),
N("Quel pourcentage du carton de 30 cm est jeté avec la meilleure découpe ?",100/9,.2,"%","4 carrés de 25 cm² font 100 cm², sur 900 cm² : 100 / 900 ≈ 11,1 %.")],
py:{t:"la règle du sixième",i:"Vérifie la règle du sixième sur plusieurs tailles de carton, sans calculer de dérivée.",
c:`def volume(x, cote):
    fond = cote - 2 * x  #@ largeur du fond après avoir découpé deux coins
    return x * fond ** 2

for cote in (12, 18, 30, 60, 100):
    n = 10000
    essais = [cote / 2 * k / n for k in range(1, n)]
    meilleur = max(essais, key=lambda x: volume(x, cote))
    rapport = cote / meilleur  #@ divise le côté du carton par la découpe
    print("carton", cote, "cm : découpe", round(meilleur, 2), "cm, rapport", round(rapport, 2))`,
o:"le rapport reste toujours proche de 6. Essaie ensuite un carton rectangulaire de 30 × 20 : le rapport est-il encore 6 ?"}});

const S7=r=>2*Math.PI*r*r+660/r;
D(7,{t:"La canette idéale",a:"Il faut enfermer 330 mL de soda avec le moins de métal possible. Canette longue et fine, ou basse et large ?",
g:{k:'min',r:"33 cL de soda",b:"le moins de métal",u:"cm²",e:[["Départ : canette très fine, rayon 2 cm",355,"Le tour est immense."],["Très large, rayon 6 cm",336,"Ce sont les disques qui coûtent."],["Rayon 3 cm",277,"On s'approche."],["Réglage idéal : rayon 3,7 cm",264,"Aussi haute que large."]],l:["Limite, toutes formes : la sphère",231,"Impossible à poser sur une table."],f:"De 355 à 264 cm² de métal pour la même boisson : un quart de moins."},
lab:{x:['Rayon','cm',2,6,.1,2.2],y:['Métal','cm²',0],f:S7,yr:[200,360],o:r=>[['Hauteur',fr(330/(Math.PI*r*r),1)+' cm']],
m:r=>Math.abs(r-3.7)<.11?"Le minimum : environ 264 cm². La hauteur est égale au diamètre.":r<3.7?"Trop fine : le tour demande beaucoup de métal.":"Trop large : les deux disques coûtent cher.",
d:r=>{const u=11,h=330/(Math.PI*r*r)*u,w=r*u,cx=180,y1=175+h/2,y0=175-h/2,e=w*.28;return Pa(`M${cx-w} ${y0}V${y1}A${w} ${e} 0 0 0 ${cx+w} ${y1}V${y0}Z`,'r','k',3)+Pa(`M${cx-w*.72} ${y0+e}V${y1+e*.7}`,'n','b',w*.13)+`<ellipse cx="${cx}" cy="${y0}" rx="${w}" ry="${e}" fill="var(--fill)" stroke="var(--ink)" stroke-width="3"/>`+Pa(`M${cx-w*.15} ${y0-e*.1}a${w*.22} ${e*.3} 0 1 0 ${w*.4} 0a${w*.22} ${e*.3} 0 1 0 ${-w*.4} 0`,'n','k',2)}},
c:[["Le tour contre les disques","<p>Une canette est faite d'un tour (un rectangle enroulé) et de deux disques. Quand elle est fine et haute, le tour devient immense. Quand elle est basse et large, ce sont les deux disques qui coûtent.</p><p>L'équilibre arrive pour un rayon d'environ 3,7 cm et une hauteur d'environ 7,5 cm : la hauteur est <b>égale au diamètre</b>. Il faut alors 264 cm² de métal.</p>"],
["Ici, le but est fixé","<p>Hier, la ressource (le carton) était fixée et on maximisait le volume. Aujourd'hui, le volume est fixé et on minimise la ressource. Remarque comment le volume imposé relie les deux dimensions : si tu choisis le rayon, la hauteur n'est plus libre.</p>"],
["Pourquoi les vraies canettes sont-elles plus hautes ?","<p>Une canette classique de 33 cL a un rayon d'environ 3,3 cm et une hauteur d'environ 11,5 cm. Elle n'est pas idéale au sens de notre calcul, mais elle ne demande que 1,5 % de métal en plus dans ce modèle.</p><p>Les fabricants optimisent autre chose à la fois : une bonne prise en main, un couvercle plus épais que le tour (donc à garder petit), le rangement sur les palettes. Un résultat optimal ne vaut que pour le but qu'on a écrit.</p>"]],
l:["éliminer une variable, puis dériver","<p>Le volume impose πr²h = 330, donc h = 330/(πr²). La surface devient une fonction du seul rayon :</p><p class='eq'>S(r) = 2πr² + 2V/r</p><p>S'(r) = 4πr − 2V/r² s'annule quand r³ = V/(2π), soit r ≈ 3,74 cm pour V = 330.</p><p>Comme V = 2πr³ à l'optimum, h = V/(πr²) = 2r : la hauteur égale le diamètre, quel que soit le volume.</p><p>S est strictement convexe sur ]0 ; +∞[, car S''(r) = 4π + 4V/r³ > 0. Le minimum est donc unique.</p>"],
r:["Une contrainte (le volume) permet d'éliminer une variable.","La boîte de conserve la plus économe est aussi haute que large.","L'objet réel optimise souvent plusieurs buts à la fois."],
m:"Mesure trois boîtes de conserve ou canettes : hauteur et diamètre. Laquelle est la plus proche de la forme idéale ?",
q:[N("Quel est le volume d'un cylindre de rayon 3 cm et de hauteur 10 cm ? (π ≈ 3,14)",282.7,1,"cm³","π × 3² × 10 ≈ 282,7 cm³."),
M("Dans une canette très basse et très large, où part le métal ?",["Dans les deux disques","Dans le tour","Dans l'anneau d'ouverture","Dans la peinture"],"La surface des disques augmente comme le carré du rayon : elle devient vite énorme."),
M("Quelle est la proportion la plus économe ?",["Hauteur égale au diamètre","Hauteur égale au rayon","Hauteur double du diamètre","Hauteur triple du rayon"],"Le calcul donne h = 2r, c'est-à-dire la hauteur égale au diamètre."),
N("Une boîte de conserve idéale a un rayon de 5 cm. Quelle est sa hauteur ?",10,0,"cm","Hauteur = diamètre = 2 × 5 = 10 cm."),
N("La vraie canette demande 268 cm² au lieu de 264. Quel est le surplus, en pourcentage ?",400/264,.1,"%","4 / 264 ≈ 0,015, soit 1,5 %."),
M("Pourquoi les vraies canettes ne suivent-elles pas exactement ce calcul ?",["Elles doivent aussi être pratiques et empilables","Les fabricants ne savent pas calculer","Le métal ne coûte rien du tout","La loi interdit la forme idéale"],"D'autres buts comptent : prise en main, couvercle épais, transport. Le modèle n'en tient pas compte."),
M("Quelle fonction faut-il minimiser pour un volume V fixé ?",["S(r) = 2πr² + 2V/r","S(r) = πr²","S(r) = 2πr + V","S(r) = V/(πr²)"],"Les deux disques font 2πr², le tour 2πrh avec h = V/(πr²), ce qui donne 2V/r."),
M("La dérivée S'(r) = 4πr − 2V/r² s'annule quand…",["r³ = V/(2π)","r² = V/(2π)","r = 2πV","r³ = 2πV"],"4πr = 2V/r² donne 4πr³ = 2V, donc r³ = V/(2π)."),
N("Quel est le meilleur rayon pour une boîte de 1 000 cm³ ?",Math.cbrt(1000/(2*Math.PI)),.03,"cm","r³ = 1000/(2π) ≈ 159,2, donc r ≈ 5,42 cm."),
N("Pour un verre sans couvercle, S(r) = πr² + 2V/r. À l'optimum, combien vaut h/r ?",1,0,"","S'(r) = 2πr − 2V/r² = 0 donne V = πr³. Comme V = πr²h, on a h = r : le rapport vaut 1.")],
py:{t:"la meilleure canette",i:"Écris la surface de métal en fonction du rayon, puis laisse le programme trouver le meilleur rayon pour plusieurs volumes.",
c:`from math import pi

def hauteur(r, volume):
    return volume / (pi * r ** 2)  #@ hauteur imposée par le volume

def metal(r, volume):
    h = hauteur(r, volume)
    return 2 * pi * r ** 2 + 2 * pi * r * h  #@ deux disques plus le tour

for volume in (150, 330, 500, 1000):
    rayons = [k / 1000 for k in range(500, 12000)]
    r = min(rayons, key=lambda x: metal(x, volume))
    print(volume, "cm3 : rayon", round(r, 2), "hauteur", round(hauteur(r, volume), 2),
          "métal", round(metal(r, volume), 1))`,
o:"la hauteur vaut toujours le double du rayon. Rends ensuite les disques deux fois plus chers (2 * 2 * pi * r ** 2) : la canette devient-elle plus haute ou plus basse ?"}});

{const poly=(n,R,cx,cy,a0=-Math.PI/2)=>Array.from({length:n},(_,i)=>[cx+R*Math.cos(a0+2*Math.PI*i/n),cy+R*Math.sin(a0+2*Math.PI*i/n)]);
const aire=n=>576/(4*n*Math.tan(Math.PI/n)),blob=(p,cx,cy,R)=>Array.from({length:90},(_,i)=>{const a=i*Math.PI/45,k=(1-ez(p,.1,.85));return[cx+R*(1+k*(.28*Math.sin(3*a+1)+.16*Math.cos(5*a)))*Math.cos(a),cy+R*(1+k*(.28*Math.sin(3*a+1)+.16*Math.cos(5*a)))*Math.sin(a)]});
D(8,{t:"Du carré à la bulle",a:"Le carré est le meilleur rectangle. Mais si toutes les formes sont permises, qui gagne ? La réponse flotte dans une bulle de savon.",
g:{k:'min',r:"un litre de liquide",b:"le moins de paroi",u:"cm²",e:[["Départ : une brique plate, 20 × 10 × 5 cm",700,"Longue et aplatie : beaucoup de paroi."],["Un cube",600,"Trois dimensions égales."],["Un cylindre aussi haut que large",554,"Plus d'angles autour."],["Réglage idéal : la sphère",484,"La forme de la bulle."]],l:["Limite prouvée",484,"Aucune forme ne fait mieux."],f:"De 700 à 484 cm² pour le même litre : 31 % de paroi en moins."},alt:"Des polygones de plus en plus ronds, puis une bulle",
an:{t:"Du carré à la bulle",s:[
[9,"La même ficelle de 24 cm. Plus la forme a de côtés, plus elle enferme de surface.",p=>{const l=[3,4,5,6,8,12,24],k=Math.min(6,Math.floor(p*7)),n=l[k],R=24/(2*n*Math.sin(Math.PI/n))*30;return Po(poly(n,R,180,155,n==4?-Math.PI/4*3:-Math.PI/2),'r',7,'y',true)+Tx(180,150,n+' côtés',22,'o')+Tx(180,178,fr(aire(n),1)+' cm²',22,'o')+Re(30,318,300,12,'b','k',2)+Re(30,318,300*aire(n)/45.84,12,'r')+Tx(330,308,'cercle : 45,8',14,'k','end')}],
[8,"Dans un film de savon, une boucle de fil prend une forme quelconque. On perce l'intérieur : le film tire sur le fil, qui devient un cercle.",p=>Re(30,20,300,300,'y','k',5,14)+Po(blob(p,180,170,82),'r',5,p>.08?'b':'y',true)+(p>.08?[0,1,2,3,4,5].map(i=>{const a=i*Math.PI/3+.5;return Fl(180+92*Math.cos(a),170+92*Math.sin(a),180+122*Math.cos(a),170+122*Math.sin(a),'o',3)}).join(''):'')],
[7,"Une bulle fait la même chose en volume. L'air enfermé ne change pas, la surface du film diminue : elle devient une sphère.",p=>{const b=blob(p*.95,180+10*Math.sin(p*5),170-20*p,95);return Po(b,'k',4,'y',true)+Pa(`M${130+10*Math.sin(p*5)} ${130-20*p}q10 -28 38 -34`,'n','b',8)}],
[8,"Pour contenir un litre : 600 cm² avec un cube, 554 avec un cylindre, 484 avec une sphère.",p=>[['Cube',600],['Cylindre',553.6],['Sphère',483.6]].map((r,i)=>{const w=r[1]*.42*ez(p,i*.2,i*.2+.35);return Tx(20,62+i*96,r[0],18,'k','start')+Re(20,74+i*96,w,34,i==2?'r':'y','k',3)+Tx(28+w,98+i*96,ez(p,i*.2+.3,i*.2+.4)>0?fr(r[1],0)+' cm²':'',17,'k','start')}).join('')]]},
c:[["Toujours plus de côtés","<p>Avec 24 cm de ficelle, un triangle équilatéral enferme 27,7 cm², un carré 36, un hexagone 41,6, un polygone à 24 côtés 45,6. La surface grandit à chaque côté ajouté, mais elle ne dépasse jamais <b>45,8 cm²</b> : l'aire du cercle.</p><p>Aucun polygone n'atteint cette valeur. On s'en approche autant qu'on veut, sans jamais la toucher. Le record appartient au cercle, et à lui seul.</p>"],
["La nature ne calcule pas, elle se détend","<p>Un film de savon est élastique : il tire de partout pour rétrécir. Quand il ne peut plus rétrécir, il a trouvé sa plus petite surface. Personne n'a fait de calcul : l'équilibre des forces a trouvé le minimum.</p><p>C'est vrai aussi des gouttes d'eau en apesanteur, des planètes et des bulles d'air.</p>"],
["Alors pourquoi des briques de lait ?","<p>La sphère économise 19 % de surface par rapport au cube. Mais elle roule, s'empile mal et laisse des vides dans les cartons. Dès qu'on ajoute le but « remplir un camion », la brique gagne.</p><p>On garde la sphère quand la paroi coûte cher : réservoirs de gaz sous pression, par exemple.</p>"]],
l:["l'inégalité isopérimétrique","<p>L'aire d'un polygone régulier à n côtés et de périmètre P vaut :</p><p class='eq'>A(n) = P² / (4n tan(π/n))</p><p>Quand n augmente, n tan(π/n) descend vers π, et A(n) monte vers P²/(4π). Cette limite est une <b>borne supérieure</b> : elle n'est atteinte par aucun polygone.</p><p>Plus généralement, pour toute courbe fermée de longueur P qui entoure une aire A :</p><p class='eq'>4πA ≤ P²</p><p>L'égalité n'a lieu que pour le cercle. En volume, S³ ≥ 36πV², avec égalité pour la sphère seulement. Ces résultats ont été devinés dès l'Antiquité, mais prouvés rigoureusement au XIXe siècle.</p>"],
r:["À périmètre fixé, le cercle enferme la plus grande aire. À volume fixé, la sphère a la plus petite surface.","On peut s'approcher d'un maximum sans jamais l'atteindre.","L'équilibre des forces trouve souvent un minimum sans calcul."],
m:"Trempe un fil de fer plié dans de l'eau savonneuse et observe le film. Quelle surface choisit-il ? Essaie avec un cadre tordu.",
q:[N("Avec 24 cm de ficelle, quelle est l'aire du carré ?",36,0,"cm²","24 ÷ 4 = 6 cm de côté, donc 6 × 6 = 36 cm²."),
M("Que se passe-t-il quand on ajoute des côtés au polygone, à périmètre égal ?",["Son aire s'approche de celle du cercle","Son aire finit par dépasser celle du cercle","Son aire diminue un peu à chaque fois","Son aire ne change pas du tout"],"L'aire augmente toujours, mais reste sous 45,8 cm²."),
M("Pourquoi une bulle de savon est-elle ronde ?",["Son film se resserre autant qu'il peut","Le vent la fait tourner sur elle-même","L'air qu'elle contient est léger","Le tube qui la souffle est rond"],"À volume d'air donné, la sphère est la forme qui a la plus petite surface. Un tube carré donne aussi des bulles rondes."),
N("Pour un litre, le cube demande 600 cm² et la sphère 484 cm². Quelle est l'économie, en pourcentage ?",11600/600,.5,"%","(600 − 484) / 600 = 116 / 600 ≈ 19,3 %."),
M("Pourquoi construit-on des réservoirs de gaz sphériques ?",["Il faut moins de paroi pour le même volume","Ils roulent plus facilement jusqu'à l'usine","Le gaz devient plus léger dans une sphère","Ils tiennent mieux les uns sur les autres"],"Moins de paroi, et une pression répartie de façon égale dans toutes les directions."),
M("Pourquoi une brique de lait n'est-elle pas sphérique ?",["Elle serait difficile à ranger et à empiler","Elle utiliserait plus de carton","Elle contiendrait moins de lait par nature","Le lait prendrait une forme cubique"],"Le but réel comprend le transport et le rangement. Des sphères laissent beaucoup de vide entre elles."),
N("Quelle est l'aire d'un hexagone régulier de périmètre 24 cm ? Utilise A = P² / (4n tan(π/n)).",576/(24*Math.tan(Math.PI/6)),.1,"cm²","576 / (24 × tan 30°) = 24 / 0,577 ≈ 41,6 cm²."),
M("Quelle est l'inégalité isopérimétrique ?",["4πA ≤ P²","4πA ≥ P²","A = 4πP²","πA ≤ P"],"Avec un cercle : 4π × πR² = (2πR)², il y a égalité. Pour toute autre forme, l'aire est plus petite."),
N("Quelle est l'aire maximale entourée par une clôture de 100 m ?",10000/(4*Math.PI),1,"m²","P² / (4π) = 10 000 / 12,566 ≈ 795,8 m²."),
M("Pour les polygones réguliers de périmètre fixé, la valeur P²/(4π) est…",["une borne jamais atteinte","un maximum atteint à 100 côtés","un minimum atteint par le triangle","une valeur dépassée par l'hexagone"],"Chaque polygone reste strictement en dessous. On parle de borne supérieure, ou supremum.")],
py:{t:"vers le cercle",i:"Calcule l'aire des polygones réguliers de périmètre 24 et mesure ce qui les sépare du cercle.",
c:`from math import pi, tan

P = 24
cercle = P ** 2 / (4 * pi)  #@ aire du cercle de périmètre P

def aire(n):
    return P ** 2 / (4 * n * tan(pi / n))  #@ formule du polygone régulier à n côtés

for n in (3, 4, 6, 12, 24, 100, 1000):
    manque = 100 * (1 - aire(n) / cercle)
    print(n, "côtés :", round(aire(n), 4), "cm2, il manque", round(manque, 4), "%")

n = 3
while aire(n) < 0.999 * cercle:  #@ tant qu'on n'atteint pas 99,9 % du cercle
    n += 1
print("Il suffit de", n, "côtés pour atteindre 99,9 % du cercle")`,
o:"quand le nombre de côtés est multiplié par 10, l'écart est divisé par environ 100. Combien de côtés faut-il pour 99,99 % ?"}})}

{const hx=(cx,cy,R)=>Po(Array.from({length:6},(_,i)=>[cx+R*Math.sin(i*Math.PI/3),cy+R*Math.cos(i*Math.PI/3)]),'r',4,'y',true),R=30,W=R*Math.sqrt(3);
const nid=(k)=>{let g='',c=0;for(let j=0;j<5;j++)for(let i=0;i<5;i++){if(c++<k)g+=hx(50+i*W+(j%2)*W/2,58+j*R*1.5,R)}return g};
D(9,{t:"Le génie des abeilles",a:"Une abeille consomme plusieurs grammes de miel pour produire un gramme de cire. Quelle forme de cellule en gaspille le moins ?",
g:{k:'min',r:"des cellules de 1 cm² chacune",b:"le moins de cire par cellule",u:"cm",e:[["Départ : cellules rondes séparées",3.54,"Aucun mur partagé."],["Triangles collés",2.28,"Chaque mur sert à deux cellules."],["Carrés collés",2,"Moins de contour."],["Réglage idéal : hexagones",1.86,"La forme la plus proche du cercle qui se colle sans trou."]],l:["Limite prouvée en 1999",1.86,"Aucun découpage en cellules égales ne fait mieux."],f:"De 3,54 à 1,86 cm de mur par cellule : presque deux fois moins de cire."},alt:"Des alvéoles hexagonales s'assemblent",
an:{t:"L'alvéole",s:[
[7,"Avec des cercles, il reste des trous entre les cellules : de la place perdue, impossible à partager.",p=>{let g=Re(30,30,300,280,'r');for(let j=0;j<4;j++)for(let i=0;i<4;i++)g+=Ci(67.5+i*75,65+j*70,ez(p,(i+j)*.09,(i+j)*.09+.2)*34,'y','k',3);return g}],
[9,"Trois formes régulières seulement se collent sans laisser de trou : le triangle, le carré et l'hexagone.",p=>{const k=Math.min(2,Math.floor(p*3)),q=Math.min(1,p*3-k);let g='';if(k==0){const s=70,h=60.6;for(let j=0;j<4;j++)for(let i=0;i<8;i++){const x=5+i*35,y=50+j*h,u=(i+j)%2==0;g+=Op(cl(q*5-(i+j)*.3),Po(u?[[x,y+h],[x+s,y+h],[x+35,y]]:[[x,y],[x+s,y],[x+35,y+h]],'k',3,u?'y':'b',true))}}else if(k==1){for(let j=0;j<4;j++)for(let i=0;i<5;i++)g+=Op(cl(q*5-(i+j)*.4),Re(30+i*60,45+j*60,60,60,(i+j)%2?'b':'y','k',3))}else for(let j=0;j<5;j++)for(let i=0;i<5;i++)g+=Op(cl(q*5-(i+j)*.35),hx(65+i*W+(j%2)*W/2,72+j*45,30));return g+Tx(180,326,['Triangles','Carrés','Hexagones'][k],20)}],
[8,"Les abeilles assemblent des hexagones. Chaque mur sert à deux cellules à la fois.",p=>nid(Math.floor(p*30))+Tx(180,322,'chaque mur est partagé',17)],
[7,"Pour des cellules de 1 cm², il faut entourer 4,56 cm avec un triangle, 4 cm avec un carré et seulement 3,72 cm avec un hexagone.",p=>[['Triangle',4.559],['Carré',4],['Hexagone',3.722]].map((r,i)=>{const w=r[1]*58*ez(p,i*.2,i*.2+.35);return Tx(20,62+i*96,r[0],18,'k','start')+Re(20,74+i*96,w,34,i==2?'r':'y','k',3)+Tx(28+w,98+i*96,ez(p,i*.2+.3,i*.2+.4)>0?fr(r[1])+' cm':'',17,'k','start')}).join('')]]},
c:[["Deux exigences à la fois","<p>Une cellule doit contenir du miel et du couvain avec le moins de cire possible. Seule, la forme idéale serait ronde. Mais les cellules sont collées les unes aux autres, et les ronds laissent des trous.</p><p>Il faut donc une forme qui <b>pave</b> le plan : qui le recouvre sans trou ni chevauchement. Parmi les formes régulières, il n'y en a que trois. La plus proche du cercle est l'hexagone, et c'est elle qui demande le moins de mur.</p>"],
["Pourquoi trois formes seulement ?","<p>Autour d'un point, les angles doivent faire 360° exactement. Six triangles (6 × 60°), quatre carrés (4 × 90°) ou trois hexagones (3 × 120°) y arrivent. Trois pentagones (3 × 108° = 324°) laissent un trou, et un quatrième ne rentre pas.</p>"],
["Un mur, deux cellules","<p>Dans la ruche, chaque mur appartient à deux cellules. Le coût réel est donc la moitié du périmètre. L'hexagone économise 7 % de mur par rapport au carré. Pour un animal qui paie sa cire en miel, c'est un avantage.</p><p>Les biologistes discutent encore de la part du savoir-faire des abeilles et de la part de la physique de la cire chaude dans la forme finale.</p>"]],
l:["une conjecture vieille de deux mille ans","<p>L'angle d'un polygone régulier à n côtés vaut 180° × (n − 2)/n. Pour paver, 360° doit en être un multiple : seuls n = 3, 4 et 6 conviennent.</p><p>Le périmètre d'un polygone régulier d'aire 1 vaut :</p><p class='eq'>P(n) = 2√(n tan(π/n))</p><p>P(3) ≈ 4,56, P(4) = 4, P(6) ≈ 3,72, et la limite pour le cercle est 2√π ≈ 3,54.</p><p>Mais peut-être qu'un découpage irrégulier ferait mieux ? C'est la « conjecture du nid d'abeilles », déjà évoquée dans l'Antiquité. Thomas Hales a prouvé en 1999 que l'hexagone régulier est bien imbattable pour découper le plan en cellules d'aires égales.</p>"],
r:["Le meilleur objet isolé n'est pas toujours le meilleur objet assemblé.","Seuls le triangle, le carré et l'hexagone réguliers pavent le plan.","L'hexagone est celui qui demande le moins de paroi."],
m:"Cherche trois pavages autour de toi (carrelage, grillage, écailles). Lesquels sont hexagonaux ? Pourquoi, à ton avis ?",
q:[M("Quels polygones réguliers pavent le plan à eux seuls ?",["Le triangle, le carré et l'hexagone","Le carré, le pentagone et l'hexagone","Tous les polygones réguliers sans exception","Le carré et l'octogone uniquement"],"Leur angle doit diviser 360° : 60°, 90° et 120° conviennent."),
N("Combien vaut un angle d'un hexagone régulier ?",120,0,"degrés","Trois hexagones se rejoignent en un point : 360 ÷ 3 = 120°."),
N("Combien d'hexagones se touchent en un même sommet dans le nid ?",3,0,"","3 × 120° = 360°."),
M("Pourquoi les abeilles n'ont-elles pas intérêt à faire des cellules rondes ?",["Les ronds laissent des vides entre eux","Les ronds contiennent moins de miel","Les ronds sont moins solides que les carrés","Les ronds demandent des angles précis"],"Seule, une cellule ronde serait la plus économe. Assemblées, elles perdent de la place et ne partagent pas leurs murs."),
N("Pour 1 cm², le carré demande 4 cm de contour et l'hexagone 3,72 cm. Quelle est l'économie, en pourcentage ?",7,.3,"%","(4 − 3,72) / 4 = 0,07, soit 7 %."),
M("Quel est l'avantage d'un mur partagé ?",["Il compte pour deux cellules","Il est deux fois plus épais","Il garde le miel plus chaud","Il se construit sans cire"],"Un seul mur sert à deux voisines : on divise presque la dépense par deux."),
N("Combien vaut un angle d'un pentagone régulier ?",108,0,"degrés","180 × (5 − 2) / 5 = 108°."),
M("Pourquoi le pentagone régulier ne pave-t-il pas le plan ?",["360 n'est pas un multiple de 108","Il a un nombre impair de côtés","Ses côtés sont trop courts","Son aire est trop petite"],"360 / 108 ≈ 3,33. Trois pentagones laissent un trou de 36°. Le triangle a aussi un nombre impair de côtés, et il pave."),
N("Le meilleur rangement de cercles égaux couvre π/√12 du plan. Quel pourcentage reste vide ?",100*(1-Math.PI/Math.sqrt(12)),.2,"%","π/√12 ≈ 0,907 : il reste environ 9,3 % de vide."),
N("Autour d'un point, on place deux octogones réguliers (135° chacun). Quel angle reste-t-il ?",90,0,"degrés","360 − 2 × 135 = 90° : on peut y glisser un carré. C'est un carrelage très courant.")],
py:{t:"qui pave, et à quel prix ?",i:"Teste tous les polygones réguliers de 3 à 12 côtés : angle, pavage possible ou non, longueur de paroi pour une aire de 1.",
c:`from math import pi, tan, sqrt

for n in range(3, 13):
    angle = 180 * (n - 2) / n  #@ angle d'un polygone régulier à n côtés
    pave = abs(360 / angle - round(360 / angle)) < 1e-9  #@ vrai si 360 est un multiple de l'angle
    contour = 2 * sqrt(n * tan(pi / n))
    print(n, "côtés, angle", round(angle, 1), "contour", round(contour, 3), "PAVE" if pave else "")

print("cercle : contour", round(2 * sqrt(pi), 3))`,
o:"le contour diminue avec le nombre de côtés, mais le pavage s'arrête à 6. Le meilleur choix est donc le plus grand n encore permis par la contrainte."}})}

const A10=[[0,0,0],[1,1,64],[1,2,32],[1,4,16],[1,8,8],[2,2,16],[2,4,8],[4,4,4]],s10=k=>{const[a,b,c]=A10[k];return a?2*(a*b+b*c+a*c):384},n10=k=>k?A10[k].join(' × '):'séparés';
D(10,{t:"Garder le plus de chaleur avec le moins de surface",a:"Tu as 64 petits cubes brûlants de 1 cm. Ils se refroidissent par leurs faces à l'air. Comment les ranger pour perdre le moins de chaleur ?",
g:{k:'min',r:"64 cubes chauds, la même matière",b:"le moins de surface à l'air",u:"cm²",e:[["Départ : cubes séparés",384,"64 × 6 faces, toutes exposées."],["Une longue file",258,"Les faces collées ne perdent plus rien."],["Une plaque de 8 × 8",160,"Beaucoup de faces cachées."],["Réglage idéal : un cube 4 × 4 × 4",96,"Les trois dimensions sont égales."]],l:["Limite, toutes formes permises : la boule",77.4,"Même volume, 64 cm³, en sphère."],f:"De 384 à 96 cm² : quatre fois moins de pertes, sans rien ajouter."},
v:2,
lab:{g:"Choisis un rangement",x:['Rangement','',0,7,1,0],y:['Surface à l\u2019air','cm²',0],disc:true,f:s10,yr:[0,400],fx:n10,
m:k=>k===7?"Le minimum : 96 cm². C'est la boîte la plus ramassée possible.":k===0?"Chaque cube perd sa chaleur par ses 6 faces.":s10(k)>200?"Mieux que séparés, mais encore trop allongé.":"Bien plus compact. Peux-tu encore rapprocher les trois dimensions ?",
d:k=>{if(!k)return seq(64,i=>{const x=30+(i%8)*39,y=24+Math.floor(i/8)*37;return Re(x,y,22,22,'y','k',2)+Pa(`M${x} ${y}l6 -6h22l-6 6Z`,'b','k',2)+Pa(`M${x+22} ${y+22}l6 -6v-22l-6 6Z`,'r','k',2)})+Tx(180,330,'384 faces à l\u2019air',17);const[h,p,l]=A10[k],s=Math.min(300/(l+p*.45),210/(h+p*.45),34),w=l*s,H=h*s,d=p*s*.45,x=(360-w-d)/2,y=(300+H+d)/2-10;let g=Re(x,y-H,w,H,'y','k',3)+Pa(`M${x} ${y-H}l${d} ${-d}h${w}l${-d} ${d}Z`,'b','k',3)+Pa(`M${x+w} ${y}l${d} ${-d}v${-H}l${-d} ${d}Z`,'r','k',3);for(let i=1;i<l;i++)g+=Li(x+i*s,y,x+i*s,y-H,'k',1)+Li(x+i*s,y-H,x+i*s+d,y-H-d,'k',1);for(let j=1;j<h;j++)g+=Li(x,y-j*s,x+w,y-j*s,'k',1)+Li(x+w,y-j*s,x+w+d,y-j*s-d,'k',1);for(let j=1;j<p;j++){const q=j*s*.45;g+=Li(x+q,y-H-q,x+q+w,y-H-q,'k',1)+Li(x+w+q,y-q,x+w+q,y-H-q,'k',1)}return g+Tx(180,330,s10(k)+' faces à l\u2019air',17)}},
c:[["Le geste qui fait gagner","<p>Coller deux cubes cache deux faces. Plus le bloc est <b>ramassé</b>, plus il y a de faces cachées. Dans le cube 4 × 4 × 4, 288 des 384 faces sont à l'abri, et 8 petits cubes ne touchent plus l'air du tout.</p><p>La chaleur est produite dans tout le volume, mais perdue seulement par la surface. Réduire la surface, c'est donc garder la chaleur <b>gratuitement</b>.</p>"],
["Les manchots le font","<p>Dans le blizzard, les manchots empereurs se serrent en un groupe compact. Chacun réduit la partie de son corps exposée au froid. Ceux du bord passent régulièrement au centre : le gain est partagé.</p>"],
["Et si on agrandit ?","<p>Un cube de 1 cm a 6 cm² de surface pour 1 cm³. Un cube de 10 cm n'en a que 0,6 pour 1 cm³. Un grand corps garde mieux sa chaleur : l'ours résiste au froid, la souris doit manger sans arrêt.</p><p>Ici, pas de sommet au milieu : plus c'est grand, mieux c'est. L'optimum est <b>au bord</b>, bloqué par une autre limite : la place, le poids ou la nourriture.</p>"],
["Bilan du module 2","<ul><li>Boîte : un sixième du côté.</li><li>Canette : hauteur égale au diamètre.</li><li>Forme libre : cercle et sphère.</li><li>Formes assemblées : hexagone.</li><li>Garder la chaleur : compact et grand.</li></ul>"]],
l:["le cube est la meilleure boîte","<p>Pour une boîte a × b × c de volume V, la surface est S = 2(ab + bc + ca). L'inégalité entre moyenne arithmétique et moyenne géométrique donne :</p><p class='eq'>(ab + bc + ca)/3 ≥ ∛(ab·bc·ca) = V^(2/3)</p><p>Donc S ≥ 6V^(2/3), avec égalité si et seulement si a = b = c. Pour V = 64 : S ≥ 6 × 16 = 96. Le minimum est unique.</p><p>Si l'on multiplie les longueurs par k, la surface est multipliée par k² et le volume par k³. Pour un cube, le rapport vaut f(a) = 6/a. Sur ]0 ; +∞[, f décroît vers 0 sans l'atteindre : elle n'a <b>pas de minimum</b>. Sur [1 ; 10], le minimum existe et vaut 0,6, au bord.</p>"],
r:["À volume égal, le bloc le plus ramassé a le moins de surface.","Moins de surface, c'est moins de pertes, sans matière en plus.","Si la courbe ne fait que descendre, l'optimum est au bord : je cherche ce qui fixe la limite."],
m:"Remplis deux récipients de même volume d'eau chaude, l'un plat, l'autre ramassé. Compare les températures après 15 minutes.",
q:[N("Un cube de 1 cm a 6 faces de 1 cm². Quelle surface à l'air ont 64 cubes séparés ?",384,0,"cm²","64 × 6 = 384 cm²."),
N("Quelle est la surface d'un cube de 4 cm de côté ?",6*16,0,"cm²","6 faces de 4 × 4 = 16 cm² : 6 × 16 = 96 cm²."),
N("Par combien les pertes sont-elles divisées en passant de 384 à 96 cm² ?",384/96,0,"","384 ÷ 96 = 4."),
M("Pourquoi les manchots se serrent-ils les uns contre les autres ?",["Pour réduire la surface exposée au froid","Pour augmenter leur volume total","Pour respirer un air plus riche","Pour occuper davantage de terrain"],"Le volume qui chauffe est le même, la surface exposée diminue."),
M("Avec 27 cubes de 1 cm, quel rangement perd le moins de chaleur ?",["3 × 3 × 3","1 × 1 × 27","1 × 3 × 9","27 cubes séparés"],"Les trois dimensions sont égales : 54 cm² au lieu de 162."),
N("Révision : une boîte de conserve idéale a un rayon de 4 cm. Quelle est sa hauteur ?",8,0,"cm","La hauteur est égale au diamètre : 2 × 4 = 8 cm."),
N("Une boîte a un volume de 125 cm³. Quelle est sa surface minimale ? Calcule 6 × 125^(2/3).",6*25,0,"cm²","∛125 = 5, donc le cube de côté 5 : 6 × 25 = 150 cm²."),
M("Sur ]0 ; +∞[, la fonction f(a) = 6/a…",["n'a pas de minimum","a un minimum égal à 0","a un minimum en a = 6","a un maximum en a = 1"],"Elle s'approche de 0 sans l'atteindre : 0 est une borne inférieure, pas un minimum."),
N("On multiplie toutes les longueurs par 3. Par combien le volume est-il multiplié ?",27,0,"","3 × 3 × 3 = 27, alors que la surface n'est multipliée que par 9."),
N("Révision : quelle est la meilleure découpe pour une boîte dans un carton carré de 18 cm ?",3,0,"cm","Un sixième du côté : 18 ÷ 6 = 3 cm.")],
py:{t:"trouver le meilleur rangement",i:"Le programme essaie toutes les boîtes possibles pour un nombre de cubes donné et garde celle qui perd le moins.",
c:`def surface(a, b, c):
    return 2 * (a * b + b * c + a * c)  #@ surface d'une boîte a x b x c

def meilleur_rangement(n):
    boites = []
    for a in range(1, n + 1):
        for b in range(a, n // a + 1):
            if n % (a * b) == 0 and n // (a * b) >= b:
                boites.append((a, b, n // (a * b)))
    return min(boites, key=lambda boite: surface(*boite))

for n in (8, 27, 60, 64, 100, 97, 1000):
    boite = meilleur_rangement(n)
    separes = 6 * n
    gain = separes / surface(*boite)  #@ par combien les pertes sont divisées
    limite = 6 * n ** (2 / 3)
    print(n, "cubes :", boite, "surface", surface(*boite), "au lieu de", separes, "| divisé par", round(gain, 2), "| limite", round(limite, 1))`,
o:"97 est un nombre premier : une seule boîte possible, et elle est mauvaise. Que gagnerais-tu en rangeant 96 cubes et en posant le dernier dessus ?"}});
