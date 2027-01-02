// Logic-only mock DOM: exercises game initialization and core state without a browser.
import vm from 'node:vm';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const html=fs.readFileSync(new URL('../www/index.html',import.meta.url),'utf8');
const grad={addColorStop(){}};
const context2d=new Proxy({createLinearGradient:()=>grad,createRadialGradient:()=>grad,measureText:()=>({width:50})},{get(o,k){return o[k]??(()=>{})},set(o,k,v){o[k]=v;return true}});
const elements=new Map(),storage=new Map();
const element=id=>{if(!elements.has(id))elements.set(id,{id,previousElementSibling:{textContent:""},style:{},dataset:{},classList:{add(){},remove(){},toggle(){},contains(){return false}},setAttribute(){},getAttribute(){return null},addEventListener(){},removeEventListener(){},getContext:()=>context2d,getBoundingClientRect:()=>({width:132,height:132,left:0,top:0}),querySelectorAll:()=>[],scrollIntoView(){},value:'',textContent:'',innerHTML:''});return elements.get(id)};
const sandbox={console,innerWidth:393,innerHeight:852,devicePixelRatio:3,document:{getElementById:element,querySelectorAll:()=>[],addEventListener(){},createElement:element,hidden:false},localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},requestAnimationFrame(){},setTimeout(){return 1},clearTimeout(){},location:{reload(){}},performance:{now:()=>0},addEventListener(){},Date,Math};
sandbox.window=sandbox;
vm.createContext(sandbox);
for(const s of html.matchAll(/<script>([\s\S]*?)<\/script>/g))vm.runInContext(s[1],sandbox);
const run=s=>vm.runInContext(s,sandbox);
assert.equal(run('sites.length'),212);
assert.equal(run('courses.length'),41);
assert.equal(run('siteEligible(0)'),false);
assert.equal(run('career.balance'),1000);
assert.equal(run('courseCost(0)'),999);
// Isolate v1.8 bonus systems during legacy payout assertions. Dedicated tests follow.
run('career.v18.milestones={10:true,25:true,50:true,100:true};var weeklyTestBase=weekly18;weekly18=function(){let w=weeklyTestBase();w.paid=true;return w}');
run('career.balance=999;startQuiz(0)');elements.get('payCourse').onclick();
assert.equal(run('career.balance'),0);assert.equal(run('courseCost(0)'),0);
run('startQuiz(0)');assert.equal(run('career.balance'),0);
run('openCareer("menu")');assert(elements.get('panel').innerHTML.includes('Requires Divemaster or higher.'));elements.get('dockShift').onclick();assert.equal(run('career.balance'),0);run('earned=[15];career.v18.coverage.pro={tier:15,dues:10000,insurance:10000};openCareer("menu")');elements.get('dockShift').onclick();assert.equal(run('career.balance'),100);run('earned=[16];career.v18.coverage.pro.tier=16');assert(run('canHelpAdventureOne()'));run('earned=[17];career.v18.coverage.pro.tier=17');assert(run('canHelpAdventureOne()'));run('earned=[]');assert(!run('canHelpAdventureOne()'));
run('careerTx(1000,\"Test fixture\")');
run('earned=[0,1,2,3,4,5,6,7,dryCourse,adventureCourse]; training=null;career.gear=GEAR.map(g=>g.id); selected=sites.findIndex(s=>s.name.toLowerCase().includes("north star"));');
assert(run('selected>=0'));
run('plan(false)');
const state=run('({site:active().name,depth:active().depth,oneDeco:oneDecoAllowed(),bottles:equipped()})');
assert(state.oneDeco);assert.equal(state.bottles.length,2);
run('while(forecast().waves>=5)exp.day++;equipped().forEach(id=>fills[id]=cylinderFill(id,true));analyzed=new Set(equipped());buddyChecked=true;attemptEnterDive()');
assert.equal(run('mode'),'playing');
assert(run('career.balance<1100'));assert(run('careerRun.cost>0'));
const before=run('career.balance');run('elapsed=2;finish(false)');assert.equal(run('career.balance'),before);assert(run('diveLog[0].careerCost>0'));
run('plan(false);while(forecast().waves>=5)exp.day++;equipped().forEach(id=>fills[id]=cylinderFill(id,true));analyzed=new Set(equipped());buddyChecked=true;attemptEnterDive()');assert.equal(run('mode'),'playing');
const reward=run('careerRun.payout');const preReward=run('career.balance');run('photos=[true,true,true];extraDive.checks182={pre:true,arrival:true,entry:true,return:true,station0:true,station1:true,station2:true};extraDive.smb=true;extraDive.line=true;teamSignal=true;p.x=200;elapsed=5;finish(true)');assert.equal(run('career.balance'),preReward+reward);assert.equal(run('diveLog[0].careerReward'),reward);run('finish(true)');assert.equal(run('career.balance'),preReward+reward);
run('plan(false);while(forecast().waves>=5)exp.day++;equipped().forEach(id=>fills[id]=cylinderFill(id,true));analyzed=new Set(equipped());buddyChecked=true;attemptEnterDive()');run('pause()');
assert.equal(run('mode'),'paused');
run('menu(); viewModel();');
assert(elements.get('panel').innerHTML.includes('OFFLINE WRECK ARCHIVE'));
console.log('Mock DOM smoke checks passed: 212 standard dive sites, 41 courses, North Star entry, one-deco setup, course charge/retry, dock reward, charter charges, failed and successful payouts, no double payout, pause, offline archive.');
// Academy regression tests: depth boundary, stable IDs, tuition, training progression and failures.
run('menu();earned=[];academyProgress={logged:0,deepLogged:0,done:{},theory:{}};career.paid=[];career.balance=500');
assert.deepEqual(Array.from(run('COURSE_RULES.slice(0,35).map(r=>r.dives)')),[4,2,0,4,4,4,4,4,2,5,0,0,2,2,2,10,4,4,3,4,4,8,6,2,2,3,2,2,3,2,0,0,0,0,0]);
assert(run('sites.slice(0,ORIGINAL_SITES111).every((s,i)=>s.depth<60||s.depth>100||requirements[i]===adventureCourse)'));
run('earned=[0,8]');assert(run('sites.slice(0,ORIGINAL_SITES111).every((s,i)=>s.depth<60||s.depth>100||!siteEligible(i))'));
run('earned.push(adventureCourse)');assert(run('sites.slice(0,ORIGINAL_SITES111).every((s,i)=>s.depth<60||s.depth>100||siteEligible(i))'));
run('earned=[0,2,8,9];academyProgress.logged=24');assert.equal(run('courseEligible(3)'),false);
run('academyProgress.logged=25');assert.equal(run('courseEligible(3)'),true);
run('earned=[0,1,2,3,4,5,6,8,9];academyProgress.logged=100;academyProgress.deepLogged=24');assert.equal(run('courseEligible(7)'),false);
run('academyProgress.deepLogged=25');assert.equal(run('courseEligible(7)'),true);
run('earned=[];academyProgress={logged:0,deepLogged:0,done:{},theory:{}};career.balance=999;career.paid=[];startQuiz(0)');
elements.get('payCourse').onclick();elements.get('lesson182_0').onclick();assert.equal(run('career.balance'),0);
run('quizRight=quizzes[0].length;quizSummary()');elements.get('quizResultNext').onclick();
const enter=()=>run('for(const id of career.gear){exp.condition[id]=100;exp.service[id]=exp.missionCount}while(forecast().waves>=5)exp.day++;equipped().forEach(id=>fills[id]=cylinderFill(id,true));analyzed=new Set(equipped());buddyChecked=true;attemptEnterDive()');
const complete=()=>run('photos=[true,true,true];extraDive.checks182={pre:true,arrival:true,entry:true,return:true,station0:true,station1:true,station2:true};extraDive.smb=true;extraDive.line=true;teamSignal=true;p.x=200;elapsed=5;finish(true)');
enter();run('elapsed=4;finish(false)');assert.equal(run('courseDone(0)'),0);assert.equal(run('academyProgress.logged'),0);
run('menu();startQuiz(0)');assert.equal(run('trainingPassed'),true);assert.equal(run('career.balance'),0);enter();complete();
assert.equal(run('courseDone(0)'),1);assert.equal(run('earned.includes(0)'),false);assert.equal(run('career.balance'),0);
run('finish(true)');assert.equal(run('courseDone(0)'),1);
for(let i=1;i<4;i++){run('menu();startQuiz(0)');enter();assert.equal(run('incidentEnabled'),true);complete();assert.equal(run('courseDone(0)'),i+1)}
assert.equal(run('earned.includes(0)'),true);assert.equal(run('career.balance'),200);assert.equal(run('academyProgress.logged'),4);
// Existing successful course and profile persisted after reload/migration.
assert.equal(JSON.parse(storage.get('greatLakesAcademyV2')).done[0],4);
assert.equal(JSON.parse(storage.get('greatLakesAcademyV2')).logged,4);
run('menu();careerTx(0,"test funding");career.balance=199;startQuiz(2)');elements.get('payCourse').onclick();elements.get('lesson182_0').onclick();
run('quizRight=quizzes[2].length;quizSummary()');elements.get('quizResultNext').onclick();
assert(elements.get('panel').innerHTML.includes('no required open-water dives'));
elements.get('labAir').onclick();assert.equal(run('earned.includes(2)'),false);elements.get('labCorrect').onclick();elements.get('labCorrect').onclick();elements.get('labCorrect').onclick();
assert.equal(run('earned.includes(2)'),true);assert.equal(run('academyProgress.logged'),4);
assert.equal(run('career.balance'),200);
// Controlled training fault: resolve backup-mask game action; abort earns no dive credit.
run('menu();earned=[0];career.balance=500;startQuiz(8)');elements.get('payCourse').onclick();
run('quizRight=quizzes[8].length;quizSummary()');elements.get('quizResultNext').onclick();enter();
run('incidentEnabled=true;openIncident(incidentDeck[0]);chooseIncident(incidentCurrent.choices.findIndex(c=>c.ok&&!c.returnTeam))');
assert.equal(run('mode'),'playing');assert.equal(run('incidentHistory[0].status'),'Resolved');
run('elapsed=4;finish(false)');assert.equal(run('courseDone(8)'),0);
assert.equal(run('academyProgress.logged'),4);
console.log('Academy tests passed: 60–100 ft lock, logged-dive gates, tuition once, four successful open-water dives, no credit for failure, no duplicate awards, zero-dive nitrox lab, training incident.');
// v1.3 tests
run('menu();earned=[0];selected=sites.findIndex(s=>s.depth<60);while(forecast().waves>=5)exp.day++;plan(false);fills.air={o:21,h:0,psi:1900}');
assert.equal(run('uncheckedCylinders().length'),0);
elements.get('buddyCheck').onclick();assert.equal(run('buddyChecked'),false);
assert(elements.get('panel').innerHTML.includes('underfilled'));
elements.get('replaceAir').onclick();assert(run('fillOK("air")'));
elements.get('buddyCheck').onclick();assert.equal(run('buddyChecked'),true);
run('career.balance=1000;attemptEnterDive()');assert.equal(run('mode'),'playing');
run('elapsed=5;photos=[true,true,true];teamSignal=true;p.x=200;p.y=water+15;buddy.x=200;buddy.y=water+20;markerAction();extraDive.markerFault=true;markerAction();for(let i=0;i<80;i++)tickExpansion(.05)');
assert.equal(run('extraDive.smb'),true);
run('finish(true)');assert.equal(run('diveLog[0].smb'),true);
run('menu();earned=[0,1,8,9,10,11,12,13,14];academyProgress.logged=39');
assert.equal(run('courseEligible(15)'),false);run('academyProgress.logged=40');assert.equal(run('courseEligible(15)'),true);
run('earned.push(15);academyProgress.logged=59');assert.equal(run('courseEligible(16)'),false);run('academyProgress.logged=60');assert.equal(run('courseEligible(16)'),true);
run('earned.push(16);academyProgress.logged=99');assert.equal(run('courseEligible(17)'),false);run('academyProgress.logged=100');assert.equal(run('courseEligible(17)'),true);
run('career.v18.coverage.pro.tier=highestPro18()');let jobBalance=run('career.balance');run('startJob(0);answerJob(true);answerJob(true);answerJob(true)');assert([180,195,205,220].includes(run('career.balance')-jobBalance));
run('startJob(0)');assert.equal(run('jobActive'),null);
run('openMap()');assert(elements.get('panel').innerHTML.includes('Lake Superior'));
run('openService()');assert(elements.get('panel').innerHTML.includes('Equipment service'));
run('menu();earned=[0,8,9];academyProgress.logged=0;career.paid.push(10);academyProgress.theory[10]=true;resumeCourse(10)');elements.get('careRight').onclick();assert.equal(run('earned.includes(10)'),true);
console.log('v1.3 tests passed: optional air check, underfill replacement, SMB deployment and log, professional gates and payout, map, service panel, emergency care lab.');
// v1.4 training gates, gas catalog, analyzer navigation, route collisions and DPV
run('menu();earned=[0,1,2,3,4,5,6,7,8,9];career.balance=10000');
assert.deepEqual(Array.from(run('gasRanges.map(x=>gasBy(x[0]).o+"/"+gasBy(x[0]).h)')),['21/0','32/0','24/25','21/35','18/45','16/50','15/55','12/65']);
assert.equal(run('gasBy("tm17").hypoxic'),true);assert.equal(run('gasBy("tm12").hypoxic'),true);
assert.equal(run('courseEligible(18)'),false);run('earned.push(24)');assert.equal(run('courseEligible(18)'),true);assert.equal(run('courseDone(18)'),2);
run('earned.push(21,23);academyProgress.caveLogged=24');assert.equal(run('courseEligible(25)'),false);run('academyProgress.caveLogged=25');assert.equal(run('courseEligible(25)'),true);
run('earned=[0];selected=sites.findIndex(s=>s.depth<50);plan(false);while(forecast().waves>=5)exp.day++;');enter();assert.equal(run('dpvCanUse()'),false);
run('finish(false);menu();earned=[0,23];plan(false);dpvRental=true;');enter();assert.equal(run('dpvCanUse()'),true);
run('keys={ArrowRight:true,ShiftLeft:true};last=0;tickUpgrade(50)');assert(run('extraDive.dpvBattery<100'));assert(run('extraDive.dpvUsed>0'));
run('extraDive.dpvBattery=0');assert.equal(run('dpvCanUse()'),false);run('finish(false)');
run('menu();earned=[0,18,24];plan(false);penetrationMode="limited";');enter();assert.equal(run('overheadRun()'),true);
run('p.x=620;p.y=685;restrictInterior(600,685)');assert.equal(run('p.x'),600);
run('extraDive.line=true;p.x=620;p.y=685;restrictInterior(600,685)');assert.equal(run('p.x'),620);
run('p.x=700;p.y=580;restrictInterior(700,600)');assert.equal(run('p.y'),600);
run('finish(false);menu();earned=[0,8,9,10,11];career.paid.push(12);academyProgress.theory[12]=true;resumeCourse(12)');enter();
run('extraDive.checks182={pre:true,station0:true};p.x=targets[0].x;p.y=targets[0].y;buddy.x=p.x;buddy.y=p.y;doAction()');assert.equal(run('mode'),'skill');
run('(()=>{let i=(training+courseDone(training))%3;return (3-i)%3})()');let proper=run('extraDive.lastSkill19.correct');elements.get('skillChoice'+((proper+1)%3)).onclick();assert.equal(run('photos[0]'),false);elements.get('skillChoice'+proper).onclick();assert.equal(run('photos[0]'),true);assert(run('extraDive.skillDone.includes("Distressed buddy recognition")'));run('finish(false)');
console.log('v1.4 tests passed: 35 stable credentials, wreck exterior credit, cave log gate, gas mix catalog, DPV lock and battery depletion, interior wall/line gates and rescue skill retry.');
// v1.5 owned equipment requirements and bottle-count regression.
run('menu();earned=courses.map((_,i)=>i);career.balance=10000;career.gear=[];selected=sites.findIndex(s=>s.name.toLowerCase().includes("north star"));plan(false)');
assert(run('gearTechnical()'));
assert.equal(run('stageNeeded()'),1);assert.equal(run('stageCapacity()'),0);
assert(run('gearMissing().includes("Backplate & wing (BPW)")'));
let beforeGear=run('career.balance');
enter();assert.notEqual(run('mode'),'playing');assert.equal(run('career.balance'),beforeGear);
run('career.gear=["bc","cylinders","regulator","stage1"];renderPlan()');assert(run('gearMissing().includes("Backplate & wing (BPW)")'));assert.equal(run('stageCapacity()'),1);
run('career.gear=[...technicalGearBase,"drysuit","stage1"];renderPlan()');assert.equal(run('gearMissing().length'),0);assert.equal(run('missionCosts().rental'),0);
run('plannedFinal="oxygen";renderPlan()');assert.equal(run('stageNeeded()'),2);assert(run('gearMissing().some(x=>x.includes("additional stage/deco"))'));
run('career.gear.push("stage2")');assert.equal(run('gearMissing().length'),0);
run('plannedFinal=null;renderPlan()');enter();assert.equal(run('mode'),'playing');run('finish(false)');
run('menu();selected=sites.findIndex(s=>s.depth>225);plan(false);plannedBottom="tm15";plannedStage="ean50";plannedFinal="oxygen";renderPlan()');assert.equal(run('stageNeeded()'),3);assert(run('gearMissing().some(x=>x.includes("additional stage/deco"))'));
run('career.gear.push("stage3")');assert.equal(run('gearMissing().length'),0);
run('menu();selected=sites.findIndex(s=>s.depth<50);career.gear=[];plan(false)');assert.equal(run('gearTechnical()'),false);assert.equal(run('buoyancyRig()'),'Rental recreational BC');assert.equal(run('gearMissing().length'),0);enter();assert.equal(run('mode'),'playing');run('finish(false)');
run('menu();selected=sites.findIndex(s=>s.depth<50);career.gear=["bpw"];plan(false)');assert.equal(run('buoyancyRig()'),'Owned BPW');
run('menu();career.gear=[];career.paid.push(3);academyProgress.theory[3]=true;resumeCourse(3)');assert(run('gearTechnical()'));assert(run('gearMissing().length>0'));enter();assert.notEqual(run('mode'),'playing');
assert(run('isServiceCylinder("doubles")&&isServiceCylinder("stage1")&&!isServiceCylinder("bpw")'));
console.log('v1.5 equipment tests passed: recreational rental, owned BPW required, no tech rental charges, entry blocked before charge, one/two/three stage bottles, technical training gate and cylinder service eligibility.');
// v1.6 business prices, operating profit, tip range, cooldown, discounts.
run('menu();earned=[];exp.business={boat:false,shop:false};exp.businessOps={};career.balance=300000;buyBusiness("boat")');
assert.equal(run('exp.business.boat'),false);assert.equal(run('career.balance'),300000);
run('earned=courses.map((_,i)=>i);buyBusiness("boat")');assert.equal(run('career.balance'),300000);await elements.get('businessAd111').onclick();assert.equal(run('career.balance'),300000);assert.equal(run('exp.business.boat'),false);
run('var originalReward111=rewarded111;rewarded111=async()=>true;buyBusiness("boat")');await elements.get('businessAd111').onclick();assert.equal(run('career.balance'),225000);
run('buyBusiness("shop")');await elements.get('businessAd111').onclick();assert.equal(run('career.balance'),75000);
run('buyBusiness("shop")');assert.equal(run('career.balance'),75000);
run('career.v18.coverage={pro:{tier:17,dues:10000,insurance:10000},boat:{dues:10000,insurance:10000},shop:{dues:10000,insurance:10000}};openJobs()');elements.get('buyBoat').onclick();assert(elements.get('panel').innerHTML.includes('Run local wreck charter'));
elements.get('bizOrder_localCharter').onclick();assert(elements.get('panel').innerHTML.includes('Complete simulated order'));
let savedRandom=run('Math.random');run('Math.random=()=>.99');elements.get('businessConfirm').onclick();
assert.equal(run('businessStats("boat").tips'),216);assert.equal(run('businessStats("boat").profit'),1036);
assert.equal(run('career.balance'),76036+150); // first eligible daily shop payoutassert.equal(run('completeBusinessOrder("localCharter")'),false);
run('Math.random=()=>0;businessStats("boat").last=0;completeBusinessOrder("localCharter")');assert.equal(run('businessStats("boat").tips'),216);assert.equal(run('businessStats("boat").runs'),2);sandbox.Math.random=savedRandom;
run('businessPanel("shop")');assert(elements.get('panel').innerHTML.includes('Service customer equipment'));
assert.equal(run('completeBusinessOrder("serviceBatch")'),true);assert.equal(run('businessStats("shop").profit'),410);
assert.equal(run('completeBusinessOrder("gearSales")'),false);run('businessStats("shop").last=0');assert.equal(run('completeBusinessOrder("gearSales")'),true);
run('businessStats("shop").last=0');assert.equal(run('completeBusinessOrder("openWaterClass")'),true);
assert.equal(run('businessStats("shop").profit'),3060);
run('businessStats("shop").last=0;career.balance=10');assert.equal(run('completeBusinessOrder("gearSales")'),false);assert.equal(run('career.balance'),10);
run('career.balance=200000;menu();selected=sites.findIndex(s=>s.depth<50);career.gear=[];exp.business={boat:false,shop:false};plan(false);dpvRental=false');let withoutBusiness=run('missionCosts()');
run('exp.business={boat:true,shop:true}');let withBusiness=run('missionCosts()');
assert.equal(withBusiness.charter,0);assert.equal(withBusiness.rental,withoutBusiness.rental-Math.round(withoutBusiness.rental*.25));assert.equal(withBusiness.gas,withoutBusiness.gas-Math.round(withoutBusiness.gas*.5));assert.equal(withBusiness.total,withBusiness.charter+withBusiness.rental+withBusiness.gas);
assert.equal(run('personalGearPrice(GEAR.find(g=>g.id==="bc"))'),300);assert.equal(run('personalServicePrice("bpw")'),20);
run('saveExp()');assert.equal(run('businessStats("shop").runs'),3);
console.log('v1.6 business tests passed: ownership, swapped pricing, operating capital, discounts, charter tips, service, sales, classes, cooldowns and duplicate-payment prevention.');

