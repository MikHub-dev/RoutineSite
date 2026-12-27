/* Module 3 : les chemins */
D(11,{t:"Passer par la rivière : l'astuce du miroir",a:"Tu pars de A, tu dois remplir ta gourde à la rivière, puis rejoindre B. À quel endroit de la rive faut-il s'arrêter pour marcher le moins ?",
g:{k:'min',r:"le passage par la rivière puis l'arrivée en B",b:"le trajet le plus court",u:"km",e:[["Départ : s'arrêter en face de B",12.3,"On marche longtemps de travers, puis on remonte."],["S'arrêter à mi-chemin",10.3,"Déjà bien plus court."],["Réglage idéal : à 1,5 km",10,"Les deux angles avec la rive sont égaux."]],l:["Limite prouvée",10,"La ligne droite de A au reflet de B."],f:"De 12,3 à 10 km, trouvés d'un seul trait de crayon."},
lab:{g:"Choisis le point sur la rive",x:['Point de la rive','km',0,6,.1,4.5],y:['Trajet total','km'],f:x=>Math.hypot(x,2)+Math.hypot(6-x,6),yr:[8,14],
m:x=>Math.abs(x-1.5)<.06?"Le minimum : 10 km. A, ce point et le reflet de B sont alignés.":x<1.5?"Trop près de A : le second trajet s'allonge.":"Trop loin : tu fais un détour avant de repartir vers B.",
d:x=>{const X=v=>30+v*48,Y=v=>170-v*23,k=Math.abs(x-1.5)<.06;return Re(0,158,360,24,'u')+Tx(300,177,'rivière',15,'b')+Li(X(x),170,X(6),Y(-6),k?'v':'g',3,'6 7')+Li(X(6),Y(6),X(6),Y(-6),'g',1.5,'3 6')+Li(X(0),Y(2),X(x),170,'r',5)+Li(X(x),170,X(6),Y(6),'r',5)+Ci(X(0),Y(2),9,'k')+Tx(X(0),Y(2)-16,'A',19)+Ci(X(6),Y(6),9,'k')+Tx(X(6)-20,Y(6)-8,'B',19)+Ci(X(6),Y(-6),8,'b','k')+Tx(X(6)-16,Y(-6)+18,'reflet de B',15,'k','end')+Ci(X(x),170,8,'y','k')},},
c:[["Remplacer un chemin brisé par une ligne droite","<p>A est à 2 km de la rive, B à 6 km, et ils sont séparés de 6 km le long de la rivière. En s'arrêtant juste en face de A, on marche 10,5 km. En s'arrêtant 1,5 km plus loin, seulement <b>10 km</b>.</p><p>L'astuce : imagine le reflet de B dans la rivière. Aller d'un point de la rive à B ou à son reflet, c'est la même distance. Le chemin le plus court vers le reflet est une ligne droite : elle coupe la rive au bon endroit.</p>"],
["Le miroir fait pareil","<p>Au meilleur point, les deux morceaux du trajet font le <b>même angle</b> avec la rive. C'est exactement ce que fait la lumière sur un miroir : l'angle d'arrivée est égal à l'angle de départ. Héron d'Alexandrie l'avait expliqué il y a près de deux mille ans : le rayon réfléchi prend le trajet le plus court.</p>"],
["Une astuce vaut mille essais","<p>Tu pourrais essayer tous les points de la rive. L'astuce du miroir donne la réponse d'un seul trait, et elle la <b>prouve</b>. Transformer un problème nouveau en un problème déjà résolu est l'une des armes les plus puissantes des mathématiques : le minimum d'effort pour le maximum de résultat.</p>"]],
l:["deux preuves pour le même point","<p><b>Par la géométrie.</b> Soit B' le symétrique de B et M un point de la rive. MB = MB', donc AM + MB = AM + MB'. D'après l'inégalité triangulaire, AM + MB' ≥ AB', avec égalité si et seulement si M est sur le segment [AB'].</p><p>La longueur minimale est donc AB' :</p><p class='eq'>√(6² + (2 + 6)²) = √100 = 10</p><p><b>Par l'analyse.</b> L(x) = √(x² + 4) + √((6 − x)² + 36). La dérivée s'annule quand x/√(x² + 4) = (6 − x)/√((6 − x)² + 36) : les deux angles sont égaux.</p><p>Avec Thalès : x/2 = (6 − x)/6, donc x = 1,5.</p>"],
r:["Le plus court chemin entre deux points est la ligne droite.","Un symétrique transforme un trajet brisé en ligne droite.","Au meilleur point, les angles sont égaux, comme pour la lumière sur un miroir."],
m:"Pose un petit miroir à plat sur une table et demande à quelqu'un de tenir un objet. Trouve le point du miroir où tu vois l'objet : c'est le point du plus court trajet.",
q:[M("Quelle est l'idée de l'astuce du miroir ?",["Remplacer B par son symétrique","Déplacer A sur la rive","Choisir toujours le milieu de la rive","Mesurer tous les trajets possibles"],"La distance d'un point de la rive à B est la même qu'à son symétrique. Le trajet brisé devient une ligne droite."),
M("Quel est le plus court chemin entre deux points sur une feuille plane ?",["Le segment de droite","Un arc de cercle","Une ligne brisée","Cela dépend de la feuille"],"C'est la ligne droite. Toute l'astuce consiste à se ramener à elle."),
N("Au meilleur point, on marche 2,5 km de A à la rive puis 7,5 km jusqu'à B. Quel est le total ?",10,0,"km","2,5 + 7,5 = 10 km."),
N("A et B sont tous deux à 3 km de la rive, et séparés de 8 km le long de celle-ci. À quelle distance du point en face de A faut-il s'arrêter ?",4,0,"km","La situation est symétrique : le meilleur point est au milieu, à 8 ÷ 2 = 4 km."),
N("Quelle est alors la longueur du trajet ? (Pense au triangle 3-4-5.)",10,0,"km","Chaque moitié est l'hypoténuse d'un triangle de côtés 3 et 4 : 5 km. Total : 5 + 5 = 10 km."),
M("Un rayon de lumière arrive sur un miroir. Que peut-on dire des angles ?",["L'angle de départ égale l'angle d'arrivée","L'angle de départ est toujours droit","L'angle de départ est deux fois plus grand","Il n'y a aucune règle"],"C'est la loi de la réflexion : elle correspond au trajet le plus court qui touche le miroir."),
N("En s'arrêtant juste en face de A (à 0 km), le trajet vaut 2 + √(6² + 6²). Combien de kilomètres, au dixième ?",2+Math.sqrt(72),.06,"km","√72 ≈ 8,49, donc le total vaut environ 10,49 km, soit 10,5 km au dixième."),
N("A est à 1 km de la rive, B à 3 km, séparés de 4 km. Quelle est la longueur minimale, au centième ?",Math.sqrt(32),.02,"km","AB' = √(4² + (1 + 3)²) = √32 ≈ 5,66 km."),
N("Dans ce cas, à quelle distance du point en face de A faut-il s'arrêter ?",1,0,"km","Thalès : x/1 = (4 − x)/3, donc 3x = 4 − x et x = 1 km."),
M("Quel résultat prouve que l'astuce donne bien le minimum ?",["L'inégalité triangulaire","Le théorème de Thalès","La formule du discriminant","Le théorème des valeurs intermédiaires"],"AM + MB' ≥ AB', avec égalité quand M est sur [AB']. Thalès sert seulement à placer le point.")],
py:{t:"vérifier l'astuce du miroir",i:"Compare la recherche par essais avec la formule du symétrique.",
c:`from math import hypot

a, b, d = 2, 6, 6     # distances de A et B à la rive, écart entre eux

def trajet(x):
    return hypot(x, a) + hypot(d - x, b)  #@ distance de A au point, plus distance du point à B

points = [k / 1000 for k in range(0, 1000 * d + 1)]
meilleur = min(points, key=trajet)
print("Par essais  :", meilleur, "km, trajet", round(trajet(meilleur), 5))

x_miroir = d * a / (a + b)
longueur = hypot(d, a + b)  #@ longueur du segment entre A et le reflet de B
print("Par miroir  :", x_miroir, "km, trajet", longueur)`,
o:"6 001 essais d'un côté, une ligne de l'autre, même réponse. Change a, b et d pour vérifier que cela marche toujours."}});

