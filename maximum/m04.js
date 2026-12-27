/* Module 4 : la nature */
{const sang=(y0,w,n,p,sp,c='r')=>seq(n,i=>{const x=((i/n+p*sp)%1)*360;return Ci(x,y0+((i*37)%100/100-.5)*(w-14),6,'b')});
const tube=(y,w)=>Re(-5,y-w/2,370,w,'r','k',4);
const barre=(y,t,v,c)=>Tx(20,y+15,t,15,'k','start')+Re(130,y,v,20,c,'k',2);
D(16,{t:"Le bon diamètre pour un vaisseau sanguin",a:"Trop fin, le cœur s'épuise. Trop large, il faut fabriquer et nourrir trop de sang. Ton corps règle ce compromis partout, sans calculatrice.",
g:{k:'min',r:"le même débit de sang",b:"la plus petite dépense (100 = le minimum)",e:[["Départ : vaisseau deux fois trop fin",550,"Le cœur s'épuise à pousser."],["Vaisseau deux fois trop large",269,"Trop de sang à nourrir."],["Vaisseau 20 % trop large",112,"Presque bien."],["Réglage idéal",100,"Les deux dépenses s'équilibrent."]],l:["Limite du modèle",100,"Le minimum de la courbe."],f:"Cinq fois et demie moins d'énergie pour transporter le même sang."},alt:"Du sang circule dans des vaisseaux de différents diamètres",
an:{t:"Fin ou large ?",s:[
[7,"Vaisseau très fin : le sang frotte partout contre la paroi. Le cœur doit pousser beaucoup plus fort.",p=>tube(110,30)+sang(110,30,14,p,1.2)+barre(200,'effort du cœur',205,'r')+barre(236,'sang à nourrir',18,'y')+barre(282,'dépense totale',223,'k')],
[7,"Vaisseau très large : le sang coule facilement, mais il y en a trop à fabriquer et à entretenir.",p=>tube(110,150)+sang(110,150,34,p,.4)+barre(200,'effort du cœur',6,'r')+barre(236,'sang à nourrir',200,'y')+barre(282,'dépense totale',206,'k')],
[7,"Entre les deux, un diamètre rend la dépense totale minimale.",p=>tube(110,72)+sang(110,72,22,p,.8)+barre(200,'effort du cœur',34,'r')+barre(236,'sang à nourrir',68,'y')+barre(282,'dépense totale',102,'k')],
[9,"Quand un vaisseau se divise en deux branches égales, le bon rayon de chaque branche est environ 0,79 fois celui du tronc.",p=>{const g=Pa('M-10 170H150','n','k',68)+Pa('M145 170C200 170 220 80 370 70M145 170C200 170 220 260 370 270','n','k',55)+Pa('M-10 170H150','n','r',60)+Pa('M145 170C200 170 220 80 370 70M145 170C200 170 220 260 370 270','n','r',47);return g+seq(16,i=>{const u=(i/16+p*1.3)%1,s=i%2?1:-1,o=((i*31)%10-5)*1.6;if(u<.42)return Ci(u/.42*150,170+o*1.6,6,'b');const k=(u-.42)/.58;return Ci(150+k*215,170+s*(k*k*(3-2*k))*100+o,6,'b')})+Tx(60,226,'rayon 1',16)+Tx(290,34,'rayon 0,79',16)+Tx(290,322,'rayon 0,79',16)}]]},
c:[["Deux dépenses qui s'opposent","<p>Faire circuler le sang coûte de l'énergie de deux façons. Il faut le <b>pousser</b>, et cela devient très dur quand le tuyau est fin : diviser le rayon par 2 rend le passage 16 fois plus difficile. Il faut aussi <b>l'entretenir</b>, et cela coûte d'autant plus qu'il y a de sang dans le tuyau.</p><p>Le meilleur rayon équilibre les deux dépenses.</p>"],
["La loi des cubes","<p>En 1926, le physiologiste Cecil Murray a calculé ce qui se passe à un embranchement. Le cube du rayon du tronc est égal à la somme des cubes des rayons des branches :</p><p class='eq'>r₀³ = r₁³ + r₂³</p><p>Exemple : un tronc de rayon 6 peut se partager en trois branches de rayons 3, 4 et 5, car 27 + 64 + 125 = 216 = 6³.</p>"],
["Une règle approximative, mais répandue","<p>On retrouve à peu près cette loi dans les petites artères, dans les bronches et dans les nervures de certaines feuilles. Les ingénieurs s'en servent pour dessiner des radiateurs et des puces à fluides.</p><p>Elle n'est pas exacte partout : près du cœur, le sang arrive par à-coups et les grosses artères suivent plutôt une règle proche des carrés.</p>"]],
l:["d'où viennent les cubes","<p>Pour un débit Q, la loi de Poiseuille donne une puissance de pompage proportionnelle à Q²/r⁴. Le coût d'entretien est proportionnel au volume, donc à r². Par unité de longueur :</p><p class='eq'>P(r) = aQ²/r⁴ + b r²</p><p>P'(r) = −4aQ²/r⁵ + 2br s'annule quand r⁶ = 2aQ²/b, donc Q est proportionnel à <b>r³</b>.</p><p>Or le débit se conserve à un embranchement : Q₀ = Q₁ + Q₂. D'où r₀³ = r₁³ + r₂³.</p><p>Pour deux branches égales, r₁ = r₀/∛2 ≈ 0,794 r₀. La section totale est alors multipliée par 2 × 0,794² ≈ 1,26 : le sang ralentit en avançant, ce qui facilite les échanges.</p>"],
r:["Un tuyau trop fin coûte à la pompe, un tuyau trop large coûte en contenu.","Loi de Murray : le cube du tronc est la somme des cubes des branches.","Une loi naturelle est souvent une bonne approximation, pas une règle parfaite."],
m:"Observe les nervures d'une feuille ou les branches d'un arbre. Mesure un tronc et ses deux branches : la règle des cubes marche-t-elle, à peu près ?",
q:[M("Que se passe-t-il quand un vaisseau est trop fin ?",["Le cœur doit pousser plus fort","Le sang devient plus léger","Le sang coule tout seul","Le vaisseau contient trop de sang"],"Le frottement augmente énormément quand le rayon diminue."),
M("Pourquoi ne pas avoir des vaisseaux géants partout ?",["Il faudrait trop de sang à entretenir","Le sang ne pourrait plus y couler","Le cœur pousserait beaucoup plus fort","Les vaisseaux seraient trop solides"],"Le sang est un tissu vivant : le fabriquer et le nourrir coûte de l'énergie."),
N("La difficulté de passage est divisée par 16 quand le rayon double. Par combien est-elle multipliée si le rayon est divisé par 2 ?",16,0,"","C'est l'effet inverse : 2 × 2 × 2 × 2 = 16 fois plus difficile."),
N("Un tronc de rayon 10 se divise en deux branches égales (facteur 0,794). Quel est le rayon de chaque branche ?",7.94,.05,"","10 × 0,794 = 7,94."),
M("Que dit la loi de Murray ?",["Les cubes des rayons s'additionnent","Les rayons s'additionnent","Les diamètres sont tous égaux","Les longueurs s'additionnent"],"r₀³ = r₁³ + r₂³."),
N("Trois branches ont pour rayons 3, 4 et 5. Quel est le rayon du tronc d'après la loi de Murray ?",6,0,"","27 + 64 + 125 = 216, et 6 × 6 × 6 = 216. Le rayon est 6."),
M("Quelle fonction représente la dépense totale pour un débit donné ?",["a/r⁴ + b r²","a r⁴ + b/r²","a r + b","a/r + b/r²"],"Le pompage diminue comme 1/r⁴, l'entretien augmente comme r²."),
M("À l'optimum, le débit Q est proportionnel à…",["r³","r","r²","r⁴"],"r⁶ est proportionnel à Q², donc Q est proportionnel à r³."),
N("Deux branches égales de rayon 2 : quel est le rayon du tronc, au centième ?",Math.cbrt(16),.02,"","r₀³ = 8 + 8 = 16, donc r₀ = ∛16 ≈ 2,52."),
N("Pour deux branches égales, par combien la section totale est-elle multipliée ? Calcule 2 × 0,794², au centième.",2*.794**2,.01,"","2 × 0,630 ≈ 1,26. Le sang ralentit donc après l'embranchement.")],
py:{t:"retrouver la loi des cubes",i:"Cherche le rayon le moins coûteux pour plusieurs débits, puis regarde comment il varie.",
c:`def depense(r, debit):
    pompage = debit ** 2 / r ** 4
    entretien = r ** 2
    return pompage + entretien  #@ additionne les deux dépenses

def meilleur_rayon(debit):
    rayons = [k / 1000 for k in range(100, 10000)]
    return min(rayons, key=lambda r: depense(r, debit))

for debit in (1, 2, 4, 8, 16):
    r = meilleur_rayon(debit)
    rapport = debit / r ** 3  #@ débit divisé par le cube du rayon
    print("débit", debit, "rayon", round(r, 3), "débit / r³ =", round(rapport, 3))

r0, r1 = meilleur_rayon(2), meilleur_rayon(1)
print("Une branche vaut", round(r1 / r0, 3), "fois le tronc")`,
o:"le rapport débit / r³ est constant : c'est la loi de Murray. Remplace r ** 4 par r ** 5 (écoulement turbulent) : l'exposant 3 tient-il encore ?"}})}

