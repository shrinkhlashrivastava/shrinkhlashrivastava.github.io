// Plants for the living window. Every leaf, branch and texture is made by code, no image files.
// Leaves of one kind are drawn together (instancing), with colour, normal and roughness maps (PBR).
window.ShriPlants=(T,rnd)=>{
const V=(x,y,z)=>new T.Vector3(x,y,z), uni={uT:{value:0},uW:{value:0},uL:{value:.1},uS:{value:V(-.27,.58,.77)},uSI:{value:1},uN:{value:0}};
const cv=(n,m=n)=>{const c=document.createElement('canvas');c.width=n;c.height=m;return[c,c.getContext('2d')]};
const map=(c,col)=>{const t=new T.CanvasTexture(c);if(col)t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};
// turn a height drawing into a normal map
function normal(c,k=2){const w=c.width,h=c.height,s=c.getContext('2d').getImageData(0,0,w,h).data,[o,x]=cv(w,h),d=x.createImageData(w,h),H=(a,b)=>s[(Math.min(h-1,Math.max(0,b))*w+Math.min(w-1,Math.max(0,a)))*4]/255;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const a=(H(i-1,j)-H(i+1,j))*k,b=(H(i,j+1)-H(i,j-1))*k,l=1/Math.hypot(a,b,1),q=(j*w+i)*4;d.data[q]=(a*l*.5+.5)*255;d.data[q+1]=(b*l*.5+.5)*255;d.data[q+2]=(l*.5+.5)*255;d.data[q+3]=255}x.putImageData(d,0,0);return map(o)}
// outlines, drawn base at the bottom, in a 256 square
const N=256,OUT={
 ovate:x=>{x.moveTo(128,254);x.bezierCurveTo(40,214,22,110,128,3);x.bezierCurveTo(234,110,216,214,128,254)},
 heart:x=>{x.moveTo(128,226);x.bezierCurveTo(104,262,10,250,12,164);x.bezierCurveTo(14,92,92,62,130,2);x.bezierCurveTo(160,62,242,92,244,164);x.bezierCurveTo(246,250,152,262,128,226)},
 ivy:x=>{x.moveTo(128,232);x.bezierCurveTo(108,254,60,252,44,222);x.quadraticCurveTo(54,206,6,176);x.quadraticCurveTo(50,166,66,140);x.quadraticCurveTo(58,104,34,84);x.quadraticCurveTo(84,90,98,76);x.quadraticCurveTo(118,40,128,3);x.quadraticCurveTo(138,40,158,76);x.quadraticCurveTo(172,90,222,84);x.quadraticCurveTo(198,104,190,140);x.quadraticCurveTo(206,166,250,176);x.quadraticCurveTo(202,206,212,222);x.bezierCurveTo(196,252,148,254,128,232)},
 slim:x=>{x.moveTo(128,254);x.bezierCurveTo(66,204,58,96,128,3);x.bezierCurveTo(198,96,190,204,128,254)},
 disc:x=>{x.moveTo(128,244);x.bezierCurveTo(-24,246,-24,8,128,8);x.bezierCurveTo(280,8,280,246,128,244)},
 petal:x=>{x.moveTo(128,252);x.bezierCurveTo(70,214,24,120,60,44);x.bezierCurveTo(82,2,116,12,128,30);x.bezierCurveTo(140,12,174,2,196,44);x.bezierCurveTo(232,120,186,214,128,252)},
 flower:x=>{for(let i=0;i<5;i++){const a=i*Math.PI*.4-Math.PI/2,c=Math.cos(a),s=Math.sin(a),p=(u,v)=>[128+c*u-s*v,128+s*u+c*v];x.moveTo(128,128);x.bezierCurveTo(...p(40,-44),...p(104,-58),...p(124,-14));x.quadraticCurveTo(...p(112,0),...p(124,14));x.bezierCurveTo(...p(104,58),...p(40,44),128,128)}}};