{const X=v=>30+v*7.5,Y=v=>160-v*6.5,TT=x=>Math.hypot(x,20)/6+Math.hypot(40-x,20)/1.5,scn=()=>Re(0,20,360,140,'y')+Re(0,160,360,150,'u')+Tx(330,42,'sable',15,'o','end')+Tx(20,300,'eau',15,'b','start');
const pos=(x,s)=>{const t1=Math.hypot(x,20)/6,t2=Math.hypot(40-x,20)/1.5;if(s<t1){const k=s/t1;return[x*k,20-20*k]}const k=Math.min(1,(s-t1)/t2);return[x+(40-x)*k,-20*k]};
const ray=(p,x1,y1,xm,ym,x2,y2,c='r')=>{const k=cl(p,0,.45),q=cl(p,.45,.9);return Li(x1,y1,mx(x1,xm,k),mx(y1,ym,k),c,5)+(q>0?Li(xm,ym,mx(xm,x2,q),mx(ym,y2,q),c,5):'')};
D(12,{t:"Le maître-nageur et le rayon de lumière",a:"Quelqu'un appelle à l'aide dans l'eau, au loin sur le côté. On court plus vite qu'on ne nage. Le meilleur trajet n'est pas la ligne droite.",
g:{k:'min',r:"le même baigneur à secourir",b:"le moins de temps",u:"s",e:[["Départ : tout droit",23.6,"Trop de nage, la partie lente."],["Le plus de sable possible",20.8,"On nage le minimum, mais on court trop."],["Réglage idéal : entrer à 35,6 m",20.5,"Le meilleur partage."]],l:["Limite",20.5,"Le chemin que suivrait la lumière."],f:"3 secondes gagnées sans courir ni nager plus vite."},alt:"Trois sauveteurs partent en même temps par trois trajets",
an:{t:"Le trajet le plus rapide",s:[
[9,"Course à 6 m/s, nage à 1,5 m/s. La ligne droite prend 23,6 s, le détour maximal par le sable 20,8 s, le bon compromis 20,5 s.",p=>{const s=p*25;let g=scn();[[20,'k'],[40,'g'],[35.6,'r']].forEach(([x,c])=>{const q=pos(x,s);g+=Li(X(0),Y(20),X(x),160,c==='g'?'o':c==='k'?'o':c,c==='r'?4:2,c==='r'?'':'5 6')+Li(X(x),160,X(40),Y(-20),c==='r'?'r':'b',c==='r'?4:2,c==='r'?'':'5 6');g+=Ci(X(q[0]),Y(q[1]),c==='r'?11:8,c==='r'?'r':c==='k'?'o':'b','b',2)});return g+Ci(X(40),Y(-20),12,'n','b',4)+Tx(180,334,'chronomètre : '+fr(Math.min(s,23.6),1)+' s',17)}],
[7,"La lumière avance moins vite dans l'eau que dans l'air. Comme le maître-nageur, elle change de direction en traversant la surface.",p=>Re(0,165,360,175,'u')+Tx(345,60,'air : 300 000 km/s',16,'k','end')+Tx(20,320,'eau : 225 000 km/s',16,'b','start')+Li(180,60,180,300,'g',2,'5 6')+ray(p,60,45,180,165,255,284)+(p>.55?Op(.7,Li(180,165,290,275,'b',2,'5 6'))+Tx(318,262,'tout droit',14,'b'):'')],
[8,"Dans une fibre optique, le rayon arrive si rasant qu'il ne peut plus sortir : il rebondit et file jusqu'au bout.",p=>{const pts=[[0,190],[50,130],[130,226],[210,130],[290,226],[370,130]];let g=Re(0,120,360,116,'y','k',5);let r=p*5.2,l=[pts[0]];for(let i=0;i<5&&r>0;i++){const k=Math.min(1,r);l.push([mx(pts[i][0],pts[i+1][0],k),mx(pts[i][1],pts[i+1][1],k)]);r-=1}const e=l[l.length-1];return g+Po(l,'r',5)+Ci(e[0],e[1],9,'r')+Tx(180,90,'verre',17)+Tx(180,275,'air tout autour',17)}]]},
c:[["Courir plus pour nager moins","<p>La ligne droite est le trajet le plus <b>court</b>, pas le plus <b>rapide</b>. Comme on court quatre fois plus vite qu'on ne nage, chaque mètre de nage évité vaut quatre mètres de course.</p><p>Mais courir jusqu'en face de la personne allonge trop la course. Le meilleur point d'entrée est entre les deux : beaucoup de sable, juste ce qu'il faut d'eau.</p>"],
["La lumière gagne la même course","<p>En passant de l'air à l'eau, la lumière ralentit. Elle suit alors le même genre de trajet brisé : c'est la <b>réfraction</b>. Voilà pourquoi une paille semble cassée dans un verre et pourquoi une piscine paraît moins profonde qu'elle ne l'est.</p><p>Le mathématicien Pierre de Fermat l'a résumé au XVIIe siècle : entre deux points, la lumière suit le trajet dont la durée est la plus courte.</p>"],
["Personne ne lui a dit le chemin","<p>La lumière ne réfléchit pas avant de partir. Elle est une onde qui explore tous les trajets voisins. Autour du trajet le plus rapide, les ondes arrivent ensemble et se renforcent. Ailleurs, elles se brouillent et s'annulent. Le trajet optimal est celui qui reste visible.</p>"]],
l:["de Fermat à Snell-Descartes","<p>Durée du trajet, si x est le point d'entrée dans l'eau :</p><p class='eq'>T(x) = √(x² + a²)/v₁ + √((d − x)² + b²)/v₂</p><p>En annulant la dérivée, on obtient sin i / v₁ = sin r / v₂. Avec l'indice n = c/v, c'est la loi de Snell-Descartes :</p><p class='eq'>n₁ sin i = n₂ sin r</p><p>Pour l'eau, n ≈ 1,33 ; pour le verre, n ≈ 1,5.</p><p>En sortant du verre vers l'air, l'angle limite vérifie sin i = 1/1,5. Au-delà, plus rien ne sort : c'est la réflexion totale, utilisée dans les fibres optiques.</p><p><b>Précision :</b> la durée est en réalité <b>stationnaire</b> (dérivée nulle). C'est presque toujours un minimum, mais avec certains miroirs courbes ce n'est pas le cas.</p>"],
r:["Le plus court n'est pas toujours le plus rapide.","On passe plus de distance là où on va vite.","La loi de la réfraction s'explique par un temps de trajet minimal."],
m:"Mets une pièce au fond d'un bol opaque, recule jusqu'à ne plus la voir, puis fais verser de l'eau. La pièce réapparaît. Dessine le trajet de la lumière.",
q:[N("À 6 m/s, combien de temps faut-il pour courir 30 m ?",5,0,"s","30 ÷ 6 = 5 s."),
N("À 1,5 m/s, combien de temps faut-il pour nager 30 m ?",20,0,"s","30 ÷ 1,5 = 20 s. C'est quatre fois plus long qu'en courant."),
M("Pourquoi le maître-nageur ne va-t-il pas en ligne droite ?",["Parce qu'il court plus vite qu'il ne nage","Parce que le sable est plus doux que l'eau","Parce que la ligne droite est plus longue","Parce que les vagues le font dériver"],"Il allonge un peu la course pour raccourcir la nage, la partie lente."),
M("Pourquoi un rayon de lumière change-t-il de direction en entrant dans l'eau ?",["Parce que sa vitesse change","Parce que l'eau l'attire vers le fond","Parce que l'eau est plus froide","Parce qu'il perd sa couleur"],"La lumière va moins vite dans l'eau. Le trajet le plus rapide n'est donc plus une ligne droite."),
M("Tu cours sur l'herbe à 5 m/s et dans la boue à 1 m/s. Quel trajet choisir ?",["Un trajet plus long sur l'herbe, court dans la boue","La ligne droite dans tous les cas","Un trajet long dans la boue, court sur l'herbe","Moitié herbe, moitié boue"],"On passe plus de distance là où on va vite."),
N("La lumière parcourt 300 000 km/s dans l'air. Dans l'eau, on divise par 1,33. Quelle est sa vitesse, en milliers de km/s ?",300/1.33,1,"milliers de km/s","300 ÷ 1,33 ≈ 225,6 milliers de km/s."),
N("Un rayon passe de l'air à l'eau (n = 1,33) avec i = 45°. Quel est l'angle de réfraction ?",Math.asin(Math.SQRT1_2/1.33)*180/Math.PI,.3,"degrés","sin r = sin 45° / 1,33 ≈ 0,532, donc r ≈ 32,1°."),
M("En sortant de l'eau vers l'air, le rayon…",["s'écarte de la perpendiculaire à la surface","se rapproche de la perpendiculaire","continue toujours tout droit","s'arrête à la surface"],"La lumière accélère : l'angle augmente. C'est l'inverse de l'entrée dans l'eau."),
N("Quel est l'angle limite pour sortir du verre (n = 1,5) vers l'air ?",Math.asin(1/1.5)*180/Math.PI,.3,"degrés","sin i = 1 / 1,5 ≈ 0,667, donc i ≈ 41,8°. Au-delà, le rayon est entièrement réfléchi."),
M("Quel énoncé du principe de Fermat est le plus exact ?",["La durée du trajet est stationnaire","La longueur du trajet est toujours minimale","La lumière prend toujours la ligne droite","La vitesse de la lumière est maximale"],"Dérivée nulle de la durée : presque toujours un minimum, mais pas dans tous les cas.")],
py:{t:"le meilleur point d'entrée dans l'eau",i:"Trouve le point d'entrée qui minimise le temps, puis vérifie la loi de la réfraction.",
c:`from math import hypot

course, nage = 6, 1.5       # vitesses en m/s
sable, eau, cote = 20, 20, 40

def temps(x):
    return hypot(x, sable) / course + hypot(cote - x, eau) / nage  #@ temps de course plus temps de nage

points = [k / 1000 for k in range(0, 1000 * cote + 1)]
x = min(points, key=temps)
print("Entrer dans l'eau à", x, "m, temps", round(temps(x), 2), "s")
print("Ligne droite :", round(temps(20), 2), "s")

sin_i = x / hypot(x, sable)
sin_r = (cote - x) / hypot(cote - x, eau)  #@ sinus de l'angle côté eau
print("sin i / v1 =", round(sin_i / course, 4), " sin r / v2 =", round(sin_r / nage, 4))`,
o:"les deux rapports sont égaux : c'est la loi de Snell-Descartes. Donne la même vitesse aux deux milieux : le trajet redevient droit."}})}