{const sol=h=>{const Y=260;return Pa(`M10 ${Y-50}H100C130 ${Y-50} 140 ${Y-50-h} 180 ${Y-50-h}S230 ${Y+30} 260 ${Y+30}H350V330H10Z`,'y','k',4)};
const kT=(T,E=50)=>{const t=T+273.15,m=325.15;return Math.exp(-E/(.008314*t))/(1+Math.exp(300/.008314*(1/m-1/t)))},kM=Math.max(...Array.from({length:800},(_,i)=>kT(i/10))),re17=T=>Math.round(1000*kT(T)/kM);
D(17,{t:"Produire le plus avec une seule enzyme",a:"Tu n'as droit qu'à une molécule d'enzyme, comme celles des lessives. À quelle température te donnera-t-elle le plus de réactions ?",
lab:{x:['Température','°C',0,75,1,4],y:['Réactions par seconde','',0],f:re17,yr:[0,1000],
m:T=>T===47||T===48?"Le maximum : environ 1 000 réactions par seconde.":T<30?"Trop froid : les molécules arrivent lentement et franchissent mal le mur.":T<47?"De mieux en mieux. Tu peux encore chauffer un peu.":T<58?"Trop chaud : une partie des enzymes se déforme.":"L'enzyme est détruite, comme un blanc d'œuf cuit.",
d:T=>{const n=re17(T),k=1/(1+Math.exp(300/.008314*(1/325.15-1/(T+273.15)))),w=(1-k)*22,s=i=>w*Math.sin(i*2.3+1);return Pa(`M${70+s(1)} ${130+s(2)}Q${70+s(3)} ${90+s(4)} ${110+s(5)} ${90}H140V${140+s(6)}L170 ${166+s(7)}L200 ${140-s(8)}V90H${230+s(9)}Q${280+s(10)} 90 ${280-s(11)} ${130+s(12)}Q${280+s(13)} ${240+s(14)} 170 ${240-s(15)}Q${70+s(16)} ${240+s(17)} ${70+s(1)} ${130+s(2)}Z`,k>.5?'u':'g','k',4)+Tx(172,214,k>.5?'enzyme':'déformée',18,'b')+Pa('M144 40h52v40l-26 22l-26 -22Z','r','k',3)+Re(318,40,18,200,'b','k',3,9)+Re(321,237-T*2.6,12,T*2.6,'r','n',0,6)+Tx(327,264,T+' °C',16)+Re(20,284,320,24,'b','k',3,4)+Re(20,284,320*n/1000,24,k>.5?'v':'r','k',3,4)+Tx(180,330,n+' réactions par seconde',16)}},
g:{r:"une seule molécule d'enzyme pendant une seconde",b:"le plus de réactions possible",e:[["Départ : sans enzyme",0,"Le mur d'énergie est trop haut : une réaction toutes les 1 000 secondes environ."],["Enzyme au réfrigérateur, 4 °C",64,"Le mur est abaissé, mais les molécules bougent peu."],["Enzyme à 20 °C",208,"La chaleur aide : trois fois plus."],["Réglage idéal : 47 °C",999,"Le plus de chaleur possible sans abîmer l'enzyme."]],l:["Limite de cette enzyme",1000,"Au-delà, elle se déforme et s'arrête."],f:"De presque 0 à 1 000 réactions par seconde avec la même molécule."},
v:2,alt:"Une bille franchit une barrière abaissée par une enzyme",
an:{t:"Le raccourci",s:[
[7,"Pour réagir, les molécules doivent franchir un mur d'énergie. S'il est haut, presque toutes échouent.",p=>{const q=(p*3)%1,x=45+Math.sin(q*Math.PI)*82,h=q*1;const y=x<100?198:198-ez((x-100)/45)*70;return sol(150)+Ci(x,y,12,'r')+Tx(180,40,'mur d\u2019énergie',16)+Tx(50,300,'départ',15,'o')+Tx(305,312,'arrivée',15,'o')}],
[8,"L'enzyme abaisse le mur. Le départ et l'arrivée ne changent pas, mais le passage devient facile.",p=>{const h=mx(150,38,ez(p,0,.3)),q=cl(p,.35,.85),x=45+q*260;const f=x=>x<100?210:x<180?210-h*ez((x-100)/80):x<260?mx(210-h,290,ez((x-180)/80)):290;return sol(h)+Pa('M100 210C130 210 140 60 180 60S230 290 260 290','n','g',2,'6 7')+Ci(x,f(x)-12,12,'r')+Tx(290,60,'sans enzyme',15,'g')+Tx(180,240,p>.3?'avec enzyme':'',15,'o')}],
[9,"L'enzyme saisit la molécule qui a la bonne forme, la transforme, la relâche, puis recommence. Elle n'est pas consommée.",p=>{const k=(p*2)%1,a=ez(k,0,.35),o=k>.55,e=ez(k,.6,1);const mol=(x,y,c)=>Pa(`M${x-26} ${y-34}h52v40l-26 22l-26 -22Z`,c,'k',3);let g=Pa('M80 190Q80 150 120 150H150V200L180 226L210 200V150H240Q290 150 290 200Q290 300 180 300Q80 300 80 190Z','u','k',4)+Tx(180,275,'enzyme',18,'b');if(!o)g+=mol(180,mx(20,196,a),'r');else g+=Pa(`M${154-e*90} ${mx(162,20,e)}h24v62l-24 -20Z`,'y','k',3)+Pa(`M${206+e*90} ${mx(162,20,e)}h-24v62l24 -20Z`,'y','k',3);return g}],
[7,"Les plus rapides ne peuvent plus progresser : elles transforment une molécule presque à chaque rencontre. Leur limite est le temps que les molécules mettent à arriver.",p=>{let g=Ci(180,170,42,'u','k',4)+Tx(180,176,'enzyme',16,'b');for(let i=0;i<14;i++){const a=i*2.4,R=70+((i*47)%90),t=p*6+i,q=(p*1.5+i/14)%1,r=mx(R+70,44,q);g+=Ci(180+r*Math.cos(a+.3*Math.sin(t)),170+r*Math.sin(a+.3*Math.sin(t)),8,q>.93?'y':'r','k',2)}return g}]]},
c:[["Le geste qui fait gagner","<p>Pour réagir, des molécules doivent franchir un <b>mur d'énergie</b>. Premier geste : utiliser une enzyme, qui abaisse ce mur. Elle n'est pas consommée : la même molécule recommence sans cesse.</p><p>Second geste : chauffer. Chaque degré aide à franchir le mur, mais trop de chaleur déforme l'enzyme. Le maximum se trouve <b>juste avant</b> la casse, ici vers 47 °C.</p>"],
["Un minimum de matière, un maximum de travail","<p>En une heure à la bonne température, une seule molécule produit environ 3,6 millions de réactions. Voilà pourquoi une lessive en contient si peu.</p><p>Les chiffres viennent d'un modèle simplifié. Chaque enzyme a sa propre température idéale : autour de 37 °C pour beaucoup de celles de ton corps, plus de 70 °C pour certaines bactéries des sources chaudes.</p>"],
["Peut-on aller plus loin ?","<p>Les chimistes changent un autre réglage : la <b>forme</b> de l'enzyme. Les plus rapides ont atteint un plafond : elles transforment une molécule presque à chaque rencontre. Leur seule limite est le temps que les molécules mettent à arriver.</p><p>Ce que l'enzyme ne change jamais : l'énergie de départ et l'énergie d'arrivée.</p>"]],
l:["la loi d'Arrhenius","<p>La vitesse d'une réaction dépend de la hauteur Eₐ du mur (l'énergie d'activation) :</p><p class='eq'>k = A · e^(−Eₐ/RT)</p><p>À 37 °C, RT ≈ 2,58 kJ/mol. Abaisser le mur de ΔE multiplie donc la vitesse par e^(ΔE/2,58). Environ 6 kJ/mol de moins suffisent pour aller 10 fois plus vite ; 18 kJ/mol pour 1 000 fois.</p><p>L'efficacité d'une enzyme se mesure par k<sub>cat</sub>/K<sub>M</sub>. Le plafond fixé par la diffusion est d'environ 10⁸ à 10⁹ par mole par litre et par seconde.</p><p>Dans certaines enzymes, des particules légères (protons, électrons) passent même <b>à travers</b> le mur : c'est l'effet tunnel, que tu verras au jour 43.</p>"],
r:["Une enzyme abaisse le mur d'énergie et ressert sans cesse : très peu de matière suffit.","La meilleure température est juste avant la casse.","Quand un réglage est au maximum, on en cherche un autre : ici, la forme de l'enzyme."],
m:"Coupe une pomme en deux et mets du jus de citron sur une moitié. Une enzyme fait brunir l'autre. Note le temps que cela prend.",
q:[M("Quel est le premier geste pour obtenir plus de réactions ?",["Abaisser le mur d'énergie avec une enzyme","Ajouter dix fois plus de molécules d'eau","Refroidir le mélange au maximum","Attendre quelques secondes de plus"],"L'enzyme ouvre un passage plus facile entre le départ et l'arrivée."),
M("Que devient l'enzyme après une réaction ?",["Elle est intacte et recommence","Elle est détruite","Elle se transforme en produit","Elle devient deux fois plus grande"],"C'est pour cela qu'une seule molécule suffit pour des milliers de réactions."),
N("Une enzyme fait 1 000 réactions par seconde. Combien en une minute ?",60000,0,"réactions","1 000 × 60 = 60 000."),
M("Pourquoi ne pas chauffer à 70 °C ?",["L'enzyme se déforme et s'arrête","Les molécules bougent moins vite","Le mur d'énergie devient plus haut","L'eau n'est plus liquide"],"Trop de chaleur casse la forme qui lui permet de travailler."),
N("À 4 °C, elle fait 64 réactions par seconde, à 20 °C 208. Par combien a-t-on multiplié le résultat, au dixième ?",208/64,.06,"","208 ÷ 64 = 3,25, soit environ 3,3. (3,2 est accepté.)"),
M("Où se trouve le meilleur réglage de température ?",["Juste avant que l'enzyme se déforme","À la température la plus haute possible","À la température la plus basse possible","Exactement à 20 °C"],"Assez chaud pour aider, pas assez pour casser."),
N("Avec RT = 2,58 kJ/mol, par combien la vitesse est-elle multipliée si le mur baisse de 12 kJ/mol ? Calcule e^(12/2,58).",Math.exp(12/2.58),2,"fois","12 / 2,58 ≈ 4,65 et e^4,65 ≈ 104,7."),
M("Quelle est la loi d'Arrhenius ?",["k = A · e^(−Eₐ/RT)","k = A · Eₐ · T","k = A / Eₐ","k = A · e^(Eₐ·R·T)"],"Plus Eₐ est grand, plus l'exponentielle est petite, donc plus la réaction est lente."),
M("Quel est l'ordre de grandeur du plafond de k_cat/K_M ?",["10⁸ à 10⁹ L/(mol·s)","1 à 10 L/(mol·s)","10² à 10³ L/(mol·s)","10²⁰ à 10³⁰ L/(mol·s)"],"C'est la fréquence des rencontres par diffusion dans l'eau."),
N("Une enzyme fait un million de réactions par seconde. Combien de microsecondes par réaction ?",1,0,"µs","1 s ÷ 1 000 000 = 1 millionième de seconde, soit 1 µs.")],
py:{t:"la température qui rapporte le plus",i:"Deux effets s'opposent : la chaleur accélère la réaction et déforme l'enzyme. Complète le modèle et trouve le maximum.",
c:`from math import exp

R = 0.008314             # kJ/(mol.K)

def intacte(T, casse=52):
    t, tc = T + 273.15, casse + 273.15
    return 1 / (1 + exp(300 / R * (1 / tc - 1 / t)))      # part des enzymes encore en forme

def vitesse(T, casse=52, mur=50):
    arrhenius = exp(-mur / (R * (T + 273.15)))
    return arrhenius * intacte(T, casse)  #@ multiplie l'effet de la chaleur par la part encore intacte

for casse in (45, 52, 80):
    meilleure = max(range(0, 100), key=lambda T: vitesse(T, casse))  #@ la température qui donne la plus grande vitesse
    gain = vitesse(meilleure, casse) / vitesse(4, casse)
    print("enzyme qui casse vers", casse, "°C : idéal", meilleure, "°C, soit", round(gain, 1), "fois plus qu'à 4 °C")

for T in range(0, 80, 10):
    print(T, "°C", "#" * round(50 * vitesse(T) / vitesse(47)))`,
o:"une enzyme plus solide permet de chauffer davantage et rapporte beaucoup plus. C'est ce que cherchent les fabricants de lessive. Et si le mur descend de 50 à 40 kJ/mol ?"}})}

