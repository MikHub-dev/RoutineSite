/* RoutineSite : les 12 scènes de l'accueil en 3D (SVG + petit moteur de projection, sans bibliothèque). */
(function(){
const F=600, D=600, NS='http://www.w3.org/2000/svg';
const RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
const f1=v=>Math.round(v*10)/10;
const L=(()=>{const v=[-.45,.75,.55],n=Math.hypot(...v);return v.map(a=>a/n)})();

function rot(p,c){const x1=p[0]*c.cy+p[2]*c.sy, z1=-p[0]*c.sy+p[2]*c.cy;return [x1,p[1]*c.cp-z1*c.sp,p[1]*c.sp+z1*c.cp];}
function proj(v,c){const s=F/(D-v[2]);return [c.x+v[0]*s,c.y-v[1]*s,s];}
const pts=P=>P.map(p=>f1(p[0])+','+f1(p[1])).join(' ');
function mix(a,b,k){return 'rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*k)).join(',')+')';}

/* primitives */
function ring(r,y,n,a0,a1,fn){const o=[];for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;o.push(fn?fn(r,a):[r*Math.cos(a),y,r*Math.sin(a)]);}return o;}
function segs(P,st,k){const o=[];k=k||1;for(let i=0;i<P.length-1;i+=k)o.push(Object.assign({t:'l',p:P.slice(i,Math.min(i+k,P.length-1)+1)},st));return o;}
function box(x,z,w,h,y0,col,alpha,edge){
  const a=w/2,y1=y0+h,o=[];
  const V=(dx,dy,dz)=>[x+dx,dy,z+dz];
  const faces=[
    [[0,1,0],[V(-a,y1,-a),V(a,y1,-a),V(a,y1,a),V(-a,y1,a)]],
    [[1,0,0],[V(a,y0,-a),V(a,y0,a),V(a,y1,a),V(a,y1,-a)]],
    [[-1,0,0],[V(-a,y0,-a),V(-a,y1,-a),V(-a,y1,a),V(-a,y0,a)]],
    [[0,0,1],[V(-a,y0,a),V(-a,y1,a),V(a,y1,a),V(a,y0,a)]],
    [[0,0,-1],[V(-a,y0,-a),V(a,y0,-a),V(a,y1,-a),V(-a,y1,-a)]]];
  for(const [n,p] of faces)o.push({t:'f',p,n,col,alpha,edge,top:n[1]===1});
  return o;
}

function Scene(svg,cfg){
  this.svg=svg;this.cfg=cfg;this.yaw=0;this.uy=0;this.up=0;this.hy=0;this.hp=0;this.thy=0;this.thp=0;
  this.g=document.createElementNS(NS,'g');svg.appendChild(this.g);
  /* Le dessin est refait à chaque image : s'il recevait l'appui, la forme touchée aurait disparu au relâchement et le navigateur n'enverrait pas de clic. */
  this.g.style.pointerEvents='none';
  if(cfg.over){const o=document.createElementNS(NS,'g');o.innerHTML=cfg.over;o.style.pointerEvents='none';svg.appendChild(o);}
  this.static=cfg.build();
  let drag=null;this.moved=false;
  svg.style.touchAction='pan-y';svg.style.cursor='grab';
  svg.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,uy:this.uy,up:this.up};this.moved=false;svg.style.cursor='grabbing';});
  window.addEventListener('pointerup',()=>{if(drag){drag=null;svg.style.cursor='grab';}});
  svg.addEventListener('pointermove',e=>{
    const r=svg.getBoundingClientRect();
    if(drag){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>8)this.moved=true;
      this.uy=drag.uy+dx*.012;this.up=Math.max(-.35,Math.min(.5,drag.up+dy*.006));}
    else{this.thy=((e.clientX-r.left)/r.width-.5)*.7;this.thp=((e.clientY-r.top)/r.height-.5)*.35;}
  });
  svg.addEventListener('pointerleave',()=>{this.thy=0;this.thp=0;});
  svg.addEventListener('click',e=>{if(this.moved){e.stopPropagation();e.preventDefault();this.moved=false;}},true);
}
Scene.prototype.frame=function(t){
  const c=this.cfg;
  this.hy+=(this.thy-this.hy)*.08;this.hp+=(this.thp-this.hp)*.08;
  const yaw=(RM?0:c.auto(t))+this.uy+this.hy+(c.yaw0||0), pit=c.pitch+this.up+this.hp;
  const C={cy:Math.cos(yaw),sy:Math.sin(yaw),cp:Math.cos(pit),sp:Math.sin(pit),x:c.cx,y:c.cy};
  const prims=this.static.concat(c.dyn?c.dyn(RM?0:t):[]);
  const items=[];
  for(const pr of prims){
    const V=pr.p.map(p=>rot(p,C));
    let d=0;for(const v of V)d+=v[2];d/=V.length;d+=(pr.b||0);
    let k=1;
    if(pr.n){const n=rot(pr.n,C),cx=V.reduce((s,v)=>s+v[0],0)/V.length,cy=V.reduce((s,v)=>s+v[1],0)/V.length,cz=V.reduce((s,v)=>s+v[2],0)/V.length;
      if(n[0]*(0-cx)+n[1]*(0-cy)+n[2]*(D-cz)<=0)continue;
      k=Math.max(0,n[0]*L[0]+n[1]*L[1]+n[2]*L[2]);}
    items.push({pr,V,d,k});
  }
  items.sort((a,b)=>a.d-b.d);
  let o='';
  for(const it of items){
    const pr=it.pr,P=it.V.map(v=>proj(v,C));
    if(pr.t==='f'){
      const fill=pr.flat?mix([10,12,18],pr.col,.45+.55*it.k):pr.top?mix(pr.col,[255,255,255],.35+.4*it.k):mix([4,20,40],pr.col,.35+.65*it.k);
      o+=`<polygon points="${pts(P)}" fill="${fill}" fill-opacity="${pr.alpha}"${pr.edge?` stroke="${pr.edge}" stroke-width=".7" stroke-opacity=".8"`:''} stroke-linejoin="round"/>`;
    }else if(pr.t==='poly'){
      o+=`<polygon points="${pts(P)}" fill="${pr.fill}"${pr.op!=null?` opacity="${pr.op}"`:''}${pr.s?` stroke="${pr.s}" stroke-opacity="${pr.so||1}"`:''}/>`;
    }else if(pr.t==='l'){
      const s=P[0][2];
      o+=`<polyline points="${pts(P)}" fill="none" stroke="${pr.s}" stroke-opacity="${pr.o==null?1:pr.o}" stroke-width="${f1((pr.w||1)*s*100)/100}" stroke-linecap="round"${pr.da?` stroke-dasharray="${pr.da}"`:''}${pr.fl?` filter="url(#${pr.fl})"`:''}/>`;
    }else if(pr.t==='b'){
      const p=P[0],r=f1(pr.r*p[2]);
      o+=`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${r}" fill="${pr.fill}"${pr.s?` stroke="${pr.s}" stroke-width="${pr.sw||1.5}"`:''}${pr.op!=null?` opacity="${pr.op}"`:''}${pr.fl?` filter="url(#${pr.fl})"`:''}/>`;
      if(pr.lab)o+=`<text x="${f1(p[0])}" y="${f1(p[1]+4*p[2])}" font-size="${f1(11*p[2])}" fill="${pr.lc||'#ffe0e7'}"${pr.lw?` font-weight="${pr.lw}"`:''} text-anchor="middle" font-family="JetBrains Mono,monospace">${pr.lab}</text>`;
    }else if(pr.t==='cap'){
      const s=(P[0][2]+P[1][2])/2,ln=pts(P);
      o+=`<polyline points="${ln}" stroke="${pr.c1}" stroke-width="${f1(pr.r*2*s)}" stroke-linecap="round" fill="none"/><polyline points="${ln}" stroke="${pr.c2}" stroke-width="${f1(pr.r*1.3*s)}" stroke-linecap="round" fill="none" opacity="${pr.o2||.8}"/>`;
      if(pr.c3){const n=pr.k||5,ax=P[1][0]-P[0][0],ay=P[1][1]-P[0][1],L2=Math.hypot(ax,ay)||1,nx=-ay/L2,ny=ax/L2,w=pr.r*.75*s;let z='';
      for(let i=0;i<=n*2;i++){const t=i/(n*2),sg=i%2?1:-1;z+=f1(P[0][0]+ax*t+nx*w*sg)+','+f1(P[0][1]+ay*t+ny*w*sg)+' ';}
      o+=`<polyline points="${z}" stroke="${pr.c3}" stroke-width="${f1(1.1*s)}" fill="none" stroke-linejoin="round" opacity=".85"/>`;}
    }else if(pr.t==='tx'){
      const p=P[0];
      o+=`<text x="${f1(p[0])}" y="${f1(p[1])}" font-size="${f1(pr.fs*p[2])}" fill="${pr.fill}" text-anchor="${pr.a||'middle'}" font-family="${pr.ff||'Inter,Arial,sans-serif'}"${pr.fw?` font-weight="${pr.fw}"`:''}${pr.op!=null?` opacity="${pr.op}"`:''}>${pr.s}</text>`;
    }
  }
  this.g.innerHTML=o;
};


