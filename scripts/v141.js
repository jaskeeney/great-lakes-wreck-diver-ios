'use strict';
// Track the course identity independently of the home screen. A passive store
// refresh or rebooking callback can never launch a different dive from this plan.
let trainingPlan141=null;
function captureTraining141(){return training!==null&&trainingPassed?weatherIdentity141():null}
function checkTraining141(){return !trainingPlan141||sameWeather141(trainingPlan141)}
const menu141=menu;menu=function(){trainingPlan141=null;menu141()};
const academy141=academy;academy=function(){trainingPlan141=null;academy141()};$('academy').onclick=$('navAcademy').onclick=academy;
const plan141=plan;plan=function(inCourse=false){trainingPlan141=inCourse?captureTraining141():null;plan141(inCourse)};
const renderGuard141=renderPlan;renderPlan=function(){if(mode==='menu'&&!checkTraining141()){staleWeather141(trainingPlan141);return}renderGuard141()};
const entryGuard141=attemptEnterDive;attemptEnterDive=function(){if(mode==='menu'&&!checkTraining141()){staleWeather141(trainingPlan141);return}entryGuard141()};
const launchGuard141=launchDive;launchDive=function(){if(mode==='menu'&&!checkTraining141()){staleWeather141(trainingPlan141);return}launchGuard141()};

// Reconstruct the same equipment selection used by the game wear/entry paths,
// distinguishing the kit actually needed from the player's entire equipment locker.
function equipmentPlan141(){
 const tech=gearTechnical(),r=rig120(),has=id=>career.gear.includes(id),reserved=id=>gearRent112.includes(id);
 let base=tech?[...requiredOwnedGear()]:[rig110(),'cylinders','regulator','computer','maskFins','smbkit'];
 if(suit110()==='dry')base.push('drysuit');
 if(training===null)base.push('survey');
 if(training===null||overheadRun()||forecast().night||active().depth>60)base.push('lights');
 if(dpvEquipped())base.push('dpv');
 if(tech)base.push(...stageGearIds.filter(has).sort((a,b)=>Number(gearBlocked112(a))-Number(gearBlocked112(b))).slice(0,stageNeeded()));
 if(r!=='standard')base=base.filter(id=>!['cylinders','regulator','bc','bpw','techRegs','doubles'].includes(id));
 if(r==='sidemount')base.push(...sidemountIDs120);
 if(r==='ccr')base.push(activeUnit140(),'bailout');
 if(chosenMission===9&&training===null&&has('liftbag'))base.push('liftbag');
 const wanted=[...new Set(base)],requiredMissing=gearMissing();
 let owned=[],rented=[],blocked=[];
 for(const id of wanted){
  if(r==='ccr'&&[activeUnit140(),'bailout'].includes(id)&&rentalCCR140()){rented.push(id);continue}
  if(reserved(id)){rented.push(id);continue}
  if(!has(id)){rented.push(id);continue}
  if(gearBlocked112(id)||r==='ccr'&&id===activeUnit140()&&!ccrServiceable140(id)){blocked.push(id);continue}
  owned.push(id)
 }
 const missing=requiredMissing.length>0;
 const label=blocked.length?'Maintenance required':missing?'Additional equipment required':owned.length&&rented.length?'Mixed equipment':rented.length?'Rental equipment':'Owned equipment';
 return {wanted,owned,rented,blocked,missing,requiredMissing,label}
}
// Standard comfort package is only relevant when ordinary recreational kit
// is missing, or replacements are actually reserved. CCR unit rental and DPV
// fees are separate explicit items. No surcharge for all-owned configurations.
function baseRentalNeeded141(){const p=equipmentPlan141();return !gearTechnical()&&p.rented.some(id=>id!=='dpv'&&!CCR_IDS140.includes(id)&&id!=='bailout'&&!gearRent112.includes(id))}
function comfortRental141(){return training===null&&equipmentPlan141().rented.length>0}
function equipmentSummary141(){
 const p=equipmentPlan141(),names=arr=>arr.map(id=>h120(gearLabel112(id))).join(' · ');
 return '<div class="equipment141"><b>Equipment setup · '+p.label+'</b>'+ (p.owned.length?'<small>Owned: '+names(p.owned)+'</small>':'')+(p.rented.length?'<small>'+(training!==null?'Training / rental kit: ':'Rental kit: ')+names(p.rented)+'</small>':'<small>No rental equipment selected.</small>')+(p.blocked.length?'<small>Maintenance: '+names(p.blocked)+'</small>':'')+(p.missing?'<small>Required ownership: '+p.requiredMissing.map(h120).join(' · ')+'</small>':'')+ (comfortRental141()?'<label>Rental preference <select id="rental111" class="v18form"><option value="standard">Standard rental</option><option value="enhanced">Comfort kit · +$20 game cash</option></select></label>':'')+'</div>'
}
// Preserve gear pricing for mixed packages; explicit reserved replacement prices
// and separately selected CCR/DPV rentals remain in their existing cost paths.
saveCareer();
