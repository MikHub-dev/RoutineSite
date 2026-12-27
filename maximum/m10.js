/* Module 10 : vie quotidienne et projet */
{const g=9.81,traj=(a,v,h,X,Y,q,c)=>{const r=a*Math.PI/180,vx=v*Math.cos(r),vy=v*Math.sin(r),T=(vy+Math.sqrt(vy*vy+2*g*h))/g,t=Math.min(T,q),pt=[];for(let i=0;i<=40;i++){const s=t*i/40;pt.push([X(vx*s),Y(h+vy*s-g*s*s/2)])}const e=pt[40];return Po(pt,c,4)+Ci(e[0],e[1],8,c==='y'?'y':c,'k',2)};
const por=(a,v,h)=>{const r=a*Math.PI/180,s=v*Math.sin(r);return v*Math.cos(r)/g*(s+Math.sqrt(s*s+2*g*h))};
D(46,{t:"Sport : lancer le plus loin possible",a:"Au sol, l'angle idéal d'un lancer est 45°. Pourtant, les meilleurs lanceurs de poids visent plus bas. Se trompent-ils ?",
g:{r:"un tir à 20 m/s",b:"la plus grande distance",u:"m",e:[["Départ : trop haut, 75°",20.4,"Le ballon monte et avance peu."],["Assez bas, 30°",35.3,"Il touche vite le sol."],["Réglage idéal : 45°",40.8,"Monter et avancer à parts égales."]],l:["Limite sans air, depuis le sol",40.8,"v²/g."],f:"De 20 à 41 m avec la même force : deux fois plus loin."},alt:"Trajectoires d'un ballon lancé à différents angles",
an:{t:"Le bon angle",s:[
[9,"Ballon tapé au sol à 20 m/s. À 30° et à 60°, il tombe au même endroit : 35 m. À 45°, il va jusqu'à 41 m.",p=>{const X=v=>20+v*7.6,Y=v=>290-v*7.6,q=p*4.2;return Li(10,290,350,290)+traj(30,20,0,X,Y,q,'u')+traj(60,20,0,X,Y,q,'k')+traj(45,20,0,X,Y,q,'r')+Op(ez(p,.45,.55),Tx(154,164,'60°',17)+Tx(182,203,'45°',17,'r')+Tx(154,270,'30°',17,'u'))+Tx(X(35.3),316,p>.86?'30° et 60°':'',15)}],
[8,"Trop bas, il touche vite le sol. Trop haut, il monte beaucoup et avance peu. 45° partage la vitesse à parts égales.",p=>{const a=mx(12,78,p),r=a*Math.PI/180;return Li(60,280,340,280)+Li(60,280,60,40)+Fl(60,280,60+220*Math.cos(r),280-220*Math.sin(r),Math.abs(a-45)<4?'r':'k',7)+Fl(60,280,60+220*Math.cos(r),280,'u',5)+Fl(60,280,60,280-220*Math.sin(r),'v',5)+Tx(200,316,'portée : '+fr(por(a,20,0),0)+' m à '+fr(a,0)+'°',18)+Tx(330,270,'avancer',14,'u','end')+Tx(70,50,'monter',14,'v','start')}],
[9,"Au poids, la main lâche à 2 m de haut. Avec 14 m/s, le meilleur angle descend à 42° : 21,9 m, contre 21,8 m à 45°.",p=>{const X=v=>30+v*14,Y=v=>285-v*14,q=p*3.1;return Li(10,285,350,285)+Ci(30,240,9,'k')+Li(30,248,30,272,'k',7)+Li(30,272,22,285,'k',5)+Li(30,272,38,285,'k',5)+traj(60,14,2,X,Y,q,'k')+traj(25,14,2,X,Y,q,'u')+traj(42.4,14,2,X,Y,q,'r')+Tx(180,322,p>.75?'42° : 21,9 m':'départ à 2 m de haut',17,p>.75?'r':'k')}]]},
c:[["Partager la vitesse","<p>Un ballon a besoin de deux choses : du temps en l'air (monter) et de la vitesse vers l'avant (avancer). Les deux puisent dans la même ressource, la vitesse du tir. L'angle décide du partage.</p><p>Au ras du sol, le meilleur partage est moitié-moitié : <b>45°</b>. Et la courbe est symétrique : 30° et 60° donnent la même distance.</p>"],
["Quand le départ est en hauteur","<p>Le lanceur de poids lâche à environ 2 m de haut. Il dispose donc d'un peu de temps « gratuit » en l'air. Il peut consacrer moins de vitesse à monter : le meilleur angle descend à 42° environ.</p><p>Autour de l'optimum, la perte est minuscule : 10 cm entre 42° et 45°. Tu as déjà vu cela au jour 5.</p>"],
["Le corps humain change la réponse","<p>En réalité, les meilleurs lancent entre 35 et 40°. Pourquoi ? Parce qu'un humain pousse <b>plus fort</b> vers l'avant que vers le haut. L'angle modifie donc la vitesse elle-même, que notre calcul supposait fixe.</p><p>Le modèle n'est pas faux, il est incomplet. Avec la bonne hypothèse, la réponse change.</p>"]],
l:["portée d'un projectile","<p>Sans frottement et depuis le sol, la portée est :</p><p class='eq'>D = v² sin(2θ)/g</p><p>sin(2θ) est maximal pour 2θ = 90°, donc θ = 45°. Et sin(2θ) = sin(180° − 2θ) explique l'égalité entre 30° et 60°.</p><p>La portée varie comme v² : 10 % de vitesse en plus donnent 21 % de distance en plus. La vitesse compte bien plus que l'angle.</p><p>Avec un départ à la hauteur h, l'optimum devient :</p><p class='eq'>tan θ = v/√(v² + 2gh)</p><p>Pour v = 14 m/s et h = 2 m : tan θ ≈ 0,913, donc θ ≈ 42,4°.</p><p>Pour une balle légère, l'air freine beaucoup et l'angle optimal baisse encore.</p>"],
r:["Au sol et sans air, l'angle de plus grande portée est 45°.","La vitesse compte plus que l'angle : la distance varie comme son carré.","Un modèle donne la réponse à ses hypothèses, pas à la réalité entière."],
m:"Avec un tuyau d'arrosage ou une petite balle, cherche l'angle qui envoie le plus loin. Mesure trois essais par angle et fais la moyenne.",
q:[M("Quel angle envoie un ballon le plus loin, depuis le sol et sans air ?",["45°","30°","60°","90°"],"C'est le partage égal entre monter et avancer."),
M("Quel angle donne la même distance que 30° ?",["60°","45°","35°","75°"],"30° et 60° sont à égale distance de 45°."),
M("Que se passe-t-il si l'on tire trop haut ?",["Le ballon monte beaucoup mais avance peu","Le ballon touche le sol trop vite","Le ballon va deux fois plus loin","Le ballon ne redescend pas"],"Presque toute la vitesse sert à monter."),
M("Pourquoi le meilleur angle au lancer de poids est-il sous 45° ?",["Le poids part déjà en hauteur","Le poids est trop lourd pour monter","Le terrain est toujours en pente","Le lanceur ne voit pas assez loin"],"La hauteur de départ offre déjà du temps en l'air."),
N("Un tir porte à 20 m. Avec une vitesse 2 fois plus grande, à quelle distance ira-t-il ?",80,0,"m","La distance varie comme le carré de la vitesse : 20 × 4 = 80 m."),
M("Pourquoi les athlètes lancent-ils plutôt entre 35 et 40° ?",["Ils poussent plus fort à un angle plus bas","Le règlement interdit 45°","Ils se trompent dans leurs calculs","Le poids devient plus léger à 40°"],"La vitesse dépend de l'angle : il faut optimiser les deux ensemble."),
N("Calcule la portée à 45° pour v = 20 m/s (g = 9,81), au dixième.",400/9.81,.1,"m","400 / 9,81 ≈ 40,8 m."),
N("Et à 30° ? Multiplie par sin 60°, au dixième.",400/9.81*Math.sin(Math.PI/3),.1,"m","40,8 × 0,866 ≈ 35,3 m."),
N("Au poids, tan θ = 14/√(14² + 2 × 9,81 × 2). Quel est l'angle, au dixième ?",Math.atan(14/Math.sqrt(196+4*9.81))*180/Math.PI,.15,"degrés","14 / √235,2 ≈ 0,913, donc θ ≈ 42,4°."),
M("Pourquoi sin(2θ) est-il maximal à 45° ?",["Parce que 2θ vaut alors 90°","Parce que sin 45° vaut 1","Parce que cos 45° vaut 0","Parce que 45 est la moitié de 100"],"Le sinus atteint son maximum, 1, pour un angle de 90°.")],
py:{t:"lancer avec le frottement de l'air",i:"On avance pas à pas en ajoutant le freinage de l'air. Complète la vitesse verticale et la recherche du meilleur angle.",
c:`from math import cos, sin, radians, hypot

g, dt = 9.81, 0.002

def portee(angle, vitesse, hauteur=0.0, frein=0.0):
    x, y = 0.0, hauteur
    vx, vy = vitesse * cos(radians(angle)), vitesse * sin(radians(angle))
    while y >= 0:
        v = hypot(vx, vy)
        vx = vx - frein * v * vx * dt
        vy = vy - (g + frein * v * vy) * dt  #@ enlève la pesanteur g et le frein (frein * v * vy), fois dt
        x, y = x + vx * dt, y + vy * dt
    return x

cas = [("ballon sans air", 20, 0, 0), ("lancer de poids", 14, 2, 0), ("ballon avec air", 20, 0, 0.013), ("balle de ping-pong", 20, 0, 0.14)]
for nom, v, h, k in cas:
    angle = max(range(15, 70), key=lambda a: portee(a, v, h, k))  #@ l'angle qui donne la plus grande portée
    print(nom, ": angle", angle, "degrés, portée", round(portee(angle, v, h, k), 1), "m")`,
o:"plus l'air freine, plus le meilleur angle est bas et plus la distance chute. Ajoute une vitesse qui diminue avec l'angle pour imiter un athlète."}})}