// v1.7 professional discounts and technician jobs
run('exp.business.shop=false;career.paid=[];earned=[15]');assert.equal(run('personalGearPrice({cost:1000})'),850);assert.equal(run('courseCost(0)'),899);
run('earned=[16]');assert.equal(run('personalGearPrice({cost:1000})'),800);assert.equal(run('courseCost(0)'),849);
run('earned=[17]');assert.equal(run('personalGearPrice({cost:1000})'),700);assert.equal(run('courseCost(0)'),749);
run('exp.business.shop=true');assert.equal(run('personalGearPrice({cost:1000})'),600);assert.equal(run('courseCost(0)'),500);
run('earned=[30];exp.lastJob=0;career.balance=1000;startJob(3);answerJob(true);answerJob(true);answerJob(true)');assert.equal(run('career.balance'),1120);
run('earned=[33];exp.lastJob=0;startJob(6);answerJob(true);answerJob(true);answerJob(true)');assert.equal(run('career.balance'),1320);
console.log('v1.7 discounts and technician jobs passed');

// v1.8-specific regression checks. Restore actual challenge logic.
run('weekly18=weeklyTestBase;career.v18.weekly={week:Math.floor(career.v18.day/7),dives:0,jobs:0,paid:true};career.v18.contract=null;career.v18.milestones={10:true,25:true,50:true,100:true}');
assert.equal(run('HISTORY18.length'),212);
assert.equal(run('courseBanks18.length'),41);
assert(run('courseBanks18.slice(0,35).every(b=>b.length===28&&b.every(q=>new Set(q.slice(1)).size===3))'));
assert(run('Object.values(jobBank18).every(b=>b.length===12)'));
run('menu();openMore18()');elements.get('moreInfo').onclick();assert(elements.get('panel').innerHTML.includes('About & privacy'));
run('menu();openWreckCatalog18("surveyed")');assert(elements.get('panel').innerHTML.includes('surveyed'));
run('lakeFilter="Lake Erie";siteStatus18="remaining"');assert(run('catalogRows18().every(({s,i})=>s.lake.startsWith("Lake Erie")&&!completed[i])'));
run('menu();earned=[0,15];career.balance=5000;career.v18.coverage={};exp.lastJob=0;startJob(0)');assert.equal(run('jobActive'),null);
assert(run('renewCoverage18("pro","dues")'));assert(!run('professionalActive18()'));assert(run('renewCoverage18("pro","insurance")'));assert(run('professionalActive18()'));
assert.equal(run('career.balance'),4675);
run('career.v18.day+=365');assert(!run('professionalActive18()'));assert(run('earned.includes(15)'));
run('career.v18.day=0;career.v18.minimized=false;career.gear=GEAR.map(g=>g.id);earned=courses.map((_,i)=>i);selected=sites.findIndex(s=>s.depth<50);plan(false)');enter();assert.equal(run('mode'),'playing');
elements.get('computerToggle').onclick();assert.equal(run('career.v18.minimized'),true);assert.equal(JSON.parse(storage.get('greatLakesCareerV1')).v18.minimized,true);
run('finish(false);menu();plan(false)');enter();assert.equal(run('career.v18.minimized'),true);
run('extraDive.dpvEquipped=true;dpvFault=true;p.vx=180;p.vy=0');assert(run('swimWorkload18(false)>1.35'));
run('p.vx=0');assert(run('swimWorkload18(false)<1.1'));
run('photos=[true,false,false];pause()');elements.get('quit').onclick();assert(elements.get('panel').innerHTML.includes('End this mission early?'));
elements.get('earlyConfirm').onclick();assert.equal(run('missionAbort'),true);assert.equal(run('mode'),'playing');
let partial=run('Math.floor(careerRun.payout*.25)'),bal=run('career.balance');run('p.x=200;p.y=water+12;buddy.x=195;buddy.y=water+15;teamSignal=true;elapsed=6;finish(true)');
assert.equal(run('diveLog[0].success'),false);assert.equal(run('diveLog[0].teamReturned'),true);assert.equal(run('diveLog[0].earlyReturn'),true);assert.equal(run('diveLog[0].careerReward'),partial);assert.equal(run('career.balance'),bal+partial);
run('menu();earned=[0,8,9];career.paid.push(24);academyProgress.theory[24]=true;academyProgress.done[24]=0;career.balance=5000;resumeCourse(24)');enter();
assert(run('isWreckTraining18()'));assert.equal(run('targets[0].x'),570);run('underwater()');complete();
assert.equal(run('courseDone(24)'),1);assert(elements.get('panel').innerHTML.includes('Start training dive 2 of 2'));elements.get('next').onclick();assert.equal(run('training'),24);assert(run('trainingPassed'));assert(elements.get('panel').innerHTML.includes('Training 2 / 2'));enter();complete();assert(run('earned.includes(24)'));
run('menu();career.gear=[];career.balance=10000;openGear18("bc","menu","Red")');elements.get('confirmGear').onclick();assert(run('career.gear.includes("bc")'));assert.equal(run('gearColor18("bc","#000")'),'#ba4951');assert.equal(JSON.parse(storage.get('greatLakesCareerV1')).v18.colors.bc,'Red');
run('career.v18.bonuses={};completed={};sites.forEach((s,i)=>{if(s.lake.startsWith("Lake Erie"))completed[i]=true});career.balance=10000;careerResult=null;surveyBonus18()');assert.equal(run('career.balance'),12500);run('surveyBonus18()');assert.equal(run('career.balance'),12500);
run('sites.forEach((s,i)=>completed[i]=true);surveyBonus18()');assert.equal(run('career.balance'),40000);run('surveyBonus18()');assert.equal(run('career.balance'),40000);
assert.equal(JSON.parse(storage.get('greatLakesCareerV1')).v18.bonuses.all,true);
run('career.v18.weekly={week:Math.floor(career.v18.day/7),dives:0,jobs:1,paid:false};advanceCareer18("job")');assert.equal(run('career.balance'),40300);
console.log('v1.8 tests passed: 51 histories, 840 certification question entries, 84 job question entries, archive/filter, coverage/expiry, persisted compact computer, failed-DPV workload, safe partial return and reward, wreck training and next-dive progression, gear color, one-time retroactive lake and all-wreck bonuses, weekly reward.');

