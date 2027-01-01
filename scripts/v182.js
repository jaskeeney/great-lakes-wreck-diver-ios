// v1.8.2 — original game lessons, pressure checkpoints, persisted deco preferences,
// course incident limits, and actual simulated gas sharing. Not a real training system.
function init182(){
 const prev=obj18(career.v182);
 career.v182={lessons:obj18(prev.lessons),termination:obj18(prev.termination),lastDeco:prev.lastDeco&&typeof prev.lastDeco==='object'?prev.lastDeco:null};
 // Recognize retained terminating equipment incidents from pre-update logs where possible.
 for(const d of diveLog)if(d.training&&Number.isInteger(d.trainingCourse)&&d.incidents?.some(e=>['freeflow','suit','buddy'].includes(e.id)))career.v182.termination[d.trainingCourse]=true;
 saveCareer();
}
init182();
const lessonIds182=[0,2];
function lesson182(id,done){
 const nitrogen=id===2, title=nitrogen?'Understand your NDL':'Read your pressure gauge';
 let content=nitrogen?
 '<p><b>NDL = no-decompression limit.</b> It is an estimate of the time remaining at the current conditions before required decompression stops. Depth, time and previous exposure affect it.</p><p>Air and nitrox contain different amounts of nitrogen. At the same depth, nitrox generally extends NDL because it contains less nitrogen, but increased oxygen limits usable depth. It is not a way to dive deeper.</p><div class="callout"><b>Compare game NDL at the same fictional depth</b><div class="planMeta"><div>Air<b>'+formatTime(simEstimate(gasBy('air'),50))+'</b></div><div>EAN32<b>'+formatTime(simEstimate(gasBy('ean32'),50))+'</b></div></div>These arcade times are not real limits.</div><h3>What does SIM NDL tell you?</h3>':
 '<p><b>PSI is cylinder pressure.</b> Your HUD displays the pressure remaining in the active cylinder. Pressure falls as gas is used; deeper swimming and greater exertion tend to increase consumption.</p><p><b>Bottom sediment and siltouts:</b> disturbed sediment can sharply reduce visibility. In this game, swimming too close to the lakebed builds a visible cloud; the Open Water practical tests steady buoyancy above a clear-water ring. The simulation is not a substitute for professional instruction.</p><p>Tap GAS to see your own and your buddy’s individual cylinder pressures. In the game, check both before descending, at each skill station and before returning. Low gas is a reason to end the mission early, not to rush the wreck objectives.</p><div class="planMeta"><div>Your simulated gauge<b>2400 PSI</b></div><div>Buddy simulated gauge<b>1300 PSI</b></div></div><h3>Whose pressure matters for a team dive?</h3>';
 const choices=nitrogen?['Estimated game time before required stops','How much pressure is left in the cylinder','Maximum depth of the gas']:['Both divers’ current gas supply','Only my own cylinder','Only the buddy’s cylinder'];
 openPanel('<div class="eyebrow">DIVE ACADEMY · GAME LESSON</div><h2>'+title+'</h2>'+content+choices.map((s,i)=>'<button class="choice" id="lesson182_'+i+'">'+s+'</button>').join('')+'<p id="lessonFeedback182" role="status"></p><button class="secondary" id="lessonBack182">Back to academy</button><p><small>Educational concepts only. All numbers and decisions in Great Lakes Wreck Diver are fictional; seek professional instruction for real diving.</small></p>');
 for(let i=0;i<3;i++)$('lesson182_'+i).onclick=()=>{if(i!==0){$('lessonFeedback182').textContent=nitrogen?'Review the meaning of NDL and try again.':'Check both divers’ pressures. Try again.';return}career.v182.lessons[id]=true;saveCareer();done()};
 $('lessonBack182').onclick=academy;
}
const oldQuiz182=showQuiz;showQuiz=function(){if(quizIndex===0&&lessonIds182.includes(training)&&!career.v182.lessons[training]){let id=training;lesson182(id,()=>oldQuiz182());return}oldQuiz182()};
const oldResume182=resumeCourse;resumeCourse=function(id){if(lessonIds182.includes(id)&&!career.v182.lessons[id]&&!earned.includes(id)){lesson182(id,()=>oldResume182(id));return}oldResume182(id)};
function ndlInfo182(){if(mode!=='playing')return;mode='ndlInfo';releaseJoy();boost=false;keys={};openPanel('<div class="eyebrow">GAME COMPUTER · NDL</div><h2>No-decompression limit</h2><div class="walletTotal"><small>SIM NDL</small><strong>'+escCareer($('ndlHUD').textContent)+'</strong></div><p>Estimated game time remaining before mandatory simulated stops. It changes as depth, gas and accumulated game exposure change. Nitrox generally extends NDL at the same depth, but oxygen exposure and gas depth limits still matter.</p><p>DECO means the game has activated required ascent stops. CLEAR means the game stops are complete. NDL is not gas remaining. This is a fictional arcade model, never a real dive plan.</p><button class="primary" id="closeNDL182">Resume dive</button>');$('closeNDL182').onclick=()=>{closePanel();mode='playing';updateHUD()} }
$('ndlInfo182').onclick=ndlInfo182;

