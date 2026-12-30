// Original game questions, informed by publicly described SDI/TDI training topics.
// No official exam questions, answer keys, or actual dive instructions.
const topicBanks18 = [
`Your buddy is outside the game ring|Regroup and check in|Finish the station alone|Restart the timer
The simulated pressure gauge is falling|Monitor your remaining game gas|Hide the gas display|Assume pressure is unchanged
A hover station requires steady position|Release the swim control inside the ring|Hold boost continuously|Swim out of the ring
The buddy pre-dive check is missing|Complete the check before entering|Skip to the bottom|Ignore the entry warning
The light is switched off in dark water|Use the LIGHT control|Select a different gas label|Hide the HUD
Your team has finished the skill stations|Return to Adventure One together|Leave your buddy behind|Start a second course mid-dive`,
`The selected wreck exceeds your virtual credential|Choose an eligible site|Disable the depth display|Enter using a different name
The game NDL changes as you descend|Watch the new simulated time|Treat it as fixed|Reset the display
Your team has used much of its game gas|End the survey and return together|Keep exploring regardless|Switch to an unavailable tank
A deeper wreck requires drysuit training|Earn the listed virtual credential|Change the suit color|Select a shallow gas label
The game ascent band is active|Complete the required game stop|Jump to the boat|Hide the stop bar
A deep survey is interrupted|Log the safe return as incomplete|Claim all photos|Delete the team check`,
`The virtual analyzer and cylinder label disagree|Replace the game cylinder|Accept the printed label|Turn off the analyzer
Analyzer reports an oxygen value|Enter the displayed reading|Enter a random number|Enter the cylinder pressure
The chosen gas is unavailable in this game phase|Choose a permitted game gas|Force the switch|Hide the warning
An analyzed mixed cylinder is replaced|Analyze the replacement|Reuse the old confirmation|Skip the buddy check
The displayed simulated MOD is exceeded|Respect the game warning|Increase depth for points|Change the cylinder color
Your virtual fill is accepted|Record the matching analysis|Erase the reading|Mark another cylinder analyzed`,
`Two independent stage gas labels differ|Match each game cylinder to its own analysis|Assign identical labels|Ignore the labels
A planned deco cylinder is not analyzed|Verify that cylinder before entry|Assume it matches the back gas|Remove the warning
The game shows a staged gas switch prompt|Select the permitted cylinder|Select any unavailable cylinder|Choose by color alone
An oxygen exposure alert appears|Respect the game alert|Turn off the game computer|Collect a bonus instead
The gas panel shows separate reserves|Track each virtual tank independently|Add them into one fictitious tank|Ignore the buddy tanks
A stage cylinder is empty|Use the game return/incident controls|Pretend it still has gas|Keep using the empty tank`,
`An ascent band is still uncleared|Hold with the team until the game counter completes|Surface immediately|Reset the timer
The buddy is outside the stop zone|Regroup within the game band|Ignore the buddy|Cancel all stops
A stop requires a particular game cylinder|Select the permitted cylinder at that band|Choose by paint color|Use the empty tank
The mission is interrupted during deco|Return through remaining game stops|Erase the obligation|Claim a complete survey
The stop timer pauses during movement|Hold steady inside the band|Boost through the band|Switch off NDL
All game stops are shown clear|Confirm the team and return|Start over at the deepest marker|Leave without the buddy`,
`A virtual mixed gas includes helium|Check the displayed oxygen and helium readings|Record only its paint color|Assume it is air
The game back gas is not permitted at the current checkpoint|Follow its game switch prompt|Force the switch|Ignore the indicator
A stage reserve is low|Review the simulated gas inventory|Disable the gauge|Mark it full
The game shows an incomplete gas analysis|Complete the verification|Enter with it unchecked|Copy another tank reading
The team misses a switch confirmation|Review both game cylinder inventories|Assume both switched|Leave the buddy
A deeper expedition needs additional gear|Review the owned equipment checklist|Change the wreck name|Skip the check`,
`A trimix order lists two composition readings|Verify both against the simulation label|Record only total pressure|Guess helium
A gas switch checkpoint has not been reached|Use the current permitted game gas|Override the checkpoint|Choose the prettiest cylinder
Several stages are planned|Own enough independent game cylinders|Count one cylinder repeatedly|Skip the stage requirement
Your buddy has a different active gas indicator|Review the team inventory|Assume both tanks match|Ignore the display
The stop schedule increases|Follow the current game schedule|Follow the previous dive instead|Delete the stop queue
The virtual survey requires a route marker|Complete the assigned game marker|Bypass the marker|Mark it complete remotely`,
`A travel cylinder is listed in the equipment panel|Include it in the independent cylinder count|Treat it as a duplicate stage|Remove the inventory check
The game travel checkpoint is highlighted|Use the designated game switch control|Switch outside the permitted phase|Hide the checkpoint
Three stage cylinders are required but two are owned|Obtain the missing cylinder|Assign two gases to one slot|Ignore ownership
A backup light warning appears on the route|Follow the simulated incident prompt|Continue without reviewing|Disable the task list
A deep stop remains queued|Clear the game band before ascending|Ignore the queue|Claim the reward
The two team gas panels disagree|Verify each simulated inventory|Assume the labels are interchangeable|Remove buddy display`,
`The site requires a virtual drysuit credential|Complete drysuit training|Purchase a cosmetic only|Select another buddy
A drysuit hover skill is shown|Hold the avatar in the ring|Boost past it|Move along the surface
Your equipment condition is low|Use the game service locker|Change the suit color as a repair|Ignore service
A cold-water briefing flag appears|Read the simulated equipment requirements|Dismiss all requirements|Turn off the map
A buoyancy station shows a progress bar|Remain within the game skill ring|Swim into the wreck floor|Leave the station
You own a suit with a chosen color|Select the appearance in the locker|Buy duplicate tuition|Erase your certification`,
`A navigation station is next|Reach its highlighted ring|Return without the station|Photograph something unrelated
A night training route is dark|Use the light control|Hide the current task|Speed past the station
A wreck survey marker is assigned to the buddy|Regroup and signal BUDDY|Photograph it alone|Skip the marker
A dive briefing lists prerequisites|Review the listed game credentials|Ignore the locked course|Purchase a paint color
A skill requires a stable hover|Hold within the ring|Boost away|Change the dive name
A recent training dive is passed but course incomplete|Start the next required dive|Claim a full credential early|Repeat enrollment payment`,
`A simulated dock emergency is reported|Notify the game crew|Start the charter instead|Erase the report
An incident card displays an unresolved event|Open the game assessment|Ignore its status|Award a certification anyway
A passenger status is missing from a game roster|Ask the game supervisor to review it|Mark everyone present|Delete the roster
An event has been handed to the crew|Record the fictional event|Hide it in the log|Restart the shift
The assessment asks for a game emergency contact|Use the listed game crew control|Invent a completion|Leave the scene in game
The scenario is still unresolved|Complete the game's next assessment|Claim payment early|Skip all feedback`,
`A simulated oxygen kit is marked unavailable|Inform the game supervisor|Mark it ready anyway|Hide the equipment flag
The game emergency event shows a crew notification|Confirm the fictional response prompt|Ignore it|Start a new survey
A kit record lists mismatched inventory|Flag the discrepancy for review|Overwrite the record|Approve the kit
The game assessment asks who handles an emergency|Use the assigned crew response|Dismiss the event|Award a reward
The event summary is incomplete|Complete the game incident record|Delete the missing detail|Assume it completed
An oxygen awareness course shows pending theory|Finish the virtual assessment|Claim real authorization|Bypass the course`,
`The buddy status changes to an incident|Review the game incident prompt|Collect another photo first|Ignore the buddy
The team is separated|Use BUDDY and regroup in game|Continue without the team|Hide buddy distance
A simulated emergency station is active|Complete its fictional response challenge|Skip the marker|Award yourself credit
An incident requires terminating the survey|Choose the game return route|Keep collecting objectives|Mark the incident resolved remotely
A crew handoff is prompted|Confirm the virtual team return|Leave the buddy at depth|Restart the compass
A saved rescue training dive is incomplete|Repeat the game practice|Claim the missing skill|Delete prior progress`,
`The wreck is outside your light beam|Aim the avatar and use LIGHT|Hide the torch control|Change gas just for visibility
A game backup light alert appears|Review the simulated backup control|Ignore the warning|Dismiss the task
The buddy is lost in the dark game scene|Regroup with the buddy signal|Continue alone|Disable the HUD
The night mission marker lies ahead|Follow the highlighted route|Leave it unvisited|Use a random direction
The scene visibility is reduced|Navigate using the game markers|Assume the wreck moved|Toggle the certification
The team has ended a dark survey|Return to the game boat together|Leave the buddy behind|Claim an incomplete photo`,
`A compass station shows a changing heading|Compare the game heading with the objective|Use only the gas gauge|Guess the route
The highlighted return reference is behind you|Follow the game reference point|Swim farther away|Ignore the map
The buddy is not at the navigation ring|Regroup before checking in|Complete it alone|Change the site
Two survey markers look similar|Check the currently highlighted marker|Log both together|Ignore objective order
The simulated current drifts the avatar|Correct position using the swim control|Hide depth|Erase the route
The expedition is finished|Navigate back to Adventure One|Pick a different wreck underwater|Skip the return`,
`A charter roster has an unchecked passenger|Reconcile the game passenger record|Mark all present without review|Ignore the roster
A diver lacks the site credential|Assign an eligible game site|Override the credential|Charge an extra fee instead
A buddy pair is separated in a charter scenario|Flag the team status|Ignore the pair|Mark the tour complete
Weather briefing has an adverse game flag|Review the charter conditions|Hide the flag|Claim completed trip
A professional renewal is expired|Renew game coverage before professional work|Delete the expiration|Override the career gate
Passengers returned and game records match|Complete the virtual charter log|Erase the booking|Leave records unfinished`,
`The instructor assigned a practical station|Confirm your assigned game role|Teach outside the assigned role|Skip the role check
A student has an incomplete skill marker|Report it in the game class record|Award the skill anyway|Erase it
The student needs another attempt|Record the pending assessment|Mark it passed without evaluation|Charge tuition again
A class roster is mismatched|Review it with the game instructor|Ignore it|Remove the whole class
Your professional coverage is inactive|Renew it in the game career menu|Change your title|Bypass the job gate
A class ends with feedback pending|Complete the game handoff|Leave missing records|Award everyone automatically`,
`A learner's prerequisite is absent|Choose an eligible game class|Override prerequisites|Hide the roster
An evaluated skill remains incomplete|Record the assessment honestly|Grant it regardless|Delete the assessment
Two students need different practice|Assign separate game feedback|Copy one completion to both|Skip feedback
A class briefing omits the simulation limits|Include game-only limits|Claim real certification|Omit the briefing
An instructor membership expired|Renew coverage before paid classes|Change the instructor name|Ignore expiration
A student's practical training is unfinished|Keep the course incomplete|Issue a real credential|Record all dives as passed`,
`A limited wreck route entry is highlighted|Complete the virtual line marker|Swim past the entry gate|Turn off the task list
A game route extends beyond permitted access|Stay inside the permitted game route|Bypass collision boundaries|Ignore the credential
The buddy is behind the wreck route ring|Regroup and signal|Continue alone|Hide buddy information
The wreck scene has a silt warning|Review the game's visibility status|Boost through the alert|Mark the survey complete
A return marker shows the route out|Follow the highlighted game route|Choose an unmarked opening|Skip exit
An artifact lies near the route|Document it in the game|Collect it as loot|Change the wreck history`,
`An overhead training station has a line challenge|Activate the game LINE control|Ignore the route marker|Disable the HUD
The avatar reaches a locked cavern boundary|Stay within the game route|Force the boundary|Turn off collision feedback
A route light alert shows in the game|Review the simulated light status|Ignore the darkness|Boost
The buddy is separated at the cavern marker|Regroup before checking in|Finish alone|Hide the distance
A route marker was skipped|Return to the highlighted station|Claim it remotely|Switch sites
The cavern course has a pending dive|Complete the remaining game practice|Issue a full cave credential|Erase the station`,
`A game cave line checkpoint is active|Complete the marker challenge|Pass it without a line|Hide the task
Visibility indicator rises in the game silt zone|Pause and review the game warning|Boost through the zone|Disable the alert
A cave route requires a credential|Earn the listed virtual prerequisite|Change the site filter|Ignore the gate
The buddy's route status is missing|Regroup and confirm the team|Finish alone|Turn off the HUD
The return path is highlighted|Follow the game path to the exit|Choose a random opening|Teleport out
A cave route is incomplete|Log it as incomplete|Mark every checkpoint complete|Claim a wreck survey`,
`A game cave route has several checkpoints|Complete the highlighted sequence|Skip to the last point|Ignore the marks
The backup light incident is unresolved|Review the game's incident panel|Claim the mission complete|Continue without feedback
A deep cave marker has a team requirement|Confirm the buddy in range|Clear it alone|Disable the team control
The fictional route is outside credential scope|Choose an eligible route|Force the route selector|Hide the prerequisite
The exit reference is shown|Follow the highlighted virtual route|Enter an unmarked branch|Skip return
A cave expedition ends safely but unfinished|Record an incomplete expedition|Claim a wreck bonus|Award a full skill result`,
`An advanced wreck interior route has a gate|Complete the game route marker|Bypass the gate|Hide the task list
The wreck map identifies an exit|Follow the indicated game exit route|Take an unmarked passage|Ignore the map
A silt indicator appears during the game route|Review it and allow visibility to recover|Boost faster|Disable the indicator
The buddy is outside the route station|Regroup first|Proceed solo|Claim the station
A multi-cylinder equipment requirement is unmet|Use the equipment locker|Override the requirement|Select cosmetic fins
The wreck route is interrupted|Complete the required game return|Claim a successful survey early|Delete the stops`,
`The DPV battery displays zero|Swim using the game control|Keep holding the unavailable DPV|Reset the gauge
The game DPV failure is reported|Return using simulated swim controls|Ignore the increased workload|Claim the DPV still works
A DPV training marker requires use time|Accumulate the displayed game use time|Skip the marker|Tap check in remotely
The buddy falls behind under boost|Regroup before the station|Continue at full speed|Hide the buddy
The battery condition is low before departure|Service the game DPV|Repaint it as a repair|Ignore the condition
A rental DPV is selected|Review game rental cost|Assume it is owned|Erase the bill`,
`An exterior wreck survey has an interior opening|Remain on the exterior game route|Enter the opening|Select advanced route without training
A hull feature is highlighted|Photograph it from outside|Remove it from the wreck|Skip the objective
The buddy owns the second photo task|Signal BUDDY at the marker together|Take the buddy photo alone|Erase that objective
The history card notes an uncertain loss cause|Treat it as unverified|Invent a sinking cause|Remove the source
An exterior mapping station is shown|Reach its highlighted outside ring|Swim into the wreck|Mark it from the boat
The last exterior station is passed|Return together and log the practice|Claim penetration training|Leave the buddy`,
`A cave DPV battery is exhausted|Use swim controls on the virtual return path|Force boost|Hide the battery
The game cave line marker is incomplete|Complete it before the route|Ignore the marker|Disable the line control
The route requires a personal DPV|Obtain the listed game equipment|Use an unowned slot|Change the site title
The buddy falls outside the route ring|Regroup before continuing|Boost onward alone|Mark the ring completed
A DPV incident is still active|Follow its in-game response prompt|Claim a bonus|Ignore it
The fictional cave route exit is shown|Follow the highlighted return|Take an unmarked branch|Skip exit`,
`A technical DPV task requires an owned unit|Check the game equipment locker|Assume rental qualifies|Skip ownership
The DPV battery falls while boosting|Review the game battery display|Treat it as unlimited|Turn off the HUD
A failure raises game swimming workload|Adjust the virtual mission and return|Continue as if powered|Ignore reserve
A stage stop is ahead|Clear the required game stop|Boost through the band|Delete the queue
A buddy is separated by propulsion|Regroup and confirm the team|Continue alone|Hide buddy distance
The personal DPV has an upgrade available|Review its fictional battery benefit|Assume real capacity increases|Claim free equipment`,
`The avatar drifts out of a hover ring|Return to the game ring and stabilize|Boost away|Mark it complete remotely
The trim assessment requires a steady position|Hold the avatar steadily|Swim in circles|Change gas labels
The marker timer resets after movement|Stay within its game limits|Ignore the timer|Leave the station
The game current moves you sideways|Correct the avatar position|Hide the compass|Claim stationary status
The buddy waits at a buoyancy marker|Regroup inside the ring|Finish alone|Skip the marker
The practice station is completed|Proceed to the next shown station|Erase the completion|Begin a separate course underwater`,
`The technical checklist requires a backplate and wing|Own the listed game rig|Repaint a rental BC|Skip the gear gate
An independent stage slot is missing|Review cylinder ownership|Duplicate a slot on screen|Force entry
The virtual team check is pending|Complete it before water entry|Skip it|Change buddy name
A gauge shows a low reserve|Review simulated cylinder status|Hide the number|Assume full
A skills marker calls for trim|Hold within the game ring|Boost away|Ignore the progress
A course has unpaid tuition|Enroll once before practice|Pay twice|Claim a credential without skills`,
`An equipment setup displays independent cylinder records|Check each simulated cylinder|Combine all labels|Ignore a mismatched record
The sidemount skills station highlights a ring|Complete its game assessment|Leave it unvisited|Claim completion
The game inventory flags missing equipment|Review the virtual equipment list|Override it|Change the display color
The buddy check is pending|Confirm the simulated check|Skip it|Hide the panel
One virtual cylinder is not accepted|Replace and verify the game cylinder|Assume both accepted|Erase the label
The training return is incomplete|Log the result accurately|Award a credential|Skip the remaining practice`,
`A game fill order and cylinder ID differ|Flag the mismatch|Fill another record|Ignore the ID
The station displays a service warning|Refer to the game supervisor|Dismiss the warning|Mark completed
A virtual pressure reading is outside the work order|Flag the order|Rewrite the reading|Approve it
A cylinder inspection record has expired|Send the game record for review|Ignore the date|Change the color
The fill station order is complete|Save the virtual record|Discard the log|Claim two orders
A station is marked out of service|Do not assign the game order|Override the flag|Hide the status`,
`The oxygen analysis does not match the order|Flag the simulated mismatch|Approve it anyway|Delete the analysis
The analyzer record has a missing reading|Refer the game order for verification|Guess the reading|Copy a previous order
A virtual label and analysis disagree|Hold the game cylinder for review|Print the wrong label again|Ignore it
The station has an equipment warning|Flag the warning|Approve the order|Skip the check
An accepted order includes a label|Save the matched game details|Erase the label|Log another order
A virtual fill order is assigned twice|Reconcile the duplicate|Claim double payment|Delete the customer record`,
`A trimix order has missing helium data|Flag the incomplete virtual record|Guess the missing value|Approve it
The simulated oxygen and helium readings differ from the label|Refer the game cylinder for review|Overwrite the reading|Ignore both
The virtual inventory shows an unavailable gas|Flag the order before assignment|Pretend it is available|Change the customer name
A simulated system warning is active|Refer it to the game supervisor|Ignore it|Approve all jobs
Two cylinder IDs appear on one order|Reconcile the game record|Select one at random|Log both as completed
The virtual mixed-gas order is matched|Record its analyzed game values|Erase the record|Claim an extra order`,
`The virtual cylinder has an overdue inspection|Flag it for review|Mark it inspected|Change its appearance
A simulated defect is documented|Hold the game record for supervisor review|Erase the defect|Mark it ready
Cylinder serial number and record differ|Reconcile the game record|Approve the wrong ID|Ignore the serial
The equipment has a service alert|Refer the virtual item for review|Paint over it|Reset the alert
A virtual inspection log lacks an outcome|Complete the game record|Claim the shift is complete|Delete the item
The record has passed the game assessment|Store the matched log|Claim payment twice|Erase the inspection`,
`The recognition award needs four game specialties|Review the eligible earned specialties|Count unearned courses|Pay twice for one course
The logged dive total is short of the goal|Complete more successful game dives|Count failed attempts as successful|Alter the counter
A prerequisite is not yet earned|Complete the missing game requirement|Hide it|Claim recognition
A dive is safely ended before objectives|Keep it logged as incomplete|Count it as a passed survey|Claim a successful course
An achievement was already granted|Keep its earned record|Award it repeatedly|Delete it
The recognition requirements all show complete|Confirm the virtual achievement|Claim real-world certification|Restart the game`
].map(s=>s.split('\n').map(x=>x.split('|')));
// Additional independent game data exercises. Each of the three variants changes the actual values.
function numberTopics18(req,job=false){
 let rows=[];
 for(let v=0;v<(job?2:3);v++){
  let units=15+v*10+(req%5)*5,spent=5+v*5,goal=4+v,passed=1+v;
  let cost=120+v*20+(req%4)*10,earn=cost+60+v*15,days=20+v*15,now=3+v*2;
  let name=courses[req].short;
  if(job){
   rows.push(['The '+name+' shift records '+earn+' game dollars of revenue and '+cost+' of expense. What is its net game income?',credit(earn-cost),credit(earn+cost),credit(cost)]);
   rows.push(['The fictional roster lists '+goal+' work orders and '+passed+' are complete. How many remain?',String(goal-passed),String(goal+passed),String(goal)]);
   rows.push(['Membership expires on career day '+days+' and today is day '+now+'. How many game days remain?',String(days-now),String(days+now),String(days)]);
  }else{
   rows.push(['A '+name+' game practice has '+goal+' assigned stations, '+passed+' cleared. How many remain?',String(goal-passed),String(goal+passed),String(goal)]);
   rows.push(['The simulated reserve begins at '+units+' units and drops by '+spent+'. What number should be displayed?',String(units-spent),String(units+spent),String(units)]);
   rows.push(['The fictional game stop timer needs '+units+' seconds and '+spent+' have elapsed. What remains on that timer?',String(units-spent)+' seconds',String(units+spent)+' seconds',String(units)+' seconds']);
   rows.push(['The virtual course fee is '+credit(cost)+' and your wallet is '+credit(earn)+'. What is left after paying once?',credit(earn-cost),credit(earn+cost),credit(earn)]);
   rows.push(['A virtual equipment service is due at career day '+days+'. The game is on day '+now+'. How many simulated days until service?',String(days-now),String(days+now),String(days)]);
   rows.push(['The game log includes '+goal+' completed dives and '+passed+' incomplete dives. What is the total number of logged attempts?',String(goal+passed),String(goal-passed),String(goal)]);
  }
 }
 return rows;
}
const courseBanks18=topicBanks18.map((rows,i)=>[...rows,...numberTopics18(i)]);
const jobBank18=Object.fromEntries([15,16,17,30,31,32,33].map(i=>[i,[...topicBanks18[i],...numberTopics18(i,true)]]));
function shuffle18(items){let a=[...items];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function exam18(req,n,kind='cert'){
 const rows=kind==='job'?jobBank18[req]:courseBanks18[req];
 const key=kind+req;const prior=career.v18.examRecent[key]||[];
 const ranked=shuffle18(rows.map((q,i)=>({q,i}))).sort((a,b)=>Number(prior.includes(a.i))-Number(prior.includes(b.i)));
 const core=ranked.filter(a=>a.i<6).slice(0,kind==='job'?2:Math.min(3,n));const choices=shuffle18([...core,...ranked.filter(a=>!core.includes(a)).slice(0,n-core.length)]);
 career.v18.examRecent[key]=choices.map(a=>a.i);saveCareer();
 return choices.map(({q,i})=>{let options=shuffle18(q.slice(1)),prefix=['Scenario','Game briefing','Training assessment','Virtual expedition'][Math.floor(Math.random()*4)];return [prefix+': '+q[0]+(q[0].endsWith('?')?'':'. What is the appropriate game response?'),options,options.indexOf(q[1]),q[1]+'.']});
}