{const q5=Math.log2(1.5),ce=n=>Math.abs(Math.round(n*q5)/n-q5)*1200;
D(47,{t:"Musique : pourquoi 12 notes ?",a:"Un piano répète un motif de 12 touches. Pourquoi pas 10, ou 15 ? Parce que 12 est le plus petit nombre qui sonne presque parfaitement juste.",
g:{k:'min',r:"une gamme jouable, de 24 notes au plus",b:"la quinte la moins fausse",u:"cents",e:[["Départ : 8 notes",48,"Franchement faux."],["5 notes",18,"L'oreille l'entend encore."],["7 notes",16,"Un peu mieux."],["Réglage idéal : 12 notes",2,"24 notes ne feraient pas mieux."]],l:["Limite",0,"Une quinte parfaite est impossible avec des intervalles égaux."],f:"De 48 à 2 centièmes de demi-ton, avec seulement 12 notes."},
lab:{x:['Notes par octave','',5,24,1,8],y:['Fausseté de la quinte','cents'],disc:true,f:ce,yr:[0,100],o:n=>[['Quinte à',Math.round(n*q5)+' notes']],
m:n=>n==12?"Écart de 2 centièmes de demi-ton : l'oreille ne l'entend presque pas.":n==24?"Aussi juste que 12, mais avec deux fois plus de touches.":ce(n)<8?"Assez juste.":ce(n)<16?"L'oreille exercée entend que c'est un peu faux.":"C'est nettement faux.",
d:n=>{const C0=[180,150],R=120,p=(f,r)=>[C0[0]+r*Math.sin(f*6.2832),C0[1]-r*Math.cos(f*6.2832)],k=Math.round(n*q5),a=p(q5,R+16),b=p(q5,40);return Ci(180,150,R,'y','k',4)+Li(b[0],b[1],a[0],a[1],'v',4)+seq(n,i=>{const u=p(i/n,R),w=i===k;return Ci(u[0],u[1],w?14:n>16?7:9,w?'r':i?'b':'k','k',3)})+Tx(180,146,'quinte',16,'o')+Tx(180,166,'parfaite',16,'o')+Tx(180,318,'trait vert : la quinte juste. Rouge : ta note',14)}},
c:[["Des sons qui vont bien ensemble","<p>Deux notes s'accordent quand leurs fréquences ont un rapport simple. Le double (440 et 880 vibrations par seconde) donne l'<b>octave</b> : presque la même note. Le rapport 3/2 (440 et 660) donne la <b>quinte</b>, le début de nombreuses mélodies.</p><p>On voudrait une gamme de notes à intervalles égaux qui contienne une quinte juste. Or c'est impossible à atteindre exactement. Il faut donc s'en approcher.</p>"],
["12, le meilleur compromis","<p>Avec 5 notes, l'écart est de 18 cents (centièmes de demi-ton). Avec 7, de 16. Avec 8, de 48 : horrible. Avec <b>12</b>, de 2 seulement. Il faut monter jusqu'à 29 notes pour faire mieux, et 53 pour un accord presque parfait.</p><p>Mais jouer un piano à 53 touches par octave serait infernal. 12 est le <b>minimum</b> de notes pour un <b>maximum</b> de justesse.</p>"],
["D'autres choix sont possibles","<p>D'autres musiques découpent l'octave autrement : gammes de 5 ou 7 notes choisies parmi d'autres, quarts de ton au Moyen-Orient, gammes indonésiennes très différentes. Elles poursuivent d'autres buts que la quinte juste et l'égalité des intervalles.</p>"]],
l:["approcher un nombre irrationnel","<p>Si l'octave est divisée en n parts égales, k notes multiplient la fréquence par 2^(k/n). On veut 2^(k/n) ≈ 3/2, donc :</p><p class='eq'>k/n ≈ log₂(3/2) ≈ 0,58496</p><p>Ce nombre est irrationnel : si 2^(k/n) = 3/2, alors 2^(k+n) = 3ⁿ, ce qui est impossible, car un membre est pair et l'autre impair.</p><p>Les meilleures approximations viennent de son <b>développement en fraction continue</b> : 1/2, 3/5, 7/12, 24/41, 31/53… On retrouve 5, 12, 41 et 53 notes.</p><p>Avec n = 12, un demi-ton multiplie la fréquence par 2^(1/12) ≈ 1,0595, et la quinte tempérée vaut 2^(7/12) ≈ 1,4983 au lieu de 1,5.</p><p>À comparer avec le nombre d'or du jour 19, que les fractions approchent le plus mal.</p>"],
r:["Des rapports simples de fréquences sonnent bien : 2 pour l'octave, 3/2 pour la quinte.","12 est le plus petit nombre de notes égales qui donne une quinte presque juste.","L'optimum résout un conflit : justesse contre simplicité."],
m:"Remplis deux verres identiques avec des quantités d'eau différentes et tape doucement dessus. Cherche deux notes qui vont bien ensemble.",
q:[N("Le la vibre à 440 Hz. Quelle est la fréquence de la même note une octave plus haut ?",880,0,"Hz","L'octave double la fréquence : 440 × 2 = 880 Hz."),
N("Quelle est la fréquence de la quinte juste au-dessus de 440 Hz ? (× 3/2)",660,0,"Hz","440 × 1,5 = 660 Hz."),
M("Pourquoi a-t-on choisi 12 notes égales ?",["Peu de notes et une quinte presque juste","Parce qu'il y a 12 mois dans l'année","Parce que la quinte y est parfaitement juste","Parce qu'on a 10 doigts et 2 pieds"],"L'écart restant est d'environ 2 centièmes de demi-ton."),
M("Pourquoi ne pas utiliser 53 notes par octave ?",["L'instrument serait très difficile à jouer","La quinte serait beaucoup plus fausse","Les sons seraient trop graves","Les cordes ne vibreraient plus"],"La justesse serait meilleure, mais le prix en complexité est trop élevé."),
M("Avec 24 notes, la quinte est aussi juste qu'avec 12. Que conclure ?",["12 suffit pour ce but","24 est toujours meilleur","12 est faux","Il faut essayer 48"],"On garde le plus petit nombre qui atteint le résultat."),
N("Sur un piano, la quinte se trouve combien de demi-tons plus haut ?",7,0,"demi-tons","Dans le schéma avec 12 notes, la quinte est la note numéro 7."),
N("Par combien un demi-ton multiplie-t-il la fréquence ? Calcule 2^(1/12), au millième.",2**(1/12),.0006,"","2^(1/12) ≈ 1,059 (1,0595)."),
N("Calcule 2^(7/12), au millième.",2**(7/12),.0006,"","2^(7/12) ≈ 1,498, au lieu de 1,5."),
N("12 quintes justes dépassent 7 octaves : calcule 1,5¹² ÷ 2⁷, au millième.",1.5**12/128,.0006,"","129,746 / 128 ≈ 1,014 (1,0136). Cet écart s'appelle le comma pythagoricien."),
M("Pourquoi aucune gamme à intervalles égaux ne contient-elle une quinte exacte ?",["log₂(3/2) est irrationnel","3/2 est plus grand que 1","L'oreille n'est pas assez précise","2 et 3 sont deux nombres consécutifs"],"Il faudrait 2^(k+n) = 3ⁿ : un nombre pair égal à un nombre impair.")],
py:{t:"chercher la meilleure gamme",i:"Calcule la fausseté de la quinte pour chaque découpage de l'octave et retiens les records successifs.",
c:`from math import log2

quinte = log2(3 / 2)

def ecart(n):
    k = round(n * quinte)  #@ numéro de la note la plus proche de la quinte
    return abs(k / n - quinte) * 1200        # en cents

record = 1000
for n in range(1, 400):
    if ecart(n) < record:  #@ ce découpage bat-il le record ?
        record = ecart(n)
        print(n, "notes : quinte à la note", round(n * quinte), "écart", round(record, 3), "cents")`,
o:"repère 5, 12, 41, 53 dans la liste. Remplace 3/2 par 5/4 (la tierce) : 12 est-il encore un bon choix ?"}})}

