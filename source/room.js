// Shared room builder: works with real three.js r128 and with the offline shim.
// Units: cm. x = east (0-360), z = south (0-460), y = up. Pièce 3,60 x 4,60 m depuis le 27/11/2026.
function buildRoom(THREE){
const sc=new THREE.Scene();
const C={wall:0xF3F1EC,ceil:0xF7F6F2,bn:0x2C2623,olive:0x6E7547,oliveD:0x4F5633,beige:0xDCCDB0,jaune:0xD8A42C,anth:0x3B3D40,black:0x161515,white:0xF4F2EC,brass:0xC6A253,cream:0xEDE5D3,green:0x456F38,green2:0x5E8C45,pot:0xB9B2A6,oak:0x5B3E29};
const RW=THREE.RepeatWrapping;
function M(c,o){return new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.85,metalness:0},o||{}))}
function MB(c,o){return new THREE.MeshBasicMaterial(Object.assign({color:c},o||{}))}
function add(m,p){(p||sc).add(m);m.castShadow=true;m.receiveShadow=true;return m}
function mat(c){return c&&c.isMaterial?c:M(c)}
function B(x0,x1,y0,y1,z0,z1,c,p){const m=new THREE.Mesh(new THREE.BoxGeometry(x1-x0,y1-y0,z1-z0),mat(c));m.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);return add(m,p)}
function Cy(x,z,y0,y1,r,c,r2,seg,p){const m=new THREE.Mesh(new THREE.CylinderGeometry(r2==null?r:r2,r,y1-y0,seg||24),mat(c));m.position.set(x,(y0+y1)/2,z);return add(m,p)}
function S(x,y,z,r,c,sx,sy,sz,p,seg){const m=new THREE.Mesh(new THREE.SphereGeometry(r,seg||20,seg?Math.round(seg*.7):14),mat(c));m.position.set(x,y,z);m.scale.set(sx||1,sy||1,sz||1);return add(m,p)}
function T(w,h,f,rx,ry){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=RW;t.repeat.set(rx||1,ry||1);return t}
function P(w,h,mt,x,y,z,ry,rx,p){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mt);m.position.set(x,y,z);m.rotation.y=ry||0;m.rotation.x=rx||0;return add(m,p)}
function W(s,a0,a1,y0,y1,c){const a=(a0+a1)/2,y=(y0+y1)/2;const r={N:[a,y,0,0],S:[a,y,RZ,Math.PI],W:[0,y,a,Math.PI/2],E:[360,y,a,-Math.PI/2]}[s];const w=P(a1-a0,y1-y0,mat(c),r[0],r[1],r[2],r[3]);w.userData.noTop=true;return w}
function TI(w,h,f){return T(w,h,(g)=>{const d=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const v=Math.max(0,Math.min(1,f(x/(w-1),y/(h-1))))*255;const i=(y*w+x)*4;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}g.putImageData(d,0,0)})}
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const noShadow=m=>{m.castShadow=false;return m};
const glow=(c,op)=>MB(c,{transparent:true,opacity:op==null?1:op,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
const R={scene:sc,L:{},G:{},anim:{},screens:{}};
// ---------- pièce 3,60 x 4,60 m (plan d'Enzo du 27/11/2026) ----------
// Porte sur le mur ouest (z 15-95, près du coin nord), fenêtre au milieu du mur sud (z 460).
// Chaque meuble est construit à ses anciennes coordonnées (pièce 3,60 x 3,60) dans une « zone » ; à la fin, chaque zone
// est déplacée d'un bloc (ZOFF, en cm) : lit, mur est (Kallax, commode, TV) et fenêtre +100 vers le sud,
// bureau dans le coin nord-est, portant près de la porte, suspension au centre.
const RX=360,RZ=460;R.size=[RX,RZ];let ZN='fix';
const ZOFF={fix:[0,0],S:[0,100],lit:[0,100],E:[0,100],bur:[190,0],pb:[172,-47],pend:[0,50],snk:[0,103],port:[0,0]};R.zoff=ZOFF;
{const _a=sc.add.bind(sc);sc.add=function(){for(const o of arguments)if(o){o.userData=o.userData||{};if(o.userData._z==null)o.userData._z=ZN}return _a.apply(sc,arguments)}}
R.strips=[];const strip=(x0,x1,y0,y1,z0,z1,k,g)=>{const m=noShadow(B(x0,x1,y0,y1,z0,z1,MB(0x000000)));R.strips.push({m,k,g:g||2.4});return m};

// ---------- textures ----------
const floorT=T(1024,1024,(g,w,h)=>{const pw=51;for(let x=0;x<w;x+=pw){let y=-rnd()*300;while(y<h){const L=180+rnd()*260;const t=rnd();g.fillStyle=`rgb(${190+t*30|0},${148+t*26|0},${104+t*20|0})`;g.fillRect(x,y,pw,L);g.strokeStyle='rgba(120,80,45,.18)';g.lineWidth=1;for(let k=0;k<7;k++){g.beginPath();const ox=x+4+rnd()*(pw-8);g.moveTo(ox,y);g.bezierCurveTo(ox+6,y+L*.3,ox-6,y+L*.6,ox+2,y+L);g.stroke()}g.fillStyle='rgba(70,45,25,.45)';g.fillRect(x,y,pw,1.5);y+=L}g.fillStyle='rgba(70,45,25,.5)';g.fillRect(x,0,1.5,h)}});
const grain=(base,line,n)=>T(256,256,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);g.strokeStyle=line;for(let i=0;i<n;i++){g.lineWidth=.5+rnd()*1.5;g.beginPath();const y=rnd()*h;g.moveTo(0,y);g.bezierCurveTo(w*.3,y+(rnd()-.5)*14,w*.6,y+(rnd()-.5)*14,w,y+(rnd()-.5)*8);g.stroke()}});
const bnT=grain('#2E2724','rgba(80,62,50,.35)',60),oakT=grain('#5E412B','rgba(35,22,12,.22)',70),oakT2=grain('#674830','rgba(35,22,12,.2)',55);
const rugT=T(512,512,(g,w,h)=>{g.fillStyle='#EBE3D2';g.fillRect(0,0,w,h);g.strokeStyle='#222';g.lineWidth=5;for(let i=0;i<9;i++){g.beginPath();for(let k=0;k<=16;k++)g.lineTo(k*32,40+i*56+(k%2?22:-22));g.stroke()}g.fillStyle='#6E7547';for(let i=0;i<8;i++)for(let k=0;k<8;k++)if((i+k)%3==0){g.beginPath();g.arc(32+k*64,68+i*56,6,0,7);g.fill()}g.strokeStyle='#222';g.lineWidth=10;g.strokeRect(14,14,w-28,h-28)});
const linT=T(128,128,(g,w,h)=>{g.fillStyle='#E2D7C2';g.fillRect(0,0,w,h);for(let i=0;i<w;i+=2){g.fillStyle=`rgba(150,130,100,${rnd()*.18})`;g.fillRect(i,0,1,h)}},1,1);
const oliveT=T(128,128,(g,w,h)=>{g.fillStyle='#6E7547';g.fillRect(0,0,w,h);for(let i=0;i<500;i++){g.fillStyle=`rgba(${rnd()<.5?30:140},${rnd()<.5?40:150},20,.12)`;g.fillRect(rnd()*w,rnd()*h,2,1)}},3,3);
// affiches inventées, traits noirs sur fond crème (palette beige et noir, plan 6 du 05/12/2026)
function poster2(i){return T(200,280,(g,w,h)=>{const O='#1a1614',R='#1a1614',Y='#8a7a64',K='#1a1614',C='#EFE7DA';g.fillStyle=C;g.fillRect(0,0,w,h);
 if(i%4==0){g.fillStyle=O;g.beginPath();g.arc(w*.58,h*.42,58,0,7);g.fill();g.fillStyle=K;for(let k=0;k<11;k++)g.fillRect(34+k*7,h*.3,3,110)}
 else if(i%4==1){g.fillStyle=R;for(let k=0;k<7;k++){g.save();g.translate(w/2,h*.48);g.rotate(k*.9-2.6);g.beginPath();g.ellipse(0,-34,14,40,0,0,7);g.fill();g.restore()}}
 else if(i%4==2){g.strokeStyle=K;g.lineWidth=9;g.lineCap='round';for(let k=0;k<3;k++){g.beginPath();for(let x=20;x<=180;x+=4)g.lineTo(x,70+k*55+Math.sin(x/18+k)*16);g.stroke()}g.fillStyle=Y;g.beginPath();g.arc(150,215,22,0,7);g.fill()}
 else{g.fillStyle=O;for(let k=0;k<8;k++){g.beginPath();g.ellipse(w/2+Math.cos(k*.785)*34,h*.42+Math.sin(k*.785)*34,16,26,k*.785+1.57,0,7);g.fill()}g.fillStyle=Y;g.beginPath();g.arc(w/2,h*.42,16,0,7);g.fill()}
 g.fillStyle=K;g.font='bold 15px sans-serif';g.textAlign='center';g.fillText(['SOLEIL 1972','FORMES','VAGUES','FLEUR'][i%4],w/2,h-24);g.font='10px sans-serif';g.fillText('exposition · chambre',w/2,h-10)})}
function poster(i){return T(200,280,(g,w,h)=>{const P=['#6E7547','#161515','#D8A42C','#EDE5D3','#B5562E','#4F5633'];g.fillStyle=['#EDE5D3','#E4D9C4','#161515','#D9CBB0'][i%4];g.fillRect(0,0,w,h);
if(i%4==0){for(let k=0;k<5;k++){g.fillStyle=P[(k+i)%6];g.beginPath();g.arc(w/2,h*.62,w*.44-k*16,Math.PI,0);g.fill()}}
else if(i%4==1){g.fillStyle=P[2];g.beginPath();g.arc(w*.5,h*.38,52,0,7);g.fill();g.fillStyle=P[0];g.fillRect(0,h*.6,w,h*.4);g.fillStyle=P[1];g.fillRect(0,h*.78,w,h*.22)}
else if(i%4==2){g.strokeStyle=P[2];g.lineWidth=6;for(let k=0;k<6;k++){g.beginPath();g.arc(w/2,h/2,18+k*14,0,7);g.stroke()}}
else{for(let k=0;k<4;k++){g.fillStyle=P[(k*2+i)%6];g.fillRect(24,30+k*56,w-48,40)}}
g.strokeStyle='rgba(0,0,0,.15)';g.lineWidth=2;g.strokeRect(10,10,w-20,h-20)})}
const tvT=T(512,288,(g,w,h)=>{let gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#1d2a4a');gr.addColorStop(.45,'#c8684a');gr.addColorStop(.62,'#f3b45a');gr.addColorStop(1,'#2a1a14');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='#ffe3a0';g.beginPath();g.arc(w*.62,h*.58,26,0,7);g.fill();
[['#3a2a3c',.66],['#24192a',.74],['#120d14',.84]].forEach(([c,b],j)=>{g.fillStyle=c;g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=16)g.lineTo(x,h*b-Math.abs(Math.sin(x*.013+j*2))*60*(1-j*.25));g.lineTo(w,h);g.fill()});
g.fillStyle='rgba(255,255,255,.85)';g.font='bold 18px sans-serif';g.fillText('▶  Lecture',20,h-20)});
const monT=T(512,290,(g,w,h)=>{let gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#0b0a2a');gr.addColorStop(.55,'#4b1d6e');gr.addColorStop(1,'#ff4fa8');g.fillStyle=gr;g.fillRect(0,0,w,h);
for(let i=0;i<40;i++){const x=rnd()*w,bw=14+rnd()*40,bh=40+rnd()*150;g.fillStyle=`rgba(10,8,30,.92)`;g.fillRect(x,h*.72-bh,bw,bh);g.fillStyle=rnd()<.5?'#3ff0ff':'#ffd84a';for(let k=0;k<6;k++)g.fillRect(x+3+rnd()*(bw-6),h*.72-bh+6+rnd()*(bh-10),2,2)}
g.fillStyle='#120c24';g.fillRect(0,h*.72,w,h);g.strokeStyle='#ff4fa8';g.lineWidth=2;for(let i=-20;i<20;i++){g.beginPath();g.moveTo(w/2,h*.72);g.lineTo(w/2+i*60,h);g.stroke()}for(let k=1;k<6;k++){const y=h*.72+k*k*3.2;g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}
g.fillStyle='#3ff0ff';g.font='bold 15px sans-serif';g.fillText('HP 100',16,24);g.fillText('144 FPS',w-90,24);g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.moveTo(w/2-8,h/2);g.lineTo(w/2+8,h/2);g.moveTo(w/2,h/2-8);g.lineTo(w/2,h/2+8);g.stroke()});
const skyT=T(512,512,(g,w,h)=>{let s4=23;const q=()=>(s4=(s4*16807)%2147483647)/2147483647;let gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#6f9fd0');gr.addColorStop(.55,'#a9c8e4');gr.addColorStop(.85,'#d9e6ee');gr.addColorStop(1,'#eef1ea');g.fillStyle=gr;g.fillRect(0,0,w,h);
 for(let c=0;c<7;c++){const cx=q()*w,cy=40+q()*h*.38,sc=.6+q()*.9;for(let k=0;k<14;k++){const x=cx+(q()-.5)*120*sc,y=cy+(q()-.5)*26*sc,rr=(14+q()*26)*sc;const rg=g.createRadialGradient(x,y-rr*.2,0,x,y,rr);rg.addColorStop(0,'rgba(255,255,255,.55)');rg.addColorStop(.6,'rgba(250,250,252,.28)');rg.addColorStop(1,'rgba(240,244,250,0)');g.fillStyle=rg;g.beginPath();g.arc(x,y,rr,0,7);g.fill()}}});
for(let i=0;i<56;i++)rnd();

// ---------- shell ----------
const fl=P(RX,RZ,M(0xffffff,{map:floorT,roughness:.55}),RX/2,0,RZ/2,0,-Math.PI/2);
// plafond en dalle épaisse (12 cm) : bloque vraiment la lumière de la lune/du soleil → plus de liseré lumineux en haut des murs
const ce=B(-7,RX+7,250,262,-7,RZ+7,M(C.ceil,{roughness:1}));B(-305,-180,-6,6,-285,-65,M(C.ceil,{roughness:1}),ce);ce.userData.noTop=true;R.ceil=ce;
const wm=M(C.wall,{roughness:.95});
// murs montés 1,5 cm au-dessus du plafond et prolongés de 0,5 cm aux coins : plus de fente lumineuse aux arêtes en VR
// porte : mur ouest, ouverture z 15-95, hauteur 205
const DZ0=15,DZ1=95;
W('N',-.5,RX+.5,0,251.5,wm);
W('S',-.5,120,0,251.5,wm);W('S',240,RX+.5,0,251.5,wm);W('S',120,240,0,90,wm);W('S',120,240,210,251.5,wm);
W('W',-.5,DZ0,0,251.5,wm);W('W',DZ1,RZ+.5,0,251.5,wm);W('W',DZ0,DZ1,205,251.5,wm);W('E',-.5,RZ+.5,0,251.5,wm);
const pl=M(C.white,{roughness:.6});B(0,RX,0,8,0,1.2,pl);B(0,120,0,8,RZ-1.2,RZ,pl);B(240,RX,0,8,RZ-1.2,RZ,pl);B(0,1.2,0,8,0,DZ0-4,pl);B(0,1.2,0,8,DZ1+4,RZ,pl);B(RX-1.2,RX,0,8,0,RZ,pl);
ZN='S';
// window reveal (wall thickness)
const rv=M(C.wall);B(118,120,90,210,360,384,rv);B(240,242,90,210,360,384,rv);B(118,242,210,212,360,384,rv);B(110,250,86,90,352,384,pl);
// window frame + glass
const wf=M(0xF8F8F6,{roughness:.4});B(120,240,90,95,376,380,wf);B(120,240,205,210,376,380,wf);B(120,125,90,210,376,380,wf);B(235,240,90,210,376,380,wf);B(177.5,182.5,95,205,376,380,wf);
R.glass=noShadow(P(110,110,new THREE.MeshStandardMaterial({color:0xDDEBF5,transparent:true,opacity:.12,roughness:.05,metalness:.2}),180,150,378,Math.PI));
// outside
R.sky=noShadow(P(900,520,MB(0xffffff,{map:skyT}),180,220,640,Math.PI));
// night sky + moon + city with lit windows
const nightT=T(1024,512,(g,w,h)=>{let gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#050817');gr.addColorStop(.45,'#0d1430');gr.addColorStop(.78,'#1f2550');gr.addColorStop(1,'#3a2f4a');g.fillStyle=gr;g.fillRect(0,0,w,h);
for(let i=0;i<420;i++){const y=Math.pow(rnd(),1.4)*h*.8,a=.25+rnd()*.75*(1-y/h);g.fillStyle=`rgba(255,${235+rnd()*20|0},${210+rnd()*45|0},${a})`;const s=rnd()<.06?2:1;g.fillRect(rnd()*w,y,s,s)}
g.fillStyle='rgba(120,130,190,.07)';for(let i=0;i<6;i++){g.beginPath();g.ellipse(rnd()*w,h*.2+rnd()*h*.3,120+rnd()*120,10+rnd()*12,0,0,7);g.fill()}});
R.skyN=noShadow(P(900,520,MB(0xffffff,{map:nightT,transparent:true,opacity:0,depthWrite:false}),180,220,638,Math.PI));
const moonT=T(256,256,(g,w,h)=>{const r=g.createRadialGradient(w*.46,h*.44,10,w/2,h/2,w*.42);r.addColorStop(0,'#fffdf2');r.addColorStop(.85,'#ece8d8');r.addColorStop(1,'#d9d4c0');g.fillStyle=r;g.beginPath();g.arc(w/2,h/2,w*.42,0,7);g.fill();
g.fillStyle='rgba(150,150,140,.18)';[[.38,.4,.09],[.6,.55,.12],[.45,.66,.06],[.62,.33,.05],[.33,.58,.04]].forEach(([x,y,s])=>{g.beginPath();g.arc(w*x,h*y,w*s,0,7);g.fill()})});
R.moon=noShadow(P(34,34,MB(0x000000,{map:moonT,transparent:true,depthWrite:false}),20,190,630,Math.PI));
R.moonHalo=noShadow(P(220,220,glow(0x000000,1),20,190,631,Math.PI));R.moonHalo.material.map=null;R.skyN.renderOrder=-3;R.moon.renderOrder=-2;R.moonHalo.renderOrder=-2;
const facT=(lit,k)=>T(256,512,(g,w,h)=>{let s5=101+k*37;const q=()=>(s5=(s5*16807)%2147483647)/2147483647;const ST=[['#ddd2bf','#c2b59e','#f1ece2'],['#cfd2ca','#aeb3ab','#eef0ea'],['#b9785d','#93604a','#e8e1d6'],['#e7e3db','#c9c3b7','#ffffff']][k%4];
 const cols=k%2?6:5,rows=k%3==0?12:10,mx=16,my=22,cw=(w-2*mx)/cols,rh=(h-2*my)/rows,ww=cw*.5,wh=rh*.56;
 if(!lit){g.fillStyle=ST[0];g.fillRect(0,0,w,h);for(let i=0;i<1400;i++){g.fillStyle=`rgba(${q()<.5?0:255},${q()<.5?0:255},${q()<.5?0:255},.035)`;g.fillRect(q()*w,q()*h,2,2)}
  if(k%4==2){g.strokeStyle='rgba(80,40,30,.18)';g.lineWidth=1;for(let y=0;y<h;y+=6){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke();for(let x=(y/6%2)*7;x<w;x+=14){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+6);g.stroke()}}}
  g.fillStyle=ST[1];g.fillRect(0,0,w,10);for(let rI=1;rI<rows;rI+=k%4==0?2:3)g.fillRect(0,my+rI*rh-3,w,3);
  const sh=g.createLinearGradient(0,0,0,h);sh.addColorStop(0,'rgba(0,0,0,.12)');sh.addColorStop(.3,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,.08)');g.fillStyle=sh;g.fillRect(0,0,w,h)}else g.clearRect(0,0,w,h);
 for(let rI=0;rI<rows;rI++)for(let c=0;c<cols;c++){const x=mx+c*cw+(cw-ww)/2,y=my+rI*rh+(rh-wh)*.35;const cur=q(),bal=k%4==0&&rI%2==1;
  if(!lit){g.fillStyle=ST[2];g.fillRect(x-2.5,y-2.5,ww+5,wh+5);const gl=g.createLinearGradient(x,y,x+ww,y+wh);gl.addColorStop(0,'#4f5e68');gl.addColorStop(.6,'#7d929d');gl.addColorStop(1,'#a8bac2');g.fillStyle=gl;g.fillRect(x,y,ww,wh);
   if(cur<.45){g.fillStyle='rgba(236,230,214,.55)';g.fillRect(x,y,cur<.2?ww:ww/2,wh)}g.fillStyle=ST[2];g.fillRect(x+ww/2-1,y,2,wh);g.fillRect(x-4,y+wh+2,ww+8,3);
   if(bal){g.fillStyle='rgba(30,30,32,.75)';g.fillRect(x-6,y+wh*.55,ww+12,1.5);for(let t=x-6;t<=x+ww+6;t+=3)g.fillRect(t,y+wh*.55,1,wh*.45);g.fillRect(x-6,y+wh,ww+12,2)}}
  else if(q()<.38){const warm=q()<.7;const gx=g.createLinearGradient(x,y,x,y+wh);gx.addColorStop(0,warm?'rgba(255,190,110,.95)':'rgba(255,232,190,.95)');gx.addColorStop(1,warm?'rgba(255,160,80,.7)':'rgba(240,220,180,.7)');g.fillStyle=gx;g.fillRect(x,y,ww,wh)}}});
const _sv=seed;R.out=[];R.cityLit=[];[[-95,0xffffff,70,170,600],[150,0xf0f0ea,90,130,600],[280,0xe6ebe4,60,190,600],[350,0xf4f4f0,80,150,600],[-60,0xdddddd,90,210,700],[95,0xe9e9e9,60,240,720],[230,0xdedede,80,230,700],[420,0xe0e0e0,90,200,700]].forEach(([x,c,w,h,z],k)=>{
R.out.push(noShadow(P(w,h,MB(c,{map:facT(false,k)}),x,h/2+60,z,Math.PI)));const l=noShadow(P(w,h,MB(0x000000,{map:facT(true,k),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}),x,h/2+60,z-.6,Math.PI));R.cityLit.push(l);
 for(let y=10;y<248;y+=18)for(let x2=8;x2<120;x2+=16)if(rnd()<.38){rnd();rnd()}});
{const lfT=T(256,256,(g,w,h)=>{let s6=7;const q=()=>(s6=(s6*16807)%2147483647)/2147483647;g.fillStyle='#4e7a46';g.fillRect(0,0,w,h);for(let i=0;i<900;i++){const x=q()*w,y=q()*h,rr=3+q()*9,l=q();g.fillStyle=l<.35?'#3a5f35':l<.75?'#5f8f52':'#86b071';g.beginPath();g.arc(x,y,rr,0,7);g.fill()}for(let i=0;i<500;i++){g.fillStyle='rgba(20,40,20,.35)';g.fillRect(q()*w,q()*h,2,2)}},3,2);
R.tree=noShadow(S(5,150,540,58,MB(0xffffff,{map:lfT}),1,1.1,.6));R.tree2=noShadow(S(330,110,580,40,MB(0xf2fff0,{map:lfT}),1,1,.6))}
// ===================== DETAILED FURNITURE (v3) =====================
function RB(x0,x1,y0,y1,z0,z1,r,c,p,s){const m=new THREE.Mesh(new THREE.RoundedBoxGeometry(x1-x0,y1-y0,z1-z0,r,s||2),mat(c));m.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);return add(m,p)}
function Lathe(x,y,z,pts,c,seg,p){const m=new THREE.Mesh(new THREE.LatheGeometry(pts,seg||32),mat(c));m.position.set(x,y,z);return add(m,p)}
function Grp(x,y,z,ry,p){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry||0;(p||sc).add(g);return g}
const metalBlk=M(0x1a1a1b,{metalness:.65,roughness:.35}),anthM=M(0x34373a,{metalness:.55,roughness:.4}),chrome=M(0xd9dadc,{metalness:.95,roughness:.18});
const bnV=M(0xffffff,{map:bnT,roughness:.5});

ZN='S';
// ---------- curtains DYTÅG linen (wave folds) + HUGAD rod ----------
const rodM=M(C.black,{roughness:.3,metalness:.8});const _c0=sc.children.length;
{const rod=new THREE.Mesh(new THREE.CylinderGeometry(1,1,180,12),rodM);rod.rotation.z=Math.PI/2;rod.position.set(180,224,347);add(rod)}
S(89,224,347,2.4,rodM);S(271,224,347,2.4,rodM);B(95,97,218,226,354,360,rodM);B(263,265,218,226,354,360,rodM);
const curM=M(0xffffff,{map:linT,roughness:1,side:THREE.DoubleSide});
[[92,138],[222,268]].forEach(([a,b])=>{const n=9,w=(b-a)/n;for(let i=0;i<n;i++){const x=a+i*w+w/2;const zz=343+Math.sin(i*1.7)*2.2;const m=RB(x-w*.62,x+w*.62,1.5,221,zz-2.2,zz+2.2,2,curM);}
 for(let i=0;i<n;i++)S(a+i*w+w/2,222,343,1.1,rodM)});
