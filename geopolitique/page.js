/* Moteur de la routine « Géopolitique en 50 jours » (page geopolitique.html).
   Jour 1 : dans geopolitique.html ; jours 2 à 50 : jours/*.js ; plan et quiz du jour 1 : contenu.js ; cartes SVG : cartes.js et cartes/fonds.js.
   Brouillons, étapes cochées et score du quiz : gardés sur l'appareil, par code ZF. La réponse écrite part vers /reponses/envoyer :
   le serveur marque le jour « fait » et la fait corriger par Claude d'après data/geopolitique.json (voir outils/donnees-geopolitique.mjs). */
(async function(){"use strict";
const session=await sessionValide();
if(!session){location.replace("index.html");return;}
const ROUTINE="geopolitique",CLE=k=>"routinesite:geopolitique:"+normaliser(session.code)+":"+k,FAITS=()=>lireJours(ROUTINE,session.code);
const $=i=>document.getElementById(i),C=window.CARTES,main=document.querySelector("main"),nav=$("nav"),J=window.JOURS||{};
const PREMIER=main.innerHTML,lit=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:v;}catch(e){return d;}},ecrit=(k,v)=>{try{localStorage.setItem(k,v);}catch(e){}};
// Bloc commun : placer, quiz, question rédigée
const commun=(n,D)=>`<section data-t="${D.noms&&D.noms[2]||"3. Place"}" data-min="${D.min[2]}" hidden><h1>${D.place.h}</h1><p class="texte">${D.place.p}</p><div class="fig"><p class="leg" id="l-c" style="min-height:0;margin:0 2px 12px;font-size:18px"></p><div id="l-carte"></div><p class="leg" id="l-b" aria-live="polite"></p></div><button class="btn sec" id="l-re">Recommencer</button></section>
<section data-t="4. Quiz" data-min="${D.min[3]}" hidden><h1>Dix questions</h1><p class="texte">Une seule bonne réponse. L'explication s'affiche dès que tu réponds.</p><div id="quiz"></div><p class="score" id="q-s" aria-live="polite"></p></section>
<section data-t="5. Écris" data-min="${D.min[4]}" hidden><h1>${D.ecrire.h}</h1><p class="texte" style="font-size:19px"><b>${D.ecrire.q}</b> ${D.ecrire.c}</p><textarea id="r" maxlength="3000" aria-label="Ta réponse" placeholder="${D.ecrire.ph}"></textarea><p><small id="r-n">0 mot</small></p><h3>Vérifie avant d'envoyer</h3><ul class="crit">${D.ecrire.crit.map(x=>`<li><label><input type="checkbox"> ${x}</label></li>`).join("")}</ul><div id="r-env"></div><div class="modele" id="r-m" hidden><h3 style="margin-top:0">Une réponse possible</h3><p>${D.ecrire.modele}</p><small>Ce n'est qu'une réponse possible&nbsp;: la tienne peut être organisée autrement.</small></div></section>`;
const PLANH='<section data-t="Plan des 50 jours" hidden><h1>Le plan des 50 jours</h1><p class="texte">Dix modules de cinq jours. Chaque jour a sa carte et finit par un quiz de dix questions&nbsp;; le cinquième jour est un bilan. Les liens avec le programme de spécialité HGGSP sont indiqués pour chaque module.</p><div id="plan"></div></section>';
// Mise en forme des jours écrits en données
const brasse=(n,i,l)=>{let k=(n*7919+i*104729)%2147483647;const a=l.map((x,j)=>[x,j]);for(let j=a.length-1;j>0;j--){k=k*48271%2147483647;const m=k%(j+1);[a[j],a[m]]=[a[m],a[j]];}return a;};
const typo=x=>typeof x==="string"?x.replace(/ ([;:?!»%])/g,"\u00a0$1").replace(/« /g,"«\u00a0").replace(/(\d) (?=\d{3}\b)/g,"$1\u00a0"):Array.isArray(x)?x.map(typo):x&&typeof x==="object"?Object.fromEntries(Object.entries(x).map(([k,v])=>[k,typo(v)])):x;
Object.keys(J).forEach(n=>{if(+n>10)J[n]=typo(J[n]);const D=J[n];n=+n;D.min=D.min||[8,11,2,5,4];
 D.quiz=D.quiz.map((q,i)=>{if(Array.isArray(q[1]))return q;const a=brasse(n,i,[q[1],q[2],q[3]]);return [q[0],a.map(x=>x[0]),a.findIndex(x=>x[1]===0),q[4]];});
 if(typeof D.ecrire.crit==="string")D.ecrire.crit=D.ecrire.crit.split("|");
 const P=D.place;if(!P.jeu){const l=P.pts.map((q,i)=>({id:"p"+i,n:q[0],c:q[1],p:[q[2],q[3]],t:q[4],bas:q[5]}));P.cibles=P.c.split(",").map(i=>"p"+i.trim());P.jeu={pts:l,fond:P.fond,o:P.o,cadre:P.cadre,pole:P.pole,c0:P.c0};}});