{const vis=[...Array.from({length:24},(_,k)=>[.85*Math.cos(2*Math.PI*k/24),Math.sin(2*Math.PI*k/24)]),[-.32,.28],[.32,.28],[-.38,-.32],[-.18,-.48],[0,-.52],[.18,-.48],[.38,-.32]];
const dd=(a,b)=>Math.hypot(vis[a][0]-vis[b][0],vis[a][1]-vis[b][1]);
let s48=7;const al=n=>{s48=(s48*9301+49297)%233280;return Math.floor(s48/233280*n)};
const mel=[...vis.keys()];for(let i=mel.length-1;i>0;i--){const j=al(i+1);[mel[i],mel[j]]=[mel[j],mel[i]]}
const lt=o=>o.reduce((s,a,i)=>s+dd(a,o[(i+1)%o.length]),0),deux=o=>{o=[...o];let ok=true;while(ok){ok=false;for(let i=0;i<o.length-1;i++)for(let j=i+1;j<o.length;j++){const c=[...o.slice(0,i),...o.slice(i,j+1).reverse(),...o.slice(j+1)];if(lt(c)<lt(o)-1e-9){o=c;ok=true}}}return o};
let bo=deux(mel);for(let r=0;r<25;r++){const m=[...mel];for(let i=m.length-1;i>0;i--){const j=al(i+1);[m[i],m[j]]=[m[j],m[i]]}const c=deux(m);if(lt(c)<lt(bo))bo=c}
const P=i=>[180+vis[i][0]*140,158-vis[i][1]*140],tr=(o,p,c)=>{const pt=[...o,o[0]].map(P);const k=p*(pt.length-1),n=Math.floor(k),q=pt.slice(0,n+1);if(n<pt.length-1)q.push([mx(pt[n][0],pt[n+1][0],k-n),mx(pt[n][1],pt[n+1][1],k-n)]);return Po(q,c,4)+Ci(q[q.length-1][0],q[q.length-1][1],7,c)},pts=()=>vis.map((_,i)=>Ci(...P(i),i>25?5.5:i>23?8:4.5,i>23?'r':'k')).join('');
D(48,{t:"Dessiner en un seul trait",a:"Un visage reconnaissable, sans lever le crayon, avec le moins d'encre possible. C'est la tournée du livreur, déguisée en dessin.",
g:{k:'min',r:"le même visage de 31 points",b:"le trait le plus court",u:"cm",e:[["Départ : un ordre au hasard",314,"Un gribouillage."],["L'ordre de la liste",98,"Le contour, puis les yeux, puis la bouche."],["Le plus proche voisin",91,"Simple et rapide, selon le point de départ."],["Meilleur trait trouvé",87,"Aucun croisement."]],l:["Meilleur connu",87,"Trouvé par de nombreuses recherches, sans preuve absolue."],f:"De 314 à 87 cm d'encre pour le même portrait : 3,6 fois moins."},alt:"Un visage se dessine d'un seul trait continu",
an:{t:"Du nuage de points au portrait",s:[
[6,"Quelques points bien placés suffisent pour reconnaître un visage : c'est le minimum d'information.",p=>vis.map((_,i)=>Op(ez(p,i*.022,i*.022+.1),Ci(...P(i),i>25?5.5:i>23?8:4.5,i>23?'r':'k'))).join('')+Tx(180,328,'31 points',18)],
[8,"Reliés dans n'importe quel ordre, ils donnent un gribouillage : "+fr(lt(mel)*10,0)+" cm de trait.",p=>pts()+tr(mel,cl(p,0,.9),'g')+Tx(180,328,p>.9?'gribouillage : '+fr(lt(mel)*10,0)+' cm':'',18)],
[10,"Avec le bon ordre, un seul trait de "+fr(lt(bo)*10,0)+" cm dessine tout, sans aucun croisement.",p=>pts()+tr(bo,cl(p,0,.92),'r')+Tx(180,328,p>.92?'un seul trait : '+fr(lt(bo)*10,0)+' cm':'',18)],
[9,"Et peut-on repasser zéro fois sur un trait ? Pour cette maison, oui, à condition de partir d'un coin du bas.",p=>{const B={a:[90,290],b:[90,150],t:[180,60],c:[270,150],d:[270,290]},o=['a','b','t','c','b','d','c','a','d'].map(k=>B[k]),k=cl(p,.04,.94)*8,n=Math.min(7,Math.floor(k)),q=[...o.slice(0,n+1),[mx(o[n][0],o[n+1][0],k-n),mx(o[n][1],o[n+1][1],k-n)]];return [['a','b'],['b','t'],['t','c'],['c','b'],['b','d'],['d','c'],['c','a'],['a','d']].map(e=>Li(...B[e[0]],...B[e[1]],'l',4)).join('')+Po(q,'r',6)+Ci(...q[q.length-1],9,'r')+Object.values(B).map(v=>Ci(...v,7,'k')).join('')+Tx(64,312,'départ',15)}]]},
c:[["Moins d'encre, même visage","<p>On choisit des points là où l'image est sombre, puis on cherche l'ordre qui donne le trait le plus court. Un programme peut y ajouter une pénalité pour les virages trop secs, afin d'obtenir une ligne souple.</p><p>Des artistes dessinent ainsi depuis longtemps. L'ordinateur, lui, cherche avec le recuit simulé du jour 32.</p>"],
["Ne jamais repasser au même endroit","<p>Autre défi : dessiner une figure <b>imposée</b> sans lever le crayon ni repasser sur un trait. Le mathématicien Leonhard Euler a donné la règle en 1736. Compte les traits qui arrivent à chaque point :</p><ul><li>si tous les nombres sont pairs, c'est possible de n'importe où ;</li><li>s'il y a exactement deux points impairs, il faut partir de l'un et finir à l'autre ;</li><li>sinon, c'est impossible.</li></ul>"],
["Une réponse sans essayer","<p>Le carré avec ses deux diagonales a quatre coins de trois traits : impossible, inutile d'insister. La maison, avec son toit, n'en a plus que deux : possible.</p><p>Quelle économie ! Compter quelques nombres remplace des centaines d'essais. Une bonne théorie est le plus petit effort pour le plus grand nombre de réponses.</p>"]],
l:["une fonction de coût à deux termes","<p>Pour un tracé passant par les points P₁, …, Pₙ, on minimise :</p><p class='eq'>coût = Σ |PᵢPᵢ₊₁| + λ Σ (1 − cos θᵢ)</p><p>θᵢ est l'angle dont on tourne en Pᵢ : la pénalité vaut 0 tout droit, 1 pour un virage à angle droit, 2 pour un demi-tour. λ règle le compromis entre longueur et souplesse : on se déplace sur une frontière de Pareto.</p><p>Le problème contient celui du voyageur de commerce (λ = 0) : il est difficile, et plusieurs tracés très différents peuvent avoir des coûts presque égaux.</p><p>La règle d'Euler se démontre facilement dans un sens : chaque passage par un point utilise deux traits, un pour entrer et un pour sortir. Seuls le départ et l'arrivée peuvent avoir un nombre impair de traits.</p>"],
r:["Peu de points bien choisis suffisent à reconnaître une forme.","Une fonction de coût peut mélanger deux buts, avec un poids pour chacun.","Règle d'Euler : au plus deux points impairs pour dessiner sans repasser."],
m:"Dessine un animal en un seul trait continu, sans lever le crayon. Recommence avec deux fois moins de traits. Le reconnaît-on encore ?",
q:[M("Quand une figure peut-elle être dessinée sans lever le crayon ni repasser ?",["Quand elle a zéro ou deux points impairs","Quand elle a au moins quatre points impairs","Quand elle ne contient aucun triangle","Quand tous ses traits sont égaux"],"C'est la règle d'Euler (pour une figure d'un seul morceau)."),
N("Un carré avec ses deux diagonales qui se croisent sans point au centre : combien de traits arrivent à chaque coin ?",3,0,"","Deux côtés et une diagonale : 3 traits."),
M("Peut-on alors dessiner cette figure sans lever le crayon ni repasser ?",["Non, elle a quatre points impairs","Oui, en partant du centre","Oui, en partant d'un coin","Non, car elle a trop peu de traits"],"Quatre coins impairs : c'est plus que les deux autorisés."),
N("Dans un simple carré sans diagonale, combien de points sont impairs ?",0,0,"","Chaque coin reçoit 2 traits : aucun point impair, 0. On peut partir de n'importe où."),
M("Pour un portrait en un trait, que cherche-t-on à minimiser ?",["La longueur du trait","La ressemblance","Le nombre de couleurs","La taille de la feuille"],"On garde la ressemblance grâce aux points, et on économise l'encre."),
M("À quel problème déjà vu ressemble la recherche du meilleur ordre des points ?",["La tournée du livreur","La canette idéale","Le sac à dos","La limite de Betz"],"Visiter tous les points une fois avec le trajet le plus court."),
N("La pénalité d'un virage vaut 1 − cos θ. Combien pour un angle droit (θ = 90°) ?",1,0,"","cos 90° = 0, donc 1 − 0 = 1."),
N("Et pour un demi-tour (θ = 180°) ?",2,0,"","cos 180° = −1, donc 1 − (−1) = 2."),
N("Un tracé mesure 10 et a un total de virages de 8. Avec λ = 0,05, quel est son coût ?",10.4,0,"","10 + 0,05 × 8 = 10,4."),
M("Que se passe-t-il en général si l'on augmente λ ?",["Le trait devient plus souple, quitte à s'allonger","Le trait devient plus court et plus anguleux","Le nombre de points diminue","Le coût ne change pas"],"On donne plus d'importance aux virages, donc moins à la longueur.")],
py:{t:"ton portrait en un seul trait",lib:"numpy pillow matplotlib",i:"Le grand projet Python du parcours. Le programme choisit des points dans une image, cherche le meilleur trait par recuit simulé et montre l'évolution du coût. Sans image, il dessine un visage d'exemple. Avec une photo, écris son nom dans la variable IMAGE.",
c:`import math
import random
import matplotlib.pyplot as plt
import numpy as np
from PIL import Image

IMAGE = ""             # par exemple "portrait.png", une image claire et contrastée
NB_POINTS = 120
POIDS_VIRAGE = 0.05    # 0 : le plus court possible ; 0.2 : plus souple

def visage():
    tour = [(0.85 * math.cos(2 * math.pi * k / 24), math.sin(2 * math.pi * k / 24)) for k in range(24)]
    return tour + [(-0.32, 0.28), (0.32, 0.28), (-0.38, -0.32), (-0.18, -0.48), (0, -0.52), (0.18, -0.48), (0.38, -0.32)]

def points_image(nom):
    img = Image.open(nom).convert("L")
    img.thumbnail((160, 160))
    gris = np.asarray(img, dtype=float)
    poids = (255 - gris) ** 2  #@ plus le pixel est sombre (proche de 0), plus son poids est grand
    choix = np.random.default_rng(0).choice(gris.size, NB_POINTS, replace=False, p=(poids / poids.sum()).ravel())
    h, l = gris.shape
    return [((i % l - l / 2) / (max(h, l) / 2), -(i // l - h / 2) / (max(h, l) / 2)) for i in map(int, choix)]

def virage(a, b, c):
    ux, uy, vx, vy = b[0] - a[0], b[1] - a[1], c[0] - b[0], c[1] - b[1]
    n = math.hypot(ux, uy) * math.hypot(vx, vy)
    if n == 0:
        return 0
    return 1 - (ux * vx + uy * vy) / n  #@ 1 moins le cosinus de l'angle (produit scalaire divisé par n)

def cout(ordre, pts):
    total = 0
    for i in range(len(ordre)):
        a, b, c = pts[ordre[i - 2]], pts[ordre[i - 1]], pts[ordre[i]]
        total += math.dist(b, c) + POIDS_VIRAGE * virage(a, b, c)  #@ longueur du trait, plus poids fois virage
    return total

def recuit(pts, etapes=30000, T=2.0, refroidissement=0.9997):
    random.seed(42)
    ordre = list(range(len(pts)))
    random.shuffle(ordre)
    actuel = cout(ordre, pts)
    meilleur, record, histoire = ordre[:], actuel, []
    for etape in range(etapes):
        i, j = sorted(random.sample(range(len(pts)), 2))
        essai = ordre[:i] + ordre[i:j + 1][::-1] + ordre[j + 1:]     # retourne un morceau du trait
        nouveau = cout(essai, pts)
        delta = nouveau - actuel
        if delta <= 0 or random.random() < math.exp(-delta / max(T, 1e-12)):  #@ règle du recuit simulé (jour 32)
            ordre, actuel = essai, nouveau
            if actuel < record:
                meilleur, record = ordre[:], actuel
        T = T * refroidissement
        if etape % 200 == 0:
            histoire.append((etape, actuel, record, T))
    return meilleur, record, histoire

pts = points_image(IMAGE) if IMAGE else visage()
depart = cout(random.Random(1).sample(range(len(pts)), len(pts)), pts)
ordre, final, histoire = recuit(pts)
print("Coût d'un ordre au hasard :", round(depart, 2))
print("Coût après recuit         :", round(final, 2))

fig, (g, d) = plt.subplots(1, 2, figsize=(12, 5))
boucle = [pts[i] for i in ordre + ordre[:1]]
g.plot(*zip(*boucle), color="black")
g.set_aspect("equal")
g.axis("off")
etapes, actuels, records, T = zip(*histoire)
d.plot(etapes, actuels, color="gray", label="coût actuel")
d.plot(etapes, records, color="red", label="meilleur coût")
d.set_xlabel("étapes")
d.legend()
plt.show()`,
o:"à gauche du graphique, le coût oscille : le programme explore. À droite, il se fige. Essaie POIDS_VIRAGE à 0, puis à 0.2, et change la valeur de random.seed : retrouves-tu toujours le même dessin ?"}})}

