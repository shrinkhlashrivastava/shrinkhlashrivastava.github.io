// Petals by day and fireflies at night, drifting down the rest of the page. They stay in the margins, never over the work or the text.
// Where the margins are narrow, as on phones and small laptops, a few stay inside them, sized to fit.
(()=>{
const root=document.documentElement,hero=document.querySelector('.hero'),c=document.createElement('canvas'),x=c.getContext('2d'),mq=matchMedia('(prefers-color-scheme:dark)');
c.setAttribute('aria-hidden','true');c.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:1';document.body.append(c);
const night=()=>root.dataset.mode?root.dataset.mode==='dark':mq.matches,on=()=>root.dataset.move!=='off'&&!document.hidden;
let edge=false,W=0,H=0,P=[],raf=0,last=0,t=0,sy=scrollY,col=[0,0];
// a firefly is its own light: a nearly white core, and a warm bloom that fades to nothing at the edge
const light=(n,stops)=>{const c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d'),r=g.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);stops.forEach(q=>r.addColorStop(...q));g.fillStyle=r;g.fillRect(0,0,n,n);return c};
const bloom=light(160,[[0,.95],[.1,.68],[.25,.35],[.4,.17],[.55,.08],[.7,.03],[.85,.008],[1,0]].map(([p,a])=>[p,`rgba(255,226,110,${a})`])),core=light(32,[[0,'rgba(255,253,232,1)'],[.45,'rgba(255,253,232,.95)'],[1,'rgba(255,244,190,0)']]);
function size(){const k=Math.min(devicePixelRatio,1.5);W=innerWidth;H=innerHeight;c.width=W*k;c.height=H*k;x.setTransform(k,0,0,k,0,0);const w=document.querySelector('#work .wrap'),r=w.getBoundingClientRect(),q=getComputedStyle(w);col=[r.left+parseFloat(q.paddingLeft),r.right-parseFloat(q.paddingRight)];
  edge=col[0]<120;const n=edge?(col[0]<30?8:12):Math.min(34,Math.round(W/46));P=Array.from({length:n},(_,i)=>P[i]||{x:Math.random()*W,y:Math.random()*H,s:.7+Math.random()*.6,p:Math.random()*7,v:.6+Math.random()*.8})}
function draw(now){raf=0;const dt=Math.min(now-(last||now),60);last=now;const hb=hero.getBoundingClientRect().bottom;x.clearRect(0,0,W,H);if(!on()||col[0]<16)return;if(hb>=H){sy=scrollY;return}
  t+=dt*.001;const ds=scrollY-sy;sy=scrollY;const N=night();
  for(const a of P){a.y-=ds*.75;if(N){a.x+=(Math.sin(t*.5+a.p)*14+Math.sin(t*1.3+a.p*3)*8)*dt*.001;a.y+=(Math.cos(t*.42+a.p*2)*12-3)*dt*.001}else{a.x+=(16*a.v+Math.sin(t+a.p)*14)*dt*.001;a.y+=(20*a.v+Math.sin(t*1.7+a.p)*8)*dt*.001}
    const m=col[0]/2,k=edge?Math.min(1,m/20):1;if(edge){const r=Math.max(0,m-10*k);a.x=(P.indexOf(a)%2?W-m:m)+Math.sin(t*.7*a.v+a.p)*r*.6}
    if(a.x>W+20)a.x=-19;if(a.x<-20)a.x=W+19;{const h=H+40;a.y=((a.y+20)%h+h)%h-20}   // wrap by the full height, so a fast scroll keeps them spread out
    const gap=N?28:14,over=!edge&&a.x>col[0]-gap&&a.x<col[1]+gap,al=Math.max(0,Math.min(1,(a.y-hb)/60))*(over?0:1);a.a=(a.a??al)+(al-(a.a??al))*Math.min(1,dt*.006);if(a.a<.01)continue;
    if(N){const b=.3+.7*Math.pow(.5+.5*Math.sin(t*(1.1+a.v*.5)+a.p*4),1.6),s=edge?Math.min(34*a.s,m*.9):34*a.s,d=(s<12?2:3)*(.8+.2*b);x.globalAlpha=a.a*b;x.drawImage(bloom,a.x-s,a.y-s,s*2,s*2);x.globalAlpha=a.a*Math.min(1,b*1.25);x.drawImage(core,a.x-d,a.y-d,d*2,d*2)}
    else{x.globalAlpha=a.a;x.save();x.translate(a.x,a.y);x.rotate(t*.7*a.v+a.p);x.scale(a.s*k,a.s*k*(.45+.55*Math.abs(Math.sin(t*.9+a.p))));x.fillStyle=['#F0587F','#F27B62','#DB5A9A'][Math.floor(a.p)%3];x.beginPath();x.moveTo(0,9);x.bezierCurveTo(-8,4,-7,-7,-2,-8);x.quadraticCurveTo(0,-7,0,-5.5);x.quadraticCurveTo(0,-7,2,-8);x.bezierCurveTo(7,-7,8,4,0,9);x.fill();x.restore()}}
  x.globalAlpha=1;go()}
const go=()=>{if(!raf)raf=requestAnimationFrame(draw)},wake=()=>{last=0;go()};
new ResizeObserver(()=>{size();wake()}).observe(root);addEventListener('scroll',()=>{if(!raf)wake()},{passive:true});addEventListener('shri-move',wake);document.addEventListener('visibilitychange',wake);size();wake();
window.__drift={n:()=>P.length,shown:()=>P.filter(a=>a.a>.05).length};
})();