function figures(D,sec){Object.keys(D.atlas||{}).forEach(k=>{const e=sec.querySelector("#"+k);if(e)C.atlas(e,D.atlas[k].v||D.atlas[k],D.atlas[k]);});Object.keys(D.barres||{}).forEach(k=>{const e=sec.querySelector("#"+k);if(e){e.className="fig";const b=document.createElement("div"),B=D.barres[k];C.barres(b,B.l,B.max);e.append(b);if(B.n){const p=document.createElement("p");p.className="note";p.innerHTML=B.n;e.append(p);}}});Object.keys(D.tris||{}).forEach(k=>{const e=sec.querySelector("#"+k);if(e){const b=document.createElement("div"),p=document.createElement("p");p.className="leg";e.append(b,p);C.tri(b,D.tris[k].c,D.tris[k].i,p);}});Object.keys(D.courbes||{}).forEach(k=>{const e=sec.querySelector("#"+k);if(e){e.className="fig";const b=document.createElement("div");e.append(b);C.courbe(b,D.courbes[k]);if(D.courbes[k].n){const p=document.createElement("p");p.className="note";p.innerHTML=D.courbes[k].n;e.append(p);}}});}
let jour=0,minuterie=null,attente=0;
function charge(n,etape){
 clearTimeout(minuterie);attente=0;jour=n;history.replaceState(null,"","?j="+n);document.title="Jour "+n+" · Géopolitique en 50 jours · RoutineSite";const D=J[n];
 main.innerHTML=n===1?PREMIER:`<section data-t="${D.noms&&D.noms[0]||"1. La carte"}" data-min="${D.min[0]}">${D.s0}</section><section data-t="2. Comprendre" data-min="${D.min[1]}" hidden>${D.s1}</section>${commun(n,D)}${PLANH}<section data-t="Sources" hidden><h1>Sources</h1><ul class="texte">${D.sources}<li>Fonds de carte&nbsp;: <a href="https://www.naturalearthdata.com/">Natural Earth</a>, domaine public. Cartes dessinées pour cette routine.</li></ul></section>`;
 main.querySelectorAll(".n").forEach(p=>p.textContent=C.NOTE);
 entete();
 const sec=[...main.querySelectorAll("section")],vu={};nav.textContent="";
 const cleQ=CLE("j"+n+":quiz"),cleF=CLE("j"+n+":etapes"),faits=new Set(lit(cleF,"").split(",").filter(Boolean));
 const fait=i=>{faits.add(String(i));ecrit(cleF,[...faits].join(","));nav.children[i].classList.add("fait");};
 function va(i,haut){sec.forEach((s,k)=>s.hidden=k!==i);[...nav.children].forEach((b,k)=>b.setAttribute("aria-current",k===i));nav.scrollLeft=Math.max(0,nav.children[i].offsetLeft-nav.clientWidth/2+nav.children[i].offsetWidth/2);if(haut!==false)scrollTo(0,0);init(i);}
 const suites=["Continuer : comprendre","Continuer : placer","Continuer : le quiz","Continuer : écrire"];
 sec.forEach((s,i)=>{const b=document.createElement("button");b.type="button";b.textContent=s.dataset.t+(s.dataset.min?" · "+s.dataset.min+" min":"");b.onclick=()=>va(i);if(faits.has(String(i)))b.classList.add("fait");nav.append(b);
  if(i<5){const d=document.createElement("div");d.className="suite";const e=document.createElement("button");e.className=i<4?"btn":"btn sec";if(i<4){e.textContent=suites[i];e.onclick=()=>{if(i<2)fait(i);va(i+1);};d.append(e);}else if(J[n+1]){e.textContent="Passer au jour "+(n+1);e.onclick=()=>charge(n+1);d.append(e);}s.append(d);}});
 function init(i){if(vu[i])return;vu[i]=1;
  if(n===1&&i===0){const suivre=C.mers({carte:$("f-carte"),barres:$("f-barres"),texte:$("f-txt"),titre:$("f-titre"),intro:$("f-intro"),note:$("f-note"),choix:$("f-choix")});C.vues($("v-carte"),$("v-choix"),$("v-txt"),$("v-mode"),$("v-comp"),suivre);$("t-anim").onclick=C.taille($("t-carte"),$("t-choix"),$("t-lat"),$("t-txt"));}
  if(n===1&&i===1){C.ressources($("r-carte"),$("r-choix"),$("r-txt"),$("r-barres"),$("r-note"));$("p-anim").onclick=C.passages($("p-carte"),$("p-t"),$("p-txt"),$("p-o"));C.echelles($("e-carte"),$("e-choix"),$("e-txt"));}
  if(n>1&&i<2){figures(D,sec[i]);if(D['i'+i])D['i'+i]($,C);}
  if(i===2){const P=n===1?{cibles:["bab","malacca","ormuz","panama","suez"]}:D.place,l=()=>{$("l-b").textContent="";C.placer($("l-carte"),$("l-c"),$("l-b"),P.cibles,()=>fait(2),P.jeu);};$("l-re").onclick=l;l();}
  if(i===3){let ok=0,k=0;$("quiz").textContent="";$("q-s").textContent=lit(cleQ,"")?"Dernier score : "+lit(cleQ,"").replace("/"," / "):"";let re=$("q-re");if(!re){re=document.createElement("button");re.id="q-re";re.type="button";re.className="btn sec";re.textContent="Refaire le quiz";re.onclick=()=>{vu[3]=0;va(3);};$("q-s").after(re);}re.hidden=true;const Q=n===1?window.QUIZ:D.quiz;Q.forEach(([q,r,b,x],z)=>{const d=document.createElement("div");d.className="q";const p=document.createElement("p");p.textContent=(z+1)+". "+q;d.append(p);const bs=r.map((t,j)=>{const e=document.createElement("button");e.type="button";e.textContent=t;e.onclick=()=>{bs.forEach((y,m)=>{y.disabled=true;if(m===b)y.classList.add("bon");});if(j!==b)e.classList.add("non");else ok++;k++;const s=document.createElement("p");s.className="exp";s.innerHTML=(j===b?'<span class="vert">Exact.</span> ':'<span class="rouge">Pas tout à fait.</span> ')+x;d.append(s);if(k===Q.length){$("q-s").textContent="Ton score : "+ok+" / "+Q.length;ecrit(cleQ,ok+"/"+Q.length);$("q-re").hidden=false;fait(3);}};d.append(e);return e;});$("quiz").append(d);});}
  if(sec[i].dataset.t.startsWith("Plan")){window.PLAN.forEach(([t,h,j],m)=>{const d=document.createElement("div");d.className="mod";d.innerHTML=`<div><h3>${m+1}. ${t}</h3><small>${h}</small></div><ol>${j.map((x,k)=>{const [a,c]=x.split("|"),y=m*5+k+1;return `<li><b>${y}</b><span>${y===1||J[y]?`<button type="button" data-j="${y}">${a}</button>`:a}<small>Carte : ${c}</small></span></li>`;}).join("")}</ol>`;$("plan").append(d);});$("plan").querySelectorAll("[data-j]").forEach(b=>b.onclick=()=>charge(+b.dataset.j));}
 }
 const r=$("r"),cle=CLE("j"+n+":reponse");r.maxLength=3000;$("r-env").innerHTML=`<div class="envoi"><button class="btn" type="button" id="r-v" disabled>Envoyer ma réponse</button><small id="r-a">Écris au moins 60 mots pour l'envoyer.</small></div><p id="r-etat" class="leg" role="status" style="min-height:0;margin-top:12px"></p><div id="r-corr"></div>`;r.value=lit(cle,"");
 const mots=()=>{const k=(r.value.match(/[\p{L}\p{N}]+/gu)||[]).length;$("r-n").textContent=k+(k>1?" mots":" mot");$("r-v").disabled=k<60;$("r-a").hidden=k>=60;ecrit(cle,r.value);};r.oninput=mots;mots();
 const etat=(t,c)=>{$("r-etat").textContent=t;$("r-etat").className=c||"";};
 if(FAITS().includes(n))etat("✓ Jour terminé : ta réponse a été envoyée. Tu peux en envoyer une nouvelle version.","fait-jour");
 // Le même identifiant est réutilisé si l'envoi précédent n'a pas eu de réponse : le serveur ne le corrige qu'une fois.
 const cleE=CLE("j"+n+":envoi");
 $("r-v").onclick=async()=>{const texte=r.value.trim(),b=$("r-v");let envoi=lit(cleE,"");if(!/^\d{10,14}$/.test(envoi)){envoi=String(Date.now());ecrit(cleE,envoi);}
  b.disabled=true;etat("Envoi en cours…");
  try{const x=await appelerSuivi("/reponses/envoyer",{classe:session.classe,code:session.code,routine:ROUTINE,jour:n,envoi,reponses:[texte],quiz:lit(cleQ,"")||undefined},20000);
   ecrit(cleE,"");ajouterJour(ROUTINE,session.code,n);if(jour!==n){entete();return;}fait(4);entete();b.disabled=false;
   etat(x.envoi&&x.envoi.statut==="en_cours"?"✓ Réponse envoyée, jour terminé. Ta correction arrive dans quelques minutes, juste en dessous.":"✓ Réponse enregistrée, jour terminé. Ton enseignant la corrigera.","fait-jour");corrections();
  }catch(e){if(jour!==n)return;b.disabled=false;if(e.statut&&e.statut<500&&e.statut!==404){ecrit(cleE,"");etat(e.message,"err");}else etat("Le serveur ne répond pas. Ta réponse est gardée sur cet appareil : réessaie dans un moment.","err");}};
 async function corrections(){let l;try{l=(await appelerSuivi("/reponses/etat",{classe:session.classe,code:session.code,routine:ROUTINE,jour:n})).envois;}catch(e){return;}
  if(jour!==n||!l||!l.length)return;
  $("r-corr").innerHTML=`<h2>${l.length>1?"Mes corrections":"Ma correction"}</h2>`+l.slice().reverse().map(correctionHtml).join("");
  // La réponse possible ne s'ouvre qu'une fois la correction reçue (ou si elle n'est pas disponible).
  if(l.some(e=>e.statut!=="en_cours"))$("r-m").hidden=false;
  clearTimeout(minuterie);if(l.some(e=>e.statut==="en_cours")){attente=attente||Date.now();if(Date.now()-attente<18e5)minuterie=setTimeout(corrections,20000);}}
 corrections();
 va(etape||0);
}
const ds=[1,...Object.keys(J).map(Number)].sort((a,b)=>a-b),z=$("jours");
function entete(m){if(m==null)m=Math.ceil(jour/5);z.textContent="";const max=Math.ceil(ds[ds.length-1]/5),fl=(t,d,l)=>{const b=document.createElement("button");b.type="button";b.className="nav2";b.textContent=t;b.setAttribute("aria-label",l);b.disabled=m+d<1||m+d>max;b.onclick=()=>entete(m+d);z.append(b);};
 fl("‹",-1,"Module précédent");const s=document.createElement("span");s.textContent="Module "+m;z.append(s);ds.filter(n=>Math.ceil(n/5)===m).forEach(n=>{const b=document.createElement("button");b.type="button";b.textContent=n;b.setAttribute("aria-label","Jour "+n);b.setAttribute("aria-current",n===jour);b.classList.toggle("fini",FAITS().includes(n));b.onclick=()=>charge(n);z.append(b);});fl("›",1,"Module suivant");}
