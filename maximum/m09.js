/* Module 9 : le monde quantique */
{const spec=l=>{let r=0,g=0,b=0;if(l<380){r=.45;b=.7}else if(l<440){r=(440-l)/60*.5;b=1}else if(l<490){g=(l-440)/50;b=1}else if(l<510){g=1;b=(510-l)/20}else if(l<580){r=(l-510)/70;g=1}else if(l<645){r=1;g=(645-l)/65}else r=1;return`rgb(${Math.round(r*225)},${Math.round(g*200)},${Math.round(b*235)})`};
const el=l=>1240/l>=2.28?Math.floor(1000*l/1240+1e-9):0;
D(41,{v:2,t:"Libérer le plus d'électrons avec le moins de lumière",a:"Tu as droit à 1 000 eV de lumière, pas un de plus (l'électronvolt, eV, est une minuscule unité d'énergie). Choisis sa couleur pour obtenir le plus d'électrons possible.",
g:{r:"1 000 eV de lumière",b:"le plus d'électrons libérés",e:[["Départ : lumière rouge, 650 nm",0,"Chaque grain est trop faible. Toute la lumière est perdue."],["Premier progrès : ultraviolet, 300 nm",241,"Chaque grain réussit, mais il est presque deux fois trop fort. Le surplus est gaspillé."],["Mieux : violet, 400 nm",322,"Des grains moins forts, donc plus nombreux pour le même budget."],["Réglage idéal : vert, 540 nm",435,"Chaque grain a juste assez d'énergie. Presque plus rien n'est perdu."]],l:["Limite infranchissable",438,"Un électron coûte au moins 2,28 eV : 1 000 ÷ 2,28 = 438."],f:"De 0 à 435 électrons sans dépenser un eV de plus : 99 % du maximum possible."},
lab:{x:['Longueur d\u2019onde','nm',300,700,10,650],y:['Électrons obtenus','',0],f:el,yr:[0,500],o:l=>[['Un grain',fr(1240/l)+' eV']],
m:l=>l==540?"Le maximum : 435 électrons. Chaque grain a juste ce qu'il faut.":l>540?"Zéro électron. Tes 1 000 eV sont dépensés pour rien : les grains sont trop faibles.":l>480?"Très bien : il reste peu de surplus. Peux-tu encore gagner ?":"Ça marche, mais chaque grain est trop fort. Le surplus est perdu : cherche des grains plus légers.",
d:l=>{const n=el(l),c=spec(l),u=n*2.28/1000;let d='M10 40';for(let x=0;x<=120;x+=2)d+=`L${10+x} ${fx(40+x*.75+11*Math.sin(x/(l/16)*6.28))}`;return Pa(d,'n',c,6)+Re(110,140,240,44,'g','k',3,6)+Tx(230,168,'sodium',18,'b')+seq(Math.round(n/10),i=>Ci(146+(i%11)*19,118-Math.floor(i/11)*21,7.5,'y','k',2))+(n?'':Tx(240,90,'aucun électron',18,'r'))+Tx(230,206,n?'1 rond = 10 électrons':'',14)+Tx(10,238,'où vont tes 1 000 eV ?',16,'k','start')+Re(10,250,340,34,n?'r':'r','k',3,4)+Re(10,250,340*u,34,'v','k',3,4)+(u>.2?Tx(20,273,'utile : '+fr(100*u,0)+' %',16,'b','start'):'')+Tx(350,308,'perdu : '+fr(100-100*u,0)+' %',16,'r','end')}},
c:[["Le geste qui fait gagner","<p>La lumière arrive par grains, les <b>photons</b>. Un grain libère un électron s'il apporte au moins 2,28 eV d'un seul coup. En dessous, il est perdu. Au-dessus, il libère toujours <b>un seul</b> électron, et le surplus ne sert à rien.</p><p>Pour obtenir le maximum, découpe donc ton budget en grains <b>juste assez forts</b> : ni trop faibles, ni trop riches. C'est la lumière verte de 540 nm. Tu passes de 241 à 435 électrons avec la même énergie.</p>"],
["Pourquoi ne pas simplement éclairer plus fort ?","<p>Avec du rouge, tu peux dépenser 10 ou 1 000 fois plus : tu obtiens toujours zéro. Cent sauts de 50 cm ne font pas franchir une barrière d'un mètre.</p><p>Le gain ne vient pas de la quantité, mais du <b>bon découpage</b>. Einstein l'a compris en 1905, et ce travail lui a valu le prix Nobel.</p>"],
["Peut-on obtenir encore plus ?","<p>Pas avec le sodium : la limite est de 438. Mais tu peux changer un autre réglage, le <b>métal</b>. Avec du césium, un électron ne coûte qu'environ 2,1 eV : le même budget peut en libérer jusqu'à 476.</p><p>Retiens la méthode : approche-toi de la limite, puis cherche ce qui permet de la déplacer.</p>"],
["Où s'en sert-on ?","<p>Un panneau solaire pose la même question. Le Soleil envoie des grains de toutes les forces, et on choisit le matériau. S'il demande trop d'énergie par électron, beaucoup de grains sont perdus. S'il en demande trop peu, le surplus de chaque grain part en chaleur. Le silicium est proche du bon compromis.</p>"]],
l:["la preuve que 438 est imbattable","<p>L'énergie d'un photon est E = hc/λ ≈ 1 240/λ (E en eV, λ en nm). Un budget B fournit B/E photons, donc :</p><p class='eq'>N(λ) = Bλ/1 240 si λ ≤ λₛ, et 0 sinon</p><p>avec λₛ = 1 240/W ≈ 544 nm pour W = 2,28 eV. N augmente avec λ, puis tombe d'un coup à zéro : l'optimum est <b>au bord</b>, juste avant la chute. Aucune dérivée ne s'annule.</p><p><b>Preuve.</b> Chaque électron coûte au moins W. Donc N × W ≤ B, soit :</p><p class='eq'>N ≤ B/W = 1 000/2,28 ≈ 438</p><p>L'égalité impose des photons d'énergie W exactement : le réglage idéal est unique.</p><p><b>Modèle idéal :</b> on suppose que chaque photon assez fort libère un électron. Dans un vrai métal, c'est le cas d'une petite partie seulement, mais le seuil reste le même.</p><p>Pour une cellule solaire simple, le même raisonnement sur toute la lumière du Soleil donne un rendement maximal d'environ 33 % (limite de Shockley-Queisser).</p>"],
r:["À budget fixé, j'obtiens le maximum avec des portions juste suffisantes.","Trop faible : tout est perdu. Trop fort : le surplus est perdu.","Près de la limite, je cherche un autre réglage, ici le métal."],
m:"Trouve une dépense « trop faible pour servir » et une dépense « avec du surplus perdu » dans ta journée : eau, temps, argent, batterie. Quelle est la portion juste suffisante ?",
q:[M("Dans ce défi, quelle est la ressource limitée ?",["Les 1 000 eV de lumière","Le nombre d'électrons","La couleur de la lumière","La taille du sodium"],"Le budget de lumière est fixé. Le but est le nombre d'électrons, le réglage est la couleur."),
N("Des grains de 4 eV libèrent chacun un électron. Combien d'électrons obtiens-tu avec 1 000 eV ?",1000/4,0,"électrons","1 000 ÷ 4 = 250 électrons."),
N("Et avec des grains de 2,5 eV, toujours assez forts ?",1000/2.5,0,"électrons","1 000 ÷ 2,5 = 400 électrons : 150 de plus pour la même dépense."),
M("Avec des grains de 2 eV, trop faibles, tu multiplies le budget par dix. Qu'obtiens-tu ?",["Toujours zéro électron","Dix fois plus d'électrons","Un électron sur deux","Des électrons plus rapides"],"Chaque grain agit seul et reste sous le seuil de 2,28 eV."),
M("Quel réglage donne le maximum d'électrons ?",["Des grains juste assez forts","Les grains les plus forts possible","Les grains les plus faibles possible","Un mélange de toutes les couleurs"],"Assez forts pour réussir, assez légers pour être nombreux."),
N("Tu passes de 241 à 435 électrons avec le même budget. Combien d'électrons as-tu gagnés ?",435-241,0,"électrons","435 − 241 = 194 électrons gagnés, soit environ 80 % de plus."),
N("Calcule la longueur d'onde maximale utile pour le sodium : 1 240 ÷ 2,28, au nm près.",1240/2.28,1,"nm","1 240 / 2,28 ≈ 543,9 nm, soit 544 nm."),
N("À 400 nm, un grain a 3,1 eV et 2,28 eV sont utiles. Quel pourcentage est gaspillé, à l'unité ?",100*(3.1-2.28)/3.1,.6,"%","(3,1 − 2,28) / 3,1 ≈ 0,265, soit 26 % (26,5 %)."),
M("Quel argument prouve qu'on ne dépassera jamais 438 électrons ?",["Chaque électron coûte au moins 2,28 eV","On a essayé toutes les couleurs visibles","La dérivée s'annule à 544 nm","Le sodium contient 438 électrons"],"N × 2,28 ≤ 1 000, quelle que soit la lumière choisie. Aucune dérivée ne s'annule ici."),
N("Avec un métal où un électron coûte 2 eV, quel est le nombre maximal d'électrons pour 1 000 eV ?",1000/2,0,"électrons","1 000 / 2 = 500 électrons, avec des photons de 620 nm.")],
py:{t:"obtenir le plus d'électrons",i:"Le programme essaie toutes les couleurs pour un budget fixé. Complète le calcul, puis cherche le métal qui fait encore mieux.",
c:`BUDGET = 1000        # eV de lumière, à ne jamais dépasser

def electrons(nm, cout):
    grain = 1240 / nm            # énergie d'un photon
    if grain < cout:  #@ le grain est-il trop faible ?
        return 0
    return int(BUDGET / grain)  #@ nombre entier de grains que l'on peut acheter avec le budget

metaux = {"césium": 2.1, "sodium": 2.28, "zinc": 4.3}    # coût d'un électron en eV (environ)
for metal, cout in metaux.items():
    depart = electrons(250, cout)
    meilleur = max(range(200, 701), key=lambda nm: electrons(nm, cout))
    obtenu = electrons(meilleur, cout)
    limite = BUDGET / cout  #@ maximum théorique : budget divisé par le coût d'un électron
    print(metal, ": à 250 nm", depart, "| au mieux", obtenu, "à", meilleur, "nm | limite", round(limite, 1))`,
o:"pour chaque métal, compare le départ, le meilleur réglage et la limite. Quel métal te fait obtenir le plus ? Pourquoi le zinc est-il déjà presque au maximum à 250 nm ?"}})}

