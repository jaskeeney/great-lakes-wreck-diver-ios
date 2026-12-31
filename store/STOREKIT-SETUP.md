# v1.11 Apple in-app purchases & TestFlight
All IDs in `IAP-PRODUCTS.csv` must be created under the existing app, bundle
`com.keeneydiving.deepblue`, with the indicated product types. The listed
prices are intended US prices; choose corresponding price points in App Store
Connect. Apple localizes prices at runtime. The app never takes credit-card
details or charges real cash from game funds.

## Owner setup
1. Keep the existing GitHub/Codemagic signing configuration. Build v1.11 using
   the existing iOS workflow. The native StoreKit 2 and Files handler is in
   SceneDelegate.swift; the Capacitor web origin and app identity are unchanged.
2. In App Store Connect complete paid applications agreements, banking and tax
   setup as applicable. Create each product verbatim, attach review metadata
   and screenshots, and enable its intended territories. Verify exact IDs and
   product types. Permanent feature/content products are non-consumable; only
   game cash top-ups are consumable.
3. Test products with TestFlight / Apple's sandbox. TestFlight purchases use
   the sandbox, not actual charges. Pending/cancelled/failed operations never
   grant products. Sandbox transactions must not be represented as paid
   production entitlements. The in-game Founding Diver badge is awarded after
   a verified sandbox transaction; it is cosmetic only.
4. For permanent thank-you access after release, use an Apple-supported
   production redemption/offer mechanism configured by the developer where
   available. The TestFlight sandbox entitlement itself is not a production
   purchase; v1.11 does not grant paid packages from a backup or beta flag.
5. Submit the first IAP(s) alongside the app version for review. Use the
   publicly released production AdMob identifiers only after completing the
   advertising privacy and launch checklist. The sample rewarded ad IDs in
   this beta produce NO revenue.

## Verification checklist
- Check product fetch with real localized prices; buy each vacation pack,
  Worldwide bundle, Technical Wreck Pass and each cosmetic/management product
  on sandbox. Restore nonconsumables after reinstall and on a second device.
- Cash packs: verify amount once; cancel, pending, resume, and repeat a verified
  transaction without duplicate grant. The app acknowledges transactions only
  after the game save records receipt and currency together.
- The Supporter once-only bonus is delivered on a verified new purchase, not on
  an ordinary entitlement restore. StoreKit verifies current owned content.
  There is no backend, so consumable wallet state is device/save specific.
- Technical sites: one completed rewarded video unlocks the selected site
  permanently in the game save; cancellation/no-fill unlocks nothing. Pass
  ownership unlocks all 50 without videos, still requiring virtual credentials.
- Existing surveyed Nelson is grandfathered. Free Great Lakes sites and normal
  career progression remain available without buying a product.
- Business: check insufficient game funds before ad; cancel/no-fill no deduction;
  successful video plus sufficient cash purchases exactly once.
- Automatic backups: choose on-device Files or iCloud Drive folder; grant
  access, record a dive and see new JSON, confirm rotation of five. Verify
  local fallback, import preview, cancel, restore after exporting current save.
  Backups do not contain Apple entitlement tokens; the game save's fictional
  balance is restored as of that snapshot. Apple-purchased consumables are not
  restorable via StoreKit; there is no server-side cross-device wallet ledger.
- Existing 1.10 users must install over the existing app, not delete it.
  Check save migration, paid tuition, old logs, gear, settings, buddy, jobs and
  completed wrecks before trying new content.
- Test iPhone/iPad native launch, UI sizing, App Store purchase and Files picker.
  The source bundle has not been compiled or signed with Xcode here.

## Official documentation
https://developer.apple.com/help/app-store-connect/configure-in-app-purchase-settings/overview-for-configuring-in-app-purchases/
https://developer.apple.com/help/app-store-connect/test-in-app-purchases/overview-of-testing-in-sandbox/
https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/submit-an-in-app-purchase
