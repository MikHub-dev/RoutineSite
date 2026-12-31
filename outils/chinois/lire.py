# Lit cours.txt (une ligne par élément, voir LISEZMOI.md). « python3 lire.py » affiche tout le pinyin pour relecture.
import os,re
from pin import *
ICI=os.path.dirname(os.path.abspath(__file__))+'/'
def lire():
    J=[]
    for f in ('cours.txt',):
        for l in open(ICI+f,encoding='utf8').read().split('\n'):
            if not l.strip(): continue
            k,r=l.split(' ',1); r=r.strip()
            if k=='#':
                n,t,o=[x.strip() for x in r.split(' | ')]; j=dict(n=int(n),titre=t,but=o,lignes=[],mots=[],quatre=[],sons=[],savoir=None,elements=[],conv=[]); J.append(j)
            elif k in('A','B','A*','B*'): h,fr=[x.strip() for x in r.split(' | ')]; j['lignes'].append(dict(v=k[0],s='*' in k,h=h,fr=fr))
            elif k=='M': j['mots']=[tuple(y.strip() for y in x.split('=')) for x in r.split(' ; ')]
            elif k=='T': b,q=r.split(' ',1); j['base']=b; j['quatre']=[x.strip().split(' ',1) for x in q.split(' ; ')]
            elif k=='K': j['sons']=[x.split() for x in r.split(' ; ')]
            elif k=='S': j['savoir']=r.split(' : ',1)
            elif k=='E': j['elements']=[x.strip().rsplit('=',1) for x in r.split(' ; ')]
            elif k=='C': j['conv'].append([x.strip() for x in r.split(' | ')])
            else: raise SystemExit(l)
    return J
if __name__=='__main__':
    J=lire(); assert [j['n'] for j in J]==list(range(1,53))
    for j in J:
        st=[l for l in j['lignes'] if l['s']]
        print(j['n'],len(j['lignes']),'*'+str(len(st)),len(j['mots']),len(j['elements']),len(j['conv']))if len(st)!=4 or not(j['elements'] or j['conv']) else 0
    for j in J:
        print('#',j['n'],' / '.join(ecrit(analyse(l['h'])) for l in j['lignes']))
        print('  M',' ; '.join(ecrit(analyse(a),False) for a,b in j['mots']), '| C '+' / '.join(ecrit(analyse(c[0])) for c in j['conv']) if j['conv'] else '')