R.curtains=sc.children.slice(_c0);
ZN='fix';
// ---------- porte (mur ouest, ouverte contre le mur nord) + chambranle + couloir ----------
const pl2=M(C.white,{roughness:.55});B(-4,3,0,209,DZ0-4,DZ0,pl2);B(-4,3,0,209,DZ1,DZ1+4,pl2);B(-4,3,205,209,DZ0-4,DZ1+4,pl2);
// battant 80 cm, charnières côté nord : ouvert à 90°, il se range parallèle au mur nord
const doorM=M(0xF6F5F1,{roughness:.45});RB(3.5,82.5,0,203,DZ0+.5,DZ0+4.5,.8,doorM);
B(14,73,20,90,DZ0+4.5,DZ0+5.1,M(0xEFEDE8,{roughness:.5}));B(14,73,110,185,DZ0+4.5,DZ0+5.1,M(0xEFEDE8,{roughness:.5}));
{const r=new THREE.Mesh(new THREE.CylinderGeometry(1.6,1.6,2,16),chrome);r.rotation.x=Math.PI/2;r.position.set(76,100,DZ0+5.6);add(r);
 const h=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,12,12),chrome);h.rotation.z=Math.PI/2;h.position.set(70.5,100,DZ0+7);add(h)}
// couloir derrière la porte (à l'ouest)
const hwl=M(0xD6D1C8,{roughness:1});hwl.noSun=1;P(200,250,hwl,-120,125,55,Math.PI/2);P(120,250,hwl,-60,125,-45,0);P(120,250,hwl,-60,125,155,Math.PI);
const hf=noShadow(P(120,200,M(0x9d7a55,{map:floorT}),-60,0,55,0,-Math.PI/2));hf.material.noSun=1;R.hall=[hf];
const hw=M(0xE9E5DE,{roughness:.95});[[-45,DZ0],[DZ1,155]].forEach(([a,b])=>P(b-a,250,hw,-1,125,(a+b)/2,-Math.PI/2));P(DZ1-DZ0,45,hw,-1,227.5,(DZ0+DZ1)/2,-Math.PI/2);
const hc=P(120,200,M(0xF2F0EC),-60,250,55,0,Math.PI/2);hc.userData.noTop=true;
ZN='S';
// window handle
RB(176,184,150,153,374,376,1,chrome);

ZN='lit';
// ---------- rug berber 120x170 (cream, black diamonds, fringe) ----------
const rugT2=T(512,512,(g,w,h)=>{g.fillStyle='#ECE4D3';g.fillRect(0,0,w,h);for(let i=0;i<4000;i++){g.fillStyle=`rgba(${190+rnd()*40|0},${180+rnd()*40|0},${160+rnd()*30|0},.35)`;g.fillRect(rnd()*w,rnd()*h,2,2)}
 g.strokeStyle='#1d1b19';g.lineWidth=6;g.lineJoin='round';for(let i=-6;i<12;i++){g.beginPath();g.moveTo(i*96,0);for(let k=1;k<=16;k++)g.lineTo(i*96+k*32+Math.sin(i*3+k)*2.5,k*32);g.stroke();g.beginPath();g.moveTo(i*96,h);for(let k=1;k<=16;k++)g.lineTo(i*96+k*32+Math.cos(i*2+k)*2.5,h-k*32);g.stroke()}});
RB(200,320,0,1.6,158,328,.8,M(0xffffff,{map:rugT2,roughness:1}));
// franges en coton aux deux bouts du tapis berbère
{const fm=M(0xE6DCC6,{roughness:1});for(let x=203,i=0;x<318;x+=2.3,i++){const L=4.2+((i*7)%5)*.35;B(x-.4,x+.4,0,.45,158-L,158.2,fm);B(x-.4,x+.4,0,.45,327.8,328+L,fm)}}
{const frT=T(8,64,(g,w,h)=>{g.fillStyle='#E6DCC8';g.fillRect(0,0,w,h);g.fillStyle='#b8ad97';for(let y=0;y<h;y+=2)g.fillRect(0,y,w,1)},1,40);[[197,200],[320,323]].forEach(([a,b])=>B(a,b,0,.5,159,327,M(0xffffff,{map:frT,roughness:1})))}

// ---------- bed MALM high 140x190 brun noir (x 0-199, z 171-327) ----------
const BZ0=171,BZ1=327,BX1=199,BC=(BZ0+BZ1)/2;
RB(0,4.5,0,100,BZ0,BZ1,1.2,bnV);// headboard
RB(4.5,BX1,10,38,BZ0,BZ0+2.2,.8,bnV);RB(4.5,BX1,10,38,BZ1-2.2,BZ1,.8,bnV);RB(BX1-2.2,BX1,10,38,BZ0+2.2,BZ1-2.2,.8,bnV);
B(6,BX1-3,10,22,BZ0+3,BZ1-3,M(0x2a2421));// under-bed boxes area (dark)
[[8,BZ0+4],[8,BZ1-4],[BX1-6,BZ0+4],[BX1-6,BZ1-4]].forEach(p=>B(p[0]-2,p[0]+2,0,10,p[1]-2,p[1]+2,M(0x1c1918)));
// mattress + fitted sheet
RB(7,BX1-3.5,20,45,BZ0+3,BZ1-3,4,M(0xE9DFCB,{roughness:1}),null,3);
// duvet olive (top + side drapes) + folded top
const quiltT=T(256,256,(g,w,h)=>{let s3=11;const r3=()=>(s3=(s3*16807)%2147483647)/2147483647;g.fillStyle='#6E7547';g.fillRect(0,0,w,h);for(let i=0;i<1800;i++){g.fillStyle=`rgba(${r3()<.5?30:150},${r3()<.5?40:160},20,.10)`;g.fillRect(r3()*w,r3()*h,2,1)}
 for(let k=0;k<0;k++){const x0=r3()*w,y0=r3()*h,a=r3()*3.14,L=60+r3()*120,wd=10+r3()*16;g.save();g.translate(x0,y0);g.rotate(a);
  for(const[ox,oy]of[[0,0]]){const gr=g.createLinearGradient(0,-wd,0,wd);gr.addColorStop(0,'rgba(255,255,235,0)');gr.addColorStop(.42,'rgba(255,255,235,.10)');gr.addColorStop(.5,'rgba(20,24,8,.12)');gr.addColorStop(.62,'rgba(20,24,8,.05)');gr.addColorStop(1,'rgba(20,24,8,0)');g.fillStyle=gr;g.beginPath();g.ellipse(0,0,L/2,wd,0,0,6.29);g.fill()}g.restore()}},1,1);
const duv=M(0xffffff,{map:quiltT,roughness:1});
RB(58,BX1+2,43,49.6,BZ0+1,BZ1-1,3.2,duv,null,3);
// dessus de couette drapé : surface en relief (gonflant + plis doux), bords qui retombent sur le volume
{const X0=58.6,X1=BX1+1.4,Z0=BZ0+1.6,Z1=BZ1-1.6,NX=44,NZ=36,W=X1-X0,D=Z1-Z0;
 const sm=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
 const folds=[[0.35,0.30,0.9,-.6,2.6,4.5],[0.62,0.55,0.4,.5,2.0,6],[0.80,0.25,1.2,-.2,1.6,4],[0.50,0.78,0.2,.9,2.2,5],[0.25,0.68,.7,.3,1.5,4],[0.70,0.85,1.4,.2,1.3,4],[0.15,0.40,1.0,.1,1.2,3.5]];
 const H=(x,z)=>{const u=(x-X0)/W,v=(z-Z0)/D;const e=sm(0,.07,Math.min(u,1-u)*W/D)*sm(0,.06,Math.min(v,1-v));
  let f=1.1*Math.sin(u*3.1)*Math.sin(v*3.14)+.35*Math.sin(u*9+v*4)*Math.sin(v*7);
  for(const[cu,cv,a,b,amp,wd]of folds){const dx=(u-cu)*W,dz=(v-cv)*D,c=Math.cos(a),s2=Math.sin(a),along=dx*c+dz*s2,acr=-dx*s2+dz*c;f+=amp*Math.exp(-(acr*acr)/(wd*wd))*Math.exp(-(along*along)/(40*40))*(1+b*.2)}
  return 48.9+e*(2.0+f)};
 const P=[],N=[],U=[],pt=(i,k)=>{const x=X0+W*i/NX,z=Z0+D*k/NZ,y=H(x,z),hx=(H(x+.5,z)-H(x-.5,z)),hz=(H(x,z+.5)-H(x,z-.5)),l=Math.hypot(hx,1,hz);return[[x,y,z],[-hx/l,1/l,-hz/l],[i/NX,k/NZ]]};
 for(let i=0;i<NX;i++)for(let k=0;k<NZ;k++){const a=pt(i,k),b=pt(i+1,k),c=pt(i+1,k+1),d=pt(i,k+1);for(const q of[a,d,c,a,c,b]){P.push(...q[0]);N.push(...q[1]);U.push(...q[2])}}
 // texture : olive + ombrage des plis calculé depuis le relief (creux plus sombres, crêtes éclairées), lisible même en lumière douce
 const dT=T(256,256,(g,w,h)=>{const im=g.createImageData(w,h),d=im.data;let s5=7;const r5=()=>(s5=(s5*16807)%2147483647)/2147483647;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const x=X0+W*i/(w-1),z=Z0+D*(1-j/(h-1)),hc=H(x,z),hx=H(x+1,z)-H(x-1,z),hz=H(x,z+1)-H(x,z-1),lap=(H(x+3,z)+H(x-3,z)+H(x,z+3)+H(x,z-3)-4*hc)/9;
   const sh=Math.max(.62,Math.min(1.25,1-.55*hx-.35*hz-1.6*lap))*(0.96+r5()*.08);const k=(j*w+i)*4;d[k]=110*sh;d[k+1]=117*sh;d[k+2]=71*sh;d[k+3]=255}
  g.putImageData(im,0,0)},1,1);
 const geo={pos:new Float32Array(P),nor:new Float32Array(N),uv:new Float32Array(U)};add(new THREE.Mesh(geo,M(0xffffff,{map:dT,roughness:1})))}
RB(58,BX1+2,25,47,BZ0-.6,BZ0+3.2,1.6,duv);RB(58,BX1+2,25,47,BZ1-3.2,BZ1+.6,1.6,duv);RB(BX1-1,BX1+3.2,25,47,BZ0+1,BZ1-1,1.6,duv);
RB(52,70,45,55,BZ0+1,BZ1-1,4.5,M(0xffffff,{map:oliveT,roughness:1}),null,3);
// plaid SÖRBYSKOGEN folded at foot
const plaidT=T(256,256,(g,w,h)=>{g.fillStyle='#EFE8DA';g.fillRect(0,0,w,h);for(let i=0;i<w;i+=2){g.fillStyle='rgba(120,110,95,.12)';g.fillRect(i,0,1,h)}for(let j=0;j<h;j+=3){g.fillStyle='rgba(255,255,255,.16)';g.fillRect(0,j,w,1)}
 g.strokeStyle='#26231f';g.lineCap='round';
 for(const ox of[-w,0,w])for(const oy of[-h,0,h]){g.save();g.translate(ox,oy);g.lineWidth=3.2;
  g.beginPath();g.moveTo(10,60);g.bezierCurveTo(50,10,90,110,130,60);g.bezierCurveTo(170,10,210,110,250,60);g.stroke();
  g.beginPath();g.moveTo(20,190);g.bezierCurveTo(40,140,100,150,96,196);g.bezierCurveTo(92,240,150,250,170,200);g.stroke();
  g.beginPath();g.arc(200,150,18,0,6.29);g.stroke();g.beginPath();g.arc(60,120,7,0,6.29);g.stroke();
  g.lineWidth=2;g.beginPath();g.moveTo(140,110);g.lineTo(230,95);g.stroke();g.beginPath();g.moveTo(180,230);g.bezierCurveTo(200,215,230,250,250,232);g.stroke();g.restore()}},3,1.4);
RB(158,192,51,54.5,BZ0+2,BZ1-2,1.4,M(0xffffff,{map:plaidT,roughness:1}));RB(BX1-.5,BX1+3.5,30,54.5,BZ0+2,BZ1-2,1.4,M(0xEFE8DA,{roughness:1}));{const frg=T(64,16,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#E6DDCB';for(let x=0;x<w;x+=4)g.fillRect(x,0,2,h)},20,1);const fm=new THREE.Mesh(new THREE.PlaneGeometry(BZ1-BZ0-6,6),new THREE.MeshStandardMaterial({map:frg,alphaTest:.5,side:THREE.DoubleSide,roughness:1}));fm.position.set(BX1+3.6,27,BC);fm.rotation.y=Math.PI/2;fm.castShadow=false;sc.add(fm)}
// pillows SMÅSPORRE + cushions
const pil=M(0xFAF7F1,{roughness:1});[[BZ0+8,BC-3],[BC+3,BZ1-8]].forEach(([a,b])=>{const hz=(b-a)/2;const g=Grp(30,51.5,(a+b)/2,0);g.rotation.z=-.12;RB(-22,22,-7,7,-hz,hz,6.5,pil,g,3);S(0,1.2,0,1,pil,19,7.6,hz-4,g,28);RB(-22.3,22.3,-.35,.35,-hz-.2,hz+.2,.3,M(0xE8E2D6,{roughness:1}),g,1)});
const cush=(z,c)=>{const g=Grp(24,72,z,0);g.rotation.z=-.32;RB(-6,6,-21,21,-21,21,6,M(c,{roughness:1}),g,3);return g};cush(BC,0xDCCDB0);cush(BC-38,C.jaune);cush(BC+38,C.jaune);
// LED under bed (glow on floor) + headboard LED glow on wall
R.G.bedLed=[];const gb=noShadow(P(214,174,glow(0x000000,1),100,.6,BC,0,-Math.PI/2));gb.material.map=TI(64,64,(u,v)=>{const d=Math.min(1,Math.hypot(u-.5,v-.5)*2);return Math.pow(1-d,1.6)});R.G.bedLed.push(gb);
const softT=gb.material.map;
const mkGlow=(w,h,x,y,z,ry,rx)=>{const m=noShadow(P(w,h,glow(0x000000,1),x,y,z,ry,rx));m.material.map=softT;return m};
R.moonHalo.material.map=softT;
// ---------- mur en lattes noyer foncé derrière la tête de lit (choisi par Enzo le 22/11/2026) : 4 panneaux 240 x 60 cm sur feutre noir ----------
const LAT=true;const WX=LAT?3.4:0;
if(LAT){const felt=M(0x141312,{roughness:1});B(0,1.2,0,240,150,350,felt);
 const woodT=T(64,512,(g,w,h)=>{g.fillStyle='#4a3324';g.fillRect(0,0,w,h);for(let i=0;i<90;i++){const x=Math.random()*w;g.strokeStyle=Math.random()<.5?'rgba(30,18,10,.35)':'rgba(120,85,55,.25)';g.lineWidth=.6+Math.random()*1.6;g.beginPath();g.moveTo(x,0);g.bezierCurveTo(x+(Math.random()-.5)*6,h*.33,x+(Math.random()-.5)*6,h*.66,x+(Math.random()-.5)*4,h);g.stroke()}},1,1);
 const wood=M(0xffffff,{map:woodT,roughness:.55});for(let z=151;z+2.7<=349.5;z+=4)B(1.2,3.3,0,240,z,z+2.7,wood)}
R.G.headLed=[mkGlow(220,170,.8+WX,116,BC,Math.PI/2)];
// rubans LED visibles sous le lit (côté pied et côtés) : la ligne lumineuse elle-même, pas seulement le halo
strip(197.2,198.2,3.6,4.4,BZ0+4,BZ1-4,'bedLed');strip(12,197,3.6,4.4,BZ0+1.2,BZ0+2.2,'bedLed');strip(12,197,3.6,4.4,BZ1-2.2,BZ1-1.2,'bedLed');

// ---------- 3 frames RÖDALM 50x70 above bed (album posters, original art) ----------
const albT=(i)=>T(200,280,(g,w,h)=>{g.fillStyle='#F3EFE6';g.fillRect(0,0,w,h);const cols=[['#8a5a3a','#d9b48a'],['#2d2724','#8c1d1d'],['#6b4a7a','#e6b8c9']][i];g.fillStyle=cols[0];g.fillRect(20,20,160,160);g.fillStyle=cols[1];
 if(i==0){g.beginPath();g.arc(100,100,46,0,7);g.fill()}else if(i==1){g.fillRect(55,55,90,90)}else{for(let k=0;k<5;k++){g.beginPath();g.moveTo(20,180-k*30);g.lineTo(180,120-k*30);g.lineWidth=8;g.strokeStyle=cols[1];g.stroke()}}
 g.fillStyle='#2b2724';g.fillRect(20,200,110,9);g.fillRect(20,218,70,6);g.fillStyle='#8f877c';for(let k=0;k<4;k++)g.fillRect(20,236+k*9,150-k*20,4)});
const frM=M(0x141414,{roughness:.35});[BC-58,BC,BC+58].forEach((zc,i)=>{RB(WX,WX+3,112,182,zc-25,zc+25,.6,frM);B(WX+3,WX+3.2,115,179,zc-22,zc+22,M(0xffffff,{map:albT(i),roughness:.6}));noShadow(P(44,64,new THREE.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.06,roughness:.05}),WX+3.6,147,zc,Math.PI/2))});

// ---------- nightstand GRÅFJÄLLET anthracite 45x36x59 + FADO + candles ----------
{const NZ0=123,NZ1=168,NX=36;const g=Grp(0,0,0,0);
 [[2,NZ0+2],[2,NZ1-2],[NX-2,NZ0+2],[NX-2,NZ1-2]].forEach(p=>RB(p[0]-1.2,p[0]+1.2,0,57,p[1]-1.2,p[1]+1.2,.5,anthM,g));
 RB(0,NX,57,59,NZ0,NZ1,.6,M(C.anth,{roughness:.5}),g);RB(1,NX-1,38,52,NZ0+1.5,NZ1-1.5,.6,M(0x2f3134,{roughness:.55}),g);B(NX-1,NX-.4,44,46,NZ0+15,NZ1-15,metalBlk,g);
 RB(1,NX-1,14,16,NZ0+1.5,NZ1-1.5,.4,M(0x2f3134,{roughness:.55}),g);
 Lathe(18,59,140,[[0,0],[6,0],[6.2,.6],[5,2.6],[3,3.2],[0,3.2]],M(0xF7F6F2,{roughness:.3}),24);
 const fg=S(18,74.5,140,12.5,M(0xffffff,{emissive:0xffd9a0,emissiveIntensity:0,roughness:.15}),1,1,1,null,28);R.nsShade=fg.material;
 B(3,11,59,60,NZ0+2,NZ0+10,M(0x1a1a1a,{roughness:.3}))}

// ---------- Echo Show 5 (3e gén.) sur la table de chevet : écran de contrôle des lumières ----------
{const g=Grp(15,59,161,.3);const fab=M(0x2b2c2e,{roughness:.95}),gls=M(0x0b0b0c,{roughness:.15,metalness:.2});
 RB(-7.4,7.4,0,8.6,-.8,2.4,.9,fab,g,3);{const bk=new THREE.Mesh(new THREE.CylinderGeometry(4.1,4.1,14.2,28),fab);bk.rotation.z=Math.PI/2;bk.position.set(0,4.1,-.6);add(bk,g);B(-7.1,7.1,0,.6,-4.6,0,M(0x1d1e20,{roughness:1}),g)}RB(-7.4,7.4,.2,8.6,2.2,3.7,.7,gls,g,2);
 // écran de l'Echo Show : heure + ambiance en cours (mis à jour par R.echoSet depuis les pages)
 const EC={cosy:['23:10','Nuit cosy',1],jour:['14:20','Jour',0],coucher:['18:40','Coucher de soleil',0],soir:['21:30','Soir chaud',1],gaming:['22:00','Gaming',2],fete:['23:45','Fête',-1],cine:['21:00','Ciné',3]};
 const drawEcho=(c,w,h,k)=>{const e=EC[k]||EC.cosy;const gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#20231b');gr.addColorStop(1,'#0d0e0b');c.fillStyle=gr;c.fillRect(0,0,w,h);
  c.fillStyle='#F3EFE4';c.font='600 58px Inter, Arial, sans-serif';c.textAlign='center';c.fillText(e[0],w/2,72);c.font='16px Arial';c.fillStyle='#A9A594';c.fillText('Ambiance : '+e[1],w/2,96);
  ['Jour','Cosy','Gaming','Ciné'].forEach((t,i)=>{const x=10+i*61,on=i===e[2];c.fillStyle=on?'#A4AE6E':'rgba(255,255,255,.12)';c.beginPath();c.roundRect?c.roundRect(x,112,56,32,16):c.rect(x,112,56,32);c.fill();c.fillStyle=on?'#1b1d12':'#F3EFE4';c.font='600 15px Arial';c.fillText(t,x+28,133)})};
 const st=T(256,160,(c,w,h)=>drawEcho(c,w,h,'cosy'),1,1);st.ver=st.ver||1;
 R.echoSet=k=>{const cv=st.image;if(!cv||!cv.getContext)return;drawEcho(cv.getContext('2d'),cv.width,cv.height,k);st.ver=(st.ver||1)+1;st.needsUpdate=true};
 const sm=new THREE.Mesh(new THREE.PlaneGeometry(11.6,7),MB(0xffffff,{map:st}));R.echoScreen=sm;sm.position.set(0,4.5,3.75);g.add(sm);
 const cam=S(5.4,7.9,3.72,.22,M(0x050505,{roughness:.1}),1,1,.4,g,8)}

ZN='snk';
// ---------- sneaker wall: clear boxes + 3 floating shelves with Tapo L900-5 LED ----------
function sneaker(x,y,z,c,acc,ry,p){const g=Grp(x,y,z,ry||0,p);const mc=M(c,{roughness:.75}),ma=M(acc,{roughness:.65});
 RB(-5,5,0,.8,-14,14,.5,M(0xd9d3c6,{roughness:.9}),g,1);RB(-5.1,5.1,.6,3,-14.2,14.2,1.2,M(0xF7F6F2,{roughness:.8}),g,1);
 S(0,2.6,6.5,1,mc,4.4,3.9,7.2,g,12);RB(-4.7,4.7,2.6,9.8,-13.6,1.5,3,mc,g,2);
 RB(-4.95,4.95,3.4,6.4,-10,5,1.4,ma,g,1);RB(-3.3,3.3,8.8,10.1,-12.2,-5,1.3,M(0x1b1b1b,{roughness:.9}),g,1);
 {const t=Grp(0,8.4,-3.6,0,g);t.rotation.x=.55;RB(-2.7,2.7,0,4.6,-.6,.6,.9,mc,t,1)}
 for(let k=0;k<4;k++)RB(-2.9,2.9,8.6-k*.6,9.1-k*.6,-2.6+k*2.1,-1.9+k*2.1,.2,M(0xF4F2EC),g,1);
 RB(-1.1,1.1,6,10.6,-14.2,-13.3,.4,ma,g,1);return g}
const tb=M(0xE8F0F2,{transparent:true,opacity:.2,roughness:.08});
[[0,0xEDE5D3,C.olive],[22.5,C.black,0xEDE5D3],[45,C.olive,0xF4F2EC],[67.5,0xEDE5D3,C.black]].forEach(([y,c,a])=>{noShadow(RB(0,36,y,y+22,90,118,.8,tb));B(0,36,y,y+.6,90,118,M(0xF4F4F2,{transparent:true,opacity:.35}));sneaker(18,y+1,104,c,a,Math.PI/2+.05)});
const shelfM=M(0xF4F2EE,{roughness:.5});[[120,0x1D1A18,0xEDE5D3],[150,C.olive,0xF4F2EC],[180,0xF4F2EC,C.jaune]].forEach(([y,c,a])=>{RB(0,23.5,y,y+2.5,88,145,.5,shelfM);strip(21.4,22.8,y-.45,y,90,143,'sneak',2.2);sneaker(12,y+2.5,104,c,a,Math.PI/2);sneaker(12,y+2.5,128,c,a,Math.PI/2)});
R.G.sneak=[mkGlow(46,110,.8,150,116,Math.PI/2)];

ZN='bur';
// ---------- desk TROTTEN 160x80 white/anthracite ----------
RB(0,160,72.5,75,0,80,.8,M(0xF2F1ED,{roughness:.42}));
[[5],[155]].forEach(([x])=>{RB(x-2.5,x+2.5,0,4,2,78,1,anthM);RB(x-2,x+2,4,72.5,36,44,1,anthM);RB(x-2,x+2,68,72.5,6,74,1,anthM);B(x-3,x+3,0,1,4,8,metalBlk);B(x-3,x+3,0,1,72,76,metalBlk)});
RB(6,154,62,66,4,9,1,anthM);
const _d0=sc.children.length;
// desk mat, keyboard TKL, mouse
RB(35,125,75,75.4,30,70,1.5,M(0x141414,{roughness:1}));
RB(58,94,75.4,77.6,46,60,1,M(0x1d1d1f,{roughness:.55}));for(let r=0;r<5;r++)for(let k=0;k<14;k++)RB(59.2+k*2.48,61.2+k*2.48,77.6,78.6,47+r*2.55,48.9+r*2.55,.35,M(r==0&&k<1?C.olive:0x2b2b2e,{roughness:.5}),null,1);
{const m=new THREE.Mesh(new THREE.SphereGeometry(3.3,20,12),M(0x161616,{roughness:.35}));m.scale.set(1,.45,1.75);m.position.set(108,76.3,54);add(m)}
// monitor MSI MAG 274QP 26.5" (61x35.6)
const mon=M(0x121315,{roughness:.32,metalness:.3});
RB(66,94,75.4,76.6,13,33,1.2,mon);RB(76.5,83.5,76.6,112,17,20,1.4,mon);RB(76,84,104,110,19,22,1,mon);
RB(49.5,110.5,88,123.6,20.2,22.2,.6,mon);RB(60,100,93,118,17.4,20.4,2,mon);
R.screens.mon=noShadow(P(59.6,34.2,MB(0xffffff,{map:monT}),80,105.8,22.25));
R.G.monGlow=[mkGlow(100,48,80,104,.8,0)];
// desk lamp FORSÅ black
Lathe(140,75,18,[[0,0],[7.5,0],[7.5,1.2],[6.5,2],[1,2.4],[0,2.4]],metalBlk,24);
{const V3=(x,y,z)=>new THREE.Vector3(x,y,z);const base=V3(140,77.4,18),elb=V3(141,106,12),head=V3(124,114,30);
 add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(base,V3(140.5,92,15),elb),8,.75,8),metalBlk));
 add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(elb,V3(133,111,21),head),8,.75,8),metalBlk));
 S(elb.x,elb.y,elb.z,1.6,metalBlk);S(head.x,head.y,head.z,1.5,metalBlk);
 const sg=Grp(head.x,head.y,head.z,0);sg.rotation.z=-.55;sg.rotation.x=-.6;
 Lathe(0,-12,0,[[7.6,0],[7.9,.3],[2.6,11.2],[1.6,12],[0,12.2]],M(C.black,{side:THREE.DoubleSide,metalness:.5,roughness:.35}),28,sg);
 Lathe(0,-12,0,[[7.2,.2],[2.4,11]],M(0xEDEAE4,{side:THREE.DoubleSide,roughness:.6}),28,sg);
 const dlBulb=S(0,-6,0,2.4,M(0xffffff,{emissive:0xfff0d0,emissiveIntensity:0}),1,1,1,sg);R.dlBulb=dlBulb.material}