const lib42=r=>14.4/(r/100)-3.81/(r/100)**2;
D(42,{t:"Libérer le plus d'énergie avec un proton et un électron",a:"Un seul proton, un seul électron. En les rapprochant, tu libères de l'énergie. À quelle distance en obtiens-tu le plus ?",
g:{r:"un proton et un électron, rien d'autre",b:"le plus d'énergie libérée",u:"eV",e:[["Départ : très éloignés",0,"Ils ne se sentent presque pas."],["À 200 pm",6.25,"L'attraction commence à payer."],["À 100 pm",10.6,"Plus près, plus d'énergie libérée."],["Réglage idéal : 53 pm",13.6,"La taille exacte de l'atome d'hydrogène."]],l:["Limite infranchissable",13.6,"Plus près, l'électron s'agite tellement qu'il faut rendre l'énergie."],f:"13,6 eV : le maximum que ces deux particules peuvent donner en formant un atome."},
v:2,
lab:{x:['Rayon de l\u2019atome','pm',30,200,1,200],
y:['Énergie libérée','eV'],
f:lib42,
yr:[0,15],
m:r=>r===53?"Le maximum : 13,6 eV. La nature s'arrête exactement ici.":r<53?"Trop serré : l'agitation de l'électron reprend l'énergie gagnée.":"Encore trop loin : rapproche l'électron, il reste de l'énergie à gagner.",
d:r=>{const R=r*.6,a=3.81/((r/100)**2),b=14.4/(r/100);let g='';for(let i=6;i>0;i--)g+=Op(.12,Ci(180,140,R*i/5,'u'));return g+Ci(180,140,R,'n','u',3)+Ci(180,140,7,'r')+seq(8,i=>{const t=i*.785+r*.13;return Ci(180+R*Math.cos(t*1.7)*(.55+.45*Math.sin(i*2)),140+R*Math.sin(t*1.7)*(.55+.45*Math.sin(i*2)),3.5,'k')})+Re(10,268,340,66,'b')+Tx(20,290,'agitation',15,'k','start')+Re(110,276,Math.min(220,a*4.6),16,'y','k',2)+Tx(20,320,'attraction',15,'k','start')+Re(110,306,Math.min(225,b*4.6),16,'r','k',2)}},
c:[["Le geste qui fait gagner","<p>Le proton attire l'électron. Plus ils se rapprochent, plus l'attraction <b>libère</b> d'énergie, sous forme de lumière. Il faut donc rapprocher. Mais une règle quantique, le principe de <b>Heisenberg</b>, fait payer le confinement : plus l'électron est enfermé, plus il s'agite.</p><p>Le meilleur bilan est à 53 picomètres (milliardièmes de millimètre) : <b>13,6 eV</b> libérés.</p>"],
["La nature trouve toute seule","<p>Personne ne règle la distance. L'électron émet de la lumière et descend, étape par étape, jusqu'au niveau le plus bas, l'<b>état fondamental</b>. Là, il ne reste plus rien à libérer, et l'atome ne bouge plus.</p><p>Ce minimum est unique : tous les atomes d'hydrogène au repos ont la même taille. Sans lui, la matière s'effondrerait.</p>"],
["Obtenir encore plus : changer de noyau","<p>Tu es à la limite ? Change un autre réglage. Avec un noyau d'hélium, deux fois plus chargé, un électron libère 54,4 eV : <b>quatre fois plus</b>. Avec le lithium, 122 eV.</p><p>La même idée explique les combustibles : brûler, c'est réarranger des électrons pour qu'ils soient mieux liés, et récupérer la différence.</p>"]],
l:["la preuve par une parabole cachée","<p>Le principe d'incertitude s'écrit Δx · Δp ≥ ħ/2. Un électron confiné dans une taille r a une impulsion de l'ordre de ħ/r. Le bilan est donc :</p><p class='eq'>E libérée(r) = B/r − A/r²</p><p>avec A ≈ 3,81 eV·Å² et B ≈ 14,4 eV·Å (1 Å = 100 pm). Posons u = 1/r :</p><p class='eq'>Bu − Au² = B²/(4A) − A(u − B/(2A))²</p><p>Comme au jour 1, on retire un carré : le maximum B²/(4A) ≈ <b>13,6 eV</b> est unique, atteint pour r = 2A/B ≈ 0,529 Å.</p><p>C'est un raisonnement d'ordre de grandeur : choisir exactement p = ħ/r est commode. L'équation de Schrödinger confirme ces deux valeurs. Avec un noyau de charge Z, B devient ZB et le maximum est multiplié par Z².</p>"],
r:["Rapprocher libère de l'énergie, confiner en coûte.","Le meilleur bilan est unique : 53 pm et 13,6 eV pour l'hydrogène.","Une fois à la limite, je change un autre réglage : ici, le noyau."],
m:"Explique à quelqu'un, avec l'image d'un creux entre deux pentes, pourquoi un atome d'hydrogène a toujours la même taille.",
q:[M("Pourquoi rapprocher l'électron du proton libère-t-il de l'énergie ?",["Parce qu'ils s'attirent","Parce qu'ils se repoussent","Parce que l'électron grossit","Parce que le proton se vide"],"Comme une bille qui roule vers le fond d'un creux, ils donnent de l'énergie en se rapprochant."),
N("À quelle distance obtient-on le plus d'énergie ?",53,1,"pm","Le sommet de la courbe est à 53 picomètres."),
N("À 100 pm, on libère 10,6 eV ; à 53 pm, 13,6 eV. Combien d'eV gagne-t-on en se rapprochant ?",3,0,"eV","13,6 − 10,6 = 3 eV."),
M("Pourquoi ne gagne-t-on plus rien en dessous de 53 pm ?",["L'électron trop enfermé s'agite de plus en plus","Le proton repousse alors l'électron","L'électron est déjà collé au proton","La lumière ne peut plus sortir"],"L'agitation reprend plus d'énergie que l'attraction n'en donne."),
N("L'énergie d'agitation varie comme 1/r². Par combien est-elle multipliée si l'on divise le rayon par 2 ?",4,0,"","2 × 2 = 4 fois plus. L'attraction, elle, ne fait que doubler."),
N("Avec un noyau d'hélium, un électron libère 4 fois plus que 13,6 eV. Combien ?",13.6*4,.001,"eV","4 × 13,6 = 54,4 eV."),
M("Que dit le principe d'incertitude de Heisenberg ?",["Δx · Δp ≥ ħ/2","Δx + Δp = ħ","Δx · Δp = 0","Δx / Δp ≤ ħ"],"Plus la position est précise, plus l'impulsion est incertaine."),
N("Calcule r = 2A/B avec A = 3,81 et B = 14,4, en Å, au centième.",2*3.81/14.4,.005,"Å","7,62 / 14,4 ≈ 0,53 Å, soit 53 pm."),
N("Calcule l'énergie maximale libérée B²/(4A), au dixième.",(14.4*14.4)/4/3.81,.05,"eV","207,36 / 15,24 ≈ 13,6 eV."),
M("Que vaut ce raisonnement ?",["C'est un ordre de grandeur, confirmé par la théorie complète","C'est une preuve exacte et définitive","C'est une image sans aucun rapport avec la réalité","C'est un calcul valable pour tous les atomes"],"Avec plusieurs électrons, il faut tenir compte de leurs répulsions : le calcul devient bien plus difficile.")],
py:{t:"libérer le plus d'énergie",i:"Trouve la distance idéale, puis compare plusieurs noyaux.",
c:`A, B = 3.81, 14.4        # eV.Å² et eV.Å

def energie_liberee(r, Z=1):
    attraction = Z * B / r
    agitation = A / r ** 2
    return attraction - agitation  #@ ce que l'attraction donne, moins ce que l'agitation reprend

rayons = [k / 100000 for k in range(1000, 300000)]
for nom, Z in [("hydrogène H", 1), ("hélium He+", 2), ("lithium Li2+", 3)]:
    r = max(rayons, key=lambda x: energie_liberee(x, Z))  #@ rayon qui libère le plus d'énergie
    print(nom, ": rayon", round(100 * r, 1), "pm, énergie libérée", round(energie_liberee(r, Z), 1), "eV")`,
o:"quand la charge du noyau double, le rayon est divisé par 2 et l'énergie multipliée par 4. Vérifie-le avec Z = 10."}});

