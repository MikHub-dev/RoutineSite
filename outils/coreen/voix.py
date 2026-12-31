# Produit les sons qui manquent (nouvelles phrases de cours.txt) et contrôle chacun par reconnaissance vocale. Voir LISEZMOI.md.
# Usage : python3 voix.py [part nombre_de_parts], pour partager le travail entre plusieurs lancements simultanés.
import sys,difflib
import numpy as np, soundfile as sf, sherpa_onnx as so
from sons import *
T=os.environ.get('VOIX_KO',ICI+'modeles')+'/'; M=T+'sherpa-onnx-supertonic-3-tts-int8-2026-05-11/'; S=T+'sherpa-onnx-sense-voice-zh-en-ja-ko-yue-int8-2024-07-17/'
VOIX={'A':2,'B':5}                                                       # voix féminine et voix masculine du modèle
part,parts=(int(x) for x in sys.argv[1:3]) if len(sys.argv)>2 else (0,1); FILS=max(1,4//parts)
TTS=so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=so.OfflineTtsSupertonicModelConfig(**{k:M+k+'.int8.onnx' for k in('duration_predictor','text_encoder','vector_estimator','vocoder')},tts_json=M+'tts.json',unicode_indexer=M+'unicode_indexer.bin',voice_style=M+'voice.bin'),num_threads=FILS)))
R=so.OfflineRecognizer.from_sense_voice(model=S+'model.int8.onnx',tokens=S+'tokens.txt',language='ko',num_threads=FILS)
def dire(v,t,vit):
    g=so.GenerationConfig(); g.sid=VOIX[v]; g.num_steps=10; g.speed=vit; g.extra['lang']='ko'
    a=TTS.generate(t if t[-1] in '.!?' else t+'.',g); return np.array(a.samples,dtype=np.float32),a.sample_rate
def ecoute(x,r):
    k=np.interp(np.arange(0,len(x),r/16000),np.arange(len(x)),x).astype(np.float32); s=R.create_stream(); s.accept_waveform(16000,k); R.decode_stream(s); return s.result.text
C='영일이삼사오육칠팔구'; N1=['','한','두','세','네','다섯','여섯','일곱','여덟','아홉']; N10=['','열','스물','서른','마흔']
def chinois(n):
    o=''
    for v,m in((10000,'만'),(1000,'천'),(100,'백'),(10,'십')):
        if n>=v: q=n//v; o+=(chinois(q) if q>1 else '')+m; n%=v
    return o+(C[n] if n else '')
def lectures(t):
    """Les chiffres écrits par la reconnaissance, relus des trois façons possibles."""
    f=[lambda x:chinois(int(x)) or '영',lambda x:''.join(C[int(c)] for c in x),lambda x:N10[int(x)//10]+N1[int(x)%10] if int(x)<50 else x]
    return [re.sub(r'\d+',lambda m:g(m[0]),t.replace(',','')) for g in f]
def sons(t): return ''.join(x for m in [''.join(c for c in t if hangeul(c))] for s in prononce(m)[1] for x in s).replace('ㅔ','ㅐ').replace('ㅖ','ㅒ').replace('ㅞ','ㅙ').replace('ㅚ','ㅙ')
def juste(texte,entendu): a=sons(ecrit(texte)); return max(difflib.SequenceMatcher(None,a,sons(x),autojunk=False).ratio() for x in lectures(entendu))
def nettoie(x,r):
    env=np.convolve(np.abs(x),np.ones(int(.01*r))/int(.01*r),'same'); i=np.flatnonzero(env>.02*env.max())
    x=x[max(0,i[0]-int(.04*r)):i[-1]+int(.1*r)]; x=np.concatenate([np.zeros(int(.08*r)),x,np.zeros(int(.12*r))]); return (x*.85/np.abs(x).max()).astype(np.float32)
if __name__=='__main__':
    L=liste(); os.makedirs(ICI+'wav',exist_ok=True); connus=deja(); n=0
    for k,(c,(v,t,g)) in enumerate(L.items()):
        f=fichier(c)
        if k%parts!=part or os.path.exists(f) or ident(c) in connus: continue
        n+=1; best=None; texte=ecrit(t)
        for vit in ([.95,.9,1.0,.85] if g=='phrase' else [.85,.9,.8,.95,1.0,.75]):
            x,r=dire(v,texte,vit); x=nettoie(x,r); e=ecoute(x,r); p=juste(t,e)
            if best is None or p>best[2]: best=(x,r,p,e)
            if p>.97: break
        sf.write(f,best[0],best[1])
        if best[2]<=.97: print('ECART',round(best[2],2),c,'|',best[3],flush=True)
    print(n,'nouveaux enregistrements')