{const g=9.81,U=92,X=x=>38+x*U,Y=y=>70+y*U,tc=Math.PI/Math.sqrt(g),td=Math.hypot(Math.PI,2)*Math.sqrt(2/(2*g)),tl=Math.sqrt(4/g)+Math.PI/Math.sqrt(4*g);
const cy=t=>{const th=Math.min(Math.PI,Math.sqrt(g)*t);return[th-Math.sin(th),1-Math.cos(th)]},dr=t=>{const k=Math.min(1,(t/td)**2);return[Math.PI*k,2*k]},lb=t=>{const t1=Math.sqrt(4/g);return t<t1?[0,g*t*t/2]:[Math.min(Math.PI,(t-t1)*Math.sqrt(4*g)),2]};
const pistes=()=>Po(Array.from({length:61},(_,i)=>{const a=Math.PI*i/60;return[X(a-Math.sin(a)),Y(1-Math.cos(a))]}),'r',6)+Li(X(0),Y(0),X(Math.PI),Y(2),'k',4)+Po([[X(0),Y(0)],[X(0),Y(2)],[X(Math.PI),Y(2)]],'u',4);
D(13,{t:"Le toboggan le plus rapide",a:"Trois billes partent en même temps du même point et vont au même endroit. La ligne droite est la plus courte. Pourtant, elle arrive dernière.",
g:{k:'min',r:"la même descente de 2 m",b:"le moins de temps",u:"s",e:[["Départ : ligne droite",1.19,"La plus courte, mais la plus lente."],["Toboggan en L",1.14,"Il plonge vite, puis traîne."],["Réglage idéal : la cycloïde",1,"Elle prend sa vitesse au bon moment."]],l:["Limite prouvée",1,"Aucune courbe ne descend plus vite."],f:"16 % de temps gagné sans moteur, seulement par la forme."},alt:"Course de trois billes sur trois toboggans",
an:{t:"La course des toboggans",s:[
[9,"Au ralenti. La bille rouge plonge d'abord, prend de la vitesse et gagne : 1,00 s, contre 1,14 s pour le toboggan en L et 1,19 s pour la ligne droite.",p=>{const t=p*1.35,a=cy(t),b=dr(t),c=lb(t);const f=(tt,n)=>t>=tt?n:'';return pistes()+Ci(X(c[0]),Y(c[1]),11,'u','b',2)+Ci(X(b[0]),Y(b[1]),11,'k','b',2)+Ci(X(a[0]),Y(a[1]),11,'r','b',2)+Tx(180,30,fr(Math.min(t,td),2)+' s',24)+Tx(60,300,f(tl,'en L : 1,14 s'),15,'u','start')+Tx(180,322,f(td,'droite : 1,19 s'),15,'k')+Tx(340,300,f(tc,'courbe : 1,00 s'),15,'r','end')}],
[7,"Pourquoi ? Une descente raide au début donne tout de suite de la vitesse, et cette vitesse sert pendant tout le reste du trajet.",p=>{const t=p*1.0,a=cy(t),b=dr(t),va=Math.sqrt(2*g*a[1]),vb=Math.sqrt(2*g*b[1]);return pistes()+Ci(X(b[0]),Y(b[1]),10,'k','b',2)+Ci(X(a[0]),Y(a[1]),10,'r','b',2)+Tx(20,294,'vitesse',15,'k','start')+Re(90,280,va*36,16,'r')+Re(90,304,vb*36,16,'k')}],
[9,"Autre surprise de cette courbe : lâchées de trois hauteurs différentes, les billes arrivent en bas exactement ensemble.",p=>{const t=p*1.12,w=Math.min(1,t/tc);let s=Po(Array.from({length:61},(_,i)=>{const a=Math.PI*i/60;return[X(a-Math.sin(a)),Y(1-Math.cos(a))]}),'r',6);[.05,1.2,2.1].forEach((h0,i)=>{const c=Math.cos(h0/2)*Math.cos(Math.PI/2*w),th=2*Math.acos(c);s+=Ci(X(th-Math.sin(th)),Y(1-Math.cos(th)),11,['k','u','y'][i],'k',2)});return s+Tx(180,310,w>=1?'arrivées ensemble':'même départ, trois hauteurs',18)}]]},
c:[["Plonger pour gagner du temps","<p>Les trois toboggans descendent de 2 m et avancent de 3,14 m, sans frottement. La ligne droite est la plus courte, mais la bille y prend de la vitesse lentement. Le toboggan en L plonge tout de suite, mais il est trop long.</p><p>La courbe rouge fait le meilleur compromis : elle s'appelle la <b>brachistochrone</b>, « le temps le plus court » en grec.</p>"],
["Une courbe cachée dans une roue","<p>Colle un point lumineux au bord d'une roue de vélo et fais-la rouler : le point dessine des arches, les <b>cycloïdes</b>. Retournées, elles donnent exactement le toboggan le plus rapide.</p><p>En 1696, Jean Bernoulli lança ce problème en défi aux meilleurs mathématiciens d'Europe. Newton le résolut en une soirée, dit-on.</p>"],
["Un réglage qui est une courbe","<p>Jusqu'ici, tu réglais un nombre : une largeur, un prix, un rayon. Ici, le réglage est une <b>forme entière</b>. Il y a une infinité de courbes possibles, et l'une d'elles bat toutes les autres. Ce changement a donné naissance à une nouvelle branche des mathématiques : le calcul des variations.</p>"]],
l:["le temps écrit comme une somme","<p>Sans frottement, l'énergie se conserve. Après une chute de hauteur y, la vitesse ne dépend pas du chemin :</p><p class='eq'>v = √(2gy)</p><p>Le temps total est la somme des petites durées ds/v le long de la courbe : T = ∫ ds/√(2gy). On cherche la courbe qui rend cette intégrale minimale.</p><p>Bernoulli eut une idée superbe : traiter la bille comme un rayon de lumière qui traverse des couches où il va de plus en plus vite, et appliquer la loi d'hier à chaque couche.</p><p>Pour une demi-arche de cycloïde de rayon R : T = π√(R/g). Avec R = 1 m, T ≈ 1,00 s. Pour la ligne droite de longueur L et de hauteur h : T = L√(2/(gh)) ≈ 1,19 s.</p>"],
r:["Prendre de la vitesse tôt peut compenser un trajet plus long.","La courbe de descente la plus rapide est un arc de cycloïde.","Le réglage à optimiser peut être une courbe entière."],
m:"Avec deux morceaux de gaine électrique ou de carton plié, fabrique un toboggan droit et un toboggan creusé. Lâche deux billes identiques en même temps.",
q:[M("Quel toboggan est le plus court ?",["La ligne droite","La cycloïde","Le toboggan en L","Ils ont tous la même longueur"],"La ligne droite est toujours la plus courte, mais ce n'est pas la plus rapide."),
M("Pourquoi la courbe rouge gagne-t-elle ?",["Elle donne beaucoup de vitesse dès le début","Elle est la plus courte des trois","Elle a moins de frottements que les autres","Elle descend plus bas que les autres"],"Sans frottement, tout vient de la chute : plonger tôt fait accélérer tôt."),
N("La ligne droite prend 1,19 s et la cycloïde 1,00 s. Quel pourcentage de temps gagne-t-on ?",100*.19/1.19,1,"%","(1,19 − 1,00) / 1,19 ≈ 0,16, soit 16 %."),
M("Sans frottement, laquelle des trois billes va le plus vite à l'arrivée ?",["Elles ont toutes la même vitesse","Celle de la cycloïde","Celle de la ligne droite","Celle du toboggan en L"],"La vitesse finale dépend seulement de la hauteur de chute, la même pour toutes. Seul le temps diffère."),
M("Comment peut-on dessiner une cycloïde ?",["En suivant un point au bord d'une roue qui roule","En tendant une corde entre deux clous","En lançant une balle en l'air","En traçant un quart de cercle au compas"],"Un point de la roue dessine une arche à chaque tour. Une balle lancée dessine une parabole."),
M("Dans ce problème, quel est le réglage ?",["La forme du toboggan","La masse de la bille","La hauteur du départ","La durée de la descente"],"Le départ et l'arrivée sont fixés, le temps est le but. On choisit la courbe entière."),
N("Quelle est la vitesse de la bille après une chute de 2 m ? (g = 9,81 m/s²)",Math.sqrt(4*g),.05,"m/s","v = √(2 × 9,81 × 2) = √39,24 ≈ 6,26 m/s."),
N("Combien de temps prend la ligne droite ? L = 3,72 m, h = 2 m, T = L√(2/(gh)).",td,.02,"s","T = 3,72 × √(2 / 19,62) ≈ 3,72 × 0,319 ≈ 1,19 s."),
N("Quelle est la durée sur une demi-arche de cycloïde avec R = 0,25 m ? T = π√(R/g).",Math.PI*Math.sqrt(.25/g),.01,"s","π × √(0,25 / 9,81) ≈ 3,14 × 0,160 ≈ 0,50 s. Quatre fois plus petit, deux fois plus rapide."),
M("Sur une cycloïde renversée, des billes lâchées de hauteurs différentes…",["arrivent en bas en même temps","arrivent dans l'ordre des hauteurs","n'arrivent jamais en bas","arrivent toutes avec la même vitesse"],"C'est la propriété « tautochrone ». Christiaan Huygens l'a utilisée pour perfectionner les horloges.")],
py:{t:"chronométrer une courbe",i:"On découpe un toboggan en petits segments. Sur chacun, le temps est la longueur divisée par la vitesse moyenne.",
c:`from math import sqrt, pi, sin, cos, hypot

g = 9.81

def temps(points):
    total = 0
    for (x1, y1), (x2, y2) in zip(points, points[1:]):
        v1, v2 = sqrt(2 * g * y1), sqrt(2 * g * y2)
        longueur = hypot(x2 - x1, y2 - y1)
        total += longueur / ((v1 + v2) / 2)  #@ longueur divisée par la vitesse moyenne
    return total

n = 2000
droite = [(pi * k / n, 2 * k / n) for k in range(n + 1)]
cycloide = [(pi * k / n - sin(pi * k / n), 1 - cos(pi * k / n)) for k in range(n + 1)]
en_l = [(0, 0), (0, 2), (pi, 2)]
milieu = [(0, 0), (pi / 2, 1.6), (pi, 2)]  #@ invente ton toboggan : une liste de points (x, y)

for nom, courbe in [("droite", droite), ("cycloïde", cycloide), ("en L", en_l), ("le tien", milieu)]:
    print(nom, ":", round(temps(courbe), 4), "s")`,
o:"essaie de battre la cycloïde en ajoutant des points à ton toboggan. Tu peux t'en approcher, jamais la dépasser."}})}

