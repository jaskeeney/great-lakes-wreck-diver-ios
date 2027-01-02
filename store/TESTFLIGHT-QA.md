# TestFlight quality gate — before public release
Run on your iPhone, with airplane mode on for offline tests.
Record device model, iOS version, build number, pass/fail, and notes.

- [ ] Fresh installation starts, no blank page or crash; app icon and launch screen look right.
- [ ] 50 wreck entries across all five lakes; filters, site selection and scroll work.
- [ ] Nine virtual courses; first course available and higher levels gated.
- [ ] Dry suit gate applies to game locations deeper than 60 ft.
- [ ] Training quiz and practical begin, can finish and award a credential.
- [ ] North Star: one deco cylinder by default, second optional; complete analyzer and buddy checks and tap Enter Water.
- [ ] Repeat entry on several other Helitrox game sites; no extra bottle forced.
- [ ] Hold/drag SWIM; both axes, release, photo, light, DPV, buddy and pause buttons respond.
- [ ] Game-only MOD, NDL, gas pressure and stop indicators update in a deep game mission.
- [ ] Simulated buddy gas switching, decompression objectives and return to Adventure One.
- [ ] Wrong-mix/low-fill cylinder prompts and replacement; advanced mode incidents; failure on deep out-of-gas.
- [ ] Pause when backgrounded, resume without sudden elapsed-time jump.
- [ ] Edit buddy name and switch advanced mode; both survive force-close.
- [ ] Failed/finished game dives appear in log; details expand; relaunch preserves log and virtual credential.
- [ ] Archive works offline, no third-party requests or models.
- [ ] About/Privacy shows disclaimer; reset confirmation erases only game data.
- [ ] UI fits device notch and home indicator; no clipped controls or stuck scroll.
- [ ] App launches and is playable offline after a cold restart.
- [ ] Test final release build, not just the original web version.

## Career and ad checks
- [ ] New wallet starts at 500 credits; Open Water tuition charged exactly once.
- [ ] Theory/practical retries are free; graduation reward credited once.
- [ ] Insufficient tuition/charter funds blocks the transaction and shows the wallet; dock shifts work offline.
- [ ] Wreck plan shows boat fee, gas fills and rental costs; charge only upon entry; a completed survey pays once; failures earn no survey payout.
- [ ] Gear ownership applies the advertised rental discount and survives relaunch.
- [ ] Declined, skipped, failed or offline ad does not award credits; completed Google test ad awards 250 once.
- [ ] Review advertising privacy options and consent behavior; no ads underwater.
- [ ] Clear progress resets wallet, gear and tuition as well as old game data; no prior credits are lost on normal upgrade.
- [ ] Review final app privacy labels, consent and ad IDs before public release.

## Real App Store screenshots to capture
Use an actual TestFlight build with no debug overlays. iPhone screenshots must be an Apple-accepted resolution; consult the live screenshot spec linked in STORE-LAUNCH.md. Capture on the required size model/simulator (Apple currently requires a Dynamic Island medium display image); iPhone-only is the proposed configuration. Use unedited actual UI and no personal information. Do not claim assets are ready until real captures are made.

Suggested upload sequence:
1. Wreck catalog with title and site cards — Explore the Great Lakes.
2. Dive Academy — Earn virtual credentials.
3. Pre-dive briefing with gas/cylinder selection — Prepare the mission.
4. Underwater mission with world, HUD and swim controls — Survey with your buddy.
5. Advanced mode decision panel — Equipment challenges.
6. Dive log with a completed fictional game dive — Review your progress.

Windows preview: double-click www/index.html in a desktop browser. This is useful for reviewing source UI, not a substitute for TestFlight or official screenshots.

## 1.2 Academy and upgrade regression
- Upgrade in place from the current 1.0 or 1.1 TestFlight install, verify old credentials, logs, wallet (if applicable), names and settings.
- Check 60–100 ft wrecks require Advanced Adventure; exactly 60 ft does not require Dry Suit; >60 ft does.
- On a fresh profile, pay Open Water tuition once, pass theory, complete four separate training dives. Confirm no award before the fourth; failed/cancelled dive leaves progress unchanged; retries free. Restore app after each dive and verify count.
- Test training incident responses, failed training attempt and safe team return; check incident log and no duplicate reward.
- Verify Computer Nitrox surface lab, dry suit 2 dives, Advanced Adventure 5 dives. Review logged-dive gates, technical progression and course costs.
- Test rewarded test ad opt-in; completed test ad awards 250 credits, skipped/failed ad does not. Dock work and wreck payouts available without ads.

## v1.12.0 additional device QA
- Export a backup on 1.11.1 before updating. Install over existing app; confirm saved cash, earned certifications, ads, purchased content and log.
- Check new expedition hub and all pages on iPhone and iPad in portrait. Start and finish a survey, verify one XP award, one collectible and progress on daily/weekly goals. Reopen after force-quit.
- Start a 2–3 dive charter; confirm subsequent charter fee removal, simulated surface interval and fresh gas/buddy checks. Test cancel and return after an incomplete dive.
- Test eligible sidemount and CCR configuration: independent game supply labels, analyzer checks, mission abort and return, background/resume. Confirm zero-condition equipment requires service/permitted rental; existing deco mechanics remain.
- Check fictional insurance, finance repayments, eligible trade-ins, staff/fleet/stock investments and operation cooldown.
- Try metric and minimal computer; check required alert visibility. Test speed settings without shortening mandatory stops.
- Enable and disable weekly reminders. Check iOS authorization and scheduled notification; deny permission and ensure the game remains playable.
- On two iOS devices using the same iCloud Drive folder: publish from one, review from the other, confirm the preview, restore and compare. Try offline and unavailable folder; never overwrite progress silently.
- Test verified StoreKit purchases, restore and offline relaunch in TestFlight. Existing product IDs and reward ads are unchanged. Native store configuration must be completed in App Store Connect.

