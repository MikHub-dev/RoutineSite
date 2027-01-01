/* Moteur de la routine « Créer une IA de zéro en 60 jours » (page ia.html).
   Les 60 jours sont dans ia/jours/m01.js à m12.js (un fichier par module) ; schémas SVG : ia/outils.js ; mini-GPT : ia/mini-gpt.js.
   Réponses aux questions et brouillons : gardés sur l'appareil, par code ZF. La réponse rédigée part vers /reponses/envoyer :
   le serveur marque le jour « fait » et la fait corriger par Claude d'après data/ia.json (voir outils/donnees-ia.mjs). */
(async()=>{
const session=await sessionValide();
if(!session){location.replace('index.html');return}
const ROUTINE='ia',CODE=normaliser(session.code),$=i=>document.getElementById(i),app=$('app'),cle=n=>'routinesite:ia:'+CODE+':'+n,mem={};
const etat=n=>{if(!mem[n]){let e={r:{},t:''};try{e=Object.assign(e,JSON.parse(localStorage.getItem(cle(n))||'null'))}catch(x){}mem[n]=e}return mem[n]};
const garder=n=>{try{localStorage.setItem(cle(n),JSON.stringify(mem[n]))}catch(e){}};
const note=n=>{const r=etat(n).r;return Object.keys(r).length===JOURS[n].q.length?JOURS[n].q.filter((q,i)=>r[i]===0).length:null};
const faits=()=>lireJours(ROUTINE,session.code),fait=n=>faits().includes(n);
let courant=0,minuterie=null;

function plan(){
 let s=1;while(s<60&&fait(s))s++;const k=faits().length;
 $('parties').innerHTML='';document.title='Créer une IA de zéro en 60 jours · RoutineSite';
 app.innerHTML=T(`<section><div class="in"><h1 tabindex="-1">Créer une IA de zéro en 60 jours</h1><p>Tu pars d’une IA qui compte des mots. Au jour 50, tu fais écrire un mini-GPT que tu as entraîné toi-même. Ensuite, tu découvres comment un modèle devient un assistant, puis un agent.</p><p>30 minutes par jour : une activité, un cours avec deux schémas, les mots du jour, cinq questions et une réponse à rédiger.</p><p class="doux">${k} jour${k>1?'s':''} terminé${k>1?'s':''} sur 60. Un jour est terminé quand tu as envoyé ta réponse rédigée.</p><a class="btn main" href="ia.html?j=${s}">${k?'Continuer au':'Commencer le'} jour ${s}</a></div></section><section class="alt"><div class="in mods">${MODULES.map((m,i)=>`<div><h2>${i+1}. ${m}</h2><ol>${[1,2,3,4,5].map(j=>{const n=i*5+j,x=note(n);return `<li><a href="ia.html?j=${n}"><b>${n}</b><span>${JOURS[n].t}</span><i>${fait(n)?'✓ ':''}${x===null?'':x+' / 5'}</i></a></li>`}).join('')}</ol></div>`).join('')}</div></section>`);
}

/* Activité : réglettes, texte, choix, étapes, classement ou montage libre */
function activite(a){
 const c=$('cmdes'),o=$('sortie');
 if(a.init)return a.init(c,o);
 if(a.k){let i=0;const go=()=>{o.innerHTML=T(a.k.slice(0,i).map(x=>`<div class="pas">${x}</div>`).join(''));$('suiv').disabled=i>=a.k.length;$('suiv').textContent=i>=a.k.length?'Terminé':i?'Étape suivante':'Première étape'};
  c.innerHTML='<div class="cmd"><button class="main" id="suiv">Première étape</button><button id="debut">Recommencer</button></div>';$('suiv').onclick=()=>{i++;go()};$('debut').onclick=()=>{i=0;go()};return go()}
 if(a.tri){o.innerHTML=T(a.it.map((x,i)=>`<div class="tri" data-i="${i}"><p>${x[0]}</p><div class="cmd">${a.tri.map((t,k)=>`<button data-k="${k}">${t}</button>`).join('')}</div><p class="doux" hidden></p></div>`).join(''));
  o.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.closest('.tri'),x=a.it[d.dataset.i];d.querySelectorAll('button').forEach((y,k)=>{y.disabled=true;if(k===x[1])y.className='bon';else if(y===b)y.className='non'});const p=d.lastElementChild;p.hidden=false;p.textContent=T(x[2])};return}
 let ch=a.ch?a.ch[2]||0:0;
 c.innerHTML=T((a.txt?`<label class="regl" for="atxt">${a.txt[1]}</label><textarea id="atxt"></textarea>`:'')+(a.ch?`<p class="regl">${a.ch[0]}</p><div class="cmd" id="choix" style="margin-bottom:14px">${a.ch[1].map((t,i)=>`<button data-i="${i}">${esc(t)}</button>`).join('')}</div>`:'')+(a.s||[]).map((s,i)=>`<label class="regl" for="s${i}">${s[0]} : <output id="o${i}"></output><input type="range" id="s${i}" min="${s[1]}" max="${s[2]}" step="${s[3]}"></label>`).join(''));
 (a.s||[]).forEach((s,i)=>$('s'+i).value=s[4]);if(a.txt)$('atxt').value=a.txt[0];
 const go=()=>{const v=(a.s||[]).map((s,i)=>+$('s'+i).value);v.forEach((x,i)=>$('o'+i).textContent=F(x,4)+(a.s[i][5]||''));if(a.ch)document.querySelectorAll('#choix button').forEach((b,i)=>b.setAttribute('aria-pressed',i===ch));o.innerHTML=T(a.f(v,a.txt?$('atxt').value:'',ch))};
 c.oninput=go;if(a.ch)$('choix').onclick=e=>{const b=e.target.closest('button');if(b){ch=+b.dataset.i;go()}};go();
}

/* Lexique : moins de 10 mots = définitions affichées ; 10 mots ou plus = barre de recherche */
const SEUIL=10,plat=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’']/g,"'").replace(/[\u00a0\u202f]/g,' ');
function surligne(s,w){if(!w.length)return esc(s);const c=[...s.normalize('NFC')],p=c.map(x=>plat(x)||x),on=c.map(()=>false),j=p.join('');
 if(j.length===c.length)w.forEach(x=>{let i=-1;while((i=j.indexOf(x,i+1))>=0)for(let k=0;k<x.length;k++)on[i+k]=true});
 return c.map((x,i)=>(on[i]&&!on[i-1]?'<mark>':'')+esc(x)+(on[i]&&!on[i+1]?'</mark>':'')).join('')}
/* le 5e jour de chaque module reprend tous les mots du module */
const motsDuJour=n=>{const l=[];for(let k=n%5?n:n-4;k<=n;k++)JOURS[k].m.forEach(x=>{if(!l.some(y=>plat(y[0])===plat(x[0])))l.push(x.map(T))});return l};
function lexique(n){
 const mots=motsDuJour(n),fiches=(l,w=[])=>$('defs').innerHTML=l.map(([m,d])=>`<div><dt>${surligne(m,w)}</dt><dd>${surligne(d,w)}</dd></div>`).join('');
 if(mots.length<SEUIL)return fiches(mots);
 $('cherche').hidden=false;$('puces').innerHTML=mots.map(x=>`<button>${esc(x[0])}</button>`).join('');
 const go=()=>{const w=plat($('q').value).trim().split(/\s+/).filter(Boolean);$('puces').hidden=w.length>0;
  if(!w.length){$('etat').textContent=mots.length+' mots aujourd’hui. Tape quelques lettres ou choisis un mot.';return fiches([])}
  const r=mots.filter(x=>w.every(y=>plat(x[0]+' '+x[1]).includes(y))).sort((a,b)=>plat(b[0]).includes(w[0])-plat(a[0]).includes(w[0]));
  $('etat').textContent=r.length?r.length+(r.length>1?' résultats':' résultat'):'Aucun mot du jour ne correspond. Essaie moins de lettres.';fiches(r,w)};
 $('q').oninput=go;$('puces').onclick=e=>{const b=e.target.closest('button');if(b){$('q').value=b.textContent;go();$('q').focus()}};go();
}

/* Python dans la page (Pyodide), avec repli : copier le code */
let py=null;
const chargerPy=()=>py||(py=new Promise((ok,non)=>{const U='https://cdn.jsdelivr.net/pyodide/v0.26.4/full/',s=document.createElement('script');s.src=U+'pyodide.js';s.onload=()=>loadPyodide({indexURL:U}).then(ok,non);s.onerror=non;document.head.append(s)}).catch(e=>{py=null;throw e}));
function python(d){
 $('code').value=d.py[1];$('code').rows=Math.min(26,d.py[1].split('\n').length+1);
 $('exec').onclick=async()=>{const o=$('pyout'),b=$('exec');b.disabled=true;o.textContent='Chargement de Python (quelques secondes la première fois)…';
  try{const p=await chargerPy();let t='';p.setStdout({batched:x=>t+=x+'\n'});try{p.runPython($('code').value,{globals:p.toPy({__name__:'__main__'})});o.textContent=t||'Aucun affichage : ajoute un print.'}catch(e){o.textContent=t+'Erreur : '+String(e.message).trim().split('\n').pop()}}
  catch(e){o.textContent='Python n’a pas pu se charger ici. Copie le code et lance-le dans ton éditeur Python habituel.'}b.disabled=false};
 $('remet').onclick=()=>{$('code').value=d.py[1]};
 $('copier').onclick=()=>navigator.clipboard.writeText($('code').value).then(()=>$('copier').textContent='Copié',()=>{$('code').select()});
}

function questions(n){
 const d=JOURS[n],S=etat(n);
 const ordre=i=>ordreChoix(n,i);
 $('quiz').innerHTML=T(d.q.map((q,i)=>`<div class="q" data-i="${i}"><p>${i+1}. ${q[0]}</p>${ordre(i).map(k=>`<button data-k="${k}">${q[1][k]}</button>`).join('')}<p class="exp" hidden></p></div>`).join(''));
 const cor=i=>{const k=S.r[i];if(k===undefined)return;const b=document.querySelector(`.q[data-i="${i}"]`);b.querySelectorAll('button').forEach(x=>{x.disabled=true;const j=+x.dataset.k;if(j===0)x.className='bon';else if(j===k)x.className='non'});const e=b.querySelector('.exp');e.hidden=false;e.innerHTML=T((k===0?'Exact. ':'Pas tout à fait. ')+d.q[i][2])};
 const sc=()=>{const x=note(n);$('score').textContent=x===null?'':`Ton score : ${x} / 5`};
 $('quiz').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const i=+b.closest('.q').dataset.i;S.r[i]=+b.dataset.k;garder(n);cor(i);sc()};
 d.q.forEach((q,i)=>cor(i));sc();
 const R=$('rep'),b=$('envoi'),dire=(t,c='doux')=>{$('info').textContent=t;$('info').className=c};
 const mots=()=>{const k=(R.value.match(/[\p{L}\p{N}]+/gu)||[]).length;b.disabled=k<15;$('compte').textContent=k+(k>1?' mots':' mot')+(k<15?', il en faut au moins 15 pour envoyer':'')};
 R.value=S.t;R.oninput=()=>{S.t=R.value;garder(n);mots()};mots();
 if(fait(n))dire('✓ Jour terminé : ta réponse a été envoyée. Tu peux en envoyer une nouvelle version.','fait-jour');
 b.onclick=async()=>{const texte=R.value.trim(),x=note(n);
  /* Le même identifiant est réutilisé si l'envoi précédent n'a pas eu de réponse : le serveur ne le corrige qu'une fois. */
  if(!/^\d{10,14}$/.test(S.envoi||'')){S.envoi=String(Date.now());garder(n)}
  b.disabled=true;dire('Envoi en cours…');
  try{const v=await appelerSuivi('/reponses/envoyer',{classe:session.classe,code:session.code,routine:ROUTINE,jour:n,envoi:S.envoi,reponses:[texte],quiz:x===null?undefined:x+'/'+d.q.length},20000);
   S.envoi='';garder(n);ajouterJour(ROUTINE,session.code,n);if(courant!==n)return;b.disabled=false;
   dire(v.envoi&&v.envoi.statut==='en_cours'?'✓ Réponse envoyée, jour terminé. Ta correction arrive dans quelques minutes, juste en dessous.':'✓ Réponse enregistrée, jour terminé. Ton enseignant la corrigera.','fait-jour');corrections(n);
  }catch(e){if(e.statut&&e.statut<500&&e.statut!==404){S.envoi='';garder(n)}if(courant!==n)return;b.disabled=false;dire(e.statut&&e.statut<500&&e.statut!==404?e.message:'Le serveur ne répond pas. Ta réponse est gardée sur cet appareil : réessaie dans un moment.','err')}};
 corrections(n);
}
/* Le corrigé ne s'ouvre qu'une fois la correction reçue (ou si elle n'est pas disponible). */
async function corrections(n,debut=Date.now()){let l;try{l=(await appelerSuivi('/reponses/etat',{classe:session.classe,code:session.code,routine:ROUTINE,jour:n})).envois}catch(e){return}
 if(courant!==n||!l||!l.length)return;
 $('corr').innerHTML=`<h2 style="margin-top:30px">${l.length>1?'Mes corrections':'Ma correction'}</h2>`+l.slice().reverse().map(correctionHtml).join('');
 if(l.some(e=>e.statut!=='en_cours'))$('corrige').hidden=false;
 clearTimeout(minuterie);if(l.some(e=>e.statut==='en_cours')&&Date.now()-debut<18e5)minuterie=setTimeout(()=>corrections(n,debut),20000)}