// v1.8.1 camera framing, contextual action availability, and route traversability.
run('menu();earned=courses.map((_,i)=>i);career.gear=GEAR.map(g=>g.id);career.balance=100000;career.v18.minimized=true;selected=0;plan(false);penetrationMode="advanced";');enter();
assert.equal(run('mode'),'playing');
run('extraDive.checks182={pre:true,arrival:true,entry:true}');
assert.equal(elements.get('photo').hidden,true);assert.equal(elements.get('lineControl').hidden,true);
assert.equal(elements.get('smb').hidden,true);
run('extraDive.dpvEquipped=false;controls181()');assert.equal(elements.get('boost').hidden,true);
run('p.x=570;p.y=685;buddy.x=515;buddy.y=690;controls181()');assert.equal(elements.get('lineControl').hidden,false);assert.equal(elements.get('photo').hidden,true);
assert.equal(run('routeMoveAllowed181(600,685,620,685,false)'),false);
assert.equal(run('routeMoveAllowed181(600,685,620,685,true)'),true);
assert.equal(run('routeMoveAllowed181(870,610,900,610,true)'),false);
assert.equal(run('routeMoveAllowed181(870,700,900,700,true)'),true);
assert.equal(run('routeMoveAllowed181(1170,780,1210,780,true)'),false);
assert.equal(run('routeMoveAllowed181(1170,708,1210,708,true)'),true);
run('extraDive.line=true;controls181()');assert.equal(elements.get('lineControl').hidden,true);assert.equal(elements.get('photo').hidden,false);
// Passage boundary and door centers agree with the actual line geometry.
assert(run('bulkheads181().every(w=>routeLine181().some(([x,y])=>x===w.x&&y>=w.lo&&y<=w.hi))'));
run('photos=[true,false,false];p.x=1010;p.y=690;p.face=1;buddy.x=800;buddy.y=605;buddy.vx=buddy.vy=0;for(let i=0;i<120;i++)moveBuddy(.05);controls181()');
assert(run('buddy.x>885&&buddyRange()<145'));
assert.equal(elements.get('photo').hidden,true);
run('p.x=1390;p.y=737;buddy.x=1080;buddy.y=765;buddy.vx=buddy.vy=0;photos=[true,true,false];for(let i=0;i<160;i++)moveBuddy(.05);controls181()');
assert(run('buddy.x>1190&&buddyRange()<145'));assert.equal(elements.get('photo').hidden,false);
run('photos=[true,true,true];teamSignal=true;controls181();underwater()');assert.equal(elements.get('photo').hidden,true);assert.equal(elements.get('lineControl').hidden,true);assert.equal(elements.get('smb').hidden,true);assert(elements.get('guidance').textContent.includes('FOLLOW LINE TO EXIT'));
run('p.x=570;p.y=690;p.face=-1;for(let i=0;i<220;i++)moveBuddy(.05)');
assert(run('buddy.x<610&&buddyRange()<145'));
run('p.x=200;p.y=water+14;buddy.x=200;buddy.y=water+20;controls181()');assert.equal(elements.get('smb').hidden,false);
run('extraDive.smb=true;controls181()');assert.equal(elements.get('smb').hidden,true);
run('resetCamera181()');assert(Math.abs(run('p.y-camera.y-swimBand181(H,cameraBounds181.top,cameraBounds181.bottom)'))<.01);
run('p.y=735;resetCamera181();underwater()');assert(run('p.y-camera.y>250&&p.y-camera.y<620'));
assert.equal(run('swimBand181(852,244,685)'),451.27);
run('p.y=water+14;resetCamera181();underwater()');assert(run('camera.y< -300'));
run('finish(false);menu();');assert.equal(JSON.parse(storage.get('greatLakesCareerV1')).v18.minimized,true);
console.log('v1.8.1 tests passed: fixed camera at surface/bottom, true compartment openings, line challenge/action visibility, two-way buddy traversal, optional SMB and DPV control hiding, retained compact setting.');
run('menu();career.balance=100000;earned=courses.map((_,i)=>i);career.gear=GEAR.map(g=>g.id);selected=sites.findIndex(s=>s.depth>225);plan(false);penetrationMode="advanced";plannedBottom="tm15";plannedStage="ean50";plannedFinal="oxygen";renderPlan()');enter();
assert.equal(run('mode'),'playing');assert(run('travelRequired()'));
run('extraDive.checks182.pre=true;activeGas="travel21";p.y=gameGateY();p.x=200;updateHUD()');assert(elements.get('guidance').textContent.includes('SWITCH TO'));
run('finish(false);menu()');
console.log('v1.8.1 travel-gas prompt priority passed.');

