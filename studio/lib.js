// VinoPrep reel toolkit: drawing helpers shared by every video. Canvas 1080x1920.

const NAVY='#1d2433',CREAM='#f4efe4',GOLD='#d9a94e',GREEN='#7fae5b',RED='#8a1c35',G2='#3e6b45';
const c=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,k)=>a+(b-a)*k;
const io=x=>{x=c(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},out=x=>1-Math.pow(1-c(x),3);
const pop=x=>{x=c(x);return x==0?0:1+2.2*Math.pow(x-1,3)+1.2*Math.pow(x-1,2)};
const P=(t,a,d=.45)=>pop((t-a)/d),O=(t,a,d=.3)=>out((t-a)/d);
const txt=(s,x,y,size,cls,fill,o=1,anc='middle',ex='')=>`<text x="${x}" y="${y}" font-size="${size}" class="${cls}" fill="${fill}" opacity="${o}" text-anchor="${anc}" ${ex}>${s}</text>`;
const up=(k,inner,dy=50)=>`<g opacity="${c(k)}" transform="translate(0 ${(1-c(k,0,1.2))*dy})">${inner}</g>`;
const sc=(k,x,y,inner)=>k<=0?'':`<g transform="translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})">${inner}</g>`;
function bottle(x,y,k,glass,cap,lab,rot=0){ // sloped Burgundy-style bottle, origin bottom centre
 const b='M-34 -800 L-34 -610 C-34 -520 -128 -480 -128 -370 L-128 -30 Q-128 0 -98 0 L98 0 Q128 0 128 -30 L128 -370 C128 -480 34 -520 34 -610 L34 -800 Z';
 return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})"><ellipse cx=0 cy=4 rx=150 ry=16 fill="#000" opacity=.18 />
 <path d="${b}" fill="${glass}"/><path d="M-100 -360 C-98 -440 -30 -480 -20 -590 L-20 -640 L-8 -640 L-8 -590 C-14 -480 -76 -440 -78 -360 L-78 -40 L-100 -40Z" fill="#fff" opacity=.2 />
 <path d="M-38 -812 h76 v190 h-76z" fill="${cap}"/><rect x=-42 y=-816 width=84 height=26 rx=6 fill="${cap}"/><rect x=-38 y=-650 width=76 height=6 fill="#fff" opacity=.35 />
 <rect x=-128 y=-345 width=256 height=250 fill="#fffaf0"/><rect x=-128 y=-345 width=256 height=9 fill="${cap}"/><rect x=-128 y=-104 width=256 height=9 fill="${cap}"/>${lab}</g>`}
const L1=txt('POUILLY',0,-262,38,'mb',NAVY)+txt('Fumé',0,-178,78,'pf',G2)+txt('FRANCE',0,-128,20,'mo','#6b6558',1,'middle','letter-spacing=5');
const L2=txt('POUILLY',0,-262,38,'mb',NAVY)+txt('Fuissé',0,-178,78,'pf','#a8741a')+txt('FRANCE',0,-128,20,'mo','#6b6558',1,'middle','letter-spacing=5');
function grapes(x,y,k,col,hi,t){let r='',n=[4,5,4,3,2,1],i=0;n.forEach((m,row)=>{for(let j=0;j<m;j++){const q=c((t-i*.025)/.3);i++;const gx=(j-(m-1)/2)*46,gy=row*40;r+=`<g transform="translate(${gx} ${gy}) scale(${pop(q)})"><circle r=26 fill="${col}"/><circle cx=-8 cy=-9 r=7 fill="${hi}" opacity=.8 /></g>`}});
 return `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 -20 C4 -50 -4 -66 10 -92" stroke="#7a5a35" stroke-width=9 fill=none stroke-linecap=round opacity=${c(t*4)} /><path transform="scale(${pop(c(t/.3))})" d="M8 -62 C40 -110 104 -104 122 -66 C92 -34 40 -30 8 -62Z" fill="#5d8a49"/>${r}</g>`}
const pin=(x,y,k,col)=>`<g transform="translate(${x} ${y}) scale(${k})"><ellipse rx=16 ry=6 fill="#000" opacity=.25 /><path d="M0 0 C-10 -34 -44 -52 -44 -90 A44 44 0 1 1 44 -90 C44 -52 10 -34 0 0Z" fill="${col}" stroke="#fff" stroke-width=6 /><circle cy=-90 r=16 fill="#fff"/></g>`;
const pill=(s,x,y,w,k,bg,fg)=>sc(k,x,y,`<rect x=${x-w/2} y=${y-38} width=${w} height=76 rx=38 fill="${bg}"/>`+txt(s,x,y+13,37,'mb',fg));
const smoke=(x,y,t)=>[0,1,2].map(i=>{const q=((t*.45+i/3)%1);return `<path transform="translate(${x+(i-1)*34} ${y-q*130})" d="M0 0 C-26 -24 26 -44 0 -70 C-18 -92 14 -104 6 -124" stroke="#fff" stroke-width=13 stroke-linecap=round fill=none opacity=${Math.sin(Math.PI*q)*.75} />`}).join('');
function village(x,y){return `<g transform="translate(${x} ${y}) scale(1.25)"><path d="M-120 60 h240" stroke="#fff" stroke-width=8 stroke-linecap=round /><rect x=-96 y=0 width=72 height=60 fill="#fff"/><path d="M-106 2 L-60 -40 L-14 2Z" fill="${RED}"/><rect x=30 y=8 width=66 height=52 fill="#fff"/><path d="M20 10 L63 -26 L106 10Z" fill="${RED}"/><rect x=-20 y=-52 width=46 height=112 fill="#fff8e6"/><path d="M-26 -50 L3 -118 L32 -50Z" fill="${NAVY}"/><rect x=-6 y=-30 width=18 height=24 rx=9 fill="${NAVY}"/></g>`}