function restoreDeco182(){
 const last=career.v182.lastDeco;if(!technical()||!last)return;
 const valid=id=>!!gasBy(id)?.stage&&readyGas(gasBy(id));
 if(valid(last.stage))plannedStage=last.stage;
 if(last.final===null&&oneDecoAllowed())plannedFinal=null;
 else if(valid(last.final)&&last.final!==plannedStage)plannedFinal=last.final;
 else if(!oneDecoAllowed()||plannedFinal)plannedFinal=plannedStage==='ean50'?'oxygen':'ean50';
 if(oneDecoAllowed()&&plannedFinal&&stageCapacity()<2+Number(travelRequired()))plannedFinal=null;
}
const oldLaunch182=launchDive;launchDive=function(){const prev=mode;oldLaunch182();if(prev!=='playing'&&mode==='playing'&&technical()){career.v182.lastDeco={stage:plannedStage,final:plannedFinal};saveCareer()}};
const oldReset182=resetExpansionDive;resetExpansionDive=function(){oldReset182();extraDive.checks182={};extraDive.checkEvents182=[];extraDive.share182=null;extraDive.shareEvents182=[];extraDive.lowWarn182=false};
const oldAvail182=availableIncidents;availableIncidents=function(){return oldAvail182().filter(e=>!(training!==null&&e.abort&&career.v182.termination[training]))};
const oldIncident182=openIncident;openIncident=function(e){if(mode!=='playing'||incidentCurrent||extraDive.share182)return;if(training!==null&&e.abort&&career.v182.termination[training])return;oldIncident182(e);if(mode==='incident'&&training!==null&&e.abort){career.v182.termination[training]=true;saveCareer()}};
const oldMaybe182=maybeIncident;maybeIncident=function(){if(!extraDive.share182)oldMaybe182()};

// Required pressure checks are bound to progress, not just opening the cylinder inventory.
function gasCheckKind182(){return training===0?'open':gearTechnical()?'tech':null}
function checkNeeded182(){
 if(missionAbort||!extraDive.checks182)return null;
 const kind=gasCheckKind182(),seen=extraDive.checks182,s=stageNow(),n=photos.findIndex(v=>!v);
 if(!kind)return null;
 if(!seen.pre)return {id:'pre',label:'Pre-descent pressure check'};
 if(kind==='tech'&&s&&gasBy(s.gas)?.stage&&Math.abs(p.y-s.y)<s.band&&!seen['stop'+stopIndex])return {id:'stop'+stopIndex,label:'Deco gas pressure check · stop '+(stopIndex+1)};
 if(allTasks()&&!seen.return)return {id:'return',label:'Return pressure check'};
 if(!allTasks()&&inRange()){
  if(kind==='open'&&!seen['station'+n])return {id:'station'+n,label:'Skill station '+(n+1)+' · pressure check'};
  if(kind==='tech'&&!seen.arrival)return {id:'arrival',label:'Arrival pressure check'};
  if(kind==='tech'&&overheadRun()&&!extraDive.line&&!seen.entry)return {id:'entry',label:'Pre-entry pressure check'};
 }
 return null;
}
function checkCanProgress182(){let need=checkNeeded182();if(!need)return true;showToast(need.label+' · tap GAS and confirm both pressures.');return false}
function confirmPressure182(need){
 if(!need||missionAbort||checkNeeded182()?.id!==need.id)return false;
 if(buddyRange()>145){showToast('Regroup with '+buddyName+' before confirming both pressures.');return false}
 extraDive.checks182[need.id]=true;
 extraDive.checkEvents182.push({checkpoint:need.id,label:need.label,depth:gameDepth(),time:Math.round(elapsed),playerPsi:Math.ceil(playerSupply182()*30),buddyPsi:Math.ceil(buddySupply182()*30),gas:activeGas,buddyGas:buddy.activeGas});
 showToast(need.label+' confirmed');return true;
}
function returnChecks182(){
 if(missionAbort||!gasCheckKind182())return true;
 const c=extraDive.checks182||{};
 return !!(c.pre&&c.return&&(gasCheckKind182()==='open'?[0,1,2].every(i=>c['station'+i]):c.arrival&&(!overheadRun()||c.entry))&&stopQueue.every((s,i)=>!gasBy(s.gas)?.stage||c['stop'+i]));
}
const oldComplete182=setDrillComplete;setDrillComplete=function(i){if(checkCanProgress182())oldComplete182(i)};
const oldLine182=lineAction;lineAction=function(){if(checkCanProgress182())oldLine182()};$('lineControl').onclick=lineAction;
const oldSignal182=signalBuddy;signalBuddy=function(){if(!allTasks()&&inRange()&&buddyRange()<145&&!checkCanProgress182())return;oldSignal182()};$('signal').onclick=signalBuddy;

