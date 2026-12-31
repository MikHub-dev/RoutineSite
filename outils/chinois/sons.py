# Liste des enregistrements du cours, noms des fichiers et sons déjà publiés (chinois/sons/*.json).
import hashlib,json,glob
from lire import *
SONS=ICI+'../../chinois/sons/'
BANQUE='ma1 ta1 shu1 gao1 san1 ma2 cha2 shi2 lai2 ren2 ma3 wo3 hao3 lao3 ma4 jiao4 ke4'.split()
def cle(v,S): return v+'_'+'-'.join(p+{'.':'','?':'q','!':'','':'',',':'',':':''}[q] for p,q in S)
def fichier(c): return ICI+'wav/'+hashlib.md5(c.encode()).hexdigest()[:12]+'.wav'
def nettoie(x,r):
    env=np.convolve(np.abs(x),np.ones(int(.01*r))/int(.01*r),'same'); i=np.flatnonzero(env>.02*env.max())
    x=x[max(0,i[0]-int(.03*r)):i[-1]+int(.08*r)]; x=np.concatenate([np.zeros(int(.08*r)),x,np.zeros(int(.12*r))]); return x*.85/np.abs(x).max()
def liste():
    L={}
    def aj(v,S,genre): L.setdefault(cle(v,S),(v,S,genre))
    for j in lire():
        for l in j['lignes']: aj(l['v'],parle(analyse(l['h'])),'phrase')
        for c in j['conv']: aj('A',parle(analyse(c[0])),'phrase')
        for m,_ in j['mots']: S=parle(analyse(m)); aj('A',S,'mot' if len(S)>1 else 'syl')
        if j['quatre']:
            for t in range(1,5): aj('A',[(j['base']+str(t),'')],'syl')
        for g in j['sons']:
            for p in g: aj('A',[(p,'')],'syl')
    for p in BANQUE: aj('A',[(p,'')],'syl')
    return L

def ident(c): return hashlib.md5(c.encode()).hexdigest()[:8]
def deja():
    d={}
    for f in sorted(glob.glob(SONS+'*.json')): d.update(json.load(open(f)))
    return d
