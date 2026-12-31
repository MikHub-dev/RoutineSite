import {feature} from "topojson-client"; import * as d3 from "d3-geo"; import {readFileSync,writeFileSync} from "fs"; import iso from "i18n-iso-countries"; import {createRequire} from "module"; const rq=createRequire(import.meta.url);
iso.registerLocale(rq("i18n-iso-countries/langs/fr.json"));
const NOM={"N. Cyprus":"Chypre du Nord","Somaliland":"Somaliland","Kosovo":"Kosovo","732":"Sahara occidental","275":"Palestine","158":"Taïwan","643":"Russie","840":"États-Unis","826":"Royaume-Uni","364":"Iran","760":"Syrie","410":"Corée du Sud","408":"Corée du Nord","180":"RD Congo","834":"Tanzanie","498":"Moldavie","068":"Bolivie","862":"Venezuela","418":"Laos","704":"Viêt Nam","096":"Brunei","784":"Émirats arabes unis","203":"Tchéquie","268":"Géorgie","807":"Macédoine du Nord"};
const nom=f=>NOM[f.properties.name]||NOM[f.id]||iso.getName(f.id,"fr")||f.properties.name, cle=f=>f.id||f.properties.name;
const r1=v=>Math.round(v*10)/10;
// Monde : la Crimée (annexée par la Russie en 2014, ukrainienne pour l'Assemblée générale de l'ONU) devient un élément à part
const w=JSON.parse(readFileSync("node_modules/world-atlas/countries-110m.json"));
const ru=w.objects.countries.geometries.find(g=>g.properties.name==="Russia");
const pol=feature(w,ru).geometry.coordinates, k=pol.findIndex(c=>{const [x,y]=d3.geoCentroid({type:"Polygon",coordinates:c});return x>32&&x<37&&y>44&&y<46.5;});
console.log("Crimée : partie",k,pol[k][0].length,"points"); const arcs=ru.arcs.splice(k,1)[0];
w.objects.countries.geometries.push({type:"Polygon",arcs,id:"crimee",properties:{name:"Crimée"}});
w.objects.countries.geometries=w.objects.countries.geometries.filter(g=>g.id!=="010");      // sans l'Antarctique
w.objects.countries.geometries.forEach(g=>{g.properties={n:g.id==="crimee"?"Crimée":nom({id:g.id,properties:g.properties})};if(!g.id)g.id=g.properties.n;}); delete w.objects.land;
writeFileSync("site/cartes/monde.json",JSON.stringify(w));
// Cartes régionales : tracés calculés d'avance en projection de Mercator
const w10=JSON.parse(readFileSync("node_modules/world-atlas/countries-10m.json")), F=feature(w10,w10.objects.countries).features;
const w50=JSON.parse(readFileSync("node_modules/world-atlas/countries-50m.json")), F50=feature(w50,w50.objects.countries).features;
// la Crimée est mise à part sur les fonds détaillés aussi
for(const l of [F,F50]){const ru=l.find(x=>x.properties.name==="Russia"),c=ru.geometry.coordinates,i=c.findIndex(q=>{const [x,y]=d3.geoCentroid({type:"Polygon",coordinates:q});return x>32.4&&x<36&&y>44.2&&y<46.4&&q[0].length>20;});if(i>=0){const q=c.splice(i,1)[0];l.push({type:"Feature",id:"crimee",properties:{name:"Crimée"},geometry:{type:"Polygon",coordinates:q}});}console.log("Crimée séparée",i);}
function region(fich,[x0,y0,x1,y1],L,min,src=F,ecart=.9){
  const p=d3.geoMercator().scale(1).translate([0,0]), a=p([x0,y1]), b=p([x1,y0]), s=L/(b[0]-a[0]), H=Math.round((b[1]-a[1])*s); p.scale(s).translate([-a[0]*s,-a[1]*s]).clipExtent([[-5,-5],[L+5,H+5]]);
  const path=d3.geoPath(p), pays=[];
  for(const f of src){ if(f.properties.name==="Maldives") continue; let g=f; if(f.geometry.type==="MultiPolygon") g={...f,geometry:{type:"MultiPolygon",coordinates:f.geometry.coordinates.filter(c=>Math.abs(path.area({type:"Polygon",coordinates:c}))>min)}};
    const d=path(g); if(!d) continue; let px=null; const q=d.replace(/[\d.-]+,[\d.-]+/g,m=>{const [x,y]=m.split(",").map(Number);return r1(x)+","+r1(y);});
    // points trop proches retirés
    const t=q.replace(/([ML])([\d.-]+),([\d.-]+)/g,(m,c,x,y)=>{x=+x;y=+y;if(c==="M"){px=[x,y];return m;}if(Math.hypot(x-px[0],y-px[1])<ecart)return "";px=[x,y];return m;});
    const c=path.centroid(g); pays.push([cle(f),nom(f),t,r1(c[0]),r1(c[1])]); }
  const o={L,H,s,t:p.translate(),pays}; writeFileSync("site/cartes/"+fich,JSON.stringify(o)); console.log(fich,L,H,pays.map(x=>x[1]).join(", "),JSON.stringify(o).length);
}
region("golfe.json",[33.5,20.5,62,33.5],900,3); region("ormuz.json",[54.6,24.9,58,27.6],600,1.5);