function leaf(kind,{a,b,vein,veins=7,fan=false,splash=0,rough=.5,spec}){const[c,x]=cv(N),[m,y]=cv(N),[h,z]=cv(N),p=new Path2D();OUT[kind]({moveTo:(...q)=>p.moveTo(...q),bezierCurveTo:(...q)=>p.bezierCurveTo(...q),quadraticCurveTo:(...q)=>p.quadraticCurveTo(...q)});
  y.fillStyle='#000';y.fillRect(0,0,N,N);y.fillStyle='#fff';y.fill(p);
  const g=x.createLinearGradient(0,N,0,0);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,0,N,N);z.fillStyle='#808080';z.fillRect(0,0,N,N);
  for(let i=0;i<260;i++){x.fillStyle=i%2?'rgba(20,50,20,.05)':'rgba(230,250,170,.06)';x.beginPath();x.ellipse(rnd(i)*N,rnd(i+.4)*N,4+rnd(i+.2)*16,2+rnd(i+.6)*8,rnd(i)*3,0,7);x.fill()}
  const lines=[];if(kind==='flower'){for(let i=0;i<5;i++)for(const d of[-.22,0,.22]){const q=i*Math.PI*.4-Math.PI/2+d;lines.push([128,128,128+Math.cos(q)*60,128+Math.sin(q)*60,128+Math.cos(q)*106,128+Math.sin(q)*106,1.5])}}
  else if(fan){for(const q of[-1.35,-.72,0,.72,1.35])lines.push([128,232,128+Math.sin(q)*60,232-Math.cos(q)*80,128+Math.sin(q)*118,232-Math.cos(q)*(q?130:226),q?2.4:3.4])}
  else{lines.push([128,254,128,130,128,8,4]);for(let i=0;i<veins;i++){const v=236-i*(210/veins),r=100*Math.sin(Math.PI*Math.min(1,(i+1.6)/(veins+1)));for(const d of[-1,1])lines.push([128,v,128+d*r*.6,v-20,128+d*r,v-48,1.8])}}
  if(splash)for(let i=0;i<splash;i++){const d=i%2?1:-1,v=60+rnd(i+3)*150;x.strokeStyle=`rgba(240,238,176,${.35+rnd(i)*.45})`;x.lineWidth=3+rnd(i+7)*11;x.lineCap='round';x.beginPath();x.moveTo(128+d*rnd(i+5)*30,v+18);x.quadraticCurveTo(128+d*50,v,128+d*(60+rnd(i+1)*46),v-34);x.stroke()}
  for(const[a1,b1,a2,b2,a3,b3,w]of lines){for(const[q,col,k]of[[x,vein,1],[z,'#5a5a5a',3.4],[z,'#d8d8d8',1.3]]){q.strokeStyle=col;q.lineWidth=w*k;q.lineCap='round';q.beginPath();q.moveTo(a1,b1);q.quadraticCurveTo(a2,b2,a3,b3);q.stroke()}}
  if(spec)spec(x);x.strokeStyle='rgba(18,44,20,.28)';x.lineWidth=5;x.stroke(p);
  return{c,m,h,rough}}
const sheet=L=>{const one=L.length<2;if(one){const{c,m,h,rough}=L[0];return{map:map(c,1),alphaMap:map(m),normalMap:normal(h,1.7),rough,cells:1}}
  const A=['c','m','h'].map((k,q)=>{const[o,x]=cv(512);x.fillStyle=['#4b8045','#000','#808080'][q];x.fillRect(0,0,512,512);L.forEach((l,i)=>x.drawImage(l[k],(i%2)*256+5,(i>>1)*256+5,246,246));return o});return{map:map(A[0],1),alphaMap:map(A[1]),normalMap:normal(A[2],1.7),rough:L[0].rough,cells:4}};
