# Rewarded ads — TestFlight candidate only

## Current build 1.2
- Local, non-transferable dive credits: start 500; tuition charged once, retries included; 200 first-time graduation reward; 100 for a dock shift (20-second cooldown); paid game surveys; optional owned equipment discounts.
- Rewarded ads: opt in from the wallet at the surface. Successful completion awards 250 credits exactly once. Ad skip, cancellation, denial, no network, or no fill awards nothing. No ads appear in dives. Credits have no real-world value.
- Uses @capacitor-community/admob 8.5.1, Google Mobile Ads and UMP. The native iOS plugin and sample IDs are for testing only. Native compilation and ad delivery have not yet been verified on a real device. No actual advertising revenue from this build.
- Sample App ID ca-app-pub-3940256099942544~1458002511 in scripts/configure-ios.py. Sample rewarded unit ca-app-pub-3940256099942544/1712485313 in www/index.html. isTesting true. These are Google's demo IDs, not yours.
- Consent info is refreshed before each opt-in request; required form is shown before initialization/ad loading; request non-personalized ads. The wallet gives access to advertising privacy options if required. No explicit ATT tracking request is implemented; do not enable tracking or personalized ads without revisiting the consent/ATT implementation.

## Before public App Store release
1. Sign up at https://admob.google.com/ using the publisher's business account.
2. Create unpublished iOS app Great Lakes Wreck Diver and one Rewarded ad unit; set reward quantity 250, item Dive Credits.
3. Create and publish required UMP privacy messages for intended regions; verify child-directed / age rating and target audience settings with actual app audience. Verify consent and opt-out behavior in TestFlight using test IDs. Review Apple's ATT requirements; if tracking is used, implement required ATT flow. Do not use production ads for your own testing.
4. Share only the App ID and Rewarded ad unit ID (not passwords, API keys or payment info). Replace sample app and unit IDs in source after test completion, switch testing flag only for approved production distribution. Update SKAdNetworkItems using current Google quick-start instructions. Verify final SDK dependencies, privacy manifest requirements, and App Store privacy labels.
5. Update and publish truthful support/privacy policy and contact address, including Google SDK data handling. Add a developer website to the App Store listing and publish the app-ads.txt content Google provides at the site root.
6. Submit to app review. Link the published listing to AdMob and complete app verification/readiness before expecting advertising revenue. Fill is not guaranteed.
7. Monitor user retention, invalid traffic (never click your own live ads), earnings and opt-outs. Keep rewarded ads optional and the app playable without them.

References:
https://developers.google.com/admob/ios/quick-start
https://developers.google.com/admob/ios/test-ads
https://developers.google.com/admob/ios/privacy
https://developers.google.com/admob/ios/privacy/data-disclosure
https://support.google.com/admob/answer/7313578
https://support.google.com/admob/answer/14538460
https://github.com/capacitor-community/admob