{const goutte=(x,y,r,f,c='u')=>Pa(`M${x-r*.62} ${y}C${x-r*1.45} ${y-r*.5} ${x-r*1.05} ${y-r*1.95} ${x} ${y-r*1.95}S${x+r*1.45} ${y-r*.5} ${x+r*.62} ${y}Z`,c,'k',3)+Pa(`M${x-r*.5} ${y-r*1.45}q${r*.15} ${-r*.25} ${r*.4} ${-r*.3}`,'n','b',5);
const piliers=()=>Re(0,262,360,70,'v')+seq(15,i=>Re(6+i*24.5,240,8,26,'v','k',2,3));
D(18,{t:"Repousser l'eau avec le moins de contact",a:"Tu as une couche de cire. Lisse, elle repousse un peu l'eau. Avec la même cire et un bon relief, la goutte roule et nettoie tout. Quel relief choisir ?",
lab:{x:['Surface touchée','%',5,100,5,100],y:['Angle de la goutte','°',0],f:f=>Math.acos(f/100*(Math.cos(110*Math.PI/180)+1)-1)*180/Math.PI,yr:[90,180],
m:f=>f===5?"Le maximum possible ici : 165°. Des piliers plus fins casseraient.":f<=20?"Superhydrophobe : la goutte roule et emporte la poussière.":f===100?"Cire lisse : la goutte reste collée.":"Elle s'arrondit, mais elle accroche encore. Réduis le contact.",
d:f=>{const a=Math.acos(f/100*(Math.cos(110*Math.PI/180)+1)-1),R=78,cy=236+R*Math.cos(a),x=R*Math.sin(a);const n=9,pas=36,w=f>=100?pas+1:Math.max(3,pas*f/100);return Pa(`M${fx(180-x)} 236A${R} ${R} 0 1 1 ${fx(180+x)} 236Z`,'u','k',4)+Pa(`M130 ${fx(cy-38)}q8 -20 28 -28`,'n','b',6)+seq(n+1,i=>Re(18+i*pas-w/2,236,w,30,'v','n',0))+Re(0,264,360,50,'v')+Tx(180,295,fr(f)+' % de contact, '+fr(100-f)+' % d\u2019air',17,'b')+Tx(180,40,fr(a*180/Math.PI,0)+'°',26)}},
g:{r:"la même cire sur la même surface",b:"la goutte la plus ronde, qui roule le mieux",u:"°",e:[["Départ : cire lisse",110,"La goutte touche toute la surface et s'accroche."],["Relief grossier, contact 50 %",132,"La moitié de la goutte repose déjà sur de l'air."],["Relief fin, contact 20 %",150,"Le seuil : la goutte commence à rouler toute seule."],["Réglage idéal : contact 5 %",165,"Le plus fin que les piliers supportent sans casser."]],l:["Limite : ne rien toucher",180,"Une sphère parfaite, impossible à poser."],f:"De 110° à 165° avec la même cire : la goutte ne colle plus, elle roule."},
v:2,alt:"Une goutte d'eau roule sur les piliers d'une feuille de lotus",
an:{t:"La goutte et les piliers",s:[
[7,"Sur du verre propre, l'eau s'étale : elle aime la surface et la mouille.",p=>{const k=ez(p,.1,.7),w=mx(46,150,k),h=mx(88,24,k);return Re(0,262,360,70,'y','k',3)+Pa(`M${180-w} 262C${180-w} ${262-h*1.3} ${180+w} ${262-h*1.3} ${180+w} 262Z`,'u','k',3)+Tx(180,110,'la goutte s\u2019étale',18)}],
[8,"Sur le lotus, des bosses minuscules couvertes de cire tiennent la goutte en l'air. Elle repose à 90 % sur des coussins d'air.",p=>piliers()+goutte(180,240,mx(66,70,Math.sin(p*9)*.5+.5))+seq(5,i=>Op(ez(p,.35,.5),Ci(136+i*24.5-1+4,252,6,'b','r',2)))+Op(ez(p,.35,.5),Tx(180,316,'air sous la goutte',17,'b'))],
[9,"La moindre pente suffit : la goutte roule et ramasse les poussières au passage.",p=>{const x=mx(-50,400,p),d=[40,95,150,205,262,315];return `<g transform="rotate(4 180 240)">`+piliers()+d.map(a=>x<a?Ci(a,235,5,'k'):'').join('')+goutte(x,240,46)+d.map((a,i)=>x>=a?Ci(x+30*Math.cos(x/40+i),195+28*Math.sin(x/40+i),5,'k'):'').join('')+'</g>'}]]},
c:[["Le geste qui fait gagner","<p>N'ajoute pas de cire : enlève du <b>contact</b>. En sculptant de minuscules piliers, la goutte ne touche plus que leurs sommets. Entre eux, elle repose sur de l'air, et l'air n'accroche pas.</p><p>La feuille de lotus fait cela avec des bosses de quelques millièmes de millimètre. Résultat : au-delà de <b>150°</b>, la goutte roule et emporte la poussière.</p>"],
["Jusqu'où réduire ?","<p>Moins on touche, mieux c'est : la courbe ne fait que monter. L'optimum est donc <b>au bord</b>. Mais des piliers trop fins cassent, et s'ils sont trop écartés, l'eau s'enfonce entre eux et tout est perdu. Dans notre exemple, on fixe la limite de solidité à 5 %.</p>"],
["Ce que l'on obtient","<p>Une vitre, un panneau solaire ou un vêtement qui se nettoie avec la pluie : moins d'eau, moins de savon, moins de travail. C'est beaucoup de résultat pour un simple changement de forme.</p><p>Son point faible est l'usure : un frottement répété abîme le relief. Le lotus, lui, répare sa cire.</p>"]],
l:["la formule de Cassie-Baxter","<p>Soit θ l'angle de contact sur la surface lisse, et f la fraction de solide touchée par la goutte. Le reste de la goutte repose sur de l'air. L'angle apparent θ* vérifie :</p><p class='eq'>cos θ* = f(cos θ + 1) − 1</p><p>Avec θ = 110°, cos θ ≈ −0,342. Pour f = 0,1 : cos θ* = 0,1 × 0,658 − 1 ≈ −0,934, donc θ* ≈ 159°. Quand f tend vers 0, θ* tend vers 180°.</p><p>Si l'eau s'enfonce entre les bosses, on passe dans l'état de <b>Wenzel</b> : la goutte touche tout le relief et reste collée. Une pluie trop forte ou des bosses trop écartées peuvent provoquer ce passage.</p>"],
r:["Une surface repousse l'eau d'autant mieux que la goutte la touche peu.","Il faut deux ingrédients : une matière cireuse et un relief minuscule.","L'optimum théorique est au bord, la solidité fixe la limite réelle."],
m:"Dépose une goutte d'eau sur une feuille de chou, de capucine, puis sur une vitre. Dessine les trois gouttes de profil et compare les angles.",
q:[M("Quel geste rend la goutte plus ronde sans ajouter de cire ?",["Réduire la surface touchée par la goutte","Chauffer légèrement la goutte d'eau","Poser une goutte deux fois plus grosse","Lisser la cire le plus possible"],"Entre les piliers, la goutte repose sur de l'air."),
N("La goutte touche 5 % de la surface. Quel pourcentage repose sur de l'air ?",95,0,"%","100 − 5 = 95 %."),
N("L'angle passe de 110° à 165°. De combien de degrés a-t-on progressé ?",55,0,"degrés","165 − 110 = 55°."),
M("Pourquoi la surface se nettoie-t-elle toute seule ?",["Les gouttes roulent et emportent la poussière","La cire dissout la poussière","Le soleil brûle la poussière","La surface secoue la poussière"],"La poussière tient mieux à la goutte qu'aux pointes des piliers."),
M("Pourquoi s'arrêter à 5 % de contact ?",["Des piliers plus fins casseraient","L'eau ne roulerait plus du tout","Ils seraient beaucoup trop lourds","Ils attireraient la poussière"],"Le meilleur réglage est bloqué par une limite : la solidité."),
N("À partir de quel angle dit-on qu'une surface est superhydrophobe ?",150,0,"degrés","Au-delà de 150°, la goutte est presque sphérique et roule facilement."),
N("Avec cos θ = −0,342 et f = 0,2, quel est l'angle apparent, au degré près ?",150.3,1,"degrés","cos θ* = 0,2 × 0,658 − 1 ≈ −0,868, donc θ* ≈ 150°."),
M("Quelle est la formule de Cassie-Baxter pour une goutte posée sur solide et air ?",["cos θ* = f(cos θ + 1) − 1","cos θ* = f cos θ + 1","cos θ* = cos θ / f","θ* = f × θ"],"Sur l'air, l'angle serait de 180° (cosinus −1), pondéré par la fraction 1 − f."),
N("Vers quel angle tend θ* quand f tend vers 0 ?",180,0,"degrés","cos θ* tend vers −1, donc θ* tend vers 180° : une sphère qui ne touche rien."),
M("Que se passe-t-il dans l'état de Wenzel ?",["L'eau remplit les creux et colle","L'eau s'évapore aussitôt","L'air devient plus épais","La goutte rebondit plus haut"],"La goutte touche tout le relief, le contact augmente et elle ne roule plus.")],
py:{t:"combien de solide au maximum ?",i:"Trouve la plus grande fraction de contact qui garde la surface superhydrophobe : on veut des piliers aussi larges, donc solides, que possible.",
c:`from math import cos, acos, radians, degrees

def angle(f, theta=110):
    c = f * (cos(radians(theta)) + 1) - 1  #@ formule de Cassie-Baxter
    return degrees(acos(c))

for f in (1, 0.5, 0.2, 0.1, 0.05, 0.01):
    print("contact", round(100 * f), "% -> angle", round(angle(f), 1), "degrés")

f = 1.0
while angle(f) < 150:  #@ tant que la surface n'est pas superhydrophobe
    f -= 0.001
print("Contact maximal pour 150 degrés :", round(100 * f, 1), "%")`,
o:"le but est ici de garder le plus de solide possible sous une condition. Que devient la réponse avec une cire moins bonne (theta = 95) ?"}})}

