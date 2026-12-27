/* Moteur de la routine « Le maximum avec le minimum en 50 jours » (page maximum.html).
   Les 50 jours sont dans m01.js à m10.js (un fichier par module) ; la boîte à dessin et les formats de données dans maximum.html.
   Réponses et niveau : gardés sur l'appareil, par code ZF. Jours faits : suivi commun de RoutineSite (commun.js), avec la note. */
(async()=>{
const session=await sessionValide();
if(!session){location.replace('index.html');return}
const ROUTINE='maximum',$=i=>document.getElementById(i),app=$('app'),KEY='routinesite:maximum:'+normaliser(session.code);
/* Espaces insécables de la typographie française */
const T=t=>t.replace(/ (?=[?!;:»](\s|<|$))/g,'\u00a0').replace(/« /g,'«\u00a0').replace(/(\d) (cm|mm|m|km|€|%|s|h|min|g|kg|L|J|W|kW|K|nm|pm|eV|Hz|bits?|Mo|Go)(?![\wéè])/g,'$1\u00a0$2');
let S={niv:session.classe==='seconde'?'lycee':'college',j:{}};
try{const v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&v.j)S=v}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const etat=n=>S.j[n]||(S.j[n]={a:{},g:{},v:JOURS[n].v}),req=()=>S.niv==='lycee'?10:6;
const lire=v=>parseFloat(String(v??'').replace(/[\s\u202f\u00a0]/g,'').replace('−','-').replace(',','.'));
const vide=(q,v)=>q.c?v===undefined:isNaN(lire(v)),bon=(q,v)=>!vide(q,v)&&(q.c?+v===(q.r||0):Math.abs(lire(v)-q.n)<=q.t+1e-9);
const note=n=>{const e=S.j[n],Q=JOURS[n].q,r=req();if(!e)return null;for(let i=0;i<r;i++)if(!e.g[i])return null;return Q.slice(0,r).filter((q,i)=>bon(q,e.a[i])).length};
/* Un jour est fait quand sa note a été obtenue une fois, au collège ou au lycée, sur cet appareil ou un autre. */
let FAITS=new Set(lireJours(ROUTINE,session.code));
const suivant=()=>{for(let n=1;n<=50;n++)if(!FAITS.has(n))return n;return 50};
const valider=n=>{FAITS.add(n);return enregistrerJour(session,ROUTINE,n,note(n)===null?undefined:note(n)+'/'+req())};
/* Au retour du serveur : un jour remis à « non fait » par l'enseignant perd ses réponses ; un jour noté ici mais inconnu du serveur est renvoyé. */
async function synchroniser(){
 if(!await synchroniserJours(session))return;
 FAITS=new Set(lireJours(ROUTINE,session.code));let efface=false;
 for(const k of Object.keys(S.j)){const n=+k,e=S.j[k];if(FAITS.has(n))e.k=1;else if(e.k){delete S.j[k];if(n===J)efface=true}else if(note(n)!==null)await valider(n)}
 save();if(!J||efface)route(true);
}
JOURS.forEach((d,n)=>{const e=S.j[n];if(d&&d.v&&e&&e.v!==d.v)delete S.j[n]});
let J=0,raf=0,A=null;

function niveau(){$('nc').setAttribute('aria-pressed',S.niv==='college');$('nl').setAttribute('aria-pressed',S.niv==='lycee')}
for(const [b,v] of [['nc','college'],['nl','lycee']])$(b).addEventListener('click',()=>{S.niv=v;save();niveau();const y=scrollY;route(true);scrollTo(0,y)});

/* Accueil */
function accueil(){
 const s=suivant(),faits=FAITS.size,px=i=>18+(i-1)*324/49,py=i=>{const u=(i-25.5)/24.5;return 60+u*u*230};
 let b=Cb(i=>i,1,50,px,py,'k',4);
 for(let i=1;i<=50;i++)b+=`<a href="#jour-${i}" aria-label="Jour ${i}">`+Ci(px(i),py(i),i===s?13:6.5,FAITS.has(i)?'r':i===s?'b':'y','k',i===s?4:2.5)+(i===s?Tx(px(i),py(i)+5,i,14,'k'):'')+'</a>';
 b+=Li(10,300,350,300,'k',3)+Tx(180,40,'le sommet',16)+Tx(18,325,'jour 1',14,'k','start')+Tx(342,325,'jour 50',14,'k','end');
 app.innerHTML=T(`<header class="band sun"><div class="in hero"><div><h1 tabindex="-1">Le maximum avec le minimum</h1><p>Une ficelle, une canette, un rayon de lumière, une IA : partout la même question. Comment obtenir le plus en dépensant le moins ? Chaque jour, tu pars d'un résultat moyen, tu l'améliores sans dépenser plus, et tu t'approches de la limite.</p><ul><li><b>Au collège :</b> le cours, puis les questions 1 à 6. Les 4 dernières sont en bonus.</li><li><b>Au lycée :</b> tout le cours, les 10 questions et l'atelier Python.</li></ul><p>30 minutes par jour, plus 10 à 15 minutes pour l'atelier Python.</p><a class="btn main" href="#jour-${s}">${faits?'Continuer au':'Commencer le'} jour ${s}</a></div><div><svg viewBox="0 0 360 340" role="img" aria-label="Courbe en cloche portant 50 perles, une par jour. ${faits} jours faits.">${b}</svg></div></div></header><section class="band"><div class="in mods">`)+MOD.map((m,k)=>`<div><h2>${m}</h2><ol>`+[1,2,3,4,5].map(i=>{const n=k*5+i,x=note(n);return `<li style="margin:0"><a href="#jour-${n}"><b>${n}</b><span>${T(JOURS[n].t)}</span><i>${x!==null?x+' / '+req():FAITS.has(n)?'fait':''}</i></a></li>`}).join('')+'</ol></div>').join('')+'</div></section>';
}

/* Du départ au maximum : ce que l'on dépense, ce que l'on obtient, la limite */
const gain=g=>{const mx=Math.max(g.l[1],...g.e.map(x=>x[1])),val=v=>g.u==='×'?'× '+fr(v):fr(v)+(g.u?(/^[°/]/.test(g.u)?'':'\u00a0')+g.u:''),bar=(x,c)=>`<li class="${c}"><b>${x[0]}</b><div><i style="width:${Math.max(1,100*x[1]/mx)}%"></i><strong>${val(x[1])}</strong></div><span>${x[2]}</span></li>`;return `<section class="band" style="padding-bottom:0"><div class="in"><h2>Ton parcours vers le ${g.k==='min'?'minimum dépensé':'maximum obtenu'}</h2><p>Ce qui ne change pas : <b>${g.r}</b>.<br>Ce que tu veux obtenir : <b>${g.b}</b>.</p><ol class="gain">${g.e.map((x,i)=>bar(x,i===g.e.length-1?'top':'')).join('')}${bar(g.l,'lim')}</ol><p class="eq">${g.f}</p></div></section>`};

/* Fiche de projet du jour 50 */
const FI=[['res','Ce que je dépense (ressource)',0],['but','Ce que je veux obtenir (but)',0],['reg','Ce que j\u2019ai changé (réglage)',0],['dep','Résultat au départ',1],['obt','Résultat obtenu',1],['lim','Limite théorique ou meilleur connu',1]];
const fiche=()=>`<section class="band" style="padding-top:0"><div class="in"><h2>Ma fiche « Mon gain »</h2><div class="fiche">${FI.map(f=>`<label for="p-${f[0]}">${f[1]}<input id="p-${f[0]}" ${f[2]?'inputmode="decimal"':''} autocomplete="off"></label>`).join('')}</div><p class="eq" id="p-out" aria-live="polite" style="margin-top:20px"></p></div></section>`;
function ficheInit(){S.p=S.p||{};const calc=()=>{const d=lire(S.p.dep),o=lire(S.p.obt),l=lire(S.p.lim);let h='Remplis les trois résultats : ton gain se calcule tout seul.';if(!isNaN(d)&&!isNaN(o)){const e=o-d;h=e===0?'Pas encore de gain : change ton réglage.':(e>0?'+ ':'− ')+fr(Math.abs(e))+(d?`, soit ${fr(100*Math.abs(e/d),0)} % ${e>0?'de plus':'de moins'}`:'')+' qu\u2019au départ.';if(!isNaN(l)&&l!==d){const c=100*e/(l-d);h+=c<0?' Tu t\u2019éloignes de la limite : vérifie le sens de ton réglage.':c>100.5?' Tu dépasses la limite indiquée : vérifie-la.':` Tu as parcouru ${fr(c,0)} % du chemin vers la limite.`}}$('p-out').textContent=T(h)};
 FI.forEach(f=>{const e=$('p-'+f[0]);e.value=S.p[f[0]]??'';e.addEventListener('input',()=>{S.p[f[0]]=e.value;save();calc()})});calc()}

/* Page d'un jour */
function jour(n){
 const d=JOURS[n],l=d.lab,seul=d.an&&!l,ly=S.niv==='lycee';
 const cmd='<div class="leg" id="leg"></div><div class="cmd" id="cmd"></div>';
 const inter=l?`<label for="cur"><b>${l.g||'Règle : '+l.x[0].toLowerCase()}</b></label><input id="cur" type="range" min="${l.x[2]}" max="${l.x[3]}" step="${l.x[4]}" value="${l.x[5]}"><div class="read" id="read"></div><p id="dit" aria-live="polite"></p>`:cmd;
 const c0=d.c[0],reste=l?d.c.slice(1):d.c,cours=reste.map(s=>`<div><h2>${s[0]}</h2>${s[1]}</div>`).join('');
 const lyc=`<div class="cols">${d.l[1]}</div>`,py=pyHtml(d.py);
 app.innerHTML=T(`<header class="band sun"><div class="in hero"><div><p class="jour">Jour ${n} sur 50 · ${MOD[Math.floor((n-1)/5)]}</p><h1 tabindex="-1">${d.t}</h1><p>${d.a}</p>${inter}</div><div><svg id="des" viewBox="0 0 360 340" role="img" aria-label="${(d.alt||d.t).replace(/"/g,'')}"></svg></div></div></header>${d.g?gain(d.g):''}
<section class="band"><div class="in">`+(l?`<div class="two"><div><h2>${c0[0]}</h2>${c0[1]}<button id="courbe" type="button">Afficher la courbe entière</button></div><svg id="graph" viewBox="0 0 360 280" role="img" aria-label="${l.y[0]} selon ${l.x[0].toLowerCase()}"></svg></div>`:'')+
 (d.an&&l?`<div class="two"><svg id="anim" viewBox="0 0 360 340" role="img" aria-label="Animation"></svg><div><h2>${d.an.t}</h2>${cmd}</div></div>`:'')+
 `<div class="cours">${cours}</div>${ly?'':'<p style="margin:28px 0 0"><a class="btn main" href="#questions" id="versq">Aller aux questions</a></p>'}</div></section>${d.proj?fiche():''}
<section class="band sun"><div class="in">${ly?`<h2>Côté lycée : ${d.l[0]}</h2>${lyc}`:`<details><summary>Côté lycée, facultatif : ${d.l[0]}</summary>${lyc}</details>`}</div></section>
<section id="quiz" class="band"><div class="in"><h2 id="questions">Les 10 questions</h2><p>${ly?'Réponds aux 10 questions, puis demande ta note.':'Réponds aux questions 1 à 6, puis demande ta note. Les questions 7 à 10 sont des bonus de niveau lycée.'} Le corrigé apparaît avec la note. Calculatrice autorisée.</p><form id="f" novalidate><div id="qs"></div><div id="fin"><button class="main" id="voir" type="submit">Voir ma note</button><p id="note" hidden></p><button id="refaire" type="button" hidden>Recommencer</button><p id="msg" aria-live="polite"></p></div></form></div></section>`)+
 `<section class="band" style="padding-top:0"><div class="in">${ly?`<h2>Atelier Python : ${T(d.py.t)}</h2>${py}`:`<details><summary>Atelier Python, facultatif : ${T(d.py.t)}</summary>${py}</details>`}</div></section>`+
 T(`<section class="band sun"><div class="in"><div class="cours"><div><h2>À retenir</h2><ul>${d.r.map(x=>`<li>${x}</li>`).join('')}</ul></div><div><h2>Mission du soir</h2><p>${d.m}</p></div></div><div class="nav">${n>1?`<a class="btn" href="#jour-${n-1}">Jour ${n-1}</a>`:'<span></span>'}${n<50?`<a class="btn main" href="#jour-${n+1}">Jour ${n+1}</a>`:'<a class="btn main" href="#plan">Voir le bilan</a>'}</div></div></section>`);
 if(l)labo(l);if(d.an)anime(d.an,seul?$('des'):$('anim'));quiz(n);pyInit(d.py);if(d.proj)ficheInit();
 $('versq')?.addEventListener('click',e=>{e.preventDefault();$('questions').scrollIntoView()});
}

/* Schéma interactif */
function labo(l){
 const [xn,xu,a,b,p]=l.x,[yn,yu,yd=2]=l.y,vus={},cur=$('cur'),F=l.fx||(v=>fr(v)+(xu?' '+xu:''));let toute=false;
 const go=()=>{const v=+cur.value,y=l.f(v);vus[v]=1;
  const R=[[xn,F(v)],...(l.o?l.o(v):[]),[yn,(l.fy?l.fy(y):fr(y,yd)+(yu?' '+yu:''))]];
  $('read').innerHTML=T(R.map(r=>`<span>${r[0]}<b>${r[1]}</b></span>`).join(''));$('dit').textContent=T(l.m(v,y));$('des').innerHTML=l.d(v,y);graph(v)};
 const ns=(lo,hi,k)=>{const r=(hi-lo)/k,e=10**Math.floor(Math.log10(r));return e*[1,2,5,10].find(m=>m*e>=r-1e-12)};
 const pts=[];const st=l.disc?p:(b-a)/160;for(let v=a;v<=b+1e-9;v+=st)pts.push([v,l.f(+v.toFixed(6))]);
 let ys=pts.map(q=>q[1]).filter(isFinite),lo=l.yr?l.yr[0]:Math.min(0,...ys),hi=l.yr?l.yr[1]:Math.max(...ys);const sy=ns(lo,hi,5);lo=Math.floor(lo/sy+1e-9)*sy;hi=Math.ceil(hi/sy-1e-9)*sy;let sx=ns(a,b,6);if(l.disc)sx=Math.max(p,sx);
 const X=v=>48+(v-a)/(b-a)*298,Y=v=>234-(Math.min(hi,Math.max(lo,v))-lo)/(hi-lo)*206;
 function graph(v){let g='';for(let t=lo;t<=hi+1e-9;t+=sy)g+=Li(48,Y(t),346,Y(t),'l',1)+`<text x="41" y="${Y(t)+5}" text-anchor="end">${fr(t,3)}</text>`;
  for(let t=l.disc?a:Math.ceil(a/sx-1e-9)*sx;t<=b+1e-9;t+=sx)g+=`<text x="${X(t)}" y="254" text-anchor="middle">${fr(t,3)}</text>`;
  g=`<g fill="var(--ink)" font-size="14" font-weight="400" font-family="Atkinson Hyperlegible,sans-serif">${g}<text x="346" y="275" text-anchor="end">${xn.toLowerCase()}${xu?' ('+xu+')':''}</text><text x="4" y="14">${yn.toLowerCase()}${yu?' ('+yu+')':''}</text></g>`;
  if(toute)g+=l.disc?pts.map(q=>Ci(X(q[0]),Y(q[1]),4,'b','k',2)).join(''):Po(pts.map(q=>[X(q[0]),Y(q[1])]),'k',2.5);
  $('graph').innerHTML=g+Object.keys(vus).map(k=>Ci(X(+k),Y(l.f(+k)),4,'k')).join('')+Ci(X(v),Y(l.f(v)),8,'r')}
 cur.addEventListener('input',go);$('courbe').addEventListener('click',e=>{toute=!toute;e.target.textContent=toute?'Masquer la courbe':'Afficher la courbe entière';graph(+cur.value)});go();
}

/* Animation par séquences de 6 à 10 secondes */
function anime(an,svg){
 const red=matchMedia('(prefers-reduced-motion: reduce)').matches,q=an.s;let i=0,t=red?q[0][0]:0,on=!red,av=0,prev=0;
 $('cmd').innerHTML='<button type="button" id="pl"></button>'+q.map((_,k)=>`<button type="button" data-k="${k}" aria-label="Séquence ${k+1}">${k+1}</button>`).join('');
 const vue=()=>{svg.innerHTML=q[i][2](cl(t/q[i][0]),t);if(A)A.i=i};
 const leg=()=>{$('leg').innerHTML=T(q[i][1]);$('pl').textContent=on?'Pause':'Lecture';$('cmd').querySelectorAll('[data-k]').forEach((b,k)=>b.setAttribute('aria-current',k===i))};
 const pas=h=>{raf=requestAnimationFrame(pas);const dt=Math.min(.1,(h-(prev||h))/1000);prev=h;if(!on)return;t+=dt;if(t>=q[i][0]){t=0;i=(i+1)%q.length;leg()}if(h-av>30){av=h;vue()}};
 $('cmd').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='pl')on=!on;else{i=+b.dataset.k;t=on?0:q[i][0];vue()}leg()});
 A={q,aller:(k,p)=>{on=false;i=k;t=p*q[k][0];vue();leg()}};window.__A=A;leg();vue();raf=requestAnimationFrame(pas);
}