const tilt=(p,ax,ay)=>{let[x,y,z]=p;const y1=y*Math.cos(ax)-z*Math.sin(ax),z1=y*Math.sin(ax)+z*Math.cos(ax);return[x*Math.cos(ay)+z1*Math.sin(ay),y1,-x*Math.sin(ay)+z1*Math.cos(ay)];};
const FY=-90;
const rotYv=(p,a)=>[p[0]*Math.cos(a)+p[2]*Math.sin(a),p[1],-p[0]*Math.sin(a)+p[2]*Math.cos(a)];
const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]];
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
/* pavé orienté : c centre, h demi-côtés, R rotation des décalages */
function obox(c,h,R,col,alpha,extra){
  R=R||(p=>p);const o=[],[a,b,d]=h;
  const F=[[[1,0,0],[[a,-b,-d],[a,-b,d],[a,b,d],[a,b,-d]]],[[-1,0,0],[[-a,-b,-d],[-a,b,-d],[-a,b,d],[-a,-b,d]]],
    [[0,1,0],[[-a,b,-d],[a,b,-d],[a,b,d],[-a,b,d]]],[[0,-1,0],[[-a,-b,-d],[-a,-b,d],[a,-b,d],[a,-b,-d]]],
    [[0,0,1],[[-a,-b,d],[-a,b,d],[a,b,d],[a,-b,d]]],[[0,0,-1],[[-a,-b,-d],[a,-b,-d],[a,b,-d],[-a,b,-d]]]];
  for(const [n,P] of F)o.push(Object.assign({t:'f',p:P.map(p=>add(c,R(p))),n:R(n),col:hex(col),alpha:alpha==null?1:alpha,flat:true},extra||{}));
  return o;
}
function floor(r,grad,col){
  const o=[{t:'poly',p:ring(r,FY,64,0,2*Math.PI),fill:`url(#${grad})`,b:-3000}];
  o.push(...segs(ring(r+4,FY,96,0,2*Math.PI),{s:col,o:.4,w:1,b:-2900,da:'2 6'},96));
  for(const rr of [40,80])o.push(...segs(ring(rr,FY,64,0,2*Math.PI),{s:col,o:.12,w:.8,b:-2950},64));
  return o;
}
/* un élève stylisé : tête, cheveux, buste, bras, jambes */
function eleve(x,z,ang,col,o){
  o=o||{};const W=p=>add(rotYv(p,ang),[x,0,z]),L=hex(col),c2=mix(L,[255,255,255],.35);
  const out=[],sea=o.assis,hipY=sea?-55:-45;
  const cap=(a,b,r,c1,c2b)=>out.push({t:'cap',p:[W(a),W(b)],r,c1,c2:c2b,o2:.55});
  for(const s of [-1,1]){
    if(sea){cap([s*6,hipY,2],[s*7,hipY,26],6,'#2b3242','#4a5468');cap([s*7,hipY,26],[s*7,FY+4,28],5.5,'#2b3242','#4a5468');}
    else cap([s*6,hipY,0],[s*7,FY+5,o.pas?s*6:0],6,'#2b3242','#4a5468');
  }
  cap([0,hipY+8,0],[0,-2,0],13,col,c2);
  const mains=o.mains||[[-16,-38,4],[16,-38,4]];
  mains.forEach((m,i)=>{const s=i?1:-1;cap([s*14,-2,0],m,4.5,col,c2);out.push({t:'b',p:[W(m)],r:4,fill:'url(#rPeau)'});});
  out.push({t:'b',p:[W([0,24,-3.5])],r:12.8,fill:'#2b2118'});
  out.push({t:'b',p:[W([0,21,0])],r:12,fill:'url(#rPeau)'});
  return out;
}
/* dé : cube tourné, avec ses points */
const PIPS={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]};
function de(c,s,ax,ay){
  const R=p=>rotYv(tilt(p,ax,0),ay),h=s/2,o=obox(c,[h,h,h],R,'#e8eeff',1);
  const fc=[[[0,1,0],1,[1,0,0],[0,0,1]],[[0,-1,0],6,[1,0,0],[0,0,1]],[[1,0,0],2,[0,1,0],[0,0,1]],[[-1,0,0],5,[0,1,0],[0,0,1]],[[0,0,1],3,[1,0,0],[0,1,0]],[[0,0,-1],4,[1,0,0],[0,1,0]]];
  for(const [n,v,u,w] of fc)for(const [a,b] of PIPS[v]){const p=[0,1,2].map(j=>n[j]*(h+.6)+u[j]*a*s*.27+w[j]*b*s*.27);o.push({t:'b',p:[add(c,R(p))],r:s*.075,fill:'#1d2a55',n:R(n)});}
  return o;
}