// A single donor supplies two simulated consumption streams. Recipient reserves never refill.
function shareState182(){return extraDive.share182||null}
function donorTank182(){return shareState182()?.donor==='buddy'?buddy.tanks:tank}
function playerSupply182(){const share=shareState182();return share?donorTank182()[activeGas]??0:tank[activeGas]??0}
function buddySupply182(){const share=shareState182();return share?donorTank182()[buddy.activeGas]??0:buddy.tanks[buddy.activeGas]??0}
function shareDrill182(){return training!==null&&!allTasks()&&currentDrill()?.kind==='share'&&inRange()}
function donorEligible182(donor){
 const id=donor==='buddy'?buddy.activeGas:activeGas,da=donor==='buddy'?buddy.tanks:tank;
 return !!gasBy(id)&&id===activeGas&&id===buddy.activeGas&&(da[id]??0)>5&&gameDepth()<=modFeet(gasBy(id))&&buddyDepth()<=modFeet(gasBy(id))&&buddyRange()<=145;
}
function startShare182(donor,drill=false){
 if(mode!=='playing'||shareState182()||!donorEligible182(donor))return false;
 if(drill&&(!shareDrill182()||!checkCanProgress182()))return false;
 if(!drill&&((donor==='buddy'?tank[activeGas]:buddy.tanks[buddy.activeGas])>20))return false;
 extraDive.share182={donor,drill,hold:0,station:photos.findIndex(v=>!v)};
 extraDive.shareEvents182.push({donor,drill,depth:gameDepth(),time:Math.round(elapsed),gas:activeGas});
 boost=false;buddy.signal=true;releaseJoy();keys={};
 if(!drill){missionAbort=true;earlyReturn18=false;teamSignal=false;markerChallenge=null;abortReason='Air-sharing emergency · return as a team';if(armed&&!ascentStarted&&!insideOverhead())buildStops()}
 air=playerSupply182();buddy.gas=buddySupply182();showToast(drill?'Practice sharing · stay together at the station.':'Air sharing active · both divers use the donor’s supply. Return to Adventure One.');updateHUD();return true;
}
function shareAction182(){
 if(mode!=='playing')return;
 if(shareState182()){if(shareState182().drill&&tank[activeGas]>0&&buddy.tanks[buddy.activeGas]>0){extraDive.share182=null;air=playerSupply182();buddy.gas=buddySupply182();showToast('Practice stopped. Tap SHARE to retry.');updateHUD()}return}
 if(buddyRange()>145){buddy.signal=true;showToast('Regroup with '+buddyName+' before using the game air-share control.');return}
 if(shareDrill182()){
  if(!checkCanProgress182())return;
  const donor=training===12?'player':'buddy';
  if(!startShare182(donor,true))showToast('Practice requires both divers on matching available game gas.');return;
 }
 const donor=(tank[activeGas]??0)<=(buddy.tanks[buddy.activeGas]??0)?'buddy':'player';
 if(!startShare182(donor,false))showToast('Game air sharing needs a nearby teammate on matching gas with available supply.');
}
$('airShare182').onclick=shareAction182;
const drillSkill182=skillDrills;skillDrills=function(id,round){return drillSkill182(id,round).map(d=>d.title==='Gas sharing'?{...d,kind:'share',hint:'Tap SHARE and remain together for 3 game seconds.'}:d)};
skillLists[12][1][2]='Gas sharing';
for(const id of [3,4,5,6,7,28]){let list=skillLists[id];list[0][2]='Gas sharing'}
const oldAction182=doAction;doAction=function(){if(mode!=='playing')return;if(!allTasks()&&inRange()&&!checkCanProgress182())return;if(shareDrill182()){if(!shareState182())shareAction182();return}oldAction182()};$('photo').onclick=doAction;takePhoto=doAction;
const oldDpv182=dpvCanUse;dpvCanUse=function(){return !shareState182()&&oldDpv182()};
function drainPlayer182(dt,rate){let source=shareState182()?donorTank182():tank;source[activeGas]=Math.max(0,(source[activeGas]??0)-dt*rate);air=playerSupply182()}
const oldBuddyGas182=updateBuddyGas;updateBuddyGas=function(dt){
 const share=shareState182();if(!share){oldBuddyGas182(dt);return}
 // During sharing, gas switches are explicit team switches in GAS.
 buddy.activeGas=activeGas;const g=gasBy(activeGas),depth=buddyDepth(),source=donorTank182(),rate=(.24+.105*(1+depth/34))*g.eff*(g.stage?.68:1);
 source[activeGas]=Math.max(0,(source[activeGas]??0)-dt*rate);air=playerSupply182();buddy.gas=buddySupply182();
 if(share.drill){
  if((tank[activeGas]??0)<=0||(buddy.tanks[buddy.activeGas]??0)<=0){share.drill=false;missionAbort=true;earlyReturn18=false;teamSignal=false;markerChallenge=null;abortReason='Practice became an air-sharing emergency.';if(armed&&!ascentStarted&&!insideOverhead())buildStops();return}
  if(!inRange()||buddyRange()>145)share.hold=0;else share.hold+=dt;
  if(share.hold>=3&&air>5&&buddy.gas>5&&tank[activeGas]>0&&buddy.tanks[buddy.activeGas]>0){
   extraDive.share182=null;air=playerSupply182();buddy.gas=buddySupply182();setDrillComplete(share.station);
  }
 }
};
const oldEndGas182=endGasEmergency;endGasEmergency=function(){
 if(shareState182()){abortReason='Shared gas supply exhausted.';criticalGameOver=Math.max(gameDepth(),buddyDepth())>100;finish(false);return}
 const donor=air<=0?'buddy':'player';
 if(donorEligible182(donor)){
  if(incidentCurrent){saveIncident('Gas exhaustion · emergency team return');mode='playing';$('controls').style.display='block';closePanel()}
  if(mode==='playing'&&startShare182(donor,false))return;
 }
 oldEndGas182();
};
function switchShared182(id){
 if(!canSwitch(id)||!(shareState182()?donorTank182()[id]>0:tank[id]>0))return false;
 if(activeGas!==id){activeGas=id;gasSwitches++;playerSwitchEvents.push({gas:gasBy(id).name,depth:gameDepth(),time:Math.round(elapsed)});if(shareState182()){buddy.activeGas=id;buddy.switches++;buddy.switchEvents.push({gas:gasBy(id).name,depth:buddyDepth(),time:Math.round(elapsed)})}}
 air=playerSupply182();buddy.gas=buddySupply182();return true;
}
openGas=function(){
 if(mode!=='playing')return;
 mode='gas';boost=false;releaseJoy();keys={};
 const need=checkNeeded182(),share=shareState182(),source=share?donorTank182():tank;
 const options=equipped().map(id=>{let g=gasBy(id),ok=canSwitch(id)&&(source[id]??0)>0&&(!need);
  return '<button class="choice '+(id===activeGas?'selected':'')+'" id="switch182_'+id+'" '+(ok?'':'disabled')+'><div class="mixbadge">'+g.code+'</div><div style="flex:1"><strong>'+g.name+(id===activeGas?' · Active':'')+'</strong><small>'+mixedText(g)+' · Game MOD '+modFeet(g)+' ft · '+Math.ceil((source[id]??0)*30)+' PSI</small><div class="track"><div style="width:'+(source[id]??0)+'%"></div></div><small>'+(need?'Confirm both pressures to unlock switching':ok?'Available in this game phase':'Not available in this game phase')+'</small></div></button>'}).join('');
 openPanel('<div class="eyebrow">GAS MANAGEMENT</div><h2>'+(need?need.label:'Cylinder inventory')+'</h2>'+(share?'<div class="callout"><b>SHARED SUPPLY · '+(share.donor==='buddy'?escCareer(buddyName):'You')+' donating</b><br>Both divers are using the same donor cylinder. The gauges below show the shared supply; independent reserves are not refilled.</div>':'')+'<div class="planMeta"><div>Your active supply<b>'+Math.ceil(playerSupply182()*30)+' PSI</b></div><div>'+escCareer(buddyName)+' active supply<b>'+Math.ceil(buddySupply182()*30)+' PSI</b></div></div><p>'+ (need?'Review the two pressures and confirm this checkpoint.':'Review the team’s gas. All switch permissions are fictional game rules.')+'</p>'+options+buddyGasHTML()+'<button class="primary" id="gasResume">'+(need?'Confirm both pressures':'Confirm gas status')+'</button><button class="secondary" id="gasBack182">Resume without confirming</button>');
 const resume=()=>{closePanel();mode='playing';updateHUD()};
 for(const id of equipped())$('switch182_'+id).onclick=()=>{if(mode!=='gas'||need||!switchShared182(id))return;resume();showToast('Game gas switch: '+gasBy(id).name);if(training!==null&&currentDrill()?.kind==='gas'&&inRange()&&buddyRange()<145)setDrillComplete(photos.findIndex(v=>!v))};
 $('gasResume').onclick=()=>{if(need&&!confirmPressure182(need)){resume();return}resume();if(training!==null&&currentDrill()?.kind==='gas'&&inRange()&&buddyRange()<145&&!checkNeeded182())setDrillComplete(photos.findIndex(v=>!v))};
 $('gasBack182').onclick=resume;
};$('switchGas').onclick=openGas;

