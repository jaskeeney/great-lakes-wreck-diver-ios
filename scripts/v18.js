// v1.8: additive local save migration, compact navigation, career and training refinements.
const LAKE_BONUS18={'Lake Erie':2500,'Lake Ontario':2500,'Lake Michigan':3750,'Lake Huron':3750,'Lake Superior':5000};
const MILESTONES18={10:250,25:750,50:1500,100:3000};
const COLORS18={'Slate':'#172c35','Silver':'#bcc6b1','Black':'#08191d','Yellow':'#d9b874','Ocean blue':'#327eab','Red':'#ba4951','Cyan':'#76c9c7','Lime':'#a9cc74','Purple':'#8774bd','Orange':'#da8e53'};
const COVERAGE18={15:[125,200],16:[150,350],17:[200,500],boat:[250,2500],shop:[300,1500]};
const obj18=o=>o&&typeof o==='object'&&!Array.isArray(o)?o:{};
const num18=(o,d=0)=>Number.isFinite(o)&&o>=0?o:d;
function initV18(){
 const old=obj18(career.v18),s=obj18(old.stats);
 const historical=diveLog.reduce((a,d)=>({time:a.time+num18(d.time),depth:Math.max(a.depth,num18(d.depth))}),{time:0,depth:0});
 career.v18={minimized:old.minimized===true,selected:Math.min(sites.length-1,Math.floor(num18(old.selected,selected))),day:Math.floor(num18(old.day)),colors:obj18(old.colors),buddyColors:obj18(old.buddyColors),upgrades:obj18(old.upgrades),businessUpgrades:obj18(old.businessUpgrades),coverage:obj18(old.coverage),bonuses:obj18(old.bonuses),milestones:obj18(old.milestones),surveyDates:obj18(old.surveyDates),examRecent:obj18(old.examRecent),weekly:obj18(old.weekly),contract:old.contract&&typeof old.contract==='object'?old.contract:null,lastContractWeek:Number.isInteger(old.lastContractWeek)?old.lastContractWeek:-1,buddyXP:num18(old.buddyXP,academyProgress.logged),stats:{dives:num18(s.dives,Math.max(exp.missionCount||0,academyProgress.logged,diveLog.length)),success:num18(s.success,academyProgress.logged),time:num18(s.time,historical.time),depth:num18(s.depth,historical.depth),earnings:num18(s.earnings,career.ledger.filter(t=>t.amount>0&&!/Starter|Refund/.test(t.label)).reduce((n,t)=>n+t.amount,0)),jobs:num18(s.jobs,exp.jobs||0)}};
 for(let i=0;i<sites.length;i++)if(completed[i]&&!career.v18.surveyDates[i]){
  const d=[...diveLog].reverse().find(d=>!d.training&&d.success&&d.name===sites[i].name);
  if(d)career.v18.surveyDates[i]=d.date;
 }
 selected=career.v18.selected;saveCareer();
}
initV18();
let earlyReturn18=false,rareTarget18=null,rareCaptured18=false,siteStatus18='all';
const oldTx18=careerTx;careerTx=function(amount,label){
 if(!Number.isSafeInteger(amount)||!Number.isSafeInteger(career.balance+amount)||career.balance+amount<0)return false;
 if(amount>0&&!/Starter|Refund/.test(label))career.v18.stats.earnings+=amount;
 return oldTx18(amount,label);
};
function addReward18(amount,label,flag,id){
 if(flag[id])return false;
 flag[id]=true;if(!careerTx(amount,label)){delete flag[id];return false}
 if(careerResult&&mode==='ended'){careerResult.reward+=amount;if(diveLog[0]){diveLog[0].careerReward=careerResult.reward;saveLog18()}}
 return true;
}
function saveLog18(){try{localStorage.setItem('deepBlueLogV1',JSON.stringify(diveLog))}catch(e){}}
function lakeCount18(l){let ids=sites.map((s,i)=>s.lake.startsWith(l)?i:-1).filter(i=>i>=0);return [ids.filter(i=>completed[i]).length,ids.length]}
function surveyBonus18(){
 if(mode==='ended'&&training===null&&completed[selected])career.v18.surveyDates[selected]??=new Date().toISOString();
 for(const [lake,amount] of Object.entries(LAKE_BONUS18)){let [done,total]=lakeCount18(lake);if(total&&done===total)addReward18(amount,lake+' expedition completion',career.v18.bonuses,lake)}
 if(sites.every((s,i)=>completed[i]))addReward18(12500,'All 50 wrecks surveyed',career.v18.bonuses,'all');
 saveCareer();
}
function milestone18(){for(const [count,amount] of Object.entries(MILESTONES18))if(career.v18.stats.success>=+count)addReward18(amount,count+' successful dives milestone',career.v18.milestones,count)}
function weekly18(){let w=Math.floor(career.v18.day/7);if(career.v18.weekly.week!==w)career.v18.weekly={week:w,dives:0,jobs:0,paid:false};return career.v18.weekly}
function advanceCareer18(kind='job'){
 let w=weekly18();if(kind==='survey')w.dives++;if(kind==='job'){w.jobs++;career.v18.stats.jobs++}
 if(!w.paid&&(w.dives>=3||w.jobs>=2)){w.paid=true;if(careerTx(300,'Weekly expedition challenge')&&careerResult&&mode==='ended'&&kind==='survey'){careerResult.reward+=300;if(diveLog[0]){diveLog[0].careerReward=careerResult.reward;saveLog18()}}}
 career.v18.day++;saveCareer();
}
function highestPro18(){return [17,16,15].find(i=>earned.includes(i))||0}
function coverActive18(k){let c=career.v18.coverage[k]||{};return (k!=='pro'||c.tier===highestPro18())&&num18(c.dues)>career.v18.day&&num18(c.insurance)>career.v18.day}
function professionalActive18(){return !!highestPro18()&&coverActive18('pro')}
function businessActive18(owner){return exp.business[owner]&&earned.includes(17)&&professionalActive18()&&coverActive18(owner)}
function coverageCost18(key){return COVERAGE18[key==='pro'?highestPro18():key]}
function renewCoverage18(key,part){
 let rate=coverageCost18(key);if(!rate||key!=='pro'&&!exp.business[key])return false;
 let c=career.v18.coverage[key]||{};if(key==='pro'&&c.tier!==highestPro18())c={tier:highestPro18(),dues:0,insurance:0};
 let price=rate[part==='dues'?0:1];if(!['dues','insurance'].includes(part)||career.balance<price)return false;
 c[part]=Math.max(career.v18.day,num18(c[part]))+365;career.v18.coverage[key]=c;
 return careerTx(-price,(key==='pro'?'Professional':key)+' '+(part==='dues'?'membership dues':'liability insurance'));
}
function openCoverage18(message=''){
 let sections=[];if(highestPro18())sections.push(['pro',courses[highestPro18()].name]);if(exp.business.boat)sections.push(['boat','Adventure One charters']);if(exp.business.shop)sections.push(['shop','Dive shop']);
 openPanel('<button class="close" id="coverClose">×</button><h2>Membership &amp; insurance</h2><p>Simulated career day '+(career.v18.day+1)+' · Wallet '+credit(career.balance)+'. Each dive or successful work assignment advances one career day. No real-time charges.</p>'+(message?'<div class="callout">'+escCareer(message)+'</div>':'')+(sections.length?sections.map(([k,n])=>{let c=career.v18.coverage[k]||{},rate=coverageCost18(k);if(k==='pro'&&c.tier!==highestPro18())c={};return '<h3>'+n+' · '+(coverActive18(k)?'Active':'Inactive')+'</h3>'+['dues','insurance'].map((part,i)=>'<button class="choice" id="cover_'+k+'_'+part+'" '+(career.balance<rate[i]?'disabled':'')+'><div><b>'+ (i?'Liability insurance':'Membership dues')+'</b><small>'+Math.max(0,num18(c[part])-career.v18.day)+' career days remaining · extend 365 days</small></div><strong>'+credit(rate[i])+'</strong></button>').join('')}).join(''):'<div class="callout">Earn Divemaster or higher before activating professional coverage.</div>')+'<p>Expired coverage locks affected professional work and business orders; virtual certifications and owned assets remain yours. Technician shifts remain available with the appropriate credential. No automatic deductions.</p><button class="secondary" id="coverBack">Back to career</button>');
 $('coverClose').onclick=$('coverBack').onclick=openCareerHub18;
 for(let [k] of sections)for(let part of ['dues','insurance'])$('cover_'+k+'_'+part).onclick=()=>openCoverage18(renewCoverage18(k,part)?'Coverage extended.':'Unable to renew coverage.');
}
function buddyLevel18(){return Math.min(5,Math.floor(career.v18.buddyXP/10))}
function gearColor18(id,fallback){return career.gear.includes(id)&&COLORS18[career.v18.colors[id]]||fallback}
function buddyColor18(id,fallback){return COLORS18[career.v18.buddyColors[id]]||fallback}
function gearUpgrade18(id){return career.gear.includes(id)?Math.min(2,num18(career.v18.upgrades[id])):0}
function dpvEfficiency18(){return .78-.025*gearUpgrade18('dpv')}
function dpvDrain18(){return .85-.085*gearUpgrade18('dpv')}
function swimWorkload18(powered){return !powered&&extraDive.dpvEquipped&&(dpvFault||extraDive.dpvBattery<=0)?1+.35*Math.min(1,Math.hypot(p.vx,p.vy)/180):1}
function swatches18(selectedColor){return '<div class="v18swatches">'+Object.entries(COLORS18).map(([n,c])=>'<button type="button" class="v18swatch '+(selectedColor===n?'selected':'')+'" data-color18="'+n+'" style="background:'+c+'" aria-label="'+n+'" aria-pressed="'+(selectedColor===n)+'">'+(selectedColor===n?'✓':'')+'</button>').join('')+'</div>'}
function openGear18(id,back='menu',color=null){
 const g=GEAR.find(g=>g.id===id);if(!g)return;
 let own=career.gear.includes(id),level=gearUpgrade18(id),chosen=color||career.v18.colors[id]||'Slate',price=personalGearPrice(g),upgrade=Math.round(price*(level===0?.35:.60));
 const benefit=id==='dpv'?'Improves game battery endurance and powered gas efficiency.':id==='survey'?'Increases rare photo reward and reduces equipment wear.':'Reduces virtual equipment wear.';
 openPanel('<button class="close" id="gearClose">×</button><div class="eyebrow">EQUIPMENT LOCKER</div><h2>'+g.name+'</h2><p>'+g.desc+'</p><h3>Choose color · '+chosen+'</h3>'+swatches18(chosen)+'<p>Cosmetic color is saved; gas labels in the computer remain independent. Color is visible on supported diver equipment.</p><button class="primary" id="confirmGear" '+(!own&&career.balance<price?'disabled':'')+'>'+(own?'Save color':'Buy equipment · '+credit(price))+'</button>'+(own?'<h3>Upgrade · level '+level+'/2</h3><p>'+benefit+'</p><button class="choice" id="upgradeGear" '+(level>=2||career.balance<upgrade?'disabled':'')+'>'+(level>=2?'Fully upgraded':'Upgrade · '+credit(upgrade))+'</button>':'')+'<button class="secondary" id="cancelGear">Back to locker</button>');
 $('gearClose').onclick=$('cancelGear').onclick=()=>openCareer(back);
 document.querySelectorAll('[data-color18]').forEach(b=>b.onclick=()=>openGear18(id,back,b.dataset.color18));
 $('confirmGear').onclick=()=>{if(!career.gear.includes(id)){if(!careerTx(-price,g.name))return;career.gear.push(id)}career.v18.colors[id]=chosen;saveCareer();openCareer(back)};
 if(own)$('upgradeGear').onclick=()=>{if(gearUpgrade18(id)!==level||level>=2||!careerTx(-upgrade,'Equipment upgrade · '+g.name))return;career.v18.upgrades[id]=level+1;saveCareer();openGear18(id,back,chosen)};
}
function openBuddyColors18(part='suit'){
 openPanel('<button class="close" id="buddyColorClose">×</button><h2>'+escCareer(buddyName)+' · gear colors</h2><p>Choose an equipment part. Away from real-world diving, these are cosmetic game colors.</p>'+['suit','cylinder','mask','fins'].map(p=>'<button class="checkbtn '+(part===p?'done':'')+'" id="buddyPart_'+p+'">'+p[0].toUpperCase()+p.slice(1)+'</button>').join('')+swatches18(career.v18.buddyColors[part]||'')+'<p>Buddy experience: level '+buddyLevel18()+'/5 · '+career.v18.buddyXP+' successful game dives. Higher levels improve the buddy’s in-game follow speed.</p><button class="secondary" id="buddyColorBack">Back</button>');
 $('buddyColorClose').onclick=$('buddyColorBack').onclick=openMore18;for(let p of ['suit','cylinder','mask','fins'])$('buddyPart_'+p).onclick=()=>openBuddyColors18(p);document.querySelectorAll('[data-color18]').forEach(b=>b.onclick=()=>{career.v18.buddyColors[part]=b.dataset.color18;saveCareer();openBuddyColors18(part)});
}
function isWreckTraining18(){return [18,22,24].includes(training)}
function wreckTrainingPoints18(){return [{x:570,y:665},{x:900,y:620},{x:1400,y:690}]}
function partialPayout18(run){
 if(!earlyReturn18||!teamReturned||run.training!==null||stageNow()||!teamSignal||Math.abs(p.x-200)>=95||p.y>water+48||buddy.y>water+68||buddyRange()>145||(tank[plannedBottom]||0)<5||(buddy.tanks[plannedBottom]||0)<5)return 0;
 let n=photos.filter(Boolean).length;return Math.floor(run.payout*.25*Math.min(n,2));
}
function confirmEarlyReturn18(){
 openPanel('<h2>End this mission early?</h2><p>You can stop the objectives and return to Adventure One with '+escCareer(buddyName)+'. Remaining simulated stops and team check still apply. An incomplete course dive does not count toward certification. A safely returned partial wreck survey earns 25% per completed main photo, up to 50%.</p><button class="primary" id="earlyConfirm">Begin return</button><button class="secondary" id="earlyCancel">Keep diving</button>');
 $('earlyConfirm').onclick=()=>{earlyReturn18=!photos.every(Boolean);if(earlyReturn18){missionAbort=true;teamSignal=false;markerChallenge=null}mode='playing';closePanel();if(armed&&!ascentStarted&&!insideOverhead())buildStops();showToast('Return to Adventure One with your buddy. Clear all game stops.');updateHUD()};
 $('earlyCancel').onclick=()=>{mode='playing';closePanel()};
}
const beforeIncident18=startIncidentRun;startIncidentRun=function(){earlyReturn18=false;rareCaptured18=false;rareTarget18=training===null&&penetrationMode==='exterior'&&hasRare18()?{x:1560,y:625}:null;beforeIncident18()};
function hasRare18(){return (selected+career.v18.day)%4===0}
function syncComputer18(){
 const small=career.v18.minimized;$('computer').classList.toggle('minimized',small);$('computerToggle').setAttribute('aria-expanded',String(!small));$('computerChevron').textContent=small?'⌄':'⌃';$('compactLabel').textContent=small?'SIM NDL':'GAME COMPUTER';$('compactNDL').textContent=small?$('ndlHUD').textContent:'';let s=stageNow();$('compactCritical').textContent=small?(s?'STOP '+(stopIndex+1)+'/'+stopQueue.length+' · '+Math.max(0,Math.ceil(s.duration-stopProgress))+'s · '+gasBy(s.gas).name:armed&&!ascentStarted?'ASCENT REQUIRED':dpvFault||extraDive.dpvEquipped&&extraDive.dpvBattery<=0?'DPV OUT · swimming workload increased':''):'';
}
const computer18=updateComputer;updateComputer=function(){computer18();syncComputer18()};
$('computerToggle').onclick=()=>{career.v18.minimized=!career.v18.minimized;saveCareer();syncComputer18()};
function rarePhoto18(){if(mode!=='playing'||!rareTarget18||rareCaptured18)return;if(Math.hypot(rareTarget18.x-p.x,rareTarget18.y-p.y)>100||buddyRange()>145){showToast('Reach the gold photo ring with your buddy.');return}rareCaptured18=true;showToast('Rare photo captured · complete the survey to earn the bonus.');updateHUD()}
const oldDrawExpansion18=drawExpansion;drawExpansion=function(c){
 oldDrawExpansion18(c);
 if(mode==='menu')return;
 c.save();c.translate(p.x,p.y);c.scale(p.face,1);
 if(career.gear.includes('computer'))ellipse(c,21,9,4,3,gearColor18('computer','#465d60'));
 if(career.gear.includes('lights'))ellipse(c,34,2,5,3,gearColor18('lights','#dce4b2'));
 if(career.gear.includes(gearTechnical()?'techRegs':'regulator'))ellipse(c,24,0,3,3,gearColor18(gearTechnical()?'techRegs':'regulator','#465d60'));
 if(career.gear.includes('survey')){c.fillStyle=gearColor18('survey','#456b75');c.fillRect(27,11,10,5)}
 if(career.gear.includes('smbkit'))ellipse(c,-12,5,5,3,gearColor18('smbkit','#e68146'));
 if(gearTechnical())for(let j=0;j<Math.min(3,stageNeeded());j++){let id='stage'+(j+1);if(career.gear.includes(id)){c.fillStyle=gearColor18(id,'#80968a');c.fillRect(-24,7+j*5,19,4)}}
 c.restore();
 if(extraDive.dpvEquipped){c.save();c.translate(p.x+p.face*38,p.y+9);c.scale(p.face,1);ellipse(c,0,0,19,7,gearColor18('dpv','#466777'));ellipse(c,-16,0,4,11,'#1c3137');c.restore()}
 if(rareTarget18&&!rareCaptured18&&!missionAbort){c.save();c.strokeStyle='#e5c77a';c.setLineDash([6,5]);c.beginPath();c.arc(rareTarget18.x,rareTarget18.y,32,0,Math.PI*2);c.stroke();c.setLineDash([]);c.fillStyle='#f1daa1';c.font='bold 14px system-ui';c.textAlign='center';c.fillText('RARE PHOTO',rareTarget18.x,rareTarget18.y-43);c.restore()}
};
const hudExpansion18=updateExpansionHUD;updateExpansionHUD=function(){hudExpansion18();let b=$('rarePhoto');if(b){b.style.display=rareTarget18&&!rareCaptured18&&!missionAbort?'block':'none';if(rareTarget18)b.textContent='RARE '+Math.round(Math.hypot(p.x-rareTarget18.x,p.y-rareTarget18.y)*active().depth/depthScale())+' ft'}};
$('rarePhoto').onclick=rarePhoto18;
const recordV18=recordDive;recordDive=function(win){
 let was=recorded;recordV18(win);if(was||!recorded)return;
 let st=career.v18.stats,d=diveLog[0];st.dives++;st.time+=num18(d?.time);st.depth=Math.max(st.depth,num18(d?.depth));if(win){st.success++;career.v18.buddyXP++}
 if(d)d.earlyReturn=earlyReturn18;
 if(win&&training===null&&penetrationMode!=='cave'){
  let c=career.v18.contract;if(c&&c.site===selected&&c.mission===chosenMission){let a=c.reward;career.v18.contract=null;if(careerTx(a,'Research contract · '+active().name))careerResult.reward+=a}
  if(rareCaptured18){let a=175+50*gearUpgrade18('survey');if(careerTx(a,'Rare wreck photograph · '+active().name)){careerResult.reward+=a;if(d)d.rarePhoto=true}}
 }
 if(!extraDive.dcs112){milestone18();advanceCareer18(win&&training===null&&penetrationMode!=='cave'?'survey':'dive')}else{career.v18.day++;saveCareer()}
 if(d&&careerResult){d.careerReward=careerResult.reward;saveLog18()}saveCareer();
};
const extraRecord18=extraRecord;extraRecord=function(win){let previous=Object.fromEntries(career.gear.map(id=>[id,gearCondition(id)]));extraRecord18(win);for(let id of career.gear){let lev=gearUpgrade18(id);if(lev)exp.condition[id]=Math.min(previous[id],gearCondition(id)+lev)}saveExp()};
function openChallenges18(){
 const w=weekly18(),v=career.v18,c=v.contract,contracts=sites.map((s,i)=>({s,i})).filter(({i})=>siteEligible(i)).slice(0,50);
 openPanel('<button class="close" id="challengeClose">×</button><h2>Expedition challenges</h2><h3>Career week '+(w.week+1)+'</h3><div class="callout"><b>'+(w.paid?'Reward claimed ✓':'Complete 3 wreck surveys OR 2 paid jobs · +$300')+'</b><p>'+w.dives+'/3 surveys · '+w.jobs+'/2 jobs</p></div><h3>Research contract</h3>'+(c?'<div class="callout"><b>'+sites[c.site].name+'</b><br>'+missionKinds[c.mission]+' · '+credit(c.reward)+'</div><button class="primary" id="contractPlan">Plan contract dive</button><button class="secondary" id="contractCancel">Cancel contract</button>':v.lastContractWeek===w.week?'<p>Contract already accepted this career week.</p>':contracts.length?'<p>Select an eligible wreck. Complete its hull mapping or research observation assignment to earn additional game money.</p><select class="v18form" id="contractSite">'+contracts.map(({s,i})=>'<option value="'+i+'">'+s.name+'</option>').join('')+'</select><button class="primary" id="acceptResearch">Accept research contract</button>':'<p>Earn a site credential to unlock contracts.</p>')+'<h3>Lake completion bonuses</h3>'+Object.entries(LAKE_BONUS18).map(([l,a])=>{let [n,total]=lakeCount18(l);return '<div class="ledgerRow"><span>'+l+' · '+n+'/'+total+'</span><b>'+(v.bonuses[l]?'✓ Paid':credit(a))+'</b></div>'}).join('')+'<div class="ledgerRow"><span>All 50 wrecks</span><b>'+(v.bonuses.all?'✓ Paid':'$12,500')+'</b></div><h3>Dive milestones</h3>'+Object.entries(MILESTONES18).map(([n,a])=>'<div class="ledgerRow"><span>'+n+' successful dives</span><b>'+(v.milestones[n]?'✓ Paid':credit(a))+'</b></div>').join('')+'<button class="secondary" id="challengeBack">Back to career</button>');
 $('challengeClose').onclick=$('challengeBack').onclick=openCareerHub18;
 if(c){$('contractPlan').onclick=()=>{selected=c.site;chosenMission=c.mission;renderDashboard18();plan(false)};$('contractCancel').onclick=()=>{v.contract=null;saveCareer();openChallenges18()}}else if(contracts.length&&v.lastContractWeek!==w.week)$('acceptResearch').onclick=()=>{let i=Number($('contractSite').value);if(!Number.isInteger(i)||!siteEligible(i)||v.contract||v.lastContractWeek===w.week)return;v.contract={site:i,mission:(i+w.week)%2?3:4,reward:350+Math.min(250,Math.floor(sites[i].depth/10)*10)};v.lastContractWeek=w.week;saveCareer();openChallenges18()};
}
const planMetrics18=planMetrics;planMetrics=function(){let c=career.v18.contract;return (training===null?'<div class="callout"><b>Wreck history</b><br>'+escCareer(HISTORY18[selected][4])+'</div>'+(c&&c.site===selected?'<div class="callout">Research contract: '+missionKinds[c.mission]+' · '+credit(c.reward)+'</div>':'')+(hasRare18()&&penetrationMode==='exterior'?'<div class="callout">Rare photography opportunity · optional gold ring · +'+credit(175+50*gearUpgrade18('survey'))+' after a successful survey.</div>':''):'')+planMetrics18()};
function catalogRows18(){return sites.map((s,i)=>({s,i})).filter(({s,i})=>(lakeFilter==='All'||s.lake.startsWith(lakeFilter))&&(siteStatus18==='all'||(siteStatus18==='surveyed'?!!completed[i]:!completed[i]))).sort((a,b)=>a.s.depth-b.s.depth)}
function openWreckCatalog18(status=siteStatus18){
 siteStatus18=status;let rows=catalogRows18();
 openPanel('<button class="close" id="catalogClose">×</button><div class="eyebrow">WRECK ARCHIVE</div><h2>'+sites.filter((s,i)=>completed[i]).length+' / '+sites.length+' surveyed</h2><p>Select a wreck to read its history, eligibility and dive briefing.</p><div class="v18progress"><i style="width:'+(sites.filter((s,i)=>completed[i]).length/sites.length*100)+'%"></i></div><div style="display:flex;gap:6px;margin:12px 0">'+[['all','All'],['surveyed','Surveyed'],['remaining','Remaining']].map(([k,l])=>'<button class="checkbtn '+(k===siteStatus18?'done':'')+'" id="catalog_'+k+'">'+l+'</button>').join('')+'</div><select class="v18form" id="catalogLake">'+['All',...Object.keys(LAKE_BONUS18)].map(l=>'<option '+(lakeFilter===l?'selected':'')+'>'+l+'</option>').join('')+'</select><p>'+rows.length+' wrecks shown</p><div class="v18list">'+(rows.length?rows.map(({s,i})=>'<button class="choice" data-wreck18="'+i+'"><div><b>'+escCareer(s.name)+'</b><small>'+escCareer(s.lake)+' · '+(s.depthLabel||s.depth+' ft')+'</small><small>'+(completed[i]?'✓ Surveyed'+(career.v18.surveyDates[i]?' · '+new Date(career.v18.surveyDates[i]).toLocaleDateString():' · date unavailable'):siteEligible(i)?'Not yet surveyed':'🔒 '+requiredCertLabel(i))+'</small></div><strong>›</strong></button>').join(''):'<div class="callout">No wrecks match this filter.</div>')+'</div><button class="secondary" id="catalogBack">Back to Explore</button>');
 $('catalogClose').onclick=$('catalogBack').onclick=closePanel;for(let k of ['all','surveyed','remaining'])$('catalog_'+k).onclick=()=>openWreckCatalog18(k);$('catalogLake').onchange=()=>{lakeFilter=$('catalogLake').value;openWreckCatalog18()};document.querySelectorAll('[data-wreck18]').forEach(b=>b.onclick=()=>{selected=+b.dataset.wreck18;renderDashboard18();viewModel()});
}
function renderDashboard18(){
 if(mode==='menu')training=null;let s=sites[selected],h=HISTORY18[selected];career.v18.selected=selected;saveCareer();
 $('record').innerHTML='<strong>'+sites.filter((s,i)=>completed[i]).length+' / '+sites.length+'</strong><small>Wrecks surveyed ›</small>';
 $('certCount').textContent=earned.length+' / '+courses.length+' credentials';$('certStatus').textContent=earned.length?courses[earned[earned.length-1]].name:'Student diver';
 $('selectedWreckName').textContent=s.name;$('selectedWreckMeta').textContent=s.lake+' · '+(s.depthLabel||s.depth+' ft')+' · '+(h[1]||s.year||'Loss date unknown');$('selectedWreckHistory').textContent=h[4];$('selectedWreckReq').textContent=(completed[selected]?'✓ Surveyed · ':'')+(siteEligible(selected)?'Ready to dive':'🔒 '+requiredCertLabel(selected));$('start').textContent=siteEligible(selected)?'Plan dive':'Earn required certification';
 let c=$('selectedWreckArt');c.width=640;c.height=240;let a=c.getContext('2d'),g=a.createLinearGradient(0,0,0,240);g.addColorStop(0,'#346467');g.addColorStop(1,'#071c23');a.fillStyle=g;a.fillRect(0,0,640,240);a.save();a.scale(.53,.53);a.translate(-410,-390);wreck(a,s.kind);a.restore();
}
renderCatalog=renderMenu=renderDashboard18;
viewModel=function(){
 let s=sites[selected],h=HISTORY18[selected];
 openPanel('<button class="close" id="closeModel">×</button><div class="eyebrow">OFFLINE WRECK ARCHIVE</div><h2>'+escCareer(s.name)+'</h2><p>'+escCareer(s.type)+' · '+escCareer(s.lake)+'</p><div class="planMeta"><div>Built<b>'+(h[0]||'Unverified')+'</b></div><div>Lost / abandoned<b>'+(h[1]||'Unverified')+'</b></div><div>Length<b>'+(h[2]?h[2]+' ft':'Unverified')+'</b></div><div>Beam<b>'+(h[3]?h[3]+' ft':'Unverified')+'</b></div></div><h3>History &amp; wreck condition</h3><p>'+escCareer(h[4])+'</p>'+(h[5]?'<p>'+escCareer(h[5])+'</p>':'<p>Specific loss circumstances are not verified in the included references.</p>')+'<div class="callout"><b>Game depth: '+(s.depthLabel||s.depth+' ft')+'</b><br>'+requiredCertLabel(selected)+' · '+(completed[selected]?'Surveyed · revisit anytime':'Not surveyed')+'</div><p><small>Source: '+escCareer(s.credit)+' · '+escCareer(s.source||'3DShipwrecks.org')+(h[6]?' · '+escCareer(h[6]):'')+'. Stylized game illustration; original models are not included.</small></p><button class="primary" id="archivePlan">'+(siteEligible(selected)?'Plan dive':'Earn required certification')+'</button><button class="secondary" id="backModel">All dive sites</button>');
 $('closeModel').onclick=closePanel;$('backModel').onclick=()=>openWreckCatalog18();$('archivePlan').onclick=()=>plan(false);
};
function openCareerHub18(){
 openPanel('<button class="close" id="careerHubClose">×</button><div class="eyebrow">DIVE CAREER</div><h2>Career</h2><div class="walletTotal"><small>GAME WALLET</small><strong>'+credit(career.balance)+'</strong></div>'+((typeof dailyShopCard122==='function')?dailyShopCard122():'')+'<button class="choice" id="hubWallet">Wallet, locker &amp; upgrades ›</button><button class="choice" id="hubJobs">Jobs &amp; businesses ›</button><button class="choice" id="hubChallenges">Challenges, contracts &amp; rewards ›</button><button class="choice" id="hubCoverage">Membership &amp; insurance ›</button><button class="choice" id="hubService">Equipment maintenance ›</button><button class="secondary" id="hubBack">Back to Explore</button>');
 $('careerHubClose').onclick=$('hubBack').onclick=closePanel;$('hubWallet').onclick=()=>openCareer('menu');$('hubJobs').onclick=()=>openJobs();$('hubChallenges').onclick=openChallenges18;$('hubCoverage').onclick=()=>openCoverage18();$('hubService').onclick=()=>openService('menu');
}
function openStats18(){
 let s=career.v18.stats;
 openPanel('<button class="close" id="statClose">×</button><h2>Lifetime diving statistics</h2><div class="v18statgrid">'+[['Logged dives',s.dives],['Successful dives',s.success],['Game dive time',Math.floor(s.time/60)+'m '+s.time%60+'s'],['Maximum game depth',s.depth+' ft'],['Career earnings',credit(s.earnings)],['Paid assignments',s.jobs],['Wrecks surveyed',sites.filter((x,i)=>completed[i]).length+'/50'],['Buddy experience','Level '+buddyLevel18()+'/5']].map(([n,a])=>'<div class="stat"><b>'+a+'</b><small>'+n+'</small></div>').join('')+'</div><p>Earlier-version totals use retained game logs and career records. Time, maximum depth and earnings from records already discarded before this update cannot be recovered.</p><button class="secondary" id="statBack">Back</button>');
 $('statClose').onclick=$('statBack').onclick=openMore18;
}
function openMore18(){
 openPanel('<button class="close" id="moreClose">×</button><h2>More</h2><button class="choice" id="moreLog">Dive log ›</button><button class="choice" id="moreStats">Lifetime statistics ›</button><button class="choice" id="moreBuddy">Edit buddy name ›</button><button class="choice" id="moreColors">Buddy gear colors ›</button><button class="choice" id="moreInfo">About, privacy &amp; saved data ›</button><button class="secondary" id="moreBack">Back to Explore</button>');
 $('moreClose').onclick=$('moreBack').onclick=closePanel;$('moreLog').onclick=openLog;$('moreStats').onclick=openStats18;$('moreBuddy').onclick=editBuddy;$('moreColors').onclick=()=>openBuddyColors18();$('moreInfo').onclick=$('appInfo').onclick;
}
const beforeQuiz18=showQuiz;showQuiz=function(){if(quizIndex===0&&!quizLocked)quizzes[training]=exam18(training,4);beforeQuiz18()};
function jobAllowed18(j){return j&&earned.includes(j.req)&&(![15,16,17].includes(j.req)||professionalActive18())}
const jobsUI18=openJobs;openJobs=function(msg=''){jobsUI18(msg);let body=$('panel');if(body.insertAdjacentHTML){body.insertAdjacentHTML('afterbegin','<div class="callout">Professional membership &amp; insurance: '+(professionalActive18()?'Active':'Inactive')+' <button class="secondary" id="jobCoverage">Manage coverage</button></div>');$('jobCoverage').onclick=()=>openCoverage18();document.querySelectorAll('[data-job]').forEach(b=>{let j=JOBS[+b.dataset.job];b.disabled=!jobAllowed18(j)})}};
startJob=function(i){let j=JOBS[i];if(!jobAllowed18(j)){openJobs('Professional work requires its credential and active coverage. Technician positions need the relevant credential.');return}if(Date.now()-exp.lastJob<20000){openJobs('Next paid assignment available shortly.');return}jobActive={i,step:0,correct:0,questions:exam18(j.req,3,'job')};showJob()};
showJob=function(){let j=JOBS[jobActive.i],q=jobActive.questions[jobActive.step];openPanel('<h2>'+j.name+'</h2><p>Game scenario '+(jobActive.step+1)+' of '+jobActive.questions.length+'</p><div class="question">'+q[0]+'</div>'+q[1].map((a,i)=>'<button class="choice" id="job'+String.fromCharCode(65+i)+'">'+a+'</button>').join('')+'<button class="secondary" id="jobCancel">Cancel assignment</button>');for(let i=0;i<3;i++)$('job'+String.fromCharCode(65+i)).onclick=()=>answerJob(i===q[2]);$('jobCancel').onclick=()=>{jobActive=null;openJobs()}};
answerJob=function(ok){if(!jobActive)return;let j=JOBS[jobActive.i];if(ok)jobActive.correct++;if(++jobActive.step<jobActive.questions.length){showJob();return}let success=jobActive.correct===jobActive.questions.length&&jobAllowed18(j);jobActive=null;if(success){exp.jobs++;exp.lastJob=Date.now();careerTx(j.pay,'Professional assignment · '+j.name);if(j.req===15){let tip=[0,15,25,40][Math.floor(Math.random()*4)];if(tip)careerTx(tip,'Divemaster charter tip')}saveExp();advanceCareer18()}openJobs(success?'Assignment passed · '+credit(j.pay):'Assignment not passed. Retry without a fee.')};
const baseGross18=Object.fromEntries(BUSINESS_ORDERS.map(o=>[o.id,o.gross]));
function syncBusiness18(owner){for(let o of BUSINESS_ORDERS.filter(o=>o.owner===owner))o.gross=Math.round(baseGross18[o.id]*(1+.08*num18(career.v18.businessUpgrades[owner])))}
const businessUI18=businessPanel;businessPanel=function(owner){
 if(!exp.business[owner]){openJobs('Purchase this business first.');return}
 if(!businessActive18(owner)){openPanel('<h2>Business coverage required</h2><p>Activate professional membership and liability insurance, plus the business membership and insurance. Your ownership is unchanged.</p><button class="primary" id="bizCoverage">Manage coverage</button><button class="secondary" id="bizBack18">Back</button>');$('bizCoverage').onclick=()=>openCoverage18();$('bizBack18').onclick=()=>openJobs();return}
 syncBusiness18(owner);businessUI18(owner);
 let body=$('panel'),lev=Math.min(3,num18(career.v18.businessUpgrades[owner])),price=(owner==='boat'?5000:10000)*(lev+1);if(body.insertAdjacentHTML){body.insertAdjacentHTML('afterbegin','<div class="callout"><b>Business upgrade level '+lev+'/3</b><p>Each level adds 8% to virtual order revenue.</p><button class="secondary" id="upgradeBusiness18" '+(lev>=3||career.balance<price?'disabled':'')+'>'+(lev>=3?'Fully upgraded':'Upgrade · '+credit(price))+'</button></div>');$('upgradeBusiness18').onclick=()=>{if(lev>=3||num18(career.v18.businessUpgrades[owner])!==lev||!careerTx(-price,'Business upgrade · '+owner))return;career.v18.businessUpgrades[owner]=lev+1;saveCareer();businessPanel(owner)}}
};
const previewOrder18=previewBusinessOrder;previewBusinessOrder=function(id){let o=BUSINESS_ORDERS.find(o=>o.id===id);if(!o||!businessActive18(o.owner))return;syncBusiness18(o.owner);previewOrder18(id)};
const order18=completeBusinessOrder;completeBusinessOrder=function(id){let o=BUSINESS_ORDERS.find(o=>o.id===id);if(!o||!businessActive18(o.owner))return false;syncBusiness18(o.owner);let result=order18(id);if(result)advanceCareer18();return result};
$('record').onclick=()=>{lakeFilter='All';openWreckCatalog18('surveyed')};$('chooseWreck').onclick=()=>{lakeFilter='All';openWreckCatalog18('all')};$('model').onclick=viewModel;$('navExplore').onclick=closePanel;$('navAcademy').onclick=academy;$('navCareer').onclick=openCareerHub18;$('navMore').onclick=openMore18;$('careerWallet').onclick=openCareerHub18;
surveyBonus18();milestone18();renderDashboard18();
