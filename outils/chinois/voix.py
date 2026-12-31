# Produit les sons qui manquent (nouvelles phrases de cours.txt) et vérifie chacun par reconnaissance vocale. Voir LISEZMOI.md.
import os,sys,re,json,hashlib,subprocess,collections
import numpy as np, soundfile as sf, sherpa_onnx as so, parselmouth
from pypinyin import pinyin,Style,lazy_pinyin
from sons import *
T=os.environ.get('VOIX_ZH',ICI+'modeles')+'/'; M=T+'matcha-icefall-zh-baker/'; K=T+'kokoro-multi-lang-v1_1/'
C=so.OfflineTtsConfig; MC=so.OfflineTtsModelConfig
tok=set(l.rsplit(' ',1)[0] for l in open(M+'tokens.txt',encoding='utf8'))
# syllabes utiles
def toutes():
    s=set()
    for j in lire():
        for t in [l['h'] for l in j['lignes']]+[m[0] for m in j['mots']]+[c[0] for c in j['conv']]:
            s|={p for p,_ in parle(analyse(t))}
        for g in j['sons']: s|=set(g)
    return s|{f'{b}{t}' for b in('ma','ba','yi','tang') for t in range(1,5)}|{'ta1','shu1','gao1','san1','cha2','shi2','lai2','ren2','wo3','hao3','lao3','jiao4','ke4'}
P=sorted(toutes()|{p for p in 'jie1 jie2 jie4 nai1 nai2 nai4 xie4 qi4 xi4 sheng1 shi4 huan1 you3 liang4 fu2 yi2 ba4 ge4 jie3 di4 mei4 ye2 nai3 fa4 jing1 hou4 shao3 kan4 li3 tao2 yang2 bian1 bu4 si4 guo4 dao4'.split()}); PRIV={p:chr(0x3400+i) for i,p in enumerate(P)}
manque=[p for p in P if (p[:-1] if p[-1]=='5' else p) not in tok]
base=collections.Counter(); bz={}
for l in open(K+'lexicon-zh.txt',encoding='utf8'):
    w,*t=l.split()
    if len(w)==1 and t[-1] in '12345':
        r=pinyin(w,style=Style.TONE3,neutral_tone_with_five=True,heteronym=True)[0]
        if len(r)==1 and r[0][-1]==t[-1]: bz.setdefault(r[0][:-1],collections.Counter())[' '.join(t[:-1])]+=1
manqk=[p for p in P if p[:-1] not in bz]
for b,v in {'gei':'ㄍ ㄟ','neng':'ㄋ ㄥ','le':'ㄌ ㄜ','de':'ㄉ ㄜ','ne':'ㄋ ㄜ'}.items(): bz.setdefault(b,collections.Counter())[v]+=99
def lex():
    with open(ICI+'lex-a.txt','w',encoding='utf8') as f:
        for p,c in PRIV.items():
            b=p[:-1] if p[-1]=='5' else p
            f.write(f'{c} {b if b in tok else p[:-1]+"4"}\n')
    with open(ICI+'lex-b.txt','w',encoding='utf8') as f:
        for p,c in PRIV.items(): f.write(f'{c} {bz[p[:-1]].most_common(1)[0][0]} {p[-1]}\n')
lex()
A=so.OfflineTts(C(model=MC(matcha=so.OfflineTtsMatchaModelConfig(acoustic_model=M+'model-steps-3.onnx',vocoder=T+'vocos-22khz-univ.onnx',lexicon=ICI+'lex-a.txt',tokens=M+'tokens.txt'),num_threads=4)))
B=so.OfflineTts(C(model=MC(kokoro=so.OfflineTtsKokoroModelConfig(model=K+'model.onnx',voices=K+'voices.bin',tokens=K+'tokens.txt',data_dir=K+'espeak-ng-data',lexicon=K+'lexicon-us-en.txt'+','+ICI+'lex-b.txt'),num_threads=4)))
FIN={'.':'。',',':'，','!':'！','?':'？',':':'，','':''}
def dire(v,S,vit):
    t=''.join(PRIV[p]+FIN[q] for p,q in S)
    if t[-1] in PRIV.values(): t+='。'
    a=(A.generate(t,speed=vit) if v=='A' else B.generate(t,sid=60,speed=vit)); return np.array(a.samples),a.sample_rate
R=so.OfflineRecognizer.from_paraformer(paraformer=T+'sherpa-onnx-paraformer-zh-2023-09-14/model.int8.onnx',tokens=T+'sherpa-onnx-paraformer-zh-2023-09-14/tokens.txt',num_threads=4)
def ecoute(x,r):
    s=R.create_stream(); s.accept_waveform(r,x.astype(np.float32)); R.decode_stream(s); return s.result.text
from pypinyin import lazy_pinyin
NT={'zi','de','me','le','men','ne','ma','ba','a','shang','tou','er'}
ORIG={'xie':4,'zi':4,'qi':4,'xi':4,'sheng':1,'shi':4,'huan':1,'you':3,'liang':4,'fu':2,'yi':2,'ba':4,'ge':4,'jie':4,'di':4,'mei':4,'ye':2,'nai':4,'fa':4,'jing':1,'hou':4,'shao':3,'kan':4,'li':3,'tao':2,'yang':2,'bian':1,'bu':4,'si':4,'guo':4,'dao':4}
def norme(l): return ' '.join(l).replace('zh','z').replace('ch','c').replace('sh','s').replace('v','u')
def juste(txt,S,h=None):
    at=norme([p[:-1] for p,_ in S]); en=norme(lazy_pinyin(re.sub(r'[^\u4e00-\u9fff]','',txt),neutral_tone_with_five=False)).replace('ü','u')
    return at==en
def secours(S): return [(p if p[-1]!='5' or p[:-1] in NT else p[:-1]+str(ORIG[p[:-1]]),q) for p,q in S]
def nettoie(x,r):
    env=np.convolve(np.abs(x),np.ones(int(.01*r))/int(.01*r),'same'); i=np.flatnonzero(env>.02*env.max())
    x=x[max(0,i[0]-int(.03*r)):i[-1]+int(.08*r)]; x=np.concatenate([np.zeros(int(.08*r)),x,np.zeros(int(.12*r))]); return x*.85/np.abs(x).max()
if __name__=='__main__':
    L=liste(); os.makedirs(ICI+'wav',exist_ok=True); connus=deja(); n=0
    for c,(v,S,g) in L.items():
        f=fichier(c)
        if os.path.exists(f) or ident(c) in connus: continue
        n+=1; best=None
        for vit in ([.9,.85,.95,.8,1.0,.75,1.05] if g=='phrase' else [.8,.75,.85,.7,.9,.95,1.0]):
            x,r=dire(v,secours(S) if v=='A' else S,vit); x=nettoie(x,r); t=ecoute(x,r); ok=g=='syl' or juste(t,S)
            if best is None or ok: best=(x,r,t,ok)
            if ok: break
        sf.write(f,best[0],best[1]); print('NEUF' if best[3] else 'ECART',c,best[2])
    print(n,'nouveaux enregistrements')
