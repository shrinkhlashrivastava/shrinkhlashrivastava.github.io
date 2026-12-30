/* Shrinkhla's cartoon avatar. 2D, transparent background, no libraries, no timers, no listeners.
   ShriAvatar.mount(element, { theme, arms, hair, pose })  element is an <svg>, a <g>, or any HTML element (an <svg> is added inside)
   ShriAvatar.tick(dt)            call once per frame with seconds since the last one. Nothing moves without it
   ShriAvatar.look(x, y)          -1..1 each way, 0,0 = straight ahead. look(null) = back to rest
                                  pose 'typing' = hands on a keyboard, and rest means looking at the monitor on the viewer's left
   ShriAvatar.gust(strength, dir) strength 0..1 (0.4 small, 1 big). dir 1 = towards the viewer's right, -1 = left
   ShriAvatar.setTheme('day' | 'night')
   ShriAvatar.setHair('original' (default) | 'waves' | 'curls' | 'ponytail')   or mount with { hair }
   ShriAvatar.drawTo(ctx, pxPerUnit)   the same drawing on a canvas, for a texture
   ShriAvatar.create(options)     a second, separate avatar with the same methods
   Groups: av-hair-back, av-body, av-head, av-eyes, av-hair-front, av-arms (in drawing order).
   Poses: 'typing' (default) = blue flower blouse, hands on a keyboard, seen from slightly above. 'folded' = purple top.
   Units: VIEW = [70, 95, 280, 292]. Typing: the desk's far edge meets the body at y = 347 and must cover the body
   below it, but sit behind av-arms. Keyboard behind av-arms, about x 131-268, y 356-378. */