/* Questions */
const ordre=(n,i,k)=>{let s=(n*131+i*37+7)>>>0;const o=[...Array(k).keys()];for(let j=k-1;j>0;j--){s=(s*1103515245+12345)%2147483648;const r=Math.floor(s/65536)%(j+1);[o[j],o[r]]=[o[r],o[j]]}return o};
function quiz(n){
 const Q=JOURS[n].q,e=etat(n),r=req(),fait=note(n)!==null,reste=Q.some((_,i)=>!e.g[i]);
 $('qs').innerHTML=Q.map((q,i)=>(i===0?'<p class="nivq">Questions 1 à 6 : pour tous</p>':i===6?`<p class="nivq">Questions 7 à 10 : ${r===6?'bonus, niveau lycée':'niveau lycée'}</p>`:'')+T(`<fieldset><legend>${i+1}. ${q.q}</legend>`+(q.c?(q.r===undefined?ordre(n,i,q.c.length):q.c.map((_,k)=>k)).map(k=>{const p=e.a[i]!==undefined&&+e.a[i]===k;return `<label class="opt ${e.g[i]&&p?'pris':''}"><input type="radio" id="q${i}-${k}" name="q${i}" value="${k}" ${p?'checked':''} ${e.g[i]?'disabled':''}><span>${q.c[k]}</span></label>`}).join(''):
 `<div class="num"><input id="q${i}" name="q${i}" inputmode="decimal" autocomplete="off" aria-label="Réponse à la question ${i+1}" ${e.g[i]?'disabled':''}><span>${q.u}</span></div>`)+
 (e.g[i]?`<p class="cor ${bon(q,e.a[i])?'ok':''}"><b>${bon(q,e.a[i])?'Juste.':'À revoir.'}</b> ${q.c&&!bon(q,e.a[i])?'Bonne réponse : « '+q.c[q.r||0]+' ». ':''}${q.e}</p>`:'')+'</fieldset>')).join('');
 Q.forEach((q,i)=>{if(!q.c)$('q'+i).value=e.a[i]??''});
 $('voir').hidden=!reste;$('voir').textContent=fait?'Corriger les bonus':'Voir ma note';$('refaire').hidden=$('note').hidden=!fait;
 if(fait){const x=note(n),b=r===6?[6,7,8,9].filter(i=>e.g[i]):[],bj=b.filter(i=>bon(Q[i],e.a[i])).length;$('note').textContent=x+' / '+r+(b.length?` + ${bj} bonus`:'');$('msg').textContent=T(x/r>=.9?`Jour ${n} maîtrisé.`:x/r>=.6?'Bonne base. Relis le corrigé des questions à revoir.':'Relis le cours, puis recommence.')}
 else $('msg').textContent='';
}
app.addEventListener('input',e=>{const m=/^q(\d)$/.exec(e.target.name||'');if(m&&J){etat(J).a[m[1]]=e.target.value;save()}});
app.addEventListener('submit',ev=>{ev.preventDefault();const Q=JOURS[J].q,e=etat(J),fait=note(J)!==null;
 if(!fait){const m=[...Array(req()).keys()].filter(i=>!e.g[i]&&vide(Q[i],e.a[i]));if(m.length){$('msg').textContent=T((m.length>1?'Il reste à répondre aux questions ':'Il reste à répondre à la question ')+m.map(i=>i+1).join(', ')+'.');return}}
 let nv=0;Q.forEach((q,i)=>{if(!e.g[i]&&!vide(q,e.a[i])){e.g[i]=1;nv++}});if(!nv){$('msg').textContent='Réponds d\u2019abord à au moins un bonus.';return}
 save();quiz(J);if(!fait&&!FAITS.has(J))valider(J);$('note').scrollIntoView({block:'center'})});