// v1.8.2: new lessons, mandatory checkpoints, persistence and shared supplies.
run('menu();career.v182.lessons={};lesson182(2,()=>{})');
assert(elements.get('panel').innerHTML.includes('no-decompression limit'));
elements.get('lesson182_1').onclick();assert(!run('career.v182.lessons[2]'));
elements.get('lesson182_0').onclick();assert(run('career.v182.lessons[2]'));
run('lesson182(0,()=>{})');assert(elements.get('panel').innerHTML.includes('PSI is cylinder pressure'));
elements.get('lesson182_0').onclick();assert(run('career.v182.lessons[0]'));
// Open water: swim cannot pass precheck gate, no skill advancement until GAS confirmed.
run('menu();earned=[];career.paid=[0];academyProgress.theory[0]=true;academyProgress.done[0]=0;career.balance=10000;resumeCourse(0)');enter();
run('incidentEnabled=false;keys={ArrowDown:true};last=0;for(let i=1;i<=30;i++)tickUpgrade(i*50)');assert(run('p.y<=water+38'));
run('keys={};buddy.x=p.x;buddy.y=p.y;openGas()');assert(elements.get('panel').innerHTML.includes('Pre-descent pressure check'));
elements.get('gasBack182').onclick();assert(!run('extraDive.checks182.pre'));
run('openGas()');elements.get('gasResume').onclick();assert(run('extraDive.checks182.pre'));
run('p.x=targets[0].x;p.y=targets[0].y;buddy.x=p.x;buddy.y=p.y;doAction()');assert.equal(run('mode'),'playing');assert(!run('photos[0]'));
run('openGas()');assert(elements.get('panel').innerHTML.includes('Skill station 1'));elements.get('gasResume').onclick();assert(run('extraDive.checks182.station0'));
run('doAction()');assert.equal(run('mode'),'skill');run('mode="playing";closePanel();finish(false)');assert.equal(run('diveLog[0].pressureChecks.length'),2);
run('menu();academyProgress.done[0]=1;resumeCourse(0)');enter();run('incidentEnabled=false;extraDive.checks182.pre=true;photos=[true,false,false];p.x=targets[1].x;p.y=targets[1].y;buddy.x=p.x-30;buddy.y=p.y;activeGas=buddy.activeGas=plannedBottom;openGas()');elements.get('gasResume').onclick();
assert.equal(run('currentDrill().kind'),'share');
run('shareAction182()');assert.equal(run('extraDive.share182.donor'),'buddy');assert(run('extraDive.share182.drill'));
let drillRecipient=run('tank[activeGas]'),drillDonor=run('buddy.tanks[activeGas]');
run('for(let i=0;i<65&&shareState182();i++){drainPlayer182(.05,.4);updateBuddyGas(.05)}');
assert(run('photos[1]'));assert.equal(run('extraDive.share182'),null);assert.equal(run('tank[activeGas]'),drillRecipient);assert(run('buddy.tanks[activeGas]<'+drillDonor));assert(!run('missionAbort'));
run('finish(false)');
// Tech checks: mandatory at arrival, before line entry, before returning and at deco stop.
run('menu();earned=courses.map((_,i)=>i);career.gear=GEAR.map(g=>g.id);career.balance=100000;selected=sites.findIndex(s=>s.depth>130&&s.depth<150);career.v182.lastDeco=null;plan(false);penetrationMode="advanced";renderPlan()');enter();
assert.equal(run('mode'),'playing');run('incidentEnabled=false;buddy.x=p.x;buddy.y=p.y;openGas()');elements.get('gasResume').onclick();
run('p.x=targets[0].x;p.y=targets[0].y;buddy.x=p.x-25;buddy.y=p.y;lineAction()');assert.equal(run('markerChallenge'),null);
run('openGas()');assert(elements.get('panel').innerHTML.includes('Arrival pressure check'));elements.get('gasResume').onclick();
run('lineAction()');assert.equal(run('markerChallenge'),null);run('openGas()');assert(elements.get('panel').innerHTML.includes('Pre-entry pressure check'));elements.get('gasResume').onclick();
assert(run('extraDive.checks182.entry'));run('lineAction()');assert(run('markerChallenge==="line"||extraDive.markerFault'));
run('extraDive.line=true;markerChallenge=null;photos=[true,true,true];p.x=200;p.y=water+14;buddy.x=195;buddy.y=p.y;teamSignal=true;extraDive.smb=true;openGas()');assert(elements.get('panel').innerHTML.includes('Return pressure check'));elements.get('gasResume').onclick();
assert(run('returnChecks182()'));
run('armed=true;ascentStarted=false;buildStops();stopIndex=stopQueue.findIndex(s=>gasBy(s.gas).stage);p.y=stageNow().y;buddy.y=p.y;buddy.x=p.x;activeGas=buddy.activeGas=plannedBottom;openGas()');assert(elements.get('panel').innerHTML.includes('Confirm &amp; switch gas'));let stage=run('stageNow().gas');elements.get('confirmSwitch19').onclick();assert(run('decoVerified19(stageNow(),stopIndex)'));assert.equal(run('activeGas'),stage);
run('finish(false)');
// Remember actual last dive's deco selection (including one-cylinder preference); never save a cancelled plan.
run('menu();selected=sites.findIndex(s=>s.name.toLowerCase().includes("north star"));plan(false);plannedStage="oxygen";plannedFinal=null;renderPlan()');enter();assert.equal(run('mode'),'playing');
assert.equal(run('career.v182.lastDeco.stage'),'oxygen');run('finish(false);menu();plan(false)');
assert.equal(run('plannedStage'),'oxygen');assert.equal(run('plannedFinal'),null);
run('plannedStage="ean50";menu();plan(false)');assert.equal(run('plannedStage'),'oxygen');
assert.equal(run('loadCareer().v182.lastDeco.stage'),'oxygen');
// Incompatible one-cylinder preference on a required-two-cylinder site gets a second cylinder.
run('menu();selected=sites.findIndex(s=>s.depth>225);plan(false)');assert(run('plannedFinal&&plannedStage!==plannedFinal'));
// Termination quota per course persists on occurrence (also if player abandons).
run('menu();career.v182.termination={};earned=[0];career.paid.push(8);academyProgress.theory[8]=true;academyProgress.done[8]=0;resumeCourse(8)');enter();
run('openIncident(incidentDeck.find(e=>e.id==="suit"))');assert.equal(run('mode'),'incident');assert(run('career.v182.termination[8]'));
run('finish(false);menu();resumeCourse(8)');enter();assert(!run('availableIncidents().some(e=>e.abort)'));assert(run('availableIncidents().some(e=>!e.abort)'));assert(run('loadCareer().v182.termination[8]'));
run('finish(false)');
// Emergency donation in either direction: real two-stream drain, no recipient refill, no normal mission credit.
run('menu();earned=courses.map((_,i)=>i);career.balance=100000;selected=sites.findIndex(s=>s.depth<50);plan(false)');enter();
run('incidentEnabled=false;activeGas=buddy.activeGas=plannedBottom;tank[activeGas]=10;buddy.tanks[activeGas]=80;buddy.x=p.x-30;buddy.y=p.y;updateHUD()');assert.equal(elements.get('airShare182').hidden,false);run('shareAction182()');assert(run('missionAbort'));assert.equal(run('extraDive.share182.donor'),'buddy');
run('drainPlayer182(1,.5);updateBuddyGas(1)');assert.equal(run('tank[activeGas]'),10);assert(run('buddy.tanks[activeGas]<79.5'));assert.equal(run('air'),run('buddy.gas'));
run('p.x=200;p.y=water+12;buddy.x=195;buddy.y=water+15;teamSignal=true;elapsed=6;finish(true)');assert(run('diveLog[0].teamReturned'));assert(!run('diveLog[0].success'));assert.equal(run('diveLog[0].airShare[0].donor'),'buddy');
run('menu();plan(false)');enter();run('incidentEnabled=false;activeGas=buddy.activeGas=plannedBottom;tank[activeGas]=80;buddy.tanks[activeGas]=0;air=80;buddy.gas=0;buddy.x=p.x-30;buddy.y=p.y;endGasEmergency()');assert.equal(run('extraDive.share182.donor'),'player');assert.equal(run('mode'),'playing');
run('drainPlayer182(1,.5);updateBuddyGas(1)');assert.equal(run('buddy.tanks[activeGas]'),0);assert(run('tank[activeGas]<79.5'));
run('tank[activeGas]=0;air=0;buddy.gas=0;endGasEmergency()');assert.equal(run('mode'),'ended');assert(!run('diveLog[0].success'));
// No donor available still ends dive; depth-based game-over behavior remains.
run('menu();selected=sites.findIndex(s=>s.depth>150);plan(false)');enter();run('activeGas=buddy.activeGas=plannedBottom;tank[activeGas]=0;buddy.tanks[activeGas]=0;air=buddy.gas=0;p.y=targets[2].y;endGasEmergency()');assert(run('criticalGameOver'));assert.equal(run('mode'),'ended');
run('menu();selected=sites.findIndex(s=>s.depth<50);plan(false)');enter();elements.get('ndlInfo182').onclick();assert.equal(run('mode'),'ndlInfo');assert(elements.get('panel').innerHTML.includes('not gas remaining'));elements.get('closeNDL182').onclick();assert.equal(run('mode'),'playing');run('finish(false)');
// Simulate a completely new JavaScript context reading the persisted save.
const restarted={...sandbox,window:undefined,Math:Math,requestAnimationFrame(){}};restarted.window=restarted;vm.createContext(restarted);
for(const s of html.matchAll(/<script>([\s\S]*?)<\/script>/g))vm.runInContext(s[1],restarted);
assert(vm.runInContext('career.v182.lessons[0]&&career.v182.lessons[2]&&career.v182.termination[8]',restarted));
assert(vm.runInContext('career.v182.lastDeco!==null',restarted));
console.log('v1.8.2 tests passed: lessons, NDL help, pre-descent movement gate, station checks, tech arrival/entry/return/deco checks, persisted last deco gas and per-course incident limit, shared cylinders in both directions, practice without abort, emergency team return, no-donor game over, new-context save migration.');
// 1.9 regression checks.
run('menu();earned=courses.map((_,i)=>i);career.gear=GEAR.map(g=>g.id);career.balance=100000;openMap()');
assert.equal(run('sites.length'),212);assert.equal(run('sites[50].name'),'SS Regina');assert.equal(run('lakeCount18("Lake Huron")[1]'),48);assert.equal(run('mapPins19.length'),51);
elements.get('mapPlus19').onclick();assert(run('mapView19.zoom>1'));run('mapLakeSelect19("Lake Huron");chooseMapWreck19(50)');assert(elements.get('mapSelected19').innerHTML.includes('SS Regina'));
assert(run('COURSE_RULES.every((r,i)=>Array.from({length:r.dives},(_,k)=>skillDrills(i,k)).flat().every(d=>d.kind!=="challenge"||stationRows19[d.title]?.length>=2))'));
assert(run('skillQuestion19("Backup light awareness").prompt!==skillQuestion19("Backup light awareness").prompt'));
run('menu();selected=sites.findIndex(s=>s.depth<50);plan(false);plannedBottom="ean32";renderPlan();while(forecast().waves>=5)exp.day++;equipped().forEach(id=>fills[id]=cylinderFill(id,true));fills.ean32={o:33,h:0,psi:3000}');
assert(run('fillOK("ean32")'));run('fills.ean32.o=34');assert(!run('fillOK("ean32")'));run('fills.ean32.o=33;analyzed=new Set(equipped());buddyChecked=true;attemptEnterDive()');assert.equal(run('mode'),'playing');assert.equal(run('gasBy("ean32").o'),33);assert.equal(run('career.v19.lastBack'),'ean32');
run('finish(false);menu();plan(false)');assert.equal(run('plannedBottom'),'ean32');assert.equal(run('loadCareer().v19.lastBack'),'ean32');
run('menu();academyProgress.done[0]=4;academy();retakeMenu19(0)');assert(elements.get('panel').innerHTML.includes('Retake full course'));element('practiceRound19').value='1';elements.get('practice19').onclick();assert.equal(run('courseDone(0)'),1);assert.equal(run('missionCosts().payout'),0);
enter();assert.equal(run('mode'),'playing');assert.equal(run('gasCheckKind182()'),'training');complete();assert(run('diveLog[0].practice'));assert(run('diveLog[0].success'));assert.equal(run('academyProgress.done[0]'),4);assert(elements.get('panel').innerHTML.includes('Original credential retained'));elements.get('next').onclick();
run('retakeMenu19(0)');elements.get('fullRetake19').onclick();run('quizRight=quizzes[0].length;quizSummary()');elements.get('quizResultNext').onclick();assert.equal(run('courseDone(0)'),0);enter();complete();assert.equal(run('career.v19.retakes[0].round'),1);assert.equal(run('academyProgress.done[0]'),4);run('academy();retakeMenu19(0)');assert(elements.get('panel').innerHTML.includes('Resume full retake'));elements.get('resumeRetake19').onclick();assert.equal(run('courseDone(0)'),1);assert.equal(run('loadCareer().v19.retakes[0].round'),1);
run('menu();selected=50;plan(false)');enter();run('extraDive.weather.night=false;extraDive.weather.visibility=55');assert(!run('darkness19()'));run('extraDive.weather.night=true');assert(run('darkness19()'));run('underwater();extraDive.weather.night=false;extraDive.weather.visibility=15');assert(run('darkness19()'));run('underwater();finish(false)');
run('stopQueue=[{gas:"ean50"},{gas:"ean50"},{gas:"oxygen"}]');assert.equal(run('decoKey19(stopQueue[0],0)'),run('decoKey19(stopQueue[1],1)'));assert.notEqual(run('decoKey19(stopQueue[1],1)'),run('decoKey19(stopQueue[2],2)'));
console.log('v1.9 tests passed: chart, SS Regina, all practical question variants, measured gas tolerance, back gas memory, free practice/retake progress and reload, darkness, same-gas stop checkpoint grouping.');
// 1.10 experience and continuity regression checks.
run('menu();earned=courses.map((_,i)=>i);career.gear=GEAR.map(g=>g.id);career.balance=100000;selected=sites.findIndex(s=>s.depth<50);plan(false);plannedBottom="ean32";fills.ean32={o:32,h:0,psi:3000};analyzeCylinder("ean32")');
assert(!elements.get('panel').innerHTML.includes('id="hValue"'));assert(elements.get('panel').innerHTML.includes('id="oValue"'));element('oValue').value='32';elements.get('verifyGas').onclick();assert(run('analyzed.has("ean32")'));
assert(run('gases.filter(g=>g.h===0).every(g=>Array.from({length:100},()=>cylinderFill(g.id).h).every(h=>h===0))'));
run('fills.ean32.h=1');assert(!run('fillOK("ean32")'));run('fills.ean32.h=0');
run('analyzeCylinder(gases.find(g=>g.h>0).id)');assert(elements.get('panel').innerHTML.includes('id="hValue"'));
run('plannedBottom="ean32";renderPlan();openPresets110()');elements.get('savePreset110_1').onclick();assert(run('ux110.presets.Recreational.bottom==="ean32"'));run('plannedBottom="air";openPresets110()');elements.get('loadPreset110_1').onclick();assert(run('plannedBottom==="ean32"&&analyzed.size===0&&!buddyChecked'));
run('openBuddies110()');element('newBuddy110').value='Jordan';elements.get('addBuddy110').onclick();assert.equal(run('buddyName'),'Jordan');assert(run('ux110.buddies.Jordan.success===0'));
run('ux110.season="Winter"');assert.equal(run('forecast().season'),'Winter');assert(run('missionKinds.includes("Winter ice overhead practice")'));
run('ux110.season="Summer";chosenMission=0;plan(false)');enter();assert.equal(run('mode'),'playing');
run('penetrationMode="limited";extraDive.weather.night=false;extraDive.weather.visibility=55;p.y=695;p.x=610');const a=run('penetrationShade110()');run('p.x=800');const b=run('penetrationShade110()');run('p.x=1000');const c=run('penetrationShade110()');assert.equal(a,0);assert(b>0&&c>b);run('underwater()');
run('penetrationMode="exterior";p.x=540;elapsed=10;photos=[true,false,false];saveDive110(true);saveCareer()');const savedBalance=run('career.balance'),savedGas=run('tank[activeGas]');
const restored110={...sandbox,window:undefined,Math:Math,requestAnimationFrame(){}};restored110.window=restored110;vm.createContext(restored110);
for(const s of html.matchAll(/<script>([\s\S]*?)<\/script>/g))vm.runInContext(s[1],restored110);
const r110=s=>vm.runInContext(s,restored110);
assert(elements.get('panel').innerHTML.includes('Continue your dive?'));assert(r110('resumeDive110()'));assert.equal(r110('mode'),'paused');assert.equal(r110('career.balance'),savedBalance);assert.equal(r110('tank[activeGas]'),savedGas);assert(r110('photos[0]'));assert.equal(r110('elapsed'),10);
elements.get('finishMenu').insertAdjacentHTML=(where,html)=>elements.get('panel').innerHTML+=html;
r110('finish(false)');assert(!storage.has('greatLakesActiveDive110'));assert(elements.get('panel').innerHTML.includes('finishAcademy110'));assert(elements.get('panel').innerHTML.includes('finishWallet110'));elements.get('finishAcademy110').onclick();assert(elements.get('panel').innerHTML.includes('Dive academy'));
r110('career.gear=career.gear.filter(id=>id!=="bc");openUsed110("menu")');elements.get('used110_bc').onclick();assert(r110('career.gear.includes("bc")'));assert.equal(r110('gearCondition("bc")'),75);
r110('openSettings110()');elements.get('setting110_left').checked=true;elements.get('setting110_left').onchange();assert(r110('settings110.left'));
console.log('v1.10 tests passed: helium-free analyzer, helium-containing analyzer, reusable presets and fresh verification, saved buddy, seasons/extra missions, gradual light, avatar drawing, cold restart checkpoint with identical gas and wallet, completion navigation, used equipment and settings.');
// 1.11 additions. StoreKit supply is mocked solely for deterministic unit tests;
// the shipped game has no free purchase bypass.
run('menu();earned=courses.map((_,i)=>i);career.gear=GEAR.map(g=>g.id);career.balance=100000;state111.ads=[];ownedSet111=new Set();completed={};career.v18.bonuses={};selected=0');
assert.equal(run('ORIGINAL_SITES111'),51);assert.equal(run('BASE_SITES111'),100);
assert.equal(run('sites.filter(s=>s.adWreck).length'),50);
assert.equal(run('sites.slice(0,BASE_SITES111).filter(s=>!s.adWreck).length'),50);
assert.equal(run('sites.filter(s=>s.destination).length'),100);
assert(run('destinations111.every(d=>d.sites.length===20)&&new Set(sites.map(s=>s.name+"|"+s.lake)).size===212'));
assert.equal(run('sites[legacyAdSite111].name'),'Nelson');assert(run('sites.filter(s=>s.adWreck).every(s=>s.depth>130)'));
assert(run('destinations111.find(d=>d.id==="cave").sites.every(i=>requirements[i]===21)'));
assert.equal(run('products111.find(p=>p.id==="vacation.worldwide").price'),'$9.99');
assert.equal(run('products111.find(p=>p.id==="technical.pass").price'),'$3.99');
assert(run('products111.filter(p=>p.id.startsWith("vacation.")&&p.id!=="vacation.worldwide").every(p=>p.price==="$3.99")'));
assert(!run('siteEligible(legacyAdSite111)'));
run('rewarded111=async()=>false;siteDetail111(legacyAdSite111)');await elements.get('unlockVideo111').onclick();assert(!run('adAccess111(legacyAdSite111)'));
run('rewarded111=async()=>true;siteDetail111(legacyAdSite111)');await elements.get('unlockVideo111').onclick();assert(run('adAccess111(legacyAdSite111)'));assert.equal(run('state111.ads.length'),1);
assert(!run('adAccess111(ORIGINAL_SITES111)'));
run('receiveStore111({entitlements:[storePrefix111+"technical.pass"],transactions:[]})');assert(run('sites.slice(0,BASE_SITES111).every((s,i)=>contentAccess111(i))'));assert(!run('contentAccess111(BASE_SITES111)'));
run('receiveStore111({entitlements:[storePrefix111+"vacation.chuuk"],transactions:[]})');assert(run('destinations111[0].sites.every(i=>contentAccess111(i))'));assert(!run('contentAccess111(destinations111[1].sites[0])'));
run('receiveStore111({entitlements:[storePrefix111+"vacation.worldwide"],transactions:[]})');assert(run('destinations111.every(d=>d.sites.every(i=>contentAccess111(i)))'));
run('career.balance=10000;receiveStore111({transactions:[{id:"mock-1",product:storePrefix111+"cash.2500",environment:"Sandbox"}]})');assert.equal(run('career.balance'),12500);assert(run('state111.founding'));
run('receiveStore111({transactions:[{id:"mock-1",product:storePrefix111+"cash.2500",environment:"Sandbox"}]})');assert.equal(run('career.balance'),12500);
run('receiveStore111({transactions:[{id:"mock-2",product:storePrefix111+"supporter",environment:"Sandbox"}]})');assert.equal(run('career.balance'),22500);
run('receiveStore111({transactions:[{id:"mock-3",product:storePrefix111+"supporter",environment:"Sandbox"}]})');assert.equal(run('career.balance'),22500);
assert(run('loadCareer().v111.receipts["mock-1"]'));
run('ownedSet111=new Set();openTravel111()');assert(elements.get('panel').innerHTML.includes('$9.99'));assert(elements.get('panel').innerHTML.includes('100 sites'));
run('openCatalog111()');assert(elements.get('panel').innerHTML.includes('50 free · 50 technical unlocks'));
run('menu();selected=0;career.balance=100000;plan(false)');enter();assert.equal(run('mode'),'playing');complete();assert.equal(run('mode'),'ended');elements.get('next').onclick();assert.equal(run('mode'),'menu');assert(elements.get('panel').innerHTML.includes('PRE-DIVE BRIEFING'));elements.get('planClose').onclick();assert.equal(run('mode'),'menu');assert.equal(elements.get('hud').style.display,'none');
run('menu();selected=0;plan(false)');enter();
run('incidentEnabled=false;activeGas=buddy.activeGas=plannedBottom;photos=[true,true,true];p.vx=p.vy=0;p.y=water+15/active().depth*depthScale();buddy.x=p.x-20;buddy.y=p.y;extraDive.safety111=0');
assert(run('safetyHolding111()'));run('tickExpansion(1)');assert.equal(run('extraDive.safety111'),36);run('p.y=water+8;tickExpansion(1)');assert.equal(run('extraDive.safety111'),36);
run('p.y=water+15/active().depth*depthScale();buddy.y=p.y;extraDive.safety111=179.5;tickExpansion(1)');assert.equal(run('extraDive.safety111'),180);assert(run('safetyReturn111()'));
run('activeGas=buddy.activeGas=plannedBottom;drainPlayer182(1,.3);updateBuddyGas(1)');assert(run('sacStats111().sac>0&&sacStats111().player>0&&sacStats111().buddy>0'));
run('extraDive.work111=1;p.vx=0;p.vy=0');let slow=run('swimWorkload18(false)');run('p.vx=180');assert(run('swimWorkload18(false)')>slow);
run('finish(false)');assert(run('diveLog[0].safetyStop===180&&diveLog[0].rmv.sac>0'));assert(run('csv111(diveLog).includes("SAC PSI/min")'));
run('menu();earned=[0,8,9];academyProgress.logged=24');assert(!run('courseEligible(35)'));run('academyProgress.logged=25');assert(run('courseEligible(35)'));assert.equal(run('TUITION[35]'),350);assert.equal(run('exam18(35,10).length'),10);
run('state111.backup=true;saveAcademy();saveCareer()');const snapshot=run('snapshot111()');assert.equal(snapshot.schema,1);assert(!JSON.parse(snapshot.values.greatLakesCareerV1).v111.receipts);assert(run('validateBackup111(snapshot111()).a.logged===academyProgress.logged'));
assert.throws(()=>run('validateBackup111({schema:1,app:"Other"})'));
for(let i=0;i<7;i++){run('career.balance++;saveCareer();backupLast111=""');await run('autoBackup111()')}
assert.equal(run('localBackups111().length'),5);
run('state111.backup=false;state111.goal=35;saveCareer();openLog()');assert(elements.get('panel').innerHTML.includes('Successful · qualifying dives'));assert(elements.get('panel').innerHTML.includes('Ice Diver'));
run('openPhotos111();openBackups111()');assert(elements.get('panel').innerHTML.includes('Export full game save'));
run('menu();state111.ads=[];completed[legacyAdSite111]=true;saveCareer();localStorage.setItem("deepBlueSurvey",JSON.stringify(completed))');
const reboot111={...sandbox,window:undefined,Math:Math,requestAnimationFrame(){}};reboot111.window=reboot111;vm.createContext(reboot111);
for(const s of html.matchAll(/<script>([\s\S]*?)<\/script>/g))vm.runInContext(s[1],reboot111);
assert(vm.runInContext('state111.ads.includes(legacyAdSite111)&&state111.goal===35&&state111.receipts["mock-1"]',reboot111));
assert(!vm.runInContext('owned111("vacation.worldwide")',reboot111));
console.log('v1.11 tests passed: exact site/package totals, permanent individual ad unlock, canceled ad, pass and bundle entitlement gates, receipt idempotence, cancel-next recovery, safety timer, workload/SAC/RMV, Ice Diver gates, opt-in rolling backups, migration and log goal.');
// v1.11.1 regression: sorting, used gear, rental gate, accelerated stop and omitted-deco consequences.
run('menu();state111.catalog.sort="depthDesc"');
const sorted=Array.from(run('sortCatalog112(sites.slice(0,100).map((s,i)=>i)).map(i=>sites[i].depth)'));
assert(sorted.every((d,i)=>i===0||d<=sorted[i-1]));
run('state111.catalog.sort="nameAsc";persistCatalog112(true)');assert.equal(run('loadCareer().v111.catalog.sort'),'nameAsc');
run('earned=courses.map((_,i)=>i);career.gear=GEAR.map(g=>g.id);career.balance=100000;selected=0;exp.condition={};for(const id of career.gear)exp.service[id]=exp.missionCount;plan(false);exp.condition.regulator=0');
assert(run('blockedGear112().includes("regulator")'));run('attemptEnterDive()');assert(elements.get('panel').innerHTML.includes('Equipment maintenance required'));assert.equal(run('mode'),'menu');
elements.get('maintRent112').onclick();assert(run('gearRent112.includes("regulator")'));assert.equal(run('gearCondition("regulator")'),0);assert(!run('blockedGear112().includes("regulator")'));
run('while(forecast().waves>=5)exp.day++;equipped().forEach(id=>fills[id]=cylinderFill(id,true));analyzed=new Set(equipped());buddyChecked=true;attemptEnterDive()');assert.equal(run('mode'),'playing');assert(run('extraDive.rentedGear112.includes("regulator")'));assert(!run('extraDive.usedGear112.includes("regulator")'));assert(!run('extraDive.usedGear112.includes("techRegs")'));
run('elapsed=5;finish(false)');assert.equal(run('gearCondition("regulator")'),0);assert.equal(run('gearCondition("techRegs")'),100);
run('menu();openService()');elements.get('serviceAll112').onclick();assert.equal(run('gearCondition("regulator")'),100);
run('exp.service.cylinders=exp.missionCount-20;plan(false)');assert(run('blockedGear112().includes("cylinders")'));run('serviceMany112(["cylinders"]);');assert(!run('blockedGear112().includes("cylinders")'));
run('selected=0;plan(false)');enter();run('incidentEnabled=false;photos=[true,true,true];p.x=900;p.vx=p.vy=0;p.y=water+15/active().depth*depthScale();buddy.x=880;buddy.y=p.y;extraDive.safety111=0;armed=false;ascentStarted=false;stopQueue=[];extraDive.checks182.pre=true');
assert(run('safetyHolding111()'));run('for(let i=0;i<100;i++)tickExpansion(.05)');assert(Math.abs(run('extraDive.safety111')-180)<.001);
run('extraDive.safety111=0;armed=true;buildStops()');assert(run('hadDeco112()'));assert(!run('safetyHolding111()'));assert(run('safetyReturn111()'));
run('finish(false);menu();selected=sites.findIndex(s=>s.depth>130&&s.depth<150);career.balance=100000;plan(false)');enter();run('armed=true;buildStops();photos=[true,true,true];extraDive.checks182={pre:true,arrival:true};');
assert.equal(run('checkNeeded182()'),null);assert(!run('safetyRequired111()'));
run('p.y=stageNow().y-stageNow().band-10;updateHUD()');assert(elements.get('modAlert').textContent.includes('MANDATORY DECOMPRESSION'));assert(run('extraDive.ceilingViolation112'));
run('p.y=stageNow().y;updateHUD()');assert(!elements.get('modAlert').textContent.includes('MANDATORY DECOMPRESSION'));
const balDCS=run('career.balance'),xpDCS=run('career.v18.buddyXP'),surveyDCS=run('completed[selected]'),logDCS=run('u112.incidents.length');
run('p.y=water+10;elapsed=7;decoFailure112()');assert.equal(run('career.balance'),balDCS-2500);assert.equal(run('u112.recovery'),7);assert.equal(run('career.v18.buddyXP'),xpDCS);assert.equal(run('completed[selected]'),surveyDCS);assert.equal(run('u112.incidents.length'),logDCS+1);assert(run('diveLog[0].dcs112&&!diveLog[0].success&&diveLog[0].safetyStop===null'));assert.equal(run('diveLog[0].careerReward'),0);
run('finish(false);decoFailure112()');assert.equal(run('career.balance'),balDCS-2500);run('menu();plan(false)');assert(elements.get('panel').innerHTML.includes('Medical recovery'));elements.get('recover112').onclick();assert.equal(run('u112.recovery'),0);
run('menu();selected=sites.findIndex(s=>s.depth>130&&s.depth<150);plan(false)');enter();run('openIncident(incidentDeck.find(e=>e.id==="freeflow"))');assert(run('incidentCurrent.choices.filter(c=>c.ok).every(c=>c.label.includes("abort the dive"))'));run('chooseIncident(incidentCurrent.choices.findIndex(c=>c.ok))');assert(run('missionAbort&&!incidentCurrent'));run('finish(false)');
console.log('v1.11.1 checks passed: persistent sort, broken and expired equipment gates, paid rental and used-only wear, five-second optional stop, no safety stop on deco, no final back-gas confirmation, ceiling warning and recovery, single DCS charge, permanent incidents, blocked diving and free-flow abort.');
run('menu();openCareer("menu")');assert(elements.get('panel').innerHTML.includes('Purchase more game cash'));elements.get('walletCash112').onclick();assert(elements.get('panel').innerHTML.includes('$2,500 game cash')&&elements.get('panel').innerHTML.includes('$100,000 game cash'));
run('menu();selected=0;plan(false)');enter();run('incidentEnabled=false;photos=[true,true,true];p.x=900;p.y=water+15/active().depth*depthScale();p.vx=p.vy=0;buddy.x=825;buddy.y=p.y+14;extraDive.checks182={pre:true,return:true};extraDive.safety111=0;armed=false;ascentStarted=false;stopQueue=[];last=0;extraDive.priorDepth=15');
const beforeGas112=run('tank[activeGas]'),beforeBuddy112=run('buddy.tanks[buddy.activeGas]');
run('for(let i=1;i<=101;i++)tickUpgrade(i*50)');
assert(run('extraDive.safety111>=179.9'));assert(run('elapsed>=179'));assert(run('tank[activeGas]')<beforeGas112-5);assert(run('buddy.tanks[buddy.activeGas]')<beforeBuddy112-5);
run('finish(false);menu();selected=sites.findIndex(s=>s.depth>130&&s.depth<150);plan(false)');enter();run('incidentEnabled=false;armed=true;buildStops();extraDive.checks182.pre=true;p.y=stageNow().y-stageNow().band-8;p.x=900;buddy.x=825;buddy.y=p.y+14;last=0;tickUpgrade(50)');
assert(run('p.y<stageNow().y-stageNow().band'));run('p.y=water+10;tickUpgrade(100)');assert(run('mode==="ended"&&diveLog[0].dcs112'));
console.log('v1.11.1 full frame checks passed: 5-second hold advances simulated clock and both gas supplies; above-ceiling movement stays unlocked; surfacing triggers DCS through the actual frame loop; wallet cash shop opens.');