{const mur=(x,w)=>Re(x,60,w,210,'k','k',2),onde=(x0,p,a,b,A,seuil,w,tr)=>{let d='';const f=x=>{const t=p*26,env=Math.exp(-(((x-x0)/46)**2));return A*env*Math.sin(x*.42-t)};for(let x=a;x<=b;x+=1.5)d+=(d?'L':'M')+fx(x)+' '+fx(165-f(x));return Pa(d,'n','r',4)};
D(43,{t:"Bloquer les électrons avec le moins d'isolant",a:"Dans une puce, une couche isolante doit retenir les électrons. Plus elle est mince, plus la puce est performante. Jusqu'où peut-on l'amincir ?",
lab:{x:['Épaisseur','nm',.2,3,.1,3],y:['Blocage','zéros',1],f:d=>2*5.12*Math.sqrt(3)*d/Math.LN10,yr:[0,25],o:d=>[['Passage','1 sur 10'+String(Math.round(2*5.12*Math.sqrt(3)*d/Math.LN10)).split('').map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('')]],
m:d=>Math.abs(d-1.2)<.01?"Le minimum : 9 zéros, soit moins d'un électron sur un milliard, avec 1,2 nm.":d<1.2?"Trop mince : les électrons traversent par effet tunnel.":"Bien bloqué, mais tu utilises trop d'isolant. Amincis encore.",
d:d=>{const w=d*52,z=2*5.12*Math.sqrt(3)*d/Math.LN10,ok=z>=9,x=180-w/2;let g=Re(0,60,x,190,'u')+Re(180+w/2,60,360,190,'u')+Re(x,60,w,190,'y','k',3);for(let i=1;i<d/.3;i++)g+=Li(x+i*.3*52,60,x+i*.3*52,250,'g',1,'3 5');for(let i=0;i<5;i++)g+=Ci(x-26-(i%2)*16,84+i*36,8,'b','k',2)+Fl(x-14-(i%2)*16,84+i*36,x-2,84+i*36,'b',3);if(!ok)for(let i=0;i<Math.min(5,Math.ceil((9-z)*.8));i++)g+=Fl(180+w/2+4,84+i*36,180+w/2+44,84+i*36,'r',5);return g+Tx(180,42,'isolant : '+fr(d)+' nm',18)+Tx(180,290,ok?'les électrons sont retenus':'des électrons passent',19,ok?'v':'r')+Tx(180,322,'pointillés : couches d\u2019atomes',14)}},
g:{k:'min',r:"un blocage suffisant : moins d'un électron sur un milliard passe",b:"l'épaisseur minimale d'isolant",u:"nm",e:[["Départ : couche prudente",5,"Aucun risque, mais beaucoup trop épais."],["On amincit",3,"Toujours très loin du danger."],["Encore",2,"Le blocage reste des millions de fois meilleur que nécessaire."],["Réglage idéal",1.2,"Juste sous un électron sur un milliard."]],l:["Limite de l'effet tunnel",1.17,"Plus mince, les électrons traversent."],f:"De 5 à 1,2 nm pour le même service : 4 fois moins de matière, soit environ 4 couches d'atomes."},
v:2,alt:"Une onde quantique arrive sur une barrière et une petite partie la traverse",
an:{t:"De l'autre côté du mur",s:[
[7,"Une balle qui n'a pas assez d'énergie rebondit toujours. Le mur est infranchissable.",p=>{const q=(p*2)%1,x=q<.5?mx(30,160,q*2):mx(160,30,q*2-1);return mur(176,40)+Ci(x,165,14,'y','k',4)+Tx(196,300,'mur',16)}],
[9,"Un électron se comporte comme une onde. Elle diminue très vite dans le mur, mais s'il est mince, un petit reste ressort de l'autre côté.",p=>{const X=p*330-20;let g=Op(.35,mur(176,22));if(p<.55)g+=onde(X,p,10,174,48);if(p>.42){const k=ez(p,.42,.6),xb=176-(p-.5)*330;g+=onde(xb,-p,10,174,44*k)+onde(198+(p-.5)*300,p,200,350,13*k)}if(p>.38&&p<.72){let d='';for(let x=176;x<=198;x+=1)d+=(d?'L':'M')+x+' '+fx(165-40*Math.sin(Math.PI*cl(p,.38,.72))*Math.exp(-(x-176)/16));g+=Pa(d,'n','r',4)}return g+Tx(187,300,'mur mince',16)+(p>.75?Tx(290,100,'il est passé !',15,'r'):'')}],
[8,"L'épaisseur change tout. Pour cette barrière, chaque dixième de nanomètre en plus divise la chance de passer par environ 8.",p=>{const n=1+Math.min(3,Math.floor(p*4.4));return seq(n,i=>{const y=60+i*66,w=(i+1)*22,ch=['1 sur 8','1 sur 64','1 sur 512','1 sur 4 096'][i];return Fl(20,y,88,y,'r',5)+Re(96,y-24,w,48,'k')+Tx(96+w+14,y+6,ch,18,'k','start')})+Tx(180,326,'épaisseur : 0,1 à 0,4 nanomètre',15)}],
[9,"Le microscope à effet tunnel s'en sert : le courant varie tellement avec la distance qu'il révèle le relief des atomes.",p=>{const at=seq(9,i=>Ci(20+i*40,275,21,i===5?'r':'y','k',3)),x=mx(20,340,p),h=v=>{const k=((v+20)%40)-20;return Math.sqrt(Math.max(0,441-k*k))},y=275-Math.max(h(x-0),8)-24;let tr='';for(let v=20;v<=x;v+=2)tr+=(tr?'L':'M')+v+' '+fx(92-Math.max(h(v),8)*1.6+30);return at+Pa(`M${fx(x)} ${fx(y)}l-16 -58h32Z`,'k','k',2)+Li(x,y+4,x,y+20,'r',3,'2 6')+Pa(tr,'n','r',4)+Tx(180,30,'relief mesuré',16)}]]},
c:[["Le geste qui fait gagner","<p>Une balle est arrêtée par n'importe quel mur solide. Un électron est aussi une onde : elle s'affaiblit dans le mur, mais si le mur est mince, il en reste un peu de l'autre côté. C'est l'<b>effet tunnel</b>.</p><p>Bonne nouvelle : l'affaiblissement est <b>exponentiel</b>. Avec cet isolant, 0,13 nm de plus divise les fuites par 10. On peut donc viser juste : 1,2 nm suffit pour bloquer un milliard d'électrons moins un.</p>"],
["Une histoire vraie","<p>Au début des années 2000, les isolants des puces mesuraient environ 1,2 nm, soit quelques couches d'atomes. Impossible d'amincir encore : les fuites explosaient.</p><p>Les ingénieurs ont alors changé un <b>autre réglage</b>, le matériau. Un isolant à base d'hafnium donne le même effet électrique avec une couche plus épaisse, qui fuit beaucoup moins.</p>"],
["Quand on veut l'inverse","<p>Parfois, on cherche au contraire le maximum de passage. Le microscope à effet tunnel approche une pointe à moins d'un nanomètre d'une surface : le courant varie tellement avec la distance qu'on voit les atomes un par un. Et sans effet tunnel, les noyaux d'hydrogène ne fusionneraient pas au cœur du Soleil.</p>"]],
l:["une décroissance exponentielle","<p>Pour une particule d'énergie E face à une barrière de hauteur V > E et d'épaisseur d, la probabilité de passage est à peu près :</p><p class='eq'>T ≈ e^(−2κd), avec κ = √(2m(V − E))/ħ</p><p>Pour un électron, κ ≈ 5,12 × √(V − E) par nanomètre, avec V − E en eV. Pour V − E = 4 eV, κ ≈ 10,2 nm⁻¹ : chaque 0,1 nm multiplie T par e^(−2,05) ≈ 0,13.</p><p>La masse m est sous la racine : une particule lourde passe beaucoup moins bien. Pour une balle, l'exposant est si gigantesque que cela n'arrivera jamais.</p><p>La formule vaut pour une barrière assez épaisse (κd nettement plus grand que 1) ; pour les barrières très minces, il faut un calcul exact.</p>"],
r:["Un isolant trop mince laisse passer des électrons par effet tunnel.","L'affaiblissement est exponentiel : une épaisseur minuscule suffit, si on la choisit juste.","Arrivé à la limite, on change de matériau."],
m:"Regarde la lumière traverser une, puis deux, puis trois feuilles de papier. Est-elle divisée par le même nombre à chaque feuille ? C'est aussi une décroissance exponentielle.",
q:[M("Pourquoi un électron peut-il traverser un mur très mince ?",["Il se comporte aussi comme une onde","Il est assez dur pour le percer","Il est plus rapide que la lumière","Il contourne le mur par le côté"],"L'onde s'affaiblit dans le mur sans s'annuler complètement."),
M("Quel est le but fixé dans ce défi ?",["Laisser passer moins d'un électron sur un milliard","Utiliser la couche la plus épaisse possible","Laisser passer tous les électrons","Faire chauffer la puce au minimum"],"Le but est fixé, et on minimise la ressource : l'épaisseur."),
N("Dans l'animation, chaque 0,1 nm divise la chance de passer par 8. Par combien est-elle divisée pour 0,2 nm ?",64,0,"","8 × 8 = 64."),
N("On passe de 5 nm à 1,2 nm. Combien de nanomètres économise-t-on, au dixième ?",3.8,0,"nm","5 − 1,2 = 3,8 nm."),
M("Que se passe-t-il à 0,8 nm ?",["Trop d'électrons traversent","Plus aucun électron ne passe","La puce devient plus économe","L'isolant devient plus solide"],"On est passé sous la limite de 1,17 nm : le but n'est plus atteint."),
M("Qu'ont fait les ingénieurs une fois la limite atteinte ?",["Ils ont changé de matériau","Ils ont supprimé l'isolant","Ils ont ralenti les électrons","Ils ont agrandi toutes les puces"],"Quand un réglage est au bout, on en cherche un autre."),
M("Quelle formule donne à peu près la probabilité de passage ?",["T ≈ e^(−2κd)","T ≈ 1/d","T ≈ 1 − κd","T ≈ κ/d²"],"La décroissance est exponentielle, bien plus rapide qu'en 1/d."),
N("Calcule κ = 5,12 × √4 pour une barrière de 4 eV, au dixième.",10.24,.06,"nm⁻¹","5,12 × 2 = 10,24, soit 10,2 nm⁻¹."),
N("Pour T = 10⁻⁹ avec κ = 8,87 nm⁻¹, calcule d = ln(10⁹)/(2κ), au centième. (ln 10⁹ ≈ 20,72)",20.72/17.74,.01,"nm","20,72 / 17,74 ≈ 1,17 nm."),
N("Avec κ = 5,12 nm⁻¹ et d = 0,5 nm, calcule T en %, au dixième.",100*Math.exp(-5.12),.03,"%","e^(−5,12) ≈ 0,0060, soit 0,6 %.")],
py:{t:"jusqu'où peut-on amincir un isolant ?",i:"Calcule la probabilité de passage selon l'épaisseur, puis trouve l'isolant le plus mince qui laisse passer moins d'un électron sur un milliard.",
c:`from math import exp, sqrt

def kappa(barriere_eV, masse=1.0):
    return 5.12 * sqrt(masse * barriere_eV)      # par nanomètre, masse en masses d'électron

def passage(d, barriere_eV, masse=1.0):
    return exp(-2 * kappa(barriere_eV, masse) * d)  #@ formule e^(-2 κ d)

for d in (0.1, 0.2, 0.5, 1.0, 2.0):
    print(d, "nm : électron", format(passage(d, 4), ".1e"), " proton", format(passage(d, 4, 1836), ".1e"))

d = 0.0
while passage(d, 3) > 1e-9:  #@ tant qu'il passe plus d'un électron sur un milliard
    d += 0.001
print("Isolant le plus mince :", round(d, 2), "nm, soit environ", round(d / 0.3), "couches d'atomes")`,
o:"un proton, 1 836 fois plus lourd, ne passe presque jamais. Que devient l'épaisseur minimale si la barrière monte à 9 eV ?"}})}