// headset + stand, mug
Lathe(20,75,30,[[0,0],[5.5,0],[5.5,1],[1,1.5],[.9,24],[0,24]],metalBlk,20);
add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(20,90,21),new THREE.Vector3(20,112,30),new THREE.Vector3(20,90,39)),20,1.1,8),M(0x1b1b1b,{roughness:.6})));
[[21],[39]].forEach(([z])=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(4.2,4.2,3,20),M(0x222222,{roughness:.8}));c.rotation.x=Math.PI/2;c.position.set(20,89,z);add(c)});
Lathe(118,75,32,[[0,0],[3.8,0],[4,9],[3.6,9],[3.4,1],[0,1]],M(C.olive,{roughness:.5}),20);
const _d1=sc.children.length;
const _p0=sc.children.length;
// PC tower (front +z) with mesh front, 3 RGB fans, glass side
{const pcM=M(0x0f0f10,{roughness:.35,metalness:.4});RB(128,150,2,50,18,64,1.2,pcM);[[130,20],[130,62],[148,20],[148,62]].forEach(p=>RB(p[0]-1.4,p[0]+1.4,0,2,p[1]-1.4,p[1]+1.4,.6,M(0x222222)));
 const meshT=T(64,64,(g,w,h)=>{g.fillStyle='#0d0d0e';g.fillRect(0,0,w,h);g.fillStyle='#2a2a2c';for(let y=0;y<h;y+=4)for(let x=(y/4%2)*2;x<w;x+=4)g.fillRect(x,y,2,2)},4,8);
 B(129,149,4,48,63.6,64.4,M(0xffffff,{map:meshT,roughness:.8}));
 noShadow(B(127.4,128,4,48,20,62,new THREE.MeshStandardMaterial({color:0x101018,transparent:true,opacity:.5,roughness:.05,metalness:.3})));
 R.pcFans=[];[12,26,40].forEach(y=>{const f=noShadow(new THREE.Mesh(new THREE.CylinderGeometry(5.6,5.6,.5,28,1,true),MB(0x000000)));f.rotation.x=Math.PI/2;f.position.set(139,y+2,64.6);sc.add(f);R.pcFans.push(f)});
 const pcIn=noShadow(B(128.2,129,6,46,22,60,MB(0x000000)));R.pcIn=pcIn;
 B(140,148,48,50,58,62,metalBlk);}
R.G.pc=[mkGlow(60,40,139,1,64,0,-Math.PI/2)];
// PC « plus tard » (22/11/2026) : retiré de la scène en attendant ; R.pcFans / R.pcIn restent définis pour les ambiances
sc.children.slice(_p0).forEach(o=>sc.remove(o));
// ---------- plant helpers: pothos (heart leaves, variegated, trailing vines), soil ----------
let _s2=7;const r2=()=>(_s2=(_s2*16807)%2147483647)/2147483647;
const pothosT=T(128,128,(g,w,h)=>{g.clearRect(0,0,w,h);g.save();g.beginPath();g.moveTo(64,4);g.bezierCurveTo(96,24,124,58,118,90);g.bezierCurveTo(114,114,90,126,72,114);g.lineTo(64,104);g.lineTo(56,114);g.bezierCurveTo(38,126,14,114,10,90);g.bezierCurveTo(4,58,32,24,64,4);g.closePath();g.clip();const gr=g.createLinearGradient(0,0,128,128);gr.addColorStop(0,'#5a9a40');gr.addColorStop(1,'#2e6227');g.fillStyle=gr;g.fillRect(0,0,w,h);g.strokeStyle='rgba(226,214,120,.5)';g.lineWidth=2;for(let i=0;i<14;i++){const x=64+(r2()-.5)*80;g.beginPath();g.moveTo(64,104);g.quadraticCurveTo(x,70,x+(x-64)*.6,18);g.stroke()}g.strokeStyle='rgba(28,58,24,.85)';g.lineWidth=2.5;g.beginPath();g.moveTo(64,104);g.lineTo(64,10);g.stroke();g.restore()});
const soilT=T(64,64,(g,w,h)=>{g.fillStyle='#35261b';g.fillRect(0,0,w,h);for(let i=0;i<260;i++){const c=r2();g.fillStyle=c<.5?'#22180f':c<.85?'#4a3626':'#9c8f7c';g.fillRect(r2()*w,r2()*h,1+r2()*2,1+r2()*2)}},2,2);
const soilM=M(0xffffff,{map:soilT,roughness:1});
const leafPlane=(w,h,t,p)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:t,alphaTest:.5,side:THREE.DoubleSide,roughness:.55}));m.castShadow=false;m.receiveShadow=true;m.userData.noTop=true;(p||sc).add(m);return m};
function pothos(x,y,z,vines){const vm=M(0x4b7b37,{roughness:.8});
 for(let i=0;i<14;i++){const a=r2()*6.28,rr=r2()*4.5;const g=Grp(x+Math.cos(a)*rr,y+r2()*3,z+Math.sin(a)*rr,-a+Math.PI/2);g.rotation.x=-.35-r2()*.9;const s=6+r2()*2.5;leafPlane(s,s*1.1,pothosT,g).position.y=s*.6}
 vines.forEach(([dx,dz,drop])=>{const P=t=>{const u=1-t;return[u*u*x+2*u*t*(x+dx)+t*t*(x+dx*1.25),u*u*y+2*u*t*(y+4)+t*t*(y-drop),u*u*z+2*u*t*(z+dz)+t*t*(z+dz*1.25)]};
  const cv=new THREE.QuadraticBezierCurve3(new THREE.Vector3(x,y,z),new THREE.Vector3(x+dx,y+4,z+dz),new THREE.Vector3(x+dx*1.25,y-drop,z+dz*1.25));add(new THREE.Mesh(new THREE.TubeGeometry(cv,14,.28,5),vm));
  const n=Math.max(4,Math.round(drop/4.5));for(let k=1;k<=n;k++){const [px,py,pz]=P(.15+.85*k/n);const g=Grp(px,py,pz,Math.atan2(dx,dz)+(k%2?.9:-.9));g.rotation.x=2.1+r2()*.7;const s=4.5+r2()*2;leafPlane(s,s*1.1,pothosT,g).position.y=s*.5}})}
// chaise IKEA MARKUS, Vissle gris foncé (ikea.fr 702.611.50 : l 62 x p 60 x h 129-140 cm, assise 49 x 47 cm, hauteur d'assise 47-57 cm), face au nord
// dossier haut en maille noire (courbe lombaire, enveloppant), appui-tête intégré en tissu, accoudoirs en boucle, piétement 5 branches
{const ch=Grp(80,0,106,0);const blk=M(0x161617,{roughness:.55}),pl=M(0x202022,{roughness:.45,metalness:.2}),cmet=M(0x2a2a2c,{metalness:.7,roughness:.3});
 const fabT=T(64,64,(g,w,h)=>{let s=11;const rr=()=>(s=(s*16807)%2147483647)/2147483647;g.fillStyle='#3a3b3e';g.fillRect(0,0,w,h);for(let i=0;i<900;i++){const c=rr();g.fillStyle=c<.4?'#2c2d30':c<.8?'#47484c':'#55565a';g.fillRect(rr()*w,rr()*h,1+rr()*2,1)}},4,4);
 const fab=M(0xffffff,{map:fabT,roughness:1});
 const meshT=T(64,64,(g,w,h)=>{g.fillStyle='#141416';g.fillRect(0,0,w,h);g.fillStyle='#2e2e34';for(let y=0;y<h;y+=4)for(let x=(y/4%2)*2;x<w;x+=4)g.fillRect(x,y,2,2)},7,9);
 const mesh=M(0xffffff,{map:meshT,roughness:.9,transparent:true,opacity:.8});
 const V=(x,y,z)=>new THREE.Vector3(x,y,z);
 // courbe Catmull-Rom (pour les tubes) : le moteur n'a que la courbe de Bézier
 const CR=pts=>({getPoint(t){const n=pts.length-1,f=Math.min(t*n,n-1e-6),i=Math.floor(f),u=f-i,p0=pts[Math.max(i-1,0)],p1=pts[i],p2=pts[i+1],p3=pts[Math.min(i+2,n)];
  const k=(a,b,c,d)=>.5*(2*b+(-a+c)*u+(2*a-5*b+4*c-d)*u*u+(-a+3*b-3*c+d)*u*u*u);return V(k(p0[0],p1[0],p2[0],p3[0]),k(p0[1],p1[1],p2[1],p3[1]),k(p0[2],p1[2],p2[2],p3[2]))}});
 const tube=(pts,r,m,n)=>add(new THREE.Mesh(new THREE.TubeGeometry(CR(pts),n||24,r,8),m),ch);
 // surface épaisse S(u,v) (u -1..1 en largeur, v 0..1 en hauteur), épaisseur t vers l'arrière, bords fermés
 const slab=(S,v0,v1,t,m,NU,NV)=>{const P=[],N=[],U=[];const nrm=(u,v)=>{const e=.01,a=S(u+e,v),b=S(u-e,v),c=S(u,v+e),d=S(u,v-e),du=[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dv=[c[0]-d[0],c[1]-d[1],c[2]-d[2]];
   let n=[du[1]*dv[2]-du[2]*dv[1],du[2]*dv[0]-du[0]*dv[2],du[0]*dv[1]-du[1]*dv[0]];const l=Math.hypot(...n);n=n.map(q=>q/l);if(n[2]>0)n=n.map(q=>-q);return n};
  const pt=(u,v,back)=>{const p=S(u,v),n=nrm(u,v);return back?[[p[0]-n[0]*t,p[1]-n[1]*t,p[2]-n[2]*t],n.map(q=>-q),[(u+1)/2,v]]:[p,n,[(u+1)/2,v]]};
  const quad=(a,b,c,d)=>{for(const q of[a,b,c,a,c,d]){P.push(...q[0]);N.push(...q[1]);U.push(...q[2])}};
  const us=i=>-1+2*i/NU,vs=k=>v0+(v1-v0)*k/NV;
  for(let i=0;i<NU;i++)for(let k=0;k<NV;k++){quad(pt(us(i),vs(k)),pt(us(i+1),vs(k)),pt(us(i+1),vs(k+1)),pt(us(i),vs(k+1)));quad(pt(us(i),vs(k),1),pt(us(i),vs(k+1),1),pt(us(i+1),vs(k+1),1),pt(us(i+1),vs(k),1))}
  const edge=(a,b,a2,b2,on)=>{const f=a[0],g=b[0],fb=a2[0],gb=b2[0];const n=on;const q=(p)=>[p,n,[0,0]];quad(q(f),q(fb),q(gb),q(g))};
  const side=(uu,vv,o)=>{const p=S(uu,vv),q=pt(uu,vv,1)[0];return[p,q]};
  for(let k=0;k<NV;k++)[-1,1].forEach(s=>{const[a,ab]=side(s,vs(k)),[b,bb]=side(s,vs(k+1));const n=[s,0,0];if(s>0)quad([a,n,[0,0]],[ab,n,[0,0]],[bb,n,[0,0]],[b,n,[0,0]]);else quad([a,n,[0,0]],[b,n,[0,0]],[bb,n,[0,0]],[ab,n,[0,0]])});
  for(let i=0;i<NU;i++)[[v0,-1],[v1,1]].forEach(([vv,s])=>{const[a,ab]=side(us(i),vv),[b,bb]=side(us(i+1),vv);const n=[0,s,0];if(s>0)quad([a,n,[0,0]],[b,n,[0,0]],[bb,n,[0,0]],[ab,n,[0,0]]);else quad([a,n,[0,0]],[ab,n,[0,0]],[bb,n,[0,0]],[b,n,[0,0]])});
  return add(new THREE.Mesh({pos:new Float32Array(P),nor:new Float32Array(N),uv:new Float32Array(U)},m),ch)};
 // piétement : 5 branches en plastique noir, roulettes doubles, vérin + cache
 for(let i=0;i<5;i++){const a=i/5*Math.PI*2+Math.PI/10;const lg=Grp(0,0,0,a,ch);RB(-2.4,2.4,6.5,10,2,28,1.5,pl,lg,3);RB(-1.6,1.6,9.6,11.2,4,26,.7,pl,lg,2);
  RB(-2.6,2.6,5.4,8,25,30,1.2,pl,lg,2);[-1.6,1.6].forEach(dx=>{const w=Cy(0,0,-1.3,1.3,2.7,blk,null,14,lg);w.rotation.z=Math.PI/2;w.position.set(dx,2.7,29.5)})}
 Lathe(0,6,0,[[0,0],[6,0],[6,2.5],[4,5],[3.2,6],[0,6]],pl,24,ch);
 Lathe(0,11,0,[[0,0],[3.4,0],[3.4,14],[2.4,15],[2.4,24],[2.1,24],[2.1,34],[0,34]],blk,20,ch);
 // mécanisme sous l'assise + levier de réglage (droite) + molette de basculement
 RB(-12,12,41,46,-13,14,1.5,pl,ch,2);RB(13,22,42.5,44,-6,-3,.6,pl,ch,1);Lathe(0,42,-14,[[0,0],[3.2,0],[3.2,3],[0,3]],pl,16,ch).rotation.x=Math.PI/2;
 // assise : coque noire + coussin tissu Vissle gris foncé, bord avant arrondi en cascade (49 x 47 cm, dessus à 52 cm)
 RB(-24.5,24.5,45.5,48.5,-22,23,2.5,pl,ch,3);RB(-24.5,24.5,47.5,53,-21.5,23.5,4.2,fab,ch,4);
 {const wf=Cy(0,0,-23.4,23.4,3.6,fab,null,18,ch);wf.rotation.z=Math.PI/2;wf.position.set(0,49.8,-20)}
 // dossier haut : profil en S (soutien lombaire), légèrement incliné, enveloppant sur les côtés
 const yb=v=>57+v*79,zb=v=>23.5+12*v*v-2.6*Math.sin(Math.PI*Math.min(v/.5,1)),hw=v=>v<.45?22.5+4*Math.sin(v/.45*Math.PI/2):v<.8?26.5-3.5*(v-.45)/.35:23-4*(v-.8)/.2;
 const S=(u,v)=>{const x=u*hw(v);return[x,yb(v),zb(v)-4.5*u*u]};
 slab(S,.02,.76,.7,mesh,10,12);
 // appui-tête intégré : coussin en tissu (comme l'assise) dans le haut du cadre
 slab((u,v)=>{const p=S(u*.97,v);return[p[0],p[1],p[2]-1.2]},.78,.99,3.2,fab,8,4);
 // cadre noir du dossier (tour du dossier + traverse sous l'appui-tête)
 const fp=[];for(let k=0;k<=14;k++){const v=k/14;const p=S(-1,v);fp.push([p[0]-.4,p[1],p[2]+.8])}
 const fq=fp.map(p=>[-p[0],p[1],p[2]]);
 tube(fp,1.3,pl,30);tube(fq,1.3,pl,30);
 [0,.77,1].forEach(v=>{const r=[];for(let i=0;i<=8;i++){const p=S(-1+i/4,v);r.push([p[0],p[1]+(v===1?.6:0),p[2]+.9])}tube(r,v===.77?1:1.3,pl,24)});
 // support du dossier : barre en J depuis le mécanisme
 tube([[0,44,10],[0,45.5,22],[0,50,30],[0,62,31],[0,72,30.5]],2,pl,20);RB(-5,5,60,74,28,33,2,pl,ch,2);
 // accoudoirs en boucle (plastique noir), fixés sous l'assise et au dossier
 [-1,1].forEach(s=>{const x=s*28.5;tube([[s*20,46,-4],[x,48,-10],[x,58,-16],[x,66,-11],[x,66.5,2],[x,64,14],[s*25.5,60,22],[s*23,58,24.5]],1.5,pl,36);
  RB(x-3,x+3,65.8,68.4,-13,9,1.2,blk,ch,2)})}
const _l0=sc.children.length;
// LACK shelf brun noir 110x26 at 157 + books, pothos, 2 frames above
RB(25,135,157,162,0,26,.8,bnV);
const bk=[C.olive,0xEDE5D3,C.black,0xB5562E,C.jaune,0x6b5a48];for(let i=0;i<10;i++){const hh=18+rnd()*7;RB(30+i*3.6,33.3+i*3.6,162,162+hh,4,22,.4,M(bk[i%6],{roughness:.8}),null,1)}
RB(68,90,162,165,6,22,.6,M(0x161616));RB(70,88,165,167,7,21,.6,M(0xEDE5D3));
Lathe(115,162,13,[[0,0],[5.5,0],[7,12],[6.4,12],[5,1],[0,1]],M(0xC56B45,{roughness:.8}),20);
for(let i=0;i<24;i++)rnd();pothos(115,173,13,[[-7,14,34],[5,15,46],[13,13,22]]);
[[40,70,4],[90,120,5]].forEach(([a,b,i])=>{RB(a,b,176,216,0,2.5,.5,frM);B(a+2.5,b-2.5,178.5,213.5,2.5,2.7,M(0xffffff,{map:poster(i),roughness:.7}))});
const _l1=sc.children.length;
R.G.shelf=[mkGlow(130,70,80,122,.8,0,0),mkGlow(110,60,80,75.6,40,0,-Math.PI/2)];
// ---------- BUREAU FINAL (choisi par Enzo le 21/11/2026, d'après ses photos 1 et 3) ----------
// L'ancien bureau (tapis, clavier, souris, écran 27", lampe FORSÅ, casque, mug, étagère LACK + livres + cadres) est retiré de la scène.
{const old=sc.children.slice(_d0,_d1).concat(sc.children.slice(_l0,_l1)).filter(o=>!R.G.monGlow.includes(o));old.forEach(o=>sc.remove(o))}
{const scrM=M(0x101113,{roughness:.3,metalness:.3});
 const artT=(w,h,seed)=>T(w*4,h*4,(g,W,H)=>{let s=seed;const rr=()=>(s=(s*16807)%2147483647)/2147483647;const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#0b1430');gr.addColorStop(.6,'#24345e');gr.addColorStop(1,'#3a3550');g.fillStyle=gr;g.fillRect(0,0,W,H);
  for(let i=0;i<14;i++){const bw=W*(.06+rr()*.12),bh=H*(.25+rr()*.55),bx=rr()*W;g.fillStyle=['#0d1224','#111a33','#161f3b'][i%3];g.fillRect(bx,H-bh,bw,bh);for(let k=0;k<40;k++){if(rr()<.55){g.fillStyle=rr()<.8?'#ffcf7a':'#fff2c8';g.fillRect(bx+rr()*bw*.9,H-bh+rr()*bh*.95,W*.012,H*.01)}}}
  g.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<260;i++){const r0=.6+rr()*1.8;g.beginPath();g.arc(rr()*W,rr()*H,r0,0,7);g.fill()}
  const mg=g.createRadialGradient(W*.75,H*.18,2,W*.75,H*.18,W*.25);mg.addColorStop(0,'rgba(255,214,160,.55)');mg.addColorStop(1,'rgba(255,214,160,0)');g.fillStyle=mg;g.fillRect(0,0,W,H)},1,1);
 const screen=(p,w,h,mt)=>{RB(-w/2,w/2,-h/2,h/2,-1.4,0,.5,scrM,p,2);RB(-w*.22,w*.22,-h*.28,h*.22,-3.4,-1.3,1.2,scrM,p,2);return noShadow(P(w-1.2,h-1.2,mt,0,0,.06,0,0,p))};
 const wood=M(0xC8A57A,{roughness:.6}),blk=M(0x151515,{roughness:.45,metalness:.4}),wal=M(0x4a3324,{roughness:.5});
 // pan de lattes noyer 60 x 117 cm (1 panneau acoustique 120x60 recoupé) derrière les écrans
 {const felt=M(0x141312,{roughness:1});B(38,98,75,192,0,1.2,felt);const woodT=T(64,512,(g,w,h)=>{g.fillStyle='#6b4a30';g.fillRect(0,0,w,h);for(let i=0;i<70;i++){const x=Math.random()*w;g.strokeStyle=Math.random()<.5?'rgba(40,24,12,.35)':'rgba(150,110,70,.25)';g.lineWidth=.6+Math.random()*1.4;g.beginPath();g.moveTo(x,0);g.bezierCurveTo(x+(Math.random()-.5)*6,h*.4,x+(Math.random()-.5)*6,h*.7,x,h);g.stroke()}},1,1);const wm=M(0xffffff,{map:woodT,roughness:.55});for(let x=39;x+2.7<=97.5;x+=4)B(x,x+2.7,75,192,1.2,3.3,wm)}
 // 2 étagères blanches flottantes 57 x 23,5 cm en décalé + plantes
 const shW=M(0xF4F3EF,{roughness:.45});RB(24,81,192,195.5,0,23.5,.6,shW);RB(92,149,170,173.5,0,23.5,.6,shW);
 const potW=M(0xEDEBE6,{roughness:.6}),leaf=M(0x2f5a2c,{roughness:.8});
 const succ=(x,y,z,h)=>{Lathe(x,y,z,[[0,0],[3,0],[3.4,h],[3.1,h],[2.6,1],[0,1]],potW,18);for(let i=0;i<9;i++){const g=Grp(x,y+h-.5,z,i*.7);g.rotation.z=.25+.25*(i%3);Cy(0,0,0,4+i%3*2,.8,leaf,.1,6,g)}};
 succ(58,195.5,10,6);succ(72,195.5,12,6);succ(116,173.5,10,6);succ(132,173.5,12,6);
 Lathe(32,195.5,12,[[0,0],[4.5,0],[5.5,9],[5,9],[4,1],[0,1]],potW,18);pothos(32,204,12,[[-4,12,58],[3,14,74],[8,10,40]]);
 Lathe(142,173.5,12,[[0,0],[5,0],[6,10],[5.4,10],[4.4,1],[0,1]],potW,18);pothos(142,183,12,[[5,13,70],[-3,15,52],[9,9,36]]);
 // bras d'écran AOC AM400B (un seul écran maintenant), fixé par pince à l'arrière du bureau
 const arm=(cx,cz,top,tx,ty,tz)=>{RB(cx-4,cx+4,71,77,0,8,.6,blk);Lathe(cx,77,cz,[[0,0],[1.6,0],[1.6,top-77],[0,top-77]],blk,14);S(cx,top,cz,2,blk);
  const V3=(x,y,z)=>new THREE.Vector3(x,y,z);const e=V3((cx+tx)/2,top+6,(cz+tz)/2+6);add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(V3(cx,top,cz),V3(cx,top+6,cz+4),e),8,1.5,8),blk));add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(e,V3(tx,ty+3,tz-2),V3(tx,ty,tz)),8,1.3,8),blk));S(e.x,e.y,e.z,2.2,blk);S(tx,ty,tz,2,blk)};
 // lampe à ampoule apparente (cadre noir, socle bois, H 33,5 cm) + petite plante, sur l'étagère
 {const y=75;RB(38,56,y,y+2.5,6,22,.6,wood);Cy(41,10,y+2.5,y+33,.6,blk);RB(40,52,y+32.5,y+34,9.4,10.6,.4,blk);Cy(50,10,y+22,y+33,.15,M(0x111111));
  Cy(50,10,y+19.5,y+22.5,1.1,M(0x2a2a2a,{metalness:.6,roughness:.3}));
  const b=S(50,y+14.5,10,4.6,R.dlBulb,1,1.15,1);b.castShadow=false;S(50,y+14.5,10,4.9,M(0xffa040,{transparent:true,opacity:.35,roughness:.05}),1,1.2,1).castShadow=false;
  Lathe(45,y+2.5,17,[[0,0],[2.6,0],[3,5],[2.7,5],[2.2,.6],[0,.6]],potW,14);for(let i=0;i<6;i++){const g=Grp(45,y+7,17,i*1.05);g.rotation.z=.6;leafPlane(4,5,pothosT,g).position.y=2.5}}
 // PS5 d'origine (39 x 10,4 x 26 cm) debout sur son socle rond, côté gauche du bureau (à la place de l'écran vertical)
 {const g=Grp(12,75.5,19,0),pw=M(0xF5F5F2,{roughness:.28}),pk=M(0x111113,{roughness:.35,metalness:.1});
  Cy(0,0,0,1.2,7.8,pk,7.4,32,g);Cy(0,0,1.2,2.2,2.2,pk,null,16,g);
  RB(-2.9,2.9,2.2,40,-12.5,12.5,1.4,pk,g);
  [-1,1].forEach(d=>{const p=RB(d>0?2.6:-4.9,d>0?4.9:-2.6,2.6,41.2,-13,13,1.1,pw,g);p.rotation.z=d*.035;
   noShadow(B(d>0?2.75:-3.0,d>0?3.0:-2.75,8,36,12.4,12.9,MB(0x6fa6ff),g))});
  RB(-.9,.9,30,33,12.3,12.9,.3,M(0x1c1c1e,{roughness:.6}),g);S(-1.6,27,12.8,.45,M(0x2a2a2a),1,1,.4,g,10)}
 // écran principal 27" (26,5") OLED QHD 240 Hz (ASUS ROG Strix XG27AQDMES, ≈ 60,5 x 35,8 cm sans pied) sur son bras + barre lumineuse Xiaomi
 {const m=Grp(98,114,16,0);RB(-5,5,-5,5,-4,-1.4,.5,blk,m);arm(128,4,100,98,114,12);
  const sm=screen(m,60.5,35.8,R.screens.mon.material);R.screens.mon.material.map=artT(72,42,47);R.screens.mon=sm;
  RB(-22,22,18.4,20.4,-3.2,.4,.9,blk,m);noShadow(P(42,1.4,MB(0xfff1dc),0,18.35,-1.4,0,Math.PI/2,m))}
 // câbles : écran le long du bras, PS5 derrière le bureau ; ils longent le dessous du bureau (attaches scratch) puis descendent à la multiprise
 {const cm=M(0x0e0e0e,{roughness:.8}),V=(x,y,z)=>new THREE.Vector3(x,y,z),cab=(a,b,c)=>add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(V(...a),V(...b),V(...c)),12,.32,5),cm));
  cab([100,110,11],[120,104,7.5],[126.6,99,5.8]);cab([126.6,99,5.8],[126.6,88,5.8],[126.6,77.5,5.8]);
  cab([12,80,6.4],[13.5,78,5.8],[15.6,75.5,5.8]);cab([15.6,75.5,5.8],[15.6,74,5.8],[15.6,71,5]);cab([15.6,71,5],[16,72.3,5],[22,72.5,5]);cab([22,72.5,5],[73,72.5,5],[124,72.5,5]);cab([124,72.5,5],[128,40,3.5],[130,.6,2.5]);cab([126.6,71,5.8],[128.6,40,4],[131.6,.6,2.5]);
  [30,55,80,105].forEach(x=>RB(x-.8,x+.8,72,73,3.6,6.4,.3,M(0x1a1a1a)))}
 // tapis XXL noir, clavier TKL blanc (Red Blade), souris G305 blanche
 RB(40,130,75,75.4,34,74,1.2,M(0x121212,{roughness:1}));
 // clavier TKL 87 touches (36 x 14 cm) : rangée F séparée, grandes touches (Tab, Maj, Entrée, espace), bloc flèches
 RB(52,88.4,75.4,77.4,45.6,59.8,1,M(0xEEEEEA,{roughness:.5}));
 {const kc=M(0xF7F6F2,{roughness:.6}),km=M(0xE4E2DC,{roughness:.6}),u=1.905,x0=52.75,z0=46.3,cap=(x,z,w,m)=>RB(x+.13,x+w*u-.13,77.4,78.5,z+.13,z+u-.13,.32,m||kc,null,1);
  const rows=[[[1,1],[1,0],[1,1],[1,1],[1,1],[1,1],[.5,0],[1,1],[1,1],[1,1],[1,1],[.5,0],[1,1],[1,1],[1,1],[1,1]],
   [[1,2],[1,1],[1,1],[1,1],[1,1],[1,1],[1,1],[1,1],[1,1],[1,1],[1,1],[1,1],[1,1],[2,2]],
   [[1.5,2],[1,1],[1,1],[1,1],[1,1],[1,1],[1,1],[1,1],[1,1],[1,1],[1,1],[1,1],[1,1],[1.5,2]],
   [[1.75,2],[1,1],[1,1],[1,1],[1,1],[1,1],[1,1],[1,1],[1,1],[1,1],[1,1],[1,1],[2.25,2]],
   [[2.25,2],[1,1],[1,1],[1,1],[1,1],[1,1],[1,1],[1,1],[1,1],[1,1],[1,1],[2.75,2]],
   [[1.25,2],[1.25,2],[1.25,2],[6.25,1],[1.25,2],[1.25,2],[1.25,2],[1.25,2]]];
  rows.forEach((r,ri)=>{let x=x0;const z=z0+(ri?ri*u+.35:0);r.forEach(([w,k])=>{if(k)cap(x,z,w,k==2?km:kc);x+=w*u})});
  const nx=x0+15.25*u;[0,1,2].forEach(c=>{cap(nx+c*u,z0,1);cap(nx+c*u,z0+u+.35,1,km);cap(nx+c*u,z0+2*u+.35,1,km);cap(nx+c*u,z0+5*u+.35,1,km)});cap(nx+u,z0+4*u+.35,1,km)}
 // souris Logitech G305 blanche (11,6 x 6,2 x 3,8 cm) : coque bombée, molette sombre
 {const mw=M(0xF4F3EF,{roughness:.35});  const sh=Lathe(108,75.4,55.2,[[0,0],[1,0],[1,.12],[.97,.4],[.86,.66],[.64,.86],[.34,.97],[0,1]],mw,28);sh.scale.set(3.1,3.6,5.7);const wh=new THREE.Mesh(new THREE.CylinderGeometry(.85,.85,.6,16),M(0x3a3a3a,{roughness:.5}));wh.rotation.z=Math.PI/2;wh.position.set(108,78.1,52.4);add(wh)}
 // casque Arctis Nova 5 accroché au crochet sur le côté droit du TROTTEN
 {const hm=M(0x1b1b1b,{roughness:.6});RB(160,162.5,70,72,38,42,.4,blk);const g=Grp(163.5,58,40,Math.PI/2);
  add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(-9,0,0),new THREE.Vector3(0,14,0),new THREE.Vector3(9,0,0)),16,1,8),hm),g);
  [-9,9].forEach(x=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(4.3,4.3,3,20),M(0x222222,{roughness:.8}));c.rotation.z=Math.PI/2;c.position.set(x,-3,0);add(c,g)})}
 // dessous de verre (à droite, la gauche est pour la PS5 et le PS VR2), bougie en pot, plante à droite
 Cy(137,45,75,75.5,4.2,M(0xB08a5c,{roughness:.8}),null,20);
 Cy(148,30,75,84,4,M(0xffffff,{transparent:true,opacity:.35,roughness:.05}),null,20);Cy(148,30,75.2,81,3.6,M(0xEFE6D8,{roughness:.9}),null,20);noShadow(S(148,82.6,30,.7,MB(0xffb35a),1,1.8,1));
 // plante ZZ (Zamioculcas) en pot noir : tiges arquées, feuilles ovales brillantes par paires
 Lathe(146,75,64,[[0,0],[4.5,0],[5.2,11],[4.8,11],[4,1],[0,1]],M(0x2a2a2a,{roughness:.7}),18);Cy(146,64,85,85.6,4.7,M(0x3b2c22,{roughness:1}),null,14);
 {const zzT=T(64,128,(g,w,h)=>{g.clearRect(0,0,w,h);g.save();g.beginPath();g.moveTo(32,4);g.bezierCurveTo(58,30,60,92,32,124);g.bezierCurveTo(4,92,6,30,32,4);g.closePath();g.clip();const gr=g.createLinearGradient(0,0,w,0);gr.addColorStop(0,'#1f4a1c');gr.addColorStop(.45,'#3f7a2e');gr.addColorStop(1,'#163a14');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle='rgba(255,255,230,.22)';g.beginPath();g.ellipse(24,48,6,26,-.15,0,7);g.fill();g.strokeStyle='rgba(20,40,16,.7)';g.lineWidth=1.6;g.beginPath();g.moveTo(32,124);g.lineTo(32,8);g.stroke();g.restore()},1,1);
  const stM=M(0x56763a,{roughness:.6});
  for(let i=0;i<7;i++){const L=11+(i*5)%7,g=Grp(146+Math.cos(i*2.4)*1.6,85.5,64+Math.sin(i*2.4)*1.6,i*2.4),s=Grp(0,0,0,0,g);s.rotation.z=.2+.11*(i%4);Cy(0,0,0,L,.32,stM,.22,6,s);
   for(let j=0;j<5;j++){const y=L*(.26+j*.16),sc2=1-j*.1;[-1,1].forEach(d=>{const lg=Grp(0,y,0,0,s);lg.rotation.y=j*.5;const m=leafPlane(2.3*sc2,3.9*sc2,zzT,lg);m.position.set(d*1.7*sc2,.9,0);m.rotation.x=-.35;m.rotation.z=-d*1.05})}
   const tl=leafPlane(2,3.4,zzT,s);tl.position.y=L+1.4}}
 // halo du ruban LED Tapo collé derrière les écrans (sur le mur) : suit les ambiances (« deskLed »)
 R.G.monGlow.forEach(m=>m.position.set(98,117,3.8));R.G.shelf[0].position.set(120,150,3.8);
 R.G.deskLed=[mkGlow(170,110,72,122,3.6,0),mkGlow(110,70,72,115,3.7,0)];
}
// laundry basket SALUDING (bamboo) under left of desk + FNISS bin
{const bamT=T(64,64,(g,w,h)=>{g.fillStyle='#b48c5a';g.fillRect(0,0,w,h);g.strokeStyle='#8a6438';g.lineWidth=2;for(let i=-64;i<128;i+=8){g.beginPath();g.moveTo(i,0);g.lineTo(i+64,64);g.stroke()}},6,3);
 Lathe(24,0,58,[[0,0],[15,0],[17,48],[16.4,48],[14.4,1],[0,1]],M(0xffffff,{map:bamT,roughness:.9}),28)}
