// Rebuilds map.js. Run once in a folder with: npm i world-atlas topojson-client d3-geo d3-shape
const fs=require('fs'),t=require('topojson-client');
(async()=>{const d=await import('d3-geo');const sh=await import('d3-shape');
const w=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-10m.json'));
const fc=t.feature(w,w.objects.countries).features;
const p=d.geoConicConformal().parallels([44,49]).rotate([-3,0]).center([0,46.6]).scale(5600).translate([540,800]);
p.clipExtent([[-900,-900],[2000,2500]]);
const g=d.geoPath(p).digits(1);
const fr=fc.find(f=>f.properties.name==='France');
// keep metropolitan polygons
fr.geometry.coordinates=fr.geometry.coordinates.filter(c=>{const [x,y]=d.geoCentroid({type:'Polygon',coordinates:c});return x>-6&&x<10&&y>41&&y<52});
const others=fc.filter(f=>['Spain','Italy','Switzerland','Germany','Belgium','Luxembourg','United Kingdom','Andorra','Netherlands','Austria'].includes(f.properties.name));
const L=a=>sh.line().curve(sh.curveCatmullRom)(a.map(([y,x])=>p([x,y])));
const loire=[[44.84,4.22],[45.05,3.9],[45.55,4.22],[46.04,4.07],[46.48,3.98],[46.8,3.45],[46.98,3.16],[47.18,3.02],[47.283,2.945],[47.41,2.92],[47.69,2.63],[47.86,2.2],[47.9,1.9],[47.75,1.55],[47.59,1.33],[47.41,.98],[47.4,.69],[47.26,-.08],[47.38,-.55],[47.33,-1.1],[47.21,-1.55],[47.27,-2.2]];
const saone=[[47.45,5.4],[47.1,5.25],[46.78,4.87],[46.56,4.92],[46.31,4.84],[45.98,4.75],[45.76,4.83],[45.52,4.85],[44.93,4.88],[44.5,4.7],[44.1,4.75],[43.8,4.63],[43.4,4.75]];
const pt=(y,x)=>p([x,y]).map(v=>+v.toFixed(1));
fs.writeFileSync('map.js','const MAP='+JSON.stringify({france:g(fr),others:others.map(f=>g(f)).filter(Boolean).join(' '),loire:L(loire),saone:L(saone),A:pt(47.283,2.96),B:pt(46.278,4.73),Paris:pt(48.857,2.35),Tours:pt(47.39,.69),Lyon:pt(45.76,4.84),Nantes:pt(47.22,-1.55),Dijon:pt(47.32,5.04),Macon:pt(46.31,4.83)}));
const bb=g.bounds(fr);console.log(bb,fs.statSync('map.js').size,p([2.96,47.283]),p([4.73,46.278]));
})();
