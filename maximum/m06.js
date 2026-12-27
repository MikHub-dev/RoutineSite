/* Module 6 : l'information */
{const F=[['A',5],['B',2],['R',2],['C',1],['D',1]],code={A:'0',B:'110',R:'111',C:'100',D:'101'},mot='ABRACADABRA';
const nd=(x,y,t,o=1,f='y')=>Op(o,Ci(x,y,20,f,'k',3)+Tx(x,y+6,t,17,f==='y'?'o':'b'));
D(26,{t:"Compresser : dire autant avec moins",a:"Le mot ABRACADABRA prend 33 bits si chaque lettre a un code de même longueur. En donnant les codes courts aux lettres fréquentes, 23 suffisent.",
g:{k:'min',r:"le mot ABRACADABRA, sans rien perdre",b:"le moins de bits",u:"bits",e:[["Départ : texte ordinaire",88,"8 bits par lettre."],["Code fixe pour 5 lettres",33,"3 bits par lettre."],["Réglage idéal : code de Huffman",23,"1 bit pour A, 3 pour les autres."]],l:["Limite de Shannon",22.4,"L'information contenue dans le mot."],f:"De 88 à 23 bits pour dire exactement la même chose."},alt:"Construction d'un arbre de Huffman pour ABRACADABRA",
an:{t:"Le code de Huffman",s:[
[7,"On compte les lettres. A apparaît 5 fois, B et R 2 fois, C et D une seule fois.",p=>mot.split('').map((c,i)=>Op(ez(p,i*.04,i*.04+.08),Tx(30+i*30,60,c,26,c==='A'?'r':'k'))).join('')+F.map((f,i)=>{const w=f[1]*42*ez(p,.5+i*.06,.65+i*.06);return Tx(34,118+i*46,f[0],22,f[0]==='A'?'r':'k')+Re(60,98+i*46,w,28,f[0]==='A'?'r':'y','k',2)+Op(ez(p,.65+i*.06,.7+i*.06),Tx(76+f[1]*42,119+i*46,f[1],18))}).join('')],
[10,"On réunit toujours les deux groupes les plus rares, jusqu'à n'en avoir qu'un. L'arbre obtenu donne les codes : gauche 0, droite 1.",p=>{const o=k=>ez(p,k,k+.1);const pos={A:[50,120],C:[110,290],D:[180,290],B:[250,290],R:[320,290]};let g=Op(o(.12),Li(110,290,145,220)+Li(180,290,145,220))+Op(o(.32),Li(250,290,285,220)+Li(320,290,285,220))+Op(o(.52),Li(145,220,215,130)+Li(285,220,215,130))+Op(o(.72),Li(50,120,130,45)+Li(215,130,130,45));F.forEach(f=>g+=nd(pos[f[0]][0],pos[f[0]][1],f[0]+f[1],1,f[0]==='A'?'r':'y'));g+=nd(145,220,'2',o(.12),'k')+nd(285,220,'4',o(.32),'k')+nd(215,130,'6',o(.52),'k')+nd(130,45,'11',o(.72),'k');return g+Op(o(.86),[[78,76,'0'],[184,82,'1'],[166,178,'0'],[262,172,'1'],[112,254,'0'],[178,254,'1'],[252,254,'0'],[318,254,'1']].map(q=>Tx(q[0],q[1],q[2],17,'r')).join(''))}],
[8,"Codes : A = 0, C = 100, D = 101, B = 110, R = 111. Le mot passe de 33 à 23 bits, sans rien perdre.",p=>{const b=mot.split('').map(c=>code[c]);let g='',x=0,y=0;b.forEach((c,i)=>{const w=c.length*22+8;if(x+w>330){x=0;y++}g+=Op(ez(p,i*.05,i*.05+.08),Re(15+x,40+y*74,w-6,30,mot[i]==='A'?'r':'y','k',2,5)+Tx(15+x+(w-6)/2,62+y*74,c,18,mot[i]==='A'?'b':'o')+Tx(15+x+(w-6)/2,92+y*74,mot[i],16));x+=w});return g+Tx(20,240,'même longueur',15,'k','start')+Re(150,224,33*5.9*ez(p,.6,.75),24,'y','k',2)+Tx(20,280,'Huffman',15,'k','start')+Re(150,264,23*5.9*ez(p,.75,.9),24,'r','k',2)+Tx(180,322,p>.88?'33 bits contre 23':'',18)}]]},
c:[["Des codes courts pour ce qui revient souvent","<p>Avec cinq lettres différentes, il faut 3 bits par lettre si tous les codes ont la même longueur : 11 × 3 = 33 bits. Mais A revient sans cesse. Donnons-lui un code d'un seul bit, et des codes de 3 bits aux autres : 5 + 6 × 3 = <b>23 bits</b>.</p><p>Le code morse fait déjà cela : E, la lettre la plus fréquente en anglais, s'écrit avec un seul point.</p>"],
["Aucun code n'est le début d'un autre","<p>Comment relire 0110111… sans séparateur ? Grâce à une propriété : aucun code ne commence comme un autre code complet. Dès qu'un code est reconnu, la lettre est sûre. On dit que c'est un code <b>préfixe</b>.</p><p>La méthode de David Huffman (1952) construit toujours le meilleur code de ce type. Elle se cache dans les fichiers ZIP, PNG et JPEG.</p>"],
["Un minimum infranchissable","<p>Peut-on compresser encore et encore ? Non. Un message contient une certaine quantité d'<b>information</b>, et on ne peut pas descendre en dessous sans en perdre. Un fichier déjà compressé, ou parfaitement aléatoire, ne se compresse plus.</p><p>Pour les photos et la musique, on accepte de perdre des détails presque invisibles : c'est la compression <b>avec perte</b>.</p>"]],
l:["l'entropie de Shannon","<p>Une lettre de probabilité p apporte log₂(1/p) bits d'information : plus elle est rare, plus elle surprend. La moyenne s'appelle l'<b>entropie</b> :</p><p class='eq'>H = −Σ pᵢ log₂ pᵢ</p><p>Claude Shannon a prouvé en 1948 qu'aucun code sans perte ne peut utiliser en moyenne moins de H bits par symbole. Le code de Huffman reste toujours sous H + 1.</p><p>Pour ABRACADABRA, H ≈ 2,04 bits par lettre, soit au moins 22,4 bits au total. Huffman donne 23 : on est presque au plancher.</p><p>Quand les probabilités sont des puissances de ½ (½, ¼, ¼…), Huffman atteint exactement l'entropie.</p>"],
r:["Codes courts pour les symboles fréquents, longs pour les rares.","L'entropie est le minimum absolu d'une compression sans perte.","Un fichier aléatoire ou déjà compressé ne se compresse plus."],
m:"Compte les lettres d'une phrase de 30 lettres. Quelle est la plus fréquente ? Invente un code préfixe et compte les bits.",
q:[N("ABRACADABRA a 11 lettres. Combien de bits faut-il avec 3 bits par lettre ?",33,0,"bits","11 × 3 = 33 bits."),
M("À quelle lettre faut-il donner le code le plus court ?",["À la plus fréquente","À la première de l'alphabet","À la plus rare","À la dernière du mot"],"Un code court utilisé souvent économise le plus de bits."),
N("Le code de Huffman utilise 23 bits au lieu de 33. Combien de bits gagne-t-on ?",10,0,"bits","33 − 23 = 10 bits, soit environ 30 %."),
N("Combien de fois la lettre A apparaît-elle dans ANANAS ?",3,0,"","A-N-A-N-A-S : 3 fois."),
M("Qu'est-ce qu'un code préfixe ?",["Aucun code n'est le début d'un autre","Tous les codes ont la même longueur","Tous les codes commencent par 0","Chaque code finit par un espace"],"C'est ce qui permet de lire la suite de bits sans séparateur."),
M("Quel format perd volontairement des détails ?",["JPEG, pour les photos","ZIP, pour les fichiers","PNG, pour les images","Aucun format n'en perd"],"JPEG supprime des détails peu visibles. ZIP et PNG restituent exactement l'original."),
N("Trois symboles ont pour probabilités ½, ¼ et ¼. Quelle est l'entropie ?",1.5,0,"bit","½ × 1 + ¼ × 2 + ¼ × 2 = 1,5 bit par symbole."),
N("Huit symboles sont équiprobables. Quelle est l'entropie ?",3,0,"bits","log₂ 8 = 3 bits : aucun code ne fait mieux qu'une longueur fixe de 3."),
N("Un texte de 1 000 symboles a une entropie de 1,5 bit par symbole. Combien de bits au minimum ?",1500,0,"bits","1 000 × 1,5 = 1 500 bits."),
M("Pourquoi un fichier parfaitement aléatoire ne se compresse-t-il pas ?",["Son entropie est déjà maximale","Il est toujours trop petit","Il ne contient aucune information","Les ordinateurs ne savent pas le lire"],"Il n'y a aucune régularité à exploiter. Il contient au contraire le maximum d'information.")],
py:{t:"construire un code de Huffman",i:"À chaque tour, on fusionne les deux groupes les plus rares. Complète la fusion et le calcul de l'entropie.",
c:`import heapq
from collections import Counter
from math import log2

def huffman(texte):
    tas = [(n, i, {c: ""}) for i, (c, n) in enumerate(Counter(texte).items())]
    heapq.heapify(tas)
    k = len(tas)
    while len(tas) > 1:
        n1, _, g1 = heapq.heappop(tas)      # le groupe le plus rare
        n2, _, g2 = heapq.heappop(tas)      # le suivant
        fusion = {c: "0" + code for c, code in g1.items()}
        fusion.update({c: "1" + code for c, code in g2.items()})
        heapq.heappush(tas, (n1 + n2, k, fusion))  #@ range dans le tas (poids total, k, fusion)
        k += 1
    return tas[0][2]

texte = "ABRACADABRA"
codes = huffman(texte)
bits = sum(len(codes[c]) for c in texte)  #@ additionne les longueurs des codes de chaque lettre
entropie = -sum(n / len(texte) * log2(n / len(texte)) for n in Counter(texte).values())
print(codes)
print("Huffman :", bits, "bits, plancher :", round(entropie * len(texte), 2), "bits")`,
o:"essaie avec « AAAAAAAAAB », puis avec une phrase entière. Dans quel cas Huffman est-il loin du plancher ?"}})}

