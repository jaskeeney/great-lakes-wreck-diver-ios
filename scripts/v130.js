'use strict';
// Deep expeditions retain old scuba site IDs and add an abstract extreme-depth
// diver activity and an ROV-only protected memorial. All layouts are original
// schematic game scenes, not underwater maps or real dive procedures.
const raw130=obj18(old111.v130);
const deep130=state111.v130={
 fitzUnlocked:raw130.fitzUnlocked===true,
 records:obj18(raw130.records),
 scubaAwards:obj18(raw130.scubaAwards),
 log:Array.isArray(raw130.log)?raw130.log.slice(0,100):[],
 run:raw130.run&&typeof raw130.run==='object'?raw130.run:null
};
const remote130=[
 {id:'ashen-keel',name:'Ashen Keel',depth:370,lake:'Fictional Lake Superior',logged:100,variant:0,mode:'diver'},
 {id:'coldwater-merchant',name:'Coldwater Merchant',depth:395,lake:'Fictional Lake Huron',logged:100,variant:1,mode:'diver'},
 {id:'blackstone-freight',name:'Blackstone Freight',depth:420,lake:'Fictional Lake Michigan',logged:200,variant:2,mode:'diver'},
 {id:'silver-compass',name:'Silver Compass',depth:445,lake:'Fictional Lake Superior',logged:200,variant:3,mode:'diver'},
 {id:'deepwater-marquette',name:'Deepwater Marquette',depth:470,lake:'Fictional Lake Superior',logged:200,variant:4,mode:'diver'},
 {id:'last-horizon',name:'Last Horizon',depth:500,lake:'Fictional Lake Ontario',logged:200,variant:5,mode:'diver'},
 {id:'fitzgerald',name:'SS Edmund Fitzgerald',depth:530,lake:'Lake Superior',logged:0,variant:6,mode:'rov',memorial:true}
];
const DEEP_CERTS130=Array.from({length:41},(_,i)=>i),ADV_TRIMIX130=7;
const getRemote130=id=>remote130.find(s=>s.id===id);
const certCount130=()=>DEEP_CERTS130.filter(i=>earned.includes(i)).length;
function fitzUnlock130(){if(!deep130.fitzUnlocked&&certCount130()===DEEP_CERTS130.length){deep130.fitzUnlocked=true;saveCareer()}return deep130.fitzUnlocked}
function remoteEligible130(id){const s=getRemote130(id);return !!s&&(s.memorial?fitzUnlock130():earned.includes(ADV_TRIMIX130)&&earned.includes(dryCourse)&&academyProgress.logged>=s.logged)}
function deepReq130(s){return s.memorial?'All 41 virtual certifications · '+certCount130()+'/41':('Advanced Trimix + Dry Suit'+(s.logged?' · '+s.logged+' qualifying scuba dives':''))}
const previousSite130=siteEligible;siteEligible=function(i){return previousSite130(i)&&(!sites[i]?.deep130||academyProgress.logged>=sites[i].deepLogged130)};
const previousReq130=requiredCertLabel;requiredCertLabel=function(i){const s=sites[i];return s?.deep130?('Advanced Trimix + Dry Suit'+(s.deepLogged130?' · '+s.deepLogged130+' qualifying scuba dives':'') ):previousReq130(i)};
const deepGrant130=grantCourse;grantCourse=function(i){const ok=deepGrant130(i);if(ok)fitzUnlock130();return ok};
// Normal scuba sites are still recorded by the standard dive and decompression engine.
const deepRecord130=recordDive;recordDive=function(win){const was=recorded;deepRecord130(win);if(was||!recorded||training!==null||!sites[selected]?.deep130||!diveLog[0]?.success||deep130.scubaAwards[selected])return;
 const idx=selected,award=750,xp=100,before=v120.xp;deep130.scubaAwards[idx]=true;v120.xp+=xp;if(!careerTx(award,'Deep expedition survey · '+sites[idx].name)){delete deep130.scubaAwards[idx];v120.xp=before;return}const d=diveLog[0];d.deepBonus130=award;d.careerReward=(d.careerReward||0)+award;d.net=(d.net||0)+award;d.xp120=(d.xp120||0)+xp;if(careerResult)careerResult.reward+=award;saveLog18();saveCareer()
};
function deepCounts130(){return [sites.slice(DEEP_SCUBA_START130,DEEP_SCUBA_START130+deepScuba130.length).filter((s,j)=>completed[DEEP_SCUBA_START130+j]).length,remote130.filter(s=>deep130.records[s.id]?.done).length]}
function openDeep130(message=''){
 fitzUnlock130();const [a,b]=deepCounts130(),escape=h120;
 const entry=(s,ready,desc,done,id,legend=false)=>'<button type="button" class="deepCard130 '+(legend?'legend130 ': '')+(!ready?'locked130':'')+'" id="'+id+'"><div><strong>'+escape(s.name)+'</strong><small>'+depth120(s.depth)+' · '+escape(desc)+'</small></div><span class="deepStatus130">'+(done?'✓ Complete':ready?'Ready ›':'Locked')+'</span></button>';
 let html='<button class="close" id="deepClose130">×</button><h2>Deep wreck expeditions</h2><div class="deepHero130"><h3>'+ (a+b)+'/13 expeditions documented</h3><p>12 fictional deep wrecks and the Fitzgerald memorial. No additional video or purchase gate. Dive and course progress unlock new tiers.</p><small>'+academyProgress.logged+' qualifying scuba dives · '+certCount130()+'/41 virtual credentials</small></div>'+(message?'<p class="callout">'+escape(message)+'</p>':'');
 if(deep130.run)html+='<button class="primary" id="deepResume130">Resume '+escape(getRemote130(deep130.run.id)?.name||'deep expedition')+'</button><button class="secondary" id="deepAbandon130">End incomplete expedition</button>';
 const groups=[{title:'241–300 ft · advanced diver',ids:[0,1,2,3]},{title:'301–400 ft · 100 qualifying dives',ids:[4,5],remote:remote130.slice(0,2)},{title:'401–500 ft · 200 qualifying dives',ids:[],remote:remote130.slice(2,6)}];
 groups.forEach(g=>{html+='<h3 class="deepTier130">'+g.title+'</h3>'+g.ids.map(j=>{const i=DEEP_SCUBA_START130+j,s=sites[i];return entry(s,siteEligible(i),'Fictional scuba survey',!!completed[i],'deepScuba130_'+i)}).join('')+(g.remote||[]).map(s=>entry(s,remoteEligible130(s.id),'Fictional extreme-depth diver',!!deep130.records[s.id]?.done,'deepRemote130_'+s.id)).join('')});
 const fitz=remote130.at(-1);html+='<h3 class="deepTier130">Legendary memorial expedition</h3>'+entry(fitz,fitzUnlock130(),'ROV only · all 41 credentials',!!deep130.records.fitzgerald?.done,'deepRemote130_fitzgerald',true)+'<button class="secondary" id="deepJournal130">Expedition journal &amp; results</button><button class="secondary" id="deepBack130">Back</button>';
 openPanel(html);$('deepClose130').onclick=$('deepBack130').onclick=hub120;
 for(let j=0;j<deepScuba130.length;j++){const i=DEEP_SCUBA_START130+j;$('deepScuba130_'+i).onclick=()=>openScubaDeep130(i)}
 for(const s of remote130)$('deepRemote130_'+s.id).onclick=()=>openRemote130(s.id);
 if(deep130.run){$('deepResume130').onclick=()=>playDeep130();$('deepAbandon130').onclick=()=>confirmDeepAbort130()}
 $('deepJournal130').onclick=openDeepJournal130;
}
function openScubaDeep130(i){const s=sites[i];if(!s?.deep130)return;const ready=siteEligible(i);openPanel('<button class="close" id="scubaClose130">×</button><h2>'+h120(s.name)+'</h2><p>'+h120(s.lake)+' · '+depth120(s.depth)+' game depth</p><p>'+h120(s.description)+'</p><div class="deepHero130"><b>'+h120(requiredCertLabel(i))+'</b><p>'+(ready?'Eligible for existing technical dive gameplay and game equipment checks.':'Complete the listed virtual credentials and qualifying dives first.')+'</p><small>First successful survey: +$750 and +100 XP in addition to normal rewards.</small></div><button class="primary" id="scubaPlan130" '+(!ready?'disabled':'')+'>Plan virtual dive</button><button class="secondary" id="scubaBack130">Back to deep expeditions</button>');
 $('scubaClose130').onclick=$('scubaBack130').onclick=()=>openDeep130();$('scubaPlan130').onclick=()=>{if(!siteEligible(i)||mode!=='menu'||pendingDive110())return;selected=i;plan(false)};
}
// At extreme depth use virtual endurance units and clearance markers rather than
// inventing breathing mixtures, gas instructions or real-world stop schedules.
const deepKit130=['computer','lights','maskFins','drysuit','bpw','techRegs','doubles','smbkit'];
function kitStatus130(){return {missing:deepKit130.filter(id=>!career.gear.includes(id)),blocked:deepKit130.filter(id=>career.gear.includes(id)&&gearBlocked112(id))}}
function openRemote130(id,message=''){
 const s=getRemote130(id);if(!s)return;const eligible=remoteEligible130(id),rec=deep130.records[id],fitz=s.memorial,kit=kitStatus130(),existing=deep130.run,ownRun=existing?.id===id;
 const info=fitz?'<div class="deepHero130"><h3>Memorial ROV survey</h3><p>The real Edmund Fitzgerald rests in Lake Superior at approximately 530 ft. This stylized exterior-only game scene honors the 29 crew members lost on November 10, 1975. No entry, recovery or physical contact with the wreck.</p><small>Historical depth: Michigan State Historic Preservation Office. Protected site: Ontario Regulation 11/06. Not a navigation map.</small></div>':'<div class="deepHero130"><h3>Extreme-depth virtual diver expedition</h3><p>Explore a fictional schematic wreck using an arcade reserve and mandatory abstract return checkpoints. No real breathing mixtures, stop depths or timings are calculated.</p></div>';
 const award=remoteReward130(s);
 openPanel('<button class="close" id="remoteClose130">×</button><h2>'+h120(s.name)+'</h2><p>'+h120(s.lake)+' · '+depth120(s.depth)+(fitz?' historical depth':' simulated depth')+'</p>'+info+'<div class="deepRecord130"><b>'+h120(deepReq130(s))+'</b><small>'+(eligible?'✓ Unlocked':'Locked · '+(fitz?certCount130()+'/41 credentials':academyProgress.logged+'/'+s.logged+' qualifying dives'))+'</small></div>'+(message?'<p class="callout">'+h120(message)+'</p>':'')+(rec?.done?'<div class="deepRecord130"><b>✓ Documented · '+h120(rec.rating)+' rating</b><small>Best reserve: '+rec.reserve+' units · first reward collected</small></div>':'<div class="deepRecord130"><b>First successful expedition</b><small>'+credit(award.cash)+' virtual cash · '+award.xp+' XP'+(fitz?' · Legendary Explorer achievement':'')+'</small></div>')+(!fitz&&!ownRun&&eligible&&(kit.missing.length||kit.blocked.length)?'<div class="callout"><b>Game equipment</b><p>'+kit.missing.map(gearLabel112).concat(kit.blocked.map(id=>gearLabel112(id)+' requires service')).map(h120).join(' · ')+'</p>'+ (kit.blocked.length?'<button class="secondary" id="remoteService130">Service equipment</button>'+(!kit.missing.length?'<button class="secondary" id="remoteRent130">Rent replacements &amp; start · '+credit(kit.blocked.reduce((n,k)=>n+rentalPrice112(k),0))+'</button>':''):'')+'<button class="secondary" id="remoteGear130">Equipment locker</button></div>':'')+(existing&&!ownRun?'<p>Finish or abandon the other deep expedition first.</p><button class="secondary" id="remoteResume130">Resume active expedition</button>':'<button class="primary" id="remoteStart130" '+(!ownRun&&(!eligible||(!fitz&&(kit.missing.length||kit.blocked.length||u112.recovery)))?'disabled':'')+'>'+(ownRun?'Resume expedition':fitz?'Launch memorial ROV':'Start virtual diver expedition')+'</button>')+'<button class="secondary" id="remoteBack130">Back</button>');
 $('remoteClose130').onclick=$('remoteBack130').onclick=()=>openDeep130();
 if(existing&&!ownRun)$('remoteResume130').onclick=playDeep130;
 else $('remoteStart130').onclick=()=>ownRun?playDeep130():startRemote130(id);
 if(!fitz&&!ownRun&&eligible&&(kit.missing.length||kit.blocked.length)){$('remoteGear130').onclick=()=>openCareer('menu');if(kit.blocked.length){$('remoteService130').onclick=()=>{const ok=serviceMany112(kit.blocked);openRemote130(id,ok?'Equipment serviced.':'Not enough game cash for service.')};if(!kit.missing.length)$('remoteRent130').onclick=()=>startRemote130(id,true)}}
}
function remoteReward130(s){return s.memorial?{cash:50000,xp:2500}:s.depth>400?{cash:2500,xp:300}:{cash:1500,xp:200}}
const W130=10,H130=8;
const coord130=(x,y)=>({x,y});
function layout130(s){
 const v=s.variant,flip=v%2===1,px=x=>flip?W130-1-x:x;
 const pt=(x,y)=>coord130(px(x),y);
 const targets=[pt(3,2+(v%2)),pt(6,4-(v%2)),pt(8,6)];
 const home=pt(1,1),gates=[pt(5,6),pt(2,3)];
 const hazards=[pt(4,4),pt(5,3),pt(7,5),pt(2,5)].filter(p=>![home,...targets,...gates].some(q=>same130(p,q)));
 return {home,targets,gates,hazards};
}
function same130(a,b){return !!a&&!!b&&a.x===b.x&&a.y===b.y}
const inside130=(x,y)=>Number.isInteger(x)&&Number.isInteger(y)&&x>=0&&x<W130&&y>=0&&y<H130;
function validRun130(r){const s=getRemote130(r?.id);return !!s&&inside130(r.x,r.y)&&Number.isInteger(r.reserve)&&r.reserve>=0&&r.reserve<=100&&Number.isInteger(r.scans)&&r.scans>=0&&r.scans<=3&&Number.isInteger(r.gates)&&r.gates>=0&&r.gates<=(s.memorial?0:2)&&Number.isInteger(r.steps)&&r.steps>=0&&r.steps<=100&&(!r.rented||Array.isArray(r.rented))}
if(deep130.run&&!validRun130(deep130.run))deep130.run=null;
let deepUi130=false;
function startRemote130(id,rent=false){
 const s=getRemote130(id);
 if(!s||mode!=='menu'||pendingDive110()||deep130.run||!remoteEligible130(id))return false;
 const kit=kitStatus130();
 if(!s.memorial){
  if(u112.recovery||kit.missing.length||kit.blocked.length&&!rent)return false;
  if(kit.blocked.length&&rent){const cost=kit.blocked.reduce((n,k)=>n+rentalPrice112(k),0);if(!careerTx(-cost,'Game deep survey equipment rental')){openRemote130(id,'Not enough game cash to rent replacements.');return false}}
 }
 const route=layout130(s);
 deep130.run={id,x:route.home.x,y:route.home.y,reserve:100,scans:0,gates:0,steps:0,rented:s.memorial?[]:kit.blocked.slice(),start:Date.now()};
 saveCareer();playDeep130();return true
}
function activeCheckpoint130(s,r){
 const q=layout130(s);
 if(r.scans<3)return {point:q.targets[r.scans],type:'scan',name:(s.memorial?['Bow exterior photograph','Wreck overview record','Stern exterior photograph']:['Bow survey','Midship documentation','Stern survey'])[r.scans]};
 if(!s.memorial&&r.gates<q.gates.length)return {point:q.gates[r.gates],type:'gate',name:'Simulated return checkpoint '+(r.gates+1)+'/2'};
 return {point:q.home,type:'return',name:s.memorial?'Return ROV to launch':'Return to game recovery marker'};
}
function remoteReadyToFinish130(s,r){return r.scans===3&&(s.memorial||r.gates===2)&&same130(r,layout130(s).home)&&r.reserve>0}
function remoteRating130(r){return r.reserve>=32?'Gold':r.reserve>=20?'Silver':'Bronze'}
function finishRemote130(success,reason=''){
 const run=deep130.run,s=getRemote130(run?.id);if(!s||!validRun130(run))return false;
 if(success&&!remoteReadyToFinish130(s,run))return false;
 const old=deep130.records[s.id],prevXP=v120.xp,first=success&&!old?.done,award=first?remoteReward130(s):{cash:0,xp:0};
 const rating=success?remoteRating130(run):'Incomplete';
 if(success&&(!old?.done||run.reserve>old.reserve))deep130.records[s.id]={done:true,rating,reserve:run.reserve,steps:run.steps,date:new Date().toISOString()};
 const item={id:s.id,success,rating,reserve:run.reserve,steps:run.steps,scans:run.scans,date:new Date().toISOString(),reward:award.cash,xp:award.xp,reason:success?'Survey complete':String(reason||'Expedition ended').slice(0,120)};
 const oldLog=deep130.log;deep130.log=[item,...oldLog].slice(0,100);deep130.run=null;v120.xp+=award.xp;
 if(award.cash&&!careerTx(award.cash,'Deep expedition · '+s.name)){deep130.run=run;deep130.log=oldLog;v120.xp=prevXP;if(old)deep130.records[s.id]=old;else delete deep130.records[s.id];refreshDeep130('Wallet credit failed. Retry settlement.');return false}
 if(!s.memorial){for(const k of deepKit130)if(career.gear.includes(k)&&!run.rented?.includes(k))exp.condition[k]=Math.max(0,gearCondition(k)-1);exp.missionCount++;saveExp()}
 saveCareer();deepUi130=false;
 openPanel('<button class="close" id="deepFinishClose130">×</button><h2>'+h120(s.name)+'</h2><div class="deepHero130"><h3>'+(success?'Expedition complete · '+rating:'Expedition incomplete')+'</h3><p>'+h120(item.reason)+'</p><small>'+run.scans+'/3 survey records · '+run.reserve+' game reserve units remaining.</small></div>'+(success?'<div class="deepRecord130"><b>'+(first?credit(award.cash)+' · '+award.xp+' XP':'Repeat survey · no duplicate first-completion reward')+'</b><small>'+(s.memorial?'Memorial journal entry saved permanently.':'Expedition journal updated. These abstract expeditions do not add scuba qualification dives.')+'</small></div>':'')+(s.memorial&&success?'<div class="deepRecord130"><b>Legendary Explorer</b><small>In remembrance of the Fitzgerald and her 29 crew members.</small></div>':'')+'<button class="primary" id="deepFinishBack130">Return to deep expeditions</button><button class="secondary" id="deepFinishJournal130">Expedition journal</button>');
 $('deepFinishBack130').onclick=$('deepFinishClose130').onclick=()=>openDeep130();$('deepFinishJournal130').onclick=openDeepJournal130;return true
}
function moveDeep130(dx,dy){
 const r=deep130.run,s=getRemote130(r?.id);if(!s||!validRun130(r)||mode!=='menu'||Math.abs(dx)+Math.abs(dy)!==1||!Number.isInteger(dx)||!Number.isInteger(dy))return false;
 const x=r.x+dx,y=r.y+dy;if(!inside130(x,y)){refreshDeep130('Boundary of the virtual survey grid.');return false}
 r.x=x;r.y=y;r.steps++;const hazard=layout130(s).hazards.some(p=>same130(p,r));r.reserve=Math.max(0,r.reserve-(hazard?4:2));saveCareer();
 if(!r.reserve){finishRemote130(false,'Game reserve exhausted · recovery assistance requested');return true}
 refreshDeep130(hazard?'Silt field · additional game reserve used.':'');return true
}
function actionDeep130(){
 const r=deep130.run,s=getRemote130(r?.id);if(!s||!validRun130(r)||mode!=='menu')return false;
 const next=activeCheckpoint130(s,r);if(!same130(r,next.point)){refreshDeep130('Navigate to the highlighted '+(next.type==='return'?'recovery marker':'checkpoint')+' first.');return false}
 if(next.type==='return')return finishRemote130(true);
 const cost=next.type==='scan'?4:3;if(r.reserve<=cost){r.reserve=0;finishRemote130(false,'Game reserve exhausted · recovery assistance requested');return false}
 r.reserve-=cost;if(next.type==='scan')r.scans++;else r.gates++;saveCareer();refreshDeep130(next.type==='scan'?'Exterior record captured.':'Fictional return checkpoint confirmed.');return true
}
function deepPoint130(p){return {x:24+p.x*48,y:22+p.y*43.5}}
function drawDeep130(){
 const r=deep130.run,s=getRemote130(r?.id),can=$('deepMap130');if(!s||!can?.getContext)return;const c=can.getContext('2d');if(!c)return;
 const route=layout130(s),next=activeCheckpoint130(s,r),me=deepPoint130(r);
 c.clearRect(0,0,480,350);const g=c.createLinearGradient(0,0,0,350);g.addColorStop(0,'#153b47');g.addColorStop(1,'#071b27');c.fillStyle=g;c.fillRect(0,0,480,350);
 // Original sonar-style art; shapes do not reproduce any real site layout.
 for(let n=0;n<75;n++){const x=(n*73+s.variant*29)%480,y=(n*47+n*n*3)%350;c.fillStyle=n%3?'#26474d':'#42605b';c.fillRect(x,y,2+(n%3),1)}
 c.strokeStyle='#51727a38';c.lineWidth=1;for(let x=0;x<480;x+=48){c.beginPath();c.moveTo(x,0);c.lineTo(x,350);c.stroke()}for(let y=0;y<350;y+=43.5){c.beginPath();c.moveTo(0,y);c.lineTo(480,y);c.stroke()}
 c.save();c.translate(245,177);c.rotate(s.variant%2?-.23:.23);
 function hull(x,y,w,h){c.beginPath();c.moveTo(x,y+h/2);c.lineTo(x+w*.14,y);c.lineTo(x+w*.89,y);c.lineTo(x+w,y+h*.5);c.lineTo(x+w*.86,y+h);c.lineTo(x+w*.13,y+h);c.closePath();c.fillStyle='#4b655f';c.fill();c.strokeStyle='#9ca98e';c.lineWidth=1.8;c.stroke();for(let k=1;k<5;k++){c.fillStyle='#223e45';c.fillRect(x+w*k/6,y+h*.23,w*.11,h*.54)}}
 if(s.memorial){hull(-158,-33,126,66);hull(13,-25,139,62)}else{hull(-157,-37,310,74);c.fillStyle='#698077';c.fillRect(-111,-49,34,35);c.fillRect(91,-47,39,33)}
 c.restore();
 route.hazards.forEach(h=>{const p=deepPoint130(h);c.fillStyle='#ccad6940';c.fillRect(p.x-16,p.y-15,32,30);c.fillStyle='#d7c38c';for(let k=0;k<4;k++)c.fillRect(p.x-12+k*7,p.y-9+(k%2)*15,2,2)});
 const drawMarker=(q,label,color,active=false)=>{const p=deepPoint130(q);c.beginPath();c.arc(p.x,p.y,active?13:10,0,Math.PI*2);c.fillStyle='#09272f';c.fill();c.strokeStyle=color;c.lineWidth=active?3:1.5;c.stroke();c.fillStyle=color;c.font='bold 11px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText(label,p.x,p.y)};
 drawMarker(route.home,s.memorial?'R':'H','#bddba3',next.type==='return');
 route.targets.forEach((p,i)=>drawMarker(p,i<r.scans?'✓':String(i+1),i<r.scans?'#7fbaa3':i===r.scans?'#f0d492':'#729198',i===r.scans));
 if(!s.memorial&&r.scans===3)route.gates.forEach((p,i)=>drawMarker(p,i<r.gates?'✓':'C'+(i+1),i===r.gates?'#f0d492':'#83b4c1',i===r.gates));
 const point=deepPoint130(next.point);c.save();c.strokeStyle='#f0d49295';c.lineWidth=1;c.setLineDash([4,5]);c.beginPath();c.moveTo(me.x,me.y);c.lineTo(point.x,point.y);c.stroke();c.restore();
 // An original ROV outline for the memorial; a diver/fin silhouette otherwise.
 c.save();c.translate(me.x,me.y);c.fillStyle='#cde8df';c.strokeStyle='#0c2d37';c.lineWidth=2;
 if(s.memorial){c.fillRect(-9,-7,18,14);c.strokeRect(-9,-7,18,14);c.fillStyle='#86d5e1';c.fillRect(-3,-4,8,8);c.fillStyle='#cde8df';c.fillRect(-12,-9,3,18);c.fillRect(9,-9,3,18)}
 else{c.beginPath();c.arc(0,-7,4,0,Math.PI*2);c.fill();c.fillRect(-4,-2,8,9);c.fillStyle='#abd0a4';c.fillRect(-7,7,5,6);c.fillRect(2,7,5,6)}
 c.restore();
}
function refreshDeep130(message=''){
 const r=deep130.run,s=getRemote130(r?.id);if(!s)return;const next=activeCheckpoint130(s,r),ready=same130(r,next.point);
 $('deepReserve130').textContent=r.reserve+' / 100';$('deepScans130').textContent=r.scans+' / 3';$('deepFeedback130').textContent=message||next.name+' · '+(ready?'In range — confirm action.':'Move toward highlighted marker.');
 $('deepReturn130').textContent=s.memorial?'ROV survey: no diver decompression.':('Game return checkpoints: '+r.gates+'/2 · No real stop depths or durations.');
 $('deepAction130').textContent=next.type==='scan'?'Capture exterior record':next.type==='gate'?'Confirm game return checkpoint':s.memorial?'Recover ROV':'Complete expedition';
 $('deepAction130').disabled=!ready;drawDeep130()
}
function playDeep130(){
 const r=deep130.run,s=getRemote130(r?.id);if(mode!=='menu'||pendingDive110()||!s||!validRun130(r))return false;if(!s.memorial&&(u112.recovery||kitStatus130().missing.length||kitStatus130().blocked.some(k=>!r.rented?.includes(k)))){openRemote130(s.id,'Virtual diver cannot resume until equipment and recovery requirements are met. To abandon, use the expedition journal controls.');return false}deepUi130=true;
 openPanel('<button class="close" id="deepPause130" aria-label="Save and leave expedition">×</button><h2>'+h120(s.name)+'</h2><p>'+depth120(s.depth)+' · '+(s.memorial?'Memorial ROV':'Extreme-depth virtual diver')+'</p><div class="deepMini130"><div>'+(s.memorial?'ROV battery':'Arcade reserve')+'<b id="deepReserve130"></b></div><div>Survey records<b id="deepScans130"></b></div></div><canvas id="deepMap130" width="480" height="350" role="img" aria-label="Schematic game survey grid with vehicle, numbered records and recovery marker"></canvas><p class="deepLegend130">Numbered rings = survey targets · '+(s.memorial?'R = launch':'H = recovery · C = fictional return checkpoints')+' · Gold cells = silt</p><div id="deepFeedback130" role="status"></div><div class="deepDirections130"><span></span><button type="button" id="deepUp130" aria-label="Move up">↑</button><span></span><button type="button" id="deepLeft130" aria-label="Move left">←</button><span></span><button type="button" id="deepRight130" aria-label="Move right">→</button><span></span><button type="button" id="deepDown130" aria-label="Move down">↓</button><span></span></div><button type="button" class="deepAction130" id="deepAction130">Capture record</button><p id="deepReturn130"></p><button class="secondary" id="deepSave130">Save &amp; return to expeditions</button><button class="secondary" id="deepAbort130">End expedition</button>');
 $('deepUp130').onclick=()=>moveDeep130(0,-1);$('deepDown130').onclick=()=>moveDeep130(0,1);$('deepLeft130').onclick=()=>moveDeep130(-1,0);$('deepRight130').onclick=()=>moveDeep130(1,0);$('deepAction130').onclick=actionDeep130;
 $('deepPause130').onclick=$('deepSave130').onclick=()=>{deepUi130=false;saveCareer();openDeep130()};
 $('deepAbort130').onclick=()=>{openPanel('<h2>End this expedition?</h2><p>The unfinished survey will be recorded, without a completion reward.</p><button class="primary" id="deepAbortYes130">End incomplete expedition</button><button class="secondary" id="deepAbortNo130">Continue survey</button>');$('deepAbortYes130').onclick=()=>finishRemote130(false,'Expedition ended by player');$('deepAbortNo130').onclick=playDeep130};
 refreshDeep130();return true
}
function openDeepJournal130(){
 const [a,b]=deepCounts130();deepUi130=false;
 openPanel('<button class="close" id="journalClose130">×</button><h2>Deep expedition journal</h2><p>'+a+' standard scuba surveys · '+b+' abstract expeditions completed. Abstract surveys do not count toward qualifying scuba dives.</p>'+remote130.filter(s=>deep130.records[s.id]?.done).map(s=>{const r=deep130.records[s.id];return '<div class="deepRecord130"><b>'+h120(s.name)+' · '+h120(r.rating)+'</b><small>'+depth120(s.depth)+' · best reserve '+r.reserve+' game units</small></div>'}).join('')+'<h3>Recent remote / extreme-depth expeditions</h3>'+deep130.log.slice(0,30).map(r=>{const s=getRemote130(r.id);return s?'<div class="deepRecord130"><b>'+h120(s.name)+' · '+h120(r.success?r.rating:'Incomplete')+'</b><small>'+h120(String(r.date).slice(0,10))+' · '+credit(r.reward||0)+' · '+h120(r.reason||'')+'</small></div>':''}).join('')+(!deep130.log.length?'<p>No abstract expeditions recorded yet.</p>':'')+'<button class="secondary" id="journalBack130">Back to deep expeditions</button>');
 $('journalClose130').onclick=$('journalBack130').onclick=()=>openDeep130()
}
document.addEventListener('keydown',e=>{if(!deepUi130||!deep130.run||mode!=='menu'||!$('panel').innerHTML.includes('id="deepMap130"'))return;const m={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(m){e.preventDefault();moveDeep130(...m)}});
const deepAchievements130=achievements110;achievements110=function(){return [...deepAchievements130(),['Legendary Explorer',!!deep130.records.fitzgerald?.done],['Deep Wreck Specialist',deepCounts130().reduce((a,b)=>a+b,0)===13]]};
const deepMenu130=renderMenu;renderMenu=renderCatalog=renderDashboard18=function(){deepMenu130();if(mode==='menu')fitzUnlock130()};
function confirmDeepAbort130(){openPanel('<h2>End active expedition?</h2><p>Incomplete survey will be logged without a completion reward.</p><button class="primary" id="confirmDeepAbort130">End expedition</button><button class="secondary" id="cancelDeepAbort130">Cancel</button>');$('confirmDeepAbort130').onclick=()=>finishRemote130(false,'Expedition ended by player');$('cancelDeepAbort130').onclick=()=>openDeep130()}
const guardDeepPlan130=plan;plan=function(isTraining=false){if(mode==='menu'&&deep130.run){openDeep130('Finish or abandon the active deep expedition before starting another dive.');return}guardDeepPlan130(isTraining)};
fitzUnlock130();saveCareer();
