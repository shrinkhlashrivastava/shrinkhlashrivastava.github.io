// The living window. We look in from outside at a desk, one floor up, with bushes around. Every surface is drawn by code: no image files.
// A still picture of the same window shows first. The moving one is prepared after the page has loaded, in small steps, and fades in when it is ready.
{const d=document.documentElement;let on=!matchMedia('(prefers-reduced-motion:reduce)').matches;try{const s=localStorage.getItem('shri-move');if(s)on=s==='on'}catch{}d.dataset.move=on?'on':'off';
 // the pause button already works while the moving window is being prepared
 const b=document.querySelector('#pause'),say=()=>{b.querySelector('.tx').textContent=on?'Pause':'Play';b.setAttribute('aria-label',on?'Pause movement':'Play movement');b.classList.toggle('off',!on)};if(b){say();b.onclick=()=>{on=!on;d.dataset.move=on?'on':'off';try{localStorage.setItem('shri-move',on?'on':'off')}catch{}say();dispatchEvent(new Event('shri-move'))}}}
// the pet photos start loading right away
const PH=Array.from({length:5},(_,i)=>new Promise(ok=>{const m=new Image();m.onload=()=>ok(m);m.src=`/assets/images/home/pet${i+1}.webp`}));
const boot=async()=>{const rest=()=>new Promise(k=>setTimeout(k,0));
const T=window.THREE, hero=document.querySelector('.hero'), stage=hero.querySelector('.stage'), cv=hero.querySelector('canvas'),
  av=stage.querySelector('.av'), mail=hero.querySelector('.wrap>.btn'), pauseB=document.querySelector('#pause'), gustB=document.querySelector('#gust');
const CFG={gap:5000, small:1700, big:3600, bigEvery:3, near:170};   // milliseconds, gusts, pixels
const root=document.documentElement, mq=matchMedia('(prefers-color-scheme:dark)'), night=()=>root.dataset.mode?root.dataset.mode==='dark':mq.matches;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)), ease=t=>t*t*(3-2*t);

const A=window.ShriAvatar; A.mount(av,{theme:night()?'night':'day'});   // the drawn avatar, from avatar.js
let ren=null; try{ren=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true})}catch{}
if(!ren)return;                                           // without WebGL the still picture stays
await rest();

