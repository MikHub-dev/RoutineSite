# Du hangeul écrit à la prononciation : règles de lecture, écriture latine (romanisation officielle) et écriture approchée pour un Français.
import re
I='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'; V='ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'
F=['']+list('ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ')
def dec(c): n=ord(c)-0xAC00; return [I[n//588],V[n%588//28],F[n%28]]
def rec(s): return chr(0xAC00+I.index(s[0])*588+V.index(s[1])*28+F.index(s[2]))
hangeul=lambda c:'가'<=c<='힣'
DOUBLES={'ㄳ':'ㄱㅅ','ㄵ':'ㄴㅈ','ㄶ':'ㄴㅎ','ㄺ':'ㄹㄱ','ㄻ':'ㄹㅁ','ㄼ':'ㄹㅂ','ㄽ':'ㄹㅅ','ㄾ':'ㄹㅌ','ㄿ':'ㄹㅍ','ㅀ':'ㄹㅎ','ㅄ':'ㅂㅅ'}
NEUTRE={**dict.fromkeys('ㄲㅋㄳㄺ','ㄱ'),**dict.fromkeys('ㅅㅆㅈㅊㅌㅎ','ㄷ'),**dict.fromkeys('ㅍㅄㄿ','ㅂ'),'ㄵ':'ㄴ','ㄶ':'ㄴ','ㄼ':'ㄹ','ㄽ':'ㄹ','ㄾ':'ㄹ','ㅀ':'ㄹ','ㄻ':'ㅁ'}
SOUFFLE={'ㄱ':'ㅋ','ㄷ':'ㅌ','ㅂ':'ㅍ','ㅈ':'ㅊ'}; TENDU={'ㄱ':'ㄲ','ㄷ':'ㄸ','ㅂ':'ㅃ','ㅅ':'ㅆ','ㅈ':'ㅉ'}; NASAL={'ㄱ':'ㅇ','ㄷ':'ㄴ','ㅂ':'ㅁ'}
DETEND={v:k for k,v in TENDU.items()}
def prononce(mot):
    """mot en hangeul -> [syllabes entendues, avec durcissement], [les mêmes sans durcissement, pour l'écriture latine]"""
    S=[dec(c) for c in mot]; dur=set()
    for i,s in enumerate(S):
        n=S[i+1] if i+1<len(S) else None
        if i and s[1]=='ㅢ': s[1]='ㅣ'
        if i and s[0]!='ㅇ' and s[0]!='ㄹ' and s[1]=='ㅖ': s[1]='ㅔ'
        f=s[2]
        if not f: continue
        if n is None: s[2]=NEUTRE.get(f,f); continue
        a,b=(DOUBLES[f][0],DOUBLES[f][1]) if f in DOUBLES else ('',f)
        if n[0]=='ㅇ':
            if f=='ㅇ': continue
            if b=='ㅎ': s[2]=''; n[0]=a or 'ㅇ'; continue
            if n[1]=='ㅣ' and b in 'ㄷㅌ': b={'ㄷ':'ㅈ','ㅌ':'ㅊ'}[b]
            if a and b=='ㅅ': b='ㅆ'
            s[2]=a; n[0]=b; continue
        if b=='ㅎ':
            if n[0] in SOUFFLE: s[2]=a; n[0]=SOUFFLE[n[0]]; continue
            if n[0]=='ㅅ': s[2]=a; n[0]='ㅆ'; continue
            s[2]=a or 'ㄴ'
        else: s[2]=NEUTRE.get(f,f)
        f=s[2]
        if n[0]=='ㅎ' and (NEUTRE.get(b,b) in SOUFFLE):
            if b=='ㅈ': s[2]=a; n[0]='ㅊ'
            else: s[2]=a; n[0]=SOUFFLE[NEUTRE.get(b,b)]
            continue
        if f in NASAL:
            if n[0] in 'ㄴㅁ': s[2]=NASAL[f]
            elif n[0]=='ㄹ': s[2]=NASAL[f]; n[0]='ㄴ'
            elif n[0] in TENDU: n[0]=TENDU[n[0]]; dur.add(i+1)
        elif f in 'ㅁㅇ' and n[0]=='ㄹ': n[0]='ㄴ'
        elif (f,n[0]) in (('ㄴ','ㄹ'),('ㄹ','ㄴ')): s[2]=n[0]='ㄹ'
    return S,[[DETEND[s[0]] if i in dur else s[0],s[1],s[2]] for i,s in enumerate(S)]
RI=dict(zip(I,'g kk n d tt r m b pp s ss _ j jj ch k t p h'.split())); RI['ㅇ']=''
RV=dict(zip(V,'a ae ya yae eo e yeo ye o wa wae oe yo u wo we wi yu eu ui i'.split()))
RF={'':'','ㄱ':'k','ㄴ':'n','ㄷ':'t','ㄹ':'l','ㅁ':'m','ㅂ':'p','ㅇ':'ng'}
def latin(S):
    o=''
    for i,s in enumerate(S): o+=('l' if s[0]=='ㄹ' and i and S[i-1][2]=='ㄹ' else RI[s[0]])+RV[s[1]]+RF[s[2]]
    return o
FV=dict(zip(V,'a è ya yè ò è yò yè ô oua ouè ouè yô ou ouò ouè oui you eu eui i'.split()))
FF={'':'','ㄱ':'k','ㄴ':'nn','ㄷ':'t','ㄹ':'l','ㅁ':'mm','ㅂ':'p','ㅇ':'ng'}
def francais(S,debut=True):
    o=[]
    for i,s in enumerate(S):
        c,v=s[0],FV[s[1]]; doux=(i>0 or not debut) and (i==0 or S[i-1][2] in ('','ㄴ','ㄹ','ㅁ','ㅇ')); iy=v[0] in 'iy'
        a={'ㄱ':'g' if doux else 'k','ㄲ':'kk','ㄴ':'n','ㄷ':'d' if doux else 't','ㄸ':'tt','ㄹ':'l' if i and S[i-1][2]=='ㄹ' else 'r','ㅁ':'m','ㅂ':'b' if doux else 'p','ㅃ':'pp','ㅅ':'ch' if iy else 'ss' if i else 's','ㅆ':'ch' if iy else 'ss','ㅇ':'','ㅈ':'dj' if doux else 'tch','ㅉ':'ttch','ㅊ':"tch'",'ㅋ':"k'",'ㅌ':"t'",'ㅍ':"p'",'ㅎ':'h'}[c]
        if a=='g' and v[0] in 'eèiy': a='gu' if v[0]!='y' else 'g'
        if s[1]=='ㅟ' and c=='ㅅ': a='ch'
        o.append(a+v+FF[s[2]])
    return '-'.join(o)
def mots(texte):
    """« 멋있어요[머시써요]! » -> [(écrit, latin, français, ponctuation)]"""
    r=[]
    for t in texte.split():
        m=re.match(r'^([가-힣]+)(?:\[([가-힣]+)\])?([^가-힣\[\]]*)$',t)
        m2=None if m else re.match(r'^([가-힣]+)\[([가-힣]+)\]([가-힣]+)([^가-힣]*)$',t)   # 지하철역[지하철력]이
        assert m or m2,t
        if m: e,p,q=m.groups()
        else:
            a,b,s,q=m2.groups(); e,p=a+s,b+s
        S,L=prononce(p or e)
        if p and len(p)==len(e): L=[[DETEND[x[0]] if x[0] in DETEND and dec(c)[0]==DETEND[x[0]] else x[0],x[1],x[2]] for x,c in zip(L,e)]
        r.append((e,latin(L),francais(S),q,''.join(map(rec,S))))
    return r
ecrit=lambda t:' '.join(a+q for a,_,_,q,_ in mots(t))
enlatin=lambda t:' '.join(b+q for _,b,_,q,_ in mots(t))
enfrancais=lambda t:' '.join(c for _,_,c,_,_ in mots(t))
