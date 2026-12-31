// 1.9 — measured gas, one-step deco switches, practice retakes and directional lighting.
career.v19={lastBack:typeof career.v19?.lastBack==='string'?career.v19.lastBack:null,retakes:obj18(career.v19?.retakes),skillRecent:obj18(career.v19?.skillRecent)};
saveCareer();
function restoreBack19(){
 const id=career.v19?.lastBack,g=nominalGas19(id),d=active().depth;
 if(!g||g.stage||g.travel||!readyGas(g)||d>modFeet(g))return;
 const band=gasRanges.find(x=>x[0]===id);
 if(g.h>0&&(!band||d<band[1]))return;
 plannedBottom=id;
}
const launch19=launchDive;launchDive=function(){const prev=mode;launch19();if(prev!=='playing'&&mode==='playing'){career.v19.lastBack=plannedBottom;saveCareer()}};
const reset19=resetExpansionDive;resetExpansionDive=function(){reset19();extraDive.buddyLight19=true;extraDive.lightPractice19=null;extraDive.practice19=!!retake19;};
function decoKey19(s,i){while(i>0&&stopQueue[i-1]?.gas===s.gas)i--;return 'deco'+i+'_'+s.gas}
function decoVerified19(s,i){
 if(!gasBy(s.gas)?.stage||missionAbort||!gasCheckKind182())return true;
 return !!extraDive.checks182?.[decoKey19(s,i)];
}
function decoCandidate19(){
 let s=stageNow();return s&&gasBy(s.gas)?.stage&&Math.abs(p.y-s.y)<s.band?s:null;
}
function mixText19(id){let m=measured19?.[id]||getFill(id);return m.o+'% O₂ · '+m.h+'% He'}
function pressure19(id,b=false){return Math.ceil(((b?buddy.tanks:tank)[id]??0)*30)}
function verifySwitch19(s){
 if(!s||mode!=='gas'||stageNow()!==s||!canSwitch(s.gas)||buddyRange()>145||!buddyAtStop(s))return false;
 const id=s.gas,m=nominalGas19(id),f=measured19?.[id],shared=shareState182();
 if(!f||!analyzed.has(id)||Math.abs(f.o-m.o)>1||Math.abs(f.h-m.h)>1)return false;
 if(shared?!(donorTank182()[id]>0):!(tank[id]>0&&buddy.tanks[id]>0))return false;
 const key=decoKey19(s,stopIndex),already=extraDive.checks182[key]===true&&activeGas===id&&buddy.activeGas===id;
 if(already)return true;
 if(!switchShared182(id))return false;
 if(buddy.activeGas!==id){buddy.activeGas=id;buddy.switches++;buddy.switchEvents.push({gas:gasBy(id).name,depth:buddyDepth(),time:Math.round(elapsed)})}
 buddy.gas=buddySupply182();
 extraDive.checks182[key]=true;
 extraDive.checkEvents182.push({checkpoint:key,label:'Verified & switched · '+m.name,depth:gameDepth(),time:Math.round(elapsed),playerPsi:pressure19(id),buddyPsi:pressure19(id,true),gas:id,buddyGas:id,oxygen:f.o,helium:f.h,shared:!!shared});
 showToast('Verified mix and pressure · switched to '+m.name);return true;
}
// Replaces the separate deco pressure confirmation and subsequent switch.
openGas=function(){
 if(mode!=='playing')return;
 mode='gas';boost=false;releaseJoy();keys={};
 const need=checkNeeded182(),share=shareState182(),source=share?donorTank182():tank,s=decoCandidate19();
 const canDeco=!!s&&canSwitch(s.gas)&&buddyAtStop(s)&&(share?donorTank182()[s.gas]>0:tank[s.gas]>0&&buddy.tanks[s.gas]>0);
 const needsDeco=!!s&&(activeGas!==s.gas||buddy.activeGas!==s.gas||!decoVerified19(s,stopIndex));
 const deco=needsDeco?'<div class="callout"><b>Verify &amp; switch · '+gasBy(s.gas).name+'</b><p>Planned '+mixedText(nominalGas19(s.gas))+'<br>Analyzed '+mixText19(s.gas)+' · Game MOD '+modFeet(gasBy(s.gas))+' ft</p><div class="planMeta"><div>Your cylinder<b>'+pressure19(s.gas)+' PSI</b></div><div>'+escCareer(buddyName)+' cylinder<b>'+pressure19(s.gas,true)+' PSI</b></div></div><p>'+(share?'Sharing: both divers use the donor’s verified cylinder. ':'')+'Team cylinder labels use the analyzed game mix. '+(canDeco?'Both are in the game switch band.':'Regroup in the marked game stop band.')+'</p><button class="primary" id="confirmSwitch19" '+(canDeco?'':'disabled')+'>Confirm &amp; switch gas</button></div>':'';
 const options=equipped().map(id=>{const g=gasBy(id),ok=!g.stage&&canSwitch(id)&&(source[id]??0)>0&&!need;return '<button class="choice '+(id===activeGas?'selected':'')+'" id="switch182_'+id+'" '+(ok?'':'disabled')+'><div class="mixbadge">'+g.code+'</div><div style="flex:1"><strong>'+g.name+(id===activeGas?' · Active':'')+'</strong><small>Analyzed '+mixText19(id)+' · Game MOD '+modFeet(g)+' ft · '+Math.ceil((source[id]??0)*30)+' PSI</small><div class="track"><div style="width:'+(source[id]??0)+'%"></div></div><small>'+(g.stage?'Use the verified switch at the game stop':ok?'Available in this game phase':'Not available in this game phase')+'</small></div></button>'}).join('');
 openPanel('<div class="eyebrow">GAS MANAGEMENT</div><h2>'+(need?need.label:'Cylinder inventory')+'</h2>'+(share?'<div class="callout"><b>SHARED SUPPLY · '+(share.donor==='buddy'?escCareer(buddyName):'You')+' donating</b><br>Both divers use the donor’s cylinder. Independent reserves are not refilled.</div>':'')+'<div class="planMeta"><div>Your active supply<b>'+Math.ceil(playerSupply182()*30)+' PSI</b></div><div>'+escCareer(buddyName)+' active supply<b>'+Math.ceil(buddySupply182()*30)+' PSI</b></div><div>Your back gas<b>'+pressure19(plannedBottom)+' PSI</b></div><div>'+escCareer(buddyName)+' back gas<b>'+pressure19(plannedBottom,true)+' PSI</b></div></div>'+(need?'<p>Review the independent back-gas pressures and confirm this checkpoint.</p>':'')+deco+options+buddyGasHTML()+'<button class="primary" id="gasResume">'+(need?'Confirm both back-gas pressures':'Confirm gas status')+'</button><button class="secondary" id="gasBack182">Resume without confirming</button>');
 const resume=()=>{closePanel();mode='playing';updateHUD()};
 if(needsDeco)$('confirmSwitch19').onclick=()=>{if(!verifySwitch19(s)){showToast('Game switch unavailable. Verify the mix, pressure and team position.');return}resume()};
 for(const id of equipped())$('switch182_'+id).onclick=()=>{if(mode!=='gas'||need||gasBy(id).stage||!switchShared182(id))return;resume();showToast('Game gas switch: '+gasBy(id).name);if(training!==null&&currentDrill()?.kind==='gas'&&inRange()&&buddyRange()<145)setDrillComplete(photos.findIndex(v=>!v))};
 $('gasResume').onclick=()=>{if(need&&!confirmPressure182(need)){resume();return}resume();if(training!==null&&currentDrill()?.kind==='gas'&&inRange()&&buddyRange()<145&&!checkNeeded182())setDrillComplete(photos.findIndex(v=>!v))};
 $('gasBack182').onclick=resume;
};$('switchGas').onclick=openGas;
const gasPlan19=planMetrics;planMetrics=function(){return (career.v19.lastBack?'<p>Last-used back gas: '+escCareer(nominalGas19(career.v19.lastBack)?.name||'Unknown')+' · reused when compatible with this game mission.</p>':'')+gasPlan19()};
const hud19=updateExpansionHUD;updateExpansionHUD=function(){hud19();const s=decoCandidate19();if(s&&(activeGas!==s.gas||buddy.activeGas!==s.gas||!decoVerified19(s,stopIndex))&&!checkNeeded182()){$('task').textContent='Game stop '+(stopIndex+1)+' · verify '+gasBy(s.gas).name+' mix and pressure, then switch.';$('guidance').textContent='◉ TAP GAS · CONFIRM & SWITCH';$('switchGas').classList.add('gasCheck182')}};