## v1.13.0
- [ ] Confirm the 12 fictional deep wrecks and the Fitzgerald ROV mission appear under Deep wreck expeditions, with credential and experience gates.
- [ ] Verify 37/37 certifications permanently unlock Fitzgerald, and the ROV can scan three exterior stations and return to the recovery point. Confirm first-time cash/XP/achievement cannot be awarded twice.
- [ ] Verify separate extreme-depth diver survey missions use abstract reserves and return checkpoints, record in the expedition journal, can resume, and honor equipment service/rental requirements.
- [ ] Verify all six new standard-engine deep wrecks plan and load, and rewards are one-time.
- [ ] Swim close to the game bottom; check visible sediment gradually builds into a siltout, HUD warning appears, and surveys wait for visibility recovery. Check visibility clears after moving away and sediment is recorded in dive log.
- [ ] Check Open Water theory includes silt disturbance and third practical includes clear-water buoyancy hover.
- [ ] Retest all three Explore buttons, existing save migration and daily shop income.

## v1.14.0
- [ ] On a 5 ft game wave forecast, tap Take next available charter; confirm no fee, retained wreck/setup/analyzed cylinders, changed forecast and fresh buddy confirmation. Confirm multi-dive charter preserves index and paid fee.
- [ ] Verify all five CCR certificates and 41 total. Air Diluent can enter without owning a unit; advanced courses must own a qualified serviceable unit; financing is allowed, renting is not.
- [ ] Buy three configurations independently; appearance, saved selection, component percentages, scheduled service and crossover persist. Confirm zero or low component state blocks entry until service, or permitted rental.
- [ ] Verify CCR depth limits, required simulated status check, new fault/return paths, persistent stats and equipment color.
- [ ] Verify separate CCR statistics, presets, auto equipment selection, search, extra business work orders and maintenance reminders.
- [ ] Confirm 41 credentials required for newly unlocked Fitzgerald ROV; already completed memorial reward remains permanent.

## v1.14.1 charter and owned-equipment regression
- [ ] Select a 150-ft wreck as the last catalog site, then resume first Divemaster practical via Academy.
- [ ] Use a rough-weather day; verify postponement identifies Divemaster, practical 1 / 10, 60 ft.
- [ ] Background/resume the app while the postponement is open. Tap the next training charter.
- [ ] Confirm 60-ft Divemaster briefing is retained, analyzed cylinders are retained, buddy check is renewed, and no extra fee is assessed.
- [ ] Finish practical and verify exactly one Divemaster practical is credited in Academy and the log.
- [ ] Fully owned, serviceable selected kit: Owned equipment, no rental preference or rental surcharge. Partial equipment: Mixed equipment. Blocked owned gear: Maintenance required; reserved replacement: Mixed equipment.
- [ ] Repeat ordinary weather rebooking and CCR practical rebooking.

## v1.15 Expedition & Business Expansion
- [ ] Update normally over v1.14.1; verify wallet, certifications, equipment, receipts, surveys, logs, presets, favorite sites and current dive checkpoint survive.
- [ ] Enter the Expedition & progression hub; all new routes and Back buttons work.
- [ ] Accept a multi-day campaign; plan its assigned mission. Alter mission: entry is blocked without charge. Reload it; complete first leg, restart app, retry a failed leg, complete last leg. Verify reward, expedition ribbon and no duplicate claim.
- [ ] Photogrammetry: hold steady at both capture stations, signal team at midpoint; severe silt blocks capture. Mastery increases only for distinct successful objective types.
- [ ] Reserve two charters. Start earliest in adverse weather. Confirm same site/compatible setup, date advances, fresh gas/buddy checks, no fee until entry. Resume checkpoint, finish, and cancel a second reservation.
- [ ] First Divemaster practical remains at 60 ft despite a previously selected 150-ft wreck, background/resume and weather rebooking.
- [ ] Hire staff and build shop facilities; schedule jobs, confirm staffing limits, expenses, simulated due day, gross revenue and exactly-once collection. Existing passive profit and branches remain.
- [ ] Complete monthly/lifetime goals; claim once. Level continues beyond 100. Review digital virtual credentials, refresher and upcoming course objectives.
- [ ] Save a custom setup, load compatible version, reject incompatible setup, verify fresh checks. Confirm actual used-kit dives/time, maintenance and rental states.
- [ ] Search logs, view reports, favorite and repeat a site. Inspect game oxygen/thermocline/current/CCR scrubber display.
- [ ] Verify optional capture audio, haptic feedback on supported iPhone, and silent mode/preferences. Check iPad portrait panel for clipping, keyboard, scroll and control hit areas.

## v1.15.1 certification goal shortcuts
- [ ] At 68 qualifying dives with Divemaster prerequisites met, pin Divemaster and tap Start/Resume on the card in Explore and Academy.
- [ ] Unpaid course opens tuition confirmation without charging automatically. Already paid course with theory credits resumes the exact next practical, at 60 ft for Divemaster practical 1.
- [ ] Change goal lists ready/earned/requirements remaining; a locked goal remains trackable but has no course shortcut. Earned button opens free review.
- [ ] Select a higher CCR goal, restart the game and confirm the goal remains pinned even when ownership and experience gates are not yet met.