ZN='pb';Lathe(158,0,92,[[0,0],[11,0],[12,26],[11.4,26],[10.4,1],[0,1]],M(0xF4F4F2,{roughness:.6}),24);

ZN='port';
// ---------- portant GRÅFJÄLLET 90x36x175 anthracite + clothes + shoes ----------
{const X0=168,X1=258,Z0=2,Z1=38;const rk=M(0x303235,{metalness:.6,roughness:.35});
 [X0+1.5,X1-1.5].forEach(x=>{[Z0+1.5,Z1-1.5].forEach(z=>RB(x-1.3,x+1.3,0,175,z-1.3,z+1.3,.5,rk));RB(x-1.3,x+1.3,10,12,Z0+1,Z1-1,.5,rk);RB(x-1.3,x+1.3,160,162,Z0+1,Z1-1,.5,rk)});
 RB(X0,X1,173,176,Z0,Z1,.6,M(0x2f3134,{roughness:.5}));
 {const r=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.2,X1-X0-3,12),rk);r.rotation.z=Math.PI/2;r.position.set((X0+X1)/2,161,20);add(r)}
 for(let z=Z0+5;z<Z1-2;z+=6.5){const r=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,X1-X0-3,10),rk);r.rotation.z=Math.PI/2;r.position.set((X0+X1)/2,13,z);add(r)}
 const clc=[0x161515,0xEDE5D3,C.olive,0x8a8a8a,0x4F5633,0xF4F2EC,0x3b3d40,0xD8A42C,0x6b5a48,0x1D1A18];
 for(let i=0,x=X0+8;x<X1-6;x+=7.4,i++){const c=clc[i%10],L=58+(i%3)*16,hood=i%3==0;const g=Grp(x,161,20,0);
  add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(0,-4,-20),new THREE.Vector3(0,3,0),new THREE.Vector3(0,-4,20)),12,.5,6),M(0x111111)),g);
  const cm2=M(c,{roughness:1}),kind=i%4;
  if(kind==3){RB(-2,2,-10,-4,-19,19,1.2,M(0x2a2a2a,{metalness:.5}),g,1);RB(-2.4,2.4,-10-L*1.2,-8,-19,-1,2.4,cm2,g,2);RB(-2.4,2.4,-10-L*1.2,-8,1,19,2.4,cm2,g,2)}
  else{const th=[3.8,1.5,3.1][kind],Lk=kind==1?Math.min(L,64):L;RB(-th,th,-8-Lk,-4,-19,19,Math.min(3,th*.95),cm2,g,2);RB(-th-.3,th+.3,-11,-3,-23,23,Math.min(4,th+.2),cm2,g,2);
   if(kind!=1){const dk=((c>>16&255)*.8<<16)|((c>>8&255)*.8<<8)|((c&255)*.8|0);RB(-th-.25,th+.25,-8-Lk,-2-Lk,-18.6,18.6,Math.min(1.6,th),M(dk,{roughness:1}),g,1)}
   [-1,1].forEach(sd=>{const sl=Grp(0,-6,sd*22,0,g);sl.rotation.x=sd*(kind==0?.18:.75);RB(-2.2-(kind==0)*.8,2.2+(kind==0)*.8,kind==0?-L*.95:-16,0,-4,4,2.2,cm2,sl,2);if(kind==0)RB(-3.2,3.2,-L*.95-6,-L*.95,-3.4,3.4,1.6,cm2,sl,1)});
   if(kind==0){RB(-2,6,-20,-2,-10,10,4,cm2,g,2);RB(-2.8,-2.4,-36-L*.3,-28,-7,7,1.5,cm2,g,1)}}}
 [[178,0xF4F2EC,C.black],[196,C.olive,0xEDE5D3],[214,C.black,0xEDE5D3],[232,0xEDE5D3,C.jaune]].forEach(([x,c,a],i)=>{sneaker(x,14,20,c,a,0);sneaker(x+9,14,20,c,a,0)});
 Lathe(240,176,30,[[0,0],[5,0],[6.2,10],[5.6,10],[4.6,1],[0,1]],M(0xC56B45,{roughness:.8}),18);Cy(240,30,184.6,185.2,5.5,M(0x3b2c22,{roughness:1}),null,14);pothos(240,185,30,[[-6,16,42],[5,18,58],[10,15,30]])}

ZN='E';
// ---------- KALLAX 77x77 brun noir + vinyls + AT-LP60X + Edifier R1280DB ----------
{const X0=321,X1=360,Z0=100,Z1=177,o=3.2,t=1.6;const kx=bnV;
 RB(X0,X1,0,o,Z0,Z1,.6,kx);RB(X0,X1,77-o,77,Z0,Z1,.6,kx);RB(X0,X1,0,77,Z0,Z0+o,.6,kx);RB(X0,X1,0,77,Z1-o,Z1,.6,kx);
 B(X0+.5,X1,38.5-t/2,38.5+t/2,Z0+o,Z1-o,kx);B(X0+.5,X1,o,77-o,(Z0+Z1)/2-t/2,(Z0+Z1)/2+t/2,kx);B(X1-.6,X1,o,77-o,Z0+o,Z1-o,M(0x231e1b));
 const vc=[0x161515,C.olive,0xEDE5D3,0xB5562E,C.jaune,0x3b3d40,0x7a5a8a,0xd6d0c4,0x2d4a6b,0x8a1d1d];let q=0;
 const cells=[[o,38.5-t/2,Z0+o,(Z0+Z1)/2-t/2],[o,38.5-t/2,(Z0+Z1)/2+t/2,Z1-o],[38.5+t/2,77-o,Z0+o,(Z0+Z1)/2-t/2],[38.5+t/2,77-o,(Z0+Z1)/2+t/2,Z1-o]];
 cells.forEach(([y0,y1,z0,z1],ci)=>{let z=z0+.6;const n=ci==3?14:22;for(let k=0;k<n&&z<z1-1.2;k++){const tilt=ci==3&&k>9?.25:0;const s=RB(X0+4,X0+35.5,y0+.3,y0+31.8,z,z+.9,.25,M(vc[(q++*7)%10],{roughness:.7}),null,1);if(tilt){s.rotation.x=tilt}z+=1.25}});
 // turntable AT-LP60X
 RB(323,358,77,85.5,121,157,1.5,M(0x1c1c1e,{roughness:.35}),null,3);B(323.2,323.6,79,83,124,130,M(0x9a9a9a,{metalness:.8}));
 R.platter=Cy(340,139,85.5,87.2,14.6,M(0x0d0d0d,{roughness:.25}),null,40);R.label=Cy(340,139,87.2,87.4,4.4,M(C.jaune,{roughness:.6}),null,24);
 Cy(340,139,87.4,88.4,.5,chrome,null,8);
 {const grT=T(256,256,(g,w,h)=>{g.clearRect(0,0,w,h);const c=w/2;for(let rr=127;rr>34;rr-=1.5){g.beginPath();g.arc(c,c,rr,0,6.29);g.strokeStyle=rr%9<1.5?'#2c2c2e':(rr|0)%2?'#121213':'#1a1a1c';g.lineWidth=1.6;g.stroke()}
   const sh=g.createLinearGradient(0,0,w,h);sh.addColorStop(.35,'rgba(255,255,255,0)');sh.addColorStop(.5,'rgba(255,255,255,.13)');sh.addColorStop(.65,'rgba(255,255,255,0)');g.globalCompositeOperation='source-atop';g.fillStyle=sh;g.fillRect(0,0,w,h)});
  const d=new THREE.Mesh(new THREE.PlaneGeometry(29,29),new THREE.MeshStandardMaterial({map:grT,alphaTest:.5,roughness:.3,metalness:.1}));d.rotation.x=-Math.PI/2;d.position.set(340,87.25,139);d.userData.noTop=true;sc.add(d)}
 Cy(353.5,151,88.2,89.8,1.5,M(0x2a2a2c,{metalness:.7,roughness:.3}),null,14);RB(352.6,354.4,85.5,89,126.5,128.5,.4,M(0x2a2a2a),null,1);
 {const lid=Grp(357.6,85.6,139,0);lid.rotation.z=-1.36;const ac=new THREE.MeshStandardMaterial({color:0x1d1d22,transparent:true,opacity:.32,roughness:.08,metalness:.2});
  RB(-34.6,0,7,7.5,-17.8,17.8,.3,ac,lid,1);RB(-34.6,0,0,7,-17.8,-17.3,.2,ac,lid,1);RB(-34.6,0,0,7,17.3,17.8,.2,ac,lid,1);RB(-34.6,-34.1,0,7,-17.3,17.3,.2,ac,lid,1);
  [-12,12].forEach(z=>RB(-1.5,0,0,2.5,z-1.5,z+1.5,.3,M(0x111111),lid,1))}
 Cy(352,153,85.5,88.5,2.2,M(0x2a2a2a,{metalness:.6}),null,16);{const arm=new THREE.Mesh(new THREE.CylinderGeometry(.45,.45,22,8),chrome);arm.rotation.x=Math.PI/2;arm.rotation.z=.35;arm.position.set(348,88.6,143);add(arm);RB(343.5,346.5,87.8,89,131,134.5,.4,M(0x111111),null,1)}
 // Edifier R1280DB pair (wood sides, black front)
 [[102,116.6],[160.4,175]].forEach(([a,b])=>{RB(330,353.4,77,101.6,a,b,.8,M(0x6b4a2e,{roughness:.55}),null,2);B(329.4,330.2,77.6,101,a+.6,b-.6,M(0x151515,{roughness:.7}));
  const w=new THREE.Mesh(new THREE.CylinderGeometry(5.2,5.2,.6,28),M(0x222224,{roughness:.6}));w.rotation.z=Math.PI/2;w.position.set(329.2,86,(a+b)/2);add(w);
  const w2=new THREE.Mesh(new THREE.CylinderGeometry(2.6,2.6,.8,20),M(0x3a3a3c,{metalness:.4,roughness:.4}));w2.rotation.z=Math.PI/2;w2.position.set(329,86,(a+b)/2);add(w2);
  const tw=new THREE.Mesh(new THREE.CylinderGeometry(1.8,1.8,.7,20),M(0x2a2a2a,{metalness:.5,roughness:.3}));tw.rotation.z=Math.PI/2;tw.position.set(329.1,96.5,(a+b)/2);add(tw)});
 // 4 RÖDALM 30x40 frames above Kallax (2x2)
 [[110,104],[110,140],[156,104],[156,140]].forEach(([y,z],i)=>{RB(357.5,360,y,y+40,z,z+30,.5,frM);B(357.2,357.5,y+2.5,y+37.5,z+2.5,z+27.5,M(0xffffff,{map:poster2(i),roughness:.7}))})}

// ---------- commode 6 tiroirs 120x40x76 (dark oak, black legs) + soundbar + decor ----------
{const Z0=199,Z1=319,X0=320,X1=360;const cmd=M(0xffffff,{map:oakT,roughness:.55}),cmd2=M(0xffffff,{map:oakT2,roughness:.5});
 [[X0+3,Z0+3],[X0+3,Z1-3],[X1-3,Z0+3],[X1-3,Z1-3],[X0+3,(Z0+Z1)/2],[X1-3,(Z0+Z1)/2]].forEach(p=>{const l=Lathe(p[0],0,p[1],[[0,0],[1.1,0],[1.6,8],[0,8]],metalBlk,12)});
 RB(X0,X1,8,76,Z0,Z1,.8,cmd,null,2);B(X0-.2,X0+.05,9,75.6,Z0+.6,Z1-.6,M(0x0d0a08,{roughness:1}));
 for(let c=0;c<2;c++)for(let r=0;r<3;r++){const z0=Z0+1.2+c*59.4,y0=10+r*21.8;RB(X0-.8,X0+.6,y0,y0+20.8,z0,z0+58.2,.6,cmd2,null,1);RB(X0-2.4,X0-.8,y0+13.6,y0+15.2,z0+17,z0+41,.6,metalBlk,null,1);
  [z0+18,z0+40].forEach(zz=>B(X0-2,X0-.8,y0+13.8,y0+15,zz-.6,zz+.6,metalBlk))}
 // barre de son Samsung HW-B460F 2.1 (85,8 x 5,9 x 7,5 cm, devant) + FADO (back right) + tray, candles, diffuser, books
 RB(322,329.5,76,81.9,216.1,301.9,1.4,M(0x161616,{roughness:.6}),null,2);B(321.6,322,76.8,81.2,217,301,M(0x232325,{roughness:.9}));B(321.5,321.7,77.6,78.4,256.4,261.6,M(0x3a3a3c,{roughness:.4}));
 // caisson de basses sans fil (18,4 x 34,3 x 29,5 cm) au sol, entre le Kallax et la commode
 {const sm=M(0x161616,{roughness:.65});RB(321.5,351,.4,34.7,179.3,197.7,1.2,sm,null,2);B(351,352,8,26,183,194,M(0x0e0e0e,{roughness:.9}));[[323,181],[349,181],[323,196],[349,196]].forEach(([x,z])=>Cy(x,z,0,.4,.9,M(0x111111)))}
 Lathe(346,76,307,[[0,0],[6,0],[6.2,.6],[5,2.6],[3,3.2],[0,3.2]],M(0xF7F6F2,{roughness:.3}),24);
 const fado=S(346,91.7,307,12.5,M(0xffffff,{emissive:0xffe2b0,emissiveIntensity:.05,roughness:.15}),1,1,1,null,28);R.fado=fado.material;
 RB(336,356,76,77.4,222,244,.6,M(C.brass,{metalness:.9,roughness:.25}));
 Lathe(349,76,268,[[0,0],[3.6,0],[3.8,7],[2,9.5],[1.2,10],[0,10]],M(0x5b4636,{transparent:true,opacity:.8,roughness:.1}),18);for(let i=0;i<5;i++){const s=B(348.6,349.4,86,99,267.6,268.4,M(0x3a2a1a));s.rotation.x=(i-2)*.14}
 RB(336,356,76,79.5,278,292,.4,M(C.olive));RB(337,355,79.5,82.5,279,291,.4,M(0xEDE5D3))}