{const V=[['A',50,70],['B',310,60],['C',300,270],['D',90,290],['E',190,140]],tours=[];const per=(r,t)=>{if(!r.length){if(t[1]<t[t.length-1])tours.push([0,...t.slice(1)]);return}r.forEach((x,i)=>per(r.filter((_,j)=>j!==i),[...t,x]))};per([1,2,3,4],[0]);
const lon=t=>t.reduce((s,a,i)=>{const b=t[(i+1)%5];return s+Math.hypot(V[a][1]-V[b][1],V[a][2]-V[b][2])},0)/5;const mi=Math.min(...tours.map(lon)),rg=k=>1+tours.filter(t=>lon(t)<lon(tours[k-1])-1e-9).length;
D(14,{t:"La tournée du livreur",a:"Cinq clients, un seul livreur, retour au dépôt. Il existe exactement 12 tournées. Trouve la plus courte.",
g:{k:'min',r:"les cinq mêmes arrêts",b:"la tournée la plus courte",u:"km",e:[["Départ : la pire tournée",250,"Des routes se croisent."],["L'ordre alphabétique",204,"Mieux, par chance."],["Réglage idéal : A, D, C, B, E",189,"Aucun croisement."]],l:["Limite vérifiée",189,"Les 12 tournées ont été comparées."],f:"De 250 à 189 km pour servir les mêmes clients : 24 % de route en moins."},
lab:{g:"Fais défiler les tournées",x:['Tournée','',1,12,1,1],y:['Longueur','km'],disc:true,f:k=>lon(tours[k-1]),fx:k=>k+' sur 12',o:k=>[['Classement',rg(k)==1?'1re':rg(k)+'e']],
m:k=>Math.abs(lon(tours[k-1])-mi)<1e-6?"C'est la plus courte des 12. Aucune route ne se croise.":rg(k)<5?"Pas mal, mais on peut faire mieux.":"Trop long : regarde les routes qui se croisent ou qui reviennent en arrière.",
d:k=>{const t=tours[k-1];return Po(t.map(i=>[V[i][1],V[i][2]]),'r',5,'n',true)+V.map((v,i)=>Ci(v[1],v[2],17,i?'y':'k','k',3)+Tx(v[1],v[2]+6,v[0],17,i?'o':'b')).join('')+Tx(180,330,t.map(i=>V[i][0]).join(' · ')+' · A',16)}},
c:[["Douze essais suffisent, pour l'instant","<p>Avec 5 villes, il y a 12 tournées : on peut toutes les essayer. Avec 10 villes, il y en a déjà 181 440. Avec 20 villes, environ 60 millions de milliards. Un ordinateur qui en teste un milliard par seconde aurait besoin de près de deux ans.</p><p>Voilà un problème facile à comprendre, facile à vérifier, et terriblement long à résoudre par essais.</p>"],
["Deux bonnes règles","<ul><li><b>Pas de croisement.</b> Si deux routes se croisent, on peut toujours raccourcir la tournée en les décroisant.</li><li><b>Le plus proche voisin.</b> Aller chaque fois au client le plus proche donne vite une tournée correcte, mais pas forcément la meilleure : on oublie parfois un client qu'il faudra rejoindre de très loin à la fin.</li></ul>"],
["Très bon tout de suite, ou parfait trop tard ?","<p>Les entreprises de livraison ne cherchent pas toujours la tournée parfaite. Une solution à 2 % du minimum, trouvée en une seconde, vaut mieux que la solution parfaite trouvée la semaine prochaine. Le temps de calcul est aussi une ressource à économiser.</p>"]],
l:["l'explosion combinatoire","<p>On fixe la ville de départ. Les n − 1 autres peuvent être visitées dans (n − 1)! ordres. Chaque tournée est comptée deux fois (dans les deux sens) :</p><p class='eq'>nombre de tournées = (n − 1)! / 2</p><p>Pour n = 5 : 24/2 = 12. Pour n = 10 : 362 880/2 = 181 440.</p><p>Le « voyageur de commerce » est <b>NP-difficile</b> : on ne connaît aucune méthode rapide qui donne toujours la réponse exacte, et on pense qu'il n'en existe pas. Des algorithmes astucieux résolvent pourtant de façon exacte des cas à des dizaines de milliers de villes.</p><p>La règle du décroisement vient de l'inégalité triangulaire : dans un quadrilatère, la somme des diagonales dépasse la somme de deux côtés opposés.</p>"],
r:["Le nombre de tournées explose avec le nombre de villes.","La meilleure tournée ne se croise jamais.","Une bonne solution rapide vaut souvent mieux qu'une solution parfaite trop tardive."],
m:"Liste cinq choses à faire dans ta maison ou ton quartier. Trouve le meilleur ordre pour marcher le moins possible.",
q:[N("Combien de tournées différentes existe-t-il pour 4 villes, sans tenir compte du sens ?",3,0,"","En partant de A : ABCD, ABDC et ACBD. Les autres sont les mêmes à l'envers. Il y en a 3."),
M("Dans une tournée, deux routes se croisent. Que peut-on dire ?",["On peut la raccourcir en les décroisant","C'est forcément la plus courte","Il faut supprimer une ville","On ne peut rien améliorer"],"Décroiser remplace deux diagonales par deux côtés, toujours plus courts ensemble."),
M("Quel est le défaut de la règle du plus proche voisin ?",["Elle peut laisser un long trajet pour la fin","Elle est trop longue à calculer","Elle ne visite pas toutes les villes","Elle ne marche qu'avec 5 villes"],"À force de choisir le plus proche, on peut oublier un client isolé."),
N("Trois villes forment un triangle de côtés 3, 4 et 5 km. Quelle est la longueur de la tournée ?",12,0,"km","Une seule tournée possible : 3 + 4 + 5 = 12 km."),
M("Pourquoi n'essaie-t-on pas toutes les tournées avec 20 villes ?",["Il y en a beaucoup trop, même pour un ordinateur","Elles ont toutes la même longueur","Les routes changent trop souvent","Les cartes ne sont pas assez précises"],"Il y a environ 6 × 10¹⁶ tournées."),
M("Une entreprise trouve en 1 s une tournée 2 % trop longue. La parfaite demanderait une semaine. Que choisir en général ?",["La tournée trouvée en une seconde","La tournée parfaite, dans une semaine","Aucune des deux","Une tournée au hasard"],"Le temps de calcul est aussi une ressource. À 2 % près, on livre aujourd'hui."),
N("Combien y a-t-il de tournées pour 6 villes ?",60,0,"","(6 − 1)! / 2 = 120 / 2 = 60."),
N("Et pour 8 villes ?",2520,0,"","7! / 2 = 5 040 / 2 = 2 520."),
N("Un programme teste 1 000 tournées par seconde. Combien de secondes lui faut-il pour les 181 440 tournées de 10 villes ?",181.44,1,"s","181 440 / 1 000 ≈ 181,4 s, soit environ 3 minutes."),
M("Que signifie « NP-difficile » pour ce problème ?",["Aucune méthode rapide et toujours exacte n'est connue","Le problème n'a pas de solution","Le problème est interdit aux ordinateurs","La solution ne peut pas être vérifiée"],"Il a une solution, et on résout exactement de grands cas particuliers. Mais aucune méthode connue n'est rapide dans tous les cas.")],
py:{t:"exact contre rapide",i:"Compare la recherche complète et la règle du plus proche voisin sur 8 villes tirées au hasard.",
c:`from itertools import permutations
from math import dist
import random

random.seed(3)
villes = [(random.randint(0, 100), random.randint(0, 100)) for _ in range(8)]

def longueur(t):
    return sum(dist(villes[t[i]], villes[t[(i + 1) % len(t)]]) for i in range(len(t)))

meilleure = min(((0,) + p for p in permutations(range(1, 8))), key=longueur)

tour, reste = [0], set(range(1, 8))
while reste:
    ici = villes[tour[-1]]
    proche = min(reste, key=lambda v: dist(ici, villes[v]))  #@ la ville restante la plus proche d'ici
    tour.append(proche)
    reste.remove(proche)

ecart = 100 * (longueur(tour) / longueur(meilleure) - 1)  #@ écart en % entre la tournée rapide et la meilleure
print("Exacte       :", round(longueur(meilleure), 1), meilleure)
print("Plus proche  :", round(longueur(tour), 1), tour)
print("Écart        :", round(ecart, 1), "%")`,
o:"change la valeur de random.seed. L'écart est parfois nul, parfois supérieur à 20 %. Passe à 9 puis 10 villes et chronomètre."}})}