function correctionHtml(e){const d=new Date(e.date).toLocaleString('fr-FR',{dateStyle:'short',timeStyle:'short'}),V={juste:'réussi',partiel:'en partie',faux:'à revoir',vide:'absent'},c=e.correction,nb=x=>String(Math.round(Number(x)*10)/10).replace('.',',');
 const corps=e.statut==='corrige'&&c?`<p class="grand">${nb(c.justes)} critère${c.justes>1?'s':''} réussi${c.justes>1?'s':''} sur ${nb(c.total)}</p>${(c.questions||[]).length?`<ul>${c.questions.map(q=>`<li class="${esc(q.verdict)}">${q.question?'Critère '+esc(q.question):'Réponse'} : ${esc(V[q.verdict]||q.verdict)}${q.commentaire?' · '+esc(q.commentaire):''}</li>`).join('')}</ul>`:''}<pre>${esc(c.texte)}</pre><small>${e.valide?'Correction relue par ton enseignant.':'Correction rédigée par Claude (IA) d’après le corrigé du jour ; ton enseignant peut la relire et la modifier.'}</small>`
  :`<p>${e.statut==='en_cours'?'Correction en cours. Elle arrive en général en 2 à 5 minutes ; tu peux aussi revenir plus tard.':e.statut==='en_retard'?'La correction prend plus de temps que prévu. Reviens plus tard ; sinon ton enseignant la fera.':'La correction automatique n’a pas abouti. Ton enseignant a ta réponse et s’en occupera.'}</p>`;
 return `<div class="essai"><h3>Essai ${esc(e.essai||'')}<small>envoyé le ${esc(d)}</small></h3>${corps}<details><summary>Revoir ma réponse</summary><pre>${esc((e.reponses||[])[0]||'')}</pre></details></div>`}