{const gr=(n,a,ech=1,cc='k')=>{let g='';for(let i=0;i<n;i++){const r=Math.sqrt(i+.5)*13*ech,t=i*a*Math.PI/180;g+=Ci(180+r*Math.cos(t),160+r*Math.sin(t),5.6,cc,'b',1)}return g},disq=()=>Ci(180,160,150,'y','k',4);
D(19,{t:"Le tournesol et l'angle d'or",a:"Une fleur de tournesol range des centaines de graines sans perdre de place. Elle n'utilise qu'une seule instruction : tourner toujours du même angle.",
g:{r:"un disque et 500 graines",b:"le plus grand espace autour de chaque graine",e:[["Départ : tourner de 120°",.07,"Trois rayons serrés, tout le reste est vide."],["Tourner de 130°",.82,"Des bras, encore des vides."],["Tourner de 137°",1.05,"Un demi-degré à côté du but."],["Réglage idéal : 137,5°",1.55,"L'angle d'or."]],l:["Limite : un rangement parfait en hexagones",1.9,"Impossible pour une fleur qui pousse graine après graine."],f:"Une seule instruction répétée, et l'espace est multiplié par 22."},alt:"Des graines se placent une à une en spirale",
an:{t:"Quel angle entre deux graines ?",s:[
[7,"À chaque graine, on tourne de 120°, un tiers de tour. Résultat : trois rayons et beaucoup de vide.",p=>disq()+gr(Math.floor(ez(p,0,.8)*120),120)+Tx(180,334,'120°',20)],
[7,"Avec 130°, les graines dessinent des bras. C'est mieux, mais il reste de grands vides.",p=>disq()+gr(Math.floor(ez(p,0,.8)*120),130)+Tx(180,334,'130°',20)],
[9,"Avec 137,5°, l'angle d'or, aucune graine ne s'aligne derrière une autre. Toute la place est utilisée.",p=>disq()+gr(Math.floor(ez(p,0,.85)*120),137.508)+Tx(180,334,'137,5°',20)],
[8,"Un écart d'un degré suffit pour que les vides reviennent. Regarde l'angle varier de 135° à 140°.",p=>{const a=135+5*p;return disq()+gr(120,a,1,Math.abs(a-137.508)<.12?'r':'k')+Tx(180,334,fr(a,1).replace(/^(\d+)$/,'$1,0')+'°',20,Math.abs(a-137.508)<.12?'r':'k')}]]},
c:[["Une règle minuscule, un résultat parfait","<p>Au centre de la fleur, les graines apparaissent une par une et poussent les anciennes vers l'extérieur. La plante n'a pas de plan : elle fait tourner chaque nouvelle graine d'un angle fixe.</p><p>Avec 90° ou 120°, les graines s'alignent en rayons. Avec <b>137,5°</b>, elles ne s'alignent jamais et remplissent tout le disque.</p>"],
["Pourquoi cet angle ?","<p>Si l'angle est une fraction simple du tour (1/3, 2/5…), on retombe vite sur la même direction. Il faut donc un angle qui soit le plus éloigné possible de toutes les fractions simples.</p><p>Ce champion vient du <b>nombre d'or</b>, environ 1,618 : c'est le nombre que les fractions approchent le plus mal.</p>"],
["Des nombres dans les spirales","<p>Compte les spirales d'un tournesol dans un sens, puis dans l'autre : tu trouveras le plus souvent deux nombres voisins de la suite 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89… où chacun est la somme des deux précédents. C'est la <b>suite de Fibonacci</b>. Pommes de pin et ananas la suivent aussi, avec quelques exceptions.</p>"]],
l:["le nombre le plus difficile à approcher","<p>Le nombre d'or est φ = (1 + √5)/2 ≈ 1,618. L'angle d'or partage le tour en deux arcs dont le rapport est φ :</p><p class='eq'>360°/φ² ≈ 137,5°</p><p>Les meilleures fractions qui approchent φ sont les rapports de nombres de Fibonacci : 34/21, 55/34… Elles convergent très lentement, plus lentement que pour tout autre nombre. C'est pour cela qu'on l'appelle « le plus irrationnel ».</p><p>Dans la plante, aucun calcul : chaque nouveau bourgeon pousse là où il est le moins gêné par les précédents. Des physiciens ont reproduit la même spirale en 1992, avec des gouttes magnétiques qui se repoussent (Douady et Couder).</p>"],
r:["Une règle très simple, répétée, peut donner un rangement presque parfait.","Un angle proche d'une fraction simple du tour crée des alignements et du vide.","L'angle d'or, environ 137,5°, évite tous les alignements."],
m:"Trouve une pomme de pin ou un ananas. Compte les spirales dans un sens, puis dans l'autre. Obtiens-tu deux nombres de Fibonacci ?",
q:[M("Que se passe-t-il si chaque graine tourne de 120° ?",["Elles forment trois rayons","Elles remplissent tout le disque","Elles forment un seul cercle","Elles s'arrêtent de pousser"],"120° est un tiers de tour : la quatrième graine retombe dans la direction de la première."),
N("Et si l'angle est de 90°, combien de rayons obtient-on ?",4,0,"","360 ÷ 90 = 4 rayons."),
N("Suite de Fibonacci : 8, 13, 21, 34… Quel est le nombre suivant ?",55,0,"","21 + 34 = 55."),
M("Pourquoi 137,5° marche-t-il si bien ?",["Les graines ne s'alignent jamais","C'est exactement un tiers de tour","C'est le plus grand angle possible","Les graines deviennent plus petites"],"Il est loin de toutes les fractions simples du tour."),
N("On tourne de 137,5° dans un sens. Quel est l'angle dans l'autre sens ?",222.5,0,"degrés","360 − 137,5 = 222,5°."),
N("Un angle égal à 2/5 de tour donne combien de rayons ?",5,0,"","Après 5 graines, on a fait exactement 2 tours : on retombe sur la première direction. Il y a 5 rayons."),
N("Calcule φ = (1 + √5)/2, au millième.",(1+Math.sqrt(5))/2,.001,"","√5 ≈ 2,236, donc φ ≈ 1,618."),
N("Calcule 360/φ², au dixième.",137.508,.1,"degrés","φ² ≈ 2,618 et 360 / 2,618 ≈ 137,5°."),
M("Pourquoi dit-on que φ est « le plus irrationnel » ?",["Les fractions l'approchent très mal","Il a plus de décimales que les autres","Il est plus grand que tous les autres","Il ne s'écrit pas avec une racine"],"Tous les irrationnels ont une infinité de décimales. φ est celui que les fractions simples approchent le moins vite."),
N("Calcule 55/34, au millième.",55/34,.001,"","55 / 34 ≈ 1,618. Les rapports de Fibonacci s'approchent du nombre d'or.")],
py:{t:"dessiner un tournesol",lib:"matplotlib",i:"Place 500 graines avec l'angle de ton choix, puis mesure la plus petite distance entre deux graines.",
c:`from math import cos, sin, sqrt, radians, dist
import matplotlib.pyplot as plt

def graines(angle, n=500):
    points = []
    for i in range(n):
        r = sqrt(i + 0.5)
        a = radians(i * angle)  #@ la graine i a tourné de i fois l'angle
        points.append((r * cos(a), r * sin(a)))
    return points

def ecart_minimal(points):
    return min(dist(p, q) for i, p in enumerate(points) for q in points[:i])  #@ plus petite distance entre deux graines

for angle in (120, 130, 137, 137.508, 138):
    print(angle, "degrés -> écart minimal", round(ecart_minimal(graines(angle)), 3))

x, y = zip(*graines(137.508))
plt.scatter(x, y, s=18)
plt.axis("equal")
plt.show()`,
o:"plus l'écart minimal est grand, mieux la place est utilisée. Cherche s'il existe un angle qui fait mieux que 137,508."}})}

