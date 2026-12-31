# Texte chinois découpé en mots -> syllabes (pinyin, ton écrit, ton entendu)
import re
from pypinyin import pinyin, Style
MOTS={k:v.split() for k,v in (x.split('=') for x in """量子=liang4 zi3;原子=yuan2 zi3;电子=dian4 zi3;光子=guang1 zi3;粒子=li4 zi3;还是=hai2 shi5;知道=zhi1 dao5;了解=liao3 jie3;薛定谔=xue1 ding4 e4;除以=chu2 yi3;几何=ji3 he2;概率=gai4 lv4;什么=shen2 me5;谢谢=xie4 xie5;名字=ming2 zi5;客气=ke4 qi5;关系=guan1 xi5;学生=xue2 sheng5;早上=zao3 shang5;晚上=wan3 shang5;认识=ren4 shi5;喜欢=xi3 huan5;朋友=peng2 you5;漂亮=piao4 liang5;衣服=yi1 fu5;便宜=pian2 yi5;觉得=jue2 de5;妈妈=ma1 ma5;爸爸=ba4 ba5;哥哥=ge1 ge5;姐姐=jie3 jie5;弟弟=di4 di5;妹妹=mei4 mei5;爷爷=ye2 ye5;奶奶=nai3 nai5;头发=tou2 fa5;眼睛=yan3 jing5;护士=hu4 shi5;时候=shi2 hou5;多少=duo1 shao5;看看=kan4 kan5;试试=shi4 shi5;行李=xing2 li5;葡萄=pu2 tao5;太阳=tai4 yang5;左边=zuo3 bian5;右边=you4 bian5;谁=shui2;照片=zhao4 pian4;对不起=dui4 bu5 qi3;有意思=you3 yi4 si5;怎么样=zen3 me5 yang4;怎么=zen3 me5;为什么=wei4 shen2 me5;个=ge5;这个=zhe4 ge5;那个=na4 ge5;下=xia4;每个=mei3 ge5;娜=na4;一=yi1;不=bu4;的=de5;了=le5;吗=ma5;呢=ne5;吧=ba5;啊=a5;还=hai2;都=dou1;看=kan4;数学=shu4 xue2;着急=zhao2 ji2;钱=qian2;家=jia1;大=da4;好=hao3;给=gei3;说=shuo1;长=chang2;和=he2;咪咪=mi1 mi1;勺子=shao2 zi5;请问=qing3 wen4;味道=wei4 dao5;衣=yi1;见=jian4;折=zhe2;付=fu4;画=hua4;教=jiao1;要=yao4;不要=bu4 yao4;不用=bu4 yong4;不错=bu4 cuo4;卡=ka3;打=da3;地铁站=di4 tie3 zhan4;出租车=chu1 zu1 che1;小时=xiao3 shi2;那=na4;哪=na3;来=lai2;没=mei2;应=ying1;进步=jin4 bu4;为=wei4;因为=yin1 wei4;一共=yi1 gong4;会=hui4;行=xing2;便=pian2;分钟=fen1 zhong1;分=fen1;空=kong4;车=che1;有空=you3 kong4;明天=ming2 tian1;恭喜=gong1 xi3;号码=hao4 ma3;喝=he1;渴=ke3;只=zhi1;踢=ti1;介绍=jie4 shao4;自己=zi4 ji3""".replace('\n','').split(';'))}
PROPRES=set('中国 法国 美国 英国 日本 巴黎 北京 上海 中文 法语 英语 薛定谔 李 娜 马克 咪咪'.split())
CHIFFRES=set('一二三四五六七八九零十百')
def syl_mot(m):
    a=re.match(r'^(.*?)\[(.*)\]$',m); fin=[]
    if a: m,fin=a.group(1),a.group(2).split(',')
    r=MOTS[m] if m in MOTS else [x[0] for x in pinyin(m,style=Style.TONE3,neutral_tone_with_five=True)]
    assert len(r)==len(m),(m,r)
    if fin: r=r[:len(r)-len(fin)]+fin
    return m,r
VOY='aeiouü'; ACC=dict(a='āáǎà',e='ēéěè',i='īíǐì',o='ōóǒò',u='ūúǔù',ü='ǖǘǚǜ')
def accent(p):
    b,t=p[:-1].replace('v','ü'),int(p[-1])
    if t==5: return b
    for v in 'ae':
        if v in b: return b.replace(v,ACC[v][t-1],1)
    if 'ou' in b: return b.replace('o',ACC['o'][t-1],1)
    i=max(k for k,c in enumerate(b) if c in VOY); return b[:i]+ACC[b[i]][t-1]+b[i+1:]
def analyse(texte):
    """-> liste de segments ; chaque syllabe : dict(c,py,ton,dit,mot,ponct)"""
    S=[]; mot=0; seg=0
    for w in texte.split():
        if re.fullmatch(r'[,。!?、:]',w):
            S[-1]['ponct']={'。':'.','、':','}.get(w,w); seg+=1; continue
        m,r=syl_mot(w)
        r=['yi1' if c=='一' else ('bu4' if c=='不' and p[-1]!='5' else p) for c,p in zip(m,r)]
        for c,p in zip(m,r): S.append(dict(c=c,py=p,ton=int(p[-1]),dit=int(p[-1]),mot=mot,seg=seg,ponct='',propre=m in PROPRES))
        mot+=1
    # yī et bù
    for i,s in enumerate(S):
        n=S[i+1] if i+1<len(S) and S[i+1]['seg']==s['seg'] else None; p=S[i-1] if i and S[i-1]['seg']==s['seg'] else None
        if s['c']=='一' and s['ton']==1:
            if n and not (n['c'] in '月号年二三四五六七八九零十' or n['c']=='一') and not (p and p['c'] in CHIFFRES|set('第期')):
                s['dit']=2 if n['ton']==4 or n['c']=='个' else 4
        if s['c']=='不' and s['ton']==4 and n and n['ton']==4: s['dit']=2
    for s in S:
        if s['c'] in '一不' and s['ton']!=5: s['py']=s['py'][:-1]+str(s['dit'])
    # suites de 3es tons
    i=0
    while i<len(S):
        if S[i]['ton']!=3: i+=1; continue
        j=i
        while j+1<len(S) and S[j+1]['ton']==3 and S[j+1]['seg']==S[i]['seg']: j+=1
        n=j-i+1; colle=lambda a,b:S[a]['mot']==S[b]['mot'] or (S[b]['c']=='点' and S[a]['c'] in '几五九')
        if n>=2:
            if n==3 and colle(i,i+1): t=[2,2,3]
            else:
                t=[]
                for k in range(n): t.append(3 if (n-1-k)%2==0 else 2)
                if n%2==1: t[0]=3
            for k in range(n): S[i+k]['dit']=t[k]
        i=j+1
    return S
def ecrit(S,maj=True):
    """format de la page : Nǐ2 hǎo3! ; mots séparés par une espace, syllabes par un tiret, 0 = ton neutre"""
    o=''; pm=None
    for i,s in enumerate(S):
        a=accent(s['py'])
        if (maj and (i==0 or S[i-1]['ponct'] in ('.','!','?')) ) or (s['propre'] and s['mot']!=pm): a=a[0].upper()+a[1:]
        o+=('' if i==0 else '-' if s['mot']==pm else ' ')+a+str(s['dit']%5)+s['ponct']; pm=s['mot']
    return o
def parle(S): return [(s['py'][:-1]+str(s['dit']),s['ponct']) for s in S]