{let sg=12345;const r=()=>{sg=(sg+0x6D2B79F5)|0;let t=Math.imul(sg^(sg>>>15),1|sg);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296};
const Gr=Array.from({length:900},(_,i)=>{if(r()<.1)return[20+r()*320,20+r()*270];for(;;){const x=r()*2.6-1.3,y=r()*2.6-1.2;if((x*x+y*y-1)**3-x*x*y**3<=0)return[180+x*112,166-y*112]}});
D(44,{t:"Mesurer plus avec moins de lumière",a:"Pour photographier une cellule vivante sans l'abîmer, il faut très peu de lumière. Mais peu de photons, c'est une image floue. Peut-on tricher ?",
g:{k:'min',r:"une mesure à 1 % près",b:"le moins de photons",e:[["Départ : photons séparés",10000,"L'erreur baisse en racine carrée."],["Groupes de 10 photons intriqués",1000,"100 groupes suffisent."],["Réglage idéal : 100 photons intriqués ensemble",100,"En théorie, sans perdre un seul photon."]],l:["Limite de Heisenberg",100,"L'erreur ne peut pas descendre sous 1/N."],f:"Jusqu'à 100 fois moins de lumière pour la même précision."},alt:"Des photons arrivent un par un et dessinent peu à peu un cœur",
an:{t:"L'image se construit photon par photon",s:[
[10,"Les photons arrivent un par un, au hasard. Avec 20, on ne voit rien. Avec 900, la forme est évidente.",p=>{const n=Math.max(1,Math.floor(900**ez(p,0,.95)));return Re(10,10,340,290,'#1d1b3a','k',3,8)+Gr.slice(0,n).map(q=>Ci(q[0],q[1],2.6,'#ffd23f')).join('')+Tx(180,326,n+' photon'+(n>1?'s':''),19)}],
[8,"La précision progresse lentement : pour diviser l'erreur par 2, il faut 4 fois plus de photons.",p=>[[25,20],[100,10],[400,5]].map((r,i)=>{const o=ez(p,i*.27,i*.27+.2);return Op(o,Tx(20,56+i*98,r[0]+' photons',18,'k','start')+Re(20,68+i*98,r[1]*11*o,32,i===2?'r':'y','k',3)+Tx(32+r[1]*11,91+i*98,'erreur '+r[1]+' %',17,'k','start'))}).join('')],
[9,"Des photons intriqués, qui agissent en équipe, peuvent faire beaucoup mieux : en théorie, 2 fois plus de photons, 2 fois moins d'erreur.",p=>{const X=v=>45+v*2.9,Y=v=>290-v*2.5,b=mx(1,100,ez(p,.05,.75));return Li(45,290,345,290)+Li(45,290,45,30)+Cb(v=>100/Math.sqrt(v),1,b,X,Y,'k',4)+Cb(v=>100/v,1,b,X,Y,'r',4)+Tx(340,318,'photons : 1 à 100',15,'k','end')+Tx(56,34,'erreur',15,'k','start')+Op(ez(p,.7,.8),Tx(X(70),Y(17)-8,'séparés : 10 %',16)+Tx(X(66),Y(1.5)-12,'intriqués : 1 %',16,'r'))}]]},
c:[["Le hasard s'efface lentement","<p>Chaque photon apporte une petite information, avec du hasard. En additionnant beaucoup de photons, les écarts se compensent. Mais lentement : l'erreur diminue comme 1 divisé par la <b>racine carrée</b> du nombre.</p><p>100 photons : 10 % d'erreur. Pour descendre à 1 %, il en faut 10 000. Cette règle vaut aussi pour un sondage ou pour des lancers de dés.</p>"],
["Travailler en équipe","<p>Deux photons <b>intriqués</b> ne se comportent pas comme deux individus, mais comme un seul système. En théorie, un groupe de 100 photons bien préparé atteint 1 % d'erreur, là où il en faudrait 10 000 séparés.</p><p>C'est la limite ultime autorisée par la physique : la limite de Heisenberg. En pratique, ces états sont très fragiles, et le moindre photon perdu ruine une grande partie de l'avantage.</p>"],
["Écouter l'Univers","<p>Les détecteurs d'ondes gravitationnelles LIGO et Virgo mesurent des déplacements plus petits qu'un proton. Pour gagner en précision sans augmenter la puissance de leurs lasers, ils utilisent depuis 2019 une lumière quantique dite <b>comprimée</b>, au bruit réduit.</p>"]],
l:["de la limite standard à Cramér-Rao","<p>Pour N mesures indépendantes d'écart type σ, l'écart type de la moyenne est σ/√N. C'est la <b>limite standard</b>. Avec des sondes intriquées, on peut viser 1/N : la <b>limite de Heisenberg</b>.</p><p>Existe-t-il un plancher général ? Oui. Pour toute estimation sans biais d'une grandeur θ à partir de ν mesures :</p><p class='eq'>Var(θ) ≥ 1/(ν F)</p><p>C'est la borne de <b>Cramér-Rao</b>. F est l'information de Fisher : elle mesure à quel point le résultat change quand θ change un peu. En physique quantique, on la maximise sur toutes les mesures possibles, et on obtient F<sub>Q</sub>.</p><p>Pour N photons séparés, F<sub>Q</sub> est proportionnelle à N. Pour N photons intriqués au mieux, à N². Voilà d'où vient le gain.</p>"],
r:["Quatre fois plus de mesures ne divisent l'erreur que par deux.","L'intrication permet, en théorie, de diviser l'erreur par N au lieu de √N.","La borne de Cramér-Rao fixe la meilleure précision possible."],
m:"Lance une pièce 10 fois, puis 40 fois. Compare les écarts à 50 % de piles. Demande à d'autres de le faire et compare les dispersions.",
q:[M("Pourquoi une photo prise dans le noir est-elle granuleuse ?",["Trop peu de photons sont arrivés","Les photons sont trop gros la nuit","L'appareil bouge toujours la nuit","Le noir abîme le capteur"],"Avec peu de photons, le hasard des arrivées est visible."),
N("On utilise 4 fois plus de photons séparés. Par combien l'erreur est-elle divisée ?",2,0,"","√4 = 2."),
N("L'erreur vaut 1/√N. Combien en % pour N = 100 ?",10,0,"%","1 / √100 = 1/10 = 10 %."),
N("Combien de photons séparés faut-il pour une erreur de 1 % ?",10000,0,"","1/√N = 1/100 donne √N = 100, donc N = 10 000."),
M("Pourquoi vouloir utiliser peu de photons ?",["Pour ne pas abîmer un objet fragile","Pour rendre l'image plus colorée","Pour aller plus vite que la lumière","Pour agrandir l'objet observé"],"Une cellule vivante ou un tableau ancien supportent mal une forte lumière."),
M("Qu'est-ce que des photons intriqués ?",["Des photons qui forment un seul système","Des photons plus rapides que les autres","Des photons de même couleur que l'objet","Des photons collés par une force magnétique"],"On ne peut pas décrire l'un sans l'autre."),
N("Avec des photons intriqués au mieux, l'erreur vaut 1/N. Combien en faut-il pour 1 % ?",100,0,"","1/N = 1/100 donne N = 100, au lieu de 10 000."),
N("Pour N = 25, par combien l'erreur séparée (1/√N) dépasse-t-elle l'erreur intriquée (1/N) ?",5,0,"","(1/5) ÷ (1/25) = 5, soit √N."),
M("Que dit la borne de Cramér-Rao ?",["La variance est au moins 1/(νF)","La variance est toujours nulle","La variance est au plus 1/(νF)","La variance ne dépend pas de ν"],"C'est un plancher : aucune méthode sans biais ne fait mieux."),
N("Avec ν = 50 mesures et F = 4, quel est l'écart type minimal, au centième ? Calcule 1/√200.",1/Math.sqrt(200),.002,"","1 / 14,14 ≈ 0,071, soit 0,07 au centième.")],
py:{t:"vérifier la loi en racine carrée",i:"Simule des mesures bruitées et compare l'erreur observée avec la prévision 1/√N.",
c:`import random
from math import sqrt

random.seed(1)
VRAI = 0.3            # probabilité à estimer

def estimation(n):
    succes = sum(random.random() < VRAI for _ in range(n))
    return succes / n  #@ fréquence observée

def erreur_typique(n, repetitions=2000):
    ecarts = [(estimation(n) - VRAI) ** 2 for _ in range(repetitions)]
    return sqrt(sum(ecarts) / repetitions)

for n in (10, 40, 160, 640):
    prevue = sqrt(VRAI * (1 - VRAI) / n)  #@ racine de p (1 - p) / n
    print(n, "mesures : erreur observée", round(erreur_typique(n), 4), "borne de Cramér-Rao", round(prevue, 4))`,
o:"l'erreur est divisée par 2 quand n est multiplié par 4, et l'estimation atteint la borne de Cramér-Rao : aucune autre méthode sans biais ne ferait mieux."}})}