{const G=(lo,hi,x)=>seq(100,i=>{const n=i+1,ok=n>=lo&&n<=hi;return Re(20+(i%10)*32.5,16+Math.floor(i/10)*28,28,24,n===73&&hi===lo?'r':ok?'y':'l','n',0,4)+(ok||n===73?Tx(34+(i%10)*32.5,33+Math.floor(i/10)*28,n,13,n===73&&hi===lo?'b':'o'):'')});
const et=[[1,100,'73 est-il plus grand que 50 ? Oui'],[51,100,'Plus grand que 75 ? Non'],[51,75,'Plus grand que 63 ? Oui'],[64,75,'Plus grand que 69 ? Oui'],[70,75,'Plus grand que 72 ? Oui'],[73,75,'Plus grand que 74 ? Non'],[73,74,'Plus grand que 73 ? Non'],[73,73,'Trouvé : 73']];
D(27,{t:"Trouver un nombre en 7 questions",a:"Je pense à un nombre entre 1 et 100. Tu poses des questions auxquelles je réponds par oui ou non. Sept suffisent, toujours.",
g:{k:'min',r:"un nombre caché entre 1 et 100",b:"le moins de questions",e:[["Départ : un par un",99,"Au pire, 99 questions."],["Par dizaines, puis un par un",18,"9 questions pour la dizaine, 9 pour l'unité."],["Réglage idéal : par moitiés",7,"Chaque réponse élimine la moitié."]],l:["Limite prouvée",7,"6 questions ne distinguent que 64 nombres."],f:"De 99 à 7 questions : 14 fois moins."},alt:"Une grille de 100 nombres est coupée en deux à chaque question",
an:{t:"Couper en deux",s:[
[7,"Première idée : « est-ce 1 ? », « est-ce 2 ? »… Chaque question n'élimine qu'un seul nombre.",p=>{const k=Math.floor(p*22);return G(k+1,100)+Tx(180,322,'question n° '+(k+1)+' : est-ce '+(k+1)+' ?',17)}],
[10,"Meilleure idée : couper en deux. Chaque réponse élimine la moitié des nombres restants. En 7 questions, on trouve 73.",p=>{const k=Math.min(7,Math.floor(p*8.4));return G(et[k][0],et[k][1])+Tx(180,322,(k<7?(k+1)+'. ':'')+et[k][2],17,k===7?'r':'k')}],
[7,"Au pire, il faut 99 questions avec la première méthode et 7 avec la seconde. Pour un million de nombres, la seconde n'en demande que 20.",p=>[['Un par un, 100 nombres',99,'y','99'],['Par moitiés, 100 nombres',7,'r','7'],['Par moitiés, 1 million',20,'r','20']].map((r,i)=>{const w=r[1]*2.9*ez(p,i*.22,i*.22+.3);return Tx(20,62+i*96,r[0],17,'k','start')+Re(20,74+i*96,w,34,r[2],'k',3)+Tx(30+w,98+i*96,ez(p,i*.22+.28,i*.22+.36)>.5?r[3]:'',19,'k','start')}).join('')]]},
c:[["Une bonne question coupe en deux","<p>« Est-ce 42 ? » a 99 chances sur 100 de recevoir un non, qui n'apprend presque rien. « Est-il plus grand que 50 ? » élimine 50 nombres, quelle que soit la réponse.</p><p>100, puis 50, 25, 13, 7, 4, 2, 1 : sept questions suffisent dans tous les cas. C'est la recherche par <b>dichotomie</b>.</p>"],
["La puissance du doublement","<p>Une question de plus permet de traiter deux fois plus de nombres. Avec 10 questions : 1 024 nombres. Avec 20 : plus d'un million. Avec 33 : plus que tous les habitants de la Terre.</p><p>C'est ainsi que ton téléphone retrouve un contact ou qu'un site cherche dans des milliards de lignes en un instant. À une condition : la liste doit être <b>triée</b>.</p>"],
["Le même principe avec une balance","<p>Tu as 9 pièces, dont une plus lourde. Une balance a trois réponses possibles : à gauche, à droite, équilibre. Pèse 3 contre 3 : tu sais dans quel groupe de 3 elle se trouve. Une seconde pesée suffit. Deux pesées pour 9 pièces, trois pour 27.</p>"]],
l:["un bit par réponse","<p>Une réponse oui/non apporte au plus <b>1 bit</b> d'information, et exactement 1 bit si les deux réponses sont aussi probables. Pour distinguer n possibilités, il faut donc au moins log₂ n questions :</p><p class='eq'>nombre de questions ≥ ⌈log₂ n⌉</p><p>Pour n = 100 : log₂ 100 ≈ 6,64, donc 7. La dichotomie atteint cette borne : elle est <b>optimale</b>, on ne pourra jamais faire mieux.</p><p>Avec une balance (3 réponses), la borne devient ⌈log₃ n⌉.</p><p>Remarque l'argument : pour prouver qu'une méthode est la meilleure, on compte les réponses possibles, sans avoir à étudier toutes les autres méthodes.</p>"],
r:["La meilleure question partage les possibilités en parts égales.","Doubler le nombre de cas ne coûte qu'une question de plus.","Compter l'information permet de prouver qu'aucune méthode ne fait mieux."],
m:"Joue à « devine le nombre entre 1 et 1 000 » avec quelqu'un. Essaie de toujours gagner en 10 questions.",
q:[N("Combien de questions oui/non suffisent toujours pour trouver un nombre entre 1 et 64 ?",6,0,"","64, 32, 16, 8, 4, 2, 1 : il faut 6 questions."),
M("Quelle est la meilleure première question pour un nombre entre 1 et 100 ?",["Est-il plus grand que 50 ?","Est-il plus grand que 90 ?","Est-ce le nombre 50 ?","Est-il plus grand que 10 ?"],"Elle élimine la moitié des cas, quelle que soit la réponse."),
N("Après une bonne question sur 100 nombres, combien en reste-t-il ?",50,0,"","100 ÷ 2 = 50."),
N("Combien de questions faut-il au plus pour 1 000 nombres ?",10,0,"","2 × 2 × … dix fois donne 1 024, qui dépasse 1 000. Il faut 10 questions."),
M("Pourquoi « Est-ce 42 ? » est-elle une mauvaise question ?",["Elle n'élimine le plus souvent qu'un seul nombre","42 n'est jamais la bonne réponse","Elle est trop longue à poser","On ne peut pas y répondre par oui ou non"],"Dans 99 cas sur 100, la réponse est non et il reste 99 possibilités."),
M("Quelle condition faut-il pour chercher un mot par dichotomie ?",["La liste doit être triée","La liste doit être courte","Les mots doivent avoir la même longueur","Le mot doit être au milieu"],"Sans ordre, savoir que le mot n'est pas au milieu n'indique pas de quel côté chercher."),
N("Combien de questions au plus pour un million de possibilités ?",20,0,"","2²⁰ = 1 048 576 dépasse 1 000 000. Il faut 20 questions."),
N("Une pièce plus lourde se cache parmi 27. Combien de pesées suffisent sur une balance à deux plateaux ?",3,0,"","Chaque pesée divise par 3 : 27, 9, 3, 1. Il faut 3 pesées."),
M("Combien d'information apporte au maximum une réponse oui/non ?",["1 bit","2 bits","1 octet","Cela dépend du nombre cherché"],"Le maximum est atteint quand les deux réponses sont équiprobables."),
N("Quelle est la valeur de ⌈log₂ 200⌉ ?",8,0,"","2⁷ = 128 est trop petit, 2⁸ = 256 suffit : 8 questions.")],
py:{t:"chercher par moitiés",i:"Écris la recherche par dichotomie, puis compare le nombre d'étapes avec une recherche un par un.",
c:`from math import ceil, log2

def dichotomie(cible, n):
    bas, haut, questions = 1, n, 0
    while bas < haut:
        milieu = (bas + haut) // 2  #@ nombre au milieu de bas et haut (division entière)
        questions += 1
        if cible > milieu:
            bas = milieu + 1  #@ la cible est au-dessus : déplace la borne basse
        else:
            haut = milieu
    return questions

for n in (100, 1000, 100_000):
    pire = max(dichotomie(c, n) for c in range(1, n + 1))
    print(n, "nombres : au pire", pire, "questions, borne théorique", ceil(log2(n)))`,
o:"le pire cas est toujours égal à la borne théorique : la méthode est optimale. Remplace la division par 2 par une division par 3 : combien de questions au pire ?"}})}