function jour(n){
 const d=JOURS[n],a=d.a,m=Math.ceil(n/5);document.title=`Jour ${n} : ${d.t.replace(/<[^>]*>/g,'')} · RoutineSite`;
 $('parties').innerHTML=[['manipuler','Manipuler'],['comprendre','Comprendre'],['mots','Les mots du jour'],['exercer','S’exercer'],['retenir','Retenir']].map(([i,t])=>`<a href="ia.html?j=${n}" data-vers="${i}">${t}</a>`).join('');
 app.innerHTML=T(`<section id="manipuler"><div class="in"><p class="doux">Jour ${n} sur 60 · Module ${m} : ${MODULES[m-1]} · 30 minutes</p><h1 tabindex="-1">${d.t}</h1>${d.i}
 <div class="labo${a.un?' un':''}"><div>${a.g||''}<h3>${a.h}</h3><p>${a.c}</p><div id="cmdes"></div></div><div id="sortie" aria-live="polite"></div></div></div></section>
 <section id="comprendre" class="alt"><div class="in"><h2>${d.h||'Comprendre'}</h2><div class="deux">${d.p.map(p=>`<div><h3>${p[0]}</h3>${p[1]}</div>`).join('')}${(d.x||[]).map(p=>`<div><h3>${p[0]}</h3>${p[1]}</div>`).join('')}</div></div></section>
 ${d.py?`<section id="python"><div class="in"><h2>${d.py[0]}</h2><p>${d.py[2]}</p><textarea class="code" id="code" aria-label="Code Python" spellcheck="false" autocapitalize="off"></textarea><div class="cmd" style="margin-bottom:12px"><button class="main" id="exec">Exécuter</button><button id="remet">Remettre le code d’origine</button><button id="copier">Copier</button></div><pre id="pyout" aria-live="polite">Le résultat s’affichera ici.</pre></div></section>`:''}
 <section id="mots"><div class="in"><h2>${n%5?'Les mots du jour':'Les mots du module'}</h2><div id="cherche" hidden><label for="q">Chercher un mot ou une idée</label><input id="q" type="search" autocomplete="off" spellcheck="false"><p class="doux" id="etat" aria-live="polite"></p><div class="cmd" id="puces"></div></div><dl id="defs"></dl></div></section>
 <section id="exercer" class="alt"><div class="in"><h2>Cinq questions</h2><div id="quiz"></div><p id="score" aria-live="polite"></p><h2 style="margin-top:30px">À rédiger</h2><p><label for="rep">${d.e[0]}</label></p><p class="doux">Ta réponse est jugée sur ${CRITERES.length} critères : ${CRITERES.map((c,i)=>(i+1)+'. '+c).join(' ')}</p><textarea id="rep" maxlength="3000"></textarea><p class="doux" id="compte"></p><button class="main" id="envoi">Envoyer ma réponse</button><p class="doux" id="info" role="status" style="margin-top:10px">Le corrigé s’affichera quand tu auras reçu ta correction.</p><div id="corr"></div><div id="corrige" hidden><h3>Corrigé</h3>${d.e[1]}</div></div></section>
 <section id="retenir"><div class="in"><h2>À retenir</h2><ul>${d.p.map(p=>`<li>${p[2]}</li>`).join('')}${d.r?`<li>${d.r}</li>`:''}</ul><p>Pour aller plus loin : <a href="https://mikhub-dev.github.io/IASite/#${d.l||'parcours'}">${d.lt||'le parcours en 15 étapes'} sur IASite</a>.</p><div class="pied">${n>1?`<a class="btn" href="ia.html?j=${n-1}">Jour ${n-1}</a>`:'<span></span>'}${n<60?`<a class="btn main" href="ia.html?j=${n+1}">Jour ${n+1}</a>`:'<a class="btn main" href="ia.html">Voir les 60 jours</a>'}</div></div></section>`);
 activite(a);if(d.py)python(d);lexique(n);questions(n);
}
$('parties').onclick=e=>{const b=e.target.closest('[data-vers]');if(b){e.preventDefault();$(b.dataset.vers).scrollIntoView()}};
/* Adresse ia.html?j=12, suivie au besoin de #apprendre ou #exercice-1 (recherche) ; sans jour : le plan. */
function route(){const n=+new URLSearchParams(location.search).get('j')||0;clearTimeout(minuterie);window.STOP=(window.STOP||0)+1;courant=JOURS[n]?n:0;if(courant)jour(n);else plan();
 const v={'#apprendre':'comprendre','#quiz':'exercer','#exercice-1':'rep'}[location.hash];scrollTo(0,0);if(v&&courant)$(v).scrollIntoView()}
/* Passer d'un jour à l'autre sans recharger la page : le mini-GPT entraîné au jour 45 reste disponible au jour 50. */
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="ia.html"]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.button)return;e.preventDefault();history.pushState(null,'',a.getAttribute('href'));route();app.querySelector('h1')?.focus({preventScroll:true})});
addEventListener('popstate',route);route();
synchroniserJours(session).then(ok=>{if(ok&&!courant)plan()});
})();
