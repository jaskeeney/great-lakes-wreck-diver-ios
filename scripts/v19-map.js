// Hand-generalized geographic shoreline paths, based on NOAA GLERL-55 Fig. 1.
// Approximate recreational-game regional marker placement only; not navigation/GPS.
const lakeShapes19={
 'Lake Superior':[[330,455],[358,440],[385,422],[409,404],[431,390],[454,383],[477,370],[499,357],[508,333],[521,327],[535,320],[530,339],[548,330],[559,310],[564,298],[573,289],[588,304],[605,300],[620,306],[638,311],[652,306],[670,311],[678,333],[687,356],[700,374],[724,383],[744,380],[756,382],[748,412],[760,422],[772,436],[762,455],[770,467],[785,476],[772,489],[751,479],[744,491],[758,501],[786,506],[778,515],[754,511],[747,488],[727,487],[714,488],[696,486],[681,493],[665,494],[652,504],[638,499],[630,494],[611,498],[604,490],[598,473],[582,465],[568,459],[552,474],[555,451],[568,433],[590,424],[592,417],[576,416],[558,421],[541,435],[525,443],[507,454],[486,464],[466,466],[448,476],[429,483],[414,476],[405,478],[414,458],[405,449],[389,453],[369,459],[350,466],[334,465]],
 'Lake Michigan':[[566,667],[574,640],[588,614],[602,585],[619,563],[631,551],[630,574],[618,593],[610,611],[595,635],[583,663],[588,689],[584,713],[576,738],[569,765],[574,791],[569,817],[568,848],[578,873],[583,896],[600,911],[623,906],[644,892],[660,866],[671,830],[674,802],[665,776],[656,750],[662,727],[655,710],[672,688],[678,668],[681,650],[689,645],[692,632],[702,625],[712,615],[706,642],[710,656],[718,636],[721,618],[729,604],[742,598],[754,585],[752,570],[763,570],[771,558],[750,558],[738,548],[722,552],[709,545],[694,547],[675,545],[660,560],[649,575],[641,592],[630,617],[620,638],[605,661],[591,680],[585,681],[583,697]],
 'Lake Huron':[[752,570],[777,563],[793,548],[810,548],[824,552],[833,543],[849,548],[862,544],[879,551],[892,548],[905,556],[920,543],[933,552],[947,539],[953,548],[966,548],[977,551],[992,544],[1004,553],[1012,568],[1025,582],[1038,593],[1044,607],[1054,617],[1071,645],[1050,644],[1045,635],[1035,634],[1038,647],[1049,661],[1043,668],[1025,661],[1013,654],[1001,651],[993,646],[981,649],[967,633],[964,616],[947,607],[943,624],[956,641],[970,653],[974,665],[966,680],[950,698],[946,719],[952,741],[953,759],[943,779],[922,794],[909,797],[902,783],[897,754],[893,736],[884,719],[872,709],[858,713],[845,723],[833,737],[822,749],[811,738],[813,718],[827,708],[838,690],[848,671],[850,644],[847,626],[834,613],[817,599],[801,589],[788,575],[772,575],[760,572]],
 'Lake Erie':[[835,909],[850,892],[861,884],[874,877],[890,881],[905,887],[918,875],[941,858],[954,845],[967,831],[983,824],[1002,829],[1023,830],[1043,826],[1063,820],[1085,809],[1108,801],[1118,809],[1129,796],[1130,811],[1116,825],[1099,840],[1077,855],[1058,868],[1035,884],[1010,895],[984,903],[963,918],[942,928],[918,930],[901,936],[888,932],[875,928],[864,920],[851,919]],
 'Lake Ontario':[[1068,765],[1085,741],[1103,724],[1121,717],[1146,709],[1172,704],[1193,694],[1205,680],[1221,687],[1232,683],[1247,673],[1266,677],[1281,673],[1302,661],[1319,645],[1335,630],[1353,613],[1364,599],[1362,610],[1346,627],[1328,645],[1315,663],[1297,678],[1285,695],[1289,716],[1279,733],[1261,743],[1245,757],[1219,760],[1201,766],[1188,759],[1166,755],[1141,760],[1121,766],[1101,775],[1084,773]]
};
const islands19=[[[510,375],[521,366],[541,360],[554,353],[549,361],[529,374],[517,381]],[[697,397],[704,393],[716,397],[710,401]],[[819,549],[826,543],[838,549],[832,555]],[[850,555],[860,549],[869,553],[866,558]],[[881,558],[891,554],[900,562],[911,556],[924,561],[934,556],[942,571],[940,583],[923,582],[913,574],[899,572],[886,568]],[[677,582],[686,577],[693,580],[690,588],[681,589]],[[688,615],[693,620],[689,626],[684,622]],[[871,917],[878,913],[885,919],[879,923]]];
const mapPins19=[
 [950,587],[585,748],[874,648],[416,457],[1220,698],[752,566],[903,753],[899,738],[1092,824],[746,575],[756,484],[868,638],[773,510],[679,471],[951,595],[866,625],[880,639],[640,768],[884,695],[878,688],[657,770],[901,732],[577,791],[886,660],[865,620],[945,586],[891,675],[958,586],[624,858],[589,706],[877,647],[1190,718],[1232,705],[1218,714],[743,485],[1081,835],[883,660],[878,665],[851,636],[932,568],[642,727],[1201,708],[896,745],[888,726],[588,792],[371,444],[655,745],[1238,711],[1067,845],[720,483],[899,752]
];
const mapLabels19=[['Lake Superior',575,394],['Lake Michigan',614,765],['Lake Huron',895,677],['Lake Erie',997,867],['Lake Ontario',1183,741]];
const stateLabels19=[['ONTARIO',1042,470],['MINNESOTA',372,539],['WISCONSIN',506,695],['MICHIGAN',729,741],['ILLINOIS',514,872],['INDIANA',710,907],['OHIO',835,934],['PENNSYLVANIA',1124,913],['NEW YORK',1238,809],['U.S.',790,840],['CANADA',1055,548]];
const boundaryLines19=[[[395,477],[420,529],[475,550],[527,558],[550,568],[570,555],[591,557],[619,578]],[[402,900],[580,900]],[[671,890],[715,895],[782,891],[835,900]],[[780,890],[780,953]],[[1115,861],[1115,950]],[[1136,818],[1160,822],[1160,862],[1330,862]],[[335,457],[485,392],[575,373],[655,427],[746,490],[790,515],[848,545],[891,580],[930,615],[928,699],[904,801],[903,845],[884,874],[951,892],[1052,860],[1125,803],[1120,771],[1180,751],[1250,714],[1360,600]]];
const mapRect19={x:300,y:260,w:1080,h:700};
let mapView19={zoom:1,dx:0,dy:0,lake:'All',chosen:null};
function mapTransform19(x,y){return [(x-mapRect19.x)*mapView19.zoom+mapView19.dx,(y-mapRect19.y)*mapView19.zoom+mapView19.dy]}
function clampMap19(){const z=mapView19.zoom;mapView19.dx=clamp(mapView19.dx,mapRect19.w*(1-z),0);mapView19.dy=clamp(mapView19.dy,mapRect19.h*(1-z),0)}
function mapZoom19(z,x=mapRect19.w/2,y=mapRect19.h/2){const old=mapView19.zoom;z=clamp(z,1,5);mapView19.dx=x-(x-mapView19.dx)*z/old;mapView19.dy=y-(y-mapView19.dy)*z/old;mapView19.zoom=z;clampMap19();drawMap19()}
function mapLakeSelect19(lake){
 mapView19.lake=lake;mapView19.chosen=null;
 if(lake==='All'){mapView19.zoom=1;mapView19.dx=mapView19.dy=0}
 else {const shape=lakeShapes19[lake],xs=shape.map(p=>p[0]),ys=shape.map(p=>p[1]),z=clamp(Math.min(mapRect19.w/(Math.max(...xs)-Math.min(...xs)+120),mapRect19.h/(Math.max(...ys)-Math.min(...ys)+100)),1,4);mapView19.zoom=z;mapView19.dx=mapRect19.w/2-((Math.max(...xs)+Math.min(...xs))/2-mapRect19.x)*z;mapView19.dy=mapRect19.h/2-((Math.max(...ys)+Math.min(...ys))/2-mapRect19.y)*z;clampMap19()}
 drawMap19();renderMapList19();
}
function drawMap19(){
 const canvas=$('greatLakesChart19');if(!canvas)return;
 const c=canvas.getContext('2d'),dpr=2,ww=mapRect19.w,hh=mapRect19.h;
 if(canvas.width!==ww*dpr||canvas.height!==hh*dpr){canvas.width=ww*dpr;canvas.height=hh*dpr}
 c.setTransform(dpr,0,0,dpr,0,0);c.fillStyle='#203c3c';c.fillRect(0,0,ww,hh);
 c.save();c.translate(mapView19.dx,mapView19.dy);c.scale(mapView19.zoom,mapView19.zoom);c.translate(-mapRect19.x,-mapRect19.y);
 // Survey reference grid and subtle land texture.
 for(let x=300;x<1400;x+=120)line(c,[[x,260],[x,960]],'#65817b28',.8);
 for(let y=270;y<960;y+=120)line(c,[[300,y],[1380,y]],'#65817b28',.8);
 for(const [name,path] of Object.entries(lakeShapes19)){poly(c,path,name===mapView19.lake?'#245866':'#174650','#78aeb0',1.5);if(name===mapView19.lake)poly(c,path,null,'#a8d5ce',2.5)}
 for(const p of islands19)poly(c,p,'#203c3c','#739695',1);
 c.save();c.setLineDash([5,4]);for(let i=0;i<boundaryLines19.length;i++)line(c,boundaryLines19[i],i===boundaryLines19.length-1?'#c4c78b84':'#9eb4a145',i===boundaryLines19.length-1?1.5:1);c.restore();
 c.fillStyle='#9db3ab';c.textAlign='center';c.font='bold 21px system-ui';for(const [s,x,y] of stateLabels19)c.fillText(s,x,y);
 c.fillStyle='#a7cccd';c.font='italic bold 29px system-ui';for(const [s,x,y] of mapLabels19)c.fillText(s,x,y);
 c.fillStyle='#a0bcba';c.font='17px system-ui';c.fillText('Georgian Bay',1014,621);c.fillText('Green Bay',598,616);c.fillText('Lake St. Clair',887,834);
 c.restore();
 // Draw fixed-size marker dots above chart, using rough region coordinates.
 const radius=mapView19.zoom>2?13:10;
 for(let i=0;i<sites.length;i++){if(mapView19.lake!=='All'&&!sites[i].lake.startsWith(mapView19.lake))continue;const [x,y]=mapTransform19(...mapPins19[i]);if(x<-20||y<-20||x>ww+20||y>hh+20)continue;
 c.beginPath();c.arc(x,y,radius+(mapView19.chosen===i?4:0),0,Math.PI*2);c.fillStyle=completed[i]?'#a7e2a9':siteEligible(i)?'#edf4df':'#929f9b';c.fill();c.lineWidth=mapView19.chosen===i?4:2.5;c.strokeStyle=mapView19.chosen===i?'#e9c87d':'#12333e';c.stroke();
 }
 c.fillStyle='#d9e7b7';c.textAlign='center';c.font='bold 22px system-ui';c.fillText('N',ww-41,29);line(c,[[ww-41,42],[ww-41,77]],'#e5edc9',3);poly(c,[[ww-41,38],[ww-49,56],[ww-33,56]],'#e5edc9');
 if(mapView19.chosen!==null){const i=mapView19.chosen,[x,y]=mapTransform19(...mapPins19[i]);c.font='bold 20px system-ui';let name=sites[i].name,w=c.measureText(name).width+20;const left=clamp(x-w/2,5,ww-w-5),top=clamp(y-40,5,hh-30);c.fillStyle='#0b2229ed';c.fillRect(left,top,w,29);c.fillStyle='#edf5d7';c.textAlign='center';c.fillText(name,left+w/2,top+21)}
}
function chooseMapWreck19(i){if(!sites[i])return;mapView19.chosen=i;drawMap19();const s=sites[i],h=HISTORY18[i];$('mapSelected19').innerHTML='<div class="callout"><div class="eyebrow">'+escCareer(s.lake)+'</div><h3>'+escCareer(s.name)+'</h3><p>'+s.depth+' ft · '+(completed[i]?'✓ Surveyed':siteEligible(i)?'Available':'🔒 '+requiredCertLabel(i))+'</p><p>'+escCareer(h[4])+'</p><button class="primary" id="mapWreckPlan19">'+(siteEligible(i)?'Plan dive':'View certification requirements')+'</button><button class="secondary" id="mapWreckHistory19">Full wreck history</button></div>';
 $('mapWreckPlan19').onclick=()=>{selected=i;renderDashboard18();plan(false)};$('mapWreckHistory19').onclick=()=>{selected=i;renderDashboard18();viewModel()};
}
function renderMapList19(){
 const list=sites.map((s,i)=>({s,i})).filter(x=>mapView19.lake==='All'||x.s.lake.startsWith(mapView19.lake));
 $('mapLakeFilter19').value=mapView19.lake;
 $('mapProgress19').innerHTML=Object.keys(lakePorts).map(l=>{let [n,total]=lakeCount18(l);return '<button class="mapLake19 '+(mapView19.lake===l?'selected':'')+'" id="lake19_'+l.replaceAll(' ','')+'"><b>'+l.replace('Lake ','')+'</b><span>'+n+'/'+total+' · '+(career.v18.bonuses[l]?'✓ Bonus paid':credit(LAKE_BONUS18[l]))+'</span></button>'}).join('');
 for(const l of Object.keys(lakePorts))$('lake19_'+l.replaceAll(' ','')).onclick=()=>mapLakeSelect19(l);
 $('mapSelected19').innerHTML='';$('mapWreckList19').innerHTML='<h3>'+ (mapView19.lake==='All'?'All wrecks':mapView19.lake+' wrecks')+' · '+list.length+'</h3>'+list.map(({s,i})=>'<button class="choice mapWreck19" id="mapSite19_'+i+'"><span class="mapDot19" style="background:'+(completed[i]?'#a7e2a9':siteEligible(i)?'#edf4df':'#929f9b')+'"></span><span><b>'+escCareer(s.name)+'</b><small>'+escCareer(s.lake)+' · '+s.depth+' ft</small></span><strong>›</strong></button>').join('');
 for(const {i} of list)$('mapSite19_'+i).onclick=()=>{chooseMapWreck19(i);try{$('mapSelected19').scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}};
}
openMap=function(){
 mapView19={zoom:1,dx:0,dy:0,lake:'All',chosen:null};
 openPanel('<button class="close" id="mapClose">×</button><div class="eyebrow">GREAT LAKES · EXPEDITION CHART</div><h2>Choose your expedition</h2><div class="mapLegend19"><span><i style="background:#a7e2a9"></i> Surveyed</span><span><i style="background:#edf4df"></i> Available</span><span><i style="background:#929f9b"></i> Locked</span></div><div class="mapFrame19"><canvas id="greatLakesChart19" aria-label="Interactive Great Lakes game map"></canvas><div class="mapTools19"><button id="mapMinus19" aria-label="Zoom out">−</button><button id="mapPlus19" aria-label="Zoom in">+</button><button id="mapReset19">Reset</button></div></div><p class="mapNote19">Pinch or drag · tap a wreck marker or choose it below. Generalized shorelines and approximate regional markers; not for navigation.</p><select class="v18form" id="mapLakeFilter19"><option>All</option>'+Object.keys(lakePorts).map(l=>'<option>'+l+'</option>').join('')+'</select><div class="mapProgress19" id="mapProgress19"></div><div id="mapSelected19"></div><div id="mapWreckList19"></div><button class="secondary" id="mapBack">Back to Explore</button><p class="mapNote19">Shoreline reference: NOAA GLERL-55, Figure 1. Wreck locations are approximate game regions, not verified coordinates.</p>');
 $('mapClose').onclick=$('mapBack').onclick=closePanel;$('mapLakeFilter19').onchange=()=>mapLakeSelect19($('mapLakeFilter19').value);
 $('mapMinus19').onclick=()=>mapZoom19(mapView19.zoom/1.4);$('mapPlus19').onclick=()=>mapZoom19(mapView19.zoom*1.4);$('mapReset19').onclick=()=>mapLakeSelect19('All');
 const c=$('greatLakesChart19'),pts=new Map(),pos=e=>{const r=c.getBoundingClientRect();return [(e.clientX-r.left)/r.width*mapRect19.w,(e.clientY-r.top)/r.height*mapRect19.h]};
 let tap=null,pinch=null;
 c.addEventListener('pointerdown',e=>{try{c.setPointerCapture(e.pointerId)}catch(x){}let p=pos(e);pts.set(e.pointerId,p);tap=pts.size===1?{p,moved:false}:null;if(pts.size===2){const [a,b]=[...pts.values()];pinch={dist:Math.hypot(a[0]-b[0],a[1]-b[1]),center:[(a[0]+b[0])/2,(a[1]+b[1])/2]}}});
 c.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;let old=pts.get(e.pointerId),p=pos(e);pts.set(e.pointerId,p);if(pts.size===2&&pinch){let [a,b]=[...pts.values()],dist=Math.hypot(a[0]-b[0],a[1]-b[1]),center=[(a[0]+b[0])/2,(a[1]+b[1])/2];if(pinch.dist>0){mapZoom19(mapView19.zoom*dist/pinch.dist,pinch.center[0],pinch.center[1]);mapView19.dx+=center[0]-pinch.center[0];mapView19.dy+=center[1]-pinch.center[1];clampMap19();drawMap19()}pinch={dist,center};tap=null}else if(pts.size===1){if(tap&&Math.hypot(p[0]-tap.p[0],p[1]-tap.p[1])>12)tap.moved=true;mapView19.dx+=p[0]-old[0];mapView19.dy+=p[1]-old[1];clampMap19();drawMap19()}});
 c.addEventListener('pointerup',e=>{const wasTap=tap&&!tap.moved&&pts.size===1;pts.delete(e.pointerId);pinch=null;if(wasTap){const [x,y]=pos(e),candidates=mapPins19.map((v,i)=>{const [a,b]=mapTransform19(...v);return {i,d:Math.hypot(a-x,b-y)}}).filter(o=>mapView19.lake==='All'||sites[o.i].lake.startsWith(mapView19.lake)).sort((a,b)=>a.d-b.d);if(candidates[0]?.d<29){chooseMapWreck19(candidates[0].i)}}tap=null});
 c.addEventListener('pointercancel',()=>{pts.clear();tap=pinch=null});
 c.addEventListener('wheel',e=>{e.preventDefault();const [x,y]=pos(e);mapZoom19(mapView19.zoom*(e.deltaY>0?.87:1.15),x,y)},{passive:false});
 drawMap19();renderMapList19();
};$('expeditionMap').onclick=openMap;