(()=>{
const VIEW=[70,95,280,292];
const GROUPS=['av-hair-back','av-body','av-head','av-eyes','av-hair-front','av-arms'],order=P=>GROUPS.flatMap(g=>P.filter(p=>p.g==g));
let uid=0;
function createAvatar(opt={}){
const INK='#161515',THEMES={
 day:{blue:'#5F9DB8',blueS:'#457F9B',petal:'#FBF1E0',gold:'#D9A94E',skin:'#FBE3DD',shade:'#EFC9C3',blush:'#F3A9A4',cloth:'#8570C6',clothS:'#6F5AB2'},
 night:{blue:'#4C86A3',blueS:'#386C88',petal:'#F2DFC2',gold:'#C8964A',skin:'#FBDCCB',shade:'#E8B9A6',blush:'#EE9C86',cloth:'#6F5BB0',clothS:'#584695'}};
let C=THEMES[opt.theme]||THEMES.day,arms=opt.arms!==false;
// head and hair follow the lines of the original avatar
const FACE='M154 176 C156 150 164 132 180 131 C202 131 210 150 218 174 C220 190 213 200 214 210 C218 218 216 230 206 228 C196 231 180 230 170 224 C156 214 154 196 154 176Z';
const NECK='M180 222 L206 222 C213 226 215.500 232 215.500 238 C215.500 246 215 253 219 260 C208 266 188 266 176 259Z',NSH='M190 226 C197 226.500 203 225 209 222 L216 220 L216.500 228 C211 236 202 240 193 240Z';
const TORSO='M177 256.500 C164 259 148 262 139 276 C130 292 126 320 124 354 L276 354 C275 320 272 290 262 274 C252 261 232 258 215 253.500 C209 256 203 257.300 199 257.500 L193 270 L191.500 257.300 C186 257.300 181 257 177 256.500Z';
const TORSOL='M177 256.500 C164 259 148 262 139 276 C130 292 126 320 124 354 M276 354 C275 320 272 290 262 274 C252 261 232 258 215 253.500';
const COLLAR='M177 256 C182 257.500 187 257.700 191 257.700 L192.500 270.500 L199 257.700 C204 257.300 210 256 216 253.500';
const ARMB='M136 300 C126 312 116 330 118 342 C120 352 132 354 146 353 L196 351 L198 326 C184 324 166 324 152 327 L150 306Z';
const ARMBL='M134 300 C125 313 116 330 118 342 C120 352 132 354 146 353.500 M151 303 C151 311 151.500 319 153 326.500 C165 323.500 178 324 188 326';
const ARMF='M262 296 C272 306 284 326 283 339 C282 351 270 354 256 353.500 C232 353 206 352 186 350 L184 327 C204 323 226 322 243 324 L246 308';
const CUFF='M186 325.500 C182 332 182 344 187 351.500 L196 351.500 C192 343 192 333 195 324.500Z';
const HAND='M185 328 C174 325 163 326 154 332 C148 335 146 340 150 341.500 C146 344 148 348.500 153 348 C154 351.500 159 352.500 164 351.500 C172 352 180 351 186 349.500Z',FING='M150 341.500 C156 340 161 339.500 166 339.800 M153 348 C158 346.500 162 346 167 346.200';
const HAIRS={
original:{front:'M151 278 C141 278 136 271 128 269 C116 265 112 254 116 242 C120 232 131 228 133 219 C134 208 129 200 131 186 C133 172 146 165 150.5 151 C153 134 165 121 182 115 C198 111 213 112 226 119.5 C240 128 247 139 253 150 C259 159 269 165 274 176 C279 189 277 203 281 210 C286 218 295 221 298 233 C300 246 293 258 282 261.5 C272 265 267 269 259 274 C252 278 244 279 237 277.5 C226 273 218 264 214 253 C213 241 219 236 217 226 C214 216 208.500 211 209 202 C210 192 215 186 215 177 C214 167 206 162 203 151 C200 142 198 136.500 191 137 C187 137 185 139 182.500 139.800 C177 136 171 137 167 144 C161 155 159 165 159 177 C159 190 160 200 162 209 C165 217 173 224 183 226.500 C187 227.300 191 227.200 195 226.500 L194.700 231 C196 241 192 248 184 253.500 C180 260 177 267 171 271.500 C165 276 158 278 151 278Z',back:'M158 180 L236 180 C246 210 246 240 240 272 C214 266 180 268 156 272 C150 240 152 210 158 180Z',len:108,str:[[276,196,40,7,.1],[290,232,46,9,.5],[270,264,38,8,.9],[118,238,-34,7,.3],[126,262,-30,7,.8]]},
waves:{front:'M150 314 C138 312 132 304 133 294 C120 290 113 280 117 268 C108 258 110 246 119 239 C113 226 118 214 127 207 C123 192 128 177 140 168 C146 160 148 150 152 140 C158 122 176 112 198 112 C222 112 242 124 252 144 C257 156 266 162 273 172 C283 185 279 198 281 206 C293 214 296 228 289 240 C298 250 296 264 286 271 C289 284 281 295 270 298 C268 310 256 318 244 314 C234 312 229 304 231 294 C220 286 214 272 215 256 C212 242 219 236 217 226 C214 216 209 211 209.500 203 C210 193 216 186 215 176 C213 160 205 147 194 138 C172 144 161 158 159 178 C159 190 160 200 162 209 C165 217 173 224 183 226.500 C187 227.300 191 227.200 195 226.500 L194.700 231 C196 241 192 248 185 253.500 C184 268 178 278 172 284 C174 298 166 314 150 314Z',back:'M158 180 L236 180 C246 210 246 240 240 272 C214 266 180 268 156 272 C150 240 152 210 158 180Z',len:140,
 lines:'M188 121 C171 127 161 140 156 156 C150 172 140 182 141 198 C142 214 131 224 133 240 C135 254 127 264 137 281 M206 122 C228 126 240 142 246 158 C254 172 264 184 263 200 C262 214 276 226 272 242 C268 258 276 268 264 284 M233 200 C237 216 231 228 239 244 C245 258 239 272 249 288 M160 236 C152 250 158 264 152 280',
 str:[[277,194,40,7,.1],[287,234,46,9,.5],[284,266,42,8,.9],[262,298,34,7,1.3],[121,234,-34,7,.3],[119,266,-34,7,.8]]},
curls:{front:'M160 268 C148 274 136 270 132 261 C119 263 109 253 112 241 C101 234 101 219 111 212 C105 200 111 187 123 184 C121 171 129 160 140 158 C141 144 150 132 163 129 C171 116 188 110 202 114 C217 109 235 117 240 130 C254 132 263 144 262 157 C275 161 282 174 278 187 C290 193 294 208 286 218 C294 229 289 244 277 248 C275 261 262 269 250 264 C241 272 227 270 221 260 C214 254 214 242 217 226 C214 216 209 211 209.500 203 C210 193 216 186 215 176 C215 167 212 157 205 152 C203 143 192 141 187 147 C182 144 172 146 168 154 C162 158 159 167 159 178 C159 190 160 200 162 209 C165 217 173 224 183 226.500 C187 227.300 191 227.200 195 226.500 L194.700 231 C196 241 192 248 184 253.500 C178 260 171 268 160 268Z',back:'M158 180 L236 180 C246 210 246 240 240 272 C214 266 180 268 156 272 C150 240 152 210 158 180Z',len:108,
 lines:'M170 136 C178 125 190 122 197 128 M213 124 C225 123 233 131 232 141 M243 148 C253 151 257 161 252 170 M147 172 C137 172 131 181 135 190 M124 205 C115 210 115 222 124 227 M258 192 C269 192 275 203 270 212 M268 226 C274 236 268 246 258 246 M142 238 C135 246 140 257 150 257 M232 218 C241 219 246 228 241 236 M150 206 C143 208 140 216 144 222',
 str:[[278,186,26,8,.1],[288,220,30,9,.5],[272,252,28,8,.9],[110,212,-26,8,.3],[116,244,-28,8,.8]]},
ponytail:{front:'M160 209 C153 200 149 186 150 170 C149 140 168 115 200 114 C232 113 252 136 252 166 C252 188 244 208 232 222 C226 230 221 238 216 246 C218 236 218 230 217 226 C214 216 209 211 209.500 203 C210 193 216 186 215 176 C213 160 205 147 194 138 C172 144 161 158 159 178 C158.500 190 159.500 200 162 209Z',tail:'M228 122 C248 106 278 114 290 137 C302 160 296 184 304 204 C312 228 303 252 283 264 C288 250 283 243 279 235 C268 224 271 206 267 190 C263 170 255 158 236 152Z',len:108,up:true,
 lines:'M190 124 C172 130 161 144 158 162 M210 122 C228 128 240 142 242 162',tailLines:'M256 128 C272 138 280 154 281 172 C282 192 292 204 291 224',
 str:[[297,178,34,7,.2],[304,218,38,8,.6]]}};
const BOW=[['bow','M243 137 C236 122 224 116 219 122 C215 130 226 142 243 137Z M243 137 C258 128 268 130 268 138 C266 148 252 148 243 137Z',{fill:'#F6E7C8',stroke:INK,width:3.4}],['bow-tail','M242 138 C238 148 234 154 228 158 L237 162 C243 154 246 147 245 139Z',{fill:'#E6D2A8',stroke:INK,width:3}],['bow-knot','M239 133 C243 130 248 133 248 138 C247 143 241 144 238 140 C237 137 237 135 239 133Z',{fill:'#F6E7C8',stroke:INK,width:3}]];
const TYPE={
 L:'M136 300 C126 312 114 330 116 342 C118 352 126 354 136 353.500 L138 332 C144 331 149 330 153 329 L151 303Z',LL:'M134 300 C125 313 114 330 116 342 C118 352 126 354 136 353.500 M151 303 C151.500 312 152.500 320 153 329 C148 330.500 143 331.500 138 332',
 R:'M262 290 C274 304 287 326 283 340 C280 352 262 354 246 353.500 L204 353 L203 331 C218 329 232 328.500 243 328 L246 306Z',RL:'M262 296 C272 306 286 326 283 340 C280 352 262 354 246 353.500 L204 353 M203 331 C218 329 232 328.500 243 328 L246 310',
 hL:'M136 334 C146 331 155 332 162 337 C168 340 168 345 164 346 C166 349 163 352 159 351.500 C152 354 143 353.500 135 352.500Z',fL:'M164 346 C159 344.500 155 344 150 344.300 M159 351.500 C155 350 151 349.500 147 349.800',
 hR:'M205 334 C195 331 185 332 178 337 C172 340 172 345 176 346 C174 349 177 352 181 351.500 C188 354 197 353.500 206 352.500Z',fR:'M176 346 C181 344.500 185 344 190 344.300 M181 351.500 C185 350 189 349.500 193 349.800',
 cL:'M133 331.500 C129.500 338 129.500 347 132.500 353.500 L140 353.500 C137.500 347 137.500 338 140.500 331Z',cR:'M208 330.500 C211.500 337 211.500 347 208.500 353.500 L201 353.500 C203.500 347 203.500 338 200.500 331.500Z'};
let typing=opt.pose!='folded';
let H=HAIRS[opt.hair]||HAIRS.original;
const S={log:[],yaw:0,pitch:0,ty:0,tp:0,look:false,wind:0,wv:0,target:0,puff:0,blink:0,squint:0,smile:0,t:0};
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
let nextBlink=2.2,blinkAt=-9,gusts=[],listeners=[];
const r=n=>Math.round(n*100)/100,cl=(v,a,b)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,sm=t=>t*t*(3-2*t);
const map=(d,f)=>d.replace(/(-?[\d.]+) (-?[\d.]+)/g,(m,x,y)=>{const p=f(+x,+y);return r(p[0])+' '+r(p[1])});
const BL={PET:'M-5 -25 C4 -33 17 -30 20 -19 C32 -19 38 -5 29 5 C33 18 20 30 8 24 C-1 34 -18 31 -20 18 C-32 16 -35 -1 -26 -8 C-29 -20 -16 -31 -5 -25Z',SEED:'M-2 -9 C1 -11 4 -8 6 -8 C10 -6 8 -2 10 1 C11 5 7 6 5 8 C1 11 -2 8 -5 9 C-9 7 -7 4 -10 1 C-11 -3 -7 -4 -7 -6 C-5 -9 -4 -8 -2 -9Z',SLV:'M142 271 C130 277 119 296 112 319 C121 326 135 328 147 324 C149 312 152 302 156 291Z',SLVL:'M140 273 C129 279 119 297 112 319 M154 297 C151 306 149 315 147 324',CUF:'M112 318.500 C121 325.500 135 327.500 147.500 323.500 L146.500 330 C134 334 119 332 110 325Z',FOR:'M115 326 C112 339 115 349 124 356.500 C132 362.500 141 367.500 150 370.500 L155 352 C149 350.500 143.500 347 142 339 L141.500 327Z',FORL:'M114.500 328 C112 339 115 349 124 356.500 C131 363 139 368 149.500 370.800 M141.800 330 C142 339 146 347.500 154.500 351',TOR:'M174 255 C162 259 148 262 139 275 C130 291 128 320 127 354 L272 354 C271 320 269 291 260 275 C250 262 228 259 214 255 C209 260 202 263 194.500 272 C187 263 180 260 174 255Z'};
const tf=(d,x,y,a=0,k=1)=>{a*=Math.PI/180;const c=Math.cos(a),n=Math.sin(a);return d.replace(/(-?[\d.]+) (-?[\d.]+)/g,(m,u,v)=>r(x+u*k*c-v*k*n)+' '+r(y+u*k*n+v*k*c))};
const mirror=d=>d.replace(/(-?[\d.]+) (-?[\d.]+)/g,(m,u,v)=>r(399-u)+' '+v);
const headF=(x,y)=>{const a=(S.yaw*4+S.wind*1.6)*Math.PI/180,c=Math.cos(a),s=Math.sin(a),dx=x-196,dy=y-250;return[196+dx*c-dy*s+S.yaw*3.5,250+dx*s+dy*c+S.pitch*2.6+breath()*.5]};
const breath=()=>Math.sin(S.t*1.4)*.9;
const bodyF=(x,y)=>[x+S.yaw*.8*cl((354-y)/90,0,1),y+breath()*cl((345-y)/80,0,1)*.6];
// hair: roots stay with the head, ends are carried by the wind
const past=(back,key)=>{const h=S.log,t=S.t-back;for(let i=h.length-1;i>0;i--)if(h[i-1].t<=t){const a=h[i-1],b=h[i],u=cl((t-a.t)/(b.t-a.t||1),0,1);return mix(a[key],b[key],u)}return h.length?h[0][key]:0};
const hairF=(x,y)=>{const h=headF(x,y),k=sm(cl((y-172)/(H.len-4),0,1)),mid=sm(cl((x-140)/22,0,1))*sm(cl((238-x)/22,0,1)),inner=1-.55*mid,open=mid*sm(cl((236-y)/16,0,1))*sm(cl((y-128)/16,0,1))*S.yaw*2.4;
 const w=past(k*.22,'w'),p=past(k*.22,'p'),lead=(x-196)*w>0?1:.7,ripple=Math.sin(S.t*4.200-y*.05+(x>196?.9:0))*(p*2.600+.35)*k;
 return[h[0]+(w*14*k*lead+ripple)*inner-S.yaw*2.2*k+open,h[1]-Math.abs(w)*5*k*lead*(1-.7*mid)]};
// a ponytail swings from its tie at (240, 138)
const tailF=(x,y)=>{const h=headF(x,y),k=sm(cl(Math.hypot(x-240,y-138)/125,0,1)),w=S.wind;return[h[0]+w*(w>0?34:50)*k+Math.sin(S.t*8-y*.05)*S.puff*5*k-S.yaw*4*k+Math.sin(S.t*1.4)*.8*k,h[1]-Math.abs(w)*40*k*cl((y-150)/90,0,1)+Math.cos(S.t*7-x*.05)*S.puff*2.500*k]};
const faceF=dz=>(x,y)=>headF(x+S.yaw*dz,y+S.pitch*dz*.62);
// typing comes in short bursts and rests while a big gust passes
function typingArms(add,L){const c=S.t%5.200,on=sm(cl(c/.3,0,1))*sm(cl((3.300-c)/.3,0,1))*(1-S.squint);
 const zero=d=>d.replace(/(-?[\d.]+) (-?[\d.]+)/g,(m,u,v)=>r(u-135)+' '+r(v-343)),hand=zero(TYPE.hL),fing=zero(TYPE.fL);
 for(const k of[0,1]){const f=k?mirror:d=>d,b=d=>map(f(d),bodyF),up=Math.max(0,Math.sin(S.t*(k?13:15)+k*2.400))*on,h=d=>f(tf(d,149,360-up*.8,15-up*7,1.08)),sv=b(BL.SLV);
  add('forearm',f(BL.FOR),{fill:C.skin});add('hand',h(hand),{fill:C.skin,...L(3.6)});add('fingers',h(fing),L(2.6));
  add('wrist',f('M142 350 L152.500 352.300 L160 355 L155 368 L143 364.500Z'),{fill:C.skin});add('forearm-line',f(BL.FORL),L());
  add('sleeve',sv,{fill:C.blue,stroke:C.blue,width:1});
  add('fold',b('M137 318 C139 312 141 308 144 304'),{stroke:C.blueS,width:2.200});add('sleeve-line',b(BL.SLVL),L());add('cuff',b(BL.CUF),{fill:C.blueS,...L(3.4)})}}
function parts(){const P=[];let G='av-hair-back';const add=(id,d,o)=>P.push({g:G,id,d,...o}),L=(w=4)=>({stroke:INK,width:w}),HL={stroke:'#575066',width:2.200};
 if(H.back)add('hair-back',map(H.back,(x,y)=>{const h=headF(x,y),k=sm(cl((y-180)/90,0,1));return[h[0]+S.wind*9*k,h[1]]}),{fill:INK});
 if(H.tail){add('hair-tail',map(H.tail,tailF),{fill:INK});add('hair-line',map(H.tailLines,tailF),HL)}
 G='av-body';add('neck',map(typing?'M180 222 L206 222 C213 226 215.500 232 215.500 238 C215.500 246 214 252 214 256 L194.500 274 L174 256 C180 246 181 236 180 222Z':H.up?NECK.replace('M180 222','M187 222').replace('176 259Z','182 258 C187 248 188 238 187 224Z'):NECK,(x,y)=>{const t=cl((y-226)/28,0,1),h=headF(x,y),b=bodyF(x,y);return[mix(h[0],b[0],t),mix(h[1],b[1],t)]}),{fill:C.skin});
 if(H.up)add('neck-line',map('M186.500 226 C188 238 187 248 182 256 M215.500 232 C215.500 244 216 251 218 256',(x,y)=>{const t=cl((y-226)/28,0,1),h=headF(x,y),b=bodyF(x,y);return[mix(h[0],b[0],t),mix(h[1],b[1],t)]}),L(3.6));
 add('neck-shade',map(NSH,headF),{fill:C.shade});
 if(typing){const T=map(BL.TOR,bodyF);add('torso',T,{fill:C.blue});
  for(const[x,y,a,k]of[[170,297,10,.66],[222,292,-25,.7],[205,334,40,.66],[170,342,0,.6],[238,334,15,.56]]){add('petal',map(tf(BL.PET,x,y,a,k),bodyF),{fill:C.petal,clip:T});add('seed',map(tf(BL.SEED,x,y,a,k),bodyF),{fill:INK,clip:T})}
  add('placket',map('M194.500 273 L194.500 352',bodyF),{stroke:C.blueS,width:2.400});for(const y of[288,306,324])add('button',map(`M191.500 ${y} C191.500 ${y-4} 197.500 ${y-4} 197.500 ${y} C197.500 ${y+4} 191.500 ${y+4} 191.500 ${y}Z`,bodyF),{fill:C.gold,stroke:INK,width:1.4});
  add('torso-line',map('M174 255 C162 259 148 262 139 275 C134 284 131 294 129.500 305 M271 302 C269 291 266 283 260 275 C250 262 228 259 214 255',bodyF),L());add('collar',map('M173.500 255 C179 261 188 262.500 194.500 273 C201 262.500 209 261 214.500 255',bodyF),L())}
 else{
 add('torso',map(TORSO,bodyF),{fill:C.cloth});add('torso-line',map(arms?'M177 256.500 C164 259 148 262 139 276 C134 285 131 294 129.500 305 M271 302 C269 290 266 280 262 274 C252 261 232 258 215 253.500':TORSOL,bodyF),L());
 add('collar',map(COLLAR,bodyF),L(4));
 G='av-hair-back'; }
 // strands first, so they grow out from behind the hair
 for(const[x,y,l,w,ph]of H.str){const g=cl(past(.12,'p')*1.1,0,1)*.6;if(g<.03)continue;const d=S.wind>=0?1:-1;if(l*d<0)continue;const hf=H.tail?tailF:hairF,p=hf(x,y),e=Math.abs(l)*g*d,f=Math.sin(S.t*5+ph*4)*4*g,q=hf(x-d*6,y+w*1.1);
  add('strand',`M${r(p[0]-d*20)} ${r(p[1]-w*1.500)} C${r(p[0]+e*.35)} ${r(p[1]-w*.9-4*g)} ${r(p[0]+e*.65)} ${r(p[1]+f-6*g)} ${r(p[0]+e)} ${r(p[1]+f-13*g)} C${r(p[0]+e*.7)} ${r(p[1]+f+w*.55)} ${r(p[0]+e*.35)} ${r(p[1]+w*.8)} ${r(q[0]-d*16)} ${r(q[1]+w*.5)}Z`,{fill:INK})}
 G='av-head';add('face',map(H.up?'M157 176 C158 150 166 132 180 131 C202 131 210 150 218 174 C220 190 213 200 214 210 C217 216 216 226 206 225 C196 228 186 228 180 225 C170 221 163 214 161 206 C158 196 156 188 157 176Z':FACE,faceF(2.4)),{fill:C.skin});
 const F=faceF(4.6),B=faceF(4),N=faceF(6.6);
 const ch=[B(168,199),B(204,199)];ch.forEach((c,i)=>add('cheek',`M${r(c[0]-5.5)} ${r(c[1])} C${r(c[0]-5.5)} ${r(c[1]-4.600)} ${r(c[0]+5.5)} ${r(c[1]-4.600)} ${r(c[0]+5.5)} ${r(c[1])} C${r(c[0]+5.5)} ${r(c[1]+4.600)} ${r(c[0]-5.5)} ${r(c[1]+4.600)} ${r(c[0]-5.5)} ${r(c[1])}Z`,{fill:C.blush,alpha:.38+S.smile*.25}));
 G='av-eyes';const q=S.squint,bl=S.blink*(1-q),c=cl(bl+q*1.2,0,1),ex=S.yaw*1.9,ey=S.pitch*1.9;
 for(const[k,x]of[['eye-left',168.8],['eye-right',202.3]]){const lx=x-(k=='eye-left'?2.2:1.5);
  if(c<.72)add(k,map(`M${r(x+ex)} ${r(mix(178.8,181.5,c)+ey)} L${r(x+ex)} ${r(mix(183,182.500,c)+ey)}`,F),{stroke:INK,width:6.4});
  const e=177+bl*4+q*5,m=174.3+bl*10+q*1.200;add(k+'-lid',map(`M${lx-5} ${r(e)} C${lx-2} ${r(m)} ${lx+3} ${r(m)} ${lx+5.8} ${r(e)}`,F),L(3.4))}
 G='av-head';const b=S.puff*2.2+Math.max(0,-S.pitch)*1.6;
 add('brow-left',map(`M160 ${r(167.400-b)} C164 ${r(166-b)} 168 ${r(166.200-b)} 171.200 ${r(167.600-b)}`,B),L(3.4));
 add('brow-right',map(`M193.800 ${r(167-b)} C198 ${r(165.400-b)} 203 ${r(165.600-b)} 206.300 ${r(167.200-b)}`,B),L(3.4));
 add('nose',map('M178 194.300 C178.300 197 180 198 181.300 197',N),L(3.6));
 const s=S.smile;add('mouth',map(`M${178.600-s*1.500} ${r(204.800-s)} C${181-s} ${r(208.300+s*1.600)} ${187+s} ${r(208.300+s*1.600)} ${189.800+s*1.800} ${r(204-s*1.200)}`,F),L(3.4));
 add('jaw',map((H.up?'M161 207 C165 217 173 224 183 226.500 C186 227.300 188 227.400 190 227.300':'M190 227.300')+' C197 226.800 201 225.700 205.300 224.700',faceF(2.4)),L(3.4));
 G='av-hair-front';add('hair',map(H.front,hairF),{fill:INK});if(H.lines)add('hair-line',map(H.lines,hairF),HL);
 if(H.up)for(const[id,d,o]of BOW)add(id,map(d,headF),o);
 if(!arms)return order(P);G='av-arms';if(typing)return typingArms(add,L),order(P);add('arm-back',map(ARMB,bodyF),{fill:C.cloth});add('arm-back-line',map(ARMBL,bodyF),L());
 add('hand',map(HAND,bodyF),{fill:C.skin,...L(3.6)});add('fingers',map(FING,bodyF),L(2.8));
 add('arm-front',map(ARMF,bodyF),{fill:C.cloth,...L()});add('cuff',map(CUFF,bodyF),{fill:C.clothS,...L(3.4)});
 return order(P)}
function update(dt){dt=Math.min(dt,.05);S.t+=dt;
 const e=1-Math.exp(-dt*6);S.yaw+=(S.ty-S.yaw)*e;S.pitch+=(S.tp-S.pitch)*e;
 let tgt=0,puff=0,big=0;gusts=gusts.filter(g=>S.t<g.t0+g.len);
 for(const g of gusts){const u=(S.t-g.t0)/g.len,v=Math.sin(Math.PI*Math.pow(u,.62));tgt+=v*g.amp*g.dir;puff=Math.max(puff,v*g.amp);if(g.big)big=Math.max(big,v)}
 S.wv+=((tgt-S.wind)*26-S.wv*6.500)*dt;S.wind=cl(S.wind+S.wv*dt,-1.25,1.25);S.puff+=(puff-S.puff)*(1-Math.exp(-dt*7));
 S.log.push({t:S.t,w:S.wind,p:S.puff});if(S.log.length>40)S.log.shift();
 S.squint+=((big>.35?1:0)-S.squint)*(1-Math.exp(-dt*9));S.smile+=((big>.2?1:S.look?.35:0)-S.smile)*(1-Math.exp(-dt*5));
 if(S.t>nextBlink){blinkAt=S.t;nextBlink=S.t+2.8+rnd()*3.2}const u=(S.t-blinkAt)/.18;S.blink=u<1?Math.sin(Math.PI*u):0}
let root=null,groups={},defs=null;const NS='http://www.w3.org/2000/svg',el=(n,p)=>p.appendChild(document.createElementNS(NS,n));
function render(){if(!root)return;const P=parts();for(const g of GROUPS){const N=groups[g],L=P.filter(p=>p.g==g);
 L.forEach((p,i)=>{const n=N.children[i]||el('path',N);n.setAttribute('d',p.d);n.setAttribute('fill',p.fill||'none');n.setAttribute('stroke',p.stroke||'none');n.setAttribute('stroke-width',p.width||0);n.setAttribute('opacity',p.alpha??1);n.dataset.part=p.id;if(p.clip){let c=n._clip;if(!c){c=n._clip=el('path',el('clipPath',defs));c.parentNode.id='avclip'+(++uid)}c.setAttribute('d',p.clip);n.setAttribute('clip-path',`url(#${c.parentNode.id})`)}else if(n.hasAttribute('clip-path'))n.removeAttribute('clip-path')});
 while(N.children.length>L.length)N.lastChild.remove()}}
function mount(e,o={}){if(o.theme)C=THEMES[o.theme]||C;if(o.hair)H=HAIRS[o.hair]||H;if(o.pose){typing=o.pose=='typing';if(!S.look){S.ty=typing?-.55:0;S.tp=typing?.25:0}}if('arms' in o)arms=o.arms!==false;
 if(!(e instanceof SVGElement)){const v=el('svg',e);v.setAttribute('viewBox',VIEW.join(' '));v.setAttribute('aria-hidden','true');v.style.overflow='visible';e=v}
 else if(root&&root.parentNode==e)root.remove();
 root=el('g',e);root.setAttribute('stroke-linecap','round');root.setAttribute('stroke-linejoin','round');
 defs=el('defs',root);for(const g of GROUPS){groups[g]=el('g',root);groups[g].id=g}render();return e}
return{VIEW,parts,pose:S,mount,render,tick(dt){update(dt);render()},
 look(x,y){if(x==null){S.ty=typing?-.55:0;S.tp=typing?.25:0;S.look=false}else{S.ty=cl(x,-1,1);S.tp=cl(y,-1,1);S.look=true}},
 gust(strength=.4,dir=1){const a=cl(strength,0,1);gusts.push({t0:S.t,len:1.500+a*1.1,amp:a,dir:dir<0?-1:1,big:a>.7})},
 setHair(h){H=HAIRS[h]||H;render()},hairs:Object.keys(HAIRS),
 setTheme(t){C=THEMES[t]||C;render()},
 drawTo(ctx,k=1){ctx.save();ctx.scale(k,k);ctx.translate(-VIEW[0],-VIEW[1]);ctx.lineCap=ctx.lineJoin='round';for(const p of parts()){const q=new Path2D(p.d);ctx.save();if(p.clip)ctx.clip(new Path2D(p.clip));ctx.globalAlpha=p.alpha??1;if(p.fill){ctx.fillStyle=p.fill;ctx.fill(q)}if(p.stroke){ctx.strokeStyle=p.stroke;ctx.lineWidth=p.width;ctx.stroke(q)}ctx.restore()}ctx.restore()}}}
window.ShriAvatar={create:createAvatar,...createAvatar()};
})();
