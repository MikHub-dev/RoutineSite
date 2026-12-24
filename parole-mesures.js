// Mesures de voix et de texte de la routine « Fluidité verbale », sans accès à la page (testables avec Node).
// Partagées par parole.html (élève) et espace-enseignant.html (bouton « Remesurer à partir de l'enregistrement »).
function normaliserTexte(s){return (s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9'\s-]/g,' ').replace(/\s+/g,' ').trim();}

function detectPitch(buf, sr){
  const n=buf.length, minLag=Math.floor(sr/400), maxLag=Math.min(Math.floor(sr/70), n-2);
  let mean=0; for(let i=0;i<n;i++) mean+=buf[i]; mean/=n;
  let e0=0; for(let i=0;i<n;i++){const v=buf[i]-mean; e0+=v*v;}
  if(e0<1e-5) return null;
  const corr=new Float32Array(maxLag+2);
  let max=0;
  for(let lag=minLag; lag<=maxLag; lag++){
    let s=0; for(let i=0;i<n-lag;i++) s+=(buf[i]-mean)*(buf[i+lag]-mean);
    const c=(s/e0)*(n/(n-lag));
    corr[lag]=c; if(c>max) max=c;
  }
  if(max<0.45) return null;
  const thr=max*0.9; let best=-1;
  for(let lag=minLag+1; lag<maxLag; lag++){
    if(corr[lag]>=thr && corr[lag]>=corr[lag-1] && corr[lag]>=corr[lag+1]){best=lag;break;}
  }
  if(best<0) return null;
  const a=corr[best-1], b=corr[best], c=corr[best+1], d=(a-2*b+c);
  const shift = d!==0 ? 0.5*(a-c)/d : 0;
  return sr/(best+shift);
}

function mediane(arr){ if(!arr.length) return 0; const s=[...arr].sort((x,y)=>x-y), m=s.length>>1; return s.length%2? s[m] : (s[m-1]+s[m])/2; }
function ecartType(arr){ if(arr.length<2) return 0; const m=arr.reduce((a,b)=>a+b,0)/arr.length; return Math.sqrt(arr.reduce((a,b)=>a+(b-m)*(b-m),0)/arr.length); }
function moyenne(arr){ return arr.length? arr.reduce((a,b)=>a+b,0)/arr.length : 0; }

// frames: [{t, rms, f0}] toutes les ~50 ms ; seuil : niveau RMS au-dessus duquel on considère que l'on parle
function analyserAudio(frames, duree, seuil, opts){
  const dt = opts&&opts.dt || 0.05, minPause = opts&&opts.minPause || 0.7, blanc = opts&&opts.blanc || 2.0;
  const n=frames.length;
  let voiced = frames.map(f=>f.rms>seuil);
  // supprime les petits parasites (< 3 trames = 150 ms)
  let i=0;
  while(i<n){
    if(voiced[i]){ let j=i; while(j<n && voiced[j]) j++; if(j-i<3) for(let k=i;k<j;k++) voiced[k]=false; i=j; } else i++;
  }
  const first = voiced.indexOf(true);
  const last = voiced.lastIndexOf(true);
  const res = {aParle: first>=0, delaiInitial:0, silenceFinal:0, pauses:[], nbPauses:0, nbBlancs:0, plusLongue:0, totalPauses:0, tempsActif:0,
               hauteur:{mediane:0, ecartSt:0, etendueSt:0, n:0}, volume:{moyDb:0, ecartDb:0, tendanceDb:0}, voiced};
  if(first<0){ res.delaiInitial=duree; res.silenceFinal=0; return res; }
  res.delaiInitial = frames[first].t;
  res.silenceFinal = Math.max(0, duree - (frames[last].t + dt));
  i=first;
  while(i<=last){
    if(!voiced[i]){ let j=i; while(j<=last && !voiced[j]) j++; const len=frames[j].t-frames[i].t;   // temps réel : les trames du navigateur sont espacées d'un peu plus de 50 ms
     
      if(len>=minPause){ res.pauses.push({debut:frames[i].t, duree:len}); }
      i=j; } else i++;
  }
  res.nbPauses=res.pauses.length;
  res.nbBlancs=res.pauses.filter(p=>p.duree>=blanc).length;
  res.plusLongue=res.pauses.reduce((m,p)=>Math.max(m,p.duree),0);
  res.totalPauses=res.pauses.reduce((s,p)=>s+p.duree,0);
  res.tempsActif=Math.max(0.001, duree - res.delaiInitial - res.silenceFinal - res.totalPauses);
  // hauteur
  const f0s=[]; for(let k=0;k<n;k++) if(voiced[k] && frames[k].f0) f0s.push(frames[k].f0);
  if(f0s.length>=10){
    const med=mediane(f0s);
    let st=f0s.map(f=>12*Math.log2(f/med)).filter(v=>Math.abs(v)<=12);
    if(st.length>=10){
      const s=[...st].sort((a,b)=>a-b);
      res.hauteur={mediane:med, ecartSt:ecartType(st), etendueSt:s[Math.floor(s.length*0.9)]-s[Math.floor(s.length*0.1)], n:st.length};
    }
  }
  // volume (dB relatif au seuil de parole : 0 dB = seuil)
  const db=[]; for(let k=first;k<=last;k++) if(voiced[k]) db.push(20*Math.log10(frames[k].rms/seuil));
  if(db.length>=10){
    const t=Math.floor(db.length/3);
    res.volume={moyDb:moyenne(db), ecartDb:ecartType(db), tendanceDb: moyenne(db.slice(-t))-moyenne(db.slice(0,t))};
  }
  return res;
}

const MOTS_REMPLISSAGE=['euh','heu','hum','hmm','bah','ben','genre','voila','du coup','en fait','alors','donc','quoi','enfin','bref'];
function analyserTexte(texte, motImpose){
  const norm=normaliserTexte(texte);
  const mots = norm? norm.split(' ').filter(Boolean):[];
  const freq={}; mots.forEach(m=>{freq[m]=(freq[m]||0)+1;});
  const uniques=Object.keys(freq).length;
  const repetes=Object.entries(freq).filter(([m,c])=>c>1 && m.length>=3).sort((a,b)=>b[1]-a[1]).slice(0,5);
  let remplissage=0; const detail={};
  const padded=' '+norm+' ';
  MOTS_REMPLISSAGE.forEach(w=>{ const re=new RegExp(' '+w+' ','g'); let c=0,m; while((m=re.exec(padded))){c++; re.lastIndex=m.index+w.length;} if(c){detail[w]=c; remplissage+=c;} });
  const impose = motImpose ? norm.includes(normaliserTexte(motImpose)) : null;
  return {nbMots:mots.length, uniques, repetes, remplissage, detailRemplissage:detail, motImposePresent:impose};
}

// ---------- Seuil de parole ----------
const SEUIL_MIN = 0.01;      // niveau RMS minimal considéré comme de la parole
// Niveau de fond de l'enregistrement lui-même : le dixième le plus calme (les pauses entre les mots), multiplié par 3.
function seuilEnregistrement(frames){
  const r=frames.map(f=>f.rms).sort((a,b)=>a-b);
  return Math.max((r[Math.floor(r.length*0.1)]||0)*3, SEUIL_MIN);
}
// Un bruit ou une voix pendant les 3 s de calibration donne un seuil trop haut : presque toute la parole passe alors pour du
// silence (cas vu : 227 mots comptés sur 4 s, soit 3675 mots/min). Le seuil calibré n'est gardé que s'il reste proche du bruit de
// fond de l'enregistrement.
function seuilFiable(calibre, frames){
  const e=seuilEnregistrement(frames);
  return calibre>2*e ? e : calibre;
}
// Mesures faites sur l'enregistrement (trames régulières, seuil tiré de son propre bruit de fond), plus sûres que les trames
// relevées en direct, qui dépendent de la calibration du micro et de la charge de l'appareil.
function analyserEnregistrement(ech, sr, dureeMax){
  const frames=tramesEnregistrement(ech, sr), duree=Math.min(ech.length/sr, dureeMax||Infinity), seuil=seuilEnregistrement(frames);
  return { frames, duree, seuil, audio:analyserAudio(frames, duree, seuil) };
}
async function decoderEnregistrement(octets){ return new OfflineAudioContext(1, 48000, 48000).decodeAudioData(octets); }
// Trames de 50 ms relevées dans un enregistrement décodé (échantillons mono).
function tramesEnregistrement(ech, sr){
  const N=2048, pas=Math.round(sr*0.05), frames=[];
  for(let i=0;i+N<=ech.length;i+=pas){
    const w=ech.subarray(i,i+N); let s=0; for(let k=0;k<N;k++) s+=w[k]*w[k];
    const rms=Math.sqrt(s/N); frames.push({t:i/sr, rms, f0:rms>SEUIL_MIN?detectPitch(w,sr):null});
  }
  return frames;
}
// Mesures de voix gardées pour une séance, à partir du résultat d'analyserAudio.
function mesuresVoix(a, duree, nbMots){
  return { aParle:a.aParle, duree:Math.round(duree*10)/10, delai:a.delaiInitial, silenceFinal:a.silenceFinal, pauses:a.nbPauses, blancs:a.nbBlancs,
    plusLongue:a.plusLongue, totalPauses:a.totalPauses, hauteurSt:a.hauteur.n?a.hauteur.ecartSt:null,
    tendanceDb:(a.volume.moyDb||a.volume.ecartDb)?a.volume.tendanceDb:null, debit:(a.aParle && a.tempsActif>0)? nbMots/(a.tempsActif/60):null };
}
