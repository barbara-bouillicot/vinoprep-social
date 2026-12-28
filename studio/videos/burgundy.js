// Burgundy's four quality levels: pyramid built from the bottom up
const LV=[['Regional','about 50%','“Bourgogne”','Grapes from across the region','#7a9a5e'],['Village','about 35%','“Meursault”','One village on the label','#c39a3a'],['Premier Cru','about 10%','“Meursault Premier Cru”','A named better site','#b4602f'],['Grand Cru','about 1%','“Montrachet”','The vineyard name alone','#8a1c35']];
const st=[3.6,7.6,11.6,15.6],yB=1430,H=205;
const seg=(i,dx=0)=>{const y0=yB-i*H,y1=y0-H+10,w=y=>(yB-y)/(4*H),hw=y=>450*(1-w(y));return `M${540-hw(y0)} ${y0} L${540+hw(y0)} ${y0} L${540+hw(y1)} ${y1} L${540-hw(y1)} ${y1}Z`};
const tri=(t,from=0)=>LV.map((l,i)=>{const k=P(t,from+i*.12,.4);return k>0?`<g transform="translate(0 ${(1-k)*-120})" opacity=${c(k)}><path d="${seg(i)}" fill="${l[4]}"/></g>`:''}).join('');
function a1(t){return page(t)+wrap(['Burgundy labels','make sense once','you know this'],540,330,98,'pf',NAVY,'middle',1.18)+tri(t+1,0)+[0,1,2,3].map(i=>txt('?',540,yB-i*H-(i==3?38:62),i==3?70:110,'pf','#fff',.95)).join('')}
function a2(t){let r=page(3);const n=st.filter(s=>t>=s).length-1,cur=Math.max(0,n);
 LV.forEach((l,i)=>{const on=t>=st[i],k=on?P(t,st[i],.45):0;r+=`<path d="${seg(i)}" fill="${on?l[4]:'#d8cdb2'}" opacity=${on&&i!=cur?.55:1} />`;
  if(on&&i<3)r+=sc(k,540,yB-i*H-100,txt(l[0],540,yB-i*H-(i==2?72:80),i==0?72:i==1?64:40,'pf','#fff'))});
 const l=LV[cur],u=t-st[cur];r+=up(P(u,.05),txt(l[0],540,330,128,'pf',l[4]))+up(P(u,.5),txt(l[1]+' of the wine',540,410,50,'mb',NAVY))+
 (u>1.0?up(P(u,1.0),`<rect x=140 y=455 width=800 height=120 rx=24 fill="#fff"/>`+txt(l[2],540,532,cur==2?54:62,'pf',NAVY)):'')+(cur<3&&u>1.7?'':'');
 if(u>1.6)r+=up(P(u,1.6),txt(l[3],540,1525,44,'mb',NAVY));
 return r}
function a3(t){const u=t-20;return endcard(t,u,`<g transform="translate(540 1420) scale(.92) translate(-540 -1430)">${tri(u,.2)}${LV.map((l,i)=>i<3?txt(l[0],540,yB-i*H-(i==2?72:80),i==0?72:i==1?64:40,'pf','#fff',O(u,.8)):'').join('')}</g>`+up(P(u,.9),txt('Grand Cru',745,730,50,'pf',RED,1,'start')+`<path d="M730 715 L590 725" stroke="${RED}" stroke-width=6 />`))}
const VIDEO={end:23.5,cuts:[3.3,20],scenes:[a1,a2,a3],pops:[3.7,4.6,7.7,8.6,11.7,12.6,15.7,16.6,20.4]};
