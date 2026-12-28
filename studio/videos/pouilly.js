const T={a:3.1,b:8.3,c:13.3,d:18.3,end:21.5};
function s1(t){const w=Math.sin(t*3)*1.2,sh=t>1.75&&t<2.15?Math.sin((t-1.75)*50)*9*(1-(t-1.75)/.4):0,k=O(t,1.75,.25);
 let r=`<rect width=1080 height=1920 fill="${CREAM}"/><circle cx=540 cy=1010 r=${470+t*14} fill="#ead9b3" opacity=.65 />`;
 r+=k<.5?txt('Same grape?',540,440,150,'pf',NAVY,1-k*2):sc(P(t,1.85,.4),540,400,txt('Look again.',540,440,150,'pf',RED));
 r+=bottle(310+sh,1430,1.02,'#4f7a52',G2,L1,w-1.5)+bottle(770-sh,1430,1.02,'#b08a35','#a8741a',L2,-w+1.5);
 return r}
function mapScene(t,seg){ // seg global time
 const A=MAP.A,B=MAP.B,z0=io((t-T.a-.5)/1.3),pan=io((t-T.b+.1)/1.3);
 const cx=lerp(lerp(540,A[0],z0),B[0],pan),cy=lerp(lerp(800,A[1],z0),B[1],pan),dip=Math.sin(Math.PI*pan)*.35;
 const z=lerp(lerp(.98,2.0,z0),2.15,pan)-dip,sy=lerp(860,830,z0);
 const X=p=>[540+(p[0]-cx)*z,sy+(p[1]-cy)*z];const a=X(A),b=X(B);
 let r=`<rect width=1080 height=1920 fill="#a9c9d6"/><g transform="translate(540 ${sy}) scale(${z}) translate(${-cx} ${-cy})">
 <path d="${MAP.others}" fill="#d9d5c8"/><path d="${MAP.france}" fill="${CREAM}" stroke="#fff" stroke-width=5 class=nv />
 <circle cx=${A[0]} cy=${A[1]} r=${70*O(t,T.a+1.3,.6)} fill="${GREEN}" opacity=.4 /><circle cx=${B[0]} cy=${B[1]} r=${60*O(t,T.b+1,.6)} fill="${GOLD}" opacity=.55 />
 <path d="${MAP.saone}" fill=none stroke="#5a9fbd" stroke-width=9 class=nv stroke-linecap=round stroke-linejoin=round opacity=${.35+.65*pan} />
 <path d="${MAP.loire}" pathLength=1000 fill=none stroke="#3b87ab" stroke-width=8 stroke-linecap=round stroke-linejoin=round class=lo /></g>`;
 for(const[n,p]of[['Paris',MAP.Paris],['Lyon',MAP.Lyon],['Dijon',MAP.Dijon]]){const q=X(p);r+=`<circle cx=${q[0]} cy=${q[1]} r=8 fill="#5b5d66"/>`+txt(n,q[0]+(n=='Dijon'?-18:18),q[1]+11,32,'mo','#5b5d66',1,n=='Dijon'?'end':'start')}
 if(z0>.3&&pan<.4)r+=txt('LOIRE VALLEY',540,-99,1,'mb','#000',0);
 const lk=io((t-T.b-.1)/1.0);if(lk>0){r+=`<line x1=${a[0]} y1=${a[1]} x2=${lerp(a[0],b[0],lk)} y2=${lerp(a[1],b[1],lk)} stroke="${NAVY}" stroke-width=7 stroke-dasharray="4 18" stroke-linecap=round />`}
 r+=pin(a[0],a[1]-(1-O(t,T.a+1.35,.35))*160,t>T.a+1.35?1.15:0,G2);
 if(t>T.b+1.05)r+=pin(b[0],b[1]-(1-O(t,T.b+1.05,.35))*160,1.15,'#c98a1f');
 // header + card
 const one=t<T.b,b0=one?T.a:T.b,u=t-b0,ex=one?1-O(t,T.b-.25,.25):1;
 r+=`<g opacity=${ex}><rect x=0 y=0 width=1080 height=${540} fill="url(#top)"/>`;
 r+=up(P(u,.15),txt(one?'Pouilly-Fumé':'Pouilly-Fuissé',540,350,128,'pf','#fff'));
 r+=up(P(u,one?1.5:1.2),txt(one?'LOIRE VALLEY':'MÂCONNAIS, BURGUNDY',540,430,46,'mb',one?'#c5e2a9':'#ffd988',1,'middle','letter-spacing=5'));
 const ck=O(u,2.0,.45);if(ck>0){r+=`<g transform="translate(0 ${(1-ck)*620})"><rect x=70 y=1130 width=940 height=410 rx=44 fill="#fff"/><rect x=70 y=1130 width=940 height=410 rx=44 fill="${one?GREEN:GOLD}" opacity=.13 />
 ${grapes(225,1262,1.12,one?'#9cc067':'#e3bf55',one?'#e3f2c4':'#fff1c2',u-2.2)}
 ${txt('THE GRAPE',385,1222,30,'mb','#7b776c',1,'start','letter-spacing=4')}${txt(one?'Sauvignon Blanc':'Chardonnay',385,1318,one?76:92,'pf',NAVY,O(u,2.35,.3),'start')}
 ${(one?[['citrus',190],['gooseberry',270]]:[['peach',180],['citrus',190],['often oak',0]]).length?'':''}
 ${one?pill('citrus',475,1425,180,P(u,2.9),G2,'#fff')+pill('flint',655,1425,150,P(u,3.1),G2,'#fff')+pill('smoke',830,1425,170,P(u,3.3),G2,'#fff')
 :pill('peach',475,1425,180,P(u,2.9),'#a8741a','#fff')+pill('some oak',697,1425,240,P(u,3.1),'#a8741a','#fff')}</g>`}
 return r+'</g>'}