{const L=x=>100-2*x+4*Math.hypot(x,50);
D(15,{t:"Relier quatre villes avec le moins de route",a:"Quatre villes aux coins d'un carré de 100 km. Il faut pouvoir aller de n'importe laquelle à n'importe quelle autre. Où placer les carrefours ?",
g:{k:'min',r:"quatre villes toutes reliées",b:"le moins de route",u:"km",e:[["Départ : trois côtés du carré",300,"Simple, mais long."],["Deux diagonales",283,"Un carrefour au centre."],["Réglage idéal : deux carrefours",273,"Des angles de 120° partout."]],l:["Limite prouvée",273,"100 × (1 + √3)."],f:"27 km de route économisés pour le même service."},
lab:{g:"Déplace les deux carrefours vers le centre",x:['Avancée','km',0,50,1,0],y:['Routes','km'],f:L,yr:[260,310],
m:x=>x==29?"273 km : le minimum. Autour de chaque carrefour, les trois angles valent 120°.":x==50?"Un seul carrefour au centre : 283 km. Bien, mais pas le mieux.":x<29?"Les carrefours sont trop près des bords : la route centrale est trop longue.":"Les carrefours sont trop proches l'un de l'autre.",
d:x=>{const u=2.6,X0=50,Y0=30,s=260,a=[X0+x*u,160],b=[X0+s-x*u,160];return [[X0,Y0,a],[X0,Y0+s,a],[X0+s,Y0,b],[X0+s,Y0+s,b]].map(q=>Li(q[0],q[1],q[2][0],q[2][1],'r',7)).join('')+Li(a[0],a[1],b[0],b[1],'r',7)+[[X0,Y0],[X0,Y0+s],[X0+s,Y0],[X0+s,Y0+s]].map(p=>Re(p[0]-15,p[1]-15,30,30,'y','k',3,4)).join('')+Ci(a[0],a[1],8,'k')+Ci(b[0],b[1],8,'k')+Tx(180,326,'100 km',15)}},
c:[["Trois côtés, une croix, ou mieux ?","<p>Trois côtés du carré suffisent pour relier les villes : 300 km. Deux diagonales font mieux : 283 km. Mais avec <b>deux carrefours</b> bien placés, on descend à <b>273 km</b>.</p><p>Surprise : on a ajouté des points qui n'étaient pas dans l'énoncé, et le réseau est devenu plus court. Parfois, pour dépenser moins, il faut inventer une étape de plus.</p>"],
["La règle des 120°","<p>Au minimum, trois routes se rejoignent à chaque carrefour, en faisant des angles de 120°. Si l'un des angles était plus petit, on raccourcirait le réseau en déplaçant le carrefour vers lui.</p><p>Trempe dans l'eau savonneuse deux plaques transparentes reliées par quatre tiges : le film dessine exactement ce réseau. La nature retrouve les mêmes 120° que dans le nid d'abeilles.</p>"],
["Bilan du module 3","<ul><li>Miroir : se ramener à une ligne droite.</li><li>Lumière : le plus rapide n'est pas le plus court.</li><li>Toboggan : le réglage est une courbe.</li><li>Tournée : trop de cas pour tout essayer.</li><li>Réseau : ajouter des points pour raccourcir.</li></ul>"]],
l:["l'arbre de Steiner","<p>Si x est l'avancée des carrefours, la longueur est :</p><p class='eq'>L(x) = 100 − 2x + 4√(x² + 2 500)</p><p>L'(x) = −2 + 4x/√(x² + 2 500) s'annule quand √(x² + 2 500) = 2x, donc 3x² = 2 500 et x = 50/√3 ≈ 28,9 km.</p><p>La longueur minimale est 100(1 + √3) ≈ 273,2 km.</p><p>Trouver les meilleurs carrefours (les <b>points de Steiner</b>) pour un grand nombre de villes est aussi un problème très difficile. Il sert à dessiner les circuits des puces électroniques.</p><p>Attention, le film de savon trouve un minimum <b>local</b> : selon la façon dont on le trempe, il peut dessiner le réseau tourné d'un quart de tour, ou un réseau un peu plus long si les villes ne sont pas en carré.</p>"],
r:["Ajouter un point intermédiaire peut raccourcir un réseau.","Dans le réseau le plus court, les carrefours forment des angles de 120°.","Un minimum local peut dépendre de la situation de départ."],
m:"Sur une feuille, place trois points et cherche le carrefour qui les relie avec le moins de traits. Mesure les angles autour de lui.",
q:[N("Quelle longueur de route faut-il en suivant trois côtés du carré de 100 km ?",300,0,"km","3 × 100 = 300 km."),
N("Une diagonale mesure 141,4 km. Quelle longueur font les deux ?",282.8,.3,"km","2 × 141,4 = 282,8 km."),
N("Le meilleur réseau mesure 273,2 km. Combien de kilomètres gagne-t-on par rapport aux deux diagonales ?",282.8-273.2,.2,"km","282,8 − 273,2 = 9,6 km."),
M("Quel est l'angle entre deux routes à un carrefour optimal ?",["120°","90°","60°","45°"],"Trois routes se partagent également le tour complet : 360 ÷ 3 = 120°."),
M("Pourquoi un film de savon trouve-t-il ce réseau ?",["Il réduit sa surface autant qu'il peut","Il est attiré par les tiges en métal","Il suit les lignes du champ magnétique","Il cherche toujours le centre"],"Le film est tendu : il rétrécit jusqu'à l'équilibre, donc jusqu'à un minimum."),
N("Révision : deux maisons sont à 2 km d'une rivière droite et séparées de 6 km. À quelle distance du point en face de la première faut-il placer la pompe commune ?",3,0,"km","Situation symétrique : au milieu, à 6 ÷ 2 = 3 km."),
M("Quelle est la dérivée de L(x) = 100 − 2x + 4√(x² + 2 500) ?",["−2 + 4x/√(x² + 2 500)","−2 + 8x","−2 + 4√(2x)","−2x + 4/√(x² + 2 500)"],"La dérivée de √u est u'/(2√u), avec u' = 2x : il reste 4x/√(x² + 2 500)."),
N("Pour quelle avancée x cette dérivée s'annule-t-elle, au dixième ?",50/Math.sqrt(3),.06,"km","√(x² + 2 500) = 2x donne x = 50/√3 ≈ 28,9 km."),
N("Trois villes forment un triangle équilatéral de 100 km de côté. Le réseau optimal mesure 100√3 km. Combien, au dixième ?",100*Math.sqrt(3),.1,"km","100 × 1,732 ≈ 173,2 km, contre 200 km en suivant deux côtés."),
M("Le film de savon garantit-il toujours le réseau le plus court ?",["Non, il trouve un minimum local","Oui, la nature ne se trompe jamais","Oui, si l'eau est assez savonneuse","Non, il trouve toujours le plus long"],"Il s'arrête au premier creux atteint, comme le randonneur dans le brouillard du jour 3.")],
py:{t:"placer un carrefour",i:"Trois villes quelconques : le programme déplace le carrefour par petits pas tant que la longueur diminue.",
c:`from math import dist, atan2, degrees

villes = [(0, 0), (100, 10), (40, 80)]

def longueur(p):
    return sum(dist(p, v) for v in villes)  #@ somme des distances du carrefour p aux villes

p, pas = (50, 50), 10.0
while pas > 1e-7:
    voisins = [(p[0] + dx * pas, p[1] + dy * pas) for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))]
    mieux = min(voisins, key=longueur)
    if longueur(mieux) < longueur(p):  #@ le meilleur voisin fait-il mieux que p ?
        p = mieux
    else:
        pas = pas / 2

directions = sorted(degrees(atan2(v[1] - p[1], v[0] - p[0])) for v in villes)
angles = [directions[1] - directions[0], directions[2] - directions[1]]
angles.append(360 - sum(angles))
print("Carrefour :", round(p[0], 3), round(p[1], 3), "longueur", round(longueur(p), 3))
print("Angles    :", [round(a, 1) for a in angles])`,
o:"les trois angles valent 120°. Déplace ensuite une ville pour aplatir le triangle, par exemple (50, 10) : où va se placer le carrefour ?"}})}
