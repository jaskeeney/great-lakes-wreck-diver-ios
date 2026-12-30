// 1.8.1 — Adventure One, unobstructed camera, original stylized playable cutaways.
// All dimensions/navigation are fictional game geometry, not real wreck plans.
function drawAdventureOne181(c){
 c.save();
 const ink='#183b40',cream='#d9d9b5',roof='#e2e3c8',glass='#193c45',rail='#254a4c';
 line(c,[[200,42],[200,300]],'#ebd9a64f',1.5);
 // Cream hull, rounded stern, raised bow and dark rub rail.
 c.beginPath();c.moveTo(101,22);c.lineTo(304,18);c.lineTo(282,42);c.lineTo(122,44);c.quadraticCurveTo(104,43,101,22);c.closePath();c.fillStyle=cream;c.fill();c.strokeStyle=ink;c.lineWidth=2.2;c.stroke();
 poly(c,[[103,23],[300,19],[296,23],[104,27]],ink);
 line(c,[[122,42],[280,41]],'#728c80',1.3);
 // Recessed rear deck and tubular rails.
 line(c,[[103,20],[108,8],[165,8],[170,20]],rail,2);line(c,[[107,14],[167,14]],rail,1.2);
 for(let x=120;x<166;x+=12)line(c,[[x+4,8],[x,20]],rail,1.25);
 line(c,[[132,8],[136,5],[172,5]],rail,1.8);
 // Cabin and sloped windshield, overhanging roof, cabin flag.
 poly(c,[[166,20],[176,-4],[231,-4],[247,20]],'#dcdcc0',ink,1.25);
 poly(c,[[194,-1],[229,-1],[240,13],[187,13]],glass);
 line(c,[[230,-1],[240,13]],'#819d97',1.2);
 poly(c,[[173,-5],[177,-8],[233,-8],[239,-5],[239,-3],[172,-3]],roof);
 poly(c,[[179,2],[191,2],[191,13],[175,13]],'#ad3539');
 poly(c,[[179,2],[181,2],[191,11],[191,13],[189,13],[178,4]],'#f3e6d0');
 line(c,[[246,18],[251,8],[295,8]],rail,2.1);
 for(let x=257;x<=291;x+=12)line(c,[[x,8],[x-5,19]],rail,1.4);
 line(c,[[249,14],[291,14]],'#385757',.9);
 // Yellow pennant and antenna cluster.
 line(c,[[188,-8],[188,-41]],roof,1.6);ellipse(c,188,-42,1.7,1.7,roof);
 line(c,[[195,-8],[195,-27]],roof,1.25);ellipse(c,195,-28,1.2,1.2,roof);
 line(c,[[185,-33],[191,-33]],roof,1.05);
 poly(c,[[186,-30],[172,-30],[176,-27],[172,-24],[186,-24]],'#d9b663');
 c.font='bold 12px system-ui';c.textAlign='center';c.textBaseline='alphabetic';c.fillStyle=ink;c.fillText('ADVENTURE ONE',202,36);
 c.restore();
}
function interiorScene181(){return mode!=='menu'&&training===null&&penetrationMode!=='exterior'}
function bulkheads181(){return penetrationMode==='cave'?[]:penetrationMode==='limited'?[{x:885,lo:646,hi:754}]:[{x:885,lo:646,hi:754},{x:1190,lo:654,hi:763}]}
function crossesWall181(x,y,nx,ny,wall){
 if((x<wall.x&&nx>=wall.x)||(x>wall.x&&nx<=wall.x)||(x===wall.x&&nx!==wall.x)){
  const fy=x===nx?ny:y+(ny-y)*(wall.x-x)/(nx-x);
  return fy<wall.lo||fy>wall.hi;
 }
 return false;
}
function insideRoute181(x,y){return x>=610&&x<=1500&&y>=590&&y<=790}
function routeMoveAllowed181(x,y,nx,ny,lineReady){
 let was=insideRoute181(x,y),now=insideRoute181(nx,ny);
 if(was!==now){
  const crossing=(x<610&&nx>=610)||(x>=610&&nx<610);
  const fy=crossing&&nx!==x?y+(ny-y)*(610-x)/(nx-x):ny;
  if(!crossing||fy<640||fy>745||!was&&!lineReady)return false;
 }
 if(was&&now&&bulkheads181().some(w=>crossesWall181(x,y,nx,ny,w)))return false;
 return true;
}
function restrictInterior181(x,y){
 if(training!==null||penetrationMode==='exterior')return;
 if(!routeMoveAllowed181(x,y,p.x,p.y,extraDive.line)){p.x=x;p.y=y;p.vx=0;p.vy=0;return}
 if(insideRoute181(p.x,p.y)&&penetrationMode==='limited'&&p.x>1000){p.x=1000;p.vx=0}
}
restrictInterior=restrictInterior181;
function routeLine181(){
 const a=interiorTargets();
 if(penetrationMode==='limited')return [[570,685],[610,690],[a[1].x,a[1].y],[885,700],[a[2].x,a[2].y]];
 if(penetrationMode==='cave')return [[570,685],[610,690],[a[1].x,a[1].y],[a[2].x,a[2].y]];
 return [[570,685],[610,690],[885,700],[a[1].x,a[1].y],[1190,708],[a[2].x,a[2].y]];
}
function drawGuideline181(c){
 if(!extraDive.line)return;
 const pts=routeLine181(),returning=allTasks();
 c.save();line(c,pts,'#080f12db',5.6);line(c,pts,'#efcf7c',2.1);
 // Tiny directional chevrons point toward the exit after task completion or an abort.
 for(let i=1;i<pts.length;i++){
  const [x,y]=pts[i-1],[nx,ny]=pts[i],d=Math.hypot(nx-x,ny-y);
  if(d<55)continue;
  const ux=(nx-x)/d,uy=(ny-y)/d,dir=returning?-1:1;
  for(let j=35;j<d-12;j+=72){
   const px=x+ux*j,py=y+uy*j,ax=ux*dir,ay=uy*dir;
   line(c,[[px-ax*6-ay*4,py-ay*6+ax*4],[px,py],[px-ax*6+ay*4,py-ay*6-ax*4]],'#f4dfa7',1.6);
  }
 }
 for(const w of bulkheads181())ellipse(c,w.x,(w.lo+w.hi)/2,2.6,2.6,'#f6de9a');
 c.restore();
}
function drawWreckInterior181(c,kind){
 c.save();
 const wood=/wood|schooner/i.test(sites[selected].type)||kind===2||kind===4;
 const rim=wood?'#594e3c':'#485653',rimLight=wood?'#8c7755':'#71817a';
 const inner=wood?'#263434':'#263d40',floorColor=wood?'#4b4839':'#34464a';
 // Original cutaway: exterior silhouette and recessed rooms instead of a bright rectangle.
 ellipse(c,1030,824,545,46,'#091d2099');
 poly(c,[[486,707],[525,738],[575,769],[610,790],[1500,790],[1565,734],[1608,711],[1570,793],[1500,821],[618,824],[535,799]],floorColor,rim,3);
 poly(c,[[615,591],[660,557],[845,551],[1010,574],[1260,558],[1459,569],[1500,590],[1500,607],[610,607]],rim,rimLight,2);
 poly(c,[[610,590],[1500,590],[1500,790],[610,790],[610,745],[575,730],[575,656],[610,640]],inner);
 let g=c.createLinearGradient(0,590,0,790);g.addColorStop(0,'#14292ecf');g.addColorStop(.48,'#213b3cb0');g.addColorStop(1,'#14272bbf');
 c.fillStyle=g;c.fillRect(610,590,890,200);
 // Subdued ribs and wall plates keep the divers and line on top visually.
 for(let x=635;x<1500;x+=58){
  line(c,[[x,607],[x+9,636],[x+9,771]],wood?'#6e604b42':'#78958b32',2.5);
  if(!wood){ellipse(c,x+8,624,1.6,1.6,'#a7b1a356');ellipse(c,x+8,758,1.6,1.6,'#a7b1a340')}
 }
 for(let y=638;y<=766;y+=42)line(c,[[620,y],[1490,y]],wood?'#191e2170':'#172f345e',1.1);
 poly(c,[[610,590],[1500,590],[1500,605],[620,605],[610,617]],rim,rimLight,1.3);
 poly(c,[[610,778],[1500,778],[1500,790],[610,790]],rim,rimLight,1.3);
 line(c,[[619,607],[1490,607]],'#b5b29c45',1.5);line(c,[[620,775],[1490,775]],'#a4a58d4e',1.5);
 // Actual game entrance opening: y=640–745. Compartment doors match collision geometry.
 poly(c,[[600,590],[624,590],[624,640],[610,640],[600,630]],rim,rimLight,1.4);
 poly(c,[[600,755],[610,745],[624,745],[624,790],[600,790]],rim,rimLight,1.4);
 line(c,[[608,642],[608,744]],'#b4d6b15e',2);
 poly(c,[[1486,606],[1500,590],[1500,790],[1486,777]],rim,rimLight,1.3);
 for(const w of bulkheads181()){
  poly(c,[[w.x-11,605],[w.x+10,605],[w.x+10,w.lo],[w.x-11,w.lo]],rim,rimLight,1.3);
  poly(c,[[w.x-11,w.hi],[w.x+10,w.hi],[w.x+10,778],[w.x-11,778]],rim,rimLight,1.3);
  line(c,[[w.x-13,w.lo],[w.x+12,w.lo]],'#b3b29888',2.4);line(c,[[w.x-13,w.hi],[w.x+12,w.hi]],'#b3b29888',2.4);
 }
 if(penetrationMode==='limited'){
  c.save();c.setLineDash([5,6]);line(c,[[1000,610],[1000,777]],'#b9a56880',1.4);c.setLineDash([]);c.restore();
 }
 // Recessed windows, wall framing and cargo shapes.
 for(let x of [690,955,1315,1425]){
  c.fillStyle='#101f23b0';c.fillRect(x-28,622,52,24);c.strokeStyle=rimLight+'90';c.lineWidth=1.3;c.strokeRect(x-28,622,52,24);
  line(c,[[x-3,622],[x-3,645]],rimLight+'70',1);
 }
 for(let x of [680,770,1030,1360]){
  poly(c,[[x,766],[x+32,763],[x+46,778],[x,778]],floorColor,rim,1);line(c,[[x+6,770],[x+35,770]],'#99937545',1.1);
 }
 for(let i=0;i<13;i++){let x=640+i*65;line(c,[[x,797],[x+12,817],[x+20,797]],rimLight+'78',1.8)}
 line(c,[[552,745],[523,705],[500,695]],rimLight,3.5);line(c,[[1475,592],[1528,556],[1565,553]],rimLight,3.5);
 if(extraDive.line){line(c,[[612,641],[612,654]],'#d1dba9',2.5);line(c,[[612,729],[612,743]],'#d1dba9',2.5)}
 drawGuideline181(c);c.restore();
}
function drawCaveInterior181(c){
 c.save();
 const top=[[560,541],[635,560],[733,547],[811,563],[918,551],[1017,576],[1111,559],[1220,573],[1360,549],[1515,570],[1555,615],[1500,650],[1500,590],[610,590],[610,640],[575,627]];
 const bottom=[[575,745],[610,745],[610,790],[1500,790],[1500,745],[1560,790],[1550,844],[1420,851],[1300,832],[1180,848],[1030,834],[890,849],[735,832],[612,842],[565,798]];
 c.fillStyle='#1c3437';c.fillRect(610,590,890,200);
 poly(c,top,'#425653','#657467',2);poly(c,bottom,'#465950','#667469',2);poly(c,[[1500,590],[1552,606],[1570,735],[1551,804],[1500,790]],'#40534e','#667469',1.6);
 for(let i=0;i<34;i++){let x=625+i*25;line(c,[[x,597],[x+12,616+rand(i+31)*19]],'#85908330',2);ellipse(c,x,781,8+rand(i+120)*7,3,'#86907a35')}
 drawGuideline181(c);c.restore();
}
function drawInterior181(c,kind){if(penetrationMode==='cave')drawCaveInterior181(c);else drawWreckInterior181(c,kind)}
function drawReturnGuide181(c){
 if(mode==='menu'||!allTasks()||stageNow()||insideOverhead())return;
 c.save();c.setLineDash([5,8]);line(c,[[200,water+16],[200,FLOOR-48]],'#c4dda36a',1.5);c.setLineDash([]);c.restore();
}
function markerLabel181(i){return training!==null?trainingDrills()[i].title:penetrationMode!=='exterior'?interiorNames[i]:active().features[i]}
function drawActiveMarker181(c){
 if(allTasks())return;
 const i=photos.findIndex(v=>!v),q=targets[i];if(!q)return;
 c.save();
 c.strokeStyle='#dbeaa8';c.lineWidth=1.8;c.beginPath();c.arc(q.x,q.y,21+Math.sin(t*4+i)*2,0,Math.PI*2);c.stroke();
 c.setLineDash([4,5]);c.beginPath();c.arc(q.x,q.y,35,0,Math.PI*2);c.stroke();c.setLineDash([]);
 ellipse(c,q.x,q.y,2.6,2.6,'#e6edbd');
 // Objective panel names the task; only a compact station number is needed in the world.
 c.font='bold 10px system-ui';c.textAlign='center';c.fillStyle='#e7efca';c.fillText(String(i+1)+'/3',q.x,q.y-40);
 c.restore();
}
// Keep the swimmer between real HUD and controls. Permit the camera to see above the water
// and below the floor instead of stopping near the bottom and pushing divers under buttons.
let cameraBounds181={at:-Infinity,w:0,h:0,top:0,bottom:0};
function swimBand181(h=H,top,bottom){
 if(!Number.isFinite(top)||top<=0)top=h*(career.v18.minimized?.28:.40);
 if(!Number.isFinite(bottom)||bottom<=top)bottom=h*.80;
 const low=Math.min(h-60,top+56),high=Math.max(60,bottom-48);
 if(high<low)return clamp((top+bottom)*.5,65,h-65);
 return clamp(top+(bottom-top)*.47,low,high);
}
function cameraAnchor181(force=false){
 const now=performance.now();
 if(force||now-cameraBounds181.at>90||cameraBounds181.w!==W||cameraBounds181.h!==H){
  let comp=$('computer').getBoundingClientRect(),joy=$('joy').getBoundingClientRect(),actions=$('diveActions').getBoundingClientRect();
  let top=comp.bottom,bottom=Math.min(joy.top>0?joy.top:Infinity,actions.top>0?actions.top:Infinity);
  if(!Number.isFinite(bottom))bottom=H*.80;
  cameraBounds181={at:now,w:W,h:H,top,bottom};
  const toast=$('toast');if(toast&&Number.isFinite(top)&&top>0)toast.style.top=Math.round(top+7)+'px';
 }
 return {x:W*.50,y:swimBand181(H,cameraBounds181.top,cameraBounds181.bottom)};
}
function cameraGoal181(force=false){
 const a=cameraAnchor181(force);
 return {x:clamp(p.x-a.x,30-a.x,WORLD-30-a.x),y:clamp(p.y-a.y,water-30-a.y,FLOOR+55-a.y)};
}
function trackCamera181(dt){const goal=cameraGoal181(),f=Math.min(1,dt*9);camera.x+=(goal.x-camera.x)*f;camera.y+=(goal.y-camera.y)*f}
function resetCamera181(){cameraBounds181.at=-Infinity;let goal=cameraGoal181(true);camera.x=goal.x;camera.y=goal.y}
const cameraLaunch181=launchDive;launchDive=function(){const prev=mode;cameraLaunch181();if(prev!=='playing'&&mode==='playing')resetCamera181()};
window.addEventListener('resize',()=>{cameraBounds181.at=-Infinity});