app.addEventListener('click',e=>{if(e.target.id==='refaire'){delete S.j[J];save();quiz(J);$('quiz').scrollIntoView()}});

/* Atelier Python : les lignes marquées « #@ consigne » deviennent des trous à compléter */
const trou=c=>c.split('\n').map(l=>{const m=l.match(/^(\s*)(.*?)\s*#@ (.*)$/);if(!m)return l;const p=m[2].match(/^(return |[\w, \[\]]+ [+]?= |if |while |for .* in )/);return m[1]+(p?p[1]:'')+'...'+(p&&/^(if|while|for)/.test(p[1])?':':'')+'  # À TOI : '+m[3]}).join('\n');
const plein=c=>c.split('\n').map(l=>l.replace(/\s*#@ .*$/,'')).join('\n');
const pyHtml=p=>T(`<p>${p.i}</p>`)+`<pre id="pyt" tabindex="0"></pre><div class="cmd" style="margin-bottom:14px"><button type="button" data-c="t">Copier le code</button><span id="copie" role="status" style="align-self:center"></span></div><p>${T('Colle-le dans Thonny, EduPython ou <a href="https://console.basthon.fr">console.basthon.fr</a>, remplace chaque <b>...</b> puis lance.')}${p.lib?T(' Installation : <b>pip install '+p.lib+'</b>.'):''}</p><p><b>${T('À observer :')}</b> ${T(p.o)}</p><details><summary style="font-size:19px">Voir une solution</summary><pre id="pys" tabindex="0"></pre></details>`;
function pyInit(p){const c=p.c.trim();$('pyt').innerHTML=trou(c).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/\.\.\.(:?\s+# À TOI.*)/g,'<mark>...</mark>$1');$('pys').textContent=plein(c);
 document.querySelector('[data-c]').addEventListener('click',()=>{const ok=()=>$('copie').textContent='Copié.',ko=()=>{const r=document.createRange();r.selectNodeContents($('pyt'));getSelection().removeAllRanges();getSelection().addRange(r);$('copie').textContent='Code sélectionné : copie-le avec Ctrl + C.'};try{navigator.clipboard.writeText(trou(c)).then(ok,ko)}catch(e){ko()}})}

function route(reste){cancelAnimationFrame(raf);A=null;const m=/^#jour-(\d+)$/.exec(location.hash);J=m&&JOURS[+m[1]]?+m[1]:0;J?jour(J):accueil();if(!reste){scrollTo(0,0);app.querySelector('h1').focus({preventScroll:true})}}
addEventListener('hashchange',()=>route());
/* Adresses venues du reste du site : maximum.html?j=12, suivi au besoin de #apprendre ou #exercice-3 */
const P=new URLSearchParams(location.search).get('j'),V=location.hash;
if(P&&+P>=1&&+P<=50)history.replaceState(null,'',location.pathname+'#jour-'+(+P));
niveau();route(true);
const X=/^#exercice-(\d+)$/.exec(V);if(P&&X)document.querySelectorAll('#qs fieldset')[X[1]-1]?.scrollIntoView();
synchroniser();
window.__py={trou,plein};
})();