ZN='bur';
// ---------- PlayStation VR2 rangé sur le bureau (22/11/2026) : casque sur support LÅNESPELARE, manettes Sense dans la station de charge Sony,
// câble USB-C : PS5 (port avant) → le long de la PS5 → aimant HAVSKÅL au bord arrière → boucles cachées dans le range-câbles SIGNUM sous le bureau → remonte (2e aimant) → casque
{const W=M(0xF3F2EE,{roughness:.32}),K=M(0x161618,{roughness:.45}),K2=M(0x0c0c0e,{roughness:.2,metalness:.2}),cblM=M(0x1a1a1c,{roughness:.7});
 const V=(x,y,z)=>new THREE.Vector3(x,y,z),tube=(pts,r,m,p)=>{const cv={getPoint:t=>{const n=pts.length-1,f=Math.min(n-1e-6,t*n),i=Math.floor(f),u=f-i,a=pts[Math.max(0,i-1)],b=pts[i],c=pts[i+1],d=pts[Math.min(n,i+2)];
   const h=(k)=>.5*((2*b[k])+(-a[k]+c[k])*u+(2*a[k]-5*b[k]+4*c[k]-d[k])*u*u+(-a[k]+3*b[k]-3*c[k]+d[k])*u*u*u);return V(h(0),h(1),h(2))}};return add(new THREE.Mesh(new THREE.TubeGeometry(cv,pts.length*10,r,6),m),p)};
 // support casque IKEA LÅNESPELARE (28 x 13 x 13 cm) : socle bois, mât frêne, cintre alu noir
 const ash=M(0xCDB08A,{roughness:.55}),alu=M(0x1b1b1d,{roughness:.4,metalness:.5}),SX=30,SZ=52,TY=75.5;
 Lathe(SX,TY,SZ,[[0,0],[6.4,0],[6.5,1.4],[6,1.8],[0,1.8]],ash,28);Cy(SX,SZ,TY+1.8,TY+25.5,1.1,ash,.9,16);
 const hg=Grp(SX,TY+26.5,SZ,0);RB(-5.5,5.5,-.6,.6,-1.8,1.8,.5,alu,hg);[-1,1].forEach(d=>RB(d>0?4.6:-5.6,d>0?5.6:-4.6,-2.2,.6,-1.8,1.8,.4,alu,hg));
 // casque posé sur le cintre (anneau du serre-tête autour du mât), visière tournée vers Enzo
 const h=Grp(SX,TY+18.2,SZ+4.4,Math.PI/2);
 RB(-14,-4,.4,11,-10.4,10.4,3.8,W,h,2);RB(-14.8,-12,3.4,7.8,-5.2,5.2,.9,K2,h);
 [[-6.2,7.6],[6.2,7.6],[-6.2,3.6],[6.2,3.6]].forEach(([z,y])=>S(-15.2,y,z,.75,K,.6,1,1,h,10));
 RB(-4.5,-1.5,1.6,9.8,-8.6,8.6,2.2,K,h);
 const ring={getPoint:t=>{const a=t*Math.PI*2;const c=Math.cos(a);return V(4.4-9.8*c,8.3+1.3*c,9.4*Math.sin(a))}};
 add(new THREE.Mesh(new THREE.TubeGeometry(ring,40,1.25,10),W),h);
 RB(10.6,14.4,.6,10.2,-5.6,5.6,2.4,K,h);const dial=new THREE.Mesh(new THREE.CylinderGeometry(2.6,2.6,1.2,20),W);dial.rotation.z=Math.PI/2;dial.position.set(14.6,6.2,0);add(dial,h);
 // station de charge Sony pour manettes Sense (~ 16 x 6 x 10 cm) + 2 manettes debout, anneau en haut
 const st=Grp(47.5,TY,29,0);RB(-8,8,0,3.2,-4.6,4.6,1.4,W,st);RB(-7.6,7.6,3.2,3.6,-4.2,4.2,.15,K,st);
 [-1,1].forEach(d=>{const g=Grp(d*4,3.4,0,0,st);Lathe(0,0,0,[[0,0],[2.5,0],[2.7,3],[2.4,7.5],[1.9,9.5],[1,10.3],[0,10.4]],W,16,g);
  Cy(0,0,10.3,11.3,.8,K,1,10,g);const arc={getPoint:t=>{const a=t*Math.PI;return V(-d*(0.6+5.8*Math.sin(a)),3.5+4*(1-Math.cos(a)),0)}};
  add(new THREE.Mesh(new THREE.TubeGeometry(arc,18,1.25,8),W),g)});
 // range-câbles IKEA SIGNUM 70 cm sous le bureau (fond gauche) + boucles du câble cachées dedans
 const sg=M(0xB9BCC0,{roughness:.4,metalness:.6});B(6,76,63,63.6,3,17,sg);B(6,76,63.6,69,3,3.6,sg);B(6,76,63.6,67,16.4,17,sg);[10,72].forEach(x=>B(x-1,x+1,69,71,3,8,sg));
 [0,1,2].forEach(k=>{const cx=41+k*1.2,cz=10,rx=28-k*1.5,rz=4.6;add(new THREE.Mesh(new THREE.TubeGeometry({getPoint:t=>{const a=t*Math.PI*2;return V(cx+rx*Math.cos(a),64.3+k*.7,cz+rz*Math.sin(a))}},48,.45,6),cblM))});
 // aimants HAVSKÅL au bord arrière du bureau
 [21,36].forEach(x=>{RB(x-2,x+2,TY,TY+3.6,.6,4.6,.6,M(0x161616,{roughness:.6}));RB(x-2.1,x+2.1,TY+1.2,TY+1.8,.5,4.7,.2,M(0xE8B923,{roughness:.5}))});
 // câble : port USB-C avant de la PS5 → le long de la PS5 → aimant → derrière le bureau → range-câbles
 tube([[16.5,82,32.6],[19,77.5,34],[21,76,30],[21,76.2,12],[21,77.6,2.6],[21,75,-.4],[20,69,1.5],[16,65,8]],.45,cblM);
 // remonte du range-câbles → 2e aimant → derrière le support → casque (arrière du serre-tête)
 tube([[66,65,9],[44,67,3],[36,72,-.4],[36,77.6,2.6],[35.5,76.2,14],[34.5,76.2,40],[31.5,78,44.8],[30,88,46],[30,93.5,45.4]],.45,cblM)}
ZN='E';
// ---------- TV TCL 65C69K on wall (bottom at 105 cm) + Meliconi mount ----------
// Tout est dans le groupe R.tvGrp (pivot : bas-centre de l'écran, contre le mur) pour pouvoir passer en 75" ou 85" (R.setTvSize).
{const tg=new THREE.Group();tg.position.set(355,105,259);sc.add(tg);R.tvGrp=tg;
 const Y0=105,Y1=188.2,Z0=186.6,Z1=331.4,YC=(Y0+Y1)/2,ox=355,oy=105,oz=259;
 const rep=m=>{sc.remove(m);m.position.x-=ox;m.position.y-=oy;m.position.z-=oz;tg.add(m);return m};
 B(0,4.8,YC-28-oy,YC+28-oy,240-oz,278-oz,M(0x1a1a1a,{metalness:.6}),tg);
 RB(-2.5,2,YC-30-oy,YC+30-oy,212-oz,306-oz,2,M(0x101011,{roughness:.4}),tg);
 RB(-4.4,-1.8,0,Y1-oy,Z0-oz,Z1-oz,.6,M(0x0b0b0c,{roughness:.3,metalness:.3}),tg);
 R.screens.tv=rep(noShadow(P(143,81.4,MB(0x000000,{map:tvT}),350.55,YC,259,-Math.PI/2)));
 R.G.tvLed=[rep(mkGlow(210,140,359.3,YC,259,-Math.PI/2))];
 R.ambiPads={l:rep(mkGlow(90,150,359.2,YC,172,-Math.PI/2)),r:rep(mkGlow(90,150,359.2,YC,346,-Math.PI/2)),t:rep(mkGlow(200,70,359.2,Y1+13,259,-Math.PI/2)),b:rep(mkGlow(200,34,359.2,Y0-10,259,-Math.PI/2))};
 // taille de la TV : 65" (de base), 75" ou 85" ; l'épaisseur ne change pas, la TV grandit vers le haut et sur les côtés
 R.tvSize=65;R.setTvSize=n=>{const k=n/65;R.tvSize=n;tg.scale.set(1,k,k);
  [['tv',147],['tvs',147]].forEach(([l,y])=>{if(R.L[l])R.L[l].position.y=oy+(y-oy)*k});
  const C=window.CATALOG;if(C){const e=C.find(c=>c[1][0]==='tv');if(e){const h=(Y1-Y0)*k,w=(Z1-Z0)*k;const cz=tg.position.z;e[0]=[350,358,Y0-1,Y0+h+2,cz-w/2-1,cz+w/2+1]}}
  return n};}

// leaf textures (alpha cut-out)
const ficusLeafT=T(128,256,(g,w,h)=>{g.clearRect(0,0,w,h);g.beginPath();g.moveTo(64,250);g.bezierCurveTo(30,220,24,170,30,140);g.bezierCurveTo(34,118,22,104,14,80);g.bezierCurveTo(4,40,30,6,64,8);g.bezierCurveTo(98,6,124,40,114,80);g.bezierCurveTo(106,104,94,118,98,140);g.bezierCurveTo(104,170,98,220,64,250);g.closePath();
 const gr=g.createLinearGradient(0,0,w,0);gr.addColorStop(0,'#2f5a28');gr.addColorStop(.5,'#467a3a');gr.addColorStop(1,'#2c5525');g.fillStyle=gr;g.fill();g.strokeStyle='rgba(190,215,150,.75)';g.lineWidth=3;g.beginPath();g.moveTo(64,248);g.lineTo(64,14);g.stroke();
 g.lineWidth=1.6;for(let k=0;k<9;k++){const y=40+k*22;g.beginPath();g.moveTo(64,y+12);g.quadraticCurveTo(44,y+4,26,y-6);g.moveTo(64,y+12);g.quadraticCurveTo(84,y+4,102,y-6);g.stroke()}});
const monsteraLeafT=T(256,256,(g,w,h)=>{g.clearRect(0,0,w,h);g.beginPath();g.moveTo(128,248);g.bezierCurveTo(40,236,4,160,14,100);g.bezierCurveTo(24,40,80,8,128,30);g.bezierCurveTo(176,8,232,40,242,100);g.bezierCurveTo(252,160,216,236,128,248);g.closePath();
 const gr=g.createRadialGradient(128,140,10,128,140,140);gr.addColorStop(0,'#3f7a35');gr.addColorStop(1,'#22501f');g.fillStyle=gr;g.fill();
 g.globalCompositeOperation='destination-out';g.lineWidth=7;g.lineCap='round';for(let k=0;k<7;k++){const a=-1.1+k*.37;[1,-1].forEach(sd=>{g.beginPath();const x0=128+sd*Math.cos(a)*54,y0=140+Math.sin(a)*54;g.moveTo(x0,y0);g.lineTo(128+sd*Math.cos(a)*140,140+Math.sin(a)*140);g.stroke()})}
 for(let k=0;k<4;k++){[1,-1].forEach(sd=>{g.beginPath();g.ellipse(128+sd*(30+k*4),110+k*28,6,3.5,0,0,7);g.fill()})}
 g.globalCompositeOperation='source-over';g.strokeStyle='rgba(170,200,130,.7)';g.lineWidth=3;g.beginPath();g.moveTo(128,246);g.lineTo(128,32);g.stroke()});

// ---------- plants: ficus lyrata (corner), monstera (window right), plant spots ----------
const _f0=sc.children.length;
{const potM=M(0xC9C2B6,{roughness:.85});Lathe(336,0,340,[[0,0],[12,0],[13,1.5],[15.6,30],[16.4,30.4],[16.4,32],[15.2,32],[12.4,2],[0,2]],potM,32);Cy(336,340,30,31,14.8,soilM);
 const tr=new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(336,30,340),new THREE.Vector3(331,80,343),new THREE.Vector3(337,130,338)),16,1.6,8),M(0x5a3d22,{roughness:.9}));add(tr);
 const brM=M(0x5a3d22,{roughness:.9});const tips=[];for(let b=0;b<5;b++){const a=b*1.3+.4,ht=130+b*14;const e=new THREE.Vector3(336+Math.cos(a)*16,ht+16,340+Math.sin(a)*13);add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(336,95+b*12,340),new THREE.Vector3(336+Math.cos(a)*6,ht,340+Math.sin(a)*5),e),10,.7,6),brM));tips.push([e,a])}
 for(let i=0;i<72;i++){const[e,a0]=tips[i%5];const t=rnd(),a=a0+(rnd()-.5)*1.6,r=4+rnd()*14;const px=336+(e.x-336)*(.4+t*.6)+Math.cos(a)*r*.5,py=95+(e.y-95)*(.35+t*.65)+rnd()*10,pz=340+(e.z-340)*(.4+t*.6)+Math.sin(a)*r*.4;
  const g=Grp(px,py,pz,-a+Math.PI/2);g.rotation.x=-.9+rnd()*.7;g.rotation.z=(rnd()-.5)*.6;const lf=leafPlane(17+rnd()*6,27+rnd()*8,ficusLeafT,g);lf.position.y=12}
 // ficus retiré le 22/11/2026 (il cachait la TV 75 pouces) : ses objets sont enlevés, la suite de nombres aléatoires reste la même pour le reste de la scène
 sc.children.slice(_f0).forEach(o=>sc.remove(o));
 // sansevière (IKEA SANSEVIERIA, pot 21 cm) dans le coin : feuilles droites en épée, sous le bas de la TV (1,05 m)
 {const sT=T(48,256,(g,w,h)=>{g.clearRect(0,0,w,h);g.beginPath();g.moveTo(w/2,2);g.bezierCurveTo(w*.95,h*.25,w*.92,h*.8,w*.82,h);g.lineTo(w*.18,h);g.bezierCurveTo(w*.08,h*.8,w*.05,h*.25,w/2,2);g.closePath();g.save();g.clip();
   g.fillStyle='#2f5a2a';g.fillRect(0,0,w,h);for(let y=8;y<h;y+=9){g.fillStyle=y%18?'rgba(150,185,110,.35)':'rgba(20,45,20,.45)';g.beginPath();g.ellipse(w/2,y,w*.42,2.2,0,0,7);g.fill()}
   g.strokeStyle='#d8c75a';g.lineWidth=3;g.stroke();g.restore()});
  const pot=M(0x2a2a2a,{roughness:.6});Lathe(336,0,338,[[0,0],[9,0],[10.5,19],[10,19],[8.6,1],[0,1]],pot,28);Cy(336,338,17.6,18.4,9.6,soilM);
  let q=11;const rr=()=>(q=(q*16807)%2147483647)/2147483647;
  for(let i=0;i<13;i++){const a=i*2.4+rr()*.4,r0=i<4?1:3+rr()*3,H=48+rr()*24+(i<4?8:0);const g=Grp(336+Math.cos(a)*r0,18,338+Math.sin(a)*r0,a+rr()*.8);g.rotation.z=(.04+rr()*.12)*(i%2?1:-1);g.rotation.x=(rr()-.5)*.16;const lf=leafPlane(4.6+rr()*1.4,H,sT,g);lf.position.y=H/2}}
 ZN='S';
 // monstera at window right (x 226, z 336)
 Lathe(226,0,336,[[0,0],[10,0],[11.6,20],[12.7,20.3],[12.9,24],[11.5,24],[11.3,21],[9.6,1.5],[0,1.5]],M(0xC56B45,{roughness:.8}),24);Cy(226,336,22,23,11.2,soilM);
 for(let i=0;i<9;i++){const a=i/9*Math.PI*2+rnd()*.4,len=40+rnd()*45;const tip=new THREE.Vector3(226+Math.cos(a)*len*.45,22+len*.9,336+Math.sin(a)*len*.35);
  add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(226,22,336),new THREE.Vector3(226+Math.cos(a)*6,22+len*.6,336+Math.sin(a)*4),tip),10,.55,6),M(0x3d6b31)));
  const g=Grp(tip.x,tip.y,tip.z,-a+Math.PI/2);g.rotation.x=-1.05+rnd()*.3;const s=26+rnd()*10;const lf=leafPlane(s,s,monsteraLeafT,g);lf.position.y=s*.42}}
ZN='E';B(352,360,8,14,300,310,M(C.black,{metalness:.6}));Cy(354,305,14,20,3,M(C.black,{metalness:.6}));
ZN='S';
// windowsill pothos
Lathe(150,90,368,[[0,0],[5,0],[6.4,10],[5.8,10],[4.4,1],[0,1]],M(0xEDE5D3,{roughness:.7}),18);for(let i=0;i<8;i++)rnd();pothos(150,100,368,[[-9,-9,26],[8,-10,18],[-14,-2,10]]);

// ---------- small items from the list: bedside runner, power strips, cable covers, plant spot ----------
{const runT=T(128,128,(g,w,h)=>{g.fillStyle='#E9E1CF';g.fillRect(0,0,w,h);for(let i=0;i<900;i++){g.fillStyle=`rgba(${170+(i*37)%50},${160+(i*53)%45},${140+(i*29)%40},.35)`;g.fillRect((i*71)%w,(i*113)%h,2,2)}g.fillStyle='#2a2622';for(let y=10;y<h;y+=28){g.fillRect(8,y,w-16,2)}},1,2);
 ZN='lit';RB(58,148,0,1,110,168,.5,M(0xffffff,{map:runT,roughness:1}),null,1);
 const wh=M(0xF4F4F2,{roughness:.5});
 // KOPPLA x2 (desk side, bed side) + cables
 ZN='bur';RB(118,148,0,4.5,3,8.5,1,wh,null,1);B(122,123,4.5,5.2,3,8.5,M(0xd04a3a));ZN='lit';RB(4,9.5,0,4.5,96,126,1,wh,null,1);B(4,9.5,4.5,5.2,99,100,M(0xd04a3a));
 [[133,5.5,0,72,'bur'],[7,111,0,40,'lit']].forEach(([x,z,y0,y1,zn])=>{ZN=zn;const c=new THREE.Mesh(new THREE.CylinderGeometry(.35,.35,y1-y0,6),M(0x1a1a1a));c.position.set(x,(y0+y1)/2,z);add(c)});
 // cable covers (goulottes): desk leg to floor on north wall, TV to commode on east wall
 ZN='bur';RB(146,147.6,0,72,0,1.1,.3,wh,null,1);ZN='E';RB(358.9,360,76,105,257.6,260.4,.3,wh,null,1);
 // plant spot behind the monstera
 ZN='S';Cy(246,352,0,3,4,M(C.black,{metalness:.6}),null,16);{const sp=Cy(0,0,-3,3,2.6,M(C.black,{metalness:.6}),3.2,16,Grp(246,7,352,0));sp.rotation.x=.5}}
// ---------- candles (flicker in cosy mode) ----------
R.flames=[];const candle=(x,y,z,h,r)=>{Cy(x,z,y,y+h,r||2.6,M(0xF3EBDD,{roughness:.9}),null,20);const f=noShadow(S(x,y+h+1.6,z,1.1,glow(0x000000,1),1,1.8,1));R.flames.push(f);const hl=noShadow(P(14,14,glow(0x000000,1),x,y+h+2,z,0));hl.material.map=softT;hl.userData.bb=1;R.flames.push(hl)};
ZN='lit';candle(28,59,160,7);candle(30,59,152,4.5,2);ZN='E';candle(347,77.4,230,6);candle(341,77.4,237,4,2);ZN='S';candle(212,90,356,8,3);candle(200,90,357,5,2.2);

ZN='lit';
// ---------- arc lamp OMBRAGE (black, marble base) ----------
Lathe(300,0,338,[[0,0],[16,0],[16,4.5],[15,5],[0,5]],M(0xEDEBE6,{roughness:.25,metalness:.05}),36);
Lathe(300,5,338,[[0,0],[2.6,0],[2.2,3],[0,3]],metalBlk,16);
const arc=new THREE.QuadraticBezierCurve3(new THREE.Vector3(300,7,338),new THREE.Vector3(286,300,318),new THREE.Vector3(214,206,262));
add(new THREE.Mesh(new THREE.TubeGeometry(arc,56,1.4,10),M(C.black,{metalness:.6,roughness:.3})));
const shd=new THREE.Mesh(new THREE.SphereGeometry(24,32,16,0,Math.PI*2,0,Math.PI/2),M(C.black,{side:THREE.DoubleSide,metalness:.5,roughness:.32}));shd.position.set(214,184,262);add(shd);
Cy(214,262,204,208,2.2,metalBlk);
const arcBulb=noShadow(S(214,186,262,6,M(0xffffff,{emissive:0xffd9a0,emissiveIntensity:.05})));R.arcBulb=arcBulb.material;
ZN='pend';
// pendant GULLSUDARE 45 cm (ribbed paper globe)
Cy(180,180,226,250,.35,M(C.white));Cy(180,180,224,227,1.8,M(C.white));
const ribT=T(256,256,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);let s7=5;const q=()=>(s7=(s7*16807)%2147483647)/2147483647;for(let i=0;i<500;i++){g.strokeStyle=`rgba(200,190,170,${.08+q()*.12})`;g.lineWidth=.6+q();g.beginPath();const x=q()*w,y=q()*h;g.moveTo(x,y);g.lineTo(x+(q()-.5)*30,y+(q()-.5)*8);g.stroke()}});
const pend=(()=>{const R0=22.5,nr=34,pts=[];const f0=Math.asin(7.5/R0),f1=Math.asin(5/R0);const N=nr*4;for(let i=0;i<=N;i++){const f=f0+(Math.PI-f0-f1)*i/N;const u=(f/Math.PI*nr)%1;const dip=.022*(1-4*(u-.5)*(u-.5));pts.push([R0*Math.sin(f)*(1-dip),-R0*Math.cos(f)*.97])}
 const m=Lathe(180,202,180,pts,M(0xffffff,{map:ribT,emissive:0xffe6c0,emissiveIntensity:.05,roughness:1,side:THREE.DoubleSide}),36);m.castShadow=false;
 Cy(180,180,202+R0*.97*Math.cos(f1)-.4,202+R0*.97*Math.cos(f1)+.4,5.2,M(0xEDEDEA,{metalness:.3}),null,20);return m})();R.pend=pend.material;

ZN='S';
// ---------- dust motes + sun shafts ----------
R.dust=[];const dm=glow(0xfff1d0,.9);for(let i=0;i<70;i++){const d=noShadow(B(-.35,.35,-.35,.35,-.35,.35,dm));d.position.set(125+rnd()*110,40+rnd()*170,180+rnd()*170);d.userData.seed=rnd()*100;R.dust.push(d)}
const shaftT=TI(64,256,(u,v)=>(1-v)*.9*Math.min(1,Math.min(u,1-u)*4));
R.shafts=[];for(let i=0;i<4;i++){const m=noShadow(new THREE.Mesh(new THREE.PlaneGeometry(52,260),glow(0xfff0d0,.05)));m.material.map=shaftT;m.position.set(132+i*32,150-40,300);m.rotation.x=0.68;m.rotation.y=.1*(i-1.5);sc.add(m);R.shafts.push(m)}

ZN='fix';
// ---------- tour de traction DH FitLife Power Tower 10 niveaux (82 x 75 x 210 cm), coin sport à l'entrée (plan 2 choisi par Enzo le 27/11/2026) ----------
// contre le mur nord entre la porte et le bureau (x 102-184, z 2-77) ; on s'entraîne face au sud, barre réglée à 2,10 m max (plafond 2,50 m)
{const g=Grp(143,0,2,0);R.tower=g;const st=M(0x1c1c1e,{metalness:.55,roughness:.38}),foam=M(0x111112,{roughness:1}),rub=M(0x232325,{roughness:.9});
 const V=(x,y,z)=>new THREE.Vector3(x,y,z);
 const tb=(pts,r,m)=>{const cv={getPoint:t=>{const n=pts.length-1,f=Math.min(n-1e-6,t*n),i=Math.floor(f),u=f-i,a=pts[i],b=pts[i+1];return V(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u)}};return add(new THREE.Mesh(new THREE.TubeGeometry(cv,pts.length*8,r,10),m),g)};
 const bend=(a,c,b,r,m)=>add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(V(...a),V(...c),V(...b)),16,r,10),m),g);
 [-1,1].forEach(sd=>{const xr=sd*36,xu=sd*24;
  RB(xr-2.5,xr+2.5,1,6,3,73,1.2,st,g,2);// rail au sol (avant-arrière)
  [[6],[70]].forEach(([z])=>{Cy(xr,z,0,1.6,5.5,rub,null,20,g);RB(xr-3,xr+3,1.6,7,z-3,z+3,.8,foam,g,1)});// pieds ventouses
  RB(xu-2.5,xu+2.5,5,172,16,21,1,st,g,2);// montant carré
  for(let k=0;k<6;k++)Cy(xu,21.2,118+k*9,118.6+k*9,.5,M(0x050505),null,8,g);// trous de réglage (devant)
  tb([[xr,6,30],[xu+sd*1,62,19]],1.6,st);tb([[xr,6,62],[xu,46,21]],1.6,st);// jambes de force
  bend([xu,170,18.5],[xu,192,18],[xu,196,30],2.2,st);// coude du haut vers l'avant
  tb([[xu,196,30],[sd*39,203,38]],1.9,st);// poignée inclinée
  tb([[sd*31,201.5,35],[sd*41,204.5,39.5]],2.3,foam);
  // barres de dips
  RB(xu-3,xu+3,108,118,14,23,1,st,g,1);tb([[xu,114,23],[xu+sd*4,114,52]],1.7,st);tb([[xu+sd*1.6,114,34],[xu+sd*4.4,114,54]],2.4,foam);
  tb([[xu,98,21],[xu+sd*1,112,34]],1.3,st)});
 tb([[-27,196,30],[27,196,30]],1.6,st);// barre de traction
 RB(-24,24,128,140,9,15,3,foam,g,2);RB(-21,21,129,139,15,16,1,st,g,1);// dossier
 RB(-24,24,18,24,16.5,20.5,1,st,g,1);RB(-14,14,19.2,22.8,20.4,20.6,.2,M(0x9a9a9a,{metalness:.6}),g,1);// traverse basse + plaque
 [-1,1].forEach(sd=>{tb([[sd*36,12,50],[sd*46,12,50]],1.6,st);tb([[sd*39,12,50],[sd*46,12,50]],2.2,foam)})}// poignées de pompes
// ---------- plan 5 (choisi par Enzo le 30/11/2026) : coin sport dans le coin sud-est, armoire, Kallax 2x4 ----------
// Tout ce bloc est construit directement aux coordonnées finales de la pièce (zone 'p5' : ni déplacé, ni caché par le masquage de la version C).
ZN='p5';
const HC=(ax,x,y,z,r,len,c,seg,p)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,len,seg||24),mat(c));m.position.set(x,y,z);if(ax==='x')m.rotation.z=Math.PI/2;else m.rotation.x=Math.PI/2;return add(m,p)};
const sportSt=M(0x1b1b1d,{metalness:.55,roughness:.38}),sportRub=M(0x141414,{roughness:.95});
// Armoire IKEA RAKKESTAD 3 portes brun-noir (117 x 55 x 176 cm) contre le mur ouest (x 0-55, z 110-227), portes vers l'est
{const ar=bnV,X1=55,Z0=110,Z1=227,H=176;
 RB(0,X1-2,4,H,Z0,Z1,.6,ar,null,2);B(2,X1-4,0,4,Z0+2,Z1-2,M(0x1a1614,{roughness:.9}));// caisson + socle en retrait
 const dw=(Z1-Z0-1.2)/3;for(let i=0;i<3;i++){const z0=Z0+.3+i*(dw+.3),z1=z0+dw;RB(X1-2.2,X1,4.4,H-.6,z0,z1,.5,ar,null,2);
  const kz=i==0?z1-4:i==1?z0+4:z0+4;const k=HC('x',X1+.9,96,kz,1.4,1.8,metalBlk,16)}
 B(X1-.3,X1+.05,4.6,H-1,Z0+dw+.35,Z0+dw+.55,M(0x0b0908,{roughness:1}));B(X1-.3,X1+.05,4.6,H-1,Z0+2*dw+.65,Z0+2*dw+.85,M(0x0b0908,{roughness:1}))}
