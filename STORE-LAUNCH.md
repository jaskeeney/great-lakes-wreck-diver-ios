# Windows-to-iPhone launch guide

## 1. Apple enrollment and app record
- Enroll through https://developer.apple.com/programs/enroll/ ($99/year in the US).
- Organization enrollment is recommended if Apple confirms Keeney Diving LLC's legal entity status and D-U-N-S information. Individual enrollment shows the individual's legal name as seller. Do not create duplicate organizations.
- At https://developer.apple.com/account/resources/identifiers/list register an explicit App ID with Bundle ID **com.keeneydiving.deepblue** (proposed; check availability). No extra Apple capabilities are currently planned.
- In https://appstoreconnect.apple.com/ choose Apps > + > New App. Platform iOS; primary language English (U.S.); name Great Lakes Wreck Diver; choose that Bundle ID; SKU DEEPBLUE-IOS-001. Confirm name availability. If you change the bundle ID before first upload, update both capacitor.config.json and codemagic.yaml.
- Decide price and territories. Suggested first release: free, United States initially, manual release. Do not choose paid or worldwide distribution without approving agreements and requirements.

## 2. Private GitHub repo
Install GitHub Desktop on Windows or use GitHub's web upload. Upload all project files at repository root. Do not upload credentials. The unsigned Capacitor native project is included in ios/; the Mac runner synchronizes it to the offline game. Do not upload node_modules/ or generated build output.

## 3. Connect Codemagic
1. Create a personal account at https://codemagic.io/ and connect your private GitHub repo.
2. Select the repository and the YAML workflow option. Use macOS Mac mini M2, latest Xcode, and a Node 22 runtime as defined in codemagic.yaml.
3. In App Store Connect, Users and Access > Integrations > App Store Connect API, request access if needed. Generate a team API key with App Manager access for upload. Download its .p8 once and store securely. In Codemagic add it in the App Store Connect integration, using the exact integration name **Great Lakes Wreck Diver App Store Connect** and the key ID, issuer ID, and .p8. If integration names differ, edit the YAML.
4. In Codemagic's iOS code signing identities, fetch or create the Apple Distribution certificate and App Store provisioning profile for the explicit bundle ID. The profile and certificate must match. Use Codemagic's documented automatic setup; do not commit certificates or keys. Some account setups need an Admin role or an Account Holder approval to create certificates.
5. Start the ios-testflight workflow. The workflow validates game scripts and smoke checks, installs Capacitor from the lockfile, synchronizes the SPM iOS project, installs icon and launch assets, applies signing, archives and uploads to App Store Connect. It deliberately does NOT submit to App Review. Build output: signed IPA artifact and Xcode logs.
6. If it fails, download the log and share the error text (remove tokens and personal identifiers). The very first cloud build is unverified; it may need environment-specific adjustments. Never rerun blindly if signing or upload is uncertain. For future builds ensure the build number is greater than the last uploaded build (the workflow uses Codemagic's BUILD_NUMBER; change if a reused account/app already has larger build numbers).
7. Codemagic personal accounts currently have 250 free macOS M2 minutes/month (as of Dec 29, 2026). Additional minutes are charged when billing is enabled. Verify charges before enabling paid builds.

## 4. TestFlight
- Version 1.2 includes an optional rewarded ad test integration. Follow store/ADMOB-SETUP.md before public release. Do not publish the sample IDs or claim ad revenue.
- After the successful upload, wait for Apple processing; answer export compliance questions based on the actual build. This app does not implement custom encryption, but account holder must answer Apple's exact questions.
- Use the TestFlight tab, create an internal testing group, add your Apple Account as an eligible tester, select the build and install TestFlight on your iPhone. External testing may need beta review.
- Run every case in store/TESTFLIGHT-QA.md. Don't release if Enter Water or controls fail, if saves disappear, or if the offline archive fails. Capture actual on-device screenshots listed there. If screenshot dimensions are not accepted, use an accepted device/simulator in a cloud macOS session; do not stretch a screenshot or substitute artwork.

## 5. Public support and privacy
Apple requires a public privacy policy URL. The public-support directory is a standalone page you can place on a static host (e.g. a separate public GitHub Pages repository), not the private game repository. Replace [SUPPORT_EMAIL] everywhere and [PUBLISHER] if enrollment is not under Keeney Diving LLC; test public access without signing in. Copy the actual page URL plus #privacy / #support anchors into App Store Connect. Verify final privacy disclosures against the compiled binary and current SDKs. This page is a draft and is not published here.

## 6. App Store listing and release
Use store/APP-STORE-LISTING.md. Review the rights checklist before distributing. Fill out the mandatory age rating questionnaire truthfully (simulated equipment incidents, underwater risk/game failure, no graphic gore; confirm actual binary). Confirm app privacy responses, export compliance, pricing, territories, support contact, reviewer contact details and copyright. Select the processed build, upload real app screenshots and submit for review yourself. Apple may request fixes, additional disclosures, or proof of rights. Do not set automatic public release until ready.

## Official references (checked Dec 29, 2026)
- Apple enrollment: https://developer.apple.com/programs/
- Review rules: https://developer.apple.com/app-store/review/guidelines/
- SDK requirements: https://developer.apple.com/support/upcoming-requirements/
- Privacy: https://developer.apple.com/help/app-store-connect/manage-app-information/manage-app-privacy/
- Screenshots: https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/
- Capacitor: https://capacitorjs.com/docs/v8/ios
- Capacitor SPM: https://capacitorjs.com/docs/v8/ios/spm
- Codemagic signing: https://docs.codemagic.io/yaml-quick-start/building-a-native-ios-app/
- Codemagic publication: https://docs.codemagic.io/publishing-yaml/distribution/
- Codemagic prices: https://codemagic.io/pricing/
