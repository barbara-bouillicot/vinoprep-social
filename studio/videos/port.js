// Ruby or tawny Port
const RU='#8b1230',TA='#b8692e';
const mix=(k)=>{const f=[139,18,48],g=[184,105,46];return `rgb(${f.map((v,i)=>Math.round(lerp(v,g[i],k))).join(',')})`};
function a1(t){const k=O(t,1.7,.2);return page(t)+(k<.5?wrap(['Ruby or','tawny Port?'],540,330,140,'pf',NAVY,'middle',1.05):sc(P(t,1.8,.4),540,380,wrap(['Look at','the colour.'],540,330,140,'pf',RED,'middle',1.05)))+glass(300,1430,1.6,RU,1,Math.sin(t*2.5)*1.5)+glass(780,1430,1.6,TA,1,-Math.sin(t*2.5)*1.5)}
const barrel=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><ellipse cy=112 rx=170 ry=16 fill="#000" opacity=.25 /><path d="M-150 -90 Q0 -135 150 -90 Q178 0 150 90 Q0 135 -150 90 Q-178 0 -150 -90Z" fill="#a8703c"/><path d="M-100 -106 Q-116 0 -100 106 M-34 -114 Q-40 0 -34 114 M34 -114 Q40 0 34 114 M100 -106 Q116 0 100 106" stroke="#7d4f27" stroke-width=5 fill=none /><path d="M-120 -101 Q-140 0 -120 101 M120 -101 Q140 0 120 101" stroke="#4a4f58" stroke-width=16 fill=none /></g>`;
const vat=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><ellipse cy=172 rx=150 ry=16 fill="#000" opacity=.25 /><path d="M-130 -130 Q0 -190 130 -130 V160 H-130Z" fill="#c5ced6"/><path d="M-130 -60 H130 M-130 60 H130" stroke="#8d99a5" stroke-width=7 /><rect x=-100 y=-110 width=26 height=250 rx=12 fill="#fff" opacity=.55 /><circle cx=20 cy=5 r=34 fill="#8d99a5"/><circle cx=20 cy=5 r=20 fill="#dfe5ea"/></g>`;
function st(t,s,o){const u=t-s;let r=`<rect width=1080 height=1920 fill="${o.bg}"/>`+up(P(u,.1),txt(o.name,540,350,150,'pf','#fff'))+up(P(u,.5),txt(o.sub,540,435,50,'mb',o.lt));
 const ag=o.tawny?io((u-1.4)/2.6):0;r+=o.tawny?barrel(300,1000,1.25):vat(300,960,1.35);r+=glass(770,1190,1.35,o.tawny?mix(ag):RU,1);
 if(o.tawny){r+=[0,1,2].map(i=>{const q=(t*.5+i/3)%1;return `<circle cx=${130+i*60+q*60} cy=${780+q*110} r=15 fill="none" stroke="#fff" stroke-width=5 opacity=${Math.sin(Math.PI*q)} />`}).join('')+txt('air',190,755,42,'mb','#fff',O(u,1))}
 r+=up(P(u,1.0),`<rect x=70 y=1255 width=940 height=270 rx=40 fill="#fff"/>`+txt(o.l1,540,1335,48,'mb',NAVY)+txt('TASTES LIKE',540,1388,28,'mb','#7b776c',1,'middle','letter-spacing=4'));
 o.p.forEach((q,i)=>r+=pill(q[0],q[1],1455,q[2],P(u,2+i*.25),o.pc,'#fff'));return r}
const a2=t=>st(t,3.2,{name:'Ruby',sub:'KEEPS ITS FRUIT',lt:'#ffc9d3',bg:'#5d0f23',l1:'Protected from oxygen',pc:RU,p:[['red fruit',235,260],['black fruit',525,290],['chocolate',835,290]]});
const a3=t=>st(t,8.2,{tawny:1,name:'Aged tawny',sub:'YEARS IN SMALL BARRELS',lt:'#ffe0ba',bg:'#7a431b',l1:'Oxygen turns it brown',pc:'#a35a22',p:[['walnut',235,230],['caramel',520,260],['dried fruit',830,290]]});
function a4(t){const u=t-14;return endcard(t,u,glass(300,1330,1.4,RU)+glass(780,1330,1.4,TA)+pill('Ruby: fruit',300,1410,330,P(u,.5),RU,'#fff')+pill('Tawny: nuts',780,1410,350,P(u,.7),'#a35a22','#fff'))}
const VIDEO={end:17.4,cuts:[3.2,8.2,14],scenes:[a1,a2,a3,a4],pops:[1.8,4.2,5.2,5.45,5.7,9.2,10.2,10.45,10.7,14.6,14.8]};