/* ---------- 1. Probabilités ---------- */
function probas(){
  const o=floor(118,'rFloorB','#7aa2ff');
  const B=[1,6,15,20,15,6,1];
  B.forEach((v,i)=>o.push(...obox([-8+i*17,FY+v*2,-58],[6.5,v*2,6.5],null,i===3?'#bcd0ff':'#7aa2ff',.92)));
  const P=[];for(let i=0;i<=36;i++){const x=-8+i*102/36,k=(x+8)/17-3;P.push([x,FY+40*Math.exp(-k*k/3)+10,-58]);}
  o.push(...segs(P,{s:'#dfe8ff',o:.7,w:1.4},3));
  o.push({t:'tx',p:[[43,FY+64,-58]],s:'n = 6, p = ½',fs:10,fill:'#cfdcff',ff:'ui-monospace,Menlo,monospace',b:3000});
  o.push(...eleve(-62,18,1.05,'#7aa2ff',{mains:[[-14,-36,8],[14,26,18]],pas:1}));
  return o;
}
function probasDyn(t){
  const o=[];
  [[0,0],[.5,1]].forEach(([d,k])=>{
    let u=((t*.32+d)%1);const fly=Math.min(1,u/.7);
    const x=-46+(k?70:96)*fly,z=18-30*fly*(k?1.2:.6),y=Math.max(FY+10,-18+70*Math.sin(Math.PI*fly)*(1-fly*.35)-90*fly*fly*.55);
    const sp=u<.7?u*14:9.8;
    o.push(...de([x,y,z],20,sp*.9+k,sp*1.3+k*2));
  });
  o.push({t:'tx',p:[[34,52,10]],s:'P(6) = 1/6',fs:12,fw:600,fill:'#e8eeff',b:3000});
  return o;
}
/* ---------- 2. Technologie ---------- */
const CODE=[[0,'#5fc98a',.7],[1,'#e6e6e6',.55],[1,'#7aa2ff',.8],[2,'#e6e6e6',.45],[1,'#5fc98a',.6],[0,'#ffcf6b',.5]];
function techno(){
  const o=floor(118,'rFloorG','#5fc98a');
  o.push(...obox([22,-46,0],[44,3,40],null,'#3a4150'));
  for(const [x,z] of [[-18,-34],[-18,34],[62,-34],[62,34]])o.push(...obox([x,(FY-49)/2,z],[2.5,(-49-FY)/2,2.5],null,'#2a2f3a'));
  o.push(...obox([14,-41,0],[17,2,25],null,'#9aa3b2'));
  o.push(...obox([12,-38.6,0],[11,.4,20],null,'#2a2f3a'));
  const tl=.32,hx=31,H=38,top=[hx+H*Math.sin(tl),-39+H*Math.cos(tl)];
  const S=(f,zz)=>[hx+(top[0]-hx)*f,-39+(top[1]+39)*f,zz];
  o.push({t:'f',p:[S(0,-25),S(1,-25),S(1,25),S(0,25)],n:[-Math.cos(tl),Math.sin(tl),0],col:hex('#0c1f16'),alpha:1,flat:true,b:-1});
  o.push({t:'f',p:[S(0,-25),S(0,25),S(1,25),S(1,-25)].map(p=>[p[0]+1.2,p[1],p[2]]),n:[Math.cos(tl),-Math.sin(tl),0],col:hex('#9aa3b2'),alpha:1,flat:true});
  CODE.forEach(([ind,c,len],i)=>{const f=.82-i*.13,a=S(f,-20+ind*5),b=S(f,-20+ind*5+38*len);o.push({t:'l',p:[[a[0]-.6,a[1],a[2]],[b[0]-.6,b[1],b[2]]],s:c,o:.95,w:2.2,b:3});});
  o.push(...obox([-46,-60,0],[11,2,11],null,'#4a5468'),...obox([-46,(FY-62)/2,0],[2.5,(-62-FY)/2,2.5],null,'#2a2f3a'));
  o.push(...eleve(-46,0,Math.PI/2,'#5fc98a',{assis:1,mains:[[-9,-37,40],[9,-37,40]]}));
  return o;
}
const NET=Array.from({length:7},(_,i)=>{const a=i/7*2*Math.PI;return [Math.cos(a)*66,78+12*Math.sin(3*a),Math.sin(a)*66];});
const NE=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,0],[0,3],[1,5],[2,6]];
function technoDyn(t){
  const a=t*.35,N=NET.map(p=>rotYv(p,a)),o=[];
  NE.forEach(([i,j],k)=>{o.push({t:'l',p:[N[i],N[j]],s:'#5fc98a',o:.45,w:1.2});const u=(t*.6+k*.29)%1;o.push({t:'b',p:[[N[i][0]+(N[j][0]-N[i][0])*u,N[i][1]+(N[j][1]-N[i][1])*u,N[i][2]+(N[j][2]-N[i][2])*u]],r:1.8,fill:'#d7ffe6'});});
  N.forEach((p,i)=>o.push({t:'b',p:[p],r:i===0?7:5,fill:'url(#rNoeud)',s:'#5fc98a',sw:1}));
  ['1011','0x2A','IP','01'].forEach((s,i)=>{const b=a*.7+i*Math.PI/2;o.push({t:'tx',p:[[Math.cos(b)*100,20+8*Math.sin(t+i),Math.sin(b)*100]],s,fs:11,fill:'#a8f0c6',op:.8,ff:'ui-monospace,Menlo,monospace'});});
  o.push({t:'l',p:[[0,-30,0],[0,40,0]].map(p=>rotYv(p,0)),s:'#5fc98a',o:.15,w:1,da:'2 4'});
  return o;
}
/* ---------- 3. L'orateur ---------- */
function orateur(){
  const o=floor(118,'rFloorR','#ff6b6b');
  o.push(...obox([0,FY+3,-12],[62,3,34],null,'#3a2a30'));
  const T=13;for(let i=0;i<T;i++){const a=i/T*2*Math.PI,b=(i+1)/T*2*Math.PI;o.push({t:'poly',p:[[0,118,-14],[34*Math.cos(a),FY+7,-12+26*Math.sin(a)],[34*Math.cos(b),FY+7,-12+26*Math.sin(b)]],fill:'#ffe3e3',op:.05,b:-2500});}
  o.push({t:'poly',p:ring(34,0,40,0,2*Math.PI,(r,a)=>[r*Math.cos(a),FY+6.5,-12+26*Math.sin(a)]),fill:'#ffd6d6',op:.12,b:-2400});
  o.push(...eleve(0,-14,0,'#ff6b6b',{mains:[[-10,-34,18],[26,8,20]]}));
  o.push(...obox([0,-62,8],[17,27,10],null,'#b8434f'));
  o.push(...obox([0,-33,11],[21,2,14],p=>tilt(p,-.25,0),'#ff8a8a'));
  o.push({t:'l',p:[[6,-31,18],[3,2,16]],s:'#1b1d24',o:1,w:2});
  o.push({t:'b',p:[[3,4,16]],r:3.6,fill:'#2b2f3a',s:'#9aa3b2',sw:.8});
  for(let r=0;r<2;r++)for(let i=0;i<5;i++){const a=-.6+i*.3,R=92+r*20,x=Math.sin(a)*R,z=-12+Math.cos(a)*R;
    o.push({t:'cap',p:[[x,FY+4,z],[x,FY+16,z]],r:7,c1:'#2c3140',c2:'#454d62',o2:.5},{t:'b',p:[[x,FY+26,z]],r:5.5,fill:'#3b2f2a'});}
  return o;
}
const MOTS=['clarté','rythme','voix','regard','silence','conviction'];
function orateurDyn(t){
  const o=[],M=[0,22,-6];
  for(let k=0;k<3;k++){const r=12+((t*26+k*24)%72),op=Math.max(0,.75*(1-r/86));
    const P=[],Q=[];for(let i=0;i<=14;i++){const a=-.9+1.8*i/14;P.push([M[0]+r*Math.sin(a),M[1],M[2]+r*Math.cos(a)]);Q.push([M[0],M[1]+r*Math.sin(a)*.8,M[2]+r*Math.cos(a)]);}
    o.push(...segs(P,{s:'#ff9b9b',o:op,w:1.6},2),...segs(Q,{s:'#ff9b9b',o:op*.7,w:1.2},2));}
  MOTS.forEach((s,i)=>{const b=t*.28+i/MOTS.length*2*Math.PI;o.push({t:'tx',p:[[Math.cos(b)*80,62+10*Math.sin(t*.8+i),-12+Math.sin(b)*60]],s,fs:12,fw:500,fill:'#ffd0d0',op:.85});});
  return o;
}

/* ---------- 3 ter. Le chinois ---------- */
/* Les 4 tons de « ma » : quatre rubans, une bille suit la mélodie de chacun à tour de rôle. */
const TONS=[['mā','#4fd0e0',u=>.92],['má','#5fc98a',u=>.42-.12*Math.sin(Math.PI*Math.min(1,u*1.6))+.55*u*u],['mǎ','#ffd23f',u=>.5-.5*Math.sin(Math.PI*Math.min(1,u*1.12))+.12*u],['mà','#ff7d7d',u=>1-.95*Math.pow(u,1.35)]];
function chinois(){return floor(118,'rFloorZ','#c3e86b');}
function chinoisDyn(t){
  const o=[],pas=1.7,n=Math.floor(t/pas),u=(t/pas)%1,ici=n%4,N=12;
  TONS.forEach(([s,c,h],i)=>{const actif=i===ici,x0=-88+i*46,z=24-i*16,P=k=>[x0+38*k,-34+82*h(k),z],op=actif?1:.42;
    for(let k=0;k<N;k++)o.push({t:'cap',p:[P(k/N),P((k+1)/N)],r:actif?6:4.6,c1:c,c2:c,o2:op,b:actif?200:0});
    o.push({t:'l',p:[[x0,-46,z],[x0+38,-46,z]],s:c,o:.35,w:1.5});
    o.push({t:'tx',p:[[x0+19,-66,z]],s,fs:actif?21:16,fw:700,fill:c,op:actif?1:.6,b:300});
    if(actif){const v=Math.min(1,u/.8),q=P(v);o.push({t:'b',p:[q],r:8.5,fill:'url(#rVoix)',b:3000});
      for(let w=0;w<3;w++){const r=12+((u*40+w*13)%39),op2=Math.max(0,.6*(1-(r-12)/39)),W=[];for(let a=0;a<=12;a++){const g=a/12*2*Math.PI;W.push([q[0]+r*Math.cos(g),q[1]+r*Math.sin(g),z]);}o.push(...segs(W,{s:c,o:op2,w:1.4},2));}}});
  return o;
}

