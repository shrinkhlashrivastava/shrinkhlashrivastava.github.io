// The sunflower cursor. It opens over anything you can click, and a click lets a few petals go.
(()=>{
const N=12,flower=(open,px)=>{const c=24,r=open?14.5:11.5,p=(n,rr,rx,ry,off,col)=>Array.from({length:n},(_,i)=>`<path d='M24 ${24-rr+ry} C${24-rx} ${24-rr+2} ${24-rx*.8} ${24-rr-ry*.7} 24 ${24-rr-ry} C${24+rx*.8} ${24-rr-ry*.7} ${24+rx} ${24-rr+2} 24 ${24-rr+ry}Z' transform='rotate(${360/n*i+off} 24 24)' fill='${col}' stroke='#7A4A0C' stroke-width='.8'/>`).join('');
  const seeds=Array.from({length:26},(_,i)=>{const a=i*2.4,d=Math.sqrt(i/26)*(open?6.4:5.4);return`<circle cx='${(24+Math.cos(a)*d).toFixed(1)}' cy='${(24+Math.sin(a)*d).toFixed(1)}' r='.75' fill='${i<8?'#7E9A3A':'#B9793A'}'/>`}).join('');
  return`<svg xmlns='http://www.w3.org/2000/svg' width='${px}' height='${px}' viewBox='0 0 48 48'>${p(N,r,open?4.3:3.4,open?7.6:6.2,15,'#E99A1B')}${p(N,r-.6,open?4:3.2,open?7.2:5.8,0,'#FFC93A')}<circle cx='24' cy='24' r='${open?7.6:6.4}' fill='#4A2A14' stroke='#2E190B' stroke-width='.8'/>${seeds}<circle cx='24' cy='24' r='1.3' fill='#fff'/></svg>`};
const uri=s=>'data:image/svg+xml,'+encodeURIComponent(s),st=document.createElement('style');document.head.append(st);
const rule=(a,b)=>`@media(pointer:fine){html{cursor:${a} 24 24,auto}a,button,summary,label,select,[role=button]{cursor:${b} 24 24,pointer!important}input,textarea{cursor:text}button:disabled{cursor:${a} 24 24,not-allowed!important}}`;
st.textContent=rule(`url("${uri(flower(0,48))}")`,`url("${uri(flower(1,48))}")`);
// sharper on high-density screens, and safe where SVG cursors are not supported
const png=(open,k)=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>{try{const c=document.createElement('canvas');c.width=c.height=48*k;c.getContext('2d').drawImage(i,0,0,48*k,48*k);ok(c.toDataURL())}catch(e){no(e)}};i.onerror=no;i.src=uri(flower(open,48*k))});
Promise.all([png(0,1),png(0,2),png(1,1),png(1,2)]).then(([a,b,c,d])=>{const set=(x,y)=>`-webkit-image-set(url("${x}") 1x,url("${y}") 2x)`;if(CSS.supports('cursor',set(a,b)+' 24 24,auto'))st.textContent+=rule(set(a,b),set(c,d))}).catch(()=>{});
// the click effect
const calm=()=>document.documentElement.dataset.move==='off'||(document.documentElement.dataset.move!=='on'&&matchMedia('(prefers-reduced-motion:reduce)').matches);
let live=0;addEventListener('pointerdown',e=>{if(calm()||live>40||e.button)return;const hit=e.target.closest?.('a,button,summary,[role=button]'),n=hit?10:5;
  for(let i=0;i<n;i++){const p=document.createElement('i'),a=Math.PI*2*(i+Math.random()*.6)/n,d=(hit?46:30)*(.7+Math.random()*.6),s=hit?9:7;live++;p.setAttribute('aria-hidden','true');p.style.cssText=`position:fixed;left:${e.clientX-s/2}px;top:${e.clientY-s}px;width:${s}px;height:${s*1.9}px;border-radius:50% 50% 50% 50%/70% 70% 30% 30%;background:linear-gradient(#FFD75A,#EE9A1C);box-shadow:0 0 0 .7px #8A5510;pointer-events:none;z-index:99`;document.body.append(p);
    const x=Math.cos(a)*d,y=Math.sin(a)*d,t=a+Math.PI/2;p.animate([{transform:`translate(0,0) rotate(${t}rad) scale(.3)`,opacity:1},{transform:`translate(${x}px,${y}px) rotate(${t+.5}rad) scale(1)`,opacity:1,offset:.45,easing:'ease-in'},{transform:`translate(${x*1.25}px,${y+46}px) rotate(${t+2.2}rad) scale(.8)`,opacity:0}],{duration:900+Math.random()*300,easing:'cubic-bezier(.15,.8,.3,1)'}).onfinish=()=>{p.remove();live--}}},{passive:true});
})();