// v1.12 expansion: exercise actual launch, award latch and configured supplies.
run('menu();u112.recovery=0;u112.debt=0;career.balance=200000;earned=Array.from({length:courses.length},(_,i)=>i);career.gear=GEAR.map(g=>g.id);v120.rig="standard";v120.charter=null;v120.contract=null;exp.business.boat=false;selected=0;plan(false);chosenMission=0');
assert.equal(run('level120(0)'),1);assert.equal(run('level120(120)'),2);
assert.equal(run('sites.filter(s=>s.mystery).length'),6);
run('v120.discoveries={};v120.visits={};v120.periods={};v120.xp=0');assert(!run('contentAccess111(MYSTERY_START120)'));
enter();assert.equal(run('mode'),'playing');complete();assert(run('diveLog[0].success'));assert.equal(run('v120.xp'),65);assert.equal(run('discoveries120(0).length'),1);let xp120=run('v120.xp');run('finish(true)');assert.equal(run('v120.xp'),xp120);
run('menu();selected=0;plan(false);chosenMission=0');enter();complete();assert.equal(run('discoveries120(0).length'),2);assert(run('period120("day").goals.find(g=>g.id==="dives").p===2'));let bal120=run('career.balance');assert(run('claim120("day","dives")'));assert.equal(run('career.balance'),bal120+250);assert(!run('claim120("day","dives")'));
run('menu();selected=0;plan(false);chosenMission=0');enter();complete();assert(run('contentAccess111(MYSTERY_START120)'));assert.equal(run('discoveries120(0).length'),3);
run('menu();openMysteries120()');assert(elements.get('panel').innerHTML.includes('Echo Shoal'));
run('openDiscovery120("North Star")');assert(elements.get('panel').innerHTML.includes('North Star'));
run('discoveryDetail120(0)');assert(elements.get('panel').innerHTML.includes('60% documentation'));
run('menu();var pair120=eligible120().filter(i=>sites[i].lake===sites[0].lake).slice(0,2)');assert.equal(run('pair120.length'),2);assert(!run('createCharter120([pair120[0],pair120[0]])'));assert(run('createCharter120(pair120)'));
run('selected=pair120[0];plan(false);chosenMission=0');assert(run('missionCosts().charter>0'));enter();complete();assert.equal(run('v120.charter.index'),1);assert(!run('v120.charter.waited'));
run('menu();selected=pair120[1];plan(false);chosenMission=0');assert.equal(run('missionCosts().charter'),0);enter();assert.equal(run('mode'),'menu');run('openCharter120()');elements.get('waitCharter120').onclick();assert(run('v120.charter.waited'));elements.get('planCharter120').onclick();run('chosenMission=0');enter();assert.equal(run('mode'),'playing');complete();assert(run('v120.charter.done'));assert(run('v120.charterCount>=1'));
run('menu();v120.contract=contracts120()[0];selected=v120.contract.site;plan(false);chosenMission=v120.contract.mission');let contractAward120=run('v120.contract.reward');enter();complete();assert.equal(run('diveLog[0].contract120'),contractAward120);assert.equal(run('v120.contract'),null);
run('menu();career.gear=career.gear.filter(i=>i!=="liftbag");v120.loans={};career.balance=10000');assert(run('financeGear120("liftbag")'));let due120=run('loanBalance120()');assert(due120>0);assert(!run('tradeGear120("liftbag")'));run('careerTx(100,"Test award")');assert.equal(run('loanBalance120()'),due120-15);assert(run('repayGear120("liftbag",loanBalance120())'));assert(run('tradeGear120("liftbag")'));assert(!run('tradeGear120("liftbag")'));
run('v120.insuranceUntil=0');assert(run('buyInsurance120()'));assert.equal(run('treatmentCost120()'),500);assert(!run('buyInsurance120()'));run('v120.insuranceUntil=0');assert.equal(run('treatmentCost120()'),2500);
run('menu();v120.rig="sidemount";selected=0;plan(false);chosenMission=0;career.gear=GEAR.map(g=>g.id);');assert(run('equipped().includes("side120")'));enter();assert.equal(run('mode'),'playing');assert.equal(run('currentRig120()'),'sidemount');assert(run('tank.side120>0'));run('p.y=water+10;switchShared182("side120")');assert.equal(run('activeGas'),'side120');let left120=run('tank[plannedBottom]'),right120=run('tank.side120');run('drainPlayer182(1,1)');assert.equal(run('tank[plannedBottom]'),left120);assert(run('tank.side120')<right120);run('elapsed=5;finish(false);menu()');
run('v120.rig="ccr";state140.unit="ccr";qualify140("ccr",36);selected=0;plan(false);chosenMission=0');assert(run('equipped().includes("bail120")'));run('confirmCCR140()');enter();assert.equal(run('mode'),'playing');assert.equal(run('currentRig120()'),'ccr');assert(run('extraDive.ccr120.loop===100'));run('tickExpansion(1)');assert(run('extraDive.ccr120.loop<100'));run('switchShared182("bail120")');assert(run('extraDive.loopOff120&&missionAbort'));assert(!run('canSwitch(plannedBottom)'));run('elapsed=5;finish(false);menu()');
run('v120.rig="standard";selected=0;plan(false);chosenMission=10');enter();assert(run('extraDive.nav120'));assert.equal(run('extraDive.located120'),-1);run('p.x=targets[0].x;p.y=targets[0].y;tickExpansion(.1)');assert.equal(run('extraDive.located120'),0);run('elapsed=5;finish(false);menu()');
run('v120.settings.units="metric";v120.settings.speed=1.25;saveCareer();openSettings120()');assert.equal(run('depth120(100)'),'30.5 m');assert.equal(run('pressure120(2900)'),'200 bar');assert.equal(run('speed120()'),1.25);run('openRecords120()');assert(elements.get('panel').innerHTML.includes('Personal bests'));assert.equal(run('JSON.parse(localStorage.getItem(CAREER_KEY)).v111.v120.settings.units'),'metric');assert.equal(run('snapshot111().version'),'1.15.1');
console.log('v1.12 tests passed: XP and repeat-award protection, discovery records and unlock, challenge claims, two-dive charter and interval, contracts, equipment finance and trade-ins, simulated insurance, sidemount supply isolation, CCR bailout, navigation, units, records and persistent save.');
run('menu();career.balance=200000;exp.business.boat=true;exp.business.shop=true;career.v18.coverage={pro:{tier:highestPro18(),dues:career.v18.day+100,insurance:career.v18.day+100},boat:{dues:career.v18.day+100,insurance:career.v18.day+100},shop:{dues:career.v18.day+100,insurance:career.v18.day+100}};v120.operations={};');
assert(run('investBusiness120("boat","Captain")'));assert(run('investBusiness120("boat","Divemaster")'));assert(run('investBusiness120("boat","boats")'));let operating120=run('operation120("boat").net');let opBal120=run('career.balance');assert(run('runBusiness120("boat")'));assert.equal(run('career.balance'),opBal120+operating120);assert(!run('runBusiness120("boat")'));assert(run('investBusiness120("shop","Instructor")'));assert(run('investBusiness120("shop","Service Technician")'));assert(run('investBusiness120("shop","stock")'));assert(run('runBusiness120("shop")'));assert.equal(run('ops120("shop").stock'),4);
run('menu();v120.charter.done=true;v120.rig="sidemount";selected=0;plan(false);chosenMission=0');enter();run('p.y=water+40;switchShared182("side120");elapsed=4;saveDive110(true)');assert(run('pendingDive110().extraDive.rig120==="sidemount"'));const sideGas120=run('tank.side120');run('resumeDive110()');assert.equal(run('currentRig120()'),'sidemount');assert.equal(run('tank.side120'),sideGas120);run('mode="playing";finish(false);menu()');
assert.equal(run('exam18(36,8).length'),8);assert(run('skillDrills(36,0).length===3'));assert(run('Object.keys(v120.claimedContracts).length>=1'));assert(run('contracts120().every(c=>!v120.claimedContracts[c.id])'));
console.log('v1.12 additional checks passed: fleet/staff/inventory operations, duplicate cooldown, independent supply resume, CCR quiz and skill availability, one claim per contract.');

