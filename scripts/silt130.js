'use strict';
// Open-water silt awareness: visual lakebed proximity, motion and gradual recovery.
// The distances, timing and opacity below are strictly arcade units.
function bottomClearance130(){return FLOOR-p.y}
const siltReset130=resetExpansionDive;resetExpansionDive=function(){siltReset130();extraDive.bottomSilt130=0;extraDive.siltPeak130=0;extraDive.siltouts130=0;extraDive.siltWarning130=false};
const siltTick130=tickExpansion;tickExpansion=function(dt){siltTick130(dt);if(mode!=='playing')return;
 const gap=bottomClearance130(),speed=Math.hypot(p.vx,p.vy),close=clamp((112-gap)/85,0,1);
 const moving=clamp((speed-12)/110,0,1),contact=gap<45?.13:0;
 const previous=clamp(num18(extraDive.bottomSilt130,extraDive.silt120||0),0,1);
 // Even slow contact can stir sediment; ordinary swimming away from the bottom clears it.
 const stirring=close*(.48*moving+(gap<45?contact:0));
 const settling=(gap>112?.21:gap>75?.11:.038)*(speed>70?.45:1);
 const amount=clamp(previous+dt*(stirring-settling),0,1);
 extraDive.bottomSilt130=amount;extraDive.siltPeak130=Math.max(extraDive.siltPeak130||0,amount);
 if(extraDive.weather&&Number.isFinite(extraDive.visBase120)){const pulse=training===null?Math.sin(elapsed*.032+selected)*6:0;extraDive.weather.visibility=Math.max(2,Math.round((extraDive.visBase120+pulse)*(1-amount*.97)))}
 if(previous<.72&&amount>=.72){extraDive.siltouts130=(extraDive.siltouts130||0)+1;showToast('SILTOUT · visibility almost gone. Let the virtual sediment settle.')}
 if(amount>.25&&!extraDive.siltWarning130){extraDive.siltWarning130=true;showToast('Sediment disturbed · maintain clearance from the virtual lakebed.')}
 if(amount<.08)extraDive.siltWarning130=false;
};
// Visible sediment cloud develops at the lakebed and expands over the view.
function drawBottomSilt130(c,amount,sx,sy,clock){
 if(amount<.008)return;
 c.save();c.setTransform(DPR,0,0,DPR,0,0);
 const start=clamp(sy+32,0,H+60),radius=Math.max(54,Math.max(W,H)*(.14+amount*.97)),cloud=c.createRadialGradient(sx,start,0,sx,start,radius);
 cloud.addColorStop(0,'rgba(137,121,89,'+Math.min(.9,amount*1.55)+')');
 cloud.addColorStop(.38,'rgba(103,96,74,'+Math.min(.83,amount*1.1)+')');
 cloud.addColorStop(1,'rgba(78,74,58,0)');
 c.fillStyle=cloud;c.fillRect(0,0,W,H);
 // A genuine siltout also obscures the player's light and distant silhouettes.
 c.fillStyle='rgba(76,72,57,'+Math.min(.96,Math.pow(amount,1.65)*.94)+')';c.fillRect(0,0,W,H);
 for(let i=0;i<Math.round(75+amount*185);i++){const x=(rand(i*3+17)*W+clock*(2+rand(i+4)*5))%W,y=(rand(i*7+4)*H-clock*(1+rand(i+8)*2)+H*20)%H;const a=amount*(.12+rand(i+72)*.24),size=1+rand(i+50)*2;c.fillStyle='rgba(208,194,158,'+a+')';c.fillRect(x,y,size,size)}
 c.restore()
}
const siltPaint130=underwater;underwater=function(){siltPaint130();if(mode!=='menu'&&extraDive?.weather)drawBottomSilt130(ctx,extraDive.bottomSilt130||0,p.x-camera.x,FLOOR-camera.y,t)};
const siltHud130=updateHUD;updateHUD=function(){siltHud130();const n=$('siltHUD130');if(!n)return;
 if(mode!=='playing'){n.textContent='';return}
 const level=extraDive.bottomSilt130||0;n.textContent=level>=.72?'⚠ SILTOUT · VISIBILITY CRITICAL':level>=.15?'SILT DISTURBED · '+Math.round(level*100)+'%':bottomClearance130()<112?'SEDIMENT ZONE · maintain clearance':'';n.className=level>=.72?'danger':level>=.15?'warn':'';
};
const siltAct130=doAction;doAction=function(){if(mode==='playing'&&!allTasks()&&!missionAbort&&(extraDive.bottomSilt130||0)>=.72){showToast('Game visibility blocked. Allow the sediment to settle before surveying.');return}siltAct130()};$('photo').onclick=doAction;takePhoto=doAction;
const siltBuddy130=signalBuddy;signalBuddy=function(){if(mode==='playing'&&!allTasks()&&training===null&&photos.findIndex(v=>!v)===1&&inRange()&&(extraDive.bottomSilt130||0)>=.72){buddy.signal=true;teamSignal=true;showToast('Team signal received. Survey photo must wait until the silt clears.');return}siltBuddy130()};$('signal').onclick=signalBuddy;
// Open Water practicum: keep the buoyancy station just above the virtual lakebed.
const siltDrill130=skillDrills;skillDrills=function(id,round){const d=siltDrill130(id,round);if(id===0&&round%4===2&&d[1])d[1]={...d[1],kind:'hover',title:'Silt prevention · buoyancy hover',hold:5,hint:'Hover at the clear-water ring above the game lakebed for 5 game seconds.'};return d};
const siltLaunch130=launchDive;launchDive=function(){const previous=mode;siltLaunch130();if(previous!=='playing'&&mode==='playing'&&training===0&&courseDone(0)%4===2){targets=targets.map(q=>({...q}));targets[1].y=FLOOR-135;extraDive.siltPractice130=true;saveDive110(true);updateHUD()}};
const siltComplete130=setDrillComplete;setDrillComplete=function(i){if(mode==='playing'&&!missionAbort&&(extraDive.bottomSilt130||0)>=.72){holdProgress=0;showToast('Siltout blocks this game survey or skill checkpoint.');return}if(training===0&&trainingDrills()[i]?.title.startsWith('Silt prevention')&&((extraDive.bottomSilt130||0)>=.15||bottomClearance130()<112)){holdProgress=0;showToast('Hold at the clear-water training ring without stirring sediment.');return}siltComplete130(i)};
const siltExam130=exam18;exam18=function(id,n,kind='cert'){const out=siltExam130(id,n,kind);if(id===0&&kind==='cert'&&out.length>1){const right='Maintain clear-water buoyancy and avoid disturbing the virtual lakebed',choices=shuffle18([right,'Swim faster against the sediment','Ignore worsening visibility']);out[1]=['Which game behavior helps prevent a siltout?',choices,choices.indexOf(right),'Sediment disturbance reduces visibility. Practice controlled buoyancy and clearance in the game.']}return out};
const siltRecord130=recordDive;recordDive=function(win){const before=recorded;siltRecord130(win);if(!before&&recorded&&diveLog[0]){diveLog[0].siltouts130=extraDive.siltouts130||0;diveLog[0].siltPeak130=Math.round(100*(extraDive.siltPeak130||0));saveLog18()}};