// Kallax 2x4 brun noir couché (147 x 77 x 39 cm) contre le mur est (x 321-360, z 215-362) : vinyles côté nord, affaires de sport côté sud
{const X0=321,X1=360,Z0=215,Z1=362,o=3.2,t=1.6,kx=bnV;
 RB(X0,X1,0,o,Z0,Z1,.6,kx);RB(X0,X1,77-o,77,Z0,Z1,.6,kx);RB(X0,X1,0,77,Z0,Z0+o,.6,kx);RB(X0,X1,0,77,Z1-o,Z1,.6,kx);B(X1-.6,X1,o,77-o,Z0+o,Z1-o,M(0x231e1b));
 B(X0+.5,X1,38.5-t/2,38.5+t/2,Z0+o,Z1-o,kx);const cw=(Z1-Z0-2*o-3*t)/4,cz=k=>Z0+o+k*(cw+t);for(let k=1;k<4;k++)B(X0+.5,X1,o,77-o,cz(k)-t,cz(k),kx);
 const yT=38.5+t/2,yB=o;
 // vinyles dans les 4 cases côté nord
 const vc=[0x161515,C.olive,0xEDE5D3,0xB5562E,C.jaune,0x3b3d40,0x7a5a8a,0xd6d0c4,0x2d4a6b,0x8a1d1d];let q=0;
 [[yB,0],[yB,1],[yT,0],[yT,1]].forEach(([y0,k],ci)=>{let z=cz(k)+.6;const n=ci==3?16:24;for(let i=0;i<n&&z<cz(k)+cw-1.2;i++){const s=RB(X0+4,X0+35.5,y0+.3,y0+31.8,z,z+.9,.25,M(vc[(q++*7)%10],{roughness:.7}),null,1);if(ci==3&&i>11)s.rotation.x=.25;z+=1.25}});
 // case 3 en haut : nourriture (whey, flocons d'avoine, beurre de cacahuète)
 {const c0=cz(2),lab=T(256,128,(g,w,h)=>{g.fillStyle='#161515';g.fillRect(0,0,w,h);g.fillStyle='#6E7547';g.fillRect(0,h*.58,w,h*.22);g.fillStyle='#EDE5D3';g.font='bold 40px sans-serif';g.textAlign='center';g.fillText('WHEY',w/2,h*.45);g.fillStyle='#D8A42C';g.font='bold 18px sans-serif';g.fillText('1 kg · chocolat',w/2,h*.74)},3,1);
  Lathe(343,yT,c0+10,[[0,0],[7.2,0],[7.5,.6],[7.5,17.5],[7.1,18],[0,18]],M(0xffffff,{map:lab,roughness:.45}),28);Lathe(343,yT+18,c0+10,[[0,0],[7.6,0],[7.6,2.6],[7.2,3],[0,3]],M(0x161515,{roughness:.4}),28);
  const oat=T(128,256,(g,w,h)=>{g.fillStyle='#E8D9B5';g.fillRect(0,0,w,h);g.fillStyle='#B5562E';g.fillRect(0,h*.08,w,h*.16);g.fillStyle='#c9b48a';for(let i=0;i<40;i++){const a=i*2.4,r=4+i*1.3;g.beginPath();g.ellipse(w/2+Math.cos(a)*r*.8,h*.6+Math.sin(a)*r*.6,5,3,a,0,7);g.fill()}});
  RB(325,332,yT,yT+25,c0+19,c0+32,.4,M(0xffffff,{map:oat,roughness:.8}),null,1);
  Lathe(351,yT,c0+26,[[0,0],[4.4,0],[4.6,.5],[4.6,9],[4.2,9.4],[0,9.4]],M(0x8a5a2b,{transparent:true,opacity:.92,roughness:.2}),20);Lathe(351,yT+9.4,c0+26,[[0,0],[4.6,0],[4.6,2],[0,2]],M(C.jaune,{roughness:.5}),20)}
 // boîtes DRÖNA noires : collations (case 4 en haut), élastiques + serviette (case 4 en bas)
 const drona=(y0,z0)=>{RB(X0+1.5,X1-.5,y0,y0+33,z0,z0+33,1.2,M(0x1c1b1a,{roughness:.95}),null,2);RB(X0+1.2,X0+1.6,y0+24,y0+28,z0+12,z0+21,.8,M(0x080808,{roughness:1}),null,1)};
 drona(yT+.2,cz(3)+.5);drona(yB+.2,cz(3)+.5);
 [[0xB5562E,4],[0x161515,9],[0x6E3F8A,14],[0x3F7A3A,19]].forEach(([c,dz],i)=>{const m=M(c,{roughness:.8}),z=cz(3)+dz;RB(X0+.6,X0+1.8,yB+18-i*2.2,yB+34.6,z,z+3.2,.5,m,null,1);RB(X0+1.6,X0+10,yB+33.4,yB+34.8,z,z+3.2,.5,m,null,1)});
 // case 3 en bas : disques en plus (le lourd en bas), barre de liaison, poignée kettlebell
 {const c0=cz(2)+cw/2,disc=M(0x151515,{roughness:.55});for(let k=0;k<4;k++){const r=k<2?10.6:8.6;Cy(341,c0,yB+k*3.1,yB+k*3.1+2.9,r,disc,null,30);Cy(341,c0,yB+k*3.1+2.9,yB+k*3.1+3.05,r*.55,M(0x2a2a2a,{roughness:.4}),null,22)}
  const by=yB+12.6;HC('z',336,by+1.6,c0,1.6,30,M(0xb9babc,{metalness:.9,roughness:.25}),14);
  const V=(x,y,z)=>new THREE.Vector3(x,y,z);add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(V(346,by+4,c0-8),V(346,by+20,c0),V(346,by+4,c0+8)),18,1.5,10),M(0x161616,{roughness:.45})));RB(343,349,by+3.2,by+5.2,c0-9,c0+9,.6,M(0x1e1e1e,{roughness:.5}),null,1)}
 // dessus : enceinte Bluetooth (JBL Go 4 : 9,3 x 7,5 x 4,2 cm), shaker, gourde, serviette roulée (côté sport)
 {const z0=cz(2);RB(334,338.2,77,84.5,z0+3,z0+12.3,1.6,M(0x1a1a1b,{roughness:.95}),null,3);RB(333.7,334.1,78.2,83.3,z0+4,z0+11.3,1.2,M(0x101010,{roughness:1}),null,2);
  Lathe(341,77,z0+24,[[0,0],[4.2,0],[4.6,.8],[4.9,15],[4.9,16.5],[0,16.5]],M(0xd9dde0,{transparent:true,opacity:.55,roughness:.12}),24);Lathe(341,93.5,z0+24,[[0,0],[5,0],[5,3.2],[4.2,4],[1.6,4.4],[1.6,6],[0,6]],M(0x161515,{roughness:.4}),24);
  Cy(350,z0+34,77,100,3.5,M(C.olive,{roughness:.6}),null,22);Cy(350,z0+34,100,103,2.2,M(0x161515,{roughness:.4}),null,16);
  const tz=cz(3)+18;HC('x',340,82.4,tz,5.2,30,M(0xD9CDB4,{roughness:1}),24);[329,351].forEach(x=>HC('x',x,82.4,tz,5.25,1.6,M(C.olive,{roughness:1}),24))}}
// Banc YOLEO replié, debout dans le coin sud-est (x 326-358, z 424-458) : on le déplie dans le coin sport pendant la séance
{const pad=M(0x252321,{roughness:.55,metalness:.05});
 RB(327,358,4,116,426,437,2.4,pad,null,3);B(328,357,6,114,437,438.6,M(0x0c0c0c,{roughness:.9}));// dossier debout
 RB(327,358,4,38,439,448,2.4,pad,null,3);// assise repliée contre le dossier
 RB(340,345,2,112,449,454,.8,sportSt,null,1);RB(339,346,96,104,440,449,.6,sportSt,null,1);// longeron + charnière
 RB(326,359,0,5,446,456,1,sportSt,null,1);[328,357].forEach(x=>RB(x-2.5,x+2.5,0,1.2,446,456,.4,sportRub,null,1));// pied (stabilisateur au sol)
 HC('x',342.5,110,444,1.3,30,chrome,12);[331,354].forEach(x=>HC('x',x,110,444,5.2,10,M(0x161616,{roughness:1}),22));// rouleaux en haut
 B(357.9,358.3,90,108,428,436,M(C.olive,{roughness:.7}))}
// 2 haltères RE:SPORT montés, au sol entre le Kallax et le banc (x 320-360, z 375 et 399)
{const disc=M(0x151515,{roughness:.55}),ring=M(0x2a2a2a,{roughness:.4}),bar=M(0xb9babc,{metalness:.9,roughness:.25});
 [375,399].forEach(z=>{const x=340;HC('x',x,10.6,z,1.5,40,bar,14);HC('x',x,10.6,z,1.9,13,M(0x2b2b2b,{roughness:.8}),14);
  [-1,1].forEach(sd=>{[[8.3,10.6,3.1],[11.6,10.6,3.1],[14.6,8.6,2.4]].forEach(([d,r,t])=>{HC('x',x+sd*d,10.6,z,r,t,disc,30);HC('x',x+sd*(d+t/2+.05),10.6,z,r*.55,.15,ring,24)});
   HC('x',x+sd*17.2,10.6,z,2.6,2.2,M(0x1e1e1e,{roughness:.5}),8)})})}
// ---------- coin chill (demande d'Enzo, 05/12/2026) : devant la fenêtre, entre le monstera et la tour ----------
// Pouf poire BANANAIR velours côtelé vert 105 x 85 cm (x 146-230, z 370-455), plante suspendue en macramé au-dessus
// du monstera, pothos retombant sur l'armoire, guirlande guinguette (10 ampoules) le long de la tringle des rideaux.
{let s3=11;const r3=()=>(s3=(s3*16807)%2147483647)/2147483647;
 // surface fermée paramétrique F(u,v) -> [x,y,z] (u autour, v de bas en haut), normales vers l'extérieur du centre c
 const blob=(F,NU,NV,m,c)=>{const P=[],N=[],U=[];const nr=(u,v)=>{const e=.002,a=F(u+e,v),b=F(u-e,v),d=F(u,Math.min(1,v+e)),f=F(u,Math.max(0,v-e));
   const du=[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dv=[d[0]-f[0],d[1]-f[1],d[2]-f[2]];let n=[du[1]*dv[2]-du[2]*dv[1],du[2]*dv[0]-du[0]*dv[2],du[0]*dv[1]-du[1]*dv[0]];
   if(Math.hypot(...du)<1e-4)return[0,v>.5?1:-1,0];n=n.map(q=>q*sg0);const l=Math.hypot(...n)||1;return n.map(q=>q/l)};
  let sg0=1;{const p=F(.25,.5),n=nr(.25,.5),o=[p[0]-c[0],p[1]-c[1],p[2]-c[2]];if(n[0]*o[0]+n[1]*o[1]+n[2]*o[2]<0)sg0=-1}
  const pt=(i,k)=>{const u=i/NU,v=k/NV;return[F(u,v),nr(u,v),[u*6,v*4]]};
  for(let i=0;i<NU;i++)for(let k=0;k<NV;k++){const a=pt(i,k),b=pt(i+1,k),cc=pt(i+1,k+1),d=pt(i,k+1);
   const f=[a,b,cc,a,cc,d],p0=a[0],p1=b[0],p2=cc[0],e1=[p1[0]-p0[0],p1[1]-p0[1],p1[2]-p0[2]],e2=[p2[0]-p0[0],p2[1]-p0[1],p2[2]-p0[2]];
   const fn=[e1[1]*e2[2]-e1[2]*e2[1],e1[2]*e2[0]-e1[0]*e2[2],e1[0]*e2[1]-e1[1]*e2[0]],sg=fn[0]*a[1][0]+fn[1]*a[1][1]+fn[2]*a[1][2];
   (sg>=0?f:[a,cc,b,a,d,cc]).forEach(q=>{P.push(...q[0]);N.push(...q[1]);U.push(...q[2])})}
  return add(new THREE.Mesh({pos:new Float32Array(P),nor:new Float32Array(N),uv:new Float32Array(U)},m))};
 // velours côtelé vert olive (côtes verticales + reflets doux)
 const corT=T(256,256,(g,w,h)=>{g.fillStyle='#5f6a3c';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=8){const gr=g.createLinearGradient(x,0,x+8,0);gr.addColorStop(0,'rgba(20,26,8,.42)');gr.addColorStop(.45,'rgba(170,180,120,.22)');gr.addColorStop(1,'rgba(20,26,8,.42)');g.fillStyle=gr;g.fillRect(x,0,8,h)}
  for(let i=0;i<900;i++){g.fillStyle=`rgba(${r3()<.5?20:150},${r3()<.5?30:160},${r3()<.5?10:90},.08)`;g.fillRect(r3()*w,r3()*h,1.5,3)}},1,1);
 const corM=M(0xffffff,{map:corT,roughness:.92});
 // pouf poire : 85 cm de large, dossier haut (105 cm) penché vers la fenêtre, assise creusée côté pièce (nord), fond aplati
 {const X=188,Z=412;
  const F=(u,v)=>{const ph=u*Math.PI*2,c=Math.cos(ph),sn=Math.sin(ph),th=Math.PI*(1-v),st=Math.sin(th),ct=Math.cos(th);
   let r=40*st*(1+.1*Math.max(0,-ct))*(1-.36*Math.max(0,ct)),y=ct>0?38+66*ct:38+46*ct;
   if(y<4)y=4*Math.exp((y-4)/4);// fond écrasé au sol
   const front=Math.pow(Math.max(0,-sn),1.4),up=ct<-.15?0:ct>.6?1:(t=>t*t*(3-2*t))((ct+.15)/.75);
   r+=(1.2*Math.sin(ph*7+y*.13)+.8*Math.sin(ph*3-y*.07))*st*(1-.5*Math.max(0,ct));// plis du tissu
   let x=X+r*c,z=Z+r*sn;
   z+=26*front*up*st;y-=30*front*up*Math.max(0,ct)+5*front*up;// creux de l'assise
   z+=8*Math.pow(Math.max(0,ct),1.5);// dossier penché vers la fenêtre
   return[x,Math.max(0,y),z]};
  blob(F,44,26,corM,[X,40,Z+6]);
  RB(X-4,X+4,99,102,Z+12,Z+19,1.2,M(0x4d5631,{roughness:.9}),null,2)}// poignée de transport en haut du dossier
 // plante suspendue : pothos dans un pot en terre cuite, support macramé IKEA MÄVINN accroché au plafond, au-dessus du monstera
 {const hx=106,hz=424,hy=250,potY=163,cordM=M(0xEDE5D3,{roughness:1}),V=(x,y,z)=>new THREE.Vector3(x,y,z);
  Cy(hx,hz,247,250,1.6,M(0xd9dadc,{metalness:.9,roughness:.25}),null,12);Cy(hx,hz,231,234,1.3,cordM,null,12);// crochet + anneau
  Cy(hx,hz,203,207,1.4,cordM,null,10);// gros nœud
  for(let i=0;i<4;i++){const a=i/4*Math.PI*2+.4,c=Math.cos(a),sn=Math.sin(a);
   add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(V(hx,232,hz),V(hx+c*1.2,220,hz+sn*1.2),V(hx+c*.8,206,hz+sn*.8)),8,.32,5),cordM));
   const mid=V(hx+c*5.5,188,hz+sn*5.5),bot=V(hx+c*7.2,potY+8,hz+sn*7.2);
   add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(V(hx+c*.8,203,hz+sn*.8),V(hx+c*3,196,hz+sn*3),mid),8,.32,5),cordM));
   add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(mid,V(hx+c*6.5,180,hz+sn*6.5),bot),8,.32,5),cordM));
   Cy(hx+c*5.5,hz+sn*5.5,186.5,189.5,.8,cordM,null,8);// petits nœuds plats
   const a2=a+Math.PI/4,c2=Math.cos(a2),s2=Math.sin(a2);// filet en losange sous le pot
   add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(bot,V(hx+c2*4,potY-2,hz+s2*4),V(hx,potY-6,hz)),8,.3,5),cordM))}
  Cy(hx,hz,potY-12,potY-6,.9,cordM,null,8);// franges du bas
  for(let i=0;i<7;i++){const a=i/7*6.28;add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(V(hx,potY-9,hz),V(hx+Math.cos(a)*1.6,potY-16,hz+Math.sin(a)*1.6),V(hx+Math.cos(a)*2.4,potY-24-r3()*4,hz+Math.sin(a)*2.4)),6,.22,4),cordM))}
  Lathe(hx,potY,hz,[[0,0],[5,0],[6.6,12],[6,12],[4.6,1],[0,1]],M(0xC56B45,{roughness:.8}),18);Cy(hx,hz,potY+10.6,potY+11.2,6.1,soilM,null,14);
  pothos(hx,potY+11,hz,[[-9,-6,46],[8,-9,58],[3,10,34],[-6,9,40]])}
 // pothos retombant sur l'armoire RAKKESTAD (pot terre cuite au bord avant, côté sud)
 {const px=42,pz=206;Lathe(px,176,pz,[[0,0],[5,0],[6.4,11],[5.8,11],[4.6,1],[0,1]],M(0xC56B45,{roughness:.8}),18);Cy(px,pz,186.2,186.8,5.8,soilM,null,14);
  pothos(px,187,pz,[[17,-6,62],[16,6,44],[14,-14,30],[6,14,52]])}
 // guirlande guinguette : 10 ampoules LED le long de la tringle (x 92-268, z 437), deux arcs
 {const cab=M(0x161515,{roughness:.6}),glass=M(0xf4efe2,{transparent:true,opacity:.38,roughness:.1}),V=(x,y,z)=>new THREE.Vector3(x,y,z),Zg=437;R.G.chillLed=[];
  const sag=x=>{const s=x<180?(x-92)/88:(x-180)/88;return 223-17*4*s*(1-s)};
  [[92,180],[180,268]].forEach(([a,b])=>add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(V(a,223,Zg),V((a+b)/2,189,Zg),V(b,223,Zg)),16,.28,5),cab)));
  [[92,223],[180,223],[268,223]].forEach(([x,y])=>Cy(x,Zg,y-1,y+2.5,.9,cab,null,8));// attaches sur la tringle
  for(let i=0;i<10;i++){const x=101+i*17.6,y=sag(x);Cy(x,Zg,y-4.2,y,.75,cab,null,10);// douille
   const b=S(x,y-7.6,Zg,3.3,glass,1,1.15,1,null,14);b.castShadow=false;
   const f=noShadow(S(x,y-7.6,Zg,1.5,MB(0x000000),1,1.4,1,null,10));R.G.chillLed.push(f)}}}
ZN='fix';
// ---------- lights ----------
const amb=new THREE.HemisphereLight(0xfff6ea,0x9a8068,.6);sc.add(amb);R.amb=amb;
const sun=new THREE.DirectionalLight(0xfff0dc,1);sun.position.set(180+150,180+420,180+500);sun.target.position.set(RX/2,0,RZ/2);sc.add(sun);sc.add(sun.target);R.sun=sun;
sun.castShadow=true;if(sun.shadow&&sun.shadow.camera){sun.shadow.mapSize.set(2048,2048);const sc2=sun.shadow.camera;sc2.left=-330;sc2.right=330;sc2.top=330;sc2.bottom=-330;sc2.near=50;sc2.far=1600;sun.shadow.bias=-.0008}
function PL(name,c,x,y,z,d,dec){const l=new THREE.PointLight(c,0,d||300,dec||1.5);l.position.set(x,y,z);sc.add(l);R.L[name]=l;return l}
ZN='pend';PL('pend',0xffe1b8,180,196,180,520);ZN='lit';PL('arc',0xffd39a,214,176,262,330);PL('ns',0xffd09a,18,76,140,220);ZN='E';PL('fado',0xffd9a8,346,92,307,220);
ZN='bur';PL('desk',0xfff0d8,50,89,16,170);PL('deskLed',0xff8a30,72,110,10,150,1.3);PL('shelf',0xf4f7ff,90,166,12,150,1.2);ZN='lit';PL('bed',0xff8a30,100,6,249,190);PL('head',0xff8a30,6,118,249,200);
ZN='E';PL('tv',0xff8a30,357,147,259,230);PL('tvs',0xffb080,330,147,259,260);
// TV 75 pouces choisie par Enzo le 22/11/2026 (TCL 75C69K, 167 x 96 cm) ; le bouton TV permet encore d'essayer 65 ou 85
R.setTvSize(75);ZN='bur';PL('mon',0x7a6cff,98,113,30,170);PL('pc',0xb040ff,139,26,70,140);ZN='snk';PL('sneak',0xfff0d8,10,150,116,110);ZN='E';PL('spot',0xfff3dc,330,60,330,160);PL('candle',0xff9a40,345,88,233,150,1.6);ZN='lit';PL('candle2',0xff9a40,29,68,157,140,1.6);ZN='S';PL('candle3',0xff9a40,206,102,350,130,1.6);
ZN='p5';PL('chill',0xffb866,180,200,428,240,1.4);// guirlande du coin chill (05/12/2026)
{const sp=(n,d,c)=>{const l=Math.hypot(...d);R.L[n].userData.spot=[d[0]/l,d[1]/l,d[2]/l,c]};sp('arc',[0,-1,0],.15);sp('desk',[-23,-24,16],.45);sp('spot',[.15,1,.2],.55);sp('sneak',[0,-1,0],.1)}
['arc','fado','ns','spot'].forEach(n=>R.L[n].userData.sh=1);R.L.ns.userData.shO=[0,9,0];
// déplacement final de chaque zone (pièce 3,60 x 4,60)
sc.children.forEach(o=>{const d=ZOFF[(o.userData||{})._z];if(d&&(d[0]||d[1])){o.position.x+=d[0];o.position.z+=d[1]}});
// portant GRÅFJÄLLET tourné d'un quart de tour contre le mur ouest, entre la porte et les sneakers (x 2-38, z 99-189), face à l'est
{const PG=new THREE.Group();PG.position.set(20,0,144);PG.rotation.y=Math.PI/2;sc.children.filter(o=>(o.userData||{})._z==='port').forEach(o=>{sc.remove(o);o.position.x-=213;o.position.z-=20;PG.add(o)});ZN='fix';sc.add(PG);R.portant=PG}
if(R.setTvSize)R.setTvSize(R.tvSize);
// ---------- version C (29/11/2026) : les articles « RETIRÉ » de la liste d'achat disparaissent de la chambre ----------
// Un objet est caché si le centre de sa boîte (repère de la pièce) tombe dans une zone de catalog.js dont l'article principal est retiré.
// Ses lumières sont éteintes pour de bon. Pour remettre un article : repasse-le en E/I/B dans la liste et relance tools/build.py.
{const W=typeof window!=='undefined'?window:{};const IT=W.ITEMS||[],CAT=W.CATALOG||[],CAT0=W.CATALOG0||CAT;
 const rm=new Set(IT.filter(d=>d[5]==='L'&&/^RETIRÉ/.test(d[9]||'')).map(d=>d[0]));R.removed=rm;
 if(rm.size){// zones en plus (objets qui débordent un peu des boîtes de catalog.js) ; 'c' = seul le centre compte (tube du lampadaire arc)
  const EXTRA={lattes2:[[2,6,25,205,235,465]],nowplaying:[[349,366,84,123,219,259]],tv:[[357,361,74,107,357,361]],casque:[[348,360,48,62,28,52]],
   bougies:[[20,40,55,80,245,268],[334,357,74,95,320,345],[190,225,85,115,445,470]],flottantes:[[105,255,84,97,450,486]],
   arc:[[285,315,0,15,423,453],[240,275,90,160,380,420,'c']],pothos:[[128,163,68,114,452,474],[212,236,120,216,0,36],[322,346,110,196,0,40]]};
  const boxes=CAT0.filter(c=>rm.has(c[1][0])).map(c=>c[0]);for(const id in EXTRA)if(rm.has(id))boxes.push(...EXTRA[id]);
  const mul=(a,b)=>{const o=new Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s}return o};
  const cmp=o=>{const{x,y,z}=o.rotation,cx=Math.cos(x),sx=Math.sin(x),cy=Math.cos(y),sy=Math.sin(y),cz=Math.cos(z),sz=Math.sin(z),s=o.scale,p=o.position;
   const m=[cy*cz,cx*sz+sx*sy*cz,sx*sz-cx*sy*cz,0,-cy*sz,cx*cz-sx*sy*sz,sx*cz+cx*sy*sz,0,sy,-sx*cy,cx*cy,0];
   return[m[0]*s.x,m[1]*s.x,m[2]*s.x,0,m[4]*s.y,m[5]*s.y,m[6]*s.y,0,m[8]*s.z,m[9]*s.z,m[10]*s.z,0,p.x,p.y,p.z,1]};
  let nh=0;(function walk(o,pm){if((o.userData||{})._z==='p5')return;const m=pm?mul(pm,cmp(o)):cmp(o);
   if(o.isMesh&&o.geometry&&o.geometry.pos){const P=o.geometry.pos;let a=[1e9,1e9,1e9],b=[-1e9,-1e9,-1e9];
    for(let i=0;i<P.length;i+=3){const X=P[i],Y=P[i+1],Z=P[i+2];const w=[m[0]*X+m[4]*Y+m[8]*Z+m[12],m[1]*X+m[5]*Y+m[9]*Z+m[13],m[2]*X+m[6]*Y+m[10]*Z+m[14]];for(let k=0;k<3;k++){if(w[k]<a[k])a[k]=w[k];if(w[k]>b[k])b[k]=w[k]}}
    const c=[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2];
    const T=15,inB=B=>c[0]>=B[0]&&c[0]<=B[1]&&c[1]>=B[2]&&c[1]<=B[3]&&c[2]>=B[4]&&c[2]<=B[5]&&(B[6]==='c'||a[0]>=B[0]-T&&b[0]<=B[1]+T&&a[1]>=B[2]-T&&b[1]<=B[3]+T&&a[2]>=B[4]-T&&b[2]<=B[5]+T);
    if(boxes.some(inB)){o.visible=false;o.userData.removed=true;nh++}else if(W.__DBG&&boxes.some(B=>c[0]>=B[0]-25&&c[0]<=B[1]+25&&c[1]>=B[2]-25&&c[1]<=B[3]+25&&c[2]>=B[4]-25&&c[2]<=B[5]+25))W.__DBG.push([c.map(Math.round),a.map(Math.round),b.map(Math.round)])}
   o.children.forEach(ch=>walk(ch,m))})(sc,null);
  const LOFF={commode:['fado'],tv:['tv','tvs'],bougies:['candle','candle2','candle3'],led:['bed'],lightbar:[]};
  for(const id in LOFF)if(rm.has(id))LOFF[id].forEach(n=>{const l=R.L[n];if(l)Object.defineProperty(l,'intensity',{get:()=>0,set:()=>{},configurable:true})});
  // sans le lampadaire arc, la suspension reprend une partie de sa lumière (même ambiance, moins de coins sombres)
  if(rm.has('arc')&&R.L.pend){let pv=R.L.pend.intensity,av=0;const P=R.L.pend;
   Object.defineProperty(R.L.arc,'intensity',{get:()=>0,set:v=>{av=v},configurable:true});
   Object.defineProperty(P,'intensity',{get:()=>pv+.6*av,set:v=>{pv=v},configurable:true})
   if(R.pend&&R.arcBulb){let pe=R.pend.emissiveIntensity,ae=0;Object.defineProperty(R.arcBulb,'emissiveIntensity',{get:()=>0,set:v=>{ae=v},configurable:true});
    Object.defineProperty(R.pend,'emissiveIntensity',{get:()=>pe+.6*ae,set:v=>{pe=v},configurable:true})}}
  if(rm.has('led')&&R.G.bedLed)[].concat(R.G.bedLed).forEach(g=>{g.visible=false;g.userData.removed=true});
  if(rm.has('tv')&&R.G.tvLed)[].concat(R.G.tvLed).forEach(g=>{g.visible=false;g.userData.removed=true});
  if(rm.has('tv')&&R.ambiPads)Object.values(R.ambiPads).forEach(p=>{p.visible=false;p.userData.removed=true});
  if(W.CATALOG)W.CATALOG=CAT.filter(c=>!rm.has(c[1][0])).map(c=>[c[0],c[1].filter(i=>!rm.has(i))]);
  R.hiddenCount=nh}}