// v1.12.1: all three shortcuts keep their original navigation.
run('menu();renderMenu()');
assert(elements.get('progressHome120').innerHTML.includes('class="homeAction121" id="homeExpedition120"'));
for(const id of ['travelHome111','storeHome111'])assert(html.includes('class="homeAction121" id="'+id+'"'));
for(const [id,heading] of [['homeExpedition120','Expeditions &amp; progression'],['travelHome111','Travel Agency'],['storeHome111','Game store']]){
  elements.get(id).onclick();
  assert(elements.get('panel').innerHTML.toLowerCase().includes(heading.toLowerCase()),id+' opens '+heading);
  run('closePanel()');
}
console.log('v1.12.1 checks passed: all three styled Explore shortcuts route correctly.');

// v1.12.2: daily shop net profit is additive, capped, persisted and idempotent.
run('menu();u112.debt=0;v120.loans={};career.balance=10000;exp.business.shop=false;v120.operations.shop={branches:0};Object.assign(shopDaily122,{seen:-1,paid:-1,active:false,rate:150,total:0,days:0,last:0,lastDays:0});');
const shopDate122=d=>`new Date(2030,0,${d},12)`;
const settle122=d=>run(`settleShopDaily122(${shopDate122(d)})`);
assert.equal(settle122(1),0);assert.equal(run('career.balance'),10000);
run('exp.business.shop=true;earned=Array.from({length:courses.length},(_,i)=>i);career.v18.coverage={pro:{tier:highestPro18(),dues:career.v18.day+100,insurance:career.v18.day+100},shop:{dues:career.v18.day+100,insurance:career.v18.day+100}}');
assert.equal(settle122(4),150);assert.equal(run('career.balance'),10150);assert.equal(settle122(4),0);
assert.equal(settle122(6),300);assert.equal(run('career.balance'),10450);
assert.equal(settle122(30),1050);assert.equal(run('career.balance'),11500);
assert.equal(settle122(28),0);assert.equal(settle122(30),0);
run('v120.operations.shop.branches=3');assert.equal(settle122(30),0);assert.equal(run('shopRate122()'),300);
assert.equal(settle122(31),300);assert.equal(run('career.balance'),11800);
run('career.v18.coverage.shop.dues=0');assert.equal(settle122(32),0);assert(!run('shopDaily122.active'));
run('career.v18.coverage.shop.dues=career.v18.day+100');assert.equal(settle122(35),300);assert.equal(run('career.balance'),12100);
assert.equal(run('shopDaily122.total'),2100);assert.equal(run('shopDaily122.days'),12);assert.equal(run('JSON.parse(localStorage.getItem(CAREER_KEY)).v111.v120.shopDaily122.total'),2100);
assert(run('career.ledger[0].label.includes("Dive shop daily profit")'));
run('openCareerHub18()');assert(elements.get('panel').innerHTML.includes('Daily shop profit'));
run('businessPanel("shop")');assert(elements.get('panel').innerHTML.includes('Daily shop profit'));
run('businessDevelopment120("shop")');assert(elements.get('panel').innerHTML.includes('Daily shop profit'));
run('businessDashboard112()');assert(elements.get('panel').innerHTML.includes('Daily shop profit'));
assert.equal(run('career.balance'),12100);
console.log('v1.12.2 tests passed: inactive and nonowner gates, first credit, duplicate-day prevention, missed-day catch-up and cap, branch scaling, clock rollback, coverage renewal, wallet ledger, persisted payout cursor and business UI.');

// v1.13: appended historical IDs remain stable, deep tiers and permanent legendary unlock.
run('menu();clearDive110();u112.recovery=0;u112.debt=0;v120.loans={};v120.rig="standard";v120.settings.units="imperial";career.balance=100000;deep130.fitzUnlocked=false;deep130.records={};deep130.scubaAwards={};deep130.log=[];deep130.run=null;earned=Array.from({length:40},(_,i)=>i);academyProgress.logged=99;career.gear=GEAR.map(g=>g.id)');
assert.equal(run('DEEP_SCUBA_START130'),206);
assert.equal(run('deepScuba130.length+remote130.length'),13);
assert.equal(run('sites.length+remote130.length'),219);
assert.equal(run('getRemote130("fitzgerald").depth'),530);
assert(!run('sites.some(s=>s.name==="SS Edmund Fitzgerald")'));
assert(run('siteEligible(DEEP_SCUBA_START130)'));assert(!run('siteEligible(DEEP_SCUBA_START130+4)'));assert(!run('remoteEligible130("ashen-keel")'));assert(!run('remoteEligible130("fitzgerald")'));
run('academyProgress.logged=100');assert(run('siteEligible(DEEP_SCUBA_START130+5)'));assert(run('remoteEligible130("ashen-keel")'));assert(!run('remoteEligible130("last-horizon")'));
run('academyProgress.logged=200');assert(run('remoteEligible130("last-horizon")'));
assert(!run('fitzUnlock130()'));run('grantCourse(40)');assert(run('fitzUnlock130()'));assert.equal(run('certCount130()'),41);run('earned=earned.filter(i=>i!==40)');assert(run('fitzUnlock130()'));run('earned.push(40)');
run('hub120()');assert(elements.get('panel').innerHTML.includes('Deep wreck expeditions'));elements.get('hubDeep130').onclick();assert(elements.get('panel').innerHTML.includes('SS Edmund Fitzgerald'));assert(elements.get('panel').innerHTML.includes('250 ft'));
run('openCatalog111()');elements.get('catalogDeep130').onclick();assert(elements.get('panel').innerHTML.includes('Deep wreck expeditions'));
// Standard game entry and first-time reward for the deepest normal scuba site.
run('menu();selected=DEEP_SCUBA_START130+5;plan(false);chosenMission=0');assert(run('technical()&&siteEligible(selected)'));assert(run('modFeet(gasBy(plannedBottom))>active().depth'));
enter();assert.equal(run('mode'),'playing');assert.equal(run('active().depth'),340);run('armed=true;buildStops()');assert(run('hadDeco112()'));run('stopIndex=stopQueue.length;cleared=stopQueue.length;photos=[true,true,true];extraDive.checks182={pre:true,arrival:true,entry:true,return:true};stopQueue.forEach((s,i)=>extraDive.checks182[decoKey19(s,i)]=true);extraDive.smb=true;extraDive.line=true;teamSignal=true;p.x=200;elapsed=5;finish(true)');assert(run('diveLog[0].success&&diveLog[0].deepBonus130===750'));assert(run('deep130.scubaAwards[DEEP_SCUBA_START130+5]'));
run('menu();u112.recovery=0;u112.debt=0;v120.loans={};deep130.run=null;career.balance=100000');
const rovb130=run('career.balance'),rovxp130=run('v120.xp'),rovlogs130=run('academyProgress.logged');
assert(run('startRemote130("fitzgerald")'));assert(elements.get('panel').innerHTML.includes('Memorial ROV'));assert(!run('finishRemote130(true)'));assert(!run('actionDeep130()'));
run('function testNavigate130(q){const r=deep130.run;for(let i=0;i<30&&r.x!==q.x;i++)moveDeep130(Math.sign(q.x-r.x),0);for(let i=0;i<30&&r.y!==q.y;i++)moveDeep130(0,Math.sign(q.y-r.y));if(r.x!==q.x||r.y!==q.y)throw Error("test checkpoint unreachable");}');
run('testNavigate130(activeCheckpoint130(getRemote130(deep130.run.id),deep130.run).point);actionDeep130()');assert.equal(run('deep130.run.scans'),1);assert.equal(run('JSON.parse(localStorage.getItem(CAREER_KEY)).v111.v130.run.scans'),1);
run('playDeep130()');assert.equal(run('deep130.run.scans'),1);
run('for(let i=0;i<2;i++){testNavigate130(activeCheckpoint130(getRemote130(deep130.run.id),deep130.run).point);actionDeep130()}');assert.equal(run('deep130.run.scans'),3);assert.equal(run('activeCheckpoint130(getRemote130(deep130.run.id),deep130.run).type'),'return');
run('testNavigate130(activeCheckpoint130(getRemote130(deep130.run.id),deep130.run).point);actionDeep130()');
assert.equal(run('deep130.run'),null);assert(run('deep130.records.fitzgerald.done'));assert.equal(run('career.balance'),rovb130+50000);assert.equal(run('v120.xp'),rovxp130+2500);assert.equal(run('academyProgress.logged'),rovlogs130);
assert(run('achievements110().some(([n,ok])=>n==="Legendary Explorer"&&ok)'));run('openLog()');assert(elements.get('panel').innerHTML.includes('Deep expedition journal'));elements.get('logDeep130').onclick();assert(elements.get('panel').innerHTML.includes('SS Edmund Fitzgerald'));
run('startRemote130("fitzgerald");for(let i=0;i<4;i++){testNavigate130(activeCheckpoint130(getRemote130(deep130.run.id),deep130.run).point);actionDeep130()}');assert.equal(run('career.balance'),rovb130+50000);assert.equal(run('v120.xp'),rovxp130+2500);
// Extreme diver uses game reserves and mandatory abstract return checkpoints, unlike ROV.
run('for(const k of career.gear){exp.condition[k]=100;exp.service[k]=exp.missionCount}exp.condition.lights=0;academyProgress.logged=200');
assert(!run('startRemote130("last-horizon")'));assert(run('startRemote130("last-horizon",true)'));assert(run('deep130.run.rented.includes("lights")'));
run('for(let i=0;i<3;i++){testNavigate130(activeCheckpoint130(getRemote130(deep130.run.id),deep130.run).point);actionDeep130()}');assert.equal(run('activeCheckpoint130(getRemote130(deep130.run.id),deep130.run).type'),'gate');assert(!run('finishRemote130(true)'));
run('for(let i=0;i<3;i++){testNavigate130(activeCheckpoint130(getRemote130(deep130.run.id),deep130.run).point);actionDeep130()}');assert(run('deep130.records["last-horizon"].done'));assert.equal(run('exp.condition.lights'),0);
console.log('v1.13 deep checks passed: exact site counts, credential and logged-dive tiers, permanent Fitzgerald unlock, standard 340-ft game entry and deco, actual ROV controls/checkpoints, first-only reward, journal, extreme diver equipment rentals and mandatory abstract return checkpoints.');

// Siltout starts with bottom proximity, clears away from the floor, blocks capture and is taught in OW.
run('menu();selected=0;v120.rig="standard";plan(false);chosenMission=0');enter();run('p.y=FLOOR-220;p.vx=180;p.vy=0;extraDive.visBase120=65;extraDive.weather.visibility=65;for(let i=0;i<50;i++)tickExpansion(.05)');
assert.equal(run('extraDive.bottomSilt130'),0);run('p.y=FLOOR-30;for(let i=0;i<100;i++)tickExpansion(.05)');assert(run('extraDive.bottomSilt130>=.95'));assert(run('extraDive.weather.visibility<=5'));assert(run('extraDive.siltouts130>=1'));run('updateHUD()');assert(elements.get('siltHUD130').textContent.includes('SILTOUT'));assert(!run('photos[0]'));run('setDrillComplete(0)');assert(!run('photos[0]'));
run('p.y=FLOOR-200;p.vx=p.vy=0;for(let i=0;i<120;i++)tickExpansion(.05)');assert.equal(run('extraDive.bottomSilt130'),0);run('elapsed=5;finish(false);menu()');assert.equal(run('diveLog[0].siltPeak130'),100);assert(run('diveLog[0].siltouts130>=1'));
run('lesson182(0,()=>{})');assert(elements.get('panel').innerHTML.includes('Bottom sediment and siltouts'));assert(run('exam18(0,8)[1][0].includes("siltout")'));assert(run('skillDrills(0,2)[1].title.includes("Silt prevention")'));
run('menu();academyProgress.done[0]=2;earned=earned.filter(i=>i!==0);academyProgress.theory[0]=true;training=0;trainingPassed=true;plan(true)');enter();assert(run('training===0&&courseDone(0)===2'));assert(run('extraDive.siltPractice130'));assert.equal(run('targets[1].y'),run('FLOOR-135'));
run('elapsed=5;finish(false);menu()');
console.log('v1.13 silt checks passed: bottom proximity, severe visibility reduction and photo gate, settling, persisted log, Open Water lesson/question and practical clearance station.');

