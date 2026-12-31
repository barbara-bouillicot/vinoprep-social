// Rebuilds map_es.js (Spain, river Ebro, simplified Rioja zones). Run once in a folder with: npm i world-atlas topojson-client d3-geo d3-shape
const fs=require('fs'),t=require('topojson-client');
(async()=>{const d=await import('d3-geo');const sh=await import('d3-shape');
const w=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-10m.json'));const fc=t.feature(w,w.objects.countries).features;
const mk=()=>d.geoConicConformal();
const pf=mk().parallels([44,49]).rotate([-3,0]).center([0,46.6]).scale(5600).translate([540,800]);
const q=(y,x)=>pf([x,y]).map(v=>+v.toFixed(1));
const PT={reims:q(49.2,4.0),alsace:q(48.15,7.35),paris:q(48.857,2.35),bordeaux:q(44.84,-.58),loire:q(47.35,0.3),rhone:q(44.6,4.85),burgundy:q(47.05,4.85),provence:q(43.5,6.2),languedoc:q(43.5,3.0),normandy:q(49.1,0.1),brittany:q(48.2,-2.9),veneto:q(45.5,11.4),venice:q(45.44,12.33),friuli:q(46,13.2),massif:q(45.2,2.6),colmar:q(48.08,7.36)};
console.log(JSON.stringify(PT));
const p=mk().parallels([37,43]).rotate([3.7,0]).center([0,40]).scale(5200).translate([540,600]);p.clipExtent([[-300,-300],[1400,1500]]);
const g=d.geoPath(p).digits(1),n=k=>fc.find(f=>f.properties.name==k);
const L=(a,c)=>(c?sh.line().curve(sh.curveCatmullRomClosed).digits(1):sh.line().curve(sh.curveCatmullRom).digits(1))(a.map(([y,x])=>p([x,y])));
const ebro=[[43.0,-4.19],[42.82,-3.6],[42.76,-3.2],[42.687,-2.947],[42.59,-2.85],[42.555,-2.76],[42.49,-2.64],[42.495,-2.57],[42.475,-2.445],[42.45,-2.28],[42.33,-1.93],[42.25,-1.85],[42.2,-1.75],[42.06,-1.6],[41.66,-.88],[41.25,-.03],[41.37,.3],[41.23,.55],[40.81,.52],[40.72,.87]];
const alta=[[42.67,-2.97],[42.59,-2.83],[42.545,-2.75],[42.48,-2.64],[42.48,-2.57],[42.465,-2.44],[42.36,-2.42],[42.31,-2.68],[42.40,-2.93],[42.54,-3.06]];
const ala=[[42.585,-2.80],[42.64,-2.74],[42.615,-2.55],[42.54,-2.40],[42.49,-2.42],[42.505,-2.57],[42.505,-2.63],[42.555,-2.74]];
const ori=[[42.50,-2.36],[42.50,-2.18],[42.38,-1.92],[42.25,-1.68],[42.07,-1.62],[42.0,-1.85],[42.14,-2.12],[42.28,-2.34],[42.42,-2.38]];
const pt=(y,x)=>p([x,y]).map(v=>+v.toFixed(1));
const ES={spain:g(n('Spain')),others:['Portugal','France','Morocco','Andorra','Algeria'].map(k=>n(k)&&g(n(k))).filter(Boolean).join(' '),ebro:L(ebro),alta:L(alta,1),ala:L(ala,1),ori:L(ori,1),pt:{haro:pt(42.577,-2.846),logrono:pt(42.466,-2.445),alfaro:pt(42.18,-1.75),madrid:pt(40.417,-3.70),barcelona:pt(41.385,2.17),centre:pt(42.4,-2.35),rioja:pt(42.4,-2.4)}};
fs.writeFileSync('map_es.js','const ES='+JSON.stringify(ES)+';\n');console.log(JSON.stringify(ES.pt),fs.statSync('map_es.js').size)})()