/* ---------- 3 quater. Le coréen ---------- */
/* Trois lettres, ㅎ, ㅏ et ㄴ, se tracent dans l'ordre des traits, puis s'assemblent en une syllabe : 한. */
const ROND_KO=(x,y,r)=>ring(1,0,14,0,2*Math.PI,(_,a)=>[x-r*Math.sin(a),y+r*Math.cos(a)]);
const LETTRES_KO=[{c:'#ff9d8a',de:[-62,20,10],a:[-24,24,0],t:[[[-9,30],[9,30]],[[-25,18],[25,18]],ROND_KO(0,-6,15)]},
  {c:'#7fd4ff',de:[8,34,-18],a:[34,22,0],t:[[[0,38],[0,-34]],[[0,4],[20,4]]]},{c:'#ffe08a',de:[64,-14,14],a:[6,-42,0],t:[[[-28,16],[-28,-12],[32,-12]]]}];
function coreen(){return floor(118,'rFloorH','#f0cf9a');}
function coreenDyn(t){
  const o=[],u=t===0?6:t%9,k=doux(Math.max(0,Math.min(1,(u-3.8)/1.1)))*(1-doux(Math.max(0,Math.min(1,(u-8.2)/.8))));
  let rang=0;
  LETTRES_KO.forEach((l,i)=>{const flot=(1-k)*6*Math.sin(t*1.3+i*2),d=l.de.map((v,j)=>v+(l.a[j]-v)*k);d[1]+=flot;
    l.t.forEach(tr=>{const v=Math.max(0,Math.min(1,(u-rang*.55)/.5));rang++;if(!v)return;
      const n=tr.length-1,m=v*n,P=tr.slice(0,Math.floor(m)+1);if(m<n){const q=Math.floor(m),f=m-q;P.push([tr[q][0]+(tr[q+1][0]-tr[q][0])*f,tr[q][1]+(tr[q+1][1]-tr[q][1])*f]);}
      const Q=P.map(p=>[p[0]+d[0],p[1]+d[1]+8,d[2]]);
      for(let j=0;j<Q.length-1;j++)o.push({t:'cap',p:[Q[j],Q[j+1]],r:5.4,c1:l.c,c2:l.c,o2:1});
      if(v<1){const e=Q[Q.length-1];o.push({t:'b',p:[e],r:8,fill:'url(#rPinceau)',b:3000});}});});
  if(k>.9)o.push({t:'tx',p:[[4,-88,0]],s:'han',fs:20,fw:700,fill:'#f0cf9a',op:(k-.9)*10,b:300});
  return o;
}

/* ---------- 3 quinquies. La géopolitique ---------- */
/* Un globe va et vient, des Amériques à l'Asie : les terres en points, et des flux entre de grands passages et de grandes capitales. */
const TERRES=[-71,-45,-67,-36,146,-36,-65,-27,-55,-27,25,-27,115,-27,125,-27,135,-27,145,-27,-66,-18,-57,-18,-47,-18,19,-18,28,-18,47,-18,123,-18,133,-18,142,-18,-76,-9,-67,-9,-58,-9,-49,-9,-40,-9,14,-9,23,-9,32,-9,-72,0,-63,0,-54,0,18,0,27,0,36,0,117,0,-76,9,-67,9,-13,9,-4,9,5,9,14,9,23,9,32,9,41,9,50,9,77,9,-95,18,-66,18,-9,18,0,18,9,18,19,18,28,18,38,18,47,18,76,18,95,18,104,18,-105,27,-5,27,5,27,15,27,25,27,45,27,55,27,65,27,75,27,85,27,95,27,105,27,115,27,-112,36,-101,36,-90,36,-79,36,45,36,56,36,68,36,79,36,90,36,101,36,113,36,-122,45,-109,45,-96,45,-84,45,-71,45,6,45,19,45,45,45,58,45,71,45,84,45,96,45,109,45,122,45,135,45,-120,54,-105,54,-90,54,-75,54,-60,54,15,54,30,54,45,54,60,54,75,54,90,54,105,54,120,54,135,54,-150,63,-130,63,-110,63,-70,63,-50,63,10,63,30,63,50,63,70,63,90,63,110,63,130,63,150,63,170,63,-90,72,-30,72,90,72,120,72];   // longitude, latitude (Natural Earth)
const VILLES=[[-77,39],[2,49],[56,26],[116,40],[104,1],[37,56],[-48,-16],[77,28],[-80,9],[32,30]],FLUX=[[2,3],[0,1],[3,4],[8,0],[9,1],[6,1],[5,3],[7,2],[4,9]];
const surG=(lo,la,r,a)=>{const f=la*Math.PI/180,l=lo*Math.PI/180+a;return [r*Math.cos(f)*Math.sin(l),r*Math.sin(f),r*Math.cos(f)*Math.cos(l)];};
function geopolitique(){return [{t:'b',p:[[0,0,0]],r:102,fill:'url(#rGlobe)',b:-900}];}
function geopolitiqueDyn(t){
  const o=[],a=-.45+1.05*Math.sin(t*.16),R=102,vu=p=>Math.max(0,Math.min(1,(p[2]+12)/40));
  for(let i=0;i<TERRES.length;i+=2){const p=surG(TERRES[i],TERRES[i+1],R,a),v=vu(p);if(v>0)o.push({t:'b',p:[p],r:4.6,fill:'#e58bd6',op:.25+.6*v});}
  VILLES.forEach(([x,y])=>{const p=surG(x,y,R+2,a),v=vu(p);if(v>0)o.push({t:'b',p:[p],r:5.4,fill:'#fff',op:v,b:60});});
  FLUX.forEach(([i,j],k)=>{const A=surG(...VILLES[i],1,a),B=surG(...VILLES[j],1,a),N=14,P=[];
    for(let q=0;q<=N;q++){const u=q/N,m=[0,1,2].map(d=>A[d]+(B[d]-A[d])*u),n=Math.hypot(...m)||1,h=R+2+26*Math.sin(Math.PI*u);P.push(m.map(v=>v/n*h));}
    const v=Math.min(vu(P[0]),vu(P[N]));if(v<=0)return;
    o.push(...segs(P,{s:'#ffd98a',o:.55*v,w:1.8,b:80},1));
    const u=((t*.35+k*.37)%1)*N,q=Math.min(N-1,Math.floor(u)),f=u-q;o.push({t:'b',p:[[0,1,2].map(d=>P[q][d]+(P[q+1][d]-P[q][d])*f)],r:5,fill:'#ffe9b8',op:v,b:120});});
  return o;
}

