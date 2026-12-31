import json,os
d='/home/claude/geo/site/cartes/';o={k:json.load(open(d+k+'.json')) for k in('monde','golfe','ormuz','zones','canal','comores','mayotte','europe','kurdes','israel','sahel','merchine','baltique','nil','malacca','bab','bosphore','ukraine','e1914','e1923','e1955','regions','berlin') if os.path.exists(d+k+'.json')}
R={'Arabie Saoudite':'Arabie saoudite',"Royaume d'Eswatini":'Eswatini','République Centrafricaine':'République centrafricaine','République Dominicaine':'République dominicaine','Nigéria':'Nigeria'}
for x in o['monde']['objects']['countries']['geometries']: x['properties']['n']=R.get(x['properties']['n'],x['properties']['n'])
for k in o:
    if 'pays' in o[k]:
        for p in o[k]['pays']: p[1]=R.get(p[1],p[1])
open(d+'fonds.js','w').write('window.FONDS='+json.dumps(o,ensure_ascii=False,separators=(',',':'))+';');print(os.path.getsize(d+'fonds.js'))
