# Liste des enregistrements du cours, noms des fichiers et sons déjà publiés (coreen/sons/*.json).
import hashlib,json,glob
from lire import *
SONS=ICI+'../../coreen/sons/'
modele=lambda l: rec(['ㅇ',l,'']) if l in V else rec([l,'ㅏ',''])       # la syllabe qui fait entendre une lettre : ㅓ -> 어, ㅋ -> 카
def cle(v,t): return v+'_'+ecrit(t)
def ident(c): return hashlib.md5(('ko'+c).encode()).hexdigest()[:8]
def fichier(c): return ICI+'wav/'+ident(c)+'.wav'
def liste():
    L={}
    def aj(v,t,genre): L.setdefault(cle(v,t),(v,t,genre))
    for j in lire():
        for l in j['lignes']: aj(l['v'],l['h'],'phrase')
        for c in j['conv']: aj('A',c[0],'phrase')
        for m,_ in j['mots']+j['ecrire']+j['dictee']: aj('A',m,'mot')
        for g in j['sons']:
            for m in g: aj('A',m,'mot')
        for l in j['lettres']: aj('A',modele(l),'mot')
    return L
def deja():
    d={}
    for f in sorted(glob.glob(SONS+'*.json')): d.update(json.load(open(f)))
    return d