const oldHud182=updateExpansionHUD;updateExpansionHUD=function(){
 oldHud182();const need=checkNeeded182(),share=shareState182(),low=playerSupply182()<=20||buddySupply182()<=20,drill=shareDrill182();
 showControl181('airShare182',!!share||drill||low);$('switchGas').classList.toggle('gasCheck182',!!need);
 $('airShare182').disabled=!!share&&!share.drill;$('airShare182').innerHTML=share?'SHARING'+(share.drill?' '+Math.min(3,Math.floor(share.hold))+'/3s · STOP':''):'<i>⇄</i> SHARE';
 if(share){$('mixHUD').textContent='SHARED · '+Math.ceil(air)+'%';$('buddyHUD').textContent=buddyName+' · SHARED';$('air').textContent=Math.ceil(air*30)+' PSI';let el=career.v18.minimized?$('compactCritical'):$('extraHUD');el.textContent+=(el.textContent?' · ':'')+'AIR SHARING';}
 if(!missionAbort&&need){$('task').textContent=need.label+' · review your gas and '+buddyName+'’s gas.';$('guidance').textContent=buddyRange()>145?'REGROUP WITH BUDDY':'◉ TAP GAS · CONFIRM BOTH PRESSURES';}
 else if(share?.drill){$('task').textContent='Air-sharing practice · remain together at the station.';$('guidance').textContent='HOLD TOGETHER · '+Math.max(0,Math.ceil(3-share.hold))+'s'}
 else if(drill&&!share){$('task').textContent='Air-sharing practice · use SHARE with your buddy.';$('guidance').textContent='⇄ TAP SHARE'}
 else if(share&&!stageNow()&&!insideOverhead()){$('task').textContent='Air sharing · return to Adventure One together.';}
 if(low&&!share&&!extraDive.lowWarn182){extraDive.lowWarn182=true;showToast('LOW TEAM GAS · review GAS, end the mission, or use SHARE if a donor is available.')}
};
const oldDraw182=drawTeam;drawTeam=function(c){oldDraw182(c);if(shareState182()){c.save();line(c,[[p.x,p.y+2],[(p.x+buddy.x)/2,(p.y+buddy.y)/2+18],[buddy.x,buddy.y+2]],'#f4c76a',3);c.restore()}};
const oldFinish182=finish;finish=function(win){if(win&&!missionAbort&&!returnChecks182()){abortReason='Required game pressure checks not completed.';win=false}oldFinish182(win)};
const oldRecord182=extraRecord;extraRecord=function(win){oldRecord182(win);if(diveLog[0]){diveLog[0].pressureChecks=extraDive.checkEvents182||[];diveLog[0].airShare=extraDive.shareEvents182||[];saveLog18()}};
const oldPlanMetrics182=planMetrics;planMetrics=function(){return (gasCheckKind182()?'<div class="callout"><b>Mandatory team pressure checks</b><br>'+ (training===0?'Before descent, at every skill station and before returning.':'Before descent, at arrival, before entering an overhead route, before return, and at each game deco gas stop.')+' Use GAS and confirm both pressures. Emergency or early returns remain available.</div>':'')+(technical()&&career.v182.lastDeco?'<p>Last-used deco selection restored when compatible. Analyze all cylinders and complete the buddy check again.</p>':'')+oldPlanMetrics182()};