// Earned courses remain dimmer but may be reviewed or repeated for free.
let retake19=null;
const done19=courseDone;courseDone=function(i){return retake19?.id===i?retake19.round:done19(i)};
const academyBase19=academy;
academy=function(){
 retake19=null;training=null;const rows=[0,dryCourse,adventureCourse,1,2,3,4,5,6,7,...[10,11,12,13,14,15,16,17,24,18,22,19,20,21,23,25,26,27,28,29,30,31,32,33,34]].map(i=>{
 const c=courses[i],ok=courseEligible(i),cost=courseCost(i),finished=earned.includes(i);
 return '<button class="course '+(finished?'earned19':'')+'" id="course19_'+i+'" '+(!ok?'disabled':'')+'><div><b>'+c.name+'</b><small>'+courseProgressText(i)+'</small><small>'+(!ok?'Needs: '+courseMissing(i).join(' · '):c.desc)+'</small>'+(i===28?'<small class="recommend19">'+(earned.includes(12)?'✓ Recommended Rescue Diver completed':'Recommended first: Rescue Diver (not required)')+'</small>':'')+'</div><span>'+(finished?'✓ Earned · Review':!ok?'🔒 '+credit(cost):cost?credit(cost):'Resume')+'</span></button>'}).join('');
 openPanel('<button class="close" id="closeAcademy" aria-label="Close">×</button><div class="eyebrow">VIRTUAL CERTIFICATIONS</div><h2>Dive academy</h2><div class="walletInline"><b>'+credit(career.balance)+'</b><button class="secondary" id="academyWallet">Career wallet</button></div><p>Successful logged dives: <b>'+academyProgress.logged+'</b> · Over 100 ft: <b>'+academyProgress.deepLogged+'</b> · Cave exploration: <b>'+(academyProgress.caveLogged||0)+'</b></p><p>Complete theory and practical game skills. Earned credentials can be reviewed or retaken for free.</p>'+rows+'<button class="secondary" id="records19">Practical skill records</button><p><small>Virtual game credentials only. Not actual SDI/TDI certification.</small></p>');
 $('closeAcademy').onclick=closePanel;$('academyWallet').onclick=()=>openCareer('academy');$('records19').onclick=openSkillRecords;
 for(let i=0;i<courses.length;i++)$('course19_'+i).onclick=()=>{if(earned.includes(i))retakeMenu19(i);else if(courseEligible(i))startQuiz(i)};
};$('academy').onclick=academy;$('navAcademy').onclick=academy;
function retakeMenu19(i){
 if(!earned.includes(i)){academy();return}
 const r=COURSE_RULES[i],saved=career.v19.retakes[i],round=Math.min(r.dives,Math.max(0,Math.floor(saved?.round||0)));
 openPanel('<button class="close" id="retakeBack19">×</button><div class="eyebrow">EARNED CREDENTIAL · FREE PRACTICE</div><h2>'+courses[i].name+'</h2><p>Credential stays earned. Retakes and practice do not pay graduation rewards. Successful training dives still count toward experience.</p><button class="choice" id="review19">Review theory</button>'+(r.dives?'<h3>Practice a training dive</h3><select class="v18form" id="practiceRound19">'+r.lessons.map((v,k)=>'<option value="'+k+'">Dive '+(k+1)+' · '+escCareer(v)+'</option>').join('')+'</select><button class="choice" id="practice19">Start selected practice dive</button>':'<button class="choice" id="practice19">Repeat surface lab</button>')+'<button class="primary" id="fullRetake19">Retake full course</button>'+(saved?.theory===true&&round<r.dives?'<button class="secondary" id="resumeRetake19">Resume full retake · dive '+(round+1)+' / '+r.dives+'</button>':'')+'<button class="secondary" id="retakeAcademy19">Back to academy</button>');
 $('retakeBack19').onclick=$('retakeAcademy19').onclick=academy;
 $('review19').onclick=()=>{retake19={id:i,mode:'review',round:0};baseStartQuiz(i)};
 $('practice19').onclick=()=>{let n=r.dives?Number($('practiceRound19').value||0):0;retake19={id:i,mode:'practice',round:clamp(Math.floor(n),0,Math.max(0,r.dives-1))};resumeCourse(i)};
 $('fullRetake19').onclick=()=>{retake19={id:i,mode:'full',round:0};career.v19.retakes[i]={round:0,theory:false};saveCareer();baseStartQuiz(i)};
 if(saved?.theory===true&&round<r.dives)$('resumeRetake19').onclick=()=>{retake19={id:i,mode:'full',round};resumeCourse(i)};
}
const summary19=quizSummary;quizSummary=function(){
 if(!retake19||retake19.id!==training){summary19();return}
 const passed=quizRight===quizzes[training].length,id=training,review=retake19.mode==='review';
 openPanel('<div class="eyebrow">FREE THEORY REVIEW</div><h2>'+quizRight+' / '+quizzes[training].length+' correct</h2><p>'+(passed?'Review passed. Your existing credential is unchanged.':'Review the question explanations and try again.')+'</p><button class="primary" id="quizResultNext">'+(passed?(review?'Back to academy':'Continue to practical training'):'Retry theory')+'</button><button class="secondary" id="quizBack">Back to academy</button>');
 $('quizBack').onclick=academy;$('quizResultNext').onclick=()=>{if(!passed){baseStartQuiz(id);return}if(review){academy();return}career.v19.retakes[id]={round:0,theory:true};saveCareer();resumeCourse(id)};
};
const resume19=resumeCourse;resumeCourse=function(i){if(retake19?.id===i&&!COURSE_RULES[i].dives){training=i;trainingPassed=true;if(i===2){nitroxLab();return}surfacePractice19(i);return}resume19(i)};
function surfacePractice19(i){let qs=exam18(i,3),n=0;function render(){let q=qs[n];openPanel('<div class="eyebrow">FREE SURFACE LAB · '+(n+1)+'/3</div><h2>'+courses[i].name+'</h2><p>'+q[0]+'</p>'+q[1].map((a,k)=>'<button class="choice" id="surface19_'+k+'">'+a+'</button>').join('')+'<p id="surfaceFeedback19"></p><button class="secondary" id="surfaceExit19">Back to academy</button>');$('surfaceExit19').onclick=academy;for(let k=0;k<3;k++)$('surface19_'+k).onclick=()=>{if(k!==q[2]){$('surfaceFeedback19').textContent=q[3]||'Review the scenario and try again.';return}if(++n<qs.length)render();else{career.v19.retakes[i]={round:0,theory:true,complete:true};saveCareer();academy()}}}render()}
const baseRecord19=recordDive;recordDive=function(win){const prior=recorded,r=retake19; baseRecord19(win);if(prior||!recorded||!r||r.id!==training)return;if(diveLog[0]){diveLog[0].practice=true;diveLog[0].retakeMode=r.mode;saveLog18()}if(win&&r.mode==='full'){r.round++;career.v19.retakes[r.id]={round:r.round,theory:true};saveCareer()}};
const end19=finish;finish=function(win){
 const r=retake19,was=recorded,id=training;end19(win);
 if(was||!r||r.id!==id||mode!=='ended')return;
 const success=!!diveLog[0]?.success,done=r.mode==='practice'||r.round>=COURSE_RULES[id].dives;
 $('next').textContent=success?(done?'Return to academy':'Continue free retake'): 'Retry practice dive';
 $('next').onclick=()=>{if(success&&done){academy();return}mode='menu';resumeCourse(id)};
 $('finishMenu').onclick=()=>{retake19=null;menu()};
};
const plan19=plan;plan=function(isTraining=false){if(!isTraining)retake19=null;plan19(isTraining)};
const courseStart19=startQuiz;startQuiz=function(i){if(earned.includes(i)){retakeMenu19(i);return}retake19=null;courseStart19(i)};