window.GEO_ROUTINE={cle:CLE,faits:FAITS,aller:n=>charge(n)};
function correctionHtml(e){const d=new Date(e.date).toLocaleString("fr-FR",{dateStyle:"short",timeStyle:"short"}),V={juste:"réussi",partiel:"en partie",faux:"à revoir",vide:"absent"},c=e.correction,nb=x=>String(Math.round(Number(x)*10)/10).replace(".",",");
 const corps=e.statut==="corrige"&&c?`<p class="score">${nb(c.justes)} critère${c.justes>1?"s":""} réussi${c.justes>1?"s":""} sur ${c.total}</p>${(c.questions||[]).length?`<ul>${c.questions.map(q=>`<li class="${esc(q.verdict)}">${q.question?"Critère "+esc(q.question):"Réponse"} : ${esc(V[q.verdict]||q.verdict)}${q.commentaire?" · "+esc(q.commentaire):""}</li>`).join("")}</ul>`:""}<pre>${esc(c.texte)}</pre><small>${e.valide?"Correction relue par ton enseignant.":"Correction rédigée par Claude (IA) d'après le corrigé du jour ; ton enseignant peut la relire et la modifier."}</small>`
  :`<p>${e.statut==="en_cours"?"Correction en cours. Elle arrive en général en 2 à 5 minutes ; tu peux aussi revenir plus tard.":e.statut==="en_retard"?"La correction prend plus de temps que prévu. Reviens plus tard ; sinon ton enseignant la fera.":"La correction automatique n'a pas abouti. Ton enseignant a ta réponse et s'en occupera."}</p>`;
 return `<div class="essai"><h3>Essai ${e.essai||""}<small>envoyé le ${esc(d)}</small></h3>${corps}<details><summary>Revoir ma réponse</summary><pre>${esc((e.reponses||[])[0]||"")}</pre></details></div>`;}
// Adresse geopolitique.html?j=12, suivie au besoin de #apprendre, #quiz ou #exercice-1 (recherche) ; sans jour : le premier jour pas encore fait.
const dem=+new URLSearchParams(location.search).get("j"),suivant=ds.find(n=>!FAITS().includes(n))||1;
main.hidden=false;charge(ds.includes(dem)?dem:suivant,{"#apprendre":1,"#quiz":3,"#exercice-1":4}[location.hash]);
synchroniserJours(session).then(ok=>{if(ok)entete();});
})();