/* ---------- 3 sexies. Créer une IA ---------- */
/* Un réseau de neurones à quatre couches : toutes les 6 secondes, des signaux le traversent et l'une des réponses s'allume. */
const COUCHES=[4,5,5,3].map((n,c,C)=>Array.from({length:n},(_,i)=>[(c-(C.length-1)/2)*58,(i-(n-1)/2)*36,24*Math.sin(i*2.1+c*1.3)]));
function reseauIA(){const o=[];for(let c=1;c<4;c++)COUCHES[c-1].forEach(a=>COUCHES[c].forEach(b=>o.push({t:'l',p:[a,b],s:'#a0d8ff',o:.5,w:1.4,b:-500})));return o;}
function reseauIADyn(t){
  const o=[],T=6,u=(t%T)/T*4.4,gagne=Math.floor(t/T)%3;   // u : 0 à 3, le signal avance d'une couche à l'autre ; ensuite, la réponse reste allumée
  COUCHES.forEach((L,c)=>L.forEach((p,i)=>{
    const ici=Math.max(0,1-Math.abs(u-c)*1.5),fin=c===3&&i===gagne?Math.max(0,Math.min(1,(u-2.8)*3))*Math.max(0,Math.min(1,(4.4-u)*3)):0,k=Math.max(ici*(.5+.5*Math.abs(Math.sin(i*3+c+gagne))),fin);
    if(k>.05)o.push({t:'b',p:[p],r:9+9*k,fill:fin>.05?'#ffd98a':'#a0d8ff',op:.22*k,b:20});
    o.push({t:'b',p:[p],r:9,fill:fin>.5?'url(#rReponse)':'url(#rNeurone)',op:.75+.25*k,b:60});}));
  const c=Math.floor(u);
  if(c<3)COUCHES[c].forEach((a,i)=>COUCHES[c+1].forEach((b,j)=>{if((i*2+j+gagne)%3)return;const v=u-c;o.push({t:'b',p:[[0,1,2].map(d=>a[d]+(b[d]-a[d])*v)],r:2.8,fill:'#eaf7ff',op:Math.min(1,4*v,4*(1-v)),b:90});}));
  return o;
}

/* ---------- 3 bis. L'articulation ---------- */
/* Une grande bouche qui forme les sons un par un ; la langue suit, et chaque syllabe sort bien détachée. */
const SONS=[['CHA',1,.0],['SSÉ',.35,.3],['TRI',.3,.9],['KO',.75,.2],['PA',1,.1],['PLU',.25,.6]];   // syllabe, ouverture de la bouche, langue levée
function articulation(){return floor(118,'rFloorO','#ff9f5a');}
function articulationDyn(t){
  const o=[],pas=1.5,n=Math.floor(t/pas),u=(t/pas)%1,S=SONS[n%SONS.length],A=SONS[(n+SONS.length-1)%SONS.length];
  const k=doux(Math.min(1,u/.3)),f=u>.7?1-.55*doux((u-.7)/.3):1,g=i=>(A[i]*(i===1?.45:1)+(S[i]-A[i]*(i===1?.45:1))*k)*f;
  const ouv=8+34*g(1),lar=60-14*(S[0]==='KO'||S[0]==='PLU'?k*f:0),cy=2,N=22,z=x=>16-(x/60)*(x/60)*26;
  const P=(a,r,h)=>{const x=Math.cos(a)*(lar+r),y=Math.sin(a);return [x,cy+y*(ouv+h),z(x)];};
  o.push({t:'poly',p:ring(1,0,N*2,0,2*Math.PI,(r,a)=>{const q=P(a,0,0);return [q[0],q[1],q[2]-8];}),fill:'#3a0f14',b:-400});
  const dents=(s)=>{for(let i=-3;i<=3;i++){const x=i*11.5,h=ouv*Math.sqrt(Math.max(0,1-(x/lar)*(x/lar))),y1=cy+s*h,y0=cy+s*Math.max(1.5,h-11);
    o.push({t:'poly',p:[[x-5.2,y1,z(x)-5],[x+5.2,y1,z(x)-5],[x+4.8,y0,z(x)-5],[x-4.8,y0,z(x)-5]],fill:'#fff6ea',op:s>0?1:.85,b:-300});}};
  const l=g(2),ly=cy-ouv*.62+ouv*.95*l;
  o.push({t:'poly',p:ring(1,0,28,0,2*Math.PI,(r,a)=>[Math.cos(a)*lar*.52,ly+Math.sin(a)*Math.min(12,ouv*.42),z(0)-7]),fill:'#ff7f8c',b:-350});
  dents(1);dents(-1);
  for(let i=0;i<N;i++){const a=i/N*2*Math.PI,b=(i+1)/N*2*Math.PI,haut=Math.sin((a+b)/2)>0,arc=haut?4*Math.abs(Math.cos((a+b)/2)):0;
    o.push({t:'cap',p:[P(a,5,6+arc),P(b,5,6+arc)],r:haut?8:9.5,c1:'#a8323f',c2:'#f0707a',o2:.6,b:100});}
  /* ondes et syllabes qui sortent, l'une après l'autre */
  for(let w=0;w<3;w++){const r=74+((t*22+w*16)%48),op=Math.max(0,.6*(1-(r-74)/48));
    for(const s of [-1,1]){const W=[];for(let i=0;i<=10;i++){const a=-.5+i/10;W.push([s*r*Math.cos(a),cy+r*Math.sin(a),-4]);}o.push(...segs(W,{s:'#ffc08f',o:op,w:1.8},2));}}
  for(let j=0;j<3;j++){const q=SONS[(n-j+SONS.length*2)%SONS.length],v=(u+j)/3,op=v<.1?v*10:v>.8?(1-v)*5:1;
    o.push({t:'tx',p:[[-74+148*v,66+16*Math.sin(Math.PI*v),24]],s:q[0],fs:15.5,fw:700,fill:j?'#ffd3b0':'#fff',op:f1(op*10)/10,b:3000});}
  /* trois vitesses : très lent, moyen, normal */
  for(let i=0;i<3;i++){const vit=[.18,.34,.6][i],x0=-42,x=x0+84*((t*vit)%1),y=FY+14,zz=30-i*26;
    o.push({t:'l',p:[[x0,y,zz],[42,y,zz]],s:'#ff9f5a',o:.35,w:1.6},{t:'b',p:[[x,y,zz]],r:5,fill:'url(#rBille)'});}
  return o;
}

/* ---------- 4. La quantique ---------- */
/* Un électron en nuage : s → p → d (onde stationnaire), un photon qui l'excite, puis la mesure le réduit à un point. */
const QA=[20,14,0], QN=300, QT=12;           // centre de l'atome, nombre de points du nuage, durée du cycle (s)
const VIO=[181,140,255], CYA=[96,222,255];
const QPTS=(()=>{let g=7;const r=()=>(g=(g*16807)%2147483647)/2147483647;
  const boule=()=>{const a=r()*2*Math.PI,c=2*r()-1,s=Math.sqrt(1-c*c),k=Math.cbrt(r());return [k*s*Math.cos(a),k*c,k*s*Math.sin(a)];};
  return Array.from({length:QN},(_,i)=>{
    const a=boule(),n=Math.hypot(...a)||1,R=30+12*r(),lp=i%2?1:-1,q=i%4,ang=Math.PI/4+q*Math.PI/2,b=boule(),c=boule();
    const lx=b[0]*27,ly=b[1]*14;
    return {s:[a[0]/n*R,a[1]/n*R,a[2]/n*R], cs:0,
      p:[c[0]*21,lp*36+c[1]*31,c[2]*21], cp:lp>0?0:1,
      d:[Math.cos(ang)*40+lx*Math.cos(ang)-ly*Math.sin(ang), Math.sin(ang)*40+lx*Math.sin(ang)+ly*Math.cos(ang), b[2]*13], cd:q%2,
      f:r()*6.28};
  });})();