const per28=(p,n)=>{if(!n)return 0;const q=1-p,s=p*p+q*q;return p*q+.5*per28(2*p*q,n-1)+.5*s*per28(p*p/s,n-1)};
const PF28=[..."PPFPPPPFPPPPPFPPFFPPPPFPPPPPPFPP"].map(c=>c==='P'?1:0),ext28=(l,n)=>{const o=[];const go=(s,k)=>{if(k>n||s.length<2)return;const a=[],b=[];for(let i=0;i+1<s.length;i+=2){if(s[i]!==s[i+1])o.push([k,s[i]?0:1]);else b.push(s[i]);a.push(s[i]===s[i+1]?0:1)}go(a,k+1);go(b,k+1)};go(l,1);return o};
D(28,{t:"Obtenir le plus de hasard avec 100 lancers",a:"Ta pièce est truquée : 80 % de piles. Tu as droit à 100 lancers. Combien de bits parfaitement équitables peux-tu en tirer ?",
g:{r:"100 lancers d'une pièce truquée",b:"le plus de bits parfaits",u:"bits",e:[["Départ : écrire les lancers tels quels",0,"80 % de piles : aucun bit n'est équitable."],["Astuce de von Neumann, 1 passage",16,"Pile-face donne 0, face-pile donne 1, le reste est jeté."],["Recycler une fois les restes",28.8,"Les paires jetées contiennent encore du hasard."],["Réglage idéal : 8 passages",63.5,"On recycle les restes des restes."]],l:["Limite de Shannon",72.2,"Tout le hasard contenu dans 100 lancers."],f:"De 0 à 63 bits parfaits avec les mêmes 100 lancers."},
v:2,
lab:{g:"Recycle les restes",x:['Passages','',1,8,1,1],y:['Bits parfaits pour 100 lancers',''],disc:true,f:n=>100*per28(.8,n),yr:[0,80],fy:y=>fr(y,1),
m:n=>n===1?"Un seul passage : tu n'utilises que 22 % du hasard disponible.":n<4?"Les restes contenaient encore des bits. Continue de recycler.":n<8?"Tu t'approches de la limite, chaque passage rapporte un peu moins.":"63,5 bits, soit 88 % de tout ce qui existe dans ces lancers.",
d:n=>{const o=ext28(PF28,n),b=100*per28(.8,n);return Tx(20,24,'32 lancers réels :',15,'k','start')+PF28.map((v,i)=>Ci(28+(i%16)*20.3,46+Math.floor(i/16)*24,8.5,v?'y':'k','k',2)+Tx(28+(i%16)*20.3,50.5+Math.floor(i/16)*24,v?'P':'F',11,v?'o':'b')).join('')+Tx(20,112,'bits parfaits obtenus :',15,'k','start')+o.map((q,i)=>Re(20+(i%12)*27,124+Math.floor(i/12)*32,23,26,['r','u','v','g'][Math.min(3,q[0]-1)],'k',2,4)+Tx(31.5+(i%12)*27,143+Math.floor(i/12)*32,q[1],15,'b')).join('')+Tx(20,240,'en moyenne, pour 100 lancers :',15,'k','start')+Re(20,254,320,28,'b','k',3,4)+Re(20,254,320*b/100,28,'r','k',3,4)+Li(20+320*.722,246,20+320*.722,292,'k',3,'5 5')+Tx(20+320*.722,312,'limite 72',14)}},
c:[["Le premier geste : les paires","<p>Regarde les lancers deux par deux. <b>Pile-face</b> et <b>face-pile</b> ont exactement la même chance, 0,8 × 0,2 et 0,2 × 0,8, même si la pièce est truquée. Écris 0 pour l'une, 1 pour l'autre. John von Neumann a trouvé cette astuce en 1951.</p><p>Elle donne des bits parfaits, mais elle jette 68 lancers sur 100.</p>"],
["Le geste qui fait gagner : recycler","<p>Les paires jetées cachent encore du hasard. On en tire deux nouvelles suites :</p><ul><li>pile-pile ou face-face ? C'est une nouvelle pièce truquée ;</li><li>paire identique ou différente ? C'en est une autre.</li></ul><p>On leur applique la même astuce, puis on recommence avec leurs restes. Yuval Peres a montré en 1992 que tous ces bits restent parfaits. De 16, on passe à plus de 60.</p>"],
["Une limite que rien ne dépasse","<p>100 lancers de cette pièce contiennent 72,2 bits de hasard, pas un de plus. C'est leur entropie. En recyclant sans fin, on s'en approche autant qu'on veut.</p><p>Ces bits servent à fabriquer les clés qui protègent tes messages. Une machine part d'un bruit physique imparfait et le nettoie, sans en gaspiller.</p>"]],
l:["le rendement et la borne de Shannon","<p>Soit p la probabilité de pile et q = 1 − p. Le premier passage donne pq bit par lancer : 0,16 pour p = 0,8.</p><p>Notons rₙ(p) le rendement avec n passages. Avec s = p² + q², la probabilité qu'une paire soit identique :</p><p class='eq'>rₙ(p) = pq + ½ rₙ₋₁(2pq) + ½ s·rₙ₋₁(p²/s)</p><p>Le deuxième terme vient de la suite « identique ou différente », le troisième des paires identiques. On a 0,160 puis 0,288, 0,387… La limite est l'entropie :</p><p class='eq'>H(p) = −p log₂ p − q log₂ q ≈ 0,722 bit</p><p>Aucune méthode ne peut faire mieux en moyenne : on ne crée pas de hasard, on l'extrait.</p><p>Face à un attaquant, on compte plus prudemment avec la <b>min-entropie</b> −log₂(max p) ≈ 0,322 bit par lancer.</p><p>(Ces rendements sont des moyennes sur de longues séries.)</p>"],
r:["Pile-face et face-pile ont la même chance, même avec une pièce truquée.","Recycler les restes fait passer de 16 à plus de 60 bits.","L'entropie est la quantité maximale de hasard que l'on peut extraire."],
m:"Lance 40 fois un bouchon de bouteille (côté haut ou côté bas). Applique l'astuce des paires. Combien de bits obtiens-tu ?",
q:[M("Avec l'astuce des paires, pourquoi pile-face et face-pile ont-elles la même chance ?",["C'est le même produit de deux probabilités","Parce que la pièce est équilibrée","Parce qu'on lance la pièce très vite","Parce qu'on jette la moitié des lancers"],"p × (1 − p) et (1 − p) × p sont égaux, quel que soit p."),
N("Voici cinq paires : FP, PP, PF, FF, FP. Combien de bits obtient-on au premier passage ?",3,0,"bits","On garde FP, PF et FP : 3 bits."),
M("Comment obtenir plus de bits avec les mêmes lancers ?",["Recycler les paires jetées","Lancer la pièce plus fort","Garder aussi les paires identiques telles quelles","Écrire chaque lancer deux fois"],"Pile-pile ou face-face forme une nouvelle pièce, à laquelle on applique la même astuce."),
N("On passe de 16 à 28,8 bits en recyclant une fois. Combien de bits gagne-t-on ?",12.8,0,"bits","28,8 − 16 = 12,8 bits, sans un lancer de plus."),
M("Peut-on tirer 90 bits parfaits de 100 lancers de cette pièce ?",["Non, ils n'en contiennent que 72 environ","Oui, avec assez de passages","Oui, avec un ordinateur plus rapide","Non, on ne peut pas dépasser 16"],"L'entropie est un plafond pour toutes les méthodes."),
M("Pourquoi un ordinateur seul ne produit-il que du pseudo-hasard ?",["Il suit des règles fixes","Il est trop lent","Il ne connaît pas les nombres","Il manque de mémoire"],"Avec le même point de départ, il redonne exactement la même suite."),
N("Pour p = 0,8, quel est le rendement du premier passage pour 100 lancers ? Calcule 100 × p × (1 − p).",16,0,"bits","100 × 0,8 × 0,2 = 16 bits."),
N("Calcule l'entropie H(0,8) = −0,8 log₂ 0,8 − 0,2 log₂ 0,2, au centième.",.7219,.006,"bit","0,8 × 0,322 + 0,2 × 2,322 ≈ 0,258 + 0,464 ≈ 0,72 bit."),
N("63,5 bits sur 72,2 possibles : quel pourcentage de la limite, à l'unité ?",6350/72.2,.6,"%","63,5 / 72,2 ≈ 0,88, soit 88 %."),
N("Quelle est la min-entropie pour p = 0,8, au centième ?",-Math.log2(.8),.006,"bit","−log₂ 0,8 ≈ 0,32 bit.")],
py:{t:"recycler le hasard",i:"Programme la méthode de Peres : elle s'appelle elle-même sur les restes. Vérifie que les bits restent équilibrés.",
c:`import random
from math import log2

random.seed(1)

def extraire(suite, passages):
    if passages == 0 or len(suite) < 2:
        return []
    bits, differents, identiques = [], [], []
    for a, b in zip(suite[::2], suite[1::2]):
        differents.append(a != b)
        if a != b:
            bits.append(0 if a else 1)  #@ écris 0 pour pile-face (a vrai), 1 pour face-pile
        else:
            identiques.append(a)
    return bits + extraire(differents, passages - 1) + extraire(identiques, passages - 1)  #@ ajoute les bits tirés des deux suites de restes

p, n = 0.8, 200_000
lancers = [random.random() < p for _ in range(n)]
limite = -(p * log2(p) + (1 - p) * log2(1 - p))
for passages in (1, 2, 3, 5, 8, 12):
    bits = extraire(lancers, passages)
    print(passages, "passages :", round(100 * len(bits) / n, 1), "bits pour 100 lancers, dont",
          round(100 * sum(bits) / len(bits), 1), "% de 1")
print("Limite de Shannon :", round(100 * limite, 1))`,
o:"le nombre de bits monte vers 72,2 et la part de 1 reste à 50 %. Essaie p = 0.5 : à quoi sert encore le recyclage ?"}});