region("canal.json",[30,-27,57,-8],900,.6); region("comores.json",[42.9,-13.2,45.6,-11.1],900,1); region("mayotte.json",[44.86,-13.06,45.5,-12.58],700,1,F,.2);
region("europe.json",[-13,34,41,66],900,4,F50); region("kurdes.json",[25,28.5,56,43.5],900,4,F50);

// ---- Fonds ajoutés pour les jours 11 à 50 ----
import {topology} from "topojson-server"; import * as tc from "topojson-client"; import * as ts from "topojson-simplify"; import {writeFileSync as W} from "fs";
const RIV=JSON.parse(readFileSync("ne/ne_50m_rivers_lake_centerlines.geojson")).features;
const A1=JSON.parse(readFileSync("ne/ne_10m_admin_1_states_provinces.geojson")).features;
function ajout(fich,f){const o=JSON.parse(readFileSync("site/cartes/"+fich)); f(o,d3.geoPath(d3.geoMercator().scale(o.s).translate(o.t).clipExtent([[-5,-5],[o.L+5,o.H+5]]))); writeFileSync("site/cartes/"+fich,JSON.stringify(o)); console.log("+",fich,JSON.stringify(o).length);}
const lisse=(d,ec=.9)=>{let px=null;return d&&d.replace(/([ML])([\d.e-]+),([\d.e-]+)/g,(m,c,x,y)=>{x=+x;y=+y;if(c==="M"){px=[x,y];return c+r1(x)+","+r1(y);}if(Math.hypot(x-px[0],y-px[1])<ec)return "";px=[x,y];return c+r1(x)+","+r1(y);});};
region("israel.json",[33.6,29.3,36.6,33.6],640,1,F,.6); region("sahel.json",[-18.5,3,39,28],900,3,F50); region("merchine.json",[102,2,128,29.5],900,2,F50,.7); region("baltique.json",[8,53,32,66.2],800,2,F50,.7); region("nil.json",[20,-6,49,33],720,3,F50); region("malacca.json",[94,-4,109,9],900,2,F,.8); region("bab.json",[38.5,9.5,48.5,18.5],760,1,F,.8); region("bosphore.json",[25,38.8,31.5,42.2],900,1,F,.8);
region("ukraine.json",[21.5,43.8,41.5,53],900,2,F50,.7);
ajout("nil.json",(o,p)=>{o.riv=RIV.filter(f=>/Nile|Nil|Abay|Jabal|Bahr|Abiad|Azraq|Atbara|White|Blue/i.test(f.properties.name||"")).map(f=>{console.log(f.properties.name);return lisse(p(f),.8);}).filter(Boolean);});
const obl=(re,nom)=>A1.filter(f=>f.properties.admin==="Ukraine"&&re.test(f.properties.name)).map(f=>[nom,f]);
ajout("ukraine.json",(o,p)=>{for(const [n,f] of [...obl(/Luhans/,"Louhansk"),...obl(/Donets/,"Donetsk"),...obl(/Zapor/,"Zaporijjia"),...obl(/Kherson/,"Kherson")]){const c=p.centroid(f);o.pays.push(["o"+n,n,lisse(p(f),.8),r1(c[0]),r1(c[1])]);}});
// Europe historique : régions actuelles regroupées selon les frontières de l'époque
const EU=A1.filter(f=>{if(!f.geometry)return false;const p=f.properties;if(!p.name)return false;const [x,y]=d3.geoCentroid(f);return x>-26&&x<75&&y>25&&y<82&&!/Greenland|Kazakhstan|Turkmenistan|Uzbekistan|Iran|Saudi/.test(p.admin);});
let top=topology({r:{type:"FeatureCollection",features:EU.map((f,i)=>({type:"Feature",id:i,properties:{a:f.properties.admin,n:f.properties.name,g:f.properties.region||"",u:f.properties.geonunit},geometry:f.geometry}))}},1e5);
top=ts.presimplify(top,ts.sphericalTriangleArea); top=ts.simplify(top,3e-7); top=ts.filter(top,ts.filterAttachedWeight?ts.filterAttachedWeight(top,1e-7,ts.sphericalRingArea):()=>true);
const has=(l,n)=>l.includes(n), AH="Satu Mare,Arad,Bihor,Timis,Caras-Severin,Maramures,Cluj,Bistrita-Nasaud,Salaj,Hunedoara,Covasna,Brasov,Sibiu,Mures,Harghita,Alba".split(","), PO="Lower Silesian,Opole,Lubusz,West Pomeranian,Warmian-Masurian".split(","), POA=[...PO,"Pomeranian","Kuyavian-Pomeranian","Greater Poland","Silesian"], ALS=["Bas-Rhin","Haute-Rhin","Haut-Rhin","Moselle"], GAL=/L'viv|Ivano|Ternopil|Transcarp|Chernivtsi/, VOJ=/Backi|Bački|Banatski|Sremski|Srem/;
const FR={Germany:"Allemagne",France:"France",Italy:"Italie",Spain:"Espagne",Portugal:"Portugal",Belgium:"Belgique",Netherlands:"Pays-Bas",Luxembourg:"Luxembourg",Switzerland:"Suisse",Denmark:"Danemark",Sweden:"Suède",Norway:"Norvège",Greece:"Grèce",Bulgaria:"Bulgarie",Albania:"Albanie",Turkey:"Turquie",Poland:"Pologne",Hungary:"Hongrie",Austria:"Autriche",Romania:"Roumanie",Finland:"Finlande",Estonia:"Estonie",Latvia:"Lettonie",Lithuania:"Lituanie",Ireland:"Irlande","United Kingdom":"Royaume-Uni",Iceland:"Islande"};
const YOU=/Slovenia|Croatia|Bosnia|Serbia|Kosovo|Montenegro|Macedonia/, SOV=/Russia|Ukraine|Belarus|Moldova|Georgia|Armenia|Azerbaijan/;
const G14=p=>{const {a,n}=p;
 if(a==="Germany"||(a==="Poland"&&has(POA,n))||/Kaliningrad/.test(n)||n==="Klaipedos"||(a==="France"&&has(ALS,n)))return "Empire allemand";
 if(/Austria|Hungary|Czech|Slovakia|Slovenia|Croatia|Bosnia/.test(a)||(a==="Poland"&&/Lesser|Subcarp/.test(n))||(a==="Ukraine"&&GAL.test(n))||(a==="Romania"&&has(AH,n))||(/Serbia/.test(a)&&VOJ.test(n))||(a==="Italy"&&/Bozen|Trento|Trieste|Gorizia/.test(n)))return "Autriche-Hongrie";
 if(SOV.test(a)||/Finland|Estonia|Latvia|Lithuania|Poland/.test(a))return "Empire russe";
 if(/Turkey|Syria|Iraq|Lebanon|Israel|Palestin|Jordan|Kuwait/.test(a)||(a==="Egypt"&&false))return "Empire ottoman";
 if(/Serbia|Kosovo|Macedonia/.test(a))return "Serbie"; if(/Montenegro/.test(a))return "Monténégro"; if(a==="Ireland")return "Royaume-Uni"; return FR[a]||"x";};