const doux=k=>k*k*(3-2*k);
function quantEtat(u){
  if(u<3)return ['s','s',0];   if(u<4)return ['s','p',u-3];
  if(u<6)return ['p','p',0];   if(u<7)return ['p','d',u-6];
  if(u<9.2)return ['d','d',0]; if(u<9.6)return ['d','m',(u-9.2)/.4];
  if(u<10.8)return ['m','m',0];return ['m','s',(u-10.8)/1.2];
}
function quantique(){
  const o=floor(118,'rFloorV','#b58cff');
  o.push(...eleve(-70,22,1.25,'#b58cff',{mains:[[-14,-36,8],[10,10,30]],pas:1}));
  return o;
}
function quantDyn(t){
  if(RM)t=8;
  const o=[],u=t%QT,[A,B,k0]=quantEtat(u),k=doux(Math.max(0,Math.min(1,k0))),spin=t*.7;
  const M=add(QA,[16,24,10]);                                   // là où la mesure trouve l'électron
  const mesure=u>=9.6&&u<10.8, um=(u-9.6)/1.2;
  /* le sol : interférences de deux sources */
  for(const R of [22,36,50,64,78,92,106]){
    const P=[];for(let i=0;i<=48;i++){const a=i/48*2*Math.PI,x=R*Math.cos(a),z=R*Math.sin(a);
      const h=(Math.sin(Math.hypot(x+34,z)*.22-t*3.4)+Math.sin(Math.hypot(x-34,z)*.22-t*3.4))/2;
      P.push([x,FY+8+h*8,z]);
      if(i%2===0&&i<48&&h>.45)o.push({t:'b',p:[[x,FY+8+h*8,z]],r:.8+h*1.3,fill:'#efe4ff',op:f1(h),b:-1900});}
    o.push({t:'l',p:P,s:'#b58cff',o:.42,w:1,b:-2000});
  }
  o.push({t:'b',p:[QA],r:mesure?30:66,fill:'url(#rAura)',b:-120});
  /* noyau */
  [[0,0,0],[4,2,1],[-4,1,2],[1,-4,2],[-1,4,-2],[3,-2,-3],[-3,-3,-1]].forEach((d,i)=>
    o.push({t:'b',p:[add(QA,[d[0]+.7*Math.sin(t*9+i),d[1]+.7*Math.cos(t*8+i*2),d[2]])],r:3.6,fill:`url(#${i%2?'rNeutron':'rProton'})`}));
  /* le nuage de l'électron */
  QPTS.forEach((q,i)=>{
    const pos=n=>n==='m'?M:add(QA,rotYv(q[n].map(v=>v*1.15),spin));
    const col=n=>n==='m'?[255,240,190]:q['c'+n]?CYA:VIO;
    if(A==='m'&&B==='m')return;
    const a=pos(A),b=pos(B),j=1.4*Math.sin(t*5+q.f);
    const p=[a[0]+(b[0]-a[0])*k+j*(1-(B==='m'?k:0)),a[1]+(b[1]-a[1])*k+j*.7,a[2]+(b[2]-a[2])*k];
    o.push({t:'b',p:[p],r:1.55+(i%7===0?1.1:0),fill:mix(col(A),col(B),k),op:f1(.55+.45*Math.abs(Math.sin(t*2.3+q.f*3)))});
  });
  /* la mesure : un seul point et une onde de choc */
  if(mesure){
    o.push({t:'b',p:[M],r:22*(1-um*.5),fill:'url(#rFlash)',b:60},{t:'b',p:[M],r:5,fill:'#fff8dc',b:80});
    for(let n=0;n<3;n++){const w=um*1.5-n*.22;if(w<=0||w>=1)continue;const r=8+w*70;
      o.push({t:'l',p:ring(r,0,48,0,2*Math.PI,(r,a)=>[M[0]+r*Math.cos(a),M[1]+r*Math.sin(a),M[2]]),s:'#fff0b8',o:f1((1-w)*.9),w:2.2,b:40});
      o.push({t:'l',p:ring(20+w*95,FY+4,64,0,2*Math.PI),s:'#fff0b8',o:f1((1-w)*.7),w:1.6,b:-1800});}
  }
  /* les photons lancés par l'élève */
  const H=add(rotYv([10,10,30],1.25),[-70,0,22]);
  for(const d of [2,5]){
    const q=(u-d)/1.05; if(q>0&&q<1.3){const P=[];
      for(let i=0;i<=26;i++){const s=q-.34+.34*i/26;if(s<0||s>1)continue;const e=Math.sin(Math.PI*i/26);
        P.push([H[0]+(QA[0]-H[0])*s,H[1]+(QA[1]-H[1])*s+9*e*Math.sin(s*52),H[2]+(QA[2]-H[2])*s]);}
      if(P.length>1)o.push({t:'l',p:P,s:'#ffd35c',o:.35,w:6,b:70},{t:'l',p:P,s:'#fff3c4',o:1,w:2,b:71});}
    const x=(u-d-1)/.5; if(x>0&&x<1)o.push({t:'b',p:[QA],r:18+x*44,fill:'url(#rFlash)',op:f1(1-x),b:-60});
  }
  /* les mots et la légende */
  ['onde','photon','spin','qubit'].forEach((s,i)=>{const b=t*.3+i*Math.PI/2+.6;o.push({t:'tx',p:[[Math.cos(b)*102,-24+9*Math.sin(t+i*1.7),Math.sin(b)*96]],s,fs:11,fill:'#dccbff',op:.8,ff:'ui-monospace,Menlo,monospace'});});
  o.push({t:'tx',p:[[QA[0],108,0]],s:mesure?'mesure : un seul point !':'superposition',fs:12,fw:600,fill:mesure?'#fff0b8':'#efe4ff',b:3000});
  return o;
}

/* ---------- 5. Le maximum avec le minimum ---------- */
/* Un relief à deux sommets : trois billes montent toujours dans la direction qui monte le plus. L'une se fait piéger par la petite colline. */
const relief=(x,z)=>150*Math.exp(-((x-22)**2+(z+12)**2)/1500)+66*Math.exp(-((x+48)**2+(z-34)**2)/620);
const surRelief=(x,z,e)=>[x,FY+3+relief(x,z)+(e||0),z];
const CHEMINS=[[88,42],[6,-92],[-84,58]].map(([x,z])=>{const P=[[x,z]];
  for(let i=0;i<400;i++){const e=.5,gx=relief(x+e,z)-relief(x-e,z),gz=relief(x,z+e)-relief(x,z-e),n=Math.hypot(gx,gz);if(n<.02)break;const p=Math.min(1.6,n*3);x+=gx/n*p;z+=gz/n*p;P.push([x,z]);}
  return P;});
function maximum(){
  const o=floor(118,'rFloorY','#ffd23f'),R=104,bas=[92,78,20],haut=[255,226,120];
  for(let k=-6;k<=6;k++)for(const sens of [0,1]){
    const c=k*16,m=Math.sqrt(Math.max(0,R*R-c*c));let P=null;
    for(let i=0;i<=24;i++){const u=-m+2*m*i/24,q=sens?surRelief(u,c):surRelief(c,u);
      if(P)o.push({t:'l',p:[P,q],s:mix(bas,haut,Math.min(1,((P[1]+q[1])/2-FY)/130)),o:.8,w:1.1});P=q;}
  }
  return o;
}
function maxDyn(t){
  if(RM)t=8;
  const o=[],u=t%11,k=doux(Math.min(1,u/6.5)),fin=u>6.7,H=CHEMINS[0][CHEMINS[0].length-1];
  CHEMINS.forEach((P,i)=>{const n=Math.round(k*(P.length-1)),c=i===2?'#7fb0ff':'#ff7088';
    if(n>1)o.push({t:'l',p:P.slice(0,n+1).map(q=>surRelief(q[0],q[1],3)),s:c,o:.95,w:2.6,b:30});
    o.push({t:'b',p:[surRelief(P[n][0],P[n][1],6)],r:6,fill:c,s:'#fff',sw:1.2,b:40});});
  const S=surRelief(H[0],H[1],0);
  if(fin){const w=(u-6.7)/4.3;for(let i=0;i<3;i++){const q=w*1.6-i*.2;if(q>0&&q<1)o.push({t:'l',p:ring(8+q*46,0,40,0,2*Math.PI,(r,a)=>[S[0]+r*Math.cos(a),S[1]+6,S[2]+r*Math.sin(a)]),s:'#fff0b8',o:f1((1-q)*.9),w:2,b:50});}}
  o.push({t:'tx',p:[[S[0],S[1]+24,S[2]]],s:fin?'le maximum !':'?',fs:fin?13:18,fw:700,fill:'#fff0b8',b:3000});
  if(fin){const L2=CHEMINS[2][CHEMINS[2].length-1];o.push({t:'tx',p:[surRelief(L2[0]-14,L2[1],12)],s:'piégée',a:'end',fs:11,fw:600,fill:'#bcd4ff',b:3000});}
  return o;
}

