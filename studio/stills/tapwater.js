// Student life: tasting note for tap water
const row=(k,v,y)=>txt(k,470,y,30,'mb','#8a8578',1,'start','letter-spacing=3')+wrap(v,470,y+50,42,'pf',NAVY,'start',1.18);
const SLIDES=[()=>`<rect width=1080 height=1350 fill="${CREAM}"/>`+wrap(['WSET students','drinking tap water'],540,150,96,'pf',NAVY,'middle',1.1)+
`<rect x=60 y=340 width=960 height=900 rx=44 fill="#fff"/><circle cx=250 cy=790 r=165 fill="#dcebf0"/>
<path d="M160 610 L340 610 L318 980 Q316 996 300 996 L200 996 Q184 996 182 980Z" fill="#fff" stroke="#9fb0b8" stroke-width=8 /><path d="M168 690 L332 690 L315 972 Q314 986 300 986 L200 986 Q186 986 185 972Z" fill="#a9d3e2" opacity=.85 /><path d="M190 720 L202 930" stroke="#fff" stroke-width=10 stroke-linecap=round opacity=.8 />`+
row('APPEARANCE',['Clear, very pale'],430)+row('NOSE',['Clean. Light intensity.','A hint of pipe.'],580)+row('PALATE',['Dry, no tannin,','light body'],785)+row('FINISH',['Short'],990)+`<path d="M470 1085 H960" stroke="#e6e1d4" stroke-width=4 />`+
txt('CONCLUSION',470,1132,30,'mb','#8a8578',1,'start','letter-spacing=3')+txt('Acceptable quality',470,1190,54,'pf',RED,1,'start')+txt('@vinoprep_app',540,1305,34,'mb',NAVY)];