const bi=n=>n*Math.log2(26);
D(29,{t:"Le mot de passe le plus court qui résiste",a:"Un mot de passe trop court se casse. Trop long, on l'oublie. Quelle est la plus petite longueur suffisante ?",
g:{k:'min',r:"une résistance de 80 bits",b:"le moins de choses à retenir",e:[["Départ : seulement des chiffres",25,"25 chiffres au hasard."],["Des minuscules",18,"18 lettres au hasard."],["Tous les caractères du clavier",13,"13 signes, mais difficiles à retenir."],["Réglage idéal : des mots tirés au hasard",7,"7 mots d'une liste de 7 776."]],l:["Limite avec cette liste",7,"6 mots ne donnent que 77,5 bits."],f:"Même sécurité, avec 7 mots à retenir au lieu de 25 chiffres."},
lab:{x:['Longueur','lettres',4,24,1,6],y:['Résistance','bits'],disc:true,f:bi,yr:[0,120],o:n=>{const s=26**n/1e10/2;return[['Temps moyen',s<1?'moins de 1 s':s<3600?fr(s/60,0)+' min':s<86400*2?fr(s/3600,0)+' h':s<31557600?fr(s/86400,0)+' jours':s/31557600<1e6?fr(s/31557600,0)+' ans':s/31557600<1e9?fr(s/31557600/1e6,0)+' millions d\u2019ans':'des milliards d\u2019années']]},
m:n=>n==18?"Le minimum pour dépasser 80 bits avec des minuscules tirées au hasard.":n<12?"Trop court : une machine essaie 10 milliards de combinaisons par seconde.":n<18?"Mieux, mais encore sous le seuil de 80 bits.":"Largement suffisant : ajouter des lettres ne sert plus à grand-chose.",
d:n=>{const b=bi(n),h=Math.min(1,b/113);return Pa('M120 150V100a60 60 0 0 1 120 0V150','n',b>=80?'v':'k',18)+Re(92,146,176,130,b>=80?'v':'r','k',4,14)+Ci(180,200,16,'b')+Re(174,204,12,34,'b')+Re(30,308,300,18,'b','k',2,9)+Re(30,308,300*h,18,b>=80?'v':'r','n',0,9)+Li(30+300*80/113,302,30+300*80/113,332,'k',3)+Tx(30+300*80/113,297,'80 bits',14)+Tx(180,28,'•'.repeat(n),Math.min(30,560/n))}},
c:[["Chaque lettre multiplie le travail","<p>Avec les 26 minuscules, il existe 26 mots d'une lettre, 676 de deux lettres, 17 576 de trois lettres. Chaque lettre ajoutée multiplie par 26 le nombre d'essais de l'attaquant. Pour toi, elle ne coûte qu'une frappe.</p><p>Rarement un si petit effort aura eu un si grand effet.</p>"],
["Longueur ou complexité ?","<p>Ajouter un symbole compliqué aide un peu. Allonger aide beaucoup plus. Une phrase de 6 mots <b>tirés au hasard</b> est à la fois très solide et facile à retenir.</p><p>Attention : tout ceci suppose un vrai tirage au hasard. « azerty123456789 » est long, mais il fait partie des premiers essais de tout attaquant.</p>"],
["Le seuil suffisant","<p>À 80 bits, un attaquant très équipé mettrait des millions d'années. Aller à 200 bits ne te protégerait pas davantage en pratique : l'attaquant passerait par une autre porte, comme un faux message ou un mot de passe réutilisé.</p><p>La meilleure stratégie : un gestionnaire de mots de passe, un mot différent par site et la double authentification.</p>"]],
l:["bits de sécurité et clé parfaite","<p>Un mot de n symboles tirés au hasard parmi N offre N<sup>n</sup> possibilités, soit :</p><p class='eq'>bits = n · log₂ N</p><p>Pour 26 lettres, log₂ 26 ≈ 4,70 bits par lettre. Il faut n ≥ 80/4,70 ≈ 17,02, donc 18 lettres. Pour des mots tirés dans une liste de 7 776 mots, chacun apporte 12,9 bits.</p><p>Existe-t-il un chiffrement absolument incassable ? Oui : le <b>masque jetable</b>. Shannon a prouvé que le secret est parfait si la clé est aléatoire, aussi longue que le message, et utilisée une seule fois. Il a aussi prouvé que c'est le <b>minimum</b> : avec une clé plus courte que le message, le secret ne peut pas être parfait.</p><p>Les chiffrements courants, comme AES, utilisent une clé courte (128 ou 256 bits). Ils ne sont pas parfaits au sens de Shannon, mais les casser par essais est hors de portée.</p>"],
r:["Allonger un mot de passe aléatoire est le moyen le moins cher de le renforcer.","Un seuil suffisant existe : au-delà, le point faible est ailleurs.","Secret parfait : clé aléatoire, aussi longue que le message, à usage unique."],
m:"Fabrique une phrase de passe : ouvre un dictionnaire au hasard six fois et note un mot à chaque fois. Invente une petite histoire pour la retenir.",
q:[N("Combien de mots de 2 lettres minuscules existe-t-il ?",676,0,"","26 × 26 = 676."),
M("Quel changement renforce le plus un mot de passe aléatoire de 8 lettres ?",["Passer à 16 lettres","Remplacer une lettre par un chiffre","Mettre une majuscule au début","Changer l'ordre des lettres"],"Huit lettres de plus multiplient les essais par 26⁸, soit environ 200 milliards."),
N("Combien de codes à 4 chiffres existe-t-il ?",10000,0,"","10 × 10 × 10 × 10 = 10 000."),
N("Par combien le nombre d'essais est-il multiplié quand on ajoute une lettre minuscule ?",26,0,"","Chaque mot existant peut être complété de 26 façons."),
M("Quelle phrase de passe est la plus solide ?",["Six mots tirés au hasard","Le refrain d'une chanson connue","Ton prénom et ta date de naissance","azerty123456789"],"Les attaquants essaient d'abord les phrases connues, les prénoms et les suites de clavier."),
M("Pourquoi ne pas réutiliser le même mot de passe partout ?",["Une fuite ouvrirait tous tes comptes","Il s'use avec le temps","Les sites l'interdisent tous","Il devient plus court"],"Le maillon le plus faible décide de la sécurité de l'ensemble."),
N("Combien de bits offre un mot de 10 minuscules aléatoires ? (log₂ 26 ≈ 4,70)",47,.1,"bits","10 × 4,70 = 47 bits."),
N("Combien de lettres faut-il au minimum pour atteindre 80 bits ?",18,0,"lettres","80 / 4,70 ≈ 17,02. Il faut arrondir au-dessus : 18."),
N("Un mot tiré parmi 7 776 apporte 12,9 bits. Combien de mots faut-il pour dépasser 77 bits ?",6,0,"mots","6 × 12,9 = 77,4 bits. Avec 5 mots, on n'a que 64,5 bits."),
M("Quelle condition n'est pas exigée par le masque jetable ?",["Une clé que l'on peut retenir par cœur","Une clé aussi longue que le message","Une clé utilisée une seule fois","Une clé vraiment aléatoire"],"Les trois autres sont indispensables au secret parfait.")],
py:{t:"mesurer, puis chiffrer parfaitement",i:"Calcule la longueur minimale selon l'alphabet, puis complète le masque jetable.",
c:`from math import log2, ceil
import secrets

def longueur_minimale(symboles, bits=80):
    return ceil(bits / log2(symboles))  #@ bits demandés divisés par bits par symbole, arrondi au-dessus

for nom, n in [("chiffres", 10), ("minuscules", 26), ("tous caractères", 94), ("mots de la liste", 7776)]:
    print(nom, ":", longueur_minimale(n), "symboles pour 80 bits")

message = "RDV A MIDI".encode()
cle = secrets.token_bytes(len(message))     # clé aléatoire, aussi longue que le message
chiffre = bytes(m ^ c for m, c in zip(message, cle))
clair = bytes(x ^ c for x, c in zip(chiffre, cle))  #@ refais la même opération avec chiffre et cle
print("Chiffré :", chiffre.hex())
print("Déchiffré :", clair.decode())`,
o:"relance le programme : le texte chiffré change à chaque fois. Pourquoi ne faut-il jamais utiliser la même clé pour deux messages ?"}});