{const J49=[['pizza',5,'r','b'],['gâteau',30,'y','o'],['pain',15,'u','b']],or=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]],fin=o=>{let t=0;return o.map(i=>t+=J49[i][1])},mo=o=>fin(o).reduce((a,b)=>a+b)/3;
D(49,{t:"Dans quel ordre faire les choses ?",a:"Un seul four, trois plats, trois personnes qui attendent. La durée totale est toujours de 50 minutes. Et pourtant, l'ordre change tout.",
g:{k:'min',r:"les trois mêmes plats, un seul four",b:"la plus petite attente moyenne",u:"min",e:[["Départ : du plus long au plus court",41.7,"La pizza attend trois quarts d'heure."],["Pizza, gâteau, pain",30,"Déjà bien mieux."],["Réglage idéal : du plus court au plus long",25,"5, puis 15, puis 30 minutes."]],l:["Limite prouvée",25,"Les 6 ordres ont été comparés."],f:"De 41,7 à 25 minutes d'attente, avec le même four."},
lab:{g:"Fais défiler les 6 ordres",x:['Ordre','',1,6,1,4],y:['Attente moyenne','min'],disc:true,f:k=>mo(or[k-1]),yr:[0,50],fy:y=>fr(y,1)+' min',
m:k=>k==2?"Le minimum : 25 minutes. Du plus court au plus long.":k==4||k==6?"Le pain et le gâteau d'abord : la pizza de 5 minutes attend trois quarts d'heure.":"On peut faire mieux en avançant les plats courts.",
d:k=>{const o=or[k-1],f=fin(o);let t=0;return Tx(20,34,'le four',16,'k','start')+o.map(i=>{const x=20+t*6.4,w=J49[i][1]*6.4;t+=J49[i][1];return Re(x,46,w,54,J49[i][2],'k',3,5)+(w>50?Tx(x+w/2,79,J49[i][0],16,J49[i][3]):'')}).join('')+Tx(20,140,'l\u2019attente de chacun',16,'k','start')+o.map((i,j)=>Re(20,154+j*46,f[j]*6.4*.66,32,J49[i][2],'k',2,5)+Tx(30+f[j]*6.4*.66,176+j*46,J49[i][0]+' : '+f[j]+' min',15,'k','start')).join('')+Tx(180,322,'fin de la cuisson : 50 min dans tous les cas',15)}},
c:[["Les plus courts d'abord","<p>Une pizza cuit en 5 minutes, un pain en 15, un gâteau en 30. Si le gâteau passe en premier, tout le monde attend au moins 30 minutes. Si la pizza passe en premier, elle ne fait attendre les autres que 5 minutes.</p><p>Du plus court au plus long : 5, 20 et 50 minutes, soit <b>25 minutes</b> en moyenne. Dans l'ordre inverse : 41,7. Aucune ressource de plus, juste un meilleur ordre.</p>"],
["Faire deux choses en même temps","<p>Autre gain gratuit : repérer ce qui avance sans toi. Pendant que l'eau chauffe (10 min), tu coupes les légumes (8 min). Puis tout cuit ensemble (12 min). Total : 22 minutes au lieu de 30.</p><p>La plus longue chaîne d'actions qui doivent se suivre s'appelle le <b>chemin critique</b>. Raccourcir autre chose ne sert à rien.</p>"],
["Attention à l'injustice","<p>« Les plus courts d'abord » minimise l'attente moyenne, mais si de petites tâches arrivent sans cesse, la grande n'est jamais faite. C'est vrai dans une file d'attente, et c'est vrai pour ton grand devoir du mois.</p><p>Un bon but devrait dire : attente moyenne faible <b>et</b> personne n'attend plus de tant.</p>"]],
l:["la preuve par échange","<p>On traite des tâches de durées p₁, p₂, …, pₙ dans cet ordre. La somme des attentes est :</p><p class='eq'>n·p₁ + (n − 1)·p₂ + … + 1·pₙ</p><p>La première durée est comptée n fois : il vaut mieux qu'elle soit petite.</p><p><b>Preuve par échange.</b> Suppose qu'un ordre optimal place une tâche longue a juste avant une plus courte b. Échange-les : b se termine a minutes plus tôt, a se termine b minutes plus tard, et rien d'autre ne bouge. La somme change de b − a < 0. L'ordre n'était donc pas optimal : contradiction.</p><p>Si les tâches ont des importances wᵢ, la règle devient : trier par wᵢ/pᵢ décroissant (règle de Smith, 1956). C'est un cas où l'algorithme glouton est prouvé optimal.</p>"],
r:["Du plus court au plus long : l'attente moyenne est minimale.","L'ordre et le parallèle font gagner du temps sans ressource supplémentaire.","Le chemin critique fixe la durée minimale d'un projet."],
m:"Liste tes tâches de demain avec leur durée. Classe-les du plus court au plus long, puis entoure ce qui peut avancer pendant que tu fais autre chose.",
q:[N("Ordre gâteau (30), pizza (5), pain (15). Au bout de combien de minutes le pain est-il prêt ?",50,0,"min","30 + 5 + 15 = 50 minutes."),
N("Dans le meilleur ordre, les plats sortent à 5, 20 et 50 min. Quelle est l'attente moyenne ?",25,0,"min","(5 + 20 + 50) ÷ 3 = 75 ÷ 3 = 25 minutes."),
M("Quelle règle minimise l'attente moyenne ?",["Du plus court au plus long","Du plus long au plus court","Par ordre alphabétique","Le plus lourd en premier"],"Une tâche longue placée au début fait attendre tout le monde."),
M("L'ordre change-t-il l'heure à laquelle tout est terminé ?",["Non, c'est toujours 50 minutes","Oui, il divise la durée par deux","Oui, mais seulement avec un gâteau","Non, sauf si le four est éteint"],"Le total des durées est le même. Seule l'attente moyenne change."),
N("L'eau chauffe en 10 min. Pendant ce temps, tu coupes les légumes (8 min). Puis la cuisson dure 12 min. Quelle est la durée totale ?",22,0,"min","Les deux premières actions se superposent : 10 + 12 = 22 minutes."),
N("Combien d'ordres possibles pour 4 tâches ?",24,0,"","4 × 3 × 2 × 1 = 24."),
N("Trois tâches durent 10, 2 et 4 minutes. Quelle est la plus petite attente moyenne ?",8,0,"min","Ordre 2, 4, 10 : fins à 2, 6 et 16. (2 + 6 + 16) / 3 = 8 minutes."),
M("Que montre la preuve par échange ?",["Échanger une longue placée avant une courte améliore toujours","Tous les ordres donnent la même attente","Il faut essayer tous les ordres possibles","L'ordre optimal change chaque jour"],"L'ordre croissant est donc le seul qu'on ne peut pas améliorer (à égalité de durées près)."),
N("A dure 10 min (importance 1), B dure 20 min (importance 4). En faisant B d'abord, que vaut la somme importance × heure de fin ?",110,0,"","B finit à 20 : 4 × 20 = 80. A finit à 30 : 1 × 30 = 30. Total 110. Avec A d'abord : 10 + 120 = 130."),
M("Quel est le risque de « toujours le plus court d'abord » ?",["Une longue tâche peut attendre indéfiniment","Les tâches courtes durent plus longtemps","Le temps total augmente à chaque fois","Les tâches se mélangent entre elles"],"Si de petites tâches arrivent sans arrêt, la grande est toujours repoussée.")],
py:{t:"organiser une file d'attente",i:"Compare plusieurs règles sur la même liste de tâches.",
c:`from itertools import permutations

taches = {"pizza": 5, "gâteau": 30, "pain": 15, "quiche": 25, "toast": 2}

def attente_moyenne(ordre):
    temps, somme = 0, 0
    for nom in ordre:
        temps += taches[nom]  #@ ajoute la durée de cette tâche
        somme += temps  #@ ajoute l'instant où elle se termine
    return somme / len(ordre)

arrivee = list(taches)
court = sorted(taches, key=taches.get)
long = court[::-1]
exact = min(permutations(taches), key=attente_moyenne)

for nom, ordre in [("ordre d'arrivée", arrivee), ("long d'abord", long), ("court d'abord", court), ("tous les ordres essayés", exact)]:
    print(nom, ":", round(attente_moyenne(ordre), 1), "min", list(ordre))`,
o:"« court d'abord » trouve le même résultat que l'essai des 120 ordres. Ajoute deux fours : comment répartirais-tu les plats ?"}})}