function s4(t){const u=t-T.c;let r=`<rect width=1080 height=1920 fill="${NAVY}"/>`;
 r+=up(P(u,.1),txt('How to remember',540,330,104,'pf','#fff'));
 const k1=O(u,.35,.5),k2=O(u,1.9,.5);
 r+=`<g transform="translate(${-(1-k1)*1100} 0)"><rect x=70 y=410 width=940 height=500 rx=44 fill="${G2}"/>${smoke(845,790,t)}<path d="M755 800 q90 60 180 0 l-24 50 h-132z" fill="#2c4d32"/>${txt('Fumé',130,570,120,'pf','#fff',1,'start')}${txt('means “smoky”',130,655,54,'mb','#d8efc0',1,'start')}${up(P(u,.95),txt('Think smoky, flinty',130,770,46,'mo','#fff',1,'start')+txt('Loire Sauvignon Blanc.',130,830,46,'mo','#fff',1,'start'))}</g>`;
 r+=`<g transform="translate(${(1-k2)*1100} 0)"><rect x=70 y=950 width=940 height=500 rx=44 fill="#b67d1d"/>${village(838,1215)}${txt('Fuissé',130,1110,120,'pf','#fff',1,'start')}${txt('is a village',130,1195,54,'mb','#ffe9b8',1,'start')}${up(P(u,2.5),txt('Think Burgundy,',130,1310,46,'mo','#fff',1,'start')+txt('so Chardonnay.',130,1370,46,'mo','#fff',1,'start'))}</g>`;
 return r}
function s5(t){const u=t-T.d,w=Math.sin(t*3)*1.2;let r=`<rect width=1080 height=1920 fill="${CREAM}"/><circle cx=540 cy=1010 r=${480+u*12} fill="#ead9b3" opacity=.65 />`;
 r+=up(P(u,.1),txt('Save this',540,350,140,'pf',NAVY)+txt('for your WSET exam',540,440,58,'mb',RED));
 r+=bottle(310,1330,.9,'#4f7a52',G2,L1,w-1.5)+bottle(770,1330,.9,'#b08a35','#a8741a',L2,-w+1.5);
 r+=pill('Sauvignon Blanc',310,1405,410,P(u,.5),G2,'#fff')+pill('Chardonnay',770,1405,320,P(u,.7),'#a8741a','#fff');
 r+=up(P(u,1.0),txt('@vinoprep_app',540,1525,44,'mb',NAVY));
 return r}
const VIDEO={end:T.end,cuts:[T.a,T.b,T.c,T.d],scenes:[s1,mapScene,mapScene,s4,s5],pops:[1.8,4.6,6.0,6.2,6.4,9.5,11.2,11.4,13.8,15.3,18.9,19.1],
 after(t){const l=S.querySelector('.lo');if(l){const k=io((t-T.a-.25)/1.3);l.style.strokeDasharray='1000 1000';l.style.strokeDashoffset=1000*(1-k)}}};