/* ---------- 6. L'économie ---------- */
/* Des piles de pièces qui grandissent ; au-dessus, l'offre et la demande se croisent au prix d'équilibre. */
const PILES=[[-6,-40,3],[22,-40,5],[50,-40,7],[78,-40,10]];
function economie(){
  const o=floor(118,'rFloorC','#4fd0e0');
  o.push(...eleve(-62,20,1.05,'#4fd0e0',{mains:[[-14,-36,8],[16,16,20]],pas:1}));
  return o;
}
function piece(x,y,z,r,b){
  return [{t:'poly',p:ring(r,0,20,0,2*Math.PI,(r,a)=>[x+r*Math.cos(a),y,z+r*Math.sin(a)]),fill:'#9a6b16',b:b},
    {t:'poly',p:ring(r,0,20,0,2*Math.PI,(r,a)=>[x+r*Math.cos(a),y+4,z+r*Math.sin(a)]),fill:'#ffd76a',s:'#b98420',b:b+1}];
}
function ecoDyn(t){
  if(RM)t=7;
  const o=[],u=t%11,k=Math.min(1,u/5);
  PILES.forEach(([x,z,n])=>{const m=n*k;for(let i=0;i<Math.ceil(m);i++){const chute=i>=Math.floor(m)?(1-(m-i))*26:0;o.push(...piece(x,FY+2+i*6.5+chute,z,11,i*4));}});
  const X=f=>-28+f*112,Y=f=>16+f*74,Z=10,w=doux(Math.max(0,Math.min(1,(u-3)/3)));
  o.push({t:'l',p:[[X(0),Y(1.08),Z],[X(0),Y(0),Z],[X(1.05),Y(0),Z]],s:'#cfeff4',o:.7,w:1.6,b:200});
  const trait=(f,c)=>{const P=[];for(let i=0;i<=20;i++){const q=.08+.84*i/20*w;P.push([X(q),Y(f(q)),Z]);}o.push({t:'l',p:P,s:c,o:.95,w:3,b:210});};
  if(w>0){trait(q=>q,'#ffb35c');trait(q=>1-q,'#4fd0e0');}
  if(u>6.2){const q=Math.min(1,(u-6.2)/.8);o.push({t:'b',p:[[X(.5),Y(.5),Z]],r:4+5*q,fill:'#fff',b:230});
    for(let n=0;n<2;n++){const e=((u-6.2)*.6+n*.5)%1;o.push({t:'l',p:ring(8+e*26,0,32,0,2*Math.PI,(r,a)=>[X(.5)+r*Math.cos(a),Y(.5)+r*Math.sin(a),Z]),s:'#fff',o:f1((1-e)*.7),w:1.6,b:220});}
    o.push({t:'tx',p:[[X(.5),Y(1.2),Z]],s:'équilibre',fs:13,fw:700,fill:'#e6fbff',b:3000});}
  return o;
}

/* Un escalier de quatre marches, une par matière ; elles s'allument l'une après l'autre, dans un ordre libre, et le drapeau se lève. */
const MARCHES=[['#7aa2ff','∑'],['#5fc98a','⚗'],['#ff9f5a','◍'],['#ff8fb8','✒']],ORDRES=[[0,1,2,3],[2,0,3,1],[3,1,0,2]];
const rvb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
function premiere(){
  const o=floor(118,'rFloorP','#ff8fb8');
  o.push(...eleve(-70,26,1.05,'#ff8fb8',{mains:[[-14,-36,8],[16,16,20]],pas:1}));
  return o;
}
function premiereDyn(t){
  if(RM)t=9.5;
  const o=[],T=11,u=t%T,ordre=ORDRES[Math.floor(t/T)%3];
  let faites=0;
  MARCHES.forEach(([c,s],i)=>{
    const debut=.8+ordre.indexOf(i)*1.9,k=doux(Math.max(0,Math.min(1,(u-debut)/.9))),h=22*(i+1),x=-24+i*33;
    if(k>=1)faites++;
    o.push(...box(x,-20,31,h,FY,rvb(c),.28+.72*k,c));
    o.push({t:'tx',p:[[x,FY+h+16+3*Math.sin(t*1.6+i)*k,-20]],s,fs:17,fw:700,fill:k>.5?'#fff':c,b:3000});
  });
  const l=doux(Math.max(0,Math.min(1,(u-8.2)/.8))),x=75,y=FY+88,z=-32;
  o.push({t:'l',p:[[x,y,z],[x,y+58,z]],s:'#e6e9f2',o:.9,w:2.6,b:60});
  const Y=y+14+30*l,f=n=>4*Math.sin(t*4+n);
  o.push({t:'poly',p:[[x,Y,z],[x+17,Y+f(0)*l,z],[x+34,Y+f(1)*l,z],[x+34,Y+15+f(1)*l,z],[x+17,Y+15+f(0)*l,z],[x,Y+15,z]],fill:faites===4?'#ffd23f':'#6a7084',b:80});
  return o;
}

/* Un temple à quatre colonnes, une par matière ; elles s'élèvent l'une après l'autre, puis le toit se pose et s'illumine. */
const COLONNES=[['#7aa2ff','∫'],['#5fc98a','λ'],['#ff9f5a','◍'],['#b58cff','Φ']];
function terminale(){
  const o=floor(118,'rFloorT','#7fe0c0');
  o.push(...eleve(-74,34,1.05,'#7fe0c0',{mains:[[-14,-36,8],[16,16,20]],pas:1}));
  return o;
}
function terminaleDyn(t){
  if(RM)t=9.8;
  const o=[],T=11,u=t%T,ordre=ORDRES[Math.floor(t/T)%3],Z=-20;
  o.push(...box(26,Z,146,8,FY,rvb('#7fe0c0'),.5,'#7fe0c0'));
  let faites=0;
  COLONNES.forEach(([c,s],i)=>{
    const debut=.8+ordre.indexOf(i)*1.9,k=doux(Math.max(0,Math.min(1,(u-debut)/.9))),h=10+66*k,x=-28+i*36;
    if(k>=1)faites++;
    o.push(...box(x,Z,17,h,FY+8,rvb(c),.28+.72*k,c));
    o.push({t:'tx',p:[[x,FY+8+h*.5,Z+14]],s,fs:16,fw:700,fill:k>.5?'#fff':c,b:3000});
  });
  const l=doux(Math.max(0,Math.min(1,(u-8.2)/.9))),y=FY+84+34*(1-l),plein=faites===4&&l>=1;
  if(l>0){
    o.push({t:'poly',p:[[-46,y,Z+12],[98,y,Z+12],[98,y+9,Z+12],[-46,y+9,Z+12]],fill:'#2f7d68',s:'#7fe0c0',o:l,b:90});
    o.push({t:'poly',p:[[-50,y+9,Z+12],[102,y+9,Z+12],[26,y+44,Z+12]],fill:plein?'#ffd23f':'#7fe0c0',s:'#e8fff7',o:l,b:95});
  }
  return o;
}

