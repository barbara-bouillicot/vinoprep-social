// Left Bank or Right Bank, on one map. pr() = same projection as map.js
const LB='#5b2a6e',RB='#a3263f';
const C=BX.c,ZF=8.2;
const smooth=p=>{let d=`M${p[0]}`;for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],e=p[i+1],f=p[i+2]||e;d+=` C${b[0]+(e[0]-a[0])/6} ${b[1]+(e[1]-a[1])/6} ${e[0]-(f[0]-b[0])/6} ${e[1]-(f[1]-b[1])/6} ${e[0]} ${e[1]}`}return d.replace('M'+p[0],'M'+p[0].join(' '))};
function bmap(t,s){const u=t-s,z=lerp(1.0,ZF,io((u-.2)/1.5)),k=io((u-.2)/1.5),sy=850,cx=C[0]-(C[0]-540)*(1-k)/z,cy=C[1]-(C[1]-800)*(1-k)/z;
 const X=p=>[540+(p[0]-cx)*z,sy+(p[1]-cy)*z];const near=k>.97;
 let r=`<rect width=1080 height=1920 fill="#a9c9d6"/><g transform="translate(540 ${sy}) scale(${z}) translate(${-cx} ${-cy})"><path d="${MAP.others}" fill="#d9d5c8"/><path d="${MAP.france}" fill="${CREAM}"/>
 <path d="${smooth(BX.left)}" fill=none stroke="${LB}" stroke-width=${14*O(t,s+2.2,.6)} stroke-linecap=round opacity=.32 /><path d="${smooth(BX.right)}" fill=none stroke="${RB}" stroke-width=${12*O(t,s+6.6,.6)} stroke-linecap=round opacity=.36 />
 ${k>.2?`<path d="${smooth(BX.gir)}" fill=none stroke="#a9c9d6" stroke-width=6.5 stroke-linecap=round /><path d="${smooth(BX.gir2)}" fill=none stroke="#a9c9d6" stroke-width=4 stroke-linecap=round /><path d="${smooth(BX.gar)}" fill=none stroke="#7fb2c8" stroke-width=1.9 stroke-linecap=round /><path d="${smooth(BX.dor)}" fill=none stroke="#7fb2c8" stroke-width=1.7 stroke-linecap=round />`:''}</g>`;
 if(near){const dot=(p,n,a='start',f='#4a4d57',o=1,sz=36)=>{const q=X(p);return `<g opacity=${o}><circle cx=${q[0]} cy=${q[1]} r=9 fill="${f}"/>`+txt(n,q[0]+(a=='start'?20:-20),q[1]+12,sz,'mb',f,1,a)+'</g>'};
  r+=dot(BX.bdx,'Bordeaux','end','#4a4d57',1,38);const o1=O(t,s+2.8),o2=O(t,s+7.2);
  r+=dot(BX.pau,'Pauillac','end',LB,o1)+dot(BX.mar,'Margaux','end',LB,o1)+dot(BX.gra,'Graves','end',LB,o1)+dot(BX.pom,'Pomerol','start',RB,o2)+dot(BX.ste,'St-Émilion','start',RB,o2);
  const g=X(BX.gl),ga=X(BX.gal),d=X(BX.dl);r+=txt('Gironde',g[0],g[1],32,'mo','#2f6f8c',O(t,s+1.7),'middle',`transform="rotate(62 ${g[0]} ${g[1]})"`)+txt('Garonne',ga[0],ga[1],32,'mo','#2f6f8c',O(t,s+1.7),'start')+txt('Dordogne',d[0],d[1]+100,32,'mo','#2f6f8c',O(t,s+1.7),'middle')}
 const two=u>=6.4,v=two?u-6.4:u-1.9,o=two?{n:'Right Bank',g:'Merlot leads',s:'clay and limestone',q:'softer, fruitier',c:RB,cc:'#8e2a4a',ch:'#d88aa0'}:{n:'Left Bank',g:'Cabernet Sauvignon leads',s:'gravel',q:'firmer, more tannin',c:LB,cc:'#4b2a66',ch:'#a98bc4'};
 r+=`<rect width=1080 height=540 fill="url(#top)"/>`+up(two||u>1.9?P(v,.1):1,txt(u<1.9?'Bordeaux':o.n,540,350,140,'pf','#fff'));
 if(v>0.3){const ck=O(v,.8,.45);r+=up(P(v,.4),txt(two?'NORTH OF THE DORDOGNE':'WEST OF THE GARONNE',540,430,42,'mb','#ffe0a8',1,'middle','letter-spacing=4'))+`<g transform="translate(0 ${(1-ck)*620})"><rect x=70 y=1190 width=940 height=340 rx=44 fill="#fff"/>${grapes(205,1300,.92,o.cc,o.ch,v-1)}${txt(o.g,365,1290,two?62:43,two?'pf':'mb',NAVY,1,'start')}${txt('Soil: '+o.s,365,1375,42,'mo',NAVY,O(v,1.5),'start')}${txt('Style: '+o.q,365,1450,42,'mo',NAVY,O(v,1.9),'start')}</g>`}
 return r}
function a1(t){return page(t)+wrap(['Left Bank or','Right Bank?'],540,330,136,'pf',NAVY,'middle',1.08)+bottle(310,1430,1.0,'#3b4a3a',LB,txt('BORDEAUX',0,-262,36,'mb',NAVY)+txt('Left',0,-178,84,'pf',LB)+txt('BANK',0,-126,28,'mb','#6b6558'),-1.5+Math.sin(t*3))+bottle(770,1430,1.0,'#3b4a3a',RB,txt('BORDEAUX',0,-262,36,'mb',NAVY)+txt('Right',0,-178,80,'pf',RB)+txt('BANK',0,-126,28,'mb','#6b6558'),1.5-Math.sin(t*3))}
const a2=t=>bmap(t,2.6);
function a3(t){const u=t-14;const cd=(x,col,a,b,g,i)=>sc(P(u,.3+i*.2),x,900,`<rect x=${x-215} y=560 width=430 height=780 rx=44 fill="${col}"/>`+txt(a,x,680,88,'pf','#fff')+txt('BANK',x,735,38,'mb','#fff',.8)+txt(b,x,1210,b.length>7?64:80,'pf','#fff')+txt(g,x,1275,40,'mb','#fff',.9))+grapes(x,850,1.0,i?'#d06a86':'#8d63ad','#fff',u-.8-i*.2);
 return endcard(t,u,cd(305,LB,'Left','Cabernet','gravel',0)+cd(775,RB,'Right','Merlot','clay, limestone',1)+up(P(u,.9),txt('Practise it on the maps in the app',540,1435,42,'mo',NAVY)))}
const VIDEO={end:18,cuts:[2.6,14],scenes:[a1,a2,a3],pops:[4.6,5.4,9.1,9.9,14.4,14.6]};