// ---------- plan 5 (choisi par Enzo le 30/11/2026, armoire et bureau échangés) ----------
// Les zones construites pour l'ancien plan sont déplacées d'un bloc (rotation autour de Y puis translation, en cm) :
// lit dans le coin nord-est tête au nord, chevet à sa gauche, tapis berbère au pied du lit côté porte, bureau contre le mur ouest
// face au mur (près de la fenêtre), mur à sneakers entre l'armoire et le bureau, tour de traction contre le mur sud face au nord,
// sansevière près de la porte, monstera à côté du bureau. Commode, portant et ancien Kallax 77x77 disparaissent.
// (Passe APRÈS le masquage de la version C, qui utilise CATALOG0 = boîtes de l'ancien plan.)
{const mul=(a,b)=>{const o=new Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s}return o};
 const cmp=o=>{const{x,y,z}=o.rotation,cx=Math.cos(x),sx=Math.sin(x),cy=Math.cos(y),sy=Math.sin(y),cz=Math.cos(z),sz=Math.sin(z),s=o.scale,p=o.position;
  const m=[cy*cz,cx*sz+sx*sy*cz,sx*sz-cx*sy*cz,0,-cy*sz,cx*cz-sx*sy*sz,sx*cz+cx*sy*sz,0,sy,-sx*cy,cx*cy,0];
  return[m[0]*s.x,m[1]*s.x,m[2]*s.x,0,m[4]*s.y,m[5]*s.y,m[6]*s.y,0,m[8]*s.z,m[9]*s.z,m[10]*s.z,0,p.x,p.y,p.z,1]};
 const wb=o0=>{let a=[1e9,1e9,1e9],b=[-1e9,-1e9,-1e9],n=0;(function walk(o,pm){const m=pm?mul(pm,cmp(o)):cmp(o);if(o.isMesh&&o.geometry&&o.geometry.pos){const P=o.geometry.pos;n++;
   for(let i=0;i<P.length;i+=3){const X=P[i],Y=P[i+1],Z=P[i+2];const w=[m[0]*X+m[4]*Y+m[8]*Z+m[12],m[1]*X+m[5]*Y+m[9]*Z+m[13],m[2]*X+m[6]*Y+m[10]*Z+m[14]];for(let k=0;k<3;k++){if(w[k]<a[k])a[k]=w[k];if(w[k]>b[k])b[k]=w[k]}}}
   (o.children||[]).forEach(ch=>walk(ch,m))})(o0,null);return n?[a,b,[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2]]:null};
 const isL=o=>!o.isMesh&&o.intensity!==undefined;
 const kids=sc.children.filter(o=>!isL(o)).map(o=>({o,z:(o.userData||{})._z,b:wb(o)})).filter(k=>k.b);const used=new Set();
 const pick=(zs,f)=>kids.filter(k=>!used.has(k.o)&&zs.includes(k.z)&&f(k.b[2],k.b)).map(k=>{used.add(k.o);return k.o});
 const hideAll=o=>{if(o.isMesh){o.visible=false;o.userData.removed=true}(o.children||[]).forEach(hideAll)};
 const move=(objs,th,tx,tz)=>{if(!objs.length)return;const G=new THREE.Group();G.position.set(tx,0,tz);G.rotation.y=th;objs.forEach(o=>{sc.remove(o);G.add(o)});ZN='fix';sc.add(G);return G};
 const lmove=(n,th,tx,tz)=>{const l=R.L[n];if(!l)return;const p=l.position,c=Math.cos(th),s=Math.sin(th),x=p.x*c+p.z*s,z=-p.x*s+p.z*c;p.x=x+tx;p.z=z+tz;const d=l.userData.spot;if(d){const dx=d[0]*c+d[2]*s,dz=-d[0]*s+d[2]*c;d[0]=dx;d[2]=dz}};
 const H=Math.PI/2;
 // à retirer : commode et sa déco, ancien Kallax 77x77 (les cadres au-dessus restent), portant
 pick(['E'],c=>c[0]>=318&&c[2]>195&&c[2]<425&&c[1]<106).forEach(hideAll);if(R.portant){hideAll(R.portant);used.add(R.portant)}
 if(R.L.fado)Object.defineProperty(R.L.fado,'intensity',{get:()=>0,set:()=>{},configurable:true});
 // chevet (+ lampe, Echo, multiprise) : à gauche de la tête du lit, contre le mur nord
 pick(['lit'],c=>c[0]<42&&c[2]>185&&c[2]<275&&c[1]<110).forEach(hideAll);// plan 6 : plus de chevet (canapé-lit)
 // tapis berbère : au pied du lit côté porte (x 84-204, z 45-215)
 move(pick(['lit'],c=>c[1]<2.5&&c[0]>190&&c[0]<330&&c[2]>250&&c[2]<440),H,-188,635);// plan 6 : tapis berbère devant le canapé, tourné (x 70-240, z 315-435)
 // lit : coin nord-est, tête contre le mur nord (x 204-360, z 0-199)
 pick(['lit'],()=>true).forEach(hideAll);// plan 6 : le lit MALM est remplacé par le canapé-lit
 ['bed','head','ns','candle2'].forEach(n=>{const l=R.L[n];if(l)Object.defineProperty(l,'intensity',{get:()=>0,set:()=>{},configurable:true})});
 // bureau, chaise, panier, poubelle : contre le mur ouest (x 0-80, z 295-455), écran contre le mur
 pick(['bur','pb'],c=>c[0]>330&&c[0]<342&&c[2]>58&&c[2]<70&&c[1]>74).forEach(hideAll);// plan 6 : plus de plantes (ZZ du bureau)
 // setup du bureau (05/12/2026) : « ps5 » (de base) ou « pc » (setup PC 2028 façon photo d'Enzo), choisi par le bouton Setup (localStorage setup2, la page se recharge)
 R.setup=(()=>{try{return (typeof localStorage!=='undefined'&&localStorage.getItem('setup2'))||'ps5'}catch(e){return 'ps5'}})();
 const ps5M=pick(['bur'],c=>c[0]>194&&c[0]<226&&c[2]<40&&c[1]>70&&c[1]<125);move(ps5M,0,10,0);// la PS5 (cachée en setup PC)
 const deskHiR=move(pick(['bur','pb'],c=>c[1]>165&&c[0]>280),0,10,0);// étagère de droite (remontée de 30 cm en setup PC, au-dessus du 2e écran)
 const deskHi=pick(['bur','pb'],c=>c[1]>165);move(deskHi,0,10,0);// 2 petites étagères + déco au-dessus des écrans (remplacées en setup PC)
 pick(['bur'],c=>c[0]>230&&c[0]<241&&c[2]>11&&c[2]<23&&c[1]>76&&c[1]<95).forEach(hideAll);// petite plante du bureau (plus de plantes)
 const deskLat=pick(['bur'],c=>c[2]<3&&c[0]>226&&c[0]<290&&c[1]>120&&c[1]<145);move(deskLat,0,10,0);// pan de lattes derrière l'écran (remplacé par les panneaux 3D en setup PC)
 move(pick(['bur','pb'],()=>true),0,10,0);['desk','deskLed','shelf','mon','pc'].forEach(n=>lmove(n,0,10,0));// plan 6 : bureau dans l'angle nord-est (x 200-360, z 0-80), face au mur (05/12/2026)
 // mur à sneakers : entre l'armoire et le bureau (z 230-291)
 pick(['snk'],()=>true).forEach(hideAll);if(R.L.sneak)Object.defineProperty(R.L.sneak,'intensity',{get:()=>0,set:()=>{},configurable:true});[].concat(R.G.sneak||[]).forEach(hideAll);// plan 6 (05/12/2026) : plus d'étagères à sneakers
 // sansevière + son spot : près de la porte (coin nord-ouest, x 92-114, z 9-31)
 pick(['E'],c=>c[0]>315&&c[2]>=425).forEach(hideAll);// plan 6 : sansevière et son spot retirés (plus de plantes)
 if(R.L.spot)Object.defineProperty(R.L.spot,'intensity',{get:()=>0,set:()=>{},configurable:true});
 // monstera + son spot : à côté du bureau, devant la fenêtre à gauche (x 82-138, z 408-460)
 R.monst=move(pick(['S'],(c,b)=>c[0]>190&&c[0]<265&&c[2]>395&&b[1][1]-b[0][1]<150&&b[1][0]-b[0][0]<90),0,-116,0);
 // cadres au-dessus du Kallax : recentrés sur le nouveau Kallax 2x4
 move(pick(['E'],c=>c[0]>354&&c[1]>105&&c[2]>195&&c[2]<280),0,0,134);// plan 6 : cadres centrés au-dessus du canapé
 // tour de traction : contre le mur sud à droite de la fenêtre (x 240-322, z 383-458), face au nord
 if(R.tower){hideAll(R.tower);used.add(R.tower)}// plan 6 : tour remplacée par une barre de traction murale
 // ---------- plan 6 (choisi par Enzo le 05/12/2026) : canapé-lit, coin TV, bureau en haut, barre murale ----------
 // pouf du coin chill retiré ; affaires posées sur le Kallax retirées (la TV va dessus)
 pick(['p5'],c=>c[0]>140&&c[0]<236&&c[2]>365&&c[1]<110).forEach(hideAll);
 pick(['p5'],(c,b)=>c[0]>=318&&c[2]>213&&c[2]<364&&b[0][1]>=76.5).forEach(hideAll);
 // le Kallax 2x4 est remplacé par le banc TV BESTÅ 180 cm (05/12/2026, construit plus bas)
 pick(['p5'],c=>c[0]>=318&&c[2]>213&&c[2]<364).forEach(hideAll);
 // haltères au sol (z 160 et 184) et banc replié debout (z 200-234) contre le mur est
 move(pick(['p5'],c=>c[0]>=318&&c[2]>=364&&c[2]<420),0,0,-215);
 move(pick(['p5'],c=>c[0]>=318&&c[2]>=420),0,0,-224);
 ZN='p6';
 const V6=(x,y,z)=>new THREE.Vector3(x,y,z),tb=(pts,r,m)=>{const cv={getPoint:t=>{const n=pts.length-1,f=Math.min(n-1e-6,t*n),i=Math.floor(f),u=f-i,a=pts[i],b=pts[i+1];return V6(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u)}};return add(new THREE.Mesh(new THREE.TubeGeometry(cv,8*(pts.length-1),r,10),m))};
 // lit coffre TINO noir 140 x 190 (simili cuir, 207 x 148 cm, tête de lit matelassée ≈ 103 cm, pieds chromés 5 cm, coffre 28 cm) — « je veux tout noir » (05/12/2026)
 // tête contre le mur est (x 153-360, z 292-440), pied vers la TV ; matelas VALEVÅG 24 cm ; drap-housse, housse de couette et oreillers noirs ; plaid crème au pied (contraste)
 {const X0=153,X1=360,Z0=292,Z1=440;
  const pu=M(0x121212,{roughness:.42,metalness:.05}),chr=M(0xc9ccd0,{roughness:.2,metalness:.9}),mat=M(0x1e1e20,{roughness:1}),
   duv=M(0x161617,{roughness:1}),sht=M(0x202022,{roughness:1}),pil=M(0x1d1d1f,{roughness:1}),sew=M(0x050505,{roughness:.6});
  [[X0+8,Z0+8],[X0+8,Z1-8],[X1-16,Z0+8],[X1-16,Z1-8],[X0+100,Z0+8],[X0+100,Z1-8]].forEach(([x,z])=>RB(x-5.7,x+5.7,0,5,z-5.7,z+5.7,1,chr,null,1));// pieds chromés
  RB(X0,X1-8,5,33,Z0,Z1,2,pu,null,2);// cadre coffre simili cuir noir
  RB(X1-8,X1,0,108,Z0,Z1,3,pu,null,3);[0,1,2,3,4,5].forEach(i=>{const z=Z0+12+i*24.8;B(X1-8.2,X1-7.9,40,104,z-.4,z+.4,sew)});// tête de lit matelassée (coutures)
  RB(X0+4,X1-10,31,55,Z0+4,Z1-4,4,mat,null,3);// matelas VALEVÅG 24 cm (sous son drap-housse noir)
  RB(X0+2,X1-64,51,59,Z0+1,Z1-1,4,duv,null,3);RB(X0+1,X0+4,38,57,Z0+1,Z1-1,2,duv,null,1);// couette dans sa housse noire (retombe au pied)
  RB(X1-68,X1-58,53,60,Z0+2,Z1-2,3,sht,null,2);// revers
  [[Z0+38],[Z1-38]].forEach(([z])=>RB(X1-50,X1-14,55,69,z-31,z+31,6,pil,null,3));// 2 oreillers dans des taies noires
  R.bed6=[X0,X1,Z0,Z1]}
 // coin cinéma (05/12/2026) : TV TCL 75C6K Pro (75", 167 x 96 cm) sur le Kallax, écran vers l'est (canapé à 2,4 m).
 // On reprend le groupe R.tvGrp (écran, Ambilight Govee, lumières tv/tvs) : tourné d'un demi-tour, posé sur ses pieds, sans support mural.
 {const tg=R.tvGrp,k=75/65,gx=14.6,gy=50,gz=368,blk=M(0x111214,{roughness:.35,metalness:.4});
  tg.scale.set(1,k,k);tg.position.set(gx,gy,gz);tg.rotation.y=Math.PI;R.tvSize=75;R.setTvSize=()=>{};
  tg.children.slice(0,2).forEach(o=>{o.visible=false;o.userData.removed=true});// support mural Meliconi
  const lz=W=>(gz-W)/k,P=R.ambiPads;// halos Ambilight plaqués au mur (x 0,6), coupés par l'armoire et le coin de la fenêtre
  [P.l,P.r,P.t,P.b,...R.G.tvLed].forEach(o=>o.position.x=gx-2.5);
  P.r.position.z=lz(268);P.r.scale.x=.4;P.l.position.z=lz(452);P.l.scale.x=.15;
  P.t.position.z=lz(366);P.t.scale.x=.8;P.b.position.y=(48-gy)/k;P.b.scale.y=.4;R.G.tvLed[0].scale.x=.75;
  if(R.L.tv)R.L.tv.position.set(5,98,gz);if(R.L.tvs)R.L.tvs.position.set(45,98,gz);
  [-62,62].forEach(dz=>{RB(7,31,39,41,gz+dz-2.5,gz+dz+2.5,.8,blk,null,1);RB(15,17.5,39,gy+4,gz+dz-1.5,gz+dz+1.5,.5,blk,null,1)});// pieds
  // Ambilight Govee retiré (économie choisie par Enzo le 06/12/2026) : plus de caméra ni de halos Ambilight
  [P.l,P.r,P.t,P.b].forEach(o=>o&&hideAll(o));
  // barre de son Sony Bravia Theatre Bar 6 (95 x 6,5 x 11,5 cm) devant la TV, caisson (19 x 39 x 40 cm) au sol côté fenêtre
  const fab=M(0x1b1b1c,{roughness:.92}),gr=M(0x0d0d0e,{roughness:1});
  RB(27,38.5,39,45.5,gz-47.5,gz+47.5,2.2,fab,null,2);B(38.5,38.7,40.2,44.4,gz-45,gz+45,gr);B(30,36,45.5,45.6,gz-3,gz+3,M(0x3a3a3c,{roughness:.4}));
  RB(45,85,0,38.7,418,437,2,fab,null,2);B(85,85.2,5,34,421,434,gr);
  // banc TV IKEA BESTÅ 180 x 42 x 39 cm brun noir, façades Hammarsmed anthracite (x 0-42, z 278-458) : 3 cases de 60 cm, 2 tiroirs + 1 porte
  {const bn=M(0x2a2420,{roughness:.6}),fa=M(0x3a3b3d,{roughness:.75}),hd=M(0x151515,{roughness:.4,metalness:.5});
   RB(0,40,2.5,39,278,458,.6,bn,null,2);[288,448].forEach(z=>[6,34].forEach(x=>B(x-1.5,x+1.5,0,2.5,z-1.5,z+1.5,hd)));
   [[278.4,337.6],[338.4,397.6],[398.4,457.6]].forEach(([a,b],i)=>{RB(40,42,3,38.6,a,b,.5,fa,null,1);B(42,42.4,33,35,a+12,b-12,hd);
    if(i>0)B(40,42.2,20.6,21,a,b,bn)})}
  const C=window.CATALOG;if(C){const e=C.find(c=>c[1][0]==='tv');if(e)e[0]=[7,40,39,151,283,453]}}
 // mur de tasseaux noyer sur feutrine noire (05/12/2026) : 4 panneaux 240 x 60 x 2,1 cm (3 entiers + 1 recoupé) sur tout le mur ouest
 // entre l'armoire et le coin de la fenêtre (z 227,5-460) ; derrière le meuble TV on ne dessine que la partie au-dessus (le meuble est avancé de 2 cm)
 {const woodT=T(64,512,(g,w,h)=>{g.fillStyle='#4a3324';g.fillRect(0,0,w,h);for(let i=0;i<90;i++){const x=Math.random()*w;g.strokeStyle=Math.random()<.5?'rgba(30,18,10,.35)':'rgba(120,85,55,.25)';g.lineWidth=.6+Math.random()*1.6;g.beginPath();g.moveTo(x,0);g.bezierCurveTo(x+(Math.random()-.5)*6,h*.33,x+(Math.random()-.5)*6,h*.66,x+(Math.random()-.5)*4,h);g.stroke()}},1,1);
  const wood=M(0xffffff,{map:woodT,roughness:.55}),felt=M(0x141312,{roughness:1});
  B(0,.9,39.2,240,227.5,460,felt);B(0,.9,0,39.2,227.5,277.5,felt);
  for(let z=228;z+1.8<=460;z+=2.86){const lo=(z>276&&z<458.5)?39.2:0;B(.9,2.1,lo,240,z,z+1.8,wood)}}
 // ruban LED Tapo L920-5 sous le lit (cadre) (05/12/2026) : la ligne lumineuse sous le socle + le halo au sol ; couleur = s.G.bedLed des ambiances
 {[].concat(R.G.bedLed||[]).forEach(hideAll);
  const gb=noShadow(P(230,175,glow(0x000000,1),255,.6,366,0,-Math.PI/2));gb.material.map=softT;R.G.bedLed=[gb];
  strip(154,155,4,4.8,297,435,'bedLed');strip(156,350,4,4.8,293,294,'bedLed');strip(156,350,4,4.8,438,439,'bedLed')}
 // Echo Show 5 (3e gén.) remis sur le chevet MALM (05/12/2026), contre le mur est, écran tourné vers l'oreiller : réveil + boutons des ambiances
 if(R.echoScreen){const g=R.echoScreen.parent;if(g.parent)g.parent.remove(g);sc.add(g);g.position.set(351,55,281);g.rotation.x=0;g.rotation.y=-1.13;g.rotation.z=0;
  hideAll(g)}
 (R.curtains||[]).forEach(hideAll);// rideaux et tringle retirés (économie choisie par Enzo le 06/12/2026)
 // Echo Show 5 retiré (économie choisie par Enzo le 06/12/2026) : les lumières se pilotent avec le téléphone
 // barre de traction murale pliable DOMYOS 57 cm sur le mur nord, entre la porte et le bureau (x 106-171), barre à 2,15 m, à 58 cm du mur
 {const st=sportSt,foam=M(0x141414,{roughness:.95});
  [113,164].forEach(x=>{RB(x-4,x+4,180,232,0,3,.8,st,null,1);tb([[x,226,2],[x,216,42],[x,215,58]],1.8,st);tb([[x,186,2],[x,206,30]],1.4,st)});
  tb([[106,215,58],[171,215,58]],1.6,st);tb([[110,215,58],[122,215,58]],2.2,foam);tb([[155,215,58],[167,215,58]],2.2,foam)}
 // ---------- déco du plan 6, palette beige et noir (05/12/2026) ----------
 // plaid crème plié sur le canapé, coussins beige / noir / crème ; table de chevet MALM 2 tiroirs brun noir à la tête du lit (côté nord, contre le mur est)
 // avec la lampe champignon blanche ; panier BRANÄS (couette + oreiller la journée) juste à côté, pour tout ranger en 1 minute le matin
 {const crm=M(0xEDE5D3,{roughness:1}),blk=M(0x1c1a19,{roughness:.95}),bei=M(0xC9B79A,{roughness:.95});
  RB(166,210,59,62,294,438,1.5,crm,null,2);RB(154,157.5,37,62,300,430,1.5,crm,null,2);// plaid crème en travers au pied du lit + pan qui retombe
  [[330,blk,-.35],[366,bei,-.3],[402,blk,-.35]].forEach(([z,m,r])=>{const c=RB(-6,6,-20,20,-21,21,6,m,null,3);c.position.set(327,76,z);c.rotation.z=r});// coussins devant les oreillers
  // MALM 2 tiroirs brun noir (40 x 48 x 55) : x 312-360, z 250-290, tiroirs vers l'ouest
  const bnm=bnV;RB(312,360,0,55,250,290,.6,bnm,null,2);[[3,26],[28,52]].forEach(([a,b])=>{RB(311.2,312.4,a,b,251,289,.4,bnm,null,1);B(311,311.2,a+1,b-1,251.5,288.5,M(0x0e0c0b))});
  // lampe champignon blanche en verre (Ø 15, h 18,5) + téléphone + verre d'eau sur le chevet
  R.G.lampLed=[];const wg=M(0xF4EFE6,{transparent:true,opacity:.9,roughness:.2});Lathe(338,55,270,[[0,0],[4.5,0],[3,1.5],[2.4,10],[0,10]],wg,18);Lathe(338,64.5,270,[[0,0],[7.5,0],[7.2,2.5],[5.5,6],[2.5,8],[0,8.5]],wg,24);
  R.G.lampLed.push(noShadow(S(338,67,270,3.5,MB(0x000000),1,.6,1,null,12)));
  RB(318,325,55,55.8,262,277,.4,M(0x111111,{roughness:.3}),null,1);Lathe(322,55,284,[[0,0],[3,0],[3.3,9],[3,9],[2.7,.5],[0,.5]],M(0xe8f0f2,{transparent:true,opacity:.35,roughness:.05}),16);
  }
 // ---------- côté fenêtre refait (05/12/2026, palette beige et noir) : plus de guirlande ni de suspension macramé,
 // monstera dans un pot noir dans le coin gauche (x 52-108), table GLADOM noire sous la fenêtre avec un pothos dans un pot noir ----------
 pick(['p5'],c=>c[2]>428&&c[1]>180&&c[0]>85&&c[0]<275).forEach(hideAll);// guirlande
 pick(['p5'],c=>c[0]>88&&c[0]<124&&c[2]>400&&c[2]<448&&c[1]>100).forEach(hideAll);// suspension macramé + pothos
 if(R.L.chill)Object.defineProperty(R.L.chill,'intensity',{get:()=>0,set:()=>{},configurable:true});
 if(R.monst)hideAll(R.monst);// plan 6 : plus de plantes (05/12/2026)
 pick(['p5'],c=>c[0]>25&&c[0]<95&&c[2]>175&&c[2]<245&&c[1]>90).forEach(hideAll);// pothos sur l'armoire
 // descente de lit : tapis à poils longs beige 80 x 150 (x 110-260, z 214-294), côté où Enzo se lève
 {let s4=5;const r4=()=>(s4=(s4*16807)%2147483647)/2147483647;const sh=T(256,128,(g,w,h)=>{g.fillStyle='#E3D8C4';g.fillRect(0,0,w,h);for(let i=0;i<2600;i++){const v=r4();g.fillStyle=v<.5?'rgba(180,165,140,.35)':'rgba(250,245,235,.45)';g.fillRect(r4()*w,r4()*h,1.5,2.5+r4()*3)}},2,1);
  RB(165,315,0,2.6,210,290,1.2,M(0xffffff,{map:sh,roughness:1}),null,2)}
 PL('lampC',0xffd2a0,338,72,270,240,1.5);PL('lampK',0xffdcae,338,60,270,120,1.6);
 // ---------- lumières (05/12/2026) : plus de plafonnier ; lumières cosy : lampadaire VIDJA, 2 appliques au-dessus du lit, ruban LED derrière la tête de lit ----------
 {pick(['pend'],()=>true).forEach(hideAll);const z0=(o,k)=>{if(o)Object.defineProperty(o,k,{get:()=>0,set:()=>{},configurable:true})};z0(R.L.pend,'intensity');z0(R.pend,'emissiveIntensity');
  const live=(o,k)=>{if(!o)return;let v=0;Object.defineProperty(o,k,{get:()=>v,set:x=>{v=x},configurable:true})};
  // lampadaire IKEA VIDJA (H 138 cm, abat-jour tube textile Ø 19 cm) entre l'armoire et le meuble TV (x 22, z 252) ; lumière = « arc » des ambiances, halo = chillLed
  {const X=22,Z=252,wh=M(0xF2EEE6,{roughness:1}),bk=M(0xEDEBE6,{roughness:.6});Cy(X,Z,0,2.5,13,bk,12,24);Cy(X,Z,2.5,36,.9,bk,.9,10);
   Cy(X,Z,36,136,9.5,wh,9.5,28);Cy(X,Z,136,137,9.6,bk,9.6,28);const gl=noShadow(Cy(X,Z,35.5,136.5,10.2,glow(0x000000,.6),10.2,28));R.G.chillLed=[gl];
   live(R.L.arc,'intensity');if(R.L.arc){R.L.arc.position.set(X+8,95,Z);if(R.L.arc.userData)R.L.arc.userData.spot=null}}
  // 2 appliques LED noires pivotantes au-dessus de la tête de lit (z 300 et 432) ; lumière = « ns », ampoules = lampLed
  {const bk=M(0x141414,{roughness:.4,metalness:.3});[300,432].forEach(z=>{RB(357.5,360,120,130,z-4,z+4,1,bk,null,1);RB(350,358,124,127,z-1.5,z+1.5,.8,bk,null,1);
    Cy(348,z,118,126,3.2,bk,3.6,16);R.G.lampLed.push(noShadow(Cy(348,z,117.6,118.2,2.8,MB(0x000000),2.8,16)))});
   live(R.L.ns,'intensity');if(R.L.ns){R.L.ns.position.set(345,115,366);if(R.L.ns.userData)R.L.ns.userData.spot=null}}
  // ruban LED Tapo derrière la tête de lit : halo sur le mur ; lumière = « head », halo = headLed
  {R.G.headLed=[mkGlow(150,70,359.3,112,366,-Math.PI/2)];strip(352,353,107.6,108.4,296,436,'headLed');live(R.L.head,'intensity');if(R.L.head){R.L.head.position.set(350,112,366);if(R.L.head.userData)R.L.head.userData.spot=null}}}
 // ---------- setup PC 2028 : même disposition d'écrans que la photo d'Enzo (écran vertical à gauche, OLED au centre, 2e écran au-dessus) ; le reste du bureau ne change pas ----------
 if(R.setup==='pc'){ps5M.forEach(hideAll);if(deskHiR)deskHiR.position.y+=30;
  const blk=M(0x151515,{roughness:.45,metalness:.4});
  const scrT=(seed,a,b)=>T(512,300,(c,w,h)=>{let s=seed;const rr=()=>(s=(s*16807)%2147483647)/2147483647;const gr=c.createLinearGradient(0,0,w,h);gr.addColorStop(0,a);gr.addColorStop(1,b);c.fillStyle=gr;c.fillRect(0,0,w,h);
    for(let i=0;i<3;i++){const x=rr()*w,y=rr()*h,r=80+rr()*90;const rg=c.createRadialGradient(x,y,4,x,y,r);rg.addColorStop(0,i%2?'rgba(120,90,255,.45)':'rgba(255,150,60,.55)');rg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=rg;c.fillRect(0,0,w,h)}
    c.fillStyle='rgba(255,255,255,.12)';c.fillRect(0,h-20,w,20)},1,1);
  const mon=(g,w,h,tex)=>{RB(-w/2,w/2,-h/2,h/2,-1.6,0,.5,blk,g,2);const m=MB(0xe6e6e6,{map:tex});if(R.screens.mon&&R.screens.mon.material)m.color=R.screens.mon.material.color;noShadow(P(w-1.2,h-1.2,m,0,0,.08,0,0,g));RB(-6,6,-6,6,-4,-1.6,.5,blk,g,2)};
  // bureau 180 x 80 cm blanc à pieds arche blancs (06/12/2026 : pour l'écran 39") à la place du TROTTEN 160 : x 180-360
  kids.filter(k=>k.z==='bur').map(k=>[k.b[2],k.o]).filter(([c])=>c[2]>0&&c[2]<80&&((Math.abs(c[0]-270)<2&&c[1]>60&&c[1]<76)||((Math.abs(c[0]-195)<4||Math.abs(c[0]-345)<4)&&c[1]<74))).forEach(([c,o])=>hideAll(o));
  {const top=M(0xF4F3EF,{roughness:.42}),leg=M(0xEDEDEA,{roughness:.35,metalness:.4});
   RB(180,360,72.5,75,0,80,.8,top);
   [184,356].forEach(x=>{RB(x-2.5,x+2.5,0,3,2,78,1,leg);RB(x-2,x+2,3,72.5,4,8,1,leg);RB(x-2,x+2,3,72.5,72,76,1,leg);RB(x-2,x+2,69,72.5,6,74,1,leg)});
   RB(187,353,66,70,4,8,1,leg)}
  // chaise MARKUS recentrée face à l'écran principal (x 280 → 272) ; point de vue assis : yeux à 1,22 m, à 78 cm de l'écran
  kids.filter(k=>k.z==='bur'&&k.b[2][0]>262&&k.b[2][0]<282&&k.b[2][2]>88&&k.b[2][2]<128&&k.b[2][1]>25&&k.b[2][1]<95).forEach(k=>{k.o.position.x-=8});
  R.seatPOV={eye:[272,122,98],look:[272,112,20]};
  // ---------- coin bureau façon photos d'Enzo (06/12/2026) : 2 écrans, tasseaux qui tournent dans l'angle, étagères blanches en décalé,
  // étagères d'angle en bois foncé avec réglettes LED, fausses plantes retombantes, lampe tuyaux à ampoule filament, poster inventé ----------
  const K=(f)=>kids.filter(k=>k.z==='bur'&&f(k.b[2])).map(k=>k.o);
  if(deskLat)hideAll(deskLat);if(deskHiR)hideAll(deskHiR);deskHi.forEach(hideAll);
  // écran principal LG UltraGear Evo 39GX950B 39" 5K2K OLED incurvé 1500R (92,1 x 40,5 x 11,9 cm sans pied, 6,8 kg, fiche LG) sur son bras Arctic X1-3D, centré face à la chaise (yeux à 1,22 m, 78 cm de l'écran)
  K(c=>c[0]>300&&c[0]<332&&c[2]<14&&c[1]>70&&c[1]<122).forEach(hideAll);// ancien bras de l'OLED
  {const om=R.screens.mon&&R.screens.mon.parent;if(om)hideAll(om);[].concat(R.G.monGlow||[]).forEach(m=>m.position.x=272);
   const W=92.1,H=40.5,Rc=150,N=6,sw=W/N,src=document.createElement('canvas');src.width=1536;src.height=648;
   {const c=src.getContext('2d');c.fillStyle='#07070a';c.fillRect(0,0,1536,648);
    for(let k=0;k<5;k++){const gr=c.createLinearGradient(0,0,1536,0);gr.addColorStop(0,'rgba(255,90,40,0)');gr.addColorStop(.5,k%2?'rgba(255,150,80,.9)':'rgba(255,70,40,.85)');gr.addColorStop(1,'rgba(255,90,40,0)');
     c.strokeStyle=gr;c.lineWidth=26-k*4;c.beginPath();c.moveTo(-60,530-k*56);c.bezierCurveTo(450,170+k*42,930,730-k*84,1596,126+k*70);c.stroke()}
    c.fillStyle='rgba(255,255,255,.1)';c.fillRect(0,620,1536,28)}
   const g=Grp(272,114,20,0);g.rotation.x=-.05;const sm=R.screens.mon&&R.screens.mon.material;
   for(let i=0;i<N;i++){const th=(i-(N-1)/2)*sw/Rc,sg=Grp(Rc*Math.sin(th),0,Rc*(1-Math.cos(th)),-th,g);
    RB(-sw/2-.06,sw/2+.06,-H/2,H/2,-1.5,0,.25,blk,sg,1);
    const tx=T(256,648,(c,w,h)=>c.drawImage(src,i*256,0,256,648,0,0,w,h),1,1);const m=MB(0xe6e6e6,{map:tx});if(sm)m.color=sm.color;noShadow(P(sw,H-1.2,m,0,0,.06,0,0,sg))}
   RB(-15,15,-11,9,-6.5,-1.4,1.4,blk,g,2);RB(-5,5,-5,5,-8.5,-6.4,.5,blk,g);// boîtier arrière + plaque VESA 100
   // bras AOC AM400B : pince au bord arrière du bureau, mât, bras à ressort jusqu'à la plaque VESA
   RB(268,276,71,77,0,8,.6,blk);Cy(272,4,77,105,1.7,blk,1.7,14);tb([[272,103,4],[274,108,7],[273,112,9.5],[272,114,10.5]],1.6,blk)}
  // lampe NOOLI retirée (remplacée par la lampe tuyaux) ; bougie et dessous de verre déplacés devant la tour
  K(c=>c[0]>226&&c[0]<248&&c[2]>3&&c[2]<25&&c[1]>74&&c[1]<113).forEach(hideAll);
  K(c=>c[0]>333&&c[0]<346&&c[2]>22&&c[2]<38&&c[1]>74&&c[1]<92).forEach(o=>{o.position.x-=2;o.position.z+=36});
  K(c=>c[0]>320&&c[0]<333&&c[2]>38&&c[2]<52&&c[1]>74&&c[1]<78).forEach(o=>{o.position.x-=2;o.position.z+=21});
  // tasseaux noyer sur feutrine noire (1 lot de 2 panneaux 240 x 60) : mur du fond (x 298-358) et mur de droite (z 0-60)
  {const wT=T(64,512,(g,w,h)=>{g.fillStyle='#4a3324';g.fillRect(0,0,w,h);for(let i=0;i<90;i++){const x=(i*37)%w+(i%5)*.3;g.strokeStyle=i%2?'rgba(30,18,10,.35)':'rgba(120,85,55,.25)';g.lineWidth=.6+(i%4)*.4;g.beginPath();g.moveTo(x,0);g.bezierCurveTo(x+2,h*.33,x-2,h*.66,x+1,h);g.stroke()}},1,1);
   const wd=M(0xffffff,{map:wT,roughness:.55}),felt=M(0x141312,{roughness:1});
   B(298,360,0,240,0,.9,felt);B(359.1,360,0,240,0,60,felt);B(357.9,359.1,0,240,.9,3,felt);
   for(let x=298.5;x+1.8<=358;x+=2.86)B(x,x+1.8,0,240,.9,2.1,wd);
   for(let z=3;z+1.8<=60;z+=2.86)B(357.9,359.1,0,240,z,z+1.8,wd)}
  // fausses plantes (texture pothos) : petits pots buissonnants, plantes à feuilles en lames, plantes retombantes
  const potC=M(0xEDE7DC,{roughness:.7}),potG=M(0x8c8a85,{roughness:.85}),stemM=M(0x3f5a2c,{roughness:.7});
  const bladeT=T(32,256,(g,w,h)=>{g.clearRect(0,0,w,h);g.beginPath();g.moveTo(w/2,2);g.bezierCurveTo(w,h*.3,w-2,h*.8,w/2+3,h);g.lineTo(w/2-3,h);g.bezierCurveTo(2,h*.8,0,h*.3,w/2,2);g.fill();const gr=g.createLinearGradient(0,0,w,0);gr.addColorStop(0,'#24461f');gr.addColorStop(.5,'#4f7a36');gr.addColorStop(1,'#24461f');g.globalCompositeOperation='source-in';g.fillStyle=gr;g.fillRect(0,0,w,h)},1,1);
  const pot=(x,y,z,r,h,m)=>{Lathe(x,y,z,[[0,0],[r*.82,0],[r,h],[r*.9,h],[r*.75,1],[0,1]],m||potC,16);Cy(x,z,y+h-1.2,y+h-.6,r*.88,M(0x2e231b,{roughness:1}),null,12)};
  const bush=(x,y,z,r,h,n,sz,m)=>{pot(x,y,z,r,h,m);for(let i=0;i<n;i++){const g=Grp(x,y+h-.6,z,i*2.39);g.rotation.z=.35+.25*(i%3);const L=leafPlane(sz,sz*1.25,pothosT,g);L.position.y=sz*.75+(i%2)*1.2;L.rotation.x=-.3}};
  const blades=(x,y,z,r,h,n,len,m)=>{pot(x,y,z,r,h,m);for(let i=0;i<n;i++){const g=Grp(x+Math.cos(i*2.4)*r*.4,y+h-.6,z+Math.sin(i*2.4)*r*.4,i*2.4);g.rotation.z=.12+.1*(i%3);const L=leafPlane(2.6,len*(.75+.25*((i*7)%5)/4),bladeT,g);L.position.y=len*.42}};
  const trail=(x,y,z,r,h,vines,m)=>{pot(x,y,z,r,h,m);vines.forEach(([dx,dz,drop],vi)=>{const p0=[x+dx*r*.6,y+h-.4,z+dz*r*.6],p1=[x+dx*(r+5),y+h+3,z+dz*(r+5)],p2=[x+dx*(r+8)+(vi%2?1.5:-1.5),y+h-drop,z+dz*(r+6)];
    const V=(a)=>new THREE.Vector3(a[0],a[1],a[2]);add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(V(p0),V(p1),V(p2)),10,.22,4),stemM));
    const n=Math.max(5,Math.round(drop/4.5));for(let j=1;j<=n;j++){const t=j/(n+.4),u=1-t,q=[0,1,2].map(k=>u*u*p0[k]+2*u*t*p1[k]+t*t*p2[k]);const g=Grp(q[0],q[1],q[2],(j*1.7+vi)%6.28);const L=leafPlane(3.4-t*.8,4.2-t*.9,pothosT,g);L.position.set((j%2?1:-1)*1.3,-.6,0);L.rotation.z=(j%2?-1:1)*.9;L.rotation.x=.4}})};
  // étagère blanche 1 (57 x 23,5 cm, Action) à gauche, au-dessus de l'écran vertical : 2 petits pots + plante retombante entre les écrans
  {const wS=M(0xF4F3EF,{roughness:.45});RB(203,260,166,169.6,0,23.5,.5,wS);
   trail(208,169.6,12,5.5,9,[[-1,.3,24],[-.6,.8,20],[.2,1,16],[-.9,-.3,26],[.6,.7,14]]);bush(228,169.6,11,4,7,7,4.2);blades(247,169.6,11,4.2,8,7,13,potG)}
  // étagère blanche 2, plus bas à droite, sur les tasseaux : plante en lames, petit pot, grande plante retombante au bout
  {const wS=M(0xF4F3EF,{roughness:.45});RB(268,324,146,149.6,0,25.6,.5,wS);
   blades(280,149.6,13,4.8,10,9,18);bush(296,149.6,13,3.6,6.5,6,3.8,potG);
   trail(315,149.6,14,6,10,[[1,.4,10],[.7,.9,11],[-.3,1,10],[-1,.5,9],[.2,-.2,8]])}
  // angle : 2 petites étagères bois foncé sur les tasseaux du mur de droite, réglette LED blanc chaud dessous (comme la photo 2)
  {const dk=M(0x3b2a1f,{roughness:.55});
   RB(339.5,357.9,160,162.4,2.1,27,.4,dk);RB(339.5,357.9,192,194.4,2.1,31,.4,dk);
   strip(342,355.5,159.3,159.9,4,25,'shelf',2);strip(342,355.5,191.3,191.9,4,29,'shelf',2);
   if(R.L.shelf){R.L.shelf.position.set(348,150,26)}
   // étagère du bas : 2 livres + petit pot ; étagère du haut : plante retombante + petit buisson
   RB(343,355,162.4,180.4,5,7.2,.3,M(0xC8652A,{roughness:.8}));RB(343,355,162.4,178.4,7.4,9.6,.3,M(0x1c1c1c,{roughness:.8}));RB(343,355,162.4,177,9.8,11.4,.3,M(0xE8DCC6,{roughness:.8}));
   bush(349,162.4,20,3.6,6.5,6,3.8);
   trail(348,194.4,14,5,8,[[-1,.2,30],[-.7,.8,40],[-.2,1,34],[-1,-.4,22]]);bush(349,194.4,26,3,5.5,5,3.2,potG)}
  // poster inventé (coucher de soleil orange sur des immeubles, noir et crème) dans un cadre noir 30 x 40, sur le mur de droite
  {const pT=T(256,340,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#f3e6cf');gr.addColorStop(.55,'#f1b06a');gr.addColorStop(1,'#d2622a');g.fillStyle=gr;g.fillRect(0,0,w,h);
     g.fillStyle='#e0542a';g.beginPath();g.arc(w*.55,h*.5,w*.24,0,Math.PI*2);g.fill();g.fillStyle='rgba(243,230,207,.5)';for(let i=0;i<6;i++)g.fillRect(0,h*.47+i*9,w,3);
     g.fillStyle='#161210';let x=0,s=7;while(x<w){s=(s*16807)%2147483647;const bw=18+s%22,bh=60+(s>>3)%110;g.fillRect(x,h-bh,bw,bh);g.fillStyle='#f6c27a';for(let yy=h-bh+8;yy<h-6;yy+=12)for(let xx=x+4;xx<x+bw-4;xx+=8)if(((xx*7+yy*3)>>2)%5==0)g.fillRect(xx,yy,3,5);g.fillStyle='#161210';x+=bw+2}
     g.fillStyle='#161210';g.font='bold 22px sans-serif';g.fillText('SOIR',18,36);g.font='12px sans-serif';g.fillText('— 18:47 —',20,54)},1,1);
   RB(356.2,357.9,145,187,34,66,.4,M(0x111111,{roughness:.5}));noShadow(P(29.4,39.4,M(0xffffff,{map:pT,roughness:.7}),356.1,166,50,-Math.PI/2,0))}
  // plus de lampe de bureau (demande d'Enzo, 06/12) : sa lumière est éteinte en setup PC
  if(R.L.desk)Object.defineProperty(R.L.desk,'intensity',{get:()=>0,set:()=>{},configurable:true});
  // écran vertical 27" QHD (36,8 x 61,4 cm) à gauche, tourné vers la chaise, sur son bras (pince à l'arrière gauche du bureau)
  {const ex=272,ez=98,vx=206,vz=24,g=Grp(vx,113,vz,Math.atan2(ex-vx,ez-vz));mon(g,36.8,61.4,scrT(23,'#0f1a2c','#2a1430'));// tourné vers les yeux de la personne assise
   RB(193,201,71,77,0,8,.6,blk,null,1);Cy(197,4,77,104,1.6,blk,1.6,14);tb([[197,102,4],[200,104,12],[204,108,19]],1.4,blk)}
  // tour NZXT H9 Flow blanche 2025 (31,5 x 50,6 x 48,1 cm, liste d'achat du 06/12/2026) SUR le bureau, dans l'angle (photo 2 d'Enzo) :
  // vitres avant (vers la chambre) et côté gauche (vers la chaise), carte mère contre la cloison de droite, RX 9070 XT blanche,
  // watercooling 360 en haut, 3 ventilateurs 140 mm sur le côté avant droit, 3 × 120 mm en bas, 1 × 120 mm à l'arrière
  {const wh=M(0xf2f2ef,{roughness:.4,metalness:.05}),wh2=M(0xe4e4e0,{roughness:.55}),mb=M(0x26282b,{roughness:.6,metalness:.3}),
    glass=M(0x0b0c0e,{roughness:.04,metalness:.3,transparent:true,opacity:.28}),meshW=M(0xdedede,{roughness:.8,transparent:true,opacity:.85});
   const X0=325.6,X1=357.2,Y0=76,Y1=126.6,Z0=2.6,Z1=50.7,XT=X1-7.5;// XT : cloison carte mère (chambre arrière derrière, alimentation et câbles)
   RB(X0,X1,Y1-1.6,Y1,Z0,Z1,.6,wh,null,2);B(X0+2,X1-2,Y1-1.7,Y1-1.5,Z0+2,Z1-2,meshW);// dessus ajouré
   RB(X0,X1,Y0+1,Y0+3,Z0,Z1,.6,wh,null,2);// socle
   RB(X0,X1,Y0+3,Y1-1.6,Z0,Z0+1.2,.4,wh,null,2);// dos
   RB(X1-1.2,X1,Y0+3,Y1-1.6,Z0,Z1,.4,wh,null,2);// panneau droit plein
   RB(XT-.4,XT,Y0+3,Y1-1.6,Z0+1.2,Z1-17,.2,wh2,null,1);// cloison carte mère
   noShadow(B(X0,X0+.4,Y0+3,Y1-1.6,Z0+1.2,Z1,glass));noShadow(B(X0+.4,X1-1.2,Y0+3,Y1-1.6,Z1-.4,Z1,glass));// vitres côté + avant (sans montant)
   [[X0+3,Z0+3],[X0+3,Z1-3],[X1-3,Z0+3],[X1-3,Z1-3]].forEach(p=>Cy(p[0],p[1],Y0-1,Y0+1,1.3,wh2,1.3,10));// pieds
   // carte mère (Gigabyte B650 grise) + 2 barrettes blanches + pompe avec écran
   B(XT-.9,XT-.4,Y1-35,Y1-4.5,Z0+2,Z0+26.4,mb);
   [Z0+18.4,Z0+19.6].forEach(z=>B(XT-4.2,XT-.9,Y1-21,Y1-8,z,z+.7,wh));
   RB(XT-6.4,XT-.9,Y1-17,Y1-10,Z0+8,Z0+15,.8,wh,null,2);
   const pump=noShadow(P(5.2,5.2,glow(0x000000,1),XT-6.5,Y1-13.5,Z0+11.5,-Math.PI/2,0));
   // RX 9070 XT blanche (32,5 x 15 x 6,5 cm) horizontale, ventilateurs vers le bas
   RB(XT-15.9,XT-.9,Y1-32,Y1-25.5,Z0+1.6,Z0+34.1,.7,wh,null,2);
   B(XT-15.6,XT-1.2,Y1-25.5,Y1-25.2,Z0+2,Z0+33.7,wh2);// plaque arrière
   // radiateur 360 sous le dessus
   RB(X0+2.5,XT-1,Y1-4.4,Y1-1.7,Z0+3,Z0+42.4,.4,wh2,null,1);
   R.pcFans=[];
   const fan=(x,y,z,r,ax)=>{const rot=m=>{if(ax==='x')m.rotation.z=Math.PI/2;else if(ax==='z')m.rotation.x=Math.PI/2;return m};
    const fr=ax==='x'?RB(x-.6,x+.6,y-r-.8,y+r+.8,z-r-.8,z+r+.8,.6,wh,null,2):ax==='z'?RB(x-r-.8,x+r+.8,y-r-.8,y+r+.8,z-.6,z+.6,.6,wh,null,2):RB(x-r-.8,x+r+.8,y-.6,y+.6,z-r-.8,z+r+.8,.6,wh,null,2);
    const o=ax==='x'?[-.8,0,0]:ax==='z'?[0,0,.8]:[0,.8,0];if(ax==='y'&&y>Y1-10)o[1]=-.8;
    const bl=rot(noShadow(Cy(x+o[0]*.9,z+o[2]*.9,y+o[1]*.9-.15,y+o[1]*.9+.15,r-.4,M(0xd9d9d6,{roughness:.6,transparent:true,opacity:.75}),r-.4,24)));
    const hub=rot(Cy(x+o[0],z+o[2],y+o[1]-.3,y+o[1]+.3,r*.3,wh,r*.3,16));
    const ring=noShadow(new THREE.Mesh(new THREE.CylinderGeometry(r,r,.7,28,1,true),MB(0x000000)));rot(ring);ring.position.set(x+o[0],y+o[1],z+o[2]);sc.add(ring);R.pcFans.push(ring)};
   [Y0+10.4,Y0+24.6,Y0+38.8].forEach(y=>{if(y<Y1-8)fan(X1-2.6,y,Z1-9.4,6.4,'x')});// 3 × 140 mm côté avant droit (fournis)
   [Z0+7.6,Z0+20.4,Z0+33.2].forEach(z=>fan((X0+XT)/2,Y0+4.4,z,5.4,'y'));// 3 × 120 mm en bas (à ajouter)
   [Z0+7.6,Z0+20.4,Z0+33.2].forEach(z=>fan((X0+XT)/2-.5,Y1-5.6,z,5.4,'y'));// 3 × 120 mm du watercooling
   fan((X0+XT)/2-2,Y1-12,Z0+2,5.4,'z');// 120 mm à l'arrière (fourni)
   // liseré lumineux intérieur (suit la couleur des ventilateurs)
   R.pcIn=noShadow(B(X0+.6,XT-1,Y1-1.9,Y1-1.75,Z1-1.4,Z1-.8,MB(0x000000)));
   R.G.pc=[noShadow(P(44,46,glow(0x000000,.55),X0-.6,Y0+25,Z0+24,-Math.PI/2,0)),noShadow(P(26,44,glow(0x000000,.22),(X0+X1)/2,Y0+25,Z1+.6,0,0)),pump];
   if(R.L.pc){R.L.pc.position.set(X0-8,Y0+26,Z0+30);if(R.L.pc.userData)R.L.pc.userData.spot=null}}}
 // fiches cliquables : seulement celles du setup choisi (articles marqués « pc » ou « ps5 » dans la liste)
 {const W=typeof window!=='undefined'?window:null;if(W&&W.CATALOG&&W.ITEMS){const tag={};W.ITEMS.forEach(d=>{if(d[12])tag[d[0]]=d[12]});W.CATALOG=W.CATALOG.filter(c=>!tag[c[1][0]]||tag[c[1][0]]===R.setup)}}
 R.plan=6}
return R}
if(typeof module!=='undefined')module.exports=buildRoom;