// A distinct upside-down Regina silhouette: keel uppermost, propeller near stern, broken steel hull.
const wreck19=wreck;wreck=function(c,kind){
 if(kind!==5){wreck19(c,kind);return}
 c.save();c.translate(610,815);ellipse(c,380,12,500,40,'#06191e99');
 poly(c,[[-112,-4],[-70,-32],[-24,-108],[80,-146],[647,-154],[750,-142],[854,-66],[884,-10],[822,6],[15,9]],'#465451','#87948a',3);
 poly(c,[[-20,-110],[86,-146],[650,-154],[750,-142],[834,-80],[740,-100],[84,-108]],'#7c8574','#a3a38a',2);
 for(let x=32;x<820;x+=48){line(c,[[x,-116],[x+4,-24]],'#2d3c3b',3);for(let y=-90;y<-12;y+=24)ellipse(c,x,y,2,2,'#a7a393')}
 for(let y=-76;y<-8;y+=21)line(c,[[-48,y],[831-((y<-40)?32:0),y-4]],'#64716a',2);
 poly(c,[[320,-15],[325,-65],[362,-90],[386,-45],[416,-54],[442,-91],[480,-71],[487,-14]],'#071b22','#a39979',3);
 line(c,[[-95,-8],[-138,-15],[-160,-38]],'#858575',8);ellipse(c,-151,-35,22,8,'#a5aa8e');ellipse(c,-151,-35,8,25,'#8c937f');
 for(let i=0;i<24;i++){let x=200+rand(i+180)*650,y=5+rand(i+516)*24;poly(c,[[x,y],[x+13,y-7],[x+26,y-3],[x+20,y+5]],'#7a6f56','#93816b',1)}
 c.restore();
};
// Directional darkness uses a separate transparent mask, preserving underlying wreck geometry.
function darkness19(){const w=extraDive.weather;return mode!=='menu'&&!!w&&(w.night||w.visibility<=22||training===13||currentDrill()?.title==='Low visibility'||insideOverhead()||((training!==null&&overheadRun())&&gameDepth()>8))}
const baseVis19=drawVisibility;drawVisibility=function(c){if(!darkness19())baseVis19(c)};
let maskCanvas19=null,maskContext19=null;
function beamMask19(c,x,y,angle,reach,spread){
 c.save();c.translate(x,y);c.rotate(angle);
 c.globalCompositeOperation='destination-out';
 let g=c.createRadialGradient(0,0,0,0,0,reach);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(.65,'rgba(0,0,0,.98)');g.addColorStop(1,'rgba(0,0,0,0)');
 c.beginPath();c.moveTo(0,0);c.arc(0,0,reach,-spread,spread);c.closePath();c.fillStyle=g;c.fill();
 let halo=c.createRadialGradient(0,0,0,0,0,30);halo.addColorStop(0,'rgba(0,0,0,.9)');halo.addColorStop(1,'rgba(0,0,0,0)');c.beginPath();c.arc(0,0,30,0,Math.PI*2);c.fillStyle=halo;c.fill();c.restore();
}
const sea19=underwater;underwater=function(){
 sea19();if(!darkness19())return;
 if(!maskCanvas19){maskCanvas19=document.createElement('canvas');maskContext19=maskCanvas19.getContext('2d')}
 let m=maskContext19;const dw=Math.max(1,Math.round(W*DPR)),dh=Math.max(1,Math.round(H*DPR));if(maskCanvas19.width!==dw||maskCanvas19.height!==dh){maskCanvas19.width=dw;maskCanvas19.height=dh}
 m.setTransform(DPR,0,0,DPR,0,0);m.clearRect(0,0,W,H);m.globalCompositeOperation='source-over';
 const startY=clamp(water-camera.y,0,H);m.fillStyle='rgba(0,5,11,.985)';m.fillRect(0,startY,W,H-startY);
 const w=extraDive.weather,reach=clamp(105+w.visibility*3.5-(extraDive.silt||0)*65,85,270),a=clamp(p.vy/230,-.68,.68);
 if(lightOn)beamMask19(m,p.x-camera.x+p.face*25,p.y-camera.y+1,p.face<0?Math.PI-a:a,reach,insideOverhead()?.37:.42);
 if(extraDive.buddyLight19!==false){const face=buddy.vx<-6?-1:buddy.vx>6?1:(buddy.face19||p.face);buddy.face19=face;const angle=clamp(buddy.vy/230,-.62,.62);beamMask19(m,buddy.x-camera.x+face*23,buddy.y-camera.y+1,face<0?Math.PI-angle:angle,reach*.82,.4)}
 m.globalCompositeOperation='source-over';ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(maskCanvas19,0,0);ctx.restore();
};