const spots=(n,col)=>x=>{for(let i=0;i<n;i++){x.fillStyle=col;x.globalAlpha=.3+rnd(i)*.5;x.beginPath();x.ellipse(40+rnd(i+.1)*176,20+rnd(i+.6)*210,2+rnd(i+.3)*7,2+rnd(i+.8)*5,rnd(i)*3,0,7);x.fill()}x.globalAlpha=1};
const KIND={
 shrub:sheet([leaf('ovate',{a:'#28552f',b:'#5a9650',vein:'rgba(205,226,150,.75)',rough:.42}),leaf('ovate',{a:'#4f8a3c',b:'#9cc763',vein:'rgba(230,240,170,.7)',veins:6,rough:.38}),leaf('slim',{a:'#23502d',b:'#4c8a4c',vein:'rgba(196,220,150,.7)',veins:8,rough:.42}),leaf('ovate',{a:'#3a5a2b',b:'#7f9a45',vein:'rgba(226,226,150,.7)',rough:.5,spec:spots(16,'#8a6a2c')})]),
 ivy:sheet([leaf('ivy',{a:'#22502f',b:'#44803f',vein:'rgba(214,230,184,.85)',fan:true,rough:.5}),leaf('ivy',{a:'#3d7a3a',b:'#86b85c',vein:'rgba(232,240,196,.8)',fan:true,rough:.42}),leaf('ivy',{a:'#1f4a30',b:'#386f45',vein:'rgba(230,236,200,.95)',fan:true,splash:9,rough:.5}),leaf('ivy',{a:'#2f5a30',b:'#5c8a42',vein:'rgba(214,230,184,.85)',fan:true,rough:.55,spec:spots(12,'#8b7434')})]),
 disc:sheet([leaf('disc',{a:'#3a7a48',b:'#5fa35c',vein:'rgba(214,236,180,.5)',fan:true,rough:.26,spec:x=>{x.fillStyle='rgba(236,244,206,.9)';x.beginPath();x.ellipse(128,150,9,9,0,0,7);x.fill()}})]),
 petal:sheet([leaf('petal',{a:'#c93f6d',b:'#ff8fa6',vein:'rgba(255,220,226,.35)',veins:0,rough:.6})]),
 flower:sheet([leaf('flower',{a:'#f0608c',b:'#ff86a3',vein:'rgba(190,40,90,.35)',rough:.6,spec:x=>{const g=x.createRadialGradient(128,128,4,128,128,40);g.addColorStop(0,'#fff0b0');g.addColorStop(.4,'#f3b13c');g.addColorStop(1,'rgba(214,50,100,0)');x.fillStyle=g;x.fillRect(80,80,96,96)}})])};
// wind: the whole plant leans, each branch swings from its own pivot, and each leaf flutters.
// aPiv = where the branch starts, aPh = [phase, root height, plant phase], aVar = [sheet cell u, v, weight]
const HEAD='uniform float uT,uW; attribute vec3 aPiv,aPh,aVar;\n',BEND=`#include <begin_vertex>
 {float ph=instanceMatrix[3].x*2.3+instanceMatrix[3].y*1.9,w=aVar.z;
 #ifdef LEAF
 transformed.z+=(sin(uT*2.1+ph)*.05+sin(uT*7.+ph*2.)*.09*uW)*position.y*min(1.,w+.25);
 #endif
 if(w>0.){vec3 P=(instanceMatrix*vec4(transformed,1.)).xyz,D=P-aPiv,off=vec3(0.);float h=max(0.,P.y-aPh.y),l=length(D);
  off.x=(sin(uT*.9+aPh.z)*.010+uW*.055)*h*h;off.y=-abs(off.x)*.16;
  if(aPh.x>=0.){float s=sin(uT*1.7+aPh.x)*.030+uW*(.13+.07*sin(uT*5.+aPh.x));off.x+=s*l;off.y-=abs(s)*l*.25;off.z+=sin(uT*1.3+aPh.x*1.7)*.025*l;}
  off*=w;vec3 a=instanceMatrix[0].xyz,b=instanceMatrix[1].xyz,c=instanceMatrix[2].xyz;transformed+=vec3(dot(off,a)/dot(a,a),dot(off,b)/dot(b,b),dot(off,c)/dot(c,c));}}`;
