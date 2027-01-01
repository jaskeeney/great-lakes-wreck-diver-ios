'use strict';
// Daily shop profit, in virtual currency. All eligibility, settlement and
// the authoritative payout cursor are kept in existing local game saves.
const rawShop122=obj18(prior120.shopDaily122);
function intShop122(v,fallback=0){return Number.isSafeInteger(v)&&v>=0?v:fallback}
const shopDaily122=v120.shopDaily122={
 seen:intShop122(rawShop122.seen,-1),
 paid:intShop122(rawShop122.paid,-1),
 active:rawShop122.active===true,
 rate:Math.min(300,intShop122(rawShop122.rate,150)),
 total:intShop122(rawShop122.total),days:intShop122(rawShop122.days),
 last:intShop122(rawShop122.last),lastDays:intShop122(rawShop122.lastDays)
};
function shopDay122(d=new Date()){return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)}
function shopRate122(){return 150+50*Math.min(3,Math.max(0,Math.floor(num18(v120.operations.shop?.branches))))}
function settleShopDaily122(now=new Date()){
 if(mode!=='menu'||pendingDive110())return 0;
 const today=shopDay122(now),s=shopDaily122;
 if(!Number.isSafeInteger(today)||today<s.seen||today<s.paid)return 0; // Ignore a backward clock.
 const active=!!businessActive18('shop'),rate=shopRate122();
 if(!active){
  if(s.seen!==today||s.active){s.seen=today;s.active=false;saveCareer()}
  return 0;
 }
 // A previously operating shop earns for at most six missed days plus today.
 // Newly acquired/reactivated shops have no retroactive accrual.
 const missed=s.active&&s.seen>=0?Math.min(6,Math.max(0,today-s.seen-1)):0;
 const current=today>s.paid?1:0,days=missed+current,amount=missed*s.rate+current*rate;
 if(!days){
  if(s.seen!==today||!s.active||s.rate!==rate){s.seen=today;s.active=true;s.rate=rate;saveCareer()}
  return 0;
 }
 if(!Number.isSafeInteger(s.total+amount)||!Number.isSafeInteger(s.days+days))return 0;
 const previous={...s};
 // Save payout cursor and gross credit in the same career transaction.
 Object.assign(s,{seen:today,paid:today,active:true,rate,total:s.total+amount,days:s.days+days,last:amount,lastDays:days});
 if(!careerTx(amount,'Dive shop daily profit · '+days+' day'+(days===1?'':'s'))){Object.assign(s,previous);return 0}
 return amount;
}
function dailyShopCard122(){
 if(!exp.business.shop)return '';
 const s=shopDaily122,active=!!businessActive18('shop'),rate=shopRate122();
 return '<div class="v120card"><b>Daily shop profit · '+credit(rate)+'/day</b><small>'+(active?'Operating · deposits automatically':'Paused · renew professional and business coverage')+'</small><small>Lifetime passive income '+credit(s.total)+' · '+s.days+' paid days'+(s.last?' · Last deposit '+credit(s.last):'')+'</small><small>Earn on local calendar days, including up to seven days of income when returning. No staff shift required; existing medical and equipment balance deductions apply.</small></div>';
}
const shopRender122=renderMenu;renderMenu=renderCatalog=renderDashboard18=function(){if(mode==='menu')settleShopDaily122();shopRender122()};
const shopJobs122=openJobs;openJobs=function(msg=''){settleShopDaily122();shopJobs122(msg)};
const shopBusiness122=businessPanel;businessPanel=function(owner){settleShopDaily122();shopBusiness122(owner)};
const shopDev122=businessDevelopment120;businessDevelopment120=function(owner){settleShopDaily122();shopDev122(owner)};
const shopDash122=businessDashboard112;businessDashboard112=function(){settleShopDaily122();shopDash122()};
const shopCareer122=openCareerHub18;openCareerHub18=function(){settleShopDaily122();shopCareer122()};
$('navCareer').onclick=openCareerHub18;$('careerWallet').onclick=openCareerHub18;
const shopCoverage122=renewCoverage18;renewCoverage18=function(key,part){const ok=shopCoverage122(key,part);if(ok)settleShopDaily122();return ok};
const shopInvest122=investBusiness120;investBusiness120=function(owner,key){const ok=shopInvest122(owner,key);if(ok&&owner==='shop')settleShopDaily122();return ok};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&mode==='menu'&&settleShopDaily122())renderMenu()});
window.addEventListener('focus',()=>{if(mode==='menu'&&settleShopDaily122())renderMenu()});
if(mode==='menu')renderMenu();
