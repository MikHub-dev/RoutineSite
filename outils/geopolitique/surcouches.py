import json,math
from shapely.geometry import shape,Polygon,Point
from shapely.ops import unary_union
D='site/cartes/'
def proj(o):
    s=o['s'];t=o['t'];return lambda x,y:(math.radians(x)*s+t[0],-math.log(math.tan(math.pi/4+math.radians(y)/2))*s+t[1])
def chemin(g,P,mi=6):
    r=''
    for p in (g.geoms if hasattr(g,'geoms') else [g]):
        if p.geom_type!='Polygon':continue
        for k,ring in enumerate([p.exterior]+list(p.interiors)):
            q=[];last=None
            for x,y in ring.coords:
                a=P(x,y)
                if last and math.hypot(a[0]-last[0],a[1]-last[1])<.9: continue
                q.append(a);last=a
            if len(q)<4 or Polygon(q).area<mi: continue
            r+='M'+'L'.join(f'{a:.1f},{b:.1f}' for a,b in q)+'Z'
    return r
def pose(f,noms):
    o=json.load(open(D+f));P=proj(o);n=set(noms);o['pays']=[p for p in o['pays'] if p[1] not in n]
    for k,g in noms.items(): o['pays'].append([k,k,chemin(g,P),0,0,1])
    for p in o['pays']:
        if p[1] in('Louhansk','Donetsk','Zaporijjia','Kherson') and len(p)<6: p.append(1)
    json.dump(o,open(D+f,'w'),ensure_ascii=False);print(f,[(k,len(chemin(g,P))) for k,g in noms.items()])
z=json.load(open('ne/isr.json'));U=shape(z['u']).buffer(0)
A=json.load(open('ne/ne_10m_admin_1_states_provinces.geojson'))['features']
U=unary_union([U]+[shape(f['geometry']).buffer(0) for f in A if f['properties']['admin']=='Ukraine'])
cri=[(32.2,46.12),(33.6,46.13),(34.9,45.75),(37,45.8),(37,44),(32,44)]
f26=[(36.6,50.45),(36.95,50.28),(37.3,50.1),(37.65,49.75),(37.75,49.3),(37.9,49.0),(37.95,48.75),(37.75,48.5),(37.45,48.38),(37.0,48.25),(36.75,47.95),(36.3,47.72),(35.9,47.5),(35.3,47.55),(34.6,47.55),(34.0,47.45),(33.35,46.78),(32.7,46.62),(32.2,46.5),(31.4,46.5),(31.4,43.5),(41.5,43.5),(41.5,50.6)]
f22=[(39.6,49.0),(39.3,48.72),(38.6,48.62),(38.15,48.45),(37.75,48.1),(37.55,47.7),(37.75,47.05),(38.5,46.9),(41,47.5),(41,49)]
m22=[Polygon([(29.0,51.8),(29.4,50.8),(29.9,50.45),(30.35,50.6),(30.5,51.0),(30.75,51.8)]),Polygon([(31.0,52.4),(30.95,51.6),(31.2,50.75),(32.0,50.6),(33.0,50.9),(34.0,50.75),(34.9,50.45),(35.6,50.2),(36.1,50.0),(36.5,49.85),(37.0,49.3),(37.5,49.05),(38.2,48.9),(38.15,48.45),(37.75,48.1),(37.55,47.75),(36.6,47.75),(35.7,47.6),(35.0,47.6),(34.4,47.55),(33.6,47.4),(32.8,47.2),(32.0,46.9),(31.4,46.5),(31.4,43.5),(41.5,43.5),(41.5,52.5)])]
pose('ukraine.json',{'Occupé avant 2022':U.intersection(Polygon(f22)),'Occupé fin mars 2022':U.intersection(unary_union(m22)).difference(Polygon(cri)),'Occupé fin 2026':U.intersection(Polygon(f26)).difference(Polygon(cri))})
T=unary_union([shape(z['i']).buffer(0),shape(z['p']).buffer(0)]).buffer(.004).buffer(-.004)
arabe=unary_union([Polygon([(35.0,33.15),(35.47,33.15),(35.48,32.95),(35.42,32.8),(35.38,32.66),(35.25,32.62),(35.12,32.75),(35.07,32.85),(34.95,32.92)]),
 Polygon([(35.7,32.42),(35.30,32.55),(35.15,32.55),(35.0,32.42),(34.96,32.2),(34.95,32.0),(34.83,31.85),(34.78,31.7),(34.83,31.5),(34.85,31.32),(35.0,31.28),(35.35,31.3),(35.45,31.47),(35.7,31.47)]),
 Polygon([(34.5,31.86),(34.68,31.82),(34.74,31.72),(34.62,31.5),(34.5,31.3),(34.42,31.15),(34.58,30.95),(34.52,30.8),(34.45,30.6),(34.2,30.5),(34.0,31.3)])])
jer=Point(35.21,31.75).buffer(.095)
gol=shape(z['i']).buffer(0).intersection(Polygon([(35.625,33.27),(36,33.6),(36,32.66),(35.67,32.66),(35.645,32.85),(35.62,33.02)]))
isr=T.difference(arabe).difference(jer).difference(gol)
pose('israel.json',{'État juif prévu':isr,'État arabe prévu':T.intersection(arabe).difference(jer),'Jérusalem internationale':jer,'Plateau du Golan':gol})

C=[g for g in [0]]
import json as J
crimea=2.7e4;f=lambda g:sum(0 for _ in [])
from shapely.affinity import scale
k=lambda g:g.area*math.cos(math.radians(48.5))*111.3**2
print('km2 total',round(k(U)),'2022av',round(k(U.intersection(Polygon(f22)))),'mars22',round(k(U.intersection(unary_union(m22)).difference(Polygon(cri)))),'2026',round(k(U.intersection(Polygon(f26)).difference(Polygon(cri)))))