const G23=p=>{const {a,n}=p;
 if(a==="Germany"||(a==="Poland"&&has(PO,n))||/Kaliningrad/.test(n))return "Allemagne";
 if(/Czech|Slovakia/.test(a)||/Transcarp/.test(n))return "Tchécoslovaquie"; if(a==="Croatia"&&/Istarska/.test(n))return "Italie"; if(YOU.test(a))return "Yougoslavie";
 if(a==="Poland"||(a==="Ukraine"&&/L'viv|Ivano|Ternopil|Volyn|Rivne/.test(n))||(a==="Belarus"&&/Brest|Grodno/.test(n))||(a==="Lithuania"&&/Vilniaus/.test(n)))return "Pologne";
 if(a==="Romania"||/Chernivtsi/.test(n)||(a==="Moldova"&&!/Transn|Grigor|Camenca/.test(n)))return "Roumanie"; if(SOV.test(a))return "URSS";
 if(/Syria|Lebanon/.test(a))return "Mandats français"; if(/Iraq|Israel|Palestin|Jordan/.test(a))return "Mandats britanniques"; return FR[a]||"x";};
const G55=p=>{const {a,n}=p; if(a==="Germany")return /Brandenburg|Mecklenburg|Sachsen$|Sachsen-Anhalt|Thüringen|Berlin/.test(n)?"RDA":"RFA"; if(/Czech|Slovakia/.test(a))return "Tchécoslovaquie"; if(YOU.test(a))return "Yougoslavie"; if(SOV.test(a)||/Estonia|Latvia|Lithuania/.test(a))return "URSS"; return FR[a]||"x";};
function histo(fich,g,cadre=[-13,34,41,66],L=900){const [x0,y0,x1,y1]=cadre,p=d3.geoMercator().scale(1).translate([0,0]),a=p([x0,y1]),b=p([x1,y0]),s=L/(b[0]-a[0]),H=Math.round((b[1]-a[1])*s);p.scale(s).translate([-a[0]*s,-a[1]*s]).clipExtent([[-5,-5],[L+5,H+5]]);const path=d3.geoPath(p),m={};top.objects.r.geometries.forEach(q=>{if(!q.type)return;const k=g(q.properties);(m[k]=m[k]||[]).push(q);});
 const pays=[];for(const k in m){const f=tc.merge(top,m[k]);const c={type:"MultiPolygon",coordinates:f.coordinates.filter(c=>Math.abs(path.area({type:"Polygon",coordinates:c}))>5)};const d=lisse(path(c),.9);if(d){const z=path.centroid(c);pays.push([k,k,d,r1(z[0]),r1(z[1])]);}}
 // pays non couverts (Afrique du Nord, Proche-Orient) repris du fond actuel
 for(const f of F50){const n=f.properties.name;if(/Algeria|Tunisia|Morocco|Libya|Egypt/.test(n)){const d=lisse(path(f));if(d)pays.push([n,"x",d,0,0]);}}
 pays.sort((u,v)=>(v[1]==="x")-(u[1]==="x"));const o={L,H,s,t:p.translate(),pays};writeFileSync("site/cartes/"+fich,JSON.stringify(o));console.log(fich,L,H,pays.map(x=>x[1]).join(", "),JSON.stringify(o).length);}
histo("e1914.json",G14);histo("e1923.json",G23);histo("e1955.json",G55);
const REG=[["Catalogne",f=>f.properties.admin==="Spain"&&/Barcelona|Gerona|Lérida|Tarragona/.test(f.properties.name)],["Pays basque",f=>f.properties.admin==="Spain"&&/Gipuzkoa|Bizkaia|Álava/.test(f.properties.name)],["Écosse",f=>f.properties.geonunit==="Scotland"],["Flandre",f=>f.properties.admin==="Belgium"&&/Flanders|Antwerp|Limburg|Vlaam|West-Vl|Oost-Vl/i.test((f.properties.name||"")+(f.properties.name_nl||""))],["Corse",f=>f.properties.admin==="France"&&/Corse/.test(f.properties.name)]];
{const o=JSON.parse(readFileSync("site/cartes/europe.json")),p=d3.geoPath(d3.geoMercator().scale(o.s).translate(o.t));for(const [n,t] of REG){const l=EU.filter(t);const tt=topology({r:{type:"FeatureCollection",features:l}},1e5);const f=tc.merge(tt,tt.objects.r.geometries);f.coordinates=f.coordinates.filter(c=>Math.abs(p.area({type:"Polygon",coordinates:c}))>2);o.pays.push([n,n,lisse(p(f),.9),0,0]);console.log(n,l.length);}writeFileSync("site/cartes/regions.json",JSON.stringify(o));}
writeFileSync("ne/berlin_land.json",JSON.stringify(A1.find(f=>f.properties.admin==="Germany"&&f.properties.name==="Berlin").geometry));