const Er=n=>{let s=0;const C=(a,b)=>{let r=1;for(let i=1;i<=b;i++)r=r*(a-b+i)/i;return r};for(let k=(n+1)/2;k<=n;k++)s+=C(n,k)*.1**k*.9**(n-k);return 100*s};
D(30,{t:"Corriger les erreurs sans tout répéter",a:"Un bit sur dix arrive abîmé. En répétant chaque bit, on corrige les erreurs. Mais combien de répétitions suffisent ?",
g:{k:'min',r:"4 bits protégés contre une erreur",b:"le moins de bits envoyés",u:"bits",e:[["Départ : 5 copies",20,"Plus que nécessaire."],["3 copies et un vote",12,"Le minimum si on se contente de répéter."],["Réglage idéal : code de Hamming",7,"3 bits de contrôle bien placés."]],l:["Limite prouvée",7,"Il faut distinguer 8 cas (7 positions, ou aucune erreur) : 3 bits de contrôle."],f:"De 20 à 7 bits pour la même protection contre une erreur."},
lab:{x:['Copies de chaque bit','',1,11,2,1],y:['Erreurs restantes','%'],disc:true,f:Er,yr:[0,10],o:n=>[['Bits envoyés','× '+n]],
m:n=>n==1?"Sans protection, 10 % des bits sont faux.":n==5?"Le plus petit nombre de copies qui passe sous 1 % d'erreurs.":n<5?"Mieux, mais encore plus de 1 % d'erreurs.":"Très sûr, mais le message devient énorme.",
d:n=>{const m=[1,0,1,1];let s=5,g='';m.forEach((b,j)=>{const y=28+j*72;let u=0;g+=Ci(30,y+18,18,'k')+Tx(30,y+25,b,20,'b');for(let i=0;i<n;i++){s=(s*137+31)%1009;const er=s%10===3,v=er?1-b:b;u+=v;const w=Math.min(26,222/n-3),x=62+i*(w+3);g+=Re(x,y+4,w,28,er?'r':'y','k',2,4)+(w>12?Tx(x+w/2,y+24,v,15,er?'b':'o'):'')}const o=u>n/2?1:0;g+=Fl(292,y+18,308,y+18,'k',3)+Ci(332,y+18,18,o===b?'v':'r')+Tx(332,y+25,o,20,'b')});return g+Tx(30,330,'envoyé',14,'k')+Tx(175,330,'reçu (rouge : abîmé)',14)+Tx(326,330,'compris',14)}},
c:[["Voter pour corriger","<p>On envoie 1 1 1 au lieu de 1. Si le récepteur lit 1 0 1, il choisit la majorité : 1. Une erreur par groupe de trois est corrigée. Il reste une faute seulement si deux copies sur trois sont abîmées : 2,8 % des cas au lieu de 10 %.</p><p>Avec 5 copies, on tombe à 0,86 %. Mais le message est devenu 5 fois plus long.</p>"],
["Faire mieux que répéter","<p>En 1950, Richard Hamming invente un code plus malin. Pour 4 bits utiles, il n'ajoute que <b>3 bits</b> de contrôle, chacun surveillant un groupe différent. Si un bit est abîmé, la liste des groupes en alerte désigne exactement le coupable.</p><p>7 bits au lieu de 12 pour corriger une erreur : le même service avec bien moins de moyens.</p>"],
["Partout autour de toi","<p>Un QR code reste lisible même si une partie est cachée. Les photos des sondes spatiales, la télévision, la 5G et les disques durs utilisent des codes correcteurs.</p><p><b>Bilan du module 6 :</b> on enlève le superflu (compression), on protège le secret (hasard et clés), puis on rajoute juste ce qu'il faut pour résister aux erreurs.</p>"]],
l:["la limite de Shannon","<p>Pour un canal qui abîme chaque bit avec la probabilité p, la capacité est :</p><p class='eq'>C = 1 − H(p), avec H(p) = −p log₂ p − (1 − p) log₂(1 − p)</p><p>Pour p = 0,1 : C ≈ 0,531. Shannon a prouvé en 1948 un résultat étonnant : on peut transmettre avec <b>aussi peu d'erreurs qu'on veut</b>, à condition d'envoyer au moins 1/C ≈ 1,88 bit par bit utile. Au-delà de ce débit, c'est impossible.</p><p>La répétition, elle, devrait multiplier la longueur sans fin pour faire tendre l'erreur vers 0. Les codes modernes (turbocodes, inventés en France en 1991, et codes LDPC) s'approchent à quelques pour cent de la limite.</p>"],
r:["Répéter et voter corrige des erreurs, mais coûte cher.","Le code de Hamming corrige une erreur avec 3 bits de contrôle pour 4 bits utiles.","La capacité d'un canal fixe le minimum de bits à envoyer."],
m:"Cache un petit coin d'un QR code avec ton doigt et scanne-le. Jusqu'où peux-tu cacher avant qu'il ne marche plus ?",
q:[M("Avec 3 copies, le récepteur lit 1 0 1. Que comprend-il ?",["1, par majorité","0, car une copie vaut 0","Rien, il faut tout renvoyer","La moyenne, soit 0,67"],"Deux copies sur trois disent 1."),
N("Combien de bits envoie-t-on pour 4 bits utiles répétés 3 fois ?",12,0,"bits","4 × 3 = 12 bits."),
N("Le code de Hamming n'en envoie que 7 pour 4 bits utiles. Combien de bits économise-t-on ?",5,0,"bits","12 − 7 = 5 bits."),
M("Pourquoi un QR code abîmé reste-t-il souvent lisible ?",["Il contient des informations de contrôle","Le téléphone devine le site web","Les carrés abîmés ne servent à rien","Il est imprimé avec une encre spéciale"],"Un code correcteur permet de retrouver les carrés manquants."),
M("Quel est l'inconvénient d'un très grand nombre de copies ?",["Le message devient très long","Les erreurs augmentent","Le vote devient impossible","Le secret est perdu"],"Chaque copie prend du temps, de l'énergie et de la place."),
N("Révision : combien de questions oui/non pour trouver un nombre entre 1 et 32 ?",5,0,"","32 = 2⁵ : il faut 5 questions."),
N("Chaque bit a 10 % de risque. Avec 3 copies, quel est le risque d'erreur après vote, en % ? Calcule 3 × 0,1² × 0,9 + 0,1³.",2.8,.05,"%","0,027 + 0,001 = 0,028, soit 2,8 %."),
N("Avec 5 copies, le risque vaut 10 × 0,1³ × 0,9² + 5 × 0,1⁴ × 0,9 + 0,1⁵. Combien en %, au centième ?",Er(5),.01,"%","0,0081 + 0,00045 + 0,00001 = 0,00856, soit 0,86 % (0,856)."),
N("La capacité pour p = 0,1 est 1 − 0,469. Combien ?",.531,.001,"bit","1 − 0,469 = 0,531 bit utile par bit envoyé."),
N("Combien de bits faut-il envoyer au minimum pour 1 000 bits utiles ? Calcule 1 000/0,531.",1000/.531,8,"bits","1 000 / 0,531 ≈ 1 883 bits, contre 5 000 avec 5 copies.")],
py:{t:"répétition contre Hamming",i:"Simule un canal qui abîme 2 % des bits et compare trois façons d'envoyer un message.",
c:`import random

random.seed(4)
RISQUE = 0.02

def canal(bits):
    return [b ^ (random.random() < RISQUE) for b in bits]

def hamming(d):
    a, b, c, e = d
    return [a ^ b ^ e, a ^ c ^ e, a, b ^ c ^ e, b, c, e]

def corriger(r):
    s1 = r[0] ^ r[2] ^ r[4] ^ r[6]
    s2 = r[1] ^ r[2] ^ r[5] ^ r[6]
    s3 = r[3] ^ r[4] ^ r[5] ^ r[6]
    position = s1 + 2 * s2 + 4 * s3      # 0 si aucune alerte
    if position > 0:
        r[position - 1] = 1 - r[position - 1]  #@ inverse le bit désigné
    return [r[2], r[4], r[5], r[6]]

blocs, faux_brut, faux_rep, faux_ham = 20000, 0, 0, 0
for _ in range(blocs):
    d = [random.randint(0, 1) for _ in range(4)]
    faux_brut += canal(d) != d
    copies = [canal(d) for _ in range(3)]
    vote = [int(sum(col) >= 2) for col in zip(*copies)]  #@ pour chaque colonne : 1 si au moins deux copies valent 1
    faux_rep += vote != d
    faux_ham += corriger(canal(hamming(d))) != d

for nom, faux, bits in [("sans protection", faux_brut, 4), ("3 copies", faux_rep, 12), ("Hamming", faux_ham, 7)]:
    print(nom, ":", bits, "bits envoyés,", round(100 * faux / blocs, 2), "% de blocs faux")`,
o:"3 copies protègent un peu mieux, mais coûtent 12 bits au lieu de 7. Monte RISQUE à 0,10 : Hamming suffit-il encore ?"}});
