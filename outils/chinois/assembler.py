# Refait chinois/jours.js, chinois/sons/*.json, data/chinois.json et la progression en texte à partir de cours.txt. Voir LISEZMOI.md.
import base64,subprocess
from sons import *
from dit import dit
from pypinyin import lazy_pinyin
D=ICI+'../../'; J=lire(); L=liste(); ID={c:ident(c) for c in L}; assert len(set(ID.values()))==len(ID)
NB='\u00a0'
def fr(t):
    t=t.replace('« ','«'+NB).replace(' »',NB+'»'); return re.sub(r' ([?!:;])',NB+r'\1',t)
def gras(t): return re.sub(r'\*\*(.+?)\*\*',r'<b lang="zh-Latn">\1</b>',fr(t))
def k(v,h): return ID[cle(v,parle(analyse(h)))]
def hz(h): return re.sub(r'\[.*?\]|[^\u4e00-\u9fff]','',h)
def ks(p): return ID['A_'+p]
memo={}; publies=deja()
def clip(i):
    if i in memo: return memo[i]
    c=next(c for c in L if ID[c]==i); w=fichier(c)
    if not os.path.exists(w):
        assert i in publies,('son manquant : lancer voix.py',c); memo[i]=publies[i]; return memo[i]
    import numpy as np,parselmouth,tempfile
    m=tempfile.gettempdir()+'/zh.mp3'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-ac','1','-ar','24000','-b:a','48k','-map_metadata','-1','-write_xing','0','-id3v2_version','0',m],check=True)
    q=parselmouth.Sound(w).to_pitch(0.01,75 if c[0]=='A' else 60,500 if c[0]=='A' else 300).selected_array['frequency']; v=np.flatnonzero(q); q=q[v[0]:v[-1]+1]
    md=np.median(q[q>0]); q=np.where((q>0)&(np.abs(12*np.log2(np.maximum(q,1)/md))>11),0,q); v=np.flatnonzero(q); q=q[v[0]:v[-1]+1]
    st=[None if a<=0 else int(round(120*np.log2(a/100))) for a in q]; pas=max(1,-(-len(st)//90)); memo[i]=[base64.b64encode(open(m,'rb').read()).decode(),st[::pas]]; return memo[i]
B=[['ma1','maman'],['ta1','il, elle'],['shu1','livre'],['gao1','haut, grand'],['san1','trois'],['ma2','chanvre'],['cha2','thé'],['shi2','dix'],['lai2','venir'],['ren2','personne'],['ma3','cheval'],['wo3','je, moi'],['hao3','bien'],['lao3','vieux'],['ma4','gronder'],['jiao4',"s'appeler"],['ke4','cours']]
prem={}; O=[]; sylls=set()
MODULES=["Les 4 tons, saluer","Les sons difficiles, se présenter","Nombres, âge et dates","La famille","Manger et commander","Acheter, demander un prix","L'heure et la journée","Se déplacer","Loisirs, envies, capacités","Raconter, converser","Bonus : parler de sciences"]
os.makedirs(SONS,exist_ok=True)
def vus(n,h):
    for s in analyse(h): b=s['py'][:-1]; sylls.add(b); prem.setdefault(b.replace('ü','v'),n)
for j in J:
    n=j['n']; o=dict(n=n,t=fr(j['titre']),b=fr(j['but'])); besoin=[]
    o['l']=[[l['v'],ecrit(analyse(l['h'])),fr(l['fr']),k(l['v'],l['h']),int(l['s']),hz(l['h'])] for l in j['lignes']]
    o['m']=[[ecrit(analyse(a),False),fr(b),k('A',a)] for a,b in j['mots']]
    for l in j['lignes']: vus(n,l['h'])
    for a,b in j['mots']: vus(n,a)
    for c in j['conv']: vus(n,c[0])
    if j['quatre']: o['q']=[[accent(j['base']+str(t)),fr(j['quatre'][t-1][1]),ks(j['base']+str(t)),j['base']+str(t)] for t in range(1,5)]
    if j['sons']:
        o['k']=[[[accent(p),ks(p),p[:-1]] for p in g] for g in j['sons']]
        for g in j['sons']:
            for p in g: sylls.add(p[:-1])
    o['s']=[fr(j['savoir'][0]),gras(j['savoir'][1])]
    if j['elements']: o['e']=[[fr(a.strip()),b] for a,b in j['elements']]
    if j['conv']: o['c']=[[ecrit(analyse(c[0])),fr(c[1]),k('A',c[0]),c[2],fr(c[3])] for c in j['conv']]
    o['r']=[[p,i] for d in((1,3,7) if n<=50 else ()) if (p:=n-d)>=1 for i in [i for i,l in enumerate(J[p-1]['lignes']) if l['s']][:2]]
    ids=[l[3] for l in o['l']]+[m[2] for m in o['m']]+[q[2] for q in o.get('q',[])]+[s[1] for g in o.get('k',[]) for s in g]+[c[2] for c in o.get('c',[])]+[O[p-1]['l'][i][3] if p<=len(O) else None for p,i in o['r']]
    if n<=4: ids+=[ks(p) for p,_ in B]+[ks(b+str(t)) for b in[x['base'] for x in J[:n]] for t in range(1,5)]
    json.dump({i:clip(i) for i in dict.fromkeys(ids)},open(f'{SONS}jour-{n:02d}.json','w'),separators=(',',':')); O.append(o)
DIT={b.replace('ü','v'):[(d:=dit(b))[0],fr(d[1])] for b in sorted(sylls)}
# sinogrammes -> pinyin sans ton, pour comparer ce que le navigateur entend
car=[bytes([a,b]).decode('gb2312') for a in range(0xB0,0xD8) for b in range(0xA1,0xFF) if not(a==0xD7 and b>0xF9)]
car=set(car)|set(hz(''.join(l['h'] for j in J for l in j['lignes'])+''.join(c[0]+c[2] for j in J for c in j['conv'])+''.join(e[1] for j in J for e in j['elements'])))
inv={}
for c in sorted(car):
    p={'得':'de','地':'di','长':'chang','谁':'shui','了':'le','娜':'na','行':'xing','哪':'na','那':'na','都':'dou','还':'hai','给':'gei'}.get(c) or lazy_pinyin(c)[0].replace('ü','v'); inv[p]=inv.get(p,'')+c
J1=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'))
with open(D+'chinois/jours.js','w',encoding='utf8') as f:
    f.write("// Routine « Parler chinois en 50 jours » : cours, astuces et table de lecture. Fichier produit par outils/chinois/assembler.py, à ne pas modifier à la main.\n")
    f.write("// Les jours 51 et 52 sont des bonus. dit : syllabe -> [écriture approchée en français, astuce, premier jour] ; lectures : pinyin sans ton -> sinogrammes.\n")
    f.write('const COURS_ZH = {\nmodules: '+J1(MODULES)+',\njours: [\n'+',\n'.join(J1(o) for o in O)+'\n],\ndit: '+J1({b:d+[prem.get(b,99)] for b,d in DIT.items()})+',\nbanque: '+J1([[accent(p),t,ks(p),p] for p,t in B])+',\nlectures: '+J1(inv)+'\n};\n')
# Recherche dans les séances et progression en texte
simple=lambda p:re.sub(r'(?<=\D)\d','',p).replace('-','')
nom=lambda n:f'Bonus {n-50}' if n>50 else f'Jour {n}'
json.dump({'modules':[{'id':i+1,'titre':m} for i,m in enumerate(MODULES)],'jours':[{'n':o['n'],'module':(o['n']-1)//5+1,'titre':o['t'],'niveau':MODULES[(o['n']-1)//5],'objectif':o['b'],
  'apprendre':'<p>'+' '.join(f'{simple(l[1])} : {l[2]}' for l in o['l'])+'</p><p>'+' ; '.join(f'{simple(m[0])} : {m[1]}' for m in o['m'])+f"</p><p>{o['s'][0]}. {o['s'][1]}</p>"} for o in O]},open(D+'data/chinois.json','w',encoding='utf8'),ensure_ascii=False,indent=0)
with open(D+'chinois-50-jours-progression.md','w',encoding='utf8') as f:
    f.write("# Parler chinois en 50 jours : progression\n\n30 minutes par jour, à l'oral et en pinyin : écouter (4 min), mots et tons (6 min), répéter (8 min), parler (7 min), réviser (5 min). Le dernier jour de chaque module est une conversation bilan.\n")
    for i,m in enumerate(MODULES):
        f.write(f"\n## {'Module '+str(i+1)+' : ' if i<10 else ''}{m}\n\n"+''.join(f"- **{nom(o['n'])}. {o['t']}** {o['b']} Mots : {', '.join(simple(x[0])+' ('+x[1]+')' for x in o['m'])}.\n" for o in O[i*5:i*5+5]))
print(len(O),'jours',len(ID),'sons',len(DIT),'syllabes')
