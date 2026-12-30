# Proposed paid expansion — Great Lakes Wreck Diver: Lost Fleet

Not implemented in 1.3. Keep the existing 50 wrecks freely accessible through
ordinary game progression. Expansion adds 100 distinct, verified historical
wreck sites (150 total), with original artwork and approved source references.
No protected scans or photographs are copied without license.

Recommended launch price: $4.99 USD one-time (owner to confirm).
Product identifier proposal: com.keeneydiving.deepblue.lostfleet
Display name: Lost Fleet — 100 Wreck Expansion
Apple IAP type: non-consumable; never use the fictional dollar wallet for this.
An expansion purchase unlocks catalog access but does not waive the game’s
certification, depth, equipment or mission progression requirements.

Implementation checklist:
1. Research and deduplicate 100 documented locations across all five lakes;
   record source, depth range, description, and image/model rights. Consider
   accessibility and historical preservation; all locations in game fictionalized.
2. Add package catalog with stable IDs 50–149; preserve existing IDs and save data.
3. Create non-consumable in App Store Connect under existing app. Complete paid
   applications agreement, applicable banking and tax details.
4. Implement StoreKit purchase, verified transaction entitlements and Restore
   Purchases. Handle cancelled, pending, refunded, unavailable and offline cases.
   Display localized store price; verify ownership, not a local unlock toggle.
5. Test using sandbox/TestFlight and ensure base game continues offline, including
   restoring a legitimate prior purchase. Test privacy and purchase edge cases.
6. Submit the first IAP together with a new app version for Apple review.
   No production purchase buttons until the entitlement and content are ready.

Apple guidance:
https://developer.apple.com/help/app-store-connect/configure-in-app-purchase-settings/overview-for-configuring-in-app-purchases/
https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/submit-an-in-app-purchase