const wind=(m,leafy,cells=1)=>{m.defines={...m.defines,...(leafy?{LEAF:1}:{}),...(cells>1?{ATLAS:1}:{})};m.onBeforeCompile=s=>{Object.assign(s.uniforms,uni);s.vertexShader=HEAD+s.vertexShader.replace('#include <begin_vertex>',BEND).replace('#include <uv_vertex>',`#include <uv_vertex>
#ifdef ATLAS
 vMapUv=vMapUv*.5+aVar.xy;vAlphaMapUv=vAlphaMapUv*.5+aVar.xy;vNormalMapUv=vNormalMapUv*.5+aVar.xy;
#endif`);
  // light passing through thin leaves: the side turned away from the sun glows yellow-green
  s.fragmentShader='uniform float uL,uSI,uN;uniform vec3 uS;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance+=diffuseColor.rgb*uL;').replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
#ifdef LEAF
 {float back=max(0.,dot(-normal,uS)),rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.1,1.2,.4)*(back*.9+rim*.22)*uSI;reflectedLight.directDiffuse+=(diffuseColor.rgb*1.5+vec3(.035,.05,.085))*vec3(.62,.80,1.2)*(pow(max(0.,dot(normal,uS)),1.5)*.75+rim*.6)*uN;}
#endif`)};return m};
const mats={},mat=k=>mats[k]||(mats[k]=wind(new T.MeshStandardMaterial({map:KIND[k].map,alphaMap:KIND[k].alphaMap,alphaTest:.5,normalMap:KIND[k].normalMap,roughness:KIND[k].rough,side:T.DoubleSide}),true,KIND[k].cells));
// a leaf surface: folded along its middle and curling down at the tip
const card=(w,fold,curl,n=3)=>{const g=new T.PlaneGeometry(w,1,2,n),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i)+.5;p.setXYZ(i,x,y,Math.abs(x)*fold-y*y*curl)}g.computeVertexNormals();return g};
const GEO={shrub:card(.62,.34,.2,2),pothos:card(.92,.22,.26),ivy:card(1,.12,.14),disc:card(1,.06,-.16),petal:card(.8,.5,-.3),flower:card(1,.3,0)};
const O=new T.Object3D(),X=V(),Z=V(),C=new T.Color();
const attrs=(m,n,f)=>{const a=new Float32Array(n*3),b=new Float32Array(n*3),c=new Float32Array(n*3);for(let i=0;i<n;i++){const[p,h,v]=f(i);a.set(p,i*3);b.set(h,i*3);c.set(v,i*3)}m.geometry=m.geometry.clone();m.geometry.setAttribute('aPiv',new T.InstancedBufferAttribute(a,3));m.geometry.setAttribute('aPh',new T.InstancedBufferAttribute(b,3));m.geometry.setAttribute('aVar',new T.InstancedBufferAttribute(c,3))};
// list: [position, direction the leaf grows, the way its face looks, size, brightness, warmth]
function place(kind,list,p,o={}){const m=new T.InstancedMesh(GEO[kind],mat(kind),list.length);list.forEach(([pos,dir,face,q,br=1,wm=0],i)=>{X.crossVectors(dir,face);if(X.lengthSq()<1e-5)X.set(1,0,0);X.normalize();Z.crossVectors(X,dir).normalize();O.matrix.makeBasis(X,dir,Z).scale(V(q,q,q)).setPosition(pos);m.setMatrixAt(i,O.matrix);m.setColorAt(i,C.setRGB(br*(1+wm*.5),br*(1+wm*.16),br*(1-wm*.25)))});
  attrs(m,list.length,i=>{const l=list[i],v=rnd(i*1.7+l[3]*90),k=KIND[kind].cells<2?0:(l[5]>.3?1:v<.5?0:v<.82?2:v<.93?1:3);return[l[6]?l[6].toArray():[0,0,0],l[7]||[0,0,0],[(k%2)*.5,k<2?.5:0,l[6]?o.w??1:0]]});
  m.castShadow=o.cast!==false;m.receiveShadow=true;m.frustumCulled=false;p.add(m);return m}