// Team follow: keep avatar spacing within existing game team-check radius and pass through doorways.
function buddyDestination181(){
 const s=stageNow(),inside=interiorScene181()&&insideRoute181(p.x,p.y),bi=interiorScene181()&&insideRoute181(buddy.x,buddy.y);
 const off=p.face>0?-105:105;
 let tx=clamp(p.x+off,28,WORLD-28),ty=clamp(p.y+(p.y<water+55?10:28),water+8,FLOOR-27);
 if(s&&Math.abs(p.y-s.y)<s.band)ty=s.y;
 if(interiorScene181()){
  const limit=penetrationMode==='limited'?1000:1500;
  if(inside&&bi){
   let walls=bulkheads181();
   let next=(buddy.x<p.x?walls:[...walls].reverse()).find(w=>(buddy.x<w.x&&p.x>=w.x)||(buddy.x>w.x&&p.x<=w.x));
   if(next){let dir=p.x>buddy.x?1:-1;return {x:next.x+dir*24,y:(next.lo+next.hi)/2}}
   let min=626,max=limit-12;for(const w of walls){if(p.x>=w.x)min=Math.max(min,w.x+12);else max=Math.min(max,w.x-12)}
   tx=clamp(tx,min,max);if(Math.abs(tx-p.x)<70){let alt=clamp(p.x-off,min,max);if(Math.abs(alt-p.x)>Math.abs(tx-p.x))tx=alt}
   ty=clamp(ty,612,767);if(Math.abs(tx-p.x)<55)ty=clamp(p.y+(p.y<692?50:-50),612,767);
  }else if(inside!==bi){
   if(inside){
    if(!extraDive.line)return {x:570,y:690};
    if(buddy.x>=610)return {x:570,y:buddy.y<590?566:810};
    return {x:636,y:690};
   }else{
    let next=[...bulkheads181()].reverse().find(w=>buddy.x>w.x&&p.x<w.x);
    if(next)return {x:next.x-24,y:(next.lo+next.hi)/2};
    return {x:584,y:690};
   }
  }else if(!inside&&!bi&&insideRoute181(tx,ty)){
   if(p.x<610){tx=clamp(Math.min(tx,584),28,WORLD-28);if(Math.abs(tx-p.x)<70)tx=clamp(p.x-105,28,584)}
   if(insideRoute181(tx,ty))ty=p.y<590?568:812;
  }
 }
 return {x:tx,y:ty};
}
function moveBuddy181(dt){
 const target=buddyDestination181(),dx=target.x-buddy.x,dy=target.y-buddy.y,d=Math.hypot(dx,dy),spd=(buddy.signal?320:220)*(1+buddyLevel18()*.035),f=Math.min(spd,d*4),vx=d?dx/d*f:0,vy=d?dy/d*f:0;
 buddy.vx+=(vx-buddy.vx)*Math.min(1,dt*5);buddy.vy+=(vy-buddy.vy)*Math.min(1,dt*5);
 let nx=clamp(buddy.x+buddy.vx*dt,28,WORLD-28),ny=clamp(buddy.y+buddy.vy*dt,water+8,FLOOR-27);
 if(interiorScene181()){
  if(!routeMoveAllowed181(buddy.x,buddy.y,nx,ny,extraDive.line)){
   if(routeMoveAllowed181(buddy.x,buddy.y,buddy.x,ny,extraDive.line)){nx=buddy.x;buddy.vx=0}
   else if(routeMoveAllowed181(buddy.x,buddy.y,nx,buddy.y,extraDive.line)){ny=buddy.y;buddy.vy=0}
   else{nx=buddy.x;ny=buddy.y;buddy.vx=0;buddy.vy=0}
  }
  if(insideRoute181(nx,ny)&&penetrationMode==='limited')nx=Math.min(1000,nx);
 }
 buddy.x=nx;buddy.y=ny;if(Math.hypot(p.x-nx,p.y-ny)<120)buddy.signal=false;updateBuddyGas(dt);
}
moveBuddy=moveBuddy181;
function drawBuddyLabel181(c){
 c.save();c.font='bold 10px system-ui';c.textAlign='center';c.textBaseline='middle';
 const label=buddyName.toUpperCase()+' · '+gasBy(buddy.activeGas).code,width=c.measureText(label).width+12,q=currentTarget();
 const spots=[[buddy.x,buddy.y-37],[buddy.x,buddy.y+29],[buddy.x+(buddy.x>p.x?1:-1)*62,buddy.y-21]];
 const candidate=spots.find(([x,y])=>Math.hypot(x-p.x,y-p.y)>54&&(!q||Math.hypot(x-q.x,y-q.y)>45)&&y>water+5);
 if(candidate){let [x,y]=candidate;x=clamp(x,camera.x+width/2+5,camera.x+W-width/2-5);c.fillStyle='#0a252ad4';c.fillRect(x-width/2,y-8,width,16);c.fillStyle='#efdb9a';c.fillText(label,x,y)}
 c.restore();
}
// Context-driven controls. Persistent LIGHT/BUDDY/GAS always available.
const oldSMBReady181=smbReady;smbReady=function(){return !insideOverhead()&&oldSMBReady181()};
function showControl181(id,visible){
 const b=$(id);if(!b)return;if(b.hidden===visible||b.hidden===undefined){b.hidden=!visible;b.setAttribute('aria-hidden',String(!visible))}let display=visible?'grid':'none';if(b.style.display!==display)b.style.display=display;
}
function controls181(){
 const pending=!allTasks(),n=photos.findIndex(v=>!v),dr=currentDrill();
 const needLine=pending&&overheadRun()&&!extraDive.line&&!missionAbort;
 const lineVisible=needLine&&(inRange()||markerChallenge==='line');
 const smbVisible=!extraDive.smb&&(smbReady()||markerChallenge==='smb');
 const blockedVisibility=insideOverhead()&&(!lightOn||(extraDive.silt||0)>.65);
 const photoVisible=pending&&!needLine&&inRange()&&buddyRange()<145&&!blockedVisibility&&(training===null?n!==1:!['hover','gas','buddy'].includes(dr?.kind));
 const rareVisible=!!rareTarget18&&!rareCaptured18&&!missionAbort;
 showControl181('lineControl',lineVisible);showControl181('smb',smbVisible);showControl181('photo',photoVisible);showControl181('boost',dpvCanUse());showControl181('rarePhoto',rareVisible);
 if(!dpvCanUse())boost=false;
 const pct=Math.min(100,Math.floor(extraDive.markerHold/(career.gear.includes('smbkit')?2:3)*100));
 if(lineVisible)$('lineControl').innerHTML='<i>⌁</i> '+(markerChallenge==='line'?'LINE '+pct+'%':'LINE');
 if(smbVisible)$('smb').innerHTML='<i>↑</i> '+(markerChallenge==='smb'?'SMB '+pct+'%':'SMB');
 if(extraDive.dpvEquipped&&(dpvFault||extraDive.dpvBattery<=0)){
  let el=career.v18.minimized?$('compactCritical'):$('extraHUD');if(!el.textContent.includes('DPV OUT'))el.textContent+=(el.textContent?' · ':'')+'DPV OUT';
 }
 // The simulator's pre-existing travel check and stop prompts take precedence over cosmetic guidance.
 const travelPrompt=travelRequired()&&((!ascentStarted&&activeGas==='travel21'&&p.y>=gameGateY()-10)||(!ascentStarted&&activeGas===plannedBottom&&buddy.activeGas!==plannedBottom&&p.y>=gameGateY()-10)||(activeGas===plannedBottom&&p.y<=gameGateY()+12));
 if(travelPrompt||stageNow())return;
 if(needLine){
  $('task').textContent=training===null?'Reach the route entry and complete the game line challenge.':trainingDrills()[n].title+' · game line challenge';
  const q=currentTarget(),dx=q.x-p.x,dy=q.y-p.y,arrow=Math.abs(dx)>Math.abs(dy)?(dx>0?'→':'←'):(dy>0?'↓':'↑');
  $('guidance').textContent=!inRange()?arrow+' APPROACH THE ENTRY MARKER':markerChallenge==='line'?'⌁ LINE · HOLD POSITION':'⌁ TAP LINE TO BEGIN';
 }else if(interiorScene181()&&allTasks()&&insideOverhead()){
  $('task').textContent=penetrationMode==='cave'?'Follow the highlighted game guideline to the cave exit.':'Follow the highlighted game guideline to the wreck exit.';
  $('guidance').textContent='← FOLLOW LINE TO EXIT'+(!teamSignal?' · CONFIRM BUDDY':'');
 }else if(smbRequired()&&smbVisible&&!extraDive.smb){
  $('task').textContent='Complete the required game SMB challenge with your buddy.';
  $('guidance').textContent=markerChallenge==='smb'?'↑ SMB · HOLD POSITION':'↑ TAP SMB TO BEGIN';
 }else if(interiorScene181()&&!allTasks()&&extraDive.line){
  $('task').textContent=markerLabel181(n)+(n===1?' · signal your buddy':' · document the station');
  if(inRange())$('guidance').textContent=buddyRange()>145?'WAIT FOR YOUR BUDDY':blockedVisibility?'VISIBILITY BLOCKED · CHECK LIGHT AND GAME SILT':n===1?'TAP BUDDY':'PHOTO IN RANGE';
 }
}
const hud181=updateExpansionHUD;updateExpansionHUD=function(){hud181();controls181()};
const computerButton181=$('computerToggle').onclick;$('computerToggle').onclick=function(){computerButton181();cameraBounds181.at=-Infinity};