const DEFS='<defs><linearGradient id=top x1=0 y1=0 x2=0 y2=1><stop offset=0 stop-color="#1d2433" stop-opacity=.96 /><stop offset=.72 stop-color="#1d2433" stop-opacity=.86 /><stop offset=1 stop-color="#1d2433" stop-opacity=0 /></linearGradient></defs>';
// bg: cream page with sun circle; endcard: "Save this" closing scene
const page=(t,c1=CREAM,c2='#ead9b3')=>`<rect width=1080 height=1920 fill="${c1}"/><circle cx=540 cy=1010 r=${470+t*12} fill="${c2}" opacity=.65 />`;
function wrap(lines,x,y,size,cls,fill,anc='middle',lh=1.3){return lines.map((l,i)=>txt(l,x,y+i*size*lh,size,cls,fill,1,anc)).join('')}
function glass(x,y,k,wine,level=1,rot=0){ // tulip glass, origin at base centre
 const id='g'+Math.round(x)+Math.round(y);
 return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})"><clipPath id=${id}><path d="M-92 -520 C-130 -400 -110 -260 0 -250 C110 -260 130 -400 92 -520Z"/></clipPath>
 <ellipse cy=0 rx=105 ry=16 fill="#9fb0b8"/><rect x=-7 y=-255 width=14 height=255 fill="#b9c7cd"/><path d="M-92 -520 C-130 -400 -110 -260 0 -250 C110 -260 130 -400 92 -520Z" fill="#fff" opacity=.55 />
 <rect clip-path="url(#${id})" x=-130 y=${-250-165*level} width=260 height=${165*level} fill="${wine}"/><path d="M-92 -520 C-130 -400 -110 -260 0 -250 C110 -260 130 -400 92 -520Z" fill=none stroke="#9fb0b8" stroke-width=7 /><path d="M-78 -470 C-98 -400 -92 -350 -72 -315" stroke="#fff" stroke-width=9 stroke-linecap=round fill=none opacity=.8 /></g>`}
function flute(x,y,k,wine,t,bub=1){const id='f'+Math.round(x);let b='';for(let i=0;i<14*bub;i++){const q=(t*.5+i*.37)%1;b+=`<circle cx=${Math.sin(i*7.3)*32} cy=${-270-q*230} r=${4+i%3} fill="#fff" opacity=${.8*(1-q*.5)} />`}
 return `<g transform="translate(${x} ${y}) scale(${k})"><ellipse rx=90 ry=14 fill="#9fb0b8"/><rect x=-6 y=-235 width=12 height=235 fill="#b9c7cd"/><clipPath id=${id}><path d="M-52 -560 C-66 -420 -58 -250 0 -230 C58 -250 66 -420 52 -560Z"/></clipPath><path d="M-52 -560 C-66 -420 -58 -250 0 -230 C58 -250 66 -420 52 -560Z" fill="#fff" opacity=.5 /><g clip-path="url(#${id})"><rect x=-70 y=-510 width=140 height=290 fill="${wine}"/>${b}</g><path d="M-52 -560 C-66 -420 -58 -250 0 -230 C58 -250 66 -420 52 -560Z" fill=none stroke="#9fb0b8" stroke-width=6 /></g>`}
function endcard(t,u,art,line='for your WSET exam'){return page(u)+up(P(u,.1),txt('Save this',540,350,140,'pf',NAVY)+txt(line,540,440,58,'mb',RED))+art+up(P(u,1.0),txt('@vinoprep_app',540,1525,44,'mb',NAVY))}
// play(): VIDEO = {end, cuts:[t1,t2..], scenes:[fn(t)..], popsAt:[..]}; scene i runs from cuts[i-1] to cuts[i]
const S=document.getElementById('s');
function seek(t){const V=VIDEO,c0=V.cuts;let i=c0.filter(a=>t>=a).length,r=null;
 c0.forEach((a,j)=>{if(Math.abs(t-a)<.15&&V.scenes[j]!==V.scenes[j+1]){const k=io((t-a+.15)/.3);r=`<g transform="translate(0 ${-k*1920})">${V.scenes[j](t)}</g><g transform="translate(0 ${(1-k)*1920})">${V.scenes[j+1](t)}</g>`}});
 S.innerHTML=DEFS+(r??V.scenes[i](t));if(V.after)V.after(t)}