{const f50=x=>100*Math.exp(-(((x-3)/.35)**2))+86*Math.exp(-(((x-7)/1.7)**2)),mo50=(x,s=1)=>{let t=0;for(let i=0;i<=40;i++)t+=f50(x-s+2*s*i/40);return t/41};
D(50,{t:"Un gain qui tient la route : ton projet final",a:"Un réglage parfait qui s'effondre au moindre défaut ne rapporte rien. Cherche celui qui donne le plus dans la vraie vie, puis mesure ton propre gain.",
proj:1,
g:{r:"un réglage qui bouge toujours un peu (plus ou moins 1)",b:"le meilleur résultat moyen",u:"",e:[["Départ : un réglage au hasard, 4,5",14.5,"Entre les deux bosses : presque rien."],["Le record sur le papier, 3",31.1,"100 en théorie, mais le moindre écart fait tout perdre."],["Sur la pente de la colline, 5,5",41.5,"Moins beau sur le papier, déjà meilleur en vrai."],["Réglage idéal : 7",76.6,"Une colline large : un écart coûte peu."]],l:["Limite si rien ne bougeait",86,"Le sommet de la colline, avec un réglage parfait."],f:"De 31 à 77 en choisissant le réglage solide plutôt que le record fragile."},
v:2,
lab:{x:['Réglage','',1,10,.1,3],y:['Résultat moyen quand ça bouge',''],f:x=>mo50(x),yr:[0,100],o:x=>[['Résultat parfait',fr(f50(x),0)]],
m:x=>Math.abs(x-3)<.25?"Record sur le papier : 100. Mais un petit écart suffit pour tout perdre.":Math.abs(x-7)<.3?"Moins haut sur le papier, mais solide : le meilleur choix dans la vraie vie.":x<4.5?"Le pic est étroit : regarde la moyenne chuter.":"La colline est large : un écart coûte peu.",
d:x=>{const X=v=>10+(v-.5)*34.5,Y=v=>290-v*2.35;let d='M10 290';for(let i=0;i<=200;i++){const v=.5+i*.05;if(v<=10.35)d+=`L${fx(X(v))} ${fx(Y(f50(v)))}`}return Op(.4,Re(X(x-1),30,69,260,'r'))+Pa(d+'L350 290Z','y','k',4)+Op(.28,Re(X(x-1),30,69,260,'r'))+Ci(X(x),Y(f50(x)),10,'r','b',3)+Tx(180,322,'zone rouge : ce qui peut arriver en vrai',15)}},
c:[["Le geste qui fait gagner","<p>Au réglage 3, le résultat est de 100. Mais la main tremble, la température varie, les mesures sont imprécises. Si le réglage bouge d'une unité, la moyenne tombe à 31.</p><p>Au réglage 7, le résultat n'est que de 86 sur le papier, mais il reste à 77 en moyenne. C'est un optimum <b>robuste</b>. Ne compte jamais un gain avant de l'avoir secoué.</p>"],
["La méthode complète, en six gestes","<ul><li>Je nomme la <b>ressource</b>, le <b>but</b> et le <b>réglage</b>.</li><li>Je mesure mon résultat de <b>départ</b>.</li><li>J'améliore le réglage, essai après essai, en dépensant le moins possible.</li><li>Je cherche la <b>limite</b> théorique et ma distance à elle.</li><li>Je <b>secoue</b> ma solution : tient-elle encore ?</li><li>Arrivé à la limite, je change un <b>autre réglage</b>.</li></ul>"],
["Ton projet final","<p>Choisis un sujet réel : une boîte, un trajet, un budget, un emploi du temps, une recette, un petit programme. Fais au moins cinq mesures, puis remplis la fiche « Mon gain » ci-dessous.</p><p>Présente ton travail en trois minutes : ce que tu dépensais, ce que tu obtenais, ce que tu obtiens maintenant.</p>"]],
l:["optimisation robuste et bilan des outils","<p>Au lieu de maximiser f(x), on maximise ce qu'on obtient malgré une perturbation δ :</p><p class='eq'>en moyenne : max E[f(x + δ)]<br>au pire : max min f(x + δ)</p><p>Près d'un sommet, f(x + δ) ≈ f(x) + ½f''(x)δ². La <b>courbure</b> f'' mesure donc la fragilité : une grande courbure, un pic étroit.</p><p><b>Tes outils :</b></p><ul><li>forme canonique et dérivée (jours 1, 2, 5) ;</li><li>convexité et unicité (4, 7) ;</li><li>bornes impossibles à dépasser : isopérimétrie, Carnot, Betz, Shannon, Landauer, Cramér-Rao, Grover (8, 21, 23, 25, 26, 44, 45) ;</li><li>algorithmes : gradient, recuit, programmation dynamique (31 à 33) ;</li><li>décision : Pareto, espérance, robustesse (39, 40, 50).</li></ul><p>Pour un Grand Oral, pars d'un objet simple (la canette, l'éolienne, la gamme) et finis sur la borne qui le limite.</p>"],
r:["Un optimum robuste vaut mieux qu'un record fragile.","Six questions suffisent pour attaquer n'importe quel problème.","Une limite démontrée évite de chercher l'impossible."],
m:"Présente ton projet final en trois minutes à quelqu'un qui n'a pas suivi le parcours. S'il peut nommer ta ressource, ton but et ton réglage, c'est gagné.",
q:[M("Par quoi commence-t-on face à un nouveau problème ?",["Nommer la ressource, le but et le réglage","Calculer tout de suite une dérivée","Essayer toutes les solutions","Chercher la réponse d'un autre"],"Sans question bien posée, aucun calcul n'a de sens."),
M("Qu'est-ce qu'un optimum robuste ?",["Il reste bon même si le réglage bouge un peu","Il donne le plus grand résultat sur le papier","Il est obtenu avec un objet très solide","Il ne peut jamais être calculé"],"La courbe est large autour de lui."),
N("Tu obtenais 40 et tu obtiens maintenant 60 avec la même dépense. Quel est ton gain, en pourcentage ?",50,0,"%","(60 − 40) ÷ 40 = 0,5, soit 50 % de plus."),
N("Départ 40, résultat 60, limite 80. Quelle part du chemin vers la limite as-tu parcourue, en % ?",50,0,"%","(60 − 40) ÷ (80 − 40) = 20 ÷ 40 = 50 %."),
M("Tu es à 98 % de la limite. Que faire pour gagner beaucoup plus ?",["Changer un autre réglage","Affiner encore le même réglage","Recommencer depuis le départ","Ignorer la limite"],"Il ne reste que 2 % à gagner ici. Un autre réglage peut déplacer la limite."),
N("Révision : quelle est la plus grande surface d'un rectangle fait avec 60 cm de ficelle ?",225,0,"cm²","60 ÷ 4 = 15 cm de côté, 15 × 15 = 225 cm²."),
N("Quel est le maximum de f(x) = x(20 − 2x) ?",50,0,"","Racines 0 et 10, sommet en x = 5 : 5 × 10 = 50."),
N("Quel est le minimum de f(x) = x + 9/x pour x > 0 ?",6,0,"","1 − 9/x² = 0 donne x = 3, et f(3) = 3 + 3 = 6."),
M("Quelle propriété garantit qu'il n'y a pas deux minimums différents ?",["La stricte convexité","La continuité","La dérivabilité","La positivité"],"Une fonction strictement convexe a au plus un minimum."),
N("Une éolienne capte 47,4 % du vent, la limite est de 59,3 %. À quel pourcentage de la limite est-elle, à l'unité ?",80,.6,"%","47,4 / 59,3 ≈ 0,80, soit 80 %.")],
py:{t:"la boîte à outils de ton projet",i:"Remplace la fonction resultat par la tienne : le programme cherche l'optimum, puis teste s'il résiste aux imprévus.",
c:`import random
from math import exp

random.seed(0)

def resultat(x):          # à remplacer par ton propre problème
    return 100 * exp(-((x - 3) / 0.35) ** 2) + 86 * exp(-((x - 7) / 1.7) ** 2)

DEBUT, FIN, SECOUSSE = 1, 10, 1.0
secousses = [random.uniform(-SECOUSSE, SECOUSSE) for _ in range(500)]

def moyenne_secouee(x):
    return sum(resultat(x + s) for s in secousses) / len(secousses)  #@ moyenne de resultat(x + s) sur toutes les secousses

def pire_cas(x):
    return min(resultat(x + s) for s in secousses)  #@ plus petit resultat(x + s)

reglages = [DEBUT + (FIN - DEBUT) * k / 900 for k in range(901)]
for nom, critere in [("sur le papier", resultat), ("en moyenne", moyenne_secouee), ("au pire", pire_cas)]:
    x = max(reglages, key=critere)
    print("Meilleur réglage", nom, ":", round(x, 2), "| papier", round(resultat(x)), "moyenne", round(moyenne_secouee(x)), "pire", round(pire_cas(x)))`,
o:"le meilleur réglage change dès que l'on tient compte des imprévus. À partir de quelle valeur de SECOUSSE la colline bat-elle le pic en moyenne ?"}})}