// ---------- the room ----------
let babies=[],me={x:0,y:-2.2,z:0,w:3.4},bush=[],flies,ivy,steam,cup,fog,lap,scene,cam,room,lights={},petals,openW=0;
const clay=(c,r=.9,x={})=>new T.MeshStandardMaterial({color:c,roughness:r,...x});
const rnd=n=>{const v=Math.sin(n*127.1+3.7)*43758.5453;return v-Math.floor(v)};
// ---------- surfaces, drawn on small canvases ----------
function tex(w,h,f,o={}){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');f(x,w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;if(!o.data)t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;if(o.turn){t.center.set(.5,.5);t.rotation=Math.PI/2}if(o.rep)t.repeat.set(...o.rep);return t}
const grain=(data,seed)=>(x,w,h)=>{x.fillStyle=data?'#999':'#f4e6d4';x.fillRect(0,0,w,h);for(let i=0;i<150;i++){const y=rnd(i+seed)*h,a=2+rnd(i*3+seed)*5,p=rnd(i*7+seed)*6;x.strokeStyle=data?`rgba(${i%3?40:220},${i%3?40:220},${i%3?40:220},.28)`:i%4?`rgba(126,70,32,${.06+rnd(i+9)*.16})`:'rgba(255,244,224,.35)';x.lineWidth=.6+rnd(i+5)*2.4;x.beginPath();for(let k=0;k<=w;k+=16)x.lineTo(k,y+Math.sin(k/w*Math.PI*2+p)*a+Math.sin(k/w*Math.PI*6+p)*a*.2);x.stroke()}
  for(let i=0;i<2;i++){const cx=(.2+rnd(i+seed*2)*.6)*w,cy=(.2+rnd(i+seed*5)*.6)*h;for(let q=9;q>0;q-=1.8){x.strokeStyle=data?'rgba(30,30,30,.4)':'rgba(110,58,26,.32)';x.lineWidth=1;x.beginPath();x.ellipse(cx,cy,q*2.6,q*.8,0,0,7);x.stroke()}}};
const speck=(n,lo,hi,sz)=>(x,w,h)=>{x.fillStyle='#808080';x.fillRect(0,0,w,h);for(let i=0;i<n;i++){const v=lo+rnd(i)*(hi-lo);x.fillStyle=`rgba(${v},${v},${v},.22)`;const a=rnd(i+.3)*w,b=rnd(i+.7)*h,q=sz*(.4+rnd(i+.5));for(const[dx,dy]of[[0,0],[w,0],[-w,0],[0,h],[0,-h]]){x.beginPath();x.ellipse(a+dx,b+dy,q*1.6,q*.7,rnd(i+.2)*3,0,7);x.fill()}}};
const glowT=ren&&tex(128,128,(x,w)=>{const g=x.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2);[[0,1],[.08,.75],[.22,.32],[.5,.09],[1,0]].forEach(([a,b])=>g.addColorStop(a,`rgba(255,255,255,${b})`));x.fillStyle=g;x.fillRect(0,0,w,w)});
const puffT=ren&&tex(128,128,(x,w)=>{for(let i=0;i<26;i++){const a=i*2.4,d=rnd(i)*26,q=14+rnd(i+4)*20,cx=w/2+Math.cos(a)*d,cy=w/2+Math.sin(a)*d,g=x.createRadialGradient(cx,cy,0,cx,cy,q);g.addColorStop(0,'rgba(255,255,255,.13)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,w,w)}});
await rest();const PL=ren&&window.ShriPlants(T,rnd), V=(x,y,z)=>new T.Vector3(x,y,z);
await rest();const TX=ren&&{brush:tex(256,256,(x,w,h)=>{x.fillStyle='#b4b4b4';x.fillRect(0,0,w,h);for(let i=0;i<900;i++){x.fillStyle=rnd(i)>.5?'rgba(255,255,255,.10)':'rgba(60,60,60,.10)';x.fillRect(rnd(i+3)*w-60,rnd(i+9)*h,60+rnd(i+5)*180,1)}},{data:1}),
 glaze:tex(512,256,(x,w,h)=>{const g=x.createLinearGradient(0,h,0,0);g.addColorStop(0,'#cdb79c');g.addColorStop(.2,'#d9c6ad');g.addColorStop(.27,'#f3e9da');g.addColorStop(.86,'#fbf5ea');g.addColorStop(1,'#d8b99a');x.fillStyle=g;x.fillRect(0,0,w,h);for(let i=0;i<520;i++){const s=rnd(i+2)**3*2.6+.4;x.fillStyle=`rgba(${rnd(i)>.6?'92,64,44':'150,112,82'},${.25+rnd(i+7)*.5})`;x.beginPath();x.ellipse(rnd(i+11)*w,rnd(i+17)*h,s,s*.8,rnd(i)*3,0,7);x.fill()}}),
 glazeR:tex(512,256,(x,w,h)=>{const g=x.createLinearGradient(0,h,0,0);g.addColorStop(0,'#f2f2f2');g.addColorStop(.22,'#e0e0e0');g.addColorStop(.28,'#585858');g.addColorStop(1,'#4a4a4a');x.fillStyle=g;x.fillRect(0,0,w,h);for(let i=0;i<420;i++){x.fillStyle=`rgba(${rnd(i)>.5?'255,255,255':'0,0,0'},.09)`;x.beginPath();x.ellipse(rnd(i+1)*w,rnd(i+2)*h,4+rnd(i+3)*22,1+rnd(i+4)*3,0,0,7);x.fill()}},{data:1}),
 crema:tex(256,256,(x,w)=>{const c=w/2,g=x.createRadialGradient(c,c,10,c,c,c);g.addColorStop(0,'#3a1f12');g.addColorStop(.72,'#44260f');g.addColorStop(.88,'#8a5426');g.addColorStop(1,'#b98046');x.fillStyle=g;x.fillRect(0,0,w,w);for(let i=0;i<90;i++){const a=rnd(i)*6.3,d=c*(.72+rnd(i+4)*.26),s=1+rnd(i+8)*3.5;x.strokeStyle='rgba(222,176,120,.55)';x.fillStyle='rgba(120,72,34,.5)';x.beginPath();x.arc(c+Math.cos(a)*d,c+Math.sin(a)*d,s,0,7);x.fill();x.stroke()}}),
 woodH:tex(1024,128,grain(0,1)),woodHb:tex(1024,128,grain(1,1),{data:1}),woodV:tex(1024,128,grain(0,2),{turn:1}),woodVb:tex(1024,128,grain(1,2),{data:1,turn:1}),desk:tex(1024,256,(x,w,h)=>{grain(0,5)(x,w,h);x.fillStyle='rgba(90,48,20,.35)';for(const y of [.33,.66])x.fillRect(0,h*y,w,1.5)}),
  plaster:tex(512,512,speck(1500,20,235,16),{data:1,rep:[3,2]}),fine:tex(128,128,speck(900,60,200,1.6),{data:1,rep:[2,2]}),weave:tex(64,64,(x,w,h)=>{x.fillStyle='#777';x.fillRect(0,0,w,h);for(let i=0;i<16;i++)for(let k=0;k<16;k++){x.fillStyle=(i+k)%2?'#aaa':'#444';x.fillRect(i*4,k*4,3,3)}},{data:1,rep:[9,7]})};
await rest();let envT=null;if(ren){const p=new T.PMREMGenerator(ren);envT=p.fromScene(new T.RoomEnvironment(),.04).texture;p.dispose();ren.toneMapping=T.NeutralToneMapping}
const glows=[];                                       // soft halos: [sprite, strength at night, strength by day]
function halo(p,x,y,z,size,color,n,d=0){const m=new T.Sprite(new T.SpriteMaterial({map:glowT,color,blending:T.AdditiveBlending,depthWrite:false,transparent:true,toneMapped:false}));m.position.set(x,y,z);m.scale.setScalar(size);p.add(m);glows.push([m,n,d]);return m}
const ROOM='#ecb2b8';                                 // blush
// ---------- lamp light from an IES photometric profile ----------
// The text below has the layout of an IES LM-63 file (angles, then candela). It is our own lamp, not a maker's file.
const IES={sconce:`TILT=NONE
1 800 1 19 1 1 2 0 0 0 1 1 9
0 10 20 30 40 50 60 70 80 90 100 110 120 130 140 150 160 170 180
0
980 930 760 470 230 105 48 24 14 10 14 24 48 105 230 470 760 930 980`,table:`TILT=NONE
1 800 1 19 1 1 2 0 0 0 1 1 9
0 10 20 30 40 50 60 70 80 90 100 110 120 130 140 150 160 170 180
0
820 810 770 640 420 260 205 190 185 180 178 182 195 240 380 600 740 790 800`};
const candela=t=>{const n=t.split('\n').slice(1).join(' ').trim().split(/\s+/).map(Number),v=n[3];return n.slice(13+v+1,13+v+1+v)};
const iesT=ren&&tex(256,2,(x,w)=>[IES.sconce,IES.table].forEach((t,row)=>{const c=candela(t),m=Math.max(...c);for(let i=0;i<w;i++){const f=i/(w-1)*(c.length-1),k=Math.floor(f),q=Math.round(255*(c[k]+((c[k+1]??c[k])-c[k])*(f-k))/m);x.fillStyle=`rgb(${q},${q},${q})`;x.fillRect(i,1-row,1,1)}}),{data:1});
const LU={uIes:{value:iesT},uF:{value:[0,1,2].map(()=>new T.Vector4())},uFC:{value:new T.Color('#000')},uE:{value:0}};
// every surface in the room reads the profile
function lit(m){m.onBeforeCompile=s=>{Object.assign(s.uniforms,LU);s.vertexShader='varying vec3 vWp;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n#ifdef USE_INSTANCING\n vWp=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;\n#else\n vWp=(modelMatrix*vec4(transformed,1.)).xyz;\n#endif');
  s.fragmentShader='varying vec3 vWp;uniform sampler2D uIes;uniform vec4 uF[3];uniform vec3 uFC;\n'+s.fragmentShader.replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
 for(int i=0;i<3;i++){vec3 d=vWp-uF[i].xyz;float q=dot(d,d);d/=sqrt(q);float a=acos(clamp(-d.y,-1.,1.))/3.14159265,c=texture2D(uIes,vec2(a*.996+.002,uF[i].w)).r,n=max(0.,dot(normal,(viewMatrix*vec4(-d,0.)).xyz));
  reflectedLight.directDiffuse+=diffuseColor.rgb*uFC*c*(n*.85+.15*step(.001,n))/(q+.22)*(i==2?1.5:1.);}`)};return m}
// a fabric shade that glows from inside: brightest at the bulb, warmer at the edges, with the weave showing
function shadeM(){const m=clay('#fbe6cf',.9,{side:T.DoubleSide});m.onBeforeCompile=s=>{Object.assign(s.uniforms,LU);s.vertexShader='varying vec2 vS;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vS=uv;');
  s.fragmentShader='varying vec2 vS;uniform float uE;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
 {float f=abs(dot(normalize(vNormal),normalize(vViewPosition))),core=exp(-pow((vS.y-.46)*2.3,2.))*pow(f,1.3),w=.93+.07*sin(vS.x*900.)*sin(vS.y*160.);
 totalEmissiveRadiance+=mix(vec3(.95,.42,.16),vec3(1.,.83,.55),core)*(.34+core*.85)*w*uE;}`)};return m}
// ---------- light you can see in the air, and bloom ----------
// Drawn small on its own layer, blurred, then added over the picture. Glowing shades and fireflies bloom, and dusty air catches the light.
const VT={uT:{value:0},uB:{value:new T.Vector3()},uSun:{value:new T.Vector3(-4.2,9,12).normalize()},uDay:{value:0}},FSQ='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
const shadeGlow=ren&&new T.ShaderMaterial({uniforms:LU,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform float uE;void main(){gl_FragColor=vec4(vec3(1.,.62,.30)*(.25+.75*exp(-pow((v.y-.46)*2.6,2.)))*uE*uE*.5,1.);}'});
const airM=ren&&new T.ShaderMaterial({uniforms:{...LU,...VT},transparent:true,blending:T.AdditiveBlending,depthWrite:false,depthTest:false,vertexShader:'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',fragmentShader:`varying vec3 w;uniform sampler2D uIes;uniform vec4 uF[3];uniform vec3 uFC,uB,uSun;uniform float uT,uDay,uE;
float h(vec3 p){return fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.5);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 e=vec2(0.,1.);return mix(mix(mix(h(i),h(i+e.yxx),f.x),mix(h(i+e.xyx),h(i+e.yyx),f.x),f.y),mix(mix(h(i+e.xxy),h(i+e.yxy),f.x),mix(h(i+e.xyy),h(i+e.yyy),f.x),f.y),f.z);}
void main(){vec3 rd=normalize(w-cameraPosition);float len=3.1/max(.2,-rd.z),st=len/14.,j=h(vec3(gl_FragCoord.xy,1.));vec3 acc=vec3(0.);
 for(int i=0;i<14;i++){vec3 p=w+rd*(float(i)+j)*st;float dust=.55+.9*n3(p*2.2+vec3(uT*.05,-uT*.03,uT*.04));
  if(uDay<.5){for(int k=0;k<3;k++){vec3 d=p-uF[k].xyz;float q=dot(d,d);float a=acos(clamp(-d.y/sqrt(q),-1.,1.))/3.14159265;acc+=uFC*pow(texture2D(uIes,vec2(a*.996+.002,uF[k].w)).r,1.5)/(q+.10)*dust*st*.06;}}
  else{vec2 o=p.xy-uSun.xy*(p.z/uSun.z);vec2 e=smoothstep(vec2(0.),vec2(.25),uB.xy-abs(o));float bars=smoothstep(.44,.6,n3(vec3(o.x*1.5+3.,o.y*.3,2.)));acc+=vec3(1.,.93,.74)*e.x*e.y*bars*dust*st*.026;}}
 gl_FragColor=vec4(acc,1.);}`});
const fogM=ren&&new T.ShaderMaterial({uniforms:{...VT,uC:{value:new T.Vector3()},uW2:{value:0},uH:{value:1},uL1:{value:new T.Color('#fff')},uL2:{value:new T.Color('#fff')}},transparent:true,depthWrite:false,vertexShader:'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',fragmentShader:`varying vec3 w;uniform vec3 uC,uL1,uL2;uniform float uT,uW2,uH;
float h(vec3 p){return fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.5);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 e=vec2(0.,1.);return mix(mix(mix(h(i),h(i+e.yxx),f.x),mix(h(i+e.xyx),h(i+e.yyx),f.x),f.y),mix(mix(h(i+e.xxy),h(i+e.yxy),f.x),mix(h(i+e.xyy),h(i+e.yyy),f.x),f.y),f.z);}
float den(vec3 p){vec3 q=(p-uC)/uH;float y=q.y;if(y<0.||y>1.9)return 0.;
 vec3 k=vec3(q.x*1.6,y*1.5-uT*.32,q.z*1.6);q.x-=uW2*y*y*.32+(n3(k)-.5)*.62*y;q.z-=(n3(k+7.3)-.5)*.5*y;
 float r=.115+y*.10,a=exp(-dot(q.xz,q.xz)/(r*r)*1.7);
 vec3 s=vec3(q.x*7.5,q.y*2.6-uT*.62,q.z*7.5);s.x+=(n3(s*.6+2.)-.5)*1.8;float n=n3(s)*.6+n3(s*2.1+4.)*.4;
 return a*smoothstep(.40,.80,n)*smoothstep(0.,.10,y)*exp(-y*1.15)*(1.-smoothstep(1.2,1.9,y));}
void main(){vec3 rd=normalize(w-cameraPosition),p=w-rd*.55*uH;float st=.055*uH,T=1.;vec3 c=vec3(0.);p+=rd*st*h(vec3(gl_FragCoord.xy,uT));
 for(int i=0;i<20;i++){float d=den(p);if(d>.004){float side=exp(-den(p+vec3(.09,.05,.05)*uH)*2.4),a=1.-exp(-d*st*15./uH);c+=T*a*mix(uL2,uL1,side);T*=1.-a;}p+=rd*st;}
 float al=1.-T;gl_FragColor=vec4(al>0.?c/al:c,al*.92);
 #include <colorspace_fragment>
}`});
let rA,rB,quad,qs,qc,blurM,addM;
function glowSize(){if(!ren)return;const a=Math.max(8,Math.round(hw/3)),b=Math.max(8,Math.round(hh/3));if(!rA){const o={type:T.HalfFloatType,depthBuffer:false};rA=new T.WebGLRenderTarget(a,b,o);rB=new T.WebGLRenderTarget(a,b,o);qs=new T.Scene();qc=new T.OrthographicCamera(-1,1,1,-1,0,1);
  blurM=new T.ShaderMaterial({uniforms:{t:{value:null},d:{value:new T.Vector3()}},depthTest:false,vertexShader:FSQ,fragmentShader:'varying vec2 v;uniform sampler2D t;uniform vec3 d;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+d.xy*1.385).rgb+texture2D(t,v-d.xy*1.385).rgb)*.316;c+=(texture2D(t,v+d.xy*3.231).rgb+texture2D(t,v-d.xy*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}'});
  // The canvas is see-through, so light added over the bare wall must carry its own opacity. Without it, some graphics cards drop it there and show it only inside halos and shadows.
  addM=new T.ShaderMaterial({uniforms:{t:{value:null}},transparent:true,depthTest:false,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,vertexShader:FSQ,fragmentShader:'varying vec2 v;uniform sampler2D t;void main(){vec3 c=texture2D(t,v).rgb;c=pow(1.-exp(-c),vec3(.82));c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23)))*43758.5)-.5)/255.;c=max(c,0.);gl_FragColor=vec4(c,max(c.r,max(c.g,c.b)));}'});
  quad=new T.Mesh(new T.PlaneGeometry(2,2),blurM);quad.frustumCulled=false;qs.add(quad)}rA.setSize(a,b);rB.setSize(a,b)}
function glow(){if(level>1||!rA)return;VT.uT.value=clock*.001;const pass=(src,dst,x,y)=>{quad.material=blurM;blurM.uniforms.t.value=src.texture;blurM.uniforms.d.value.set(x/rA.width,y/rA.height,0);ren.setRenderTarget(dst);ren.render(qs,qc)};
  cam.layers.set(1);ren.setRenderTarget(rA);ren.render(scene,cam);cam.layers.set(0);
  for(const k of night()?[1,2.2,4]:[1,1.6]){pass(rA,rB,k,0);pass(rB,rA,0,k)}
  ren.setRenderTarget(null);quad.material=addM;addM.uniforms.t.value=rA.texture;ren.autoClear=false;ren.render(qs,qc);ren.autoClear=true}
// the pet photos on the wall
function photo(i,f){PH[i].then(m=>{let t=PT[i];if(!t){t=PT[i]=new T.CanvasTexture(m);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8}f(t);if(shown&&!playing)draw()})}
const PT=[];let shown=false;
// moonlight: a dim, even glow on the house wall from a moon that stays out of view, up on the left. No rays: you see it by the leaf shadows it throws, which sway a little
const leafT=ren&&tex(1024,640,(x,w,h)=>{let k=7;const r=()=>(k=k*16807%2147483647)/2147483647;x.fillStyle='#000';x.fillRect(0,0,w,h);x.fillStyle=x.strokeStyle='#fff';x.lineCap='round';
  const leaf=(X,Y,a,s)=>{x.save();x.translate(X,Y);x.rotate(a-Math.PI/2);x.scale(s,s);x.beginPath();x.moveTo(0,0);x.bezierCurveTo(-20,22,-22,60,0,100);x.bezierCurveTo(22,60,20,22,0,0);x.fill();x.restore()};
  const branch=(X,Y,a,n,s,bend)=>{for(let i=0;i<n;i++){const d=34*s*1.5,t=1-i/n*.55,X1=X+Math.cos(a)*d,Y1=Y+Math.sin(a)*d;x.lineWidth=5*s*t;x.beginPath();x.moveTo(X,Y);x.lineTo(X1,Y1);x.stroke();X=X1;Y=Y1;a+=bend+(r()-.5)*.12;
    if(i>0)for(const q of[-1,1])if(r()>.16)leaf(X,Y,a+q*(.75+r()*.5),s*t*(.75+r()*.4))}leaf(X,Y,a,s*.5)};
  branch(40,-50,.95,9,.95,-.05);branch(300,-60,1.15,7,.8,-.07);branch(-50,170,.35,8,.85,.03);branch(560,-60,1.35,5,.7,-.1)},{data:1});
const SOFT=`float soft(vec2 q,float e){float s=0.;for(int i=0;i<12;i++){float a=float(i)*2.4,r=sqrt((float(i)+.5)/12.)*e;s+=texture2D(uL,q+vec2(cos(a),sin(a)*1.6)*r,1.5).r;}return s/12.*smoothstep(0.,.05,q.y)*smoothstep(1.,.95,q.x);}`;   // a shadow with a soft edge
const beamM=ren&&new T.ShaderMaterial({uniforms:{...VT,uM:{value:new T.Vector3()},uR:{value:12},uL:{value:leafT}},transparent:true,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneFactor,depthWrite:false,vertexShader:'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',fragmentShader:`varying vec3 w;uniform vec3 uM,uB;uniform float uT,uR;uniform sampler2D uL;
${SOFT}
void main(){vec2 d=(w.xy-uM.xy)/uR,o=abs(w.xy)-uB.xy;if(max(o.x,o.y)<0.)discard;
 vec2 q=vec2(d.x,1.+d.y*1.6);q+=vec2(sin(uT*.5+q.y*3.),cos(uT*.37+q.x*4.))*.005*(1.3-q.y);
 float lit=(1.-soft(q,.007)*.72)*(1.-soft(q*vec2(.8,.84)+vec2(.07,.13),.022)*.4),glow=exp(-dot(d*vec2(1.35,1.8),d*vec2(1.35,1.8)));
 vec3 c=vec3(.56,.66,1.)*glow*lit*.15;c=max(c+(fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23)))*43758.5)-.5)/255.,0.);gl_FragColor=vec4(c,max(c.r,max(c.g,c.b)));}`});   // its own opacity, like the glow above
// by day the same tree stands on the other side: faint leaf shadows from the right, kept away from the headline
const leafM=ren&&new T.ShaderMaterial({uniforms:beamM.uniforms,transparent:true,depthWrite:false,vertexShader:beamM.vertexShader,fragmentShader:`varying vec3 w;uniform vec3 uM,uB;uniform float uT,uR;uniform sampler2D uL;
${SOFT}
void main(){vec2 d=vec2(uM.z-w.x,w.y-uM.y)/uR,o=abs(w.xy)-uB.xy;if(max(o.x,o.y)<0.)discard;
 vec2 q=vec2(d.x,1.+d.y*1.6);q+=vec2(sin(uT*.5+q.y*3.),cos(uT*.37+q.x*4.))*.005*(1.3-q.y);
 float s=soft(q,.007)*.75+soft(q*vec2(.8,.84)+vec2(.07,.13),.022)*.4,fade=exp(-dot(d*vec2(1.5,1.7),d*vec2(1.5,1.7)));
 gl_FragColor=vec4(.42,.345,.66,s*fade*.16);}`});
let beams=null,leaves=null;
function hangMoon(L,left,right,cx){if(beams){scene.remove(beams,leaves);beams.geometry.dispose()}
  const x=left,y=L?5:4.4;
  const W=right-left+6;beams=new T.Mesh(new T.PlaneGeometry(W,22),beamM);beams.position.set((left+right)/2,-3,.01);beams.renderOrder=-1;scene.add(beams);beamM.uniforms.uM.value.set(x,y,right);beamM.uniforms.uR.value=L?13:7;beams.visible=night();leaves=new T.Mesh(beams.geometry,leafM);leaves.position.copy(beams.position);leaves.renderOrder=-1;leaves.visible=!night();scene.add(leaves)}
function build(w){
  openW=w; glows.length=0; scene=new T.Scene();scene.environment=envT; room=new T.Group(); scene.add(room);
  const S=w>6?1.05:.55, X=w/2+S, Y=2.22, M={timber:clay('#b98760',.95,{map:TX.woodH,bumpMap:TX.woodHb,bumpScale:1.2,roughnessMap:TX.woodHb}),timberV:clay('#b98760',.95,{map:TX.woodV,bumpMap:TX.woodVb,bumpScale:1.2,roughnessMap:TX.woodVb}),desk:clay('#d3a57a',.85,{map:TX.desk,roughnessMap:TX.woodHb,bumpMap:TX.woodHb,bumpScale:.5}),oak:clay('#d9a876',.6,{map:TX.woodH}),walnut:clay('#8a5a3c',.55,{map:TX.woodH}),
    wall:clay(ROOM,.95,{bumpMap:TX.plaster,bumpScale:1.6}),white:clay('#fbf8f4',.45),lid:clay('#c9cbd8',.34,{metalness:.62,roughnessMap:TX.brush,bumpMap:TX.brush,bumpScale:.08}),mug:clay('#ffffff',.55,{map:TX.glaze,roughnessMap:TX.glazeR,bumpMap:TX.glazeR,bumpScale:.35}),alu:clay('#d3d6e6',.38,{metalness:.35}),black:clay('#39343f',.5),brass:clay('#d2a35c',.32,{metalness:.8}),ceramic:clay('#fffaf2',.22,{bumpMap:TX.fine,bumpScale:.25}),coral:clay('#ef9c8e',.24),terra:clay('#d08463',.85,{bumpMap:TX.fine,bumpScale:.8}),stone:clay('#e9e2f2',.7,{bumpMap:TX.fine,bumpScale:.7}),soil:clay('#4c3a33',1),fabric:clay('#8d9fd8',.95,{bumpMap:TX.weave,bumpScale:1.1}),mat:clay('#fffdf8',.9),glaze:clay('#5f86a8',.2),key:clay('#8f97c8',.4),coffee:clay('#ffffff',.16,{map:TX.crema,envMapIntensity:1.6}),shade:shadeM()};for(const k in M)if(k!=='shade')lit(M[k]);
  const box=(a,b,c,x,y,z,m,p=room)=>{const o=new T.Mesh(new T.RoundedBoxGeometry(a,b,c,2,Math.min(.035,Math.min(a,b,c)*.3)),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
  const cyl=(r1,r2,h,x,y,z,m,p=room,s=32)=>{const o=new T.Mesh(new T.CylinderGeometry(r1,r2,h,s),m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
  // the house wall: invisible, but it hides the room outside the opening and catches shadows
  const s=new T.Shape([[-30,-20],[30,-20],[30,20],[-30,20]].map(p=>new T.Vector3(...p,0))),h=new T.Path([[-X,-Y],[-X,Y],[X,Y],[X,-Y]].map(p=>new T.Vector3(...p,0)));s.holes.push(h);
  const g=new T.ShapeGeometry(s),mask=new T.Mesh(g,new T.MeshBasicMaterial({colorWrite:false}));mask.renderOrder=-2;scene.add(mask);
  const sh=new T.Mesh(g,new T.ShadowMaterial({opacity:.16,color:'#5A459F'}));sh.material.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <shadowmask_pars_fragment>',T.ShaderChunk.shadowmask_pars_fragment.replace(/NUM_POINT_LIGHT_SHADOWS > 0/g,'0 > 1'))};lights.wallShade=sh.material;sh.position.z=.002;sh.receiveShadow=true;scene.add(sh);
  // shell
  box(X*2+3,9,.2,0,0,-3.3,M.wall);box(.2,8,3,-X-.7,0,-1.7,M.wall);box(.2,8,3,X+.7,0,-1.7,M.wall);
  // a warm wood sliding window: the two middle panels are slid open and rest over the side panes
  box(.24,Y*2+.4,.5,-X-.12,0,.02,M.timberV);box(.24,Y*2+.4,.5,X+.12,0,.02,M.timberV);box(X*2+.48,.22,.56,0,Y+.11,.05,M.timber);box(X*2+.7,.12,.72,0,Y+.27,.1,M.timber);box(X*2+.66,.22,1.2,0,-Y-.11,.35,M.timber);
  box(X*2,.05,.06,0,-Y+.03,.12,M.black);box(X*2,.05,.06,0,-Y+.03,-.06,M.black);
  const pane=(x,z)=>{for(const d of [-1,1])box(.11,Y*2-.06,.08,x+d*(S/2-.03),0,z,M.timberV);box(S,.12,.08,x,Y-.07,z,M.timber);box(S,.14,.08,x,-Y+.1,z,M.timber);
    const gl=new T.Mesh(new T.PlaneGeometry(S-.12,Y*2-.2),new T.MeshStandardMaterial({color:'#dfeaff',transparent:true,opacity:.16,roughness:.04,metalness:.2,envMapIntensity:2.2,depthWrite:false}));gl.position.set(x,0,z);scene.add(gl)};
  for(const d of [-1,1]){pane(d*(X-S/2),-.06);pane(d*(X-S/2-.13),.12);box(.05,.4,.05,d*(X-S-.1),-.1,.19,M.brass)}
  // the desk stands right behind the window
  const o=new T.Object3D(), L=w>6, D=-Y+.02, turn=(m,x,y=0,z=0)=>{m.rotation.set(x,y,z);return m};
  box(X*2+1.2,.12,2.3,0,D,-1.2,M.desk);
  me={x:L?.3:.42,y:D+.215,z:-1.3,w:L?3.6:2.75};
  // chair back, behind the avatar
  box(L?1.95:1.6,1.5,.2,me.x,D+.95,-2.1,M.fabric);
  // a laptop in front of the avatar: we see the back of its lid, with the hand-drawn logo on it
  {const u=me.w/280,g=lap=new T.Group(),W=me.w*.55,H=me.w*.335;g.position.set(me.x-13.3*u,D+.075,L?-.4:-.42);room.add(g);g.userData={W,H};
  box(W,.045,H*.92,0,0,-H*.46-.02,M.lid,g);cyl(.028,.028,W*.62,0,.03,-.01,M.black,g).rotation.z=Math.PI/2;
  const lid=new T.Group();lid.position.set(0,.035,0);lid.rotation.x=.17;g.add(lid);g.userData.lid=lid;
  const sh=new T.Shape(),R=.085,a=W/2;sh.moveTo(-a+R,0);sh.lineTo(a-R,0);sh.quadraticCurveTo(a,0,a,R);sh.lineTo(a,H-R);sh.quadraticCurveTo(a,H,a-R,H);sh.lineTo(-a+R,H);sh.quadraticCurveTo(-a,H,-a,H-R);sh.lineTo(-a,R);sh.quadraticCurveTo(-a,0,-a+R,0);
  const m=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.03,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:3,curveSegments:10}),M.lid);m.castShadow=m.receiveShadow=true;lid.add(m);
  const scr=new T.Mesh(new T.PlaneGeometry(W*.94,H*.9),new T.MeshBasicMaterial({color:'#dfe6ff'}));scr.rotation.y=Math.PI;scr.position.set(0,H*.5,-.014);lid.add(scr);
  const d=document.querySelector('.logo path')?.getAttribute('d');if(d){const t=tex(512,277,(x,w)=>{x.scale(w/413,w/413);x.fillStyle='#fff';x.fill(new Path2D(d),'evenodd')});const q=W*.3,p=new T.Mesh(new T.PlaneGeometry(q,q*277/512),lit(new T.MeshStandardMaterial({map:t,transparent:true,color:'#6a55ad',roughness:.3,metalness:.3,polygonOffset:true,polygonOffsetFactor:-2})));p.position.set(0,H*.54,.0445);lid.add(p)}}
  const cx=L?-1.62:-.98,cz=L?-.55:-.42;{const pr=[[0,.02],[.15,.02],[.19,.035],[.215,.09],[.235,.2],[.25,.34],[.262,.415],[.268,.43],[.262,.442],[.25,.44],[.236,.42],[.228,.34],[.215,.24],[0,.22]].map(p=>new T.Vector2(...p)),b=new T.Mesh(new T.LatheGeometry(pr,56),M.mug);b.position.set(cx,D+.105,cz);b.castShadow=b.receiveShadow=true;room.add(b);
    const c=new T.Mesh(new T.CircleGeometry(.234,48),M.coffee);c.rotation.x=-Math.PI/2;c.position.set(cx,D+.105+.385,cz);c.receiveShadow=true;room.add(c);
    const sp=[[0,.0],[.2,.0],[.24,.012],[.33,.035],[.375,.06],[.378,.07],[.37,.074],[.31,.05],[.22,.03],[.2,.022],[0,.022]].map(p=>new T.Vector2(...p)),q=new T.Mesh(new T.LatheGeometry(sp,56),M.mug);q.position.set(cx,D+.065,cz);q.castShadow=q.receiveShadow=true;room.add(q)}cup=[cx,D+.5,cz];
  // fog above the coffee: real depth, marched step by step through drifting noise and lit from the side
  fog=new T.Mesh(new T.PlaneGeometry(2.6,2.6),fogM);fog.position.set(cx,D+.47+(L?1.2:.96),cz);fog.renderOrder=3;fog.scale.setScalar(L?1:.8);fogM.uniforms.uH.value=L?1:.8;room.add(fog);fogM.uniforms.uC.value.set(cx,D+.47,cz);
  const hd=new T.Mesh(new T.TorusGeometry(.115,.034,14,36),M.mug);hd.scale.set(1,1.18,1);hd.position.set(cx-.315,D+.32,cz);hd.castShadow=true;room.add(hd);
  if(L){ // books, pencil pot
    [['Design systems',1.08,.25,.74,'#5b6cc0','#fff'],['Typography',1.0,.22,.68,'#f3b79f','#3a2430'],['Colour',1.04,.24,.7,'#6d4fa3','#ffe9b8'],['User experience',.96,.21,.64,'#f0cf7c','#33254a']].reduce((y,[t,a,b,c,col,ink],i)=>{const X0=-3.5,z=-1.1,m=lit(clay(col,.7,{bumpMap:TX.weave,bumpScale:.3}));
      box(a,.022,c,X0,y+.011,z,m);box(a,.022,c,X0,y+b-.011,z,m);box(a-.05,b-.044,c-.04,X0,y+b/2,z-.02,M.mat);box(a,b*.97,.03,X0,y+b/2,z+c/2-.015,m);
      const sp=new T.Mesh(new T.PlaneGeometry(a,b*.9),new T.MeshStandardMaterial({transparent:true,roughness:.7,map:tex(768,Math.round(768*b*.9/a),(x,w,h)=>{x.fillStyle=ink;x.font=`700 ${h*.68}px "Nunito Sans",sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(t,w/2,h*.53,w*.84);x.fillRect(w*.03,h*.1,w*.012,h*.8);x.fillRect(w*.958,h*.1,w*.012,h*.8)})}));sp.position.set(X0,y+b/2,z+c/2+.004);room.add(sp);return y+b},D+.06);
    cyl(.2,.17,.46,2.62,D+.29,-1.0,M.stone);for(let i=0;i<5;i++){const o=cyl(.022,.022,.75,2.62+(i-2)*.07,D+.68,-1.0+(i%2)*.08,clay(['#ef9c8e','#7a86d0','#f0c46a','#9cc68d','#7a5ea8'][i],.6));o.rotation.z=(2-i)*.09}
  }
  // a lampshade table lamp, and a wall lamp on each side
  const bulb=(p,x,y,z,k)=>{const q=new T.PointLight('#ffc48c',0,k,1.5);q.position.set(x,y,z);p.add(q);return q};
  const lx=L?3.42:1.72,lz=L?-1.5:-1.75,dl=new T.Group(),ds=L?1:.66;dl.position.set(lx,D+.06,lz);dl.scale.setScalar(ds);room.add(dl);
  cyl(.27,.29,.05,0,.025,0,M.brass,dl);{const g=new T.SphereGeometry(.27,32,20),a=g.attributes.position;for(let i=0;i<a.count;i++){const y=a.getY(i)/.27,k=1-.45*Math.max(0,y);a.setXYZ(i,a.getX(i)*k,a.getY(i)*1.2,a.getZ(i)*k)}g.computeVertexNormals();const b=new T.Mesh(g,M.glaze);b.position.y=.36;b.castShadow=b.receiveShadow=true;dl.add(b)}
  cyl(.05,.07,.12,0,.7,0,M.brass,dl);cyl(.02,.02,.3,0,.86,0,M.brass,dl);
  const drum=(p,r1,r2,h,y,z=0)=>{const o=new T.Mesh(new T.CylinderGeometry(r1,r2,h,48,1,true),M.shade);o.position.set(0,y,z);o.castShadow=false;p.add(o);const gl=new T.Mesh(o.geometry,shadeGlow);gl.position.copy(o.position);gl.layers.set(1);p.add(gl);for(const[q,v]of[[r1,h/2],[r2,-h/2]]){const t=new T.Mesh(new T.TorusGeometry(q,.012,6,48),M.brass);t.rotation.x=Math.PI/2;t.position.set(0,y+v,z);p.add(t)}return o};
  drum(dl,.36,.52,.66,1.2);lights.table=bulb(dl,0,1.1,.55,8);halo(dl,0,1.18,.6,2.7,'#ffb878',.5);
  LU.uF.value[2].set(lx,D+.06+1.2*ds,lz,.75);
  lights.sconce=[-1,1].map((d,i)=>{const w=new T.Group(),x=d*(L?4.12:1.6),y=L?.95:1.05,k=L?1:.5;w.position.set(x,y,-3.2);w.scale.setScalar(k);room.add(w);turn(cyl(.15,.15,.05,0,-.12,.03,M.brass,w),Math.PI/2);turn(cyl(.022,.022,.3,0,-.12,.17,M.brass,w),Math.PI/2);cyl(.022,.022,.2,0,-.06,.32,M.brass,w);drum(w,.17,.25,.44,.16,.32);halo(w,0,.16,.65,1.7,'#ffb878',.42);LU.uF.value[i].set(x,y+.16*k,-3.2+.32*k,.25);return bulb(w,0,.16,.75,5)});
  lights.fill=new T.PointLight('#ffb98a',0,16,1.4);lights.fill.position.set(0,1.9,-1.2);room.add(lights.fill);
  lights.screen=new T.PointLight('#a9bdff',0,6,1.6);lights.screen.position.set(me.x,-1.2,-1.0);room.add(lights.screen);
  {const m=new T.Mesh(new T.PlaneGeometry(2*X,2*Y),airM);m.position.z=-.02;m.layers.set(1);room.add(m);VT.uB.value.set(X,Y,0)}
  // the table lamp throws its own shadows. The desk things don't move, so one drawing of them is enough
  {const p=lights.table;p.castShadow=true;p.shadow.mapSize.set(512,512);p.shadow.radius=6;p.shadow.bias=-.004;p.shadow.normalBias=.03;p.shadow.camera.near=.12;p.shadow.camera.far=9;p.shadow.autoUpdate=false;p.shadow.needsUpdate=true}
  // five photo frames, hung like a collage. Each one holds a pet photo
  const F=L?[[-2.95,1.2,1.3,.95],[-2.8,-.04,1.05,1.26],[-1.38,.78,1.35,1.62],[.42,1.36,1.3,.8],[2.12,.9,1.3,1.6]]:[[-.96,1.3,.56,.44],[-1.06,.5,.52,.7],[-.32,1.02,.62,.84],[.36,1.36,.58,.42],[1.02,1.04,.54,.76]];
  F.forEach(([x,y,a,b],i)=>{const z=-3.15,m=[M.oak,M.white,M.walnut,M.oak,M.walnut][i],e=.075;box(a,e,.1,x,y+b/2-e/2,z,m);box(a,e,.1,x,y-b/2+e/2,z,m);box(e,b,.1,x-a/2+e/2,y,z,m);box(e,b,.1,x+a/2-e/2,y,z,m);box(a-.04,b-.04,.03,x,y,z-.01,M.mat);
    const q=L?.26:.15,w=a-q,h=b-q,pic=new T.Mesh(new T.PlaneGeometry(w,h),lit(clay('#e9e2dc',.6,{envMapIntensity:.5})));pic.position.set(x,y,z+.012);pic.receiveShadow=true;room.add(pic);
    photo(i,t=>{const p=t.image.width/t.image.height,f=w/h;t.repeat.set(p>f?f/p:1,p>f?1:p/f);t.offset.set((1-t.repeat.x)/2,(1-t.repeat.y)*.62);pic.material.map=t;pic.material.color.set('#fff');pic.material.needsUpdate=true})});
  // plants along the ledge. The pots and plants stand still, and only the spider plant's babies swing
  const soil=(p,y,q)=>{const m=new T.InstancedMesh(new T.SphereGeometry(.035,6,4),M.soil,60),o=new T.Object3D();for(let i=0;i<60;i++){const a=i*2.4,d=Math.sqrt(i/60)*q;o.position.set(Math.cos(a)*d,y+rnd(i)*.02,Math.sin(a)*d);o.scale.setScalar(.6+rnd(i+2));o.updateMatrix();m.setMatrixAt(i,o.matrix)}m.receiveShadow=true;p.add(m)};
  const pot=(x,k,r1,r2,h,m,z=.5)=>{const g=new T.Group();g.position.set(x,-Y,z);g.scale.setScalar(k);scene.add(g);cyl(r1,r2,h,0,h/2+.03,0,m,g);cyl(r1*1.1,r1*1.06,h*.22,0,h*.92+.03,0,m,g);cyl(r1*1.02,r2*1.15,.04,0,.02,0,m,g);cyl(r1*.98,r1*.98,.02,0,h+.035,0,M.soil,g);soil(g,h+.04,r1*.92);return g};
  const k=L?1:.6;
  PL.snake(11,L?1.15:1.1,V(0,.36,0),pot(-X+(L?.36:.3),k,.27,.21,.36,M.coral));
  PL.pilea(L?22:18,.76,V(0,.32,0),pot(-X+S+(L?.02:.36),k*.92,.24,.19,.32,M.stone));
  if(L)PL.rosette(34,.9,V(0,.24,0),pot(2.52,.9,.25,.2,.22,M.glaze,.62));
  const sp=pot(X-S-(L?.42:.12),k,.34,.25,.5,M.terra);PL.spider(L?46:32,.92,V(0,.52,0),sp);
  const runM=clay('#b9c46a',.6);babies=[[-.52,-.92,.5,3],[.44,-1.22,.42,8],[.05,-1.06,.62,5]].slice(0,L?3:2).map(([x,y,z,q])=>{const g=new T.Group();g.position.set(x*.55,.86,z*.55);sp.add(g);const e=V(x*.45,y,z*.75),c=new T.CatmullRomCurve3([V(-x*.55,-.34,-z*.55),V(-x*.2,-.06,-z*.15),V(x*.2,-.02,z*.25),V(x*.45,-.45,z*.65),e]);g.add(new T.Mesh(new T.TubeGeometry(c,24,.012,6),runM));PL.spider(16,.36,e,g,q);return g});
  PL.pearls(L?13:9,1,V(0,.36,0),pot(X-(L?.42:.2),k,.28,.24,.34,M.white,L?.64:.76),L?1.5:1.1);
  // petals that ride the wind
  {const m=PL.mat('petal').clone();m.emissive.set('#ff7d9b');m.emissiveIntensity=.22;m.map=PL.mat('petal').map;petals=new T.InstancedMesh(PL.GEO.petal,m,L?34:16)}petals.frustumCulled=false;scene.add(petals);{const c=new T.Color();for(let i=0;i<petals.count;i++)petals.setColorAt(i,c.set(['#ffffff','#ffd9c2','#ffc4e2'][i%3]))}
  // light
  lights.hemi=new T.HemisphereLight('#ffffff','#b9a9dc',1);scene.add(lights.hemi);
  const d=lights.sun=new T.DirectionalLight('#ffffff',1);d.position.set(-4.2,9,12);d.castShadow=true;d.shadow.mapSize.set(2048,2048);Object.assign(d.shadow.camera,{near:1,far:46});d.shadow.radius=7;d.shadow.bias=-.0006;scene.add(d);
  tone();
}
function tone(){ const n=night();A.setTheme(n?'night':'day');if(!scene)return;
  lights.hemi.color.set(n?'#8b95e0':'#ffffff');lights.hemi.groundColor.set(n?'#3a3166':'#e2cfc4');
  lights.hemi.intensity=n?.62:1.55;lights.sun.intensity=n?1.6:2.5;lights.sun.color.set(n?'#a9bcff':'#fff0d6');lights.wallShade.color.set(n?'#07050f':'#5A459F');lights.wallShade.opacity=n?.42:.16;if(beams){beams.visible=n;leaves.visible=!n}scene.environmentIntensity=n?.12:.42;
  LU.uE.value=n?1.05:.32;LU.uFC.value.set('#ffbf86').multiplyScalar(n?2.3:.5);lights.table.intensity=n?9:0;lights.table.shadow.needsUpdate=true;VT.uDay.value=n?0:1;for(const p of lights.sconce)p.intensity=n?1.6:0;
  if(flies)flies.visible=n;for(const g of glows)g[0].material.opacity=level>1?(n?g[1]:g[1]*.12):n?g[1]*.3:0;fogM.uniforms.uL1.value.set(n?'#ffd9ae':'#ffffff');fogM.uniforms.uL2.value.set(n?'#8d76a8':'#e9d3da');
  PL.uni.uL.value=n?.085:.05;PL.uni.uSI.value=n?.22:.45;PL.uni.uN.value=n?.55:0;lights.fill.intensity=n?4:0;lights.screen.intensity=n?4:0;
}
// ---------- bushes outside: the window is one floor up, so only their tops reach it ----------
function garden(cx,cy,cz){ for(const b of bush){scene.remove(b);free(b)}bush=[]; const L=openW>6,left=-cx/px,right=(hw-cx)/px,S=L?1.05:.55,X=openW/2+S,ground=-(hh-cy)/px,H=[];
  hangMoon(L,left,right,cx);
  // each mound is x, top, radius. They stay beside and under the window, clear of the title
  const wide=right-X>2.6;
  const mounds=L?(wide?[[left-.2,-1.9,1.9],[left+1.5,-3.1,1.5],[left+2.6,-3.0,.95],[right+.2,-1.6,1.9],[right-1.5,-3.0,1.5],[right-2.6,-3.05,.95]]:[[left,-2.7,.95],[left+1.1,-3.0,.7],[right,-2.6,.95],[right-1.1,-3.0,.7]]):[[left-.22,-2.3,.56],[right+.22,-2.25,.56]];
  // carry them down to the ground so nothing floats; on a phone they hug the edges, beside the title
  if(L){const R=wide?1.5:.95;for(let y=wide?-4.4:-3.6;y>ground-R&&mounds.length<40;y-=R)mounds.push([left+(wide?.3:-.2),y,R],[right-(wide?.3:-.2),y,R])}
  else for(let y=-3.05;y>ground+.3&&mounds.length<60;y-=.55)mounds.push([left-.42,y,.46],[right+.42,y,.46]);
  // keep every mound off the title, whatever its width
  const rg=document.createRange();const tr=['h1','.sub'].map(q=>{rg.selectNodeContents(hero.querySelector(q));return rg.getBoundingClientRect()}).reduce((a,b)=>({left:Math.min(a.left,b.left),right:Math.max(a.right,b.right)})),hl=hero.getBoundingClientRect().left,near=cz/(cz-1.6);
  if(L)for(const m of mounds){const lim=(m[0]<0?tr.left-hl-cx:tr.right-hl-cx)/px/near,e=m[2]*1.72+(wide?m[0]<0?.55:.95:.5);m[0]=m[0]<0?Math.min(m[0],lim-e):Math.max(m[0],lim+e)}
  mounds.forEach(([x,top,R],k)=>{const g=new T.Group(),y=top-R,z=.75;g.position.set(x,y,z);const b=PL.shrub(R,k+1,{full:L&&k<6,bloom:L?(k===1||k===4?.17:k===2||k===5?.12:.03):.1});b.position.y=R*.02;g.add(b);scene.add(g);bush.push(g);if(top>-3.3)for(let i=0;i<(L?6:5);i++)H.push([x+(rnd(i+k*7)-.5)*R*2.6,top+(rnd(i*3+k)-.2)*2,1.6+rnd(i+k)])});
  // some fireflies wander over the wall, but never in front of the window
  for(let i=0;i<(L?14:7);i++){const a=rnd(i+61),b=rnd(i+83),sd=i%2?1:-1;H.push(L?[sd*(X+.7+a*(right-X-.4)),-2+b*5,.8]:[left+a*(right-left),i<4?2.55+b*.5:-2.75-b*.5,.8])}
  // ivy in its own pot at the right end. A few stems climb the wall and the frame, with uneven gaps between leaves
  if(ivy){scene.remove(ivy);free(ivy)}ivy=new T.Group();scene.add(ivy);
  {const Y=2.22,onWall=L&&right-X>1.5,q=L?1:.62,bx=onWall?X+.86:Math.min(X+(L?.02:.1),right-.2),by=onWall?-1.75:-Y,bz=onWall?.46:.5,h=.5*q,R=.33*q,m=potM||(potM=clay('#c9785a',.88,{bumpMap:TX.fine,bumpScale:.8})),br=brassM||(brassM=clay('#4a4350',.5,{metalness:.6}));
    const add=(g,mt,x,y,z,rx=0,rz=0)=>{const o=new T.Mesh(g,mt);o.position.set(x,y,z);o.rotation.set(rx,0,rz);o.castShadow=o.receiveShadow=true;ivy.add(o)};
    add(new T.CylinderGeometry(R,R*.74,h,36),m,bx,by+h/2,bz);add(new T.CylinderGeometry(R*1.12,R*1.08,h*.24,36),m,bx,by+h*.92,bz);add(new T.CylinderGeometry(R*.98,R*.98,.02,24),clay('#4c3a33',1),bx,by+h*1.045,bz);
    if(onWall){add(new T.TorusGeometry(R*.98,.022,8,40),br,bx,by+h*.72,bz,Math.PI/2);for(const d of [-1,1])add(new T.CylinderGeometry(.018,.018,bz,8),br,bx+d*R*.8,by+h*.72,bz/2,Math.PI/2);add(new T.CylinderGeometry(.02,.02,.72,8),br,bx,by+.05,bz*.42,-.62);add(new T.BoxGeometry(.1,.62,.03),br,bx,by+.12,.03)}
    const top=by+h*1.05,IV=[],PT=[];
    const stem=(pts,k,s0,s1,gap,th=.02)=>{const c=new T.CatmullRomCurve3(pts.map(p=>V(p[0],p[1],p[2]??.09)));ivy.add(new T.Mesh(new T.TubeGeometry(c,60,th*q,6),PL.stem));const len=c.getLength();let u=.05+rnd(k)*.1,i=0;
      while(u<len){const t=u/len,v=c.getPoint(t),e=(i%2?1:-1)*(rnd(i+k*5)<.12?-1:1),z=rnd(i*1.3+k*3),w=rnd(i*2.1+k),size=(s0+(s1-s0)*t)*(.8+w*.45)*q,dir=V(e*(.7+z*.5),-.35+(w-.5)*1.1,.3).normalize(),a=v.clone().addScaledVector(dir,(.05+z*.09)*q).add(V(0,.03,.05));PT.push([v,a,.007*q]);IV.push([a,V(dir.x*.75,-.5-z*.4,.14).normalize(),V(e*.16+(w-.5)*.3,.3,1).normalize(),size,.74+z*.42,t>.82?.4+w*.3:w*.2,v,[k*2.1+t*4,by,k]]);
        u+=gap*q*(.55+rnd(i+k*7)*1.05)+(rnd(i*3+k)<.13?gap*q*1.3:0);i++}};
    const fx=X+.34*q,wx=Math.min(fx+.3*q,right-.1);
    // main stem: up beside the frame, over the corner, then along the top
    stem([[bx-.05*q,top,bz],[bx-.12*q,top+.3*q,bz*.6],[(bx+wx)/2-.05,top+.75*q,.14],[wx-.08*q,-.35],[wx+.09*q,.7],[wx-.1*q,1.75],[wx-.02*q,Y+.3],[fx-.32*q,Y+.52,.2],[X-.9*q,Y+.42,.44],[X-1.9*q,Y+.5,.4],[X-3.1*q,Y+.4,.46]],1,.38,.2,.13,.026);
    stem([[bx+.1*q,top,bz],[bx+.2*q,top+.35*q,bz*.6],[Math.min(bx+.16*q,right-.1),top+1.1*q,.1],[Math.min(bx+.3*q,right-.08),top+1.8*q],[Math.min(bx+.12*q,right-.1),top+2.5*q]],2,.34,.17,.15);
    stem([[X-.95*q,Y+.42,.46],[X-1.08*q,Y+.12,.52],[X-1.0*q,Y-.38*q,.5]],3,.24,.14,.14,.013);stem([[X-2.3*q,Y+.46,.46],[X-2.42*q,Y+.16,.52],[X-2.36*q,Y-.16*q,.5]],4,.22,.14,.14,.013);
    stem([[bx-.2*q,top,bz+.1],[bx-.42*q,top+.06*q,bz+.2],[bx-.5*q,top-.35*q,bz+.22],[bx-.44*q,top-.8*q,bz+.18]],5,.24,.13,.17,.015);stem([[bx+.15*q,top,bz+.15],[bx+.36*q,top+.04*q,bz+.26],[bx+.42*q,top-.4*q,bz+.26]],6,.24,.14,.17,.015);
    if(onWall&&right-X>2.4)stem([[bx+.24,top+1.6],[bx+.62,top+2.0],[bx+.82,top+2.6],[bx+1.25,top+2.9]],7,.24,.13,.2,.015);
    PL.sticks(PT,ivy);PL.place('ivy',IV,ivy,{w:.32})}
  // fireflies: the same light as the ones down the page (drift.js), plus a source that only the bloom pass sees. Each one breathes at its own pace
  if(flies){scene.remove(flies);flies.traverse(o=>o.material&&o.material.dispose())}flies=new T.Group();flies.visible=night();H.forEach(h=>{const a=new T.Sprite(fm[0].clone()),e=new T.Sprite(fm[1].clone());a.scale.setScalar(L?.8:.56);e.scale.setScalar(L?.24:.18);e.layers.set(1);const g=new T.Group();g.add(a,e);g.userData.h=h;flies.add(g)});scene.add(flies)}
let potM=null,brassM=null;
const flyT=ren&&tex(256,256,(x,w)=>{for(const[r,q]of[[1,[[0,'255,226,110,.95'],[.1,'255,226,110,.68'],[.25,'255,226,110,.35'],[.4,'255,226,110,.17'],[.55,'255,226,110,.08'],[.7,'255,226,110,.03'],[.85,'255,226,110,.008'],[1,'255,226,110,0']]],[.1,[[0,'255,253,232,1'],[.45,'255,253,232,.95'],[1,'255,244,190,0']]]]){const g=x.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2*r);for(const[a,c]of q)g.addColorStop(a,`rgba(${c})`);x.fillStyle=g;x.fillRect(0,0,w,w)}});
const fm=ren&&[flyT,glowT].map(map=>new T.SpriteMaterial({map,blending:T.AdditiveBlending,transparent:true,depthWrite:false,toneMapped:false}));
if(fm)fm[1].color.setRGB(15,9.6,2.1);           // far brighter than white, so it blooms
// ---------- fit the 3D window exactly to its place in the layout ----------
const FOV=36,ANGLE={low:7,mid:13,high:20};let UP=2.5,tilt='mid',view=null,hw=0,hh=0,px=1;const anchor=ren&&new T.Vector3();
let was='';function fit(){ if(!ren)return; const h=hero.getBoundingClientRect(),s=stage.getBoundingClientRect(),w=s.width<520?4.16:8.56,now=[h.width,h.height,s.left-h.left,s.top-h.top,s.width,s.height,devicePixelRatio].map(v=>v.toFixed(1)).join();if(s.width<200||h.height<200)return;if(now===was)return;was=now;const old=scene;if(w!==openW)build(w);
  hw=h.width;hh=h.height;const cx=s.left-h.left+s.width/2,cy=s.top-h.top+s.height*.485,FW=2*Math.max(cx,hw-cx),FH=2*Math.max(cy,hh-cy);
  px=s.width/(w+2.7);cam=new T.PerspectiveCamera(FOV,FW/FH,1,90);view=[FW,FH,FW/2-cx,FH/2-cy];cam.position.z=FH/px/2/Math.tan(FOV*Math.PI/360);{const c=lights.sun.shadow.camera,e=hw/px/2+3;Object.assign(c,{left:-e,right:e,top:9,bottom:-(hh/px)});c.updateProjectionMatrix()}UP=Math.tan(ANGLE[tilt]*Math.PI/180)*cam.position.z;garden(cx,cy,cam.position.z);
  ren.setPixelRatio(dots());ren.setSize(hw,hh,false);glowSize();ren.shadowMap.enabled=true;ren.shadowMap.autoUpdate=false;ren.shadowMap.needsUpdate=true;if(old&&old!==scene)stale.push(old);if(shown)draw()}
let stale=[];
// give back the memory of anything taken out of the scene, except what the new scene still uses
function free(o){o.traverse(m=>{if(m.isInstancedMesh)m.dispose();if(m.geometry)m.geometry.dispose()})}
function clear(old){const keep=new Set(),pics=new Set([envT]);scene.traverse(o=>{if(o.material){keep.add(o.material);for(const v of Object.values(o.material))if(v&&v.isTexture)pics.add(v)}});old.traverse(o=>{if(o.isLight)o.dispose();if(o.material&&!keep.has(o.material)){for(const v of Object.values(o.material))if(v&&v.isTexture&&!pics.has(v))v.dispose();o.material.dispose()}});free(old)}
// Sharpness comes first: phones always get every dot they can show (up to 2 per point), and big screens stay under about 3.6 million dots.
function dots(){const full=Math.min(devicePixelRatio,hw<700?2:1.75,Math.max(1,Math.sqrt(3.6e6/(hw*hh))));return level>1?Math.min(full,hw<700?1.75:1.25):full}

// ---------- one clock drives everything ----------
let playing=!matchMedia('(prefers-reduced-motion:reduce)').matches; try{const s=localStorage.getItem('shri-move');if(s)playing=s==='on'}catch{}
let seen=true,last=0,clock=0,next=2500,count=0,g=null,want=null,wind=0,sway=0,vel=0,look={x:0,y:0},aim={x:0,y:0},ptr={x:-999,y:-999},fly=null,raf=0;
let ready=false,born=1e12;function draw(){ if(!scene||!cam||!ready)return;const arrive=playing&&!still?clamp((performance.now()-born)/1300,0,1):1,up=1-Math.pow(1-arrive,3);bush.forEach(b=>{b.userData.y??=b.position.y;b.position.y=b.userData.y-(1-up)*1.1});if(arrive<1)ren.shadowMap.needsUpdate=true;
  PL.uni.uT.value=clock*.001;PL.uni.uW.value=Math.max(0,sway);cam.position.y=UP;const[a,b,c,d2]=view;cam.setViewOffset(a,b,c-cam.position.x*px,d2+cam.position.y*px,hw,hh);cam.updateMatrixWorld();
  babies.forEach((b,i)=>{b.rotation.z=sway*(.24+i*.05)+Math.sin(clock*.0013+i*2)*.02;b.rotation.x=Math.sin(clock*.0011+i)*.02-Math.abs(sway)*.06});
  const o=draw.o||(draw.o=new T.Object3D());for(let i=0;i<petals.count;i++){const t=(clock*.00004*(1+(i%5)*.25)+i/petals.count+drift*(.8+(i%4)*.2))%1,k=hw/px/2+1;o.position.set(-k+t*2*k,2.8-((i*1.7)%6)-t*1.2+Math.sin(clock*.001+i)*.18,1+(i%4)*.5);o.rotation.set(clock*.001+i,clock*.0013+i*2,i+clock*.0004);const sc=playing&&!still?(.17+(i%3)*.05)*clamp((performance.now()-born-900-i*60)/700,0,1):0;o.scale.setScalar(sc);o.updateMatrix();petals.setMatrixAt(i,o.matrix)}petals.instanceMatrix.needsUpdate=true;
  if(flies.visible)flies.children.forEach((g,i)=>{const[x,y,z]=g.userData.h,t=clock*.001;g.position.set(x+Math.sin(t*.42+i*2)*.5+Math.sin(t*.9+i)*.12+wind*.5,y+Math.sin(t*.6+i)*.32,z);const p=.35+.65*Math.pow(.5+.5*Math.sin(t*(1.1+(i%4)*.23)+i*1.7),1.6);const s=playing?clamp((performance.now()-born-900-i*80)/900,0,1):1;g.children[0].material.opacity=p*s;g.children[1].material.opacity=p*s});
  VT.uT.value=clock*.001;fogM.uniforms.uW2.value=Math.max(-1,Math.min(1,sway*1.3));
  if(level<2&&beat++%(level?8:g||Math.abs(sway)>.05?3:6)===0)ren.shadowMap.needsUpdate=true;   // shadows refresh less often when the air is calm
  ren.render(scene,cam);glow();
  // keep the drawn avatar on its spot behind the sill while the view shifts
  anchor.set(me.x,me.y,me.z).project(cam);const s=stage.getBoundingClientRect(),h=hero.getBoundingClientRect(),x=(anchor.x+1)/2*hw+h.left-s.left,y=(1-anchor.y)/2*hh+h.top-s.top;
  av.style.width=me.w*px*cam.position.z/(cam.position.z-me.z)+'px';av.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-51%,-86.3%)`;tuck(x,y,s,h)}
// the avatar is drawn over the scene, so cut the laptop's outline out of it to let the lid sit in front
let tucked='';function tuck(x,y,s,h){const {W,H,lid}=lap.userData,w=av.offsetWidth,q=av.offsetHeight,k=[x,y,w,q].map(v=>v.toFixed(1)).join();if(k===tucked||!w)return;tucked=k;const R=.085,a=W/2+.012,P=[];lid.updateWorldMatrix(true,false);
  for(const[cx,cy,t0]of[[a-R,R,-90],[a-R,H-R,0],[-a+R,H-R,90],[-a+R,R,180]])for(let i=0;i<=4;i++){const t=(t0+i*22.5)*Math.PI/180;anchor.set(cx+Math.cos(t)*R,cy+Math.sin(t)*(R+.012),.042).applyMatrix4(lid.matrixWorld).project(cam);P.push(`${((anchor.x+1)/2*hw+h.left-s.left-x+.51*w).toFixed(1)}px ${((1-anchor.y)/2*hh+h.top-s.top-y+.863*q).toFixed(1)}px`)}
  const o=80;av.style.clipPath=`polygon(evenodd,-${o}px -${o}px,${w+o}px -${o}px,${w+o}px ${q+o}px,-${o}px ${q+o}px,-${o}px -${o}px,${P.join()},${P[0]})`}
let drift=0,beat=0;
const busy=()=>{const r=mail.getBoundingClientRect();return Math.hypot(ptr.x-clamp(ptr.x,r.left,r.right),ptr.y-clamp(ptr.y,r.top,r.bottom))<CFG.near||mail===document.activeElement||!document.querySelector('#cases').hidden||scrollY>hero.offsetHeight*.5};
let forced=false;                                      // the test button always lets it fly
function lift(f){ if(fly||(!f&&busy()))return; const r=mail.getBoundingClientRect(),c=mail.cloneNode(true);c.className='btn p flyer';c.setAttribute('aria-hidden','true');c.tabIndex=-1;c.removeAttribute('href');Object.assign(c.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});document.body.append(c);mail.classList.add('gone');fly={c,t:0,r,f}}
function land(){ if(!fly)return;fly.c.remove();mail.classList.remove('gone');fly=null}
function flight(dt){ if(!fly)return; const near=!fly.f&&busy(); fly.t+=dt*(near&&fly.t>0?3:1);const p=clamp(fly.t/CFG.big,0,1),out=ease(clamp(p/.42,0,1)),back=ease(clamp((p-.55)/.45,0,1)),k=out-back;
  const dx=Math.min(innerWidth*.34,420),toR=fly.r.right+dx<innerWidth-20?1:-1;
  fly.c.style.transform=`translate(${(toR*dx*k).toFixed(1)}px,${(-k*190+Math.sin(p*13)*26*k).toFixed(1)}px) rotate(${(Math.sin(p*9)*24*k).toFixed(1)}deg)`;if(p>=1)land()}
function tick(now){raf=0;const dt=Math.min(now-(last||now),200);last=now;if(!playing||!seen)return;clock+=dt;
  if(!g&&clock>=next){count++;const big=want?want==='big':count%CFG.bigEvery===0;want=null;g={t:0,big,len:big?CFG.big:CFG.small};A.gust(big?1:.4,1);if(big)lift(forced);forced=false}
  if(g){g.t+=dt;const p=g.t/g.len;wind=Math.sin(Math.min(p,1)*Math.PI)*(g.big?1:.5);if(p>=1){g=null;wind=0;next=clock+CFG.gap}}
  const goal=wind+Math.sin(clock*.009)*wind*.35;                            // a soft spring, in small steps so slow devices stay steady
  for(let left=dt/1000;left>0;left-=.008){const h=Math.min(left,.008);vel+=((goal-sway)*60-vel*9)*h;sway=clamp(sway+vel*h,-1.5,1.5)}
  drift+=wind*dt*.00016;
  look.x+=(aim.x-look.x)*Math.min(1,dt*.007);look.y+=(aim.y-look.y)*Math.min(1,dt*.007);
  pace(dt);flight(dt);held+=dt;if(held>(level?30:12)){A.look(aim.x,aim.y);A.tick(held/1000);held=0;if(!still)draw()}raf=requestAnimationFrame(tick)}   // at most about 60 pictures a second, 30 on slower devices
let held=0;
// if a device can't keep up, draw fewer pixels first, then stop refreshing shadows
// If a device can't keep up, first draw less often, then drop the haze and glow, and only then hold the room still at full quality. The avatar keeps moving.
// 30 pictures a second is fine: phones do that on low battery.
let slow=0,frames=0,level=0,still=false;const hold=/[?&]q=0/.test(location.search);
function pace(dt){if(!ren||!dt||hold||still)return;frames++;slow+=dt;if(slow<900||(frames<24&&slow<2400))return;const avg=slow/frames;frames=slow=0;if(avg<(level>1?55:40))return;
  if(level<2)level++;else{still=true;level=0}
  ren.setPixelRatio(dots());ren.setSize(hw,hh,false);ren.shadowMap.needsUpdate=true;tone();draw()}
const go=()=>{last=0;if(!raf&&playing&&seen&&shown)raf=requestAnimationFrame(tick)};
addEventListener('pointermove',e=>{ptr={x:e.clientX,y:e.clientY};const r=av.getBoundingClientRect();aim.x=clamp((e.clientX-r.left-r.width*.45)/(innerWidth*.4),-1,1);aim.y=clamp((e.clientY-r.top-r.height*.4)/(innerHeight*.45),-1,1)},{passive:true});
addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')ptr={x:-999,y:-999}});
document.addEventListener('pointerleave',()=>{aim={x:0,y:0};ptr={x:-999,y:-999}});
const label=()=>{{const t=playing?'Pause movement':'Play movement';pauseB.querySelector('.tx').textContent=playing?'Pause':'Play';pauseB.setAttribute('aria-label',t);pauseB.title=t;pauseB.classList.toggle('off',!playing);root.dataset.move=playing?'on':'off';dispatchEvent(new Event('shri-move'))}if(gustB)gustB.disabled=!playing};
pauseB.onclick=()=>{playing=!playing;try{localStorage.setItem('shri-move',playing?'on':'off')}catch{}if(!playing){land();g=null;wind=0;sway=0;vel=0;aim={x:0,y:0};look={x:0,y:0};next=clock+1500;A.look(null);A.render();draw()}label();go()};
if(gustB)gustB.onclick=()=>{if(fly)return;g=null;want='big';forced=true;next=clock};
new IntersectionObserver(([e])=>{seen=e.isIntersecting;root.classList.toggle('past',!seen);if(!seen)land();go()}).observe(hero);
new MutationObserver(()=>{tone();draw()}).observe(root,{attributes:true,attributeFilter:['data-mode']});mq.addEventListener('change',()=>{tone();draw()});
// build the scene, let the graphics card get ready in the background, then show it
await document.fonts.ready;await rest();fit();await rest();
const warm=(o,c,t)=>{ren.setRenderTarget(t);const p=ren.compileAsync(o,c,o===qs?null:scene);ren.setRenderTarget(null);return p};
const prepare=()=>{const jobs=[warm(scene,cam,null)],glowing=[];cam.layers.set(1);scene.traverse(o=>{if(o.material&&o.layers.isEnabled(1))glowing.push(o)});for(const o of glowing)jobs.push(warm(o,cam,rA));cam.layers.set(0);
 quad.material=blurM;jobs.push(warm(qs,qc,rA));quad.material=addM;jobs.push(warm(qs,qc,null));
 return Promise.all([...jobs,Promise.race([Promise.all(PH),new Promise(k=>setTimeout(k,2500))])])};await prepare();
await rest();ready=true;draw();await rest();shown=true;born=performance.now();A.render();hero.classList.add('live');draw();
// while the size is changing, the still picture stands in. The scene is rebuilt once, when the size settles
let wait=0;const settle=()=>{const h=hero.getBoundingClientRect(),k=h.width.toFixed(1)+h.height.toFixed(1)+devicePixelRatio;if(k===settle.k)return;settle.k=k;if(!settle.on){settle.on=true;fit();return}ready=shown=false;hero.classList.remove('live');clearTimeout(wait);wait=setTimeout(async()=>{if(lost)return;const turn=++settle.n;ready=shown=false;if(stage.clientWidth<200)return;fit();await prepare();if(turn!==settle.n||lost)return;
  ready=shown=true;ren.shadowMap.needsUpdate=true;draw();stale.forEach(clear);stale=[];slow=frames=0;if(stage.clientWidth>=200)hero.classList.add('live');go()},180)};settle.n=0;
let lost=false;cv.addEventListener('webglcontextlost',()=>{lost=true;still=true;hero.classList.remove('live')});   // if the graphics card gives up, keep the still picture
const ro=new ResizeObserver(settle);ro.observe(hero);label();go();
window.__room={state:()=>({playing,count,level,still,mem:ren&&{...ren.info.memory,programs:ren.info.programs.length},dots:ren?.getPixelRatio(),calls:ren?.info.render.calls,tris:ren?.info.render.triangles,flying:!!fly,gust:!!g,wind,look})};
};
const start=()=>window.requestIdleCallback?requestIdleCallback(boot,{timeout:600}):setTimeout(boot,60);
if(document.readyState==='complete')start();else addEventListener('load',start);