const bark=wind(new T.MeshStandardMaterial({color:'#6b5238',roughness:.95})),stem=new T.MeshStandardMaterial({color:'#7a6440',roughness:.9}),stick=new T.CylinderGeometry(.62,1,1,4,1,true);
function sticks(segs,p,w=1){const m=new T.InstancedMesh(stick,bark,segs.length);segs.forEach(([a,b,r],i)=>{const d=b.clone().sub(a),l=d.length();d.divideScalar(l);X.set(1,.001,0).cross(d).normalize();Z.crossVectors(X,d);O.matrix.makeBasis(X,d,Z).scale(V(r,l,r)).setPosition(a.clone().add(b).multiplyScalar(.5));m.setMatrixAt(i,O.matrix)});attrs(m,segs.length,i=>[segs[i][3]?segs[i][3].toArray():[0,0,0],segs[i][4]||[0,0,0],[0,0,segs[i][3]?w:0]]);m.castShadow=true;m.frustumCulled=false;p.add(m)}
// a shrub that grows: stems fork again and again, lean to the light, and carry leaves in a spiral
function shrub(R,seed,{full=true,bloom=0}={}){const g=new T.Group(),segs=[],L=[],F=[];let n=seed*97;const r=()=>rnd(n++),mid=V(0,-R*.2,0);
  const root=-R*.95,sp=seed*1.7,grow=(p,d,len,rad,k,max,pv=p,ph=-1)=>{const e=p.clone().addScaledVector(d,len);if(k===1){pv=p;ph=r()*6}const H=[ph,root,sp];segs.push([p,e,rad,pv,H]);
    if(k>=max-1){const c=Math.max(4,Math.round(len/.075));for(let i=0;i<c;i++){const t=(i+1)/c,a=i*2.4+r(),q=p.clone().lerp(e,t),o=V(Math.cos(a),.25,Math.sin(a)),dir=o.addScaledVector(d,.55+t*.6).normalize(),out=q.clone().sub(mid).length()/R,face=V(dir.x*.2,1,.55).addScaledVector(q.clone().sub(mid),.5/R).normalize();
        L.push([q,dir,face,(.21+r()*.11)*(k===max?1:1.12),Math.min(1.12,.26+out*.55+r()*.16),k===max&&t>.7?r()*.5:r()*.12,pv,H])}}
    if(k===max){if(r()<bloom&&e.z>-R*.2)for(let i=0;i<3;i++){const a=i*2.1+r()*2;F.push([e.clone().add(V(Math.cos(a)*.1,Math.sin(a)*.08-.1,.08+r()*.05)),V(Math.cos(a)*.2,1,-.15).normalize(),V(Math.cos(a)*.35,.25,1).normalize(),.2+r()*.07,1+r()*.15,0,pv,H])}return}
    const w=k===0?4:3;for(let i=0;i<w;i++){const a=i*Math.PI*2/w+r()*1.4,s=.52+r()*.4,u=V(Math.cos(a)*s,.12,Math.sin(a)*s).add(d).normalize();grow(e.clone().addScaledVector(d,-len*r()*.35),u,len*(.66+r()*.16),rad*.6,k+1,max,pv,ph)}};
  const st=full?6:4,max=full?3:2;for(let i=0;i<st;i++){const a=i*2.4+r(),s=i?.95:.1;grow(V(Math.cos(a)*R*.12,-R*.95,Math.sin(a)*R*.12),V(Math.cos(a)*s,.8+r()*.3,Math.sin(a)*s*.8).normalize(),R*(full?.8:.98),.05*Math.sqrt(R),0,max)}
  sticks(segs,g);place('shrub',L,g);if(F.length)place('flower',F,g);return g}
