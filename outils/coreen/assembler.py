# Refait coreen/jours.js, coreen/sons/*.json, data/coreen.json et la progression en texte à partir de cours.txt. Voir LISEZMOI.md.
import base64,subprocess,tempfile
from sons import *
from lettres import LETTRES
D=ICI+'../../'; J=lire(); L=liste(); ID={c:ident(c) for c in L}; assert len(set(ID.values()))==len(ID)
NB='\u00a0'
def fr(t): t=t.replace('« ','«'+NB).replace(' »',NB+'»'); return re.sub(r' ([?!:;])',NB+r'\1',t)
def gras(t):
    t=re.sub(r'\*\*(.+?)\*\*',lambda m:f'<b lang="ko">{m[1]}</b>' if any(hangeul(c) or 'ㄱ'<=c<='ㅣ' for c in m[1]) else f'<b>{m[1]}</b>',fr(t)); return t
k=lambda v,t: ID[cle(v,t)]
memo={}; publies=deja(); CLE={ID[c]:c for c in L}
def clip(i):
    if i in memo: return memo[i]
    w=fichier(CLE[i])
    if not os.path.exists(w): assert i in publies,('son manquant : lancer voix.py',CLE[i]); memo[i]=publies[i]; return memo[i]
    m=tempfile.gettempdir()+'/ko.mp3'
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-ac','1','-ar','24000','-b:a','48k','-map_metadata','-1','-write_xing','0','-id3v2_version','0',m],check=True)
    memo[i]=base64.b64encode(open(m,'rb').read()).decode(); return memo[i]
MODULES=["L'alphabet, saluer","Les sons difficiles, se présenter","Nombres, âge et dates","La famille","Manger et commander","Acheter, demander un prix","L'heure et la journée","Se déplacer","Loisirs, envies, capacités","Raconter, converser","Bonus : séries, acteurs et actrices"]
mot=lambda m,f:[ecrit(m),fr(f),k('A',m),enlatin(m),enfrancais(m)]
os.makedirs(SONS,exist_ok=True); O=[]
for j in J:
    n=j['n']; o=dict(n=n,t=fr(j['titre']),b=fr(j['but']))
    o['l']=[[l['v'],ecrit(l['h']),fr(l['fr']),k(l['v'],l['h']),int(l['s']),enlatin(l['h']),enfrancais(l['h'])] for l in j['lignes']]
    o['m']=[mot(*m) for m in j['mots']]; o['x']=[mot(*m) for m in j['ecrire']]; o['d']=[mot(*m) for m in j['dictee']]
    if j['lettres']: o['a']=[[l,k('A',modele(l))] for l in j['lettres']]
    if j['sons']: o['k']=[[[g,k('A',g),enlatin(g),enfrancais(g)] for g in x] for x in j['sons']]
    o['h']=[fr(j['lecon'][0]),gras(j['lecon'][1])]; o['s']=[fr(j['savoir'][0]),gras(j['savoir'][1])]
    if j['elements']: o['e']=[[fr(a.strip()),b] for a,b in j['elements']]
    if j['conv']: o['c']=[[ecrit(c[0]),fr(c[1]),k('A',c[0]),c[2],fr(c[3]),enlatin(c[0]),enfrancais(c[0])] for c in j['conv']]
    o['r']=[[p,i] for d in((1,3,7) if n<=50 else ()) if (p:=n-d)>=1 for i in [i for i,l in enumerate(J[p-1]['lignes']) if l['s']][:2]]
    ids=[l[3] for l in o['l']]+[m[2] for m in o['m']+o['x']+o['d']]+[a[1] for a in o.get('a',[])]+[s[1] for g in o.get('k',[]) for s in g]+[c[2] for c in o.get('c',[])]+[O[p-1]['l'][i][3] for p,i in o['r']]+([m[2] for m in O[-1]['x']] if O else [])
    json.dump({i:clip(i) for i in dict.fromkeys(ids)},open(f'{SONS}jour-{n:02d}.json','w'),separators=(',',':')); O.append(o)
J1=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'))
with open(D+'coreen/jours.js','w',encoding='utf8') as f:
    f.write("// Routine « Parler, lire et écrire le coréen en 50 jours » : cours et aide sur les lettres. Fichier produit par outils/coreen/assembler.py, à ne pas modifier à la main.\n// Les jours 51 et 52 sont des bonus. lettres : lettre -> [son approché en français, astuce].\n")
    f.write('const COURS_KO = {\nmodules: '+J1(MODULES)+',\njours: [\n'+',\n'.join(J1(o) for o in O)+'\n],\nlettres: '+J1({a:[b[0],fr(b[1])] for a,b in LETTRES.items()})+'\n};\n')
nom=lambda n:f'Bonus {n-50}' if n>50 else f'Jour {n}'
json.dump({'modules':[{'id':i+1,'titre':m} for i,m in enumerate(MODULES)],'jours':[{'n':o['n'],'module':(o['n']-1)//5+1,'titre':o['t'],'niveau':MODULES[(o['n']-1)//5],'objectif':o['b'],
  'apprendre':'<p>'+' '.join(f'{l[1]} ({l[5]}) : {l[2]}' for l in o['l'])+'</p><p>'+' ; '.join(f'{m[0]} ({m[3]}) : {m[1]}' for m in o['m'])+f"</p><p>{o['h'][0]}. {o['h'][1]}</p><p>{o['s'][0]}. {o['s'][1]}</p>"} for o in O]},open(D+'data/coreen.json','w',encoding='utf8'),ensure_ascii=False,indent=0)
with open(D+'coreen-50-jours-progression.md','w',encoding='utf8') as f:
    f.write("# Parler, lire et écrire le coréen en 50 jours : progression\n\n30 minutes par jour : écouter (4 min), lire et écrire (7 min), mots (4 min), répéter (6 min), s'exercer (7 min), réviser (2 min). L'alphabet coréen, le hangeul, s'apprend en 20 jours, avec l'ordre des traits ; ensuite, une dictée de mots chaque jour. Le dernier jour de chaque module est une conversation bilan.\n")
    for i,m in enumerate(MODULES):
        f.write(f"\n## {'Module '+str(i+1)+' : ' if i<10 else ''}{m}\n\n"+''.join(f"- **{nom(o['n'])}. {o['t']}** {o['b']}{' Lettres : '+' '.join(a[0] for a in o['a'])+'.' if 'a' in o else ''} Écriture : {o['h'][0]}. Dictée : {', '.join(x[0] for x in o['d'])}. Mots : {', '.join(x[0]+' ('+x[1]+')' for x in o['m'])}.\n" for o in O[i*5:i*5+5]))
print(len(O),'jours',len(ID),'sons')
