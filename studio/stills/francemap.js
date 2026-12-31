// Student life: the map of France in a WSET student's head
const X=p=>[540+(p[0]-530)*1.02,820+(p[1]-790)*1.02];
const tag=(s,px,py,col=RED,w=0)=>{const [x,y]=X([px,py]);w=w||s.length*23+60;return `<rect x=${x-w/2} y=${y-32} width=${w} height=64 rx=32 fill="${col}"/>`+txt(s,x,y+12,34,'mb','#fff')};
const note=(l,px,py,z=33)=>{const [x,y]=X([px,py]);return wrap(l,x,y,z,'mo','#5d5a52','middle',1.2)};
const SLIDES=[()=>`<rect width=1080 height=1350 fill="#a9c9d6"/><g transform="translate(540 820) scale(1.02) translate(-530 -790)"><path d="${MAP.others}" fill="#d9d5c8"/><path d="${MAP.france}" fill="${CREAM}" stroke="#fff" stroke-width=5 class=nv /><path d="${MAP.loire}" fill=none stroke="#3b87ab" stroke-width=5 stroke-linecap=round /><path d="${MAP.saone}" fill=none stroke="#5a9fbd" stroke-width=4 stroke-linecap=round /></g>
<rect width=1080 height=270 fill="${NAVY}"/>`+txt('France, according to',540,115,84,'pf','#fff')+txt('a WSET student',540,215,84,'pf','#f0cf7a')+
tag('Champagne',655,520,'#a8741a')+tag('Alsace',835,632,G2)+tag('Loire',335,735,G2)+tag('Burgundy',680,745)+tag('Bordeaux',330,950)+tag('Rhône',685,950)+
tag('Provence',785,1062,'#b8404f')+note(['Paris: change','trains here'],592,608)+note(['cider,','skip'],330,568)+note(['not on','the exam'],178,616,28)+note(['probably','cows?'],515,865)+txt('@vinoprep_app',540,1318,34,'mb',NAVY)];