const Pv=v=>75/v+.0025*v**3;
D(20,{t:"À quelle vitesse voler ?",a:"Un oiseau qui vole trop lentement s'épuise à se tenir en l'air. Trop vite, il lutte contre le vent. Entre les deux, une vitesse l'économise.",
g:{r:"une réserve de 100 kJ",b:"la plus grande distance",u:"km",e:[["Départ : vol très lent, 5 m/s",33,"L'oiseau s'épuise à se porter."],["Vol très rapide, 20 m/s",84,"L'air le freine trop."],["Puissance minimale, 10 m/s",100,"Idéal pour durer, pas pour aller loin."],["Réglage idéal : 13,2 m/s",115,"Le moins d'énergie par mètre."]],l:["Limite pour cet oiseau",115,"Le minimum de P(v)/v."],f:"De 33 à 115 km avec la même réserve : 3,5 fois plus loin."},
lab:{x:['Vitesse','m/s',5,20,.5,6],y:['Puissance','W'],f:Pv,yr:[0,25],o:v=>[['Énergie par mètre',fr(Pv(v)/v)+' J']],
m:v=>v==10?"10 W : la puissance la plus faible. Idéal pour rester en l'air le plus longtemps.":v==13?"Un peu plus puissant, mais presque le moins d'énergie par mètre : idéal pour aller loin.":v<10?"Trop lent : il doit battre fort des ailes pour ne pas tomber.":"Trop vite : l'air freine de plus en plus.",
d:v=>{const w=Math.min(1,v/20),y=130,b=Pv(v);return seq(6,i=>Op(.2+w*.7,Li(20,60+i*26,20+w*90*(1+(i%3)*.3),60+i*26,'u',4)))+Pa(`M130 ${y}Q180 ${y-34} 250 ${y-8}L286 ${y+2}L250 ${y+12}Q190 ${y+38} 130 ${y}L96 ${y-14}L100 ${y+20}Z`,'k','k',3)+Pa(`M170 ${y-8}Q${190} ${y-70-40*(1-w)} ${140} ${y-96}Q${225} ${y-86} 226 ${y-10}Z`,'y','k',4)+Ci(262,y-2,4,'b')+Tx(20,236,'se porter',16,'k','start')+Re(130,220,75/v*8,22,'y','k',2)+Tx(20,272,'avancer',16,'k','start')+Re(130,256,Math.min(205,.0025*v**3*8),22,'u','k',2)+Tx(20,308,'total',16,'k','start')+Re(130,292,Math.min(222,b*8),22,'r','k',2)}},
c:[["Deux efforts opposés","<p>Pour ne pas tomber, un oiseau doit repousser de l'air vers le bas. Plus il va vite, plus c'est facile. Mais avancer coûte de plus en plus cher, car l'air freine.</p><p>La somme des deux forme une courbe en <b>U</b>. Pour notre oiseau (un modèle simplifié, de la taille d'un pigeon), le creux est à 10 m/s, soit 36 km/h.</p>"],
["Rester longtemps ou aller loin ?","<p>À 10 m/s, l'oiseau dépense le moins <b>par seconde</b> : c'est la vitesse pour guetter ou attendre. Mais pour migrer, ce qui compte est la dépense <b>par mètre</b>. Elle est la plus basse vers 13 m/s.</p><p>Le même animal a donc deux vitesses optimales, selon le but. Les avions ont exactement le même choix à faire.</p>"],
["La nature optimise-t-elle vraiment ?","<p>L'évolution ne vise pas la perfection. Elle garde ce qui marche <b>assez bien</b>, à partir de ce qui existe déjà, et avec plusieurs buts à la fois : voler, se nourrir, fuir, se reproduire. Beaucoup de solutions naturelles sont proches d'un optimum, peu l'atteignent.</p><p><b>Bilan du module 4 :</b> vaisseaux, enzymes, lotus, tournesol, vol. Cherche à chaque fois les deux effets qui s'opposent, ou la limite qui bloque.</p>"]],
l:["deux optimums sur la même courbe","<p>Le modèle est P(v) = a/v + bv³, avec ici a = 75 et b = 0,0025.</p><p>P'(v) = −a/v² + 3bv² = 0 donne v⁴ = a/(3b) = 10 000, donc v = <b>10 m/s</b>.</p><p>L'énergie par mètre est P(v)/v = a/v² + bv². Sa dérivée s'annule quand v⁴ = a/b = 30 000, donc v ≈ <b>13,2 m/s</b>.</p><p class='eq'>v(distance) / v(durée) = ⁴√3 ≈ 1,32</p><p>Ce rapport ne dépend ni de a ni de b : c'est le même pour tous les oiseaux qui suivent ce modèle. Graphiquement, la vitesse de plus grande distance est le point où une droite partant de l'origine touche la courbe.</p>"],
r:["La somme d'un effet qui baisse et d'un effet qui monte donne souvent une courbe en U.","Changer le but (durée ou distance) déplace l'optimum.","L'évolution trouve des solutions assez bonnes, pas parfaites."],
m:"Compte tes pas et ton essoufflement en marchant lentement, normalement, puis très vite sur la même distance. Quelle allure te fatigue le moins ?",
q:[N("Quelle est la puissance dépensée à 10 m/s ? Calcule 75/10 + 0,0025 × 1 000.",10,0,"W","7,5 + 2,5 = 10 W."),
M("Pourquoi voler très lentement fatigue-t-il l'oiseau ?",["Il doit battre fort pour ne pas tomber","L'air le freine beaucoup plus","Il a le vent dans le dos","Il devient plus lourd"],"À faible vitesse, l'air porte mal : il faut le repousser avec force."),
M("L'oiseau veut rester en l'air le plus longtemps possible. Que doit-il minimiser ?",["L'énergie par seconde","L'énergie par mètre","Sa vitesse","Son altitude"],"Avec une réserve fixée, la durée est la plus longue quand la dépense par seconde est la plus faible."),
N("À 10 m/s, il dépense 10 J par seconde. Combien de joules par mètre ?",1,0,"J","En une seconde, il parcourt 10 m : 10 J ÷ 10 m = 1 J par mètre."),
M("Pourquoi les solutions de la nature ne sont-elles pas toujours parfaites ?",["L'évolution garde ce qui marche assez bien","La nature ne suit aucune loi physique","Les animaux refusent de changer","Les calculs de la nature sont faux"],"Elle part de l'existant et poursuit plusieurs buts en même temps."),
N("Révision : dans une fleur, 1/5 de tour entre deux graines donne combien de rayons ?",5,0,"","Après 5 graines, on revient à la même direction : 5 rayons."),
M("Quelle est la dérivée de P(v) = 75/v + 0,0025v³ ?",["−75/v² + 0,0075v²","75/v² + 0,0075v²","−75/v + 0,0025v²","75 + 0,0075v"],"La dérivée de 1/v est −1/v², celle de v³ est 3v²."),
N("Quelle vitesse minimise l'énergie par mètre ? Calcule 30 000^(1/4), au dixième.",30000**.25,.06,"m/s","v⁴ = 30 000 donne v ≈ 13,2 m/s."),
N("Combien de joules par mètre à cette vitesse, au centième ?",2*Math.sqrt(75*.0025),.01,"J","75/173,2 + 0,0025 × 173,2 ≈ 0,433 + 0,433 ≈ 0,87 J."),
N("Révision, loi de Murray : deux branches de rayon 1. Quel est le rayon du tronc, au centième ?",Math.cbrt(2),.01,"","r³ = 1 + 1 = 2, donc r = ∛2 ≈ 1,26.")],
py:{t:"rester ou voyager",i:"Trouve les deux vitesses optimales, puis calcule combien de temps et quelle distance l'oiseau tient avec 100 kJ.",
c:`def puissance(v):
    return 75 / v + 0.0025 * v ** 3  #@ modèle du cours : a/v + b v³

vitesses = [k / 100 for k in range(300, 2501)]
v_duree = min(vitesses, key=puissance)
v_distance = min(vitesses, key=lambda v: puissance(v) / v)  #@ énergie par mètre : puissance divisée par vitesse

reserve = 100_000   # joules
for nom, v in [("rester longtemps", v_duree), ("aller loin", v_distance)]:
    duree = reserve / puissance(v)  #@ durée = réserve divisée par puissance
    print(nom, ": vitesse", v, "m/s, durée", round(duree / 3600, 2),
          "h, distance", round(v * duree / 1000, 1), "km")`,
o:"compare les deux lignes : chaque vitesse est la meilleure pour son but et moins bonne pour l'autre. Que se passe-t-il pour un oiseau plus lourd (75 devient 150) ?"}});