// long blades: all of one plant's leaves in a single mesh
function blades(list,m,p){const v=[],uv=[],id=[],n=12;for(const{o,a,len,w,path,twist=0,fold=.3}of list){const base=v.length/3,r=V(Math.cos(a),0,-Math.sin(a)),s=V(Math.sin(a),0,Math.cos(a));for(let i=0;i<=n;i++){const t=i/n,[d,h]=path(t),[d2,h2]=path(t+.01),tx=(d2-d),ty=(h2-h),l=Math.hypot(tx,ty)||1,nr=r.clone().multiplyScalar(-ty/l).add(V(0,tx/l,0)),tw=twist*t,sd=s.clone().multiplyScalar(Math.cos(tw)).addScaledVector(nr,Math.sin(tw)),nn=nr.clone().multiplyScalar(Math.cos(tw)).addScaledVector(s,-Math.sin(tw)),q=w(t),c=o.clone().addScaledVector(r,d*len).add(V(0,h*len,0));
      for(const k of[-1,0,1]){const P=c.clone().addScaledVector(sd,k*q);if(k)P.addScaledVector(nn,q*fold);v.push(P.x,P.y,P.z);uv.push(k*.5+.5,t)}
      if(i<n){const b=base+i*3;id.push(b,b+1,b+3,b+1,b+4,b+3,b+1,b+2,b+4,b+2,b+5,b+4)}}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(id);g.computeVertexNormals();const M=new T.Mesh(g,m);M.castShadow=M.receiveShadow=true;p.add(M);return M}
// thin blades let light through too
const thin=m=>{m.onBeforeCompile=s=>{Object.assign(s.uniforms,uni);s.fragmentShader='uniform float uSI,uN;uniform vec3 uS;\n'+s.fragmentShader.replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
 {float back=max(0.,dot(-normal,uS)),rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.1,1.2,.4)*(back*.7+rim*.16)*uSI;reflectedLight.directDiffuse+=(diffuseColor.rgb*1.5+vec3(.035,.05,.085))*vec3(.62,.80,1.2)*(pow(max(0.,dot(normal,uS)),1.5)*.75+rim*.6)*uN;}`)};return m};
const strip=(f,rough)=>{const[c,x]=cv(64,512),[h,z]=cv(64,512);f(x);z.fillStyle='#808080';z.fillRect(0,0,64,512);for(let i=0;i<22;i++){z.fillStyle=i%2?'#949494':'#6c6c6c';z.fillRect(i*3,0,1.6,512)}return thin(new T.MeshStandardMaterial({map:map(c,1),normalMap:normal(h,1.2),roughness:rough,side:T.DoubleSide}))};
const spiderM=strip(x=>{const g=x.createLinearGradient(0,0,64,0);[[0,'#4d8b3f'],[.26,'#6fae50'],[.36,'#f1f0cf'],[.64,'#f7f5da'],[.74,'#6fae50'],[1,'#4d8b3f']].forEach(q=>g.addColorStop(...q));x.fillStyle=g;x.fillRect(0,0,64,512);const e=x.createLinearGradient(0,512,0,0);e.addColorStop(0,'rgba(60,110,50,.55)');e.addColorStop(.25,'rgba(0,0,0,0)');e.addColorStop(.93,'rgba(0,0,0,0)');e.addColorStop(1,'rgba(150,110,60,.7)');x.fillStyle=e;x.fillRect(0,0,64,512)},.42);
const snakeM=strip(x=>{x.fillStyle='#4c7a58';x.fillRect(0,0,64,512);for(let i=0;i<46;i++){x.strokeStyle=i%2?'rgba(24,58,40,.75)':'rgba(170,200,160,.55)';x.lineWidth=2+rnd(i)*6;const y=i*11.4+rnd(i+2)*6;x.beginPath();x.moveTo(0,y);for(let k=0;k<=64;k+=8)x.lineTo(k,y+(rnd(i*9+k)-.5)*11);x.stroke()}x.fillStyle='#e3d67c';x.fillRect(0,0,7,512);x.fillRect(57,0,7,512)},.38);
function spider(n,q,o,p,seed=0){blades(Array.from({length:n},(_,i)=>{const e=rnd(i+seed),up=.55+rnd(i+40+seed)*.75,l=(.75+e*.55)*q,k=.06*q**.6*(.8+rnd(i+9)*.4);return{o,a:i*2.4+e*.5,len:l,fold:.45,twist:(e-.5)*1.1,w:t=>k*Math.pow(Math.sin(Math.PI*Math.min(1,.16+t*.6)),.8)*Math.pow(1-t,.45)+.002,path:t=>[t*(1.02-up*.22),up*(1.25*t-1.42*t*t)-t*t*t*.3]}}),spiderM,p)}
function snake(n,q,o,p){blades(Array.from({length:n},(_,i)=>{const e=rnd(i+3),l=(.62+e*.5)*q,lean=.05+.16*rnd(i+11);return{o:o.clone().add(V(Math.cos(i*2.4)*.09,0,Math.sin(i*2.4)*.08)),a:i*2.4,len:l,fold:.55,twist:(e-.5)*1.6,w:t=>.085*q*(.62+.5*Math.sin(Math.PI*Math.min(1,t*1.1)))*Math.pow(1-t**3,.7)+.001,path:t=>[lean*t*t+.02*Math.sin(t*5+i),t]}}),snakeM,p)}
// round leaves on thin stalks, like a pilea
function pilea(n,q,o,p){const L=[],G=[];for(let i=0;i<n;i++){const a=i*2.4,e=rnd(i+21),el=.25+e*1.05,l=(.3+rnd(i+5)*.3)*q,d=V(Math.cos(a)*Math.cos(el),Math.sin(el),Math.sin(a)*Math.cos(el)),t=o.clone().addScaledVector(d,l);G.push([o.clone().addScaledVector(d,.03),t,.008*q]);L.push([t.clone().addScaledVector(d,-.05*q),V(Math.cos(a),.1-.5*(1-e),Math.sin(a)).normalize(),V(Math.cos(a)*.3,.75,Math.sin(a)*.3+.75).normalize(),(.17+rnd(i+8)*.1)*q,.85+e*.3,rnd(i)*.2])}sticks(G,p);place('disc',L,p)}
// a fleshy rosette, like an echeveria
const fleshG=(()=>{const g=new T.SphereGeometry(1,10,8),a=g.attributes.position;for(let i=0;i<a.count;i++){const y=a.getY(i)*.5+.5;a.setXYZ(i,a.getX(i)*.42*Math.pow(Math.sin(Math.PI*Math.min(.98,y*.72+.12)),.8)*1.15,y,a.getZ(i)*.16+y*y*.16)}g.computeVertexNormals();return g})();
const fleshM=(()=>{const[c,x]=cv(16,128),g=x.createLinearGradient(0,128,0,0);[[0,'#8fc0a4'],[.7,'#a9d3b8'],[.88,'#d7b3b4'],[1,'#e0637f']].forEach(k=>g.addColorStop(...k));x.fillStyle=g;x.fillRect(0,0,16,128);return new T.MeshStandardMaterial({map:map(c,1),roughness:.48})})();
function rosette(n,q,o,p){const m=new T.InstancedMesh(fleshG,fleshM,n);for(let i=0;i<n;i++){const f=i/n,a=i*2.39996,el=1.35-f*1.15,d=V(Math.cos(a)*Math.cos(el),Math.sin(el),Math.sin(a)*Math.cos(el));X.crossVectors(V(0,1,0),d).normalize();Z.crossVectors(X,d).normalize();const s=q*(.13+f*.2);O.matrix.makeBasis(X,d,Z).scale(V(s,s,s)).setPosition(o.clone().addScaledVector(d,.02));m.setMatrixAt(i,O.matrix)}m.castShadow=m.receiveShadow=true;p.add(m)}
// a string of pearls. The front strings pass the edge of the ledge and hang free; the others trail over the rim and rest on the ledge
function pearls(n,q,o,p,drop=1.5){const B=[],R=.31*q,th=new T.MeshStandardMaterial({color:'#6f9150',roughness:.75});
  const string=(pts,k,taper)=>{const c=new T.CatmullRomCurve3(pts);p.add(new T.Mesh(new T.TubeGeometry(c,40,.0055*q,5),th));const len=c.getLength();let u=.03,i=0;while(u<len){const t=u/len,v=c.getPointAt(t),a=rnd(i*3.1+k)*6.3,s=(.036-.017*t*taper)*(.78+rnd(i+k*7)*.44)*q;B.push([v.add(V(Math.cos(a)*s*.75,-s*.35,Math.sin(a)*s*.75)),s,i+k]);u+=s*(1.5+rnd(i*1.7+k)*1.5)+(rnd(i+k*2.3)<.14?.07*q:0)+t*.028*q;i++}};
  for(let i=0;i<n;i++){const f=(i+.5)/n*2-1,a=Math.PI/2-f*1.12+(rnd(i)-.5)*.12,x=Math.cos(a)*R,z=Math.max(Math.sin(a)*R,.0),e=rnd(i*2.7+3),l=drop*(.34+.66*e)*(1-.32*Math.abs(f)),zz=Math.max(z*1.16,.375)+rnd(i+6)*.05,w=(rnd(i+9)-.5)*.1;
    string([V(x*.35,.05,z*.35),V(x*.85,.075,z*.85),V(x*1.1,.02,Math.max(z*1.12,.3)),V(x*1.16+w*.2,-.16,zz-.02),V(x*1.17+w*.6,-.36-l*.18,zz),V(x*1.15+w,-.36-l*.55,zz+.012),V(x*1.17+w*.7,-.36-l,zz)].map(v=>v.multiplyScalar(q).add(o)),i*11,1)}
  for(let i=0;i<10;i++){const s=i%2?1:-1,a=s*(.1+rnd(i+2)*.9)+(s<0?Math.PI:0),b=-Math.abs(Math.sin(a))*(i%3?1:-.4),x=Math.cos(a)*R*1.08,z=b*R,l=.1+rnd(i+31)*.22;string([V(x*.4,.05,z*.4),V(x*.9,.07,z*.9),V(x*1.08,-.02,z*1.05),V(x*1.13,-.2,z*1.08),V(x*1.2,-.325,z*1.1),V(x*1.25+s*l*.5,-.333,z*1.1+l*.4)].map(v=>v.multiplyScalar(q).add(o)),200+i*13,.6)}
  for(let i=0;i<95;i++){const a=i*2.4,d=Math.sqrt(i/95)*.285*q;B.push([o.clone().add(V(Math.cos(a)*d,(.035+.05*(1-d/.285/q)+rnd(i)*.035)*q,Math.sin(a)*d)),(.027+rnd(i+3)*.014)*q,i])}
  const g=new T.SphereGeometry(1,10,8),y=g.attributes.position;for(let i=0;i<y.count;i++){const h=y.getY(i);if(h<-.6)y.setY(i,h*(1+(-h-.6)*.7))}g.computeVertexNormals();
  const m=new T.InstancedMesh(g,thin(new T.MeshPhysicalMaterial({color:'#fff',roughness:.3,clearcoat:.35,clearcoatRoughness:.3})),B.length);B.forEach(([v,s,k],i)=>{O.position.copy(v);O.rotation.set((rnd(i)-.5)*.9,0,(rnd(i+5)-.5)*.9);O.scale.set(s,s*1.06,s);O.updateMatrix();m.setMatrixAt(i,O.matrix);m.setColorAt(i,C.set(['#6fa75a','#86bb6b','#5f9850','#9ac77b'][Math.floor(rnd(k*1.3)*4)]))});m.castShadow=m.receiveShadow=true;p.add(m)}
return{V,place,sticks,pilea,rosette,pearls,stem,shrub,spider,snake,mat,GEO,uni}};