const DEFS={
terminale:`<radialGradient id="rFloorT"><stop offset="0" stop-color="#7fe0c0" stop-opacity=".34"/><stop offset="1" stop-color="#7fe0c0" stop-opacity=".03"/></radialGradient>`,
premiere:`<radialGradient id="rFloorP"><stop offset="0" stop-color="#ff8fb8" stop-opacity=".34"/><stop offset="1" stop-color="#ff8fb8" stop-opacity=".03"/></radialGradient>`,
economie:`<radialGradient id="rFloorC"><stop offset="0" stop-color="#4fd0e0" stop-opacity=".34"/><stop offset="1" stop-color="#4fd0e0" stop-opacity=".03"/></radialGradient>`,
chinois:`<radialGradient id="rFloorZ"><stop offset="0" stop-color="#c3e86b" stop-opacity=".32"/><stop offset="1" stop-color="#c3e86b" stop-opacity=".03"/></radialGradient>
<radialGradient id="rVoix" cx=".35" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#e9ffc0"/><stop offset="1" stop-color="#6f8f2c"/></radialGradient>`,
coreen:`<radialGradient id="rFloorH"><stop offset="0" stop-color="#f0cf9a" stop-opacity=".32"/><stop offset="1" stop-color="#f0cf9a" stop-opacity=".03"/></radialGradient>
<radialGradient id="rPinceau" cx=".35" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#ffe9c8"/><stop offset="1" stop-color="#9a7440"/></radialGradient>`,
ia:`<radialGradient id="rNeurone" cx=".35" cy=".3"><stop offset="0" stop-color="#f2fbff"/><stop offset=".5" stop-color="#a0d8ff"/><stop offset="1" stop-color="#2b5f86"/></radialGradient>
<radialGradient id="rReponse" cx=".35" cy=".3"><stop offset="0" stop-color="#fffaf0"/><stop offset=".5" stop-color="#ffd98a"/><stop offset="1" stop-color="#8a6420"/></radialGradient>`,
geopolitique:`<radialGradient id="rGlobe" cx=".36" cy=".3"><stop offset="0" stop-color="#3a3f7a"/><stop offset=".65" stop-color="#1c1f45"/><stop offset="1" stop-color="#0e1028"/></radialGradient>`,
maximum:`<radialGradient id="rFloorY"><stop offset="0" stop-color="#ffd23f" stop-opacity=".32"/><stop offset="1" stop-color="#ffd23f" stop-opacity=".03"/></radialGradient>`,
quantique:`<radialGradient id="rFloorV"><stop offset="0" stop-color="#b58cff" stop-opacity=".42"/><stop offset="1" stop-color="#b58cff" stop-opacity=".03"/></radialGradient>
<radialGradient id="rAura"><stop offset="0" stop-color="#b58cff" stop-opacity=".55"/><stop offset=".55" stop-color="#60deff" stop-opacity=".14"/><stop offset="1" stop-color="#60deff" stop-opacity="0"/></radialGradient>
<radialGradient id="rFlash"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".35" stop-color="#ffe08a" stop-opacity=".7"/><stop offset="1" stop-color="#ffe08a" stop-opacity="0"/></radialGradient>
<radialGradient id="rProton" cx=".35" cy=".3"><stop offset="0" stop-color="#ffe9e3"/><stop offset=".55" stop-color="#ff8d7a"/><stop offset="1" stop-color="#7d2a1e"/></radialGradient>
<radialGradient id="rNeutron" cx=".35" cy=".3"><stop offset="0" stop-color="#f1f3fa"/><stop offset=".55" stop-color="#9aa3bd"/><stop offset="1" stop-color="#3a4158"/></radialGradient>`,
probas:`<radialGradient id="rFloorB"><stop offset="0" stop-color="#7aa2ff" stop-opacity=".4"/><stop offset="1" stop-color="#7aa2ff" stop-opacity=".03"/></radialGradient>`,
techno:`<radialGradient id="rFloorG"><stop offset="0" stop-color="#5fc98a" stop-opacity=".35"/><stop offset="1" stop-color="#5fc98a" stop-opacity=".03"/></radialGradient>
<radialGradient id="rNoeud" cx=".35" cy=".3"><stop offset="0" stop-color="#e9fff1"/><stop offset=".5" stop-color="#5fc98a"/><stop offset="1" stop-color="#1d5a3a"/></radialGradient>`,
articulation:`<radialGradient id="rFloorO"><stop offset="0" stop-color="#ff9f5a" stop-opacity=".34"/><stop offset="1" stop-color="#ff9f5a" stop-opacity=".03"/></radialGradient>
<radialGradient id="rBille" cx=".35" cy=".3"><stop offset="0" stop-color="#fff1e2"/><stop offset=".5" stop-color="#ff9f5a"/><stop offset="1" stop-color="#8a4310"/></radialGradient>`,
orateur:`<radialGradient id="rFloorR"><stop offset="0" stop-color="#ff6b6b" stop-opacity=".35"/><stop offset="1" stop-color="#ff6b6b" stop-opacity=".03"/></radialGradient>`};
const PEAU='<radialGradient id="rPeau" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#ffe2c8"/><stop offset=".6" stop-color="#e9b48c"/><stop offset="1" stop-color="#9a6a48"/></radialGradient>';
const CFG={
  terminale:{build:terminale,dyn:terminaleDyn,pitch:.3,cx:176,cy:182,yaw0:-.12,auto:t=>.32*Math.sin(t*.24)},
  premiere:{build:premiere,dyn:premiereDyn,pitch:.34,cx:176,cy:182,yaw0:-.12,auto:t=>.36*Math.sin(t*.24)},
  economie:{build:economie,dyn:ecoDyn,pitch:.36,cx:172,cy:178,yaw0:-.1,auto:t=>.35*Math.sin(t*.24)},
  probas:{build:probas,dyn:probasDyn,pitch:.36,cx:180,cy:168,yaw0:-.35,auto:t=>.45*Math.sin(t*.3)},
  techno:{build:techno,dyn:technoDyn,pitch:.36,cx:180,cy:172,yaw0:.3,auto:t=>.4*Math.sin(t*.27)},
  orateur:{build:orateur,dyn:orateurDyn,pitch:.34,cx:180,cy:172,auto:t=>.45*Math.sin(t*.25)},
  chinois:{build:chinois,dyn:chinoisDyn,pitch:.2,cx:180,cy:180,auto:t=>.38*Math.sin(t*.25)},
  coreen:{build:coreen,dyn:coreenDyn,pitch:.18,cx:180,cy:180,auto:t=>.36*Math.sin(t*.25)},
  ia:{build:reseauIA,dyn:reseauIADyn,pitch:.16,cx:180,cy:180,yaw0:-.2,auto:t=>.38*Math.sin(t*.25)},
  geopolitique:{build:geopolitique,dyn:geopolitiqueDyn,pitch:.3,cx:180,cy:182,auto:t=>.12*Math.sin(t*.3)},
  articulation:{build:articulation,dyn:articulationDyn,pitch:.16,cx:180,cy:178,auto:t=>.42*Math.sin(t*.26)},
  maximum:{build:maximum,dyn:maxDyn,pitch:.42,cx:180,cy:186,auto:t=>.5*Math.sin(t*.22)},
  quantique:{build:quantique,dyn:quantDyn,pitch:.34,cx:180,cy:180,auto:t=>.4*Math.sin(t*.23)}
};
const scenes=[];
document.querySelectorAll('svg[data-3d]').forEach(svg=>{
  const k=svg.getAttribute('data-3d');
  const d=document.createElementNS(NS,'defs');d.innerHTML=DEFS[k]+PEAU;svg.insertBefore(d,svg.firstChild);
  scenes.push(new Scene(svg,CFG[k]));
});
const t0=performance.now();let vis=true;
document.addEventListener('visibilitychange',()=>{vis=!document.hidden;});
function loop(now){if(vis){const t=Math.max(0,(now-t0)/1000);for(const s of scenes){const r=s.svg.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)s.frame(t);}}requestAnimationFrame(loop);}
scenes.forEach(s=>s.frame(0));requestAnimationFrame(loop);
})();