// v1.14 weather: no charge, no rig/mission or cylinder loss, new forecast, no duplicate day.
run('menu();clearDive110();deep130.run=null;u112.recovery=0;u112.debt=0;v120.rig="standard";v120.charter=null;selected=0;career.balance=100000;plan(false);chosenMission=2;while(forecast().waves<5)exp.day++;equipped().forEach(id=>fills[id]=cylinderFill(id,true));analyzed=new Set(equipped());buddyChecked=true;renderPlan()');
assert(elements.get('panel').innerHTML.includes('View next available charter'));
const weatherBefore=run('JSON.stringify({selected,chosenMission,plannedBottom,plannedStage,plannedFinal,fills,analyzed:[...analyzed],balance:career.balance,day:exp.day})');
run('attemptEnterDive()');assert(elements.get('panel').innerHTML.includes('Take next available charter'));assert.equal(run('mode'),'menu');
elements.get('weatherNext140').onclick();const weatherAfter=JSON.parse(run('JSON.stringify({selected,chosenMission,plannedBottom,plannedStage,plannedFinal,fills,analyzed:[...analyzed],balance:career.balance,day:exp.day})')),wb=JSON.parse(weatherBefore);
assert(weatherAfter.day>wb.day);assert(run('forecast().waves<5'));assert(!run('buddyChecked'));assert(!run('rebookWeather140()'));assert.deepEqual({...weatherAfter,day:wb.day},wb);
run('v120.charter={id:140,sites:[1,0],index:1,results:[true],waited:false,done:false,minutes:0};while(forecast().waves<5)exp.day++');
assert.equal(run('missionCosts().charter'),0);const multib=run('career.balance');run('weatherPanel140()');elements.get('weatherNext140').onclick();assert.equal(run('career.balance'),multib);assert.equal(run('v120.charter.index'),1);assert(run('v120.charter.waited'));assert.equal(run('v120.charter.minutes'),30);assert.equal(run('missionCosts().charter'),0);run('v120.charter=null;menu()');
console.log('v1.14 weather rebooking checks passed: no fee, preserved site/config/fills, fresh buddy check, next playable forecast, unchanged multi-dive index and no duplicate charter fee.');

// CCR progression: 41 courses, entry school equipment, advance ownership, exact per-unit qualification and experience.
run('menu();clearDive110();earned=[0,2,8,9];academyProgress.logged=30;state140.qual={};state140.courseUnit={};state140.units={};state140.stats={};v120.rig="standard";career.gear=GEAR.map(g=>g.id).filter(k=>!CCR_IDS140.includes(k)&&k!=="bailout");career.balance=100000;u112.recovery=0;u112.debt=0;v120.loans={};academyProgress.done[36]=0;academyProgress.theory[36]=true;state140.unit="ccr";training=36;trainingPassed=true;plan(true)');
assert(run('courseEligible(36)&&isSchool140()&&canCCR140()'));assert(!run('gearMissing().length'));assert(run('equipped().includes("bail120")'));assert.equal(run('missionCosts().rental'),0);
run('attemptEnterDive()');assert.equal(run('mode'),'menu');assert(elements.get('panel').innerHTML.includes('Confirm simulated unit status'));
elements.get('checkCCR140').onclick();enter();assert.equal(run('mode'),'playing');assert(run('extraDive.ccr120.rental'));assert.equal(run('extraDive.ccr120.unit'),'ccr');run('elapsed=5;finish(false);menu()');
run('earned.push(36);qualify140("ccr",36)');assert(!run('courseEligible(37)'));assert(!run('courseEligible(38)'));assert(run('financeGear120("ccr")'));assert(run('courseEligible(37)&&courseEligible(38)'));assert(!run('courseEligible(39)'));assert(!run('courseEligible(40)'));
run('career.gear.push("bailout");state140.unit="ccr";unitState140("ccr").battery=11;training=37;trainingPassed=true;academyProgress.done[37]=0;plan(true)');
assert(!run('canCCR140()'));assert(run('replenish140("ccr","battery")'));assert(run('canCCR140()'));run('confirmCCR140()');enter();assert.equal(run('mode'),'playing');assert(!run('extraDive.ccr120.rental'));assert(run('extraDive.ccr120.battery===100'));run('tickExpansion(10);elapsed=10;finish(false);menu()');assert(run('unitState140("ccr").battery<100&&unitState140("ccr").scrubber<100&&unitState140("ccr").since===1'));
run('unitState140("ccr").since=30');assert(run('ccrServiceDue140("ccr")'));assert(run('serviceCCR140("ccr")'));assert.equal(run('unitState140("ccr").since'),0);assert.equal(run('unitState140("ccr").services'),1);
run('earned.push(37);qualify140("ccr",37);stat140().dives=50;stat140().hours=50;unitState140("ccr").dives=50;unitState140("ccr").hours=50');assert(run('courseEligible(39)'));assert(!run('courseEligible(40)'));
run('earned.push(39);qualify140("ccr",39);stat140().dives=100;stat140().hours=100');assert(run('courseEligible(40)'));
run('career.gear.push("ccrSide")'); // additional unit needs actual crossover.
assert.equal(run('maxCCR140("ccrSide")'),0);run('crossover140("ccrSide","menu")');elements.get('crossAnswer_1').onclick();elements.get('crossAnswer_1').onclick();elements.get('crossAnswer_1').onclick();assert.equal(run('maxCCR140("ccrSide")'),200);
run('saveCareer()');assert(run('JSON.parse(localStorage.getItem(CAREER_KEY)).v111.v140.qual.ccrSide.includes(39)'));assert(run('courseBanks18.slice(36,41).every(b=>b.length>=12)'));assert.equal(run('skillDrills(40,6).length'),3);
run('menu();v120.rig="ccr";state140.unit="ccrSide";selected=0;plan(false);while(forecast().waves>=5)exp.day++;confirmCCR140()');enter();assert.equal(run('mode'),'playing');assert.equal(run('extraDive.ccr120.unit'),'ccrSide');run('openIncident(faultDeck140[1])');assert.equal(run('extraDive.ccr120.ppo2'),'HIGH');assert.equal(run('mode'),'incident');run('chooseIncident(incidentCurrent.choices.findIndex(c=>c.ok))');assert(run('missionAbort'));assert(run('extraDive.loopOff120'));run('elapsed=5;finish(false);menu()');
console.log('v1.14 CCR checks passed: introductory school unit, advanced ownership and qualification gates, financing, mandatory status check, persistent unit meter wear, service, experience gates, crossover, oxygen alert bailout, and persistence.');

// v1.14.1 regression: background refresh + postponed first Divemaster practical.
run('menu();clearDive110();deep130.run=null;u112.recovery=0;u112.debt=0;v120.loans={};v120.charter=null;v120.rig="standard";gearRent112=[];career.balance=100000;career.gear=GEAR.map(g=>g.id);career.gear.forEach(id=>{exp.condition[id]=100;exp.service[id]=exp.missionCount});earned=Array.from({length:36},(_,i)=>i).filter(i=>i!==15);academyProgress.logged=100;academyProgress.done[15]=0;academyProgress.theory[15]=true;career.paid.push(15);selected=sites.findIndex(s=>s.depth===150);resumeCourse(15)');
assert.equal(run('training'),15);assert.equal(run('active().depth'),60);assert.equal(run('courseDone(15)'),0);
run('renderMenu()');assert.equal(run('training'),15);assert.equal(run('active().depth'),60);
run('while(forecast().waves<5)exp.day++;equipped().forEach(id=>fills[id]=cylinderFill(id,true));analyzed=new Set(equipped());buddyChecked=true;renderPlan();attemptEnterDive()');
assert(elements.get('panel').innerHTML.includes('Training charter postponed'));assert(elements.get('panel').innerHTML.includes('Divemaster · practical 1 / 10 · 60 ft'));
const dmBefore=JSON.parse(run('JSON.stringify({selected,training,depth:active().depth,round:courseDone(15),plannedBottom,plannedStage,plannedFinal,fills,analyzed:[...analyzed],balance:career.balance,day:exp.day})'));
run('renderMenu()');elements.get('weatherNext140').onclick();
const dmAfter=JSON.parse(run('JSON.stringify({selected,training,depth:active().depth,round:courseDone(15),plannedBottom,plannedStage,plannedFinal,fills,analyzed:[...analyzed],balance:career.balance,day:exp.day})'));
assert(dmAfter.day>dmBefore.day);assert.deepEqual({...dmAfter,day:dmBefore.day},dmBefore);assert(run('forecast().waves<5'));assert(!run('buddyChecked'));
enter();assert.equal(run('mode'),'playing');assert.equal(run('active().depth'),60);assert.equal(run('training'),15);
complete();assert.equal(run('courseDone(15)'),1);assert.equal(run('diveLog[0].trainingCourse'),15);assert.equal(run('diveLog[0].trainingDive'),1);
run('menu();resumeCourse(15);while(forecast().waves<5)exp.day++;weatherPanel140()');
const staleDay=run('exp.day'),staleFunds=run('career.balance');
run('training=null');elements.get('weatherNext140').onclick();
assert(elements.get('panel').innerHTML.includes('Charter briefing changed'));assert(elements.get('panel').innerHTML.includes('Return to Academy'));assert.equal(run('exp.day'),staleDay);assert.equal(run('career.balance'),staleFunds);
run('attemptEnterDive()');assert.equal(run('mode'),'menu');assert(elements.get('panel').innerHTML.includes('Charter briefing changed'));
console.log('v1.14.1 Divemaster regression passed: 150-ft selected wreck cannot replace first 60-ft training practical, two passive refreshes, weather rebooking, gas analyses/fees preserved, fresh buddy check, earned practical credit, stale callback blocked.');

// v1.14.1 equipment statuses and exact no-rental pricing.
run('menu();selected=0;v120.rig="standard";state111.rental="enhanced";gearRent112=[];career.gear=GEAR.map(g=>g.id);career.gear.forEach(id=>{exp.condition[id]=100;exp.service[id]=exp.missionCount});plan(false)');
assert.equal(run('equipmentPlan141().label'),'Owned equipment');assert.equal(run('missionCosts().rental'),0);assert(!run('equipmentSummary141().includes("Rental preference")'));assert(!run('comfortRental141()'));
run('career.gear=career.gear.filter(id=>id!=="computer")');assert.equal(run('equipmentPlan141().label'),'Mixed equipment');assert(run('equipmentSummary141().includes("Rental preference")'));assert(run('comfortRental141()'));assert(run('missionCosts().rental>=20'));
run('career.gear.push("computer");exp.condition.regulator=0');assert.equal(run('equipmentPlan141().label'),'Maintenance required');assert(run('gearBlocked112("regulator")'));run('gearRent112.push("regulator")');assert.equal(run('equipmentPlan141().label'),'Mixed equipment');assert(run('missionCosts().rental>0'));
console.log('v1.14.1 gear checks passed: owned, mixed, maintenance and reserved rental labels; no rental fee or comfort surcharge on fully owned setups.');

// v1.15: calendar booking preserves exact site/config; auto-weather reschedule and checkpoint.
run('menu();clearDive110();deep130.run=null;u112.recovery=0;u112.debt=0;v120.loans={};v120.charter=null;v120.rig="standard";advancedMode=false;state111.rental="standard";gearRent112=[];career.balance=100000;earned=[0,2,8,9];career.gear=GEAR.map(g=>g.id);career.gear.forEach(id=>{exp.condition[id]=100;exp.service[id]=exp.missionCount});state150.calendar=[];state150.campaign=null;state150.completedCampaigns={};state150.monthly={};state150.mastery={};selected=0;plan(false);while(forecast().waves<5)exp.day++;chosenMission=3;var bookedCfg150=config110();var bookedId150=book150(selected,exp.day,bookedCfg150).id;var bookingDay150=exp.day;var future150=book150(1,exp.day+5,null)');
assert(!run('book150(0,bookingDay150,bookedCfg150)'));assert(!run('planBooking150(future150.id)'));
const bookingFunds150=run('career.balance');
assert(run('planBooking150(bookedId150)'));assert.equal(run('selected'),0);assert.equal(run('chosenMission'),3);assert(run('forecast().waves<5'));assert(run('exp.day>bookingDay150'));assert.equal(run('booking150(bookedId150).day'),run('exp.day'));assert.equal(run('career.balance'),bookingFunds150);assert(!run('buddyChecked'));
enter();assert.equal(run('mode'),'playing');assert.equal(run('extraDive.assignment150.id'),run('bookedId150'));run('elapsed=4;saveDive110(true)');assert.equal(run('pendingDive110().extraDive.assignment150.id'),run('bookedId150'));run('resumeDive110();mode="playing"');complete();assert.equal(run('state150.calendar.find(b=>b.id===bookedId150).status'),'completed');assert.equal(run('diveLog[0].booking150'),run('bookedId150'));run('menu();cancelBooking150(future150.id)');assert(!run('booking150(future150.id)'));
console.log('v1.15 calendar checks passed: duplicate reservation and out-of-order guards, same site/mission/setup, automatic weather reschedule with no fees, fresh buddy check, persisted checkpoint and completion.');

