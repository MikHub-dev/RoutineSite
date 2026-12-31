# Lit cours.txt (une ligne par élément, voir LISEZMOI.md). « python3 lire.py » affiche toute la prononciation pour relecture.
import os
from hangeul import *
ICI=os.path.dirname(os.path.abspath(__file__))+'/'
def lire():
    J=[]; paires=lambda r:[tuple(y.strip() for y in x.split('=')) for x in r.split(' ; ')]
    for l in open(ICI+'cours.txt',encoding='utf8').read().split('\n'):
        if not l.strip(): continue
        k,r=l.split(' ',1); r=r.strip()
        if k=='#': n,t,o=[x.strip() for x in r.split(' | ')]; j=dict(n=int(n),titre=t,but=o,lignes=[],mots=[],lettres=[],sons=[],conv=[],elements=[]); J.append(j)
        elif k in('A','B','A*','B*'): h,fr=[x.strip() for x in r.split(' | ')]; j['lignes'].append(dict(v=k[0],s='*' in k,h=h,fr=fr))
        elif k=='M': j['mots']=paires(r)
        elif k=='X': j['ecrire']=paires(r)
        elif k=='D': j['dictee']=paires(r)
        elif k=='L': j['lettres']=r.split()
        elif k=='K': j['sons']=[x.split() for x in r.split(' ; ')]
        elif k=='S': j['savoir']=r.split(' : ',1)
        elif k=='H': j['lecon']=r.split(' : ',1)
        elif k=='E': j['elements']=[x.strip().rsplit('=',1) for x in r.split(' ; ')]
        elif k=='C': j['conv'].append([x.strip() for x in r.split(' | ')])
        else: raise SystemExit(l)
    return J
if __name__=='__main__':
    J=lire(); assert [j['n'] for j in J]==list(range(1,53))
    vues=set()
    for j in J:
        st=[l for l in j['lignes'] if l['s']]
        if len(st)!=4 or len(j['dictee'])!=4 or bool(j['conv'])==bool(j['elements']) or (j['elements'] and len(j['elements'])!=4): print('À REVOIR',j['n'],len(st),len(j['dictee']),len(j['elements']),len(j['conv']))
        vues|=set(j['lettres'])
        if j['n']<=10:
            for m,_ in j['ecrire']+j['dictee']:
                for c in m:
                    if hangeul(c) and not set(filter(None,dec(c)))<=vues: print('LETTRE PAS ENCORE VUE',j['n'],m)
        for m,_ in j['dictee']:
            if m not in [a for a,_ in j['ecrire']] and m not in ecrit(' '.join(a for a,_ in j['mots'])): print('dictée hors entraînement',j['n'],m)
        for t in [l['h'] for l in j['lignes']]+[m for m,_ in j['mots']+j['ecrire']]+[c[0] for c in j['conv']]:
            print(j['n'],ecrit(t),'|',enlatin(t),'|',enfrancais(t))
    print(sorted(set(I+V)-vues))