{const th=Math.asin(1/8),PG=k=>100*Math.sin((2*k+1)*th)**2,t8=Math.asin(1/Math.sqrt(8));
const amps=k=>{const a=(2*k+1)*t8;return Array.from({length:8},(_,i)=>i===5?Math.sin(a):Math.cos(a)/Math.sqrt(7))};
const bar=(A,moy)=>{const Y=v=>170-v*135;return Li(20,170,340,170,'k',3)+A.map((v,i)=>Re(30+i*39,Math.min(170,Y(v)),28,Math.abs(v)*135,i===5?'r':'y','k',3)).join('')+(moy!==undefined?Li(20,Y(moy),340,Y(moy),'u',3,'7 6')+Tx(180,262,'pointillés : la moyenne',14,'u'):'')};
const mel=(a,b,t)=>a.map((v,i)=>mx(v,b[i],t)),moy=a=>a.reduce((s,v)=>s+v,0)/8,fl=a=>a.map((v,i)=>i===5?-v:v);
D(45,{t:"Chercher une aiguille : l'algorithme de Grover",a:"Un objet est caché dans l'une des 64 boîtes. En les ouvrant une à une, il faut 32 essais en moyenne. Un ordinateur quantique peut n'en demander que 6.",
g:{k:'min',r:"un objet caché dans 64 boîtes",b:"le moins d'essais",e:[["Départ : ouvrir une à une, au pire",63,"Le dernier objet se déduit."],["Ouvrir une à une, en moyenne",32,"Avec un peu de chance."],["Réglage idéal : Grover, sur machine quantique",6,"Puis une mesure, juste dans 99,7 % des cas."]],l:["Limite prouvée",6,"Aucune recherche sans indice n'atteint cette réussite en moins d'étapes."],f:"De 32 à 6 étapes. Pour un million de boîtes : de 500 000 à 785."},
lab:{x:['Nombre d\u2019étapes','',0,14,1,1],y:['Chance de réussir','%'],disc:true,f:PG,yr:[0,100],
m:k=>k==6?"Le sommet : 99,7 % de chances. Il faut s'arrêter exactement là.":k<6?"La bonne réponse se renforce à chaque étape.":k<13?"Trop d'étapes : la chance redescend. En faire plus fait du mal.":"Presque revenu au départ : elle va remonter.",
d:k=>{const p=PG(k)/100;return seq(64,i=>{const q=i===37?p:(1-p)/63,x=36+(i%8)*36,y=20+Math.floor(i/8)*36;return Re(x,y,31,31,'b','k',2,5)+Op(Math.min(1,.06+q*(i===37?1:14)),Re(x+3,y+3,25,25,i===37?'r':'y','n',0,3))})+Tx(180,330,'boîte rouge : '+fr(PG(k),1)+' %',18)}},
an:{t:"Une étape de Grover, sur 8 boîtes",s:[
[6,"Au départ, les 8 réponses ont la même amplitude. Mesurer maintenant reviendrait à choisir au hasard.",p=>bar(amps(0).map((v,i)=>v*ez(p,i*.05,i*.05+.3)))+Tx(180,300,'chance de la bonne boîte : 12,5 %',17)],
[7,"Premier geste : la machine retourne le signe de la bonne réponse, sans que personne ne la voie.",p=>bar(mel(amps(0),fl(amps(0)),ez(p,.2,.6)))+Tx(180,300,'même chance, mais signe inversé',17)],
[8,"Second geste : chaque barre est renvoyée de l'autre côté de la moyenne. La bonne réponse grandit, les autres diminuent.",p=>{const a=fl(amps(0)),m=moy(a);return bar(mel(a,amps(1),ez(p,.35,.8)),p<.9?m:undefined)+Tx(180,300,p>.8?'chance de la bonne boîte : 78 %':'miroir autour de la moyenne',17)}],
[9,"On recommence : 95 % après deux étapes. Mais une étape de trop, et la chance retombe à 33 %.",p=>{const k=p<.5?1:2,a=amps(k),b=amps(k+1),q=p<.5?p*2:p*2-1;return bar(mel(a,b,ez(q,.1,.5)))+Tx(180,300,p<.25?'étape 2…':p<.5?'étape 2 : 95 %':p<.75?'étape 3…':'étape 3 : 33 %',19,p>.75?'r':'k')}]]},
c:[["Renforcer la bonne réponse","<p>Un ordinateur quantique peut mettre les 64 réponses en <b>superposition</b>. Mais si on le mesure aussitôt, il en donne une au hasard. L'algorithme de Lov Grover (1996) répète un geste qui renforce la bonne réponse et affaiblit les autres.</p><p>Après 6 étapes, la bonne boîte sort dans 99,7 % des cas.</p>"],
["Une étape de trop","<p>Après le sommet, la chance <b>redescend</b>. À 12 étapes, elle est presque nulle. C'est un vrai optimum : ni trop, ni trop peu. En classique, chercher plus longtemps ne nuit jamais. En quantique, si.</p>"],
["Ce que cela ne fait pas","<p>On lit parfois qu'un ordinateur quantique « essaie tout en même temps et voit la réponse ». C'est faux : une mesure ne donne qu'un seul résultat. Le gain vient de l'art d'organiser les amplitudes.</p><p>Et ce gain a une limite prouvée : pour N boîtes, il faut environ √N étapes, jamais beaucoup moins.</p><p><b>Bilan du module 9 :</b> grains de lumière, atome, tunnel, mesure, recherche. Le monde quantique a lui aussi ses minimums infranchissables.</p>"]],
l:["une rotation, et un nombre d'étapes optimal","<p>L'état se décrit dans un plan : un axe pour la bonne réponse, un axe pour toutes les autres. Au départ, il fait avec l'axe des mauvaises réponses un angle θ tel que sin θ = 1/√N. Chaque étape le fait tourner de 2θ. Après k étapes :</p><p class='eq'>P(k) = sin²((2k + 1)θ)</p><p>Le sommet est atteint quand (2k + 1)θ ≈ 90°, donc :</p><p class='eq'>k ≈ (π/4)√N</p><p>Pour N = 64, θ ≈ 7,18° et k = 6 donne P ≈ 99,7 %. Pour un million, environ 785 étapes au lieu de 500 000 en moyenne.</p><p>Bennett, Bernstein, Brassard et Vazirani ont prouvé qu'aucun algorithme quantique ne peut faire mieux que de l'ordre de √N pour une recherche sans indice.</p>"],
r:["Grover renforce la bonne réponse étape par étape.","Il y a un nombre d'étapes optimal, environ (π/4)√N ; au-delà, la chance redescend.","Ce gain en racine carrée est prouvé imbattable pour une recherche sans indice."],
m:"Demande à quelqu'un de cacher un papier dans un livre de 100 pages. Compte tes essais. Combien d'étapes un ordinateur quantique idéal ferait-il ?",
q:[N("Un objet est dans l'une de 100 boîtes. Combien en ouvre-t-on en moyenne, à peu près, avant de le trouver ?",50,1,"","En moyenne, on le trouve vers la moitié : environ 50 (50,5 exactement)."),
M("Que se passe-t-il si l'on fait trop d'étapes de Grover ?",["La chance de réussir redescend","La chance reste à son maximum","La boîte change de place","L'ordinateur trouve deux objets"],"Il faut s'arrêter au bon moment."),
N("Le nombre d'étapes est proche de la racine carrée du nombre de boîtes. Quelle est la racine carrée de 10 000 ?",100,0,"","100 × 100 = 10 000."),
M("Que donne la mesure d'un ordinateur quantique ?",["Un seul résultat","Tous les résultats en même temps","La moyenne des résultats","Toujours le bon résultat"],"L'algorithme sert à rendre le bon résultat très probable avant de mesurer."),
M("Que fait une étape de Grover ?",["Elle renforce la bonne réponse et affaiblit les autres","Elle ouvre toutes les boîtes une par une","Elle supprime la moitié des boîtes","Elle copie la bonne réponse dans toutes les boîtes"],"Elle retourne un signe, puis fait un miroir autour de la moyenne."),
N("Révision, effet tunnel : chaque 0,1 nm divise la chance par 8. Par combien est-elle divisée pour 0,4 nm ?",4096,0,"","8 × 8 × 8 × 8 = 4 096."),
N("Pour N = 64, sin θ = 1/8. Combien vaut θ, en degrés, au dixième ?",th*180/Math.PI,.06,"degrés","arcsin(0,125) ≈ 7,2° (7,18°)."),
N("Calcule (π/4)√64, puis prends l'entier qui donne la meilleure chance dans le schéma.",6,0,"étapes","(π/4) × 8 ≈ 6,28, et le sommet est à 6 étapes."),
N("Combien d'étapes environ pour un million de boîtes ? Calcule (π/4) × 1 000.",785.4,2,"étapes","0,7854 × 1 000 ≈ 785 étapes."),
M("Pourquoi ne trouvera-t-on pas de recherche quantique beaucoup plus rapide sans indice ?",["Une borne de l'ordre de √N est démontrée","Les ordinateurs quantiques sont trop froids","Personne n'a encore essayé","Les boîtes sont trop nombreuses"],"C'est un théorème, pas un manque d'imagination.")],
py:{t:"simuler Grover sur ton ordinateur",i:"Un ordinateur ordinaire peut simuler un petit ordinateur quantique : il garde une liste d'amplitudes. Complète les deux gestes.",
c:`from math import sqrt, pi

N, cachee = 64, 37
amplitudes = [1 / sqrt(N)] * N

meilleur = (0, 0)
for etape in range(1, 15):
    amplitudes[cachee] = -amplitudes[cachee]  #@ geste 1 : change le signe de la bonne réponse
    moyenne = sum(amplitudes) / N
    amplitudes = [2 * moyenne - a for a in amplitudes]  #@ geste 2 : pour chaque a, son symétrique autour de la moyenne
    chance = amplitudes[cachee] ** 2
    meilleur = max(meilleur, (chance, etape))
    print("étape", etape, ":", round(100 * chance, 1), "%", "#" * round(40 * chance))

print("Meilleur arrêt :", meilleur[1], "étapes. Prévision :", round(pi / 4 * sqrt(N), 2))`,
o:"essaie N = 256 et N = 1024. Simuler devient vite lourd : pour 50 qubits, il faudrait garder plus d'un million de milliards d'amplitudes."}})}
