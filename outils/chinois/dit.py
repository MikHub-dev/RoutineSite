import re
# Astuces en français : consonne de début + reste de la syllabe
INI={'b':('b',"b sourd, presque un p sans souffle"),'p':('p',"p suivi d'un souffle"),'m':('m',''),'f':('f',''),'d':('d',"d sourd, presque un t sans souffle"),'t':('t',"t suivi d'un petit souffle"),'n':('n',''),'l':('l',''),
'g':('g',"g de « gare », presque un k sans souffle"),'k':('k',"k suivi d'un souffle"),'h':('H',"h soufflé au fond de la gorge"),'j':('dj',"« dj » doux en souriant, langue derrière les dents du bas"),'q':('tch',"« tch » en souriant, avec un souffle"),'x':('ch',"« ch » très fin en souriant, entre « ch » et « s »"),
'zh':('dj',"« dj » avec le bout de la langue relevé"),'ch':('tch',"« tch », langue relevée, avec un souffle"),'sh':('ch',"« ch » avec le bout de la langue relevé"),'r':('j',"un j français avec la langue relevée"),'z':('dz',"« dz » comme dans « pizza », en plus doux"),'c':('ts',"« ts » comme dans « tsar », avec un souffle"),'s':('s',''),'':('','')}
NG="puis le « ng » de « parking »"
FIN={'a':('a',"« a » bien ouvert"),'o':('ouo',"glisse de « ou » vers o"),'e':('eu',"« eu » sans arrondir les lèvres"),'ai':('aï',"« aï » comme dans « aïe »"),'ei':('eille',"« eille » comme dans « abeille »"),'ao':('ao',"glisse de a vers o"),'ou':('o-ou',"glisse de o vers « ou »"),
'an':('anne',"« anne » comme dans « panne » : le n s'entend"),'en':('eunn',"le e de « le », et un n qui s'entend"),'ang':('ang',"a, "+NG),'eng':('eung',"le e de « le », "+NG),'ong':('oung',"« ou », "+NG),'er':('eur',"le e de « le », en enroulant la langue comme un r américain"),
'i':('i',"i comme dans « lit »"),'ia':('ia',"« ia » comme dans « piano »"),'ie':('iè',"« iè » comme dans « hier »"),'iao':('iao',"« iao » d'un seul élan, comme dans « miaou »"),'iu':('io-ou',"i, puis o qui glisse vers « ou »"),'ian':('iène',"« iène » comme dans « hyène »"),'in':('inne',"« ine » comme dans « mine »"),
'iang':('iang',"« ia », "+NG),'ing':('ing',"comme la fin de « parking »"),'iong':('ioung',"« iou », "+NG),'u':('ou',"« ou » bien rond"),'ua':('oua',"« oua » comme dans « ouate »"),'uo':('ouo',"glisse vite de « ou » vers o"),'uai':('ouaï',"« ou », puis « aï »"),'ui':('oueille',"« ou », puis « eille » de « abeille »"),
'uan':('ouanne',"« ou », puis « anne » de « panne »"),'un':('ouenn',"« ou » très bref, puis le e de « le » et un n qui s'entend"),'uang':('ouang',"« oua », "+NG),'v':('u',"le u français de « lune »"),'ve':('uè',"u français, puis « è », comme dans « muette »"),'van':('uène',"u français, puis « ène »"),'vn':('une',"« une » comme dans « lune »")}
Y={'yi':'i','ya':'ia','ye':'ie','yao':'iao','you':'iu','yan':'ian','yin':'in','yang':'iang','ying':'ing','yong':'iong','yu':'v','yue':'ve','yuan':'van','yun':'vn','wu':'u','wa':'ua','wo':'uo','wai':'uai','wei':'ui','wan':'uan','wen':'un','wang':'uang'}
FIXE={'ma':("ma","comme dans « maman »."),'ni':("ni","comme dans « nid »."),'li':("li","comme dans « lit »."),'na':("na","comme dans « nappe »."),'ya':('ia','comme dans « piano ».'),
'hao':("Hao","souffle le h au fond de la gorge, comme pour faire de la buée, puis glisse de a vers o."),'jiao':("djiao","« dj » très doux en souriant, langue derrière les dents du bas, puis « iao » d'un seul élan."),
'shen':("cheunn","« ch » avec le bout de la langue relevé, puis le e de « le ». Le n s'entend : pas de son « en »."),'me':("me","comme le « me » de « je me lave », très bref."),'ne':("ne","comme le « ne » de « je ne sais pas », très bref."),
'de':("de","comme le « de » de « pas de sel », très bref."),'le':("le","comme le « le » de « le chat », très bref."),'ge':("gue","g de « gare », puis « eu » sans arrondir les lèvres ; très bref quand il n'a pas de ton."),
'wo':("ouo","commence comme « ouate », mais finis sur un o."),'ke':("keu","k suivi d'un souffle qui ferait bouger une feuille, puis « eu » sans arrondir les lèvres."),'shi':("cheu","pas de vrai i : tiens « ch », langue relevée, et ajoute la voix sans bouger la bouche."),
'zhi':("djeu","pas de vrai i : « dj », langue relevée, puis tiens le son sans bouger la bouche."),'chi':("tcheu","pas de vrai i : « tch » soufflé, langue relevée, puis tiens le son."),'ri':("jeu","pas de vrai i : un j français, langue relevée, que tu tiens."),
'zi':("dze","pas de vrai i : « dz », puis tiens le son comme un bourdonnement."),'ci':("tse","pas de vrai i : « ts » soufflé, puis tiens le son."),'si':("sse","pas de vrai i : « s », puis ajoute la voix sans bouger la bouche."),
'er':("eur","le e de « le », en enroulant la langue comme un r américain."),'a':("a","a bref et léger."),'ba':("ba","b sourd, presque un p sans souffle, puis a."),'jiu':("djio-ou","« dj » doux en souriant, puis i et o qui glissent vers « ou »."),'ren':("jeunn","un j français avec la langue relevée, puis le e de « le ». Le n s'entend."),
'yi':("i","comme dans « lit »."),'ye':("iè","comme dans « hier »."),'wu':("ou","comme dans « loup »."),'yu':("u","le u français de « lune »."),'hui':('Houeille',"h soufflé au fond de la gorge, « ou », puis « eille » de « abeille ».")}
def dit(b):
    b=b.replace('ü','v')
    if b in FIXE: return list(FIXE[b])
    if b in Y: a,t=FIN[Y[b]]; return [a,t+'.']
    if b in FIN: a,t=FIN[b]; return [a,t+'.']
    m=re.match(r'^(zh|ch|sh|[bpmfdtnlgkhjqxrzcs])(.+)$',b); i,f=m.groups()
    if i in 'jqx' and f[0]=='u': f='v'+f[1:]
    if i in 'bpmf' and f=='o': pass
    a,ta=INI[i]; c,tc=FIN[f]
    if a=='g' and c[0] in 'eèi': a='gu'
    if i=='s' and f!='': a='s'
    t=(ta+', puis '+tc) if ta else tc
    if i in ('m','f','n','l','s') : t=tc
    return [a+c,t+'.']