// Campaign offers use eligible real-game sites; failed and altered assignments do not advance.
assert(run('campaignOffers150().length>=2'));assert(run('campaignOffers150().every(c=>c.legs.length===3&&c.legs.every(l=>siteEligible(l.site))&&new Set(c.legs.map(l=>group150(l.site))).size===1)'));
run('var offer150=campaignOffers150()[0]');assert(run('startCampaign150(offer150.id)'));assert(!run('startCampaign150(offer150.id)'));assert(run('planCampaign150()'));assert.equal(run('chosenMission'),run('offer150.legs[0].mission'));const changedFunds150=run('career.balance');run('chosenMission=1;attemptEnterDive()');assert.equal(run('mode'),'menu');assert(elements.get('panel').innerHTML.includes('Assignment changed'));assert.equal(run('career.balance'),changedFunds150);
assert(run('planCampaign150()'));enter();run('elapsed=5;finish(false);menu()');assert.equal(run('state150.campaign.index'),0);assert(run('diveLog[0].campaignRetry150'));
for(let leg=0;leg<3;leg++){
 assert(run('planCampaign150()'));assert.equal(run('selected'),run('offer150.legs['+leg+'].site'));enter();assert.equal(run('mode'),'playing');assert.equal(run('extraDive.assignment150.index'),leg);
 if(leg===2){assert.equal(run('chosenMission'),run('PHOTO150'));run('p.x=targets[0].x;p.y=targets[0].y;buddy.x=p.x-30;buddy.y=p.y;p.vx=0;p.vy=0;extraDive.mosaic150=0;setDrillComplete(0)');assert(!run('photos[0]'));run('for(let k=0;k<32;k++)tickExpansion(.1);setDrillComplete(0)');assert(run('photos[0]'));run('p.x=targets[1].x;p.y=targets[1].y;buddy.x=p.x-30;buddy.y=p.y;setDrillComplete(1);p.x=targets[2].x;p.y=targets[2].y;buddy.x=p.x-30;buddy.y=p.y;for(let k=0;k<32;k++)tickExpansion(.1);setDrillComplete(2)');assert(run('allTasks()'));assert.equal(run('extraDive.mosaicCaptures150'),3)}
 if(leg===2){const before=run('career.balance'),reward=run('offer150.reward');complete();assert.equal(run('diveLog[0].campaignReward150'),reward);assert(run('career.balance>='+String(before+reward)));assert.equal(run('state150.campaign'),null);const paid=run('career.balance');run('finish(true)');assert.equal(run('career.balance'),paid)}else{complete();assert.equal(run('state150.campaign.index'),leg+1);assert(run('state150.campaign.readyDay>exp.day'))}
 run('menu()');
}
assert(run('state150.completedCampaigns[offer150.id]'));assert(!run('startCampaign150(offer150.id)'));assert.equal(run('diveLog[0].mosaic150'),3);assert(run('mastery150(offer150.legs[2].site).includes(PHOTO150)'));assert.equal(run('monthly150().dives'),4);
console.log('v1.15 campaign checks passed: eligible three-leg assignments, altered objective blocked without charge, failed-leg retry, actual mosaic station hold and capture, distinct game days, campaign award and duplicate protection.');

// Mastery is objective-based, gear usage tracks carried gear, favorites and named setups.
run('menu();selected=0;v120.rig="standard";plan(false);chosenMission=0');const priorMaster150=run('mastery150(0).length'),priorUse150=run('gearUse150("regulator").dives');
assert(run('saveNamed150("Lake survey")'));assert(!run('saveNamed150("__proto__")'));enter();complete();assert.equal(run('mastery150(0).length'),priorMaster150+1);assert.equal(run('gearUse150("regulator").dives'),priorUse150+1);run('menu();selected=0;plan(false);chosenMission=0');enter();complete();assert.equal(run('mastery150(0).length'),priorMaster150+1);run('menu();selected=0;plan(false);chosenMission=2');enter();complete();assert.equal(run('mastery150(0).length'),priorMaster150+2);run('menu();masteryDetail150(0)');const wasFav150=run('state111.favorites.includes(0)');elements.get('favMaster150').onclick();assert.equal(run('state111.favorites.includes(0)'),!wasFav150);assert(run('repeatWreck150()'));assert.equal(run('selected'),0);assert.equal(run('chosenMission'),2);assert(!run('buddyChecked'));assert.equal(run('analyzed.size'),0);
run('menu();selected=0;plan(false);openNamed150()');assert(elements.get('panel').innerHTML.includes('Lake survey'));run('openEquipment150()');assert(elements.get('panel').innerHTML.includes('recorded owned-kit dives'));run('openSearchLog150("'+String(run('sites[0].name')).replaceAll('"','\\"')+'","wreck")');assert(elements.get('panel').innerHTML.includes('matching dives'));assert(run('logMatches150(sites[0].name,"wreck").every(d=>!d.training)'));
console.log('v1.15 mastery, owned gear usage, custom setups, favorites, repeat briefing and searchable log checks passed.');

// Staff scheduling retains legacy business operations; charges once and collects once.
run('menu();career.balance=200000;earned=Array.from({length:41},(_,i)=>i);exp.business.shop=true;career.v18.coverage={pro:{tier:highestPro18(),dues:career.v18.day+100,insurance:career.v18.day+100},shop:{dues:career.v18.day+100,insurance:career.v18.day+100}};v120.operations={};state150.shop={facilities:{},jobs:[],completed:0,gross:0,expense:0}');
assert(!run('scheduleJob150("class")'));assert(run('hireShop150("Instructor")'));assert(run('hireShop150("Divemaster")'));assert(run('upgradeFacility150("classroom")'));assert(run('upgradeFacility150("charter")'));
const jobCost150=run('jobQuote150("class").cost'),jobFunds150=run('career.balance');assert(run('scheduleJob150("class")'));assert.equal(run('career.balance'),jobFunds150-jobCost150);assert(!run('scheduleJob150("class")'));const jobId150=run('state150.shop.jobs[0].id'),jobGross150=run('state150.shop.jobs[0].gross');assert(!run('settleJob150('+jobId150+')'));assert(run('scheduleJob150("guided")'));run('exp.day=state150.shop.jobs.find(b=>b.id==='+jobId150+').due');const beforeSettle150=run('career.balance');assert(run('settleJob150('+jobId150+')'));assert.equal(run('career.balance'),beforeSettle150+jobGross150);assert(!run('settleJob150('+jobId150+')'));assert.equal(run('state150.shop.completed'),1);assert.equal(run('state150.shop.gross'),jobGross150);run('openShop150()');assert(elements.get('panel').innerHTML.includes('Dive shop manager'));assert(elements.get('panel').innerHTML.includes('Job profit'));
console.log('v1.15 shop checks passed: ownership/coverage, staff capacity, facility requirements, timed job costs and collection, separate profit ledger, no duplicate revenue.');

// Lifetime, monthly, training, environment and save persistence.
run('menu();academyProgress.logged=1000;state150.milestones={};var monthlyTest150=monthly150();monthlyTest150.dives=10;monthlyTest150.photos=12;monthlyTest150.sites=[0,1,2,3];monthlyTest150.claim=false;v120.xp=60000');
assert.equal(run('level120()'),501);assert(run('claimMilestone150(1000)'));assert(!run('claimMilestone150(1000)'));assert(run('claimMonth150()'));assert(!run('claimMonth150()'));run('openProgress150()');assert(elements.get('panel').innerHTML.includes('1,000')||elements.get('panel').innerHTML.includes('1000'));
run('openCertificates150()');assert(elements.get('panel').innerHTML.includes('GAME CREDENTIAL'));assert(elements.get('panel').innerHTML.includes('Review / refresher'));run('menu();earned=earned.filter(i=>i!==15);academyProgress.done[15]=0;academyProgress.theory[15]=true;resumeCourse(15)');assert(elements.get('panel').innerHTML.includes('Practical 1 / 10'));assert(elements.get('panel').innerHTML.includes('60 ft'));assert(!run('book150(0,exp.day,null)'));enter();complete();assert(run('diveLog[0].instructor150.includes("Practical passed")'));run('menu();selected=0;plan(false)');enter();run('p.y=FLOOR-100;tickExpansion(.1);updateHUD()');assert(run('extraDive.conditions150.minTemp<=extraDive.weather.surface'));assert(elements.get('extraHUD').textContent.includes('CNS GAME'));assert(elements.get('extraHUD').textContent.includes('Flow'));assert(run('scrubberGameMinutes150({unit:"ccr",scrubber:50})>=0'));run('elapsed=4;finish(false);menu();saveCareer()');
assert(run('JSON.parse(localStorage.getItem(CAREER_KEY)).v111.v120.v150.completedCampaigns[offer150.id]'));
assert(run('JSON.parse(localStorage.getItem(CAREER_KEY)).v111.v120.v150.named["Lake survey"]'));
assert(run('JSON.parse(localStorage.getItem(CAREER_KEY)).v111.v120.v150.shop.jobs.some(j=>j.status==="completed")'));
assert(run('JSON.parse(localStorage.getItem(CAREER_KEY)).v111.v120.v150.milestones[1000]'));assert(run('JSON.parse(localStorage.getItem(CAREER_KEY)).v111.v120.v150.monthly[month150()].claim'));
run('hub120()');for(const [id,title] of [['campaignHub150','Multi-day expeditions'],['calendarHub150','Charter calendar'],['masterHub150','Wreck mastery'],['progressHub150','Career milestones'],['businessHub150','Dive shop manager'],['favoritesHub150','Favorite wrecks']]){run('hub120()');elements.get(id).onclick();assert(elements.get('panel').innerHTML.includes(title),id)}
console.log('v1.15 lifetime/monthly award, certification wallet, training feedback, simulated environment and scrubber, save persistence and hub navigation checks passed.');
// Actual fresh-context restore from saved data, with a separate migration fixture.
const saved150=new Map(storage);
function cold150(source,store){const env={...sandbox,window:undefined,Math:Math,requestAnimationFrame(){},localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)}};env.window=env;vm.createContext(env);for(const s of source.matchAll(/<script>([\s\S]*?)<\/script>/g))vm.runInContext(s[1],env);return s=>vm.runInContext(s,env)}
const restored150=cold150(html,new Map(saved150));assert.equal(restored150('state150.campaigns'),run('state150.campaigns'));assert(restored150('Object.values(state150.completedCampaigns).some(c=>c.medal.includes("ribbon"))'));assert(restored150('state150.named["Lake survey"]'));assert(restored150('state150.shop.jobs.some(j=>j.status==="completed")'));assert(restored150('state150.milestones[1000]'));assert.equal(restored150('level120()'),run('level120()'));assert.equal(restored150('career.balance'),run('career.balance'));
const legacy150=new Map(saved150),careerKey150=run('CAREER_KEY'),legacyCareer150=JSON.parse(legacy150.get(careerKey150));delete legacyCareer150.v111.v120.v150;legacy150.set(careerKey150,JSON.stringify(legacyCareer150));const migrated150=cold150(html,legacy150);assert.equal(migrated150('career.balance'),legacyCareer150.balance);assert.equal(migrated150('academyProgress.logged'),run('academyProgress.logged'));assert.equal(migrated150('career.gear.length'),run('career.gear.length'));assert.equal(migrated150('state150.calendar.length'),0);assert(migrated150('gearUse150("regulator").dives>0'));assert(migrated150('Object.keys(state150.mastery).length>0'));
run('menu();earned=Array.from({length:41},(_,i)=>i);for(let i=0;i<20;i++)v120.discoveries[i]=Array.from({length:5},(_,part)=>({part,date:day120()}));');assert(run('campaignOffers150().some(c=>c.name==="Unidentified wreck investigation"&&sites[c.legs[2].site].mystery)'));
console.log('v1.15 cold restore and pre-v1.15 save migration verified; existing gear, wallet, credentials and survey records retained; mystery expedition and exclusive ribbons verified.');

// v1.15.1: goal card shortcuts use the unchanged enrollment and practical paths.
run('menu();clearDive110();deep130.run=null;u112.recovery=0;u112.debt=0;career.balance=6175;earned=Array.from({length:36},(_,i)=>i).filter(i=>i!==15);academyProgress.logged=68;academyProgress.done[15]=0;delete academyProgress.theory[15];career.paid=career.paid.filter(i=>i!==15);state111.goal=15;renderMenu()');
assert(run('courseEligible(15)'));assert(elements.get('dashboardGoal111').innerHTML.includes('Start Divemaster'));assert(elements.get('dashboardGoal111').innerHTML.includes('40 / 40 successful dives'));assert(elements.get('dashboardGoal111').innerHTML.includes('Experience and prerequisites met'));
const goalWallet151=run('career.balance');elements.get('goalCourse151_home').onclick();assert(elements.get('panel').innerHTML.includes('Enroll'));assert.equal(run('career.balance'),goalWallet151);
// Existing enrollment: resume the first 60-ft practical rather than repeating theory or paying again.
run('menu();career.paid.push(15);academyProgress.theory[15]=true;selected=sites.findIndex(s=>s.depth===150);state111.goal=15;renderMenu()');
assert(elements.get('dashboardGoal111').innerHTML.includes('Resume Divemaster'));elements.get('goalCourse151_home').onclick();assert.equal(run('training'),15);assert.equal(run('active().depth'),60);assert.equal(run('courseDone(15)'),0);assert.equal(run('career.balance'),goalWallet151);
// Locked goals may be tracked, but cannot launch. Change goal picker exposes readiness.
run('menu();academyProgress.logged=39;state111.goal=15;renderMenu()');assert(!run('courseEligible(15)'));assert(!elements.get('dashboardGoal111').innerHTML.includes('goalCourse151_home'));assert(!run('openGoalCourse151(15)'));assert.equal(run('training'),null);
run('chooseGoal111()');assert(elements.get('panel').innerHTML.includes('Divemaster · Requirements remaining'));assert.equal(elements.get('goalStart151').disabled,true);elements.get('goalSave111').onclick();assert.equal(run('state111.goal'),15);
run('academyProgress.logged=68;chooseGoal111()');assert(elements.get('panel').innerHTML.includes('Divemaster · Ready to train'));assert.equal(elements.get('goalStart151').disabled,false);assert(elements.get('goalStart151').textContent.includes('Resume Divemaster'));elements.get('goalStart151').onclick();assert.equal(run('training'),15);assert.equal(run('active().depth'),60);
// Earned courses open the existing review menu, and advanced CCR ownership gates still apply.
run('menu();earned.push(15);state111.goal=15;renderMenu()');assert(elements.get('dashboardGoal111').innerHTML.includes('Review Divemaster'));elements.get('goalCourse151_home').onclick();assert(elements.get('panel').innerHTML.includes('EARNED CREDENTIAL'));run('menu();state111.goal=40;career.gear=career.gear.filter(i=>!CCR_IDS140.includes(i));saveCareer()');assert(!run('courseEligible(40)'));assert(!run('goalHTML111().includes("goalCourse151_home")'));assert(!run('openGoalCourse151(40)'));
run('localStorage.setItem("deepBlueCerts",JSON.stringify(earned));saveAcademy();saveCareer()');const goalReload151=cold150(html,new Map(storage));assert.equal(goalReload151('state111.goal'),40);assert(goalReload151('goalHTML111().includes(courses[40].name)'));assert(!goalReload151('goalHTML111().includes("goalCourse151_home")'));
console.log('v1.15.1 goal card checks passed: direct eligible enrollment without immediate charge, exact saved Divemaster practical resume at 60 ft, locked tracking, picker ready status/action, earned review, CCR ownership gates and saved higher CCR goal after reload.');
