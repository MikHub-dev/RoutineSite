/* Mini-GPT au niveau du caractère, écrit sans bibliothèque : un étage de Transformer, entraîné dans la page (jours 45 et 50). */
const FABLES=`La cigale, ayant chanté
Tout l'été,
Se trouva fort dépourvue
Quand la bise fut venue.
Pas un seul petit morceau
De mouche ou de vermisseau.
Elle alla crier famine
Chez la fourmi sa voisine,
La priant de lui prêter
Quelque grain pour subsister
Jusqu'à la saison nouvelle.
Je vous paierai, lui dit-elle,
Avant l'août, foi d'animal,
Intérêt et principal.
La fourmi n'est pas prêteuse ;
C'est là son moindre défaut.
Que faisiez-vous au temps chaud ?
Dit-elle à cette emprunteuse.
Nuit et jour à tout venant
Je chantais, ne vous déplaise.
Vous chantiez ? j'en suis fort aise.
Eh bien ! dansez maintenant.

Maître corbeau, sur un arbre perché,
Tenait en son bec un fromage.
Maître renard, par l'odeur alléché,
Lui tint à peu près ce langage :
Hé ! bonjour, monsieur du corbeau.
Que vous êtes joli ! que vous me semblez beau !
Sans mentir, si votre ramage
Se rapporte à votre plumage,
Vous êtes le phénix des hôtes de ces bois.
A ces mots le corbeau ne se sent pas de joie ;
Et pour montrer sa belle voix,
Il ouvre un large bec, laisse tomber sa proie.
Le renard s'en saisit, et dit : Mon bon monsieur,
Apprenez que tout flatteur
Vit aux dépens de celui qui l'écoute :
Cette leçon vaut bien un fromage, sans doute.
Le corbeau, honteux et confus,
Jura, mais un peu tard, qu'on ne l'y prendrait plus.

Une grenouille vit un boeuf
Qui lui sembla de belle taille.
Elle, qui n'était pas grosse en tout comme un oeuf,
Envieuse, s'étend, et s'enfle, et se travaille,
Pour égaler l'animal en grosseur,
Disant : Regardez bien, ma soeur ;
Est-ce assez ? dites-moi ; n'y suis-je point encore ?
Nenni. M'y voici donc ? Point du tout. M'y voilà ?
Vous n'en approchez point. La chétive pécore
S'enfla si bien qu'elle creva.

Certain renard gascon, d'autres disent normand,
Mourant presque de faim, vit au haut d'une treille
Des raisins mûrs apparemment,
Et couverts d'une peau vermeille.
Le galant en eût fait volontiers un repas ;
Mais comme il n'y pouvait atteindre :
Ils sont trop verts, dit-il, et bons pour des goujats.
Fit-il pas mieux que de se plaindre ?

La raison du plus fort est toujours la meilleure :
Nous l'allons montrer tout à l'heure.
Un agneau se désaltérait
Dans le courant d'une onde pure.
Un loup survient à jeun, qui cherchait aventure,
Et que la faim en ces lieux attirait.
`.toLowerCase();
function creerGPT(graine=7,d=48,H=2,CTX=32){
 let s=graine;const rnd=()=>{s=(s*16807)%2147483647;return (s-1)/2147483646},nor=()=>Math.sqrt(-2*Math.log(rnd()+1e-12))*Math.cos(6.283185307*rnd());
 const voc=[...new Set(FABLES)].sort(),V=voc.length,ids=[...FABLES].map(c=>voc.indexOf(c)),cut=Math.floor(ids.length*.9),tr=ids.slice(0,cut),va=ids.slice(cut),dh=d/H,F=4*d,P=[];
 const par=(n,e)=>{const p={w:new Float64Array(n),g:new Float64Array(n),m:new Float64Array(n),v:new Float64Array(n)};for(let i=0;i<n;i++)p.w[i]=e*nor();P.push(p);return p};
 const E=par(V*d,.05),Po=par(CTX*d,.05),Q=par(d*d,.08),K=par(d*d,.08),U=par(d*d,.08),O=par(d*d,.05),A=par(d*F,.08),B=par(F*d,.05),S=par(d*V,.05);
 const mul=(x,T,a,W,b)=>{const y=new Float64Array(T*b);for(let t=0;t<T;t++)for(let i=0;i<a;i++){const z=x[t*a+i];if(z)for(let j=0;j<b;j++)y[t*b+j]+=z*W[i*b+j]}return y};
 const ret=(x,T,a,p,b,gy)=>{const gx=new Float64Array(T*a);for(let t=0;t<T;t++)for(let i=0;i<a;i++){const z=x[t*a+i];let q=0;for(let j=0;j<b;j++){const g=gy[t*b+j];q+=g*p.w[i*b+j];p.g[i*b+j]+=z*g}gx[t*a+i]=q}return gx};
 const nrm=(x,T)=>{const y=new Float64Array(T*d),r=new Float64Array(T);for(let t=0;t<T;t++){let q=1e-6;for(let i=0;i<d;i++)q+=x[t*d+i]**2/d;r[t]=Math.sqrt(q);for(let i=0;i<d;i++)y[t*d+i]=x[t*d+i]/r[t]}return [y,r]};
 const nrmB=(y,r,T,g)=>{const o=new Float64Array(T*d);for(let t=0;t<T;t++){let q=0;for(let i=0;i<d;i++)q+=g[t*d+i]*y[t*d+i]/d;for(let i=0;i<d;i++)o[t*d+i]=(g[t*d+i]-y[t*d+i]*q)/r[t]}return o};
 /* x : numéros d'entrée ; c : réponses attendues (facultatif) ; app : vrai pour calculer les dérivées */
 function passe(x,c,app,ech=1){
  const T=x.length,h=new Float64Array(T*d);for(let t=0;t<T;t++)for(let i=0;i<d;i++)h[t*d+i]=E.w[x[t]*d+i]+Po.w[t*d+i];
  const [n1,r1]=nrm(h,T),q=mul(n1,T,d,Q.w,d),k=mul(n1,T,d,K.w,d),v=mul(n1,T,d,U.w,d),z=new Float64Array(T*d),AT=new Float64Array(H*T*T),sc=1/Math.sqrt(dh);
  for(let u=0;u<H;u++)for(let t=0;t<T;t++){let mx=-1e9,so=0;const a=[];for(let j=0;j<=t;j++){let e=0;for(let i=u*dh;i<(u+1)*dh;i++)e+=q[t*d+i]*k[j*d+i];a[j]=e*sc;if(a[j]>mx)mx=a[j]}for(let j=0;j<=t;j++)so+=a[j]=Math.exp(a[j]-mx);for(let j=0;j<=t;j++){const p=a[j]/so;AT[(u*T+t)*T+j]=p;for(let i=u*dh;i<(u+1)*dh;i++)z[t*d+i]+=p*v[j*d+i]}}
  const o=mul(z,T,d,O.w,d),h2=h.map((e,i)=>e+o[i]),[n2,r2]=nrm(h2,T),a1=mul(n2,T,d,A.w,F),a2=a1.map(e=>e>0?e:0),b=mul(a2,T,F,B.w,d),h3=h2.map((e,i)=>e+b[i]),[n3,r3]=nrm(h3,T),y=mul(n3,T,d,S.w,V);
  if(!c)return y.slice((T-1)*V);
  let L=0;const gy=new Float64Array(T*V);for(let t=0;t<T;t++){let mx=-1e9,so=0;for(let j=0;j<V;j++)mx=Math.max(mx,y[t*V+j]);for(let j=0;j<V;j++)so+=Math.exp(y[t*V+j]-mx);for(let j=0;j<V;j++){const p=Math.exp(y[t*V+j]-mx)/so;gy[t*V+j]=(p-(j===c[t]?1:0))*ech/T;if(j===c[t])L-=Math.log(p+1e-300)/T}}
  if(!app)return L;
  const g3=nrmB(n3,r3,T,ret(n3,T,d,S,V,gy)),ga=ret(a2,T,F,B,d,g3);for(let i=0;i<ga.length;i++)if(a1[i]<=0)ga[i]=0;
  const gm=nrmB(n2,r2,T,ret(n2,T,d,A,F,ga)),g2=g3.map((e,i)=>e+gm[i]),gz=ret(z,T,d,O,d,g2),gq=new Float64Array(T*d),gk=new Float64Array(T*d),gv=new Float64Array(T*d);
  for(let u=0;u<H;u++)for(let t=0;t<T;t++){const da=[];let m=0;for(let j=0;j<=t;j++){const p=AT[(u*T+t)*T+j];let e=0;for(let i=u*dh;i<(u+1)*dh;i++){e+=gz[t*d+i]*v[j*d+i];gv[j*d+i]+=p*gz[t*d+i]}da[j]=e;m+=p*e}for(let j=0;j<=t;j++){const e=AT[(u*T+t)*T+j]*(da[j]-m)*sc;for(let i=u*dh;i<(u+1)*dh;i++){gq[t*d+i]+=e*k[j*d+i];gk[j*d+i]+=e*q[t*d+i]}}}
  const s1=ret(n1,T,d,Q,d,gq),s2=ret(n1,T,d,K,d,gk),s3=ret(n1,T,d,U,d,gv),gn=nrmB(n1,r1,T,s1.map((e,i)=>e+s2[i]+s3[i]));
  for(let t=0;t<T;t++)for(let i=0;i<d;i++){const g=g2[t*d+i]+gn[t*d+i];E.g[x[t]*d+i]+=g;Po.g[t*d+i]+=g}
  return L}
 const ex=(src,i)=>[src.slice(i,i+CTX),src.slice(i+1,i+1+CTX)];
 const moy=src=>{let L=0,n=0;for(let i=0;i+CTX+1<=src.length;i+=Math.max(CTX,Math.floor((src.length-CTX)/12))){L+=passe(...ex(src,i));n++}return L/n};
 const M={pas:0,total:600,V,CTX,nbTrain:tr.length,nbExam:va.length,reglages:P.reduce((a,p)=>a+p.w.length,0),
  entrainer(){const BT=8;let L=0;for(const p of P)p.g.fill(0);for(let b=0;b<BT;b++){const i=Math.floor(rnd()*(tr.length-CTX-1));L+=passe(...ex(tr,i),true,1/BT)/BT}
   let n=0;for(const p of P)for(const g of p.g)n+=g*g;const cl=Math.min(1,1/Math.sqrt(n)),t=++M.pas,lr=.004*Math.min(1,t/40)*(.1+.9*.5*(1+Math.cos(Math.PI*Math.min(1,t/M.total))));
   for(const p of P)for(let i=0;i<p.w.length;i++){const g=p.g[i]*cl;p.m[i]=.9*p.m[i]+.1*g;p.v[i]=.99*p.v[i]+.01*g*g;p.w[i]-=lr*(p.m[i]/(1-.9**t)/(Math.sqrt(p.v[i]/(1-.99**t))+1e-8)+.01*p.w[i])}return L},
  perteTrain:()=>moy(tr),perteExam:()=>moy(va),
  probas(txt,T=1){const x=[...txt.toLowerCase()].map(c=>voc.indexOf(c)).filter(i=>i>=0).slice(-CTX),y=passe(x.length?x:[voc.indexOf('\n')]),mx=Math.max(...y),e=[...y].map(v=>Math.exp((v-mx)/T)),so=e.reduce((a,b)=>a+b,0);return e.map((p,i)=>[voc[i],p/so])},
  ecrire(txt,n,T=.8){let r=txt;for(let i=0;i<n;i++){const p=M.probas(r,T);let u=Math.random(),c=p[p.length-1][0];for(const [a,b] of p){u-=b;if(u<0){c=a;break}}r+=c}return r}};
 M._grad=(x,c)=>{for(const p of P)p.g.fill(0);const L=passe(x,c,true);return {L,P,f:()=>passe(x,c)}};M._ex=()=>ex(tr,10);
 return M}
if(typeof module!=='undefined')module.exports={creerGPT,FABLES};
