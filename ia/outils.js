/* Boîte à outils commune : données des jours, nombres à la française, schémas SVG */
const MODULES=['Prédire la suite en comptant','Python, vecteurs et matrices','Un neurone apprend','Du neurone au réseau','Transformer le texte en nombres','Des scores aux probabilités, puis à la perte','L’attention, calculée à la main','Assembler le Transformer','Vérifier, entraîner, surveiller','Faire écrire son IA et la juger','Du modèle à l’assistant','Outils, agents, sécurité, limites'];
const JOURS=[];const J=(n,d)=>{JOURS[n]=d};
/* esc() vient de commun.js. */
const F=(x,d=2)=>{if(!isFinite(x))return x>0?'+∞':x<0?'−∞':'?';let [a,b]=String(Math.round(Math.abs(x)*10**d)/10**d).split('.');if(a.includes('e'))return x.toExponential(1).replace('.',',');a=a.replace(/\B(?=(\d{3})+$)/g,'\u202f');return (x<0&&(a!=='0'||b)?'−':'')+a+(b?','+b:'')};
const pc=(x,d=0)=>F(100*x,d)+'\u00a0%';
/* Espaces insécables, hors balises */
const T=h=>String(h).split(/(<[^>]*>)/).map(x=>x[0]==='<'?x:x.replace(/ (?=[?!;:»](?:\s|$|[)»,.]))/g,'\u00a0').replace(/« /g,'«\u00a0').replace(/(\d) (?=\d{3}(?!\d))/g,'$1\u202f').replace(/(\d) (?=%|€|milliard|million|Mo|Go|Ko)/g,'$1\u00a0')).join('');
const somme=a=>a.reduce((x,y)=>x+y,0),sig=x=>1/(1+Math.exp(-x)),softmax=a=>{const m=Math.max(...a),e=a.map(x=>Math.exp(x-m)),s=somme(e);return e.map(x=>x/s)};
const svg=(h,cap,corps)=>`<svg class="sch" viewBox="0 0 440 ${h}" role="img" aria-label="${esc(cap)}">${corps}<text class="cap" x="220" y="${h-12}">${esc(cap)}</text></svg>`;
const tx=(x,y,t,c='',a='')=>`<text class="${c}" x="${x}" y="${y}"${a?` text-anchor="${a}"`:''}>${esc(t)}</text>`;
const li=(x1,y1,x2,y2,c='n')=>`<line class="${c}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
const fl=(x1,y1,x2,y2,c='n')=>{const a=Math.atan2(y2-y1,x2-x1),p=b=>`${(x2-11*Math.cos(a+b)).toFixed(1)} ${(y2-11*Math.sin(a+b)).toFixed(1)}`;return li(x1,y1,x2.toFixed(1),y2.toFixed(1),c)+`<path class="${c}" d="M${p(.45)}L${x2.toFixed(1)} ${y2.toFixed(1)}L${p(-.45)}"/>`};
const bo=(x,y,w,h,t,c='',s='')=>`<g class="nd ${c}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(14,h/2)}"/><text x="${x+w/2}" y="${y+h/2+(s?-3:6)}">${esc(t)}</text>${s?`<text class="sub" x="${x+w/2}" y="${y+h/2+17}">${esc(s)}</text>`:''}</g>`;
const ro=(x,y,r,t,c='')=>`<g class="nd ${c}"><circle cx="${x}" cy="${y}" r="${r}"/><text x="${x}" y="${y+6}">${esc(t)}</text></g>`;
const bille=d=>`<circle class="bille" r="7" style="offset-path:path('${d}')"/>`;
/* étapes de haut en bas : [titre, détail, couleur] */
const flux=(a,cap,an)=>svg(a.length*70+30,cap,a.map((e,i)=>bo(50,8+i*70,340,50,e[0],e[2],e[1])+(i?fl(220,i*70-12,220,i*70+6):'')).join(''));
/* boîtes de gauche à droite (4 au plus) */
const hor=(a,cap,s=[])=>{const n=a.length,g=34,w=(424-g*(n-1))/n;return svg(150,cap,a.map((e,i)=>bo(8+i*(w+g),34,w,56,e[0],e[2],e[1])+(i?fl(8+i*(w+g)-g+3,62,8+i*(w+g)-3,62):'')+(i&&s[i-1]?tx(8+i*(w+g)-g/2,24,s[i-1],'sub'):'')).join(''))};
/* barres : [nom, valeur, texte, couleur] */
const barres=(a,cap,mx=Math.max(...a.map(e=>e[1])))=>svg(a.length*40+48,cap,a.map((e,i)=>tx(112,30+i*40,e[0],'','end')+`<rect class="f-${e[3]||'bl'}" x="122" y="${11+i*40}" width="${Math.max(2,210*e[1]/mx).toFixed(1)}" height="27" rx="3"/>`+tx(130+Math.max(2,210*e[1]/mx),30+i*40,e[2],'','start')).join(''));
const arbre=(r,a,cap)=>{const H=a.length*72;return svg(H+44,cap,a.map((e,i)=>li(50,H/2,300,36+i*72,e[2]==='or'?'ch':'n')).join('')+a.map((e,i)=>tx(180,Math.round(H/2+(36+i*72-H/2)*.52)+6,e[1],'pr '+(e[2]||''))).join('')+bo(14,H/2-18,80,36,r,'or')+a.map((e,i)=>bo(240,18+i*72,150,36,e[0],e[2])).join(''))};
/* tableau de nombres */
const grille=(M,o,cap)=>{const R=M.length,C=M[0].length,X0=o.l?96:20,w=Math.min(86,(428-X0)/C),h=40,Y0=o.c?36:10;return svg(Y0+R*h+44,cap,(o.c||[]).map((c,j)=>tx(X0+w*(j+.5),25,c,'sub')).join('')+(o.l||[]).map((c,i)=>tx(X0-8,Y0+h*(i+.5)+6,c,'sub','end')).join('')+M.map((l,i)=>l.map((v,j)=>{const c=o.h?o.h(i,j,v)||'':'';return `<g class="nd ${c}"><rect x="${(X0+j*w+2).toFixed(1)}" y="${Y0+i*h+2}" width="${(w-4).toFixed(1)}" height="${h-4}" rx="4"/><text x="${(X0+(j+.5)*w).toFixed(1)}" y="${Y0+(i+.5)*h+6}">${esc(v)}</text></g>`}).join('')).join(''))};
/* courbes : o={x:[min,max],y:[min,max],f:[[fonction ou points,couleur]],p:[[x,y,texte,couleur,dx,dy]],s:[[x1,y1,x2,y2,couleur]],xl,yl} */
const plot=(o,cap)=>{const [a,b]=o.x,[c,d]=o.y,X=x=>44+(x-a)/(b-a)*376,Y=y=>218-(y-c)/(d-c)*190,cl=y=>Math.max(c,Math.min(d,y)),z=c<0&&d>0?0:c,z2=a<0&&b>0?0:a;
 return svg(280,cap,li(44,Y(z),424,Y(z),'ax')+li(X(z2),22,X(z2),222,'ax')+(o.xl?tx(424,242,o.xl,'sub','end'):'')+(o.yl?tx(X(z2)+6<60?8:X(z2)+8,16,o.yl,'sub','start'):'')+
 (o.s||[]).map(s=>li(X(s[0]).toFixed(1),Y(s[1]).toFixed(1),X(s[2]).toFixed(1),Y(s[3]).toFixed(1),'co c-'+(s[4]||'pale'))).join('')+
 (o.f||[]).map(([f,k])=>{let p=[];if(typeof f==='function'){for(let i=0;i<=120;i++){const x=a+(b-a)*i/120,y=f(x);if(isFinite(y)&&y<=d+1e-9&&y>=c-1e-9)p.push([x,y])}}else p=f;return `<path class="co c-${k||'bl'}" d="M${p.map(q=>X(q[0]).toFixed(1)+' '+Y(cl(q[1])).toFixed(1)).join('L')}"/>`}).join('')+
 (o.p||[]).map(p=>`<circle class="f-${p[3]||'or'}" cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="7"/>`+(p[2]?tx((X(p[0])+(p[4]??0)).toFixed(1),(Y(p[1])+(p[5]??-14)).toFixed(1),p[2],'pr t-'+(p[3]||'or')):'')).join('')+(o.plus||''))};
/* réseau : couches de noms */
const net=(C,cap,o={})=>{const n=C.length,H=Math.max(...C.map(c=>c.length))*64+6,P=C.map((c,i)=>c.map((t,j)=>[48+i*344/(n-1),H/2+(j-(c.length-1)/2)*64]));let s='';for(let i=1;i<n;i++)P[i-1].forEach((p,u)=>P[i].forEach((q,v)=>{s+=li(p[0],p[1],q[0],q[1],o.h&&o.h(i,u,v)?'ch':'n')}));return svg(H+(o.b?60:38),cap,s+(o.w||[]).map(([i,u,v,t,k=.35])=>{const p=P[i-1][u],q=P[i][v];return tx((p[0]+(q[0]-p[0])*k).toFixed(0),(p[1]+(q[1]-p[1])*k+6).toFixed(0),t,'pr or')}).join('')+C.map((c,i)=>c.map((t,j)=>ro(...P[i][j],24,t,i===0?'':i===n-1?'ve':'or')).join('')).join('')+(o.b||[]).map((t,i)=>tx(48+i*344/(n-1)+(i===0?6:i===n-1?-6:0),H+16,t,'sub')).join(''))};
/* flèches depuis l'origine : [x,y,nom,couleur] */
const vecs=(a,cap,o={})=>{const m=o.m||5,cx=o.cx??130,cy=o.cy??190,u=(o.u||44);return svg(o.H||250,cap,li(20,cy,425,cy,'ax')+li(cx,10,cx,(o.H||250)-36,'ax')+(o.arc||'')+a.map(v=>fl(cx,cy,cx+v[0]*u,cy-v[1]*u,'co c-'+(v[3]||'bl'))+tx(Math.max(36,Math.min(404,cx+v[0]*u+(v[4]??0))),Math.max(18,Math.min((o.H||250)-34,cy-v[1]*u+(v[5]??-12))),v[2],'pr t-'+(v[3]||'bl'))).join(''))};
/* deux colonnes : [titre, lignes, couleur] */
const duel=(a,b,cap)=>{const n=Math.max(a[1].length,b[1].length),H=62+n*30;return svg(H+44,cap,[a,b].map((c,i)=>{const x=6+i*218;return `<g class="nd ${c[2]||''}"><rect x="${x}" y="6" width="210" height="${H}" rx="14"/></g>`+tx(x+105,36,c[0],'t-'+(c[2]||'bl'))+c[1].map((l,j)=>tx(x+105,68+j*30,l,'sub')).join('')}).join(''))};
/* boucle : 3 à 5 étapes autour d'un cercle */
const cycle=(a,cap)=>{const n=a.length,P=a.map((_,i)=>{const t=-Math.PI/2+i*2*Math.PI/n;return [220+145*Math.cos(t),150+108*Math.sin(t)]});return svg(330,cap,`<ellipse class="n" cx="220" cy="150" rx="145" ry="108"/>`+bille('M220 42A145 108 0 1 1 219.9 42')+a.map((e,i)=>{const w=136;return bo((P[i][0]-w/2).toFixed(0)*1,(P[i][1]-24).toFixed(0)*1,w,48,e[0],e[2],e[1])}).join(''))};
/* lignes de morceaux : [nom, [morceaux], fonction couleur] */
const lignes=(a,cap)=>{const m=Math.max(...a.map(l=>l[1].length)),w=Math.min(84,334/m);return svg(a.length*50+44,cap,a.map((l,i)=>tx(92,33+i*50,l[0],'sub','end')+l[1].map((t,j)=>bo(+(100+j*w+2).toFixed(1),8+i*50,+(w-4).toFixed(1),38,t,l[2]?l[2](j,t):'')).join('')).join(''))};
const B=(n,p,t,c='')=>`<div class="bar ${c}"><b>${esc(n)}</b><i style="width:${Math.max(0,Math.min(100,100*p)).toFixed(1)}%"></i><em>${t}</em></div>`;
/* Dans les données, la bonne réponse est écrite en premier ; l'ordre affiché change selon le jour et la question. */
const ordreChoix=(n,i)=>[[0,1,2],[1,0,2],[2,1,0],[1,2,0],[0,2,1],[2,0,1]][(n*7+i*5)%6];
/* Critères communs à toutes les réponses rédigées (un point chacun), lus aussi par la correction. */
const CRITERES=['Tu réponds à toutes les parties de la question.','Tes calculs et tes faits sont justes.','Tu expliques avec tes propres mots, en employant le vocabulaire du jour.'];
