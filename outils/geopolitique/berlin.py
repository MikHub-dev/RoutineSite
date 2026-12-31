import json,math
from shapely.geometry import shape,Polygon,LineString,MultiPolygon
from shapely.ops import split,unary_union
B=shape(json.load(open('ne/berlin_land.json')))
print(B.bounds)
# tracés approchés, points relevés le long de l'ancien Mur et des limites de secteurs
mur=[(13.42,52.72),(13.395,52.645),(13.405,52.628),(13.375,52.605),(13.40,52.585),(13.398,52.555),(13.403,52.545),(13.39,52.535),(13.374,52.531),(13.372,52.523),(13.377,52.516),(13.376,52.509),(13.39,52.5075),(13.412,52.505),(13.43,52.511),(13.446,52.501),(13.455,52.492),(13.44,52.485),(13.475,52.459),(13.487,52.44),(13.50,52.42),(13.52,52.40),(13.53,52.33)]
out=Polygon(mur+[(12.9,52.33),(12.9,52.72)])
O=B.intersection(out);E=B.difference(out)
fr=[(12.9,52.602),(13.17,52.602),(13.21,52.588),(13.26,52.565),(13.29,52.545),(13.33,52.54),(13.374,52.531),(13.5,52.531),(13.5,52.8),(12.9,52.8)]
F=O.intersection(Polygon(fr)); R=O.difference(F)
am=[(12.9,52.44),(13.13,52.445),(13.19,52.47),(13.25,52.475),(13.28,52.468),(13.315,52.478),(13.33,52.493),(13.355,52.503),(13.376,52.507),(13.6,52.507),(13.6,52.2),(12.9,52.2)]
A=R.intersection(Polygon(am)); G=R.difference(A)
x0,y0,x1,y1=B.bounds;L=800
mx=lambda x:math.radians(x)
my=lambda y:-math.log(math.tan(math.pi/4+math.radians(y)/2))
m=.035;s=L/(mx(x1+m)-mx(x0-m));t=[-mx(x0-m)*s,-my(y1+m*.6)*s];H=round((my(y0-m*.6)-my(y1+m*.6))*s)
def d(g):
    r=''
    for p in (g.geoms if hasattr(g,'geoms') else [g]):
        if p.geom_type!='Polygon' or p.area<2e-5: continue
        r+='M'+'L'.join(f'{mx(x)*s+t[0]:.1f},{my(y)*s+t[1]:.1f}' for x,y in p.exterior.coords)+'Z'
    return r
P=[['be','Secteur soviétique',d(E),0,0],['bf','Secteur français',d(F),0,0],['bg','Secteur britannique',d(G),0,0],['ba','Secteur américain',d(A),0,0]]
json.dump(dict(L=L,H=H,s=s,t=t,pays=P),open('site/cartes/berlin.json','w'))
o=O.boundary.intersection(out.boundary); print(L,H,[len(p[2]) for p in P])
json.dump([c for c in LineString(mur).intersection(B.buffer(.002)).coords] if LineString(mur).intersection(B.buffer(.002)).geom_type=='LineString' else [],open('ne/mur.json','w'))
